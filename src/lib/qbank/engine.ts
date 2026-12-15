import { SUBJECT_PAPER, type ErpmPaper, type Question, type Subject } from "@/lib/content/types";

/** A learner's answer. SBA: chosen option index. T/F: one entry per statement (null = not answered). */
export type QuestionResponse =
  | { kind: "sba"; choice: number | null }
  | { kind: "tf"; choices: Array<boolean | null> };

export interface ScoreOptions {
  /** Subtract a mark for each wrong T/F statement. Off by default. */
  negativeMarking?: boolean;
}

export interface QuestionScore {
  marks: number;
  maxMarks: number;
  /** True only when every part is right. */
  fullyCorrect: boolean;
}

export function emptyResponse(q: Question): QuestionResponse {
  return q.kind === "sba"
    ? { kind: "sba", choice: null }
    : { kind: "tf", choices: q.items.map(() => null) };
}

export function isAnswered(q: Question, r: QuestionResponse | undefined): boolean {
  if (!r) return false;
  if (q.kind === "sba" && r.kind === "sba") return r.choice !== null;
  if (q.kind === "tf" && r.kind === "tf") return r.choices.some((c) => c !== null);
  return false;
}

export function scoreQuestion(q: Question, r: QuestionResponse | undefined, options: ScoreOptions = {}): QuestionScore {
  if (q.kind === "sba") {
    const correct = r?.kind === "sba" && r.choice === q.answerIndex;
    return { marks: correct ? 1 : 0, maxMarks: 1, fullyCorrect: correct };
  }

  const choices = r?.kind === "tf" ? r.choices : [];
  let marks = 0;
  let allRight = true;
  q.items.forEach((item, i) => {
    const c = choices[i];
    if (c === null || c === undefined) {
      allRight = false;
      return;
    }
    if (c === item.answer) marks += 1;
    else {
      allRight = false;
      if (options.negativeMarking) marks -= 1;
    }
  });
  return { marks, maxMarks: q.items.length, fullyCorrect: allRight };
}

export interface SessionResult {
  marks: number;
  maxMarks: number;
  percent: number;
  /** ERPM Part I pass mark is 50% per paper. */
  passed: boolean;
  bySubject: Partial<Record<Subject, { marks: number; maxMarks: number }>>;
}

export const ERPM_PASS_PERCENT = 50;

export function scoreSession(
  questions: Question[],
  responses: Record<string, QuestionResponse>,
  options: ScoreOptions = {},
): SessionResult {
  let marks = 0;
  let maxMarks = 0;
  const bySubject: SessionResult["bySubject"] = {};
  for (const q of questions) {
    const s = scoreQuestion(q, responses[q.id], options);
    marks += s.marks;
    maxMarks += s.maxMarks;
    const bucket = (bySubject[q.subject] ??= { marks: 0, maxMarks: 0 });
    bucket.marks += s.marks;
    bucket.maxMarks += s.maxMarks;
  }
  const percent = maxMarks === 0 ? 0 : Math.max(0, Math.round((marks / maxMarks) * 1000) / 10);
  return { marks, maxMarks, percent, passed: percent >= ERPM_PASS_PERCENT, bySubject };
}

/** Deterministic shuffle so a seeded session can be resumed. */
export function seededShuffle<T>(items: T[], seed: number): T[] {
  const out = [...items];
  let s = seed >>> 0 || 1;
  const rand = () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return ((s >>> 0) % 1_000_000) / 1_000_000;
  };
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export interface SessionSpec {
  subjects?: Subject[];
  kinds?: Array<Question["kind"]>;
  count?: number;
  /** Put these question ids first (for example, ones due for review). */
  prioritise?: string[];
  seed?: number;
}

export function buildSession(bank: Question[], spec: SessionSpec = {}): Question[] {
  const filtered = bank.filter(
    (q) =>
      (!spec.subjects?.length || spec.subjects.includes(q.subject)) &&
      (!spec.kinds?.length || spec.kinds.includes(q.kind)),
  );
  const shuffled = seededShuffle(filtered, spec.seed ?? Date.now());
  const priority = new Set(spec.prioritise ?? []);
  const ordered = [...shuffled.filter((q) => priority.has(q.id)), ...shuffled.filter((q) => !priority.has(q.id))];
  return spec.count ? ordered.slice(0, spec.count) : ordered;
}

/** Real ERPM Part I papers have 50 questions each. */
export const ERPM_PAPER_LENGTH = 50;
/** Practice timing only: the official time per paper is set by the SLMC for each sitting. */
export const PRACTICE_MINUTES_PER_QUESTION = 2;

export interface MockPaper {
  paper: ErpmPaper;
  questions: Question[];
  minutes: number;
  /** True when the bank has fewer than 50 questions for this paper. */
  isMini: boolean;
}

export function buildMockPaper(bank: Question[], paper: ErpmPaper, seed = Date.now()): MockPaper {
  const pool = bank.filter((q) => SUBJECT_PAPER[q.subject] === paper);
  // Interleave subjects so a mini paper still covers each one.
  const bySubject = new Map<Subject, Question[]>();
  for (const q of seededShuffle(pool, seed)) {
    const list = bySubject.get(q.subject) ?? [];
    list.push(q);
    bySubject.set(q.subject, list);
  }
  const questions: Question[] = [];
  while (questions.length < ERPM_PAPER_LENGTH && [...bySubject.values()].some((l) => l.length)) {
    for (const list of bySubject.values()) {
      const next = list.shift();
      if (next) questions.push(next);
      if (questions.length >= ERPM_PAPER_LENGTH) break;
    }
  }
  return {
    paper,
    questions,
    minutes: questions.length * PRACTICE_MINUTES_PER_QUESTION,
    isMini: questions.length < ERPM_PAPER_LENGTH,
  };
}
