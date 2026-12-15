import { NextResponse } from "next/server";
import { AI_MODELS, aiJsonCompletion } from "@/lib/groq";
import { buildCaseGenerationPrompt } from "@/lib/osce/prompts";
import type { OsceCase, Difficulty } from "@/lib/osce/state";
import { guardRequest } from "@/lib/api-guard";

export const maxDuration = 30;

export async function POST(request: Request) {
  const blocked = guardRequest(request, "ai-heavy", "osce/generate-case");
  if (blocked) return blocked;
  try {
    const body = (await request.json()) as {
      difficulty?: Difficulty;
    };
    const difficulty = body.difficulty || "medium";

    const prompt = buildCaseGenerationPrompt(difficulty);

    const result = await aiJsonCompletion<OsceCase>(
      AI_MODELS.fast,
      "You are a medical educator generating OSCE cases. Return ONLY valid JSON. No markdown formatting. No code blocks.",
      prompt,
    );

    if (result.error) {
      return NextResponse.json({ error: result.error.message }, { status: 500 });
    }

    const caseData = result.data!;
    caseData.difficulty = difficulty;

    return NextResponse.json(caseData);
  } catch {
    return NextResponse.json(
      { error: "The practice station could not be generated. Please try again." },
      { status: 500 },
    );
  }
}
