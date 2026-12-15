import { NextResponse } from "next/server";
import { Resend } from "resend";
import { redact } from "@/lib/rounds/deidentify";
import { guardRequest } from "@/lib/api-guard";

/**
 * "Report an error" on any article, question or AI answer. Sends the report
 * to the editor's inbox when email is configured; otherwise logs it.
 */
export async function POST(request: Request) {
  const blocked = guardRequest(request, "email", "report");
  if (blocked) return blocked;
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const target = typeof body.target === "string" ? body.target.slice(0, 200) : "";
  const message = typeof body.message === "string" ? redact(body.message.slice(0, 2000), { capitalisedPairs: false }).text : "";
  if (!target || message.trim().length < 5) {
    return NextResponse.json({ error: "Tell us what looks wrong." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.FEEDBACK_EMAIL_TO;
  if (!apiKey || !to) {
    console.info("[orizon:error-report]", { target, message });
    return NextResponse.json({ success: true, delivered: false });
  }
  try {
    await new Resend(apiKey).emails.send({
      from: "Orizon <onboarding@resend.dev>",
      to,
      subject: `Orizon error report: ${target}`,
      text: `Item: ${target}\n\n${message}`,
    });
    return NextResponse.json({ success: true, delivered: true });
  } catch (err) {
    console.error("Failed to send error report", err);
    return NextResponse.json({ error: "Could not send the report. Please try again." }, { status: 500 });
  }
}
