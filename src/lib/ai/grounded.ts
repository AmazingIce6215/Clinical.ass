import { AI_MODELS, aiJsonCompletion, isGroqConfigured } from "@/lib/groq";
import { formatSource, getSource, type Article } from "@/lib/content";

/**
 * Grounded answers: the model only sees Orizon articles and must cite them by
 * number. Rounds and question content go to Groq only. Gemini's free tier may
 * use inputs to improve Google products, so it never receives this content.
 */

export interface Citation {
  n: number;
  slug: string;
  title: string;
  sectionId?: string;
  sources: string[];
}

export function articleContext(articles: Article[]): string {
  return articles
    .map((a, i) => {
      const sections = a.sections.map((s) => `### ${s.heading} (#${s.id})\n${s.body.join("\n")}`).join("\n");
      return `[${i + 1}] ${a.title}\nNutshell:\n${a.nutshell.map((n) => `- ${n}`).join("\n")}\nRed flags:\n${a.redFlags.map((r) => `- ${r}`).join("\n")}\n${sections}`;
    })
    .join("\n\n---\n\n");
}

export function citationsFor(articles: Article[], used: number[]): Citation[] {
  const valid = [...new Set(used)].filter((n) => Number.isInteger(n) && n >= 1 && n <= articles.length);
  return valid.map((n) => {
    const a = articles[n - 1]!;
    return {
      n,
      slug: a.slug,
      title: a.title,
      sources: a.sourceIds.map((id) => getSource(id)).filter(Boolean).map((s) => formatSource(s!)),
    };
  });
}

export const GROUNDING_RULES = `You are Orizon, an educational assistant for medical students in Sri Lanka preparing for the ERPM and learning on ward rounds.
Rules:
- Use ONLY the numbered library articles provided. Cite them as [n]. Do not cite anything else.
- If the articles do not cover the question, say so plainly and set "covered" to false. Do not guess.
- Never give a drug dose that is not stated in the articles.
- If anything suggests an emergency, the first bullet must say to escalate to a senior now.
- You support learning. The clinical team makes decisions. Keep language plain and short.`;

export function aiAvailable(): boolean {
  return isGroqConfigured();
}

const cache = new Map<string, { at: number; value: unknown }>();
const CACHE_MS = 6 * 3_600_000;

/** Cached JSON completion to keep the free tier free. */
export async function groundedJson<T>(cacheKey: string, system: string, user: string): Promise<T | null> {
  const hit = cache.get(cacheKey);
  if (hit && Date.now() - hit.at < CACHE_MS) return hit.value as T;
  const result = await aiJsonCompletion<T>(AI_MODELS.smart, system, user, { fallbackModel: AI_MODELS.fast, maxRetries: 2 });
  if (!result.data) return null;
  if (cache.size > 500) cache.clear();
  cache.set(cacheKey, { at: Date.now(), value: result.data });
  return result.data;
}
