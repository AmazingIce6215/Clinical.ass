import { NextResponse } from "next/server";
import { relevantArticles } from "@/lib/search";
import { findIdentifiers, IDENTIFIER_LABEL } from "@/lib/rounds/deidentify";
import { aiAvailable, articleContext, citationsFor, groundedJson, GROUNDING_RULES } from "@/lib/ai/grounded";
import { detectEmergencies } from "@/lib/rounds/precheck";
import { guardRequest } from "@/lib/api-guard";

export const runtime = "nodejs";

interface AskAiResponse {
  covered: boolean;
  answer: string;
  bullets: string[];
  citations: number[];
}

export async function POST(request: Request) {
  const blocked = guardRequest(request, "ai", "ask");
  if (blocked) return blocked;
  let body: { question?: unknown; context?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Send a JSON body with a question." }, { status: 400 });
  }
  const question = typeof body.question === "string" ? body.question.trim().slice(0, 1000) : "";
  const context = typeof body.context === "string" ? body.context.trim().slice(0, 200) : "";
  if (question.length < 3) return NextResponse.json({ error: "Ask a longer question." }, { status: 400 });

  const ids = findIdentifiers(question, { capitalisedPairs: false });
  if (ids.length) {
    return NextResponse.json(
      { error: "Remove patient identifiers first.", identifiers: ids.map((f) => IDENTIFIER_LABEL[f.type]) },
      { status: 422 },
    );
  }

  const articles = relevantArticles(`${question} ${context}`, 3);
  const escalate = detectEmergencies(question);

  if (!articles.length) {
    return NextResponse.json({
      mode: "library",
      covered: false,
      answer: "Orizon's library does not cover this yet, so there is no cited answer to give. Check your local guideline or ask your senior.",
      bullets: [],
      citations: [],
      escalate,
    });
  }

  const fallback = {
    mode: "library" as const,
    covered: true,
    answer: `From the Orizon library: ${articles[0]!.summary}`,
    bullets: articles[0]!.nutshell.map((n) => `${n} [1]`),
    citations: citationsFor(articles, [1]),
    escalate,
  };

  if (!aiAvailable()) return NextResponse.json(fallback);

  const ai = await groundedJson<AskAiResponse>(
    `ask:${question.toLowerCase()}`,
    `${GROUNDING_RULES}\nReturn JSON: {"covered": boolean, "answer": string (2-3 sentences), "bullets": string[] (max 6, each ending with citations like [1]), "citations": number[]}.`,
    `Library articles:\n${articleContext(articles)}\n\nStudent question: ${question}`,
  );

  if (!ai || typeof ai.answer !== "string") return NextResponse.json(fallback);

  const used = Array.isArray(ai.citations) ? ai.citations.map(Number) : [];
  return NextResponse.json({
    mode: "ai",
    covered: ai.covered !== false,
    answer: ai.answer,
    bullets: Array.isArray(ai.bullets) ? ai.bullets.filter((b) => typeof b === "string").slice(0, 6) : [],
    citations: citationsFor(articles, used.length ? used : [1]),
    escalate,
  });
}
