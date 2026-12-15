import { NextResponse } from "next/server";
import { containsIdentifiers } from "@/lib/rounds/deidentify";
import { cardText, localPrecheck, type PrecheckInput } from "@/lib/rounds/precheck";
import { relevantArticles } from "@/lib/search";
import { aiAvailable, articleContext, citationsFor, groundedJson, GROUNDING_RULES } from "@/lib/ai/grounded";
import { guardRequest } from "@/lib/api-guard";

export const runtime = "nodejs";

interface PrecheckAi {
  differentials: Array<{ name: string; reasoning: string; citations: number[] }>;
  lookFor: string[];
  questions: string[];
}

function str(v: unknown, max = 800): string {
  return typeof v === "string" ? v.slice(0, max) : "";
}

export async function POST(request: Request) {
  const blocked = guardRequest(request, "ai", "rounds/precheck");
  if (blocked) return blocked;
  let raw: Record<string, unknown>;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const input: PrecheckInput = {
    ageBand: str(raw.ageBand, 20),
    sex: str(raw.sex, 10),
    problem: str(raw.problem),
    history: str(raw.history),
    findings: str(raw.findings),
    investigations: str(raw.investigations),
    impression: str(raw.impression),
  };
  if (!input.problem.trim()) return NextResponse.json({ error: "Add the presenting problem first." }, { status: 400 });

  // Defence in depth: the browser already filtered, but refuse anything that still looks identifying.
  if (containsIdentifiers(...Object.values(input))) {
    return NextResponse.json({ error: "This card still contains something that looks like a patient identifier. Remove it and try again." }, { status: 422 });
  }

  const local = localPrecheck(input);
  if (!aiAvailable()) return NextResponse.json({ mode: "library", ...local, ai: null });

  const text = cardText(input);
  const articles = relevantArticles(text, 3);
  const ai = await groundedJson<PrecheckAi>(
    `pre:${input.ageBand}:${input.sex}:${text.toLowerCase()}`,
    `${GROUNDING_RULES}\nYou are helping a student prepare to present a de-identified patient on a ward round. Return JSON: {"differentials": [{"name": string, "reasoning": string (one sentence), "citations": number[]}] (max 4, most likely first), "lookFor": string[] (max 5 things to check at the bedside), "questions": string[] (max 4 questions the consultant is likely to ask)}.`,
    `Library articles:\n${articleContext(articles)}\n\nPatient (de-identified): ${input.ageBand}, ${input.sex}. ${text}`,
  );

  if (!ai || !Array.isArray(ai.differentials)) return NextResponse.json({ mode: "library", ...local, ai: null });

  return NextResponse.json({
    mode: "ai",
    ...local,
    ai: {
      differentials: ai.differentials.slice(0, 4).map((d) => ({
        name: str(d.name, 120),
        reasoning: str(d.reasoning, 400),
        citations: citationsFor(articles, Array.isArray(d.citations) ? d.citations.map(Number) : []),
      })),
      lookFor: (ai.lookFor ?? []).filter((s) => typeof s === "string").slice(0, 5),
      questions: (ai.questions ?? []).filter((s) => typeof s === "string").slice(0, 4),
    },
  });
}
