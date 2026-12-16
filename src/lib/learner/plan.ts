/**
 * A day-by-day study plan worked out from the exam date and what the learner
 * has already done. Pure functions so it is easy to test and reason about.
 */
import { isoDay, DAY_MS } from "./srs";
import type { LearnerState } from "./store";

export interface PlanInput {
  learner: LearnerState;
  now: number;
  /** Core (exam) topics first, in syllabus order; then the rest. */
  coreSlugs: string[];
  otherSlugs: string[];
  /** Ids of every question in the bank. */
  questionIds: string[];
  /** Article slugs the learner is weakest on, weakest first. */
  weakSlugs?: string[];
}

export interface StudyPlan {
  phase: "no-date" | "learn" | "revise" | "past";
  daysLeft: number | null;
  /** Days left for new material, after keeping the last week for revision. */
  studyDays: number;
  readToday: string[];
  readTarget: number;
  readDoneToday: number;
  questionTarget: number;
  questionsDoneToday: number;
  coreLeft: number;
  questionsLeft: number;
}

const DEFAULT_HORIZON = 60;
const REVISION_DAYS = 7;

export function studyPlan({ learner, now, coreSlugs, otherSlugs, questionIds, weakSlugs = [] }: PlanInput): StudyPlan {
  const today = isoDay(now);
  let daysLeft: number | null = null;
  if (learner.examDate) {
    const exam = new Date(`${learner.examDate}T00:00:00`).getTime();
    daysLeft = Math.ceil((exam - now) / DAY_MS);
  }
  const phase: StudyPlan["phase"] =
    daysLeft === null ? "no-date" : daysLeft < 0 ? "past" : daysLeft <= REVISION_DAYS ? "revise" : "learn";

  const horizon = daysLeft === null ? DEFAULT_HORIZON : Math.max(0, daysLeft);
  const studyDays = Math.max(1, horizon > REVISION_DAYS * 2 ? horizon - REVISION_DAYS : horizon);

  const readAt = learner.readArticles;
  const readDoneToday = Object.values(readAt).filter((t) => isoDay(t) === today).length;
  const readBeforeToday = (slug: string) => readAt[slug] !== undefined && isoDay(readAt[slug]) !== today;
  const unreadCore = coreSlugs.filter((s) => !readBeforeToday(s));
  const unreadOther = otherSlugs.filter((s) => !readBeforeToday(s));
  const coreLeft = coreSlugs.filter((s) => readAt[s] === undefined).length;

  const pool = unreadCore.length ? unreadCore : unreadOther;
  const readTarget = phase === "revise" || phase === "past" ? 0 : pool.length ? Math.max(1, Math.ceil(pool.length / studyDays)) : 0;
  // Weak topics jump the queue, then syllabus order.
  const weakFirst = [...weakSlugs.filter((s) => pool.includes(s)), ...pool.filter((s) => !weakSlugs.includes(s))];
  const readToday = weakFirst.slice(0, Math.min(readTarget, 6));

  const seen = new Set(learner.answers.map((a) => a.questionId));
  const questionsLeft = questionIds.filter((id) => !seen.has(id)).length;
  const questionsDoneToday = learner.answers.filter((a) => isoDay(a.at) === today).length;
  const questionTarget =
    phase === "revise" ? 50 : phase === "past" ? 0 : questionsLeft ? Math.min(60, Math.max(5, Math.ceil(questionsLeft / studyDays))) : 20;

  return { phase, daysLeft, studyDays, readToday, readTarget, readDoneToday, questionTarget, questionsDoneToday, coreLeft, questionsLeft };
}
