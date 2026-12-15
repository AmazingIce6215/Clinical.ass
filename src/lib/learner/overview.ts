import { getQuestion } from "@/lib/content";
import { isoDay, DAY_MS } from "./srs";
import type { AnswerRecord } from "./store";

export interface DayTally {
  day: string;
  date: number;
  answered: number;
  marks: number;
  maxMarks: number;
}

/** Questions answered on each of the last `days` days, oldest first. */
export function dailyTallies(answers: AnswerRecord[], now: number, days = 14): DayTally[] {
  const out: DayTally[] = [];
  const index = new Map<string, DayTally>();
  for (let i = days - 1; i >= 0; i--) {
    const date = now - i * DAY_MS;
    const t = { day: isoDay(date), date, answered: 0, marks: 0, maxMarks: 0 };
    out.push(t);
    index.set(t.day, t);
  }
  for (const a of answers) {
    const t = index.get(isoDay(a.at));
    if (!t) continue;
    t.answered += 1;
    t.marks += Math.max(0, a.marks);
    t.maxMarks += a.maxMarks;
  }
  return out;
}

export type MasteryBand = "unseen" | "low" | "mid" | "high";

export interface ArticleMastery {
  percent: number;
  answered: number;
  band: MasteryBand;
}

export function bandFor(percent: number | null): MasteryBand {
  if (percent === null) return "unseen";
  if (percent < 50) return "low";
  if (percent < 80) return "mid";
  return "high";
}

/** Latest attempt at each question, grouped by the article it belongs to. */
export function articleMastery(answers: AnswerRecord[]): Map<string, ArticleMastery> {
  const latest = new Map<string, AnswerRecord>();
  for (const a of answers) latest.set(a.questionId, a);
  const sums = new Map<string, { marks: number; max: number; n: number }>();
  for (const a of latest.values()) {
    const slug = getQuestion(a.questionId)?.articleSlug;
    if (!slug) continue;
    const s = sums.get(slug) ?? { marks: 0, max: 0, n: 0 };
    s.marks += Math.max(0, a.marks);
    s.max += a.maxMarks;
    s.n += 1;
    sums.set(slug, s);
  }
  const out = new Map<string, ArticleMastery>();
  for (const [slug, s] of sums) {
    const percent = s.max ? Math.round((s.marks / s.max) * 100) : 0;
    out.set(slug, { percent, answered: s.n, band: bandFor(percent) });
  }
  return out;
}

/** Share of all marks scored across every answer, as a whole percent. */
export function overallAccuracy(answers: AnswerRecord[]): number | null {
  let marks = 0;
  let max = 0;
  for (const a of answers) {
    marks += Math.max(0, a.marks);
    max += a.maxMarks;
  }
  return max ? Math.round((marks / max) * 100) : null;
}
