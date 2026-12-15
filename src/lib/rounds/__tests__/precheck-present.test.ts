import { detectEmergencies, localPrecheck } from "@/lib/rounds/precheck";
import { oneLiner, present, subject } from "@/lib/rounds/present";
import type { PatientCard } from "@/lib/rounds/cards";

const card: PatientCard = {
  id: "c1",
  label: "Bed 4",
  ageBand: "30-44",
  sex: "female",
  problem: "Dengue fever, day 4, critical phase suspected",
  history: "Fever for 4 days, vomiting",
  findings: "BP 90/70, cold peripheries, tender liver",
  investigations: "Platelets 40, Hct rising",
  impression: "Dengue haemorrhagic fever, leaking",
  plan: "Fluid chart, hourly vitals",
  tasks: [],
  createdAt: 0,
  expiresAt: 1,
};

describe("rounds presentation", () => {
  test("subject uses an age band, never an exact age", () => {
    expect(subject(card)).toMatch(/woman aged 30 to 44/);
  });

  test("one-liner, SOAP and ISBAR include the problem and plan", () => {
    expect(oneLiner(card)).toContain("Dengue");
    const soap = present(card, "soap");
    expect(soap).toMatch(/S:|Subjective/);
    expect(soap).toContain("Fluid chart");
    const isbar = present(card, "isbar");
    expect(isbar).toMatch(/Situation|I:/);
  });
});

describe("pre-round check", () => {
  test("flags shock and narrowed pulse pressure language", () => {
    expect(detectEmergencies("BP 80/50 and drowsy").length).toBeGreaterThan(0);
  });

  test("no emergency for a stable note", () => {
    expect(detectEmergencies("BP 120/80, alert, eating well")).toEqual([]);
  });

  test("links the dengue article with its red flags", () => {
    const result = localPrecheck(card);
    const slugs = result.topics.map((t) => t.slug);
    expect(slugs).toContain("dengue");
    expect(result.topics[0].redFlags.length).toBeGreaterThan(0);
  });
});
