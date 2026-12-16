/** @jest-environment node */
import { resetRateLimits, takeToken, isAllowedOrigin, clientIp } from "@/lib/api-guard";

import * as ask from "../ask/route";
import * as copilot from "../clinical/copilot/route";
import * as feedback from "../feedback/route";
import * as imageAnalysis from "../image-analysis/route";
import * as osceGrade from "../osce/grade/route";
import * as oscePatient from "../osce/patient/route";
import * as report from "../report/route";
import * as precheck from "../rounds/precheck/route";
import * as teachingAnalyze from "../teaching/analyze/route";
import * as tts from "../tts/route";

type Handler = (request: Request) => Promise<Response>;

const ROUTES: Array<[string, Handler, unknown]> = [
  ["ask", ask.POST, { question: "" }],
  ["clinical/copilot", copilot.POST, { patientCase: { chiefComplaints: [] } }],
  ["feedback", feedback.POST, { message: "   " }],
  ["image-analysis", imageAnalysis.POST, { imageBase64: "not-an-image", mimeType: "image/gif" }],
  ["osce/grade", osceGrade.POST, {}],
  ["osce/patient", oscePatient.POST, { userInput: "" }],
  ["report", report.POST, {}],
  ["rounds/precheck", precheck.POST, {}],
  ["teaching/analyze", teachingAnalyze.POST, { attempts: [] }],
  ["tts", tts.POST, { text: "" }],
];

function post(body: unknown, headers: Record<string, string> = {}, ip = "203.0.113.7") {
  return new Request("https://orizon.test/api/x", {
    method: "POST",
    headers: { "content-type": "application/json", host: "orizon.test", "x-forwarded-for": ip, ...headers },
    body: JSON.stringify(body),
  });
}

const env = { ...process.env };
beforeEach(() => {
  resetRateLimits();
  delete process.env.GROQ_API_KEY;
  delete process.env.RESEND_API_KEY;
  jest.spyOn(console, "error").mockImplementation(() => undefined);
});
afterEach(() => jest.restoreAllMocks());
afterAll(() => {
  process.env = env;
});

describe("every guarded API route", () => {
  it.each(ROUTES)("%s refuses empty or invalid input with a 4xx", async (_name, handler, body) => {
    const res = await handler(post(body));
    expect(res.status).toBeGreaterThanOrEqual(400);
    expect(res.status).toBeLessThan(500);
  });

  it.each(ROUTES)("%s refuses a request from another website", async (_name, handler, body) => {
    const res = await handler(post(body, { origin: "https://evil.example" }));
    expect(res.status).toBe(403);
  });

  it.each(ROUTES)("%s rate limits one address", async (_name, handler, body) => {
    let last = 0;
    for (let i = 0; i < 70; i++) last = (await handler(post(body, { origin: "https://orizon.test" }, "198.51.100.9"))).status;
    expect(last).toBe(429);
    // A different address is unaffected.
    const other = await handler(post(body, {}, "198.51.100.10"));
    expect(other.status).not.toBe(429);
  });
});

describe("api-guard helpers", () => {
  it("counts per key and resets after the window", () => {
    expect(takeToken("k", 2, 1000, 0).ok).toBe(true);
    expect(takeToken("k", 2, 1000, 10).ok).toBe(true);
    const third = takeToken("k", 2, 1000, 20);
    expect(third.ok).toBe(false);
    expect(third.retryAfterSeconds).toBe(1);
    expect(takeToken("k", 2, 1000, 1001).ok).toBe(true);
  });

  it("allows same-origin, app and header-less requests", () => {
    const mk = (origin?: string) =>
      new Request("https://orizon.test/api/x", { headers: { host: "orizon.test", ...(origin ? { origin } : {}) } });
    expect(isAllowedOrigin(mk())).toBe(true);
    expect(isAllowedOrigin(mk("https://orizon.test"))).toBe(true);
    expect(isAllowedOrigin(mk("capacitor://localhost"))).toBe(true);
    expect(isAllowedOrigin(mk("https://orizon.test.evil.example"))).toBe(false);
  });

  it("reads the first forwarded address", () => {
    const r = new Request("https://x.test", { headers: { "x-forwarded-for": "1.2.3.4, 10.0.0.1" } });
    expect(clientIp(r)).toBe("1.2.3.4");
  });
});
