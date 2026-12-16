"use client";

/**
 * The learner profile: answers, flashcards, reading, streak and exam date.
 * Stored on this device first so the app works offline. When cloud sync is
 * switched on, the same shape is mirrored to Supabase (see supabase/migrations).
 */
import { useSyncExternalStore } from "react";
import { getQuestion, type Question } from "@/lib/content";
import { isDue, isoDay, newSchedule, review, type CardSchedule, type Grade } from "./srs";

export interface AnswerRecord {
  questionId: string;
  at: number;
  marks: number;
  maxMarks: number;
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  articleSlug?: string;
  questionId?: string;
  createdAt: number;
  schedule: CardSchedule;
}

export interface LearnerState {
  version: 1;
  answers: AnswerRecord[];
  flashcards: Flashcard[];
  readArticles: Record<string, number>;
  bookmarks: string[];
  activeDays: string[];
  examDate?: string;
  displayName?: string;
  /** When each bookmark was added, so a later delete on another device wins. */
  bookmarkedAt?: Record<string, number>;
  /** Tombstones ("card:<id>", "bookmark:<slug>") so deletions survive a sync merge. */
  deleted?: Record<string, number>;
  /** Personal notes per article. An empty text with a newer time means deleted. */
  notes?: Record<string, ArticleNote>;
}

export interface ArticleNote {
  text: string;
  at: number;
}

const KEY = "orizon:learner:v1";
const EVENT = "orizon:learner-change";
const empty: LearnerState = { version: 1, answers: [], flashcards: [], readArticles: {}, bookmarks: [], activeDays: [] };

let cache: LearnerState | null = null;

function read(): LearnerState {
  if (cache) return cache;
  if (typeof window === "undefined") return empty;
  try {
    const raw = localStorage.getItem(KEY);
    cache = raw ? { ...empty, ...(JSON.parse(raw) as LearnerState) } : empty;
  } catch {
    cache = empty;
  }
  return cache;
}

function write(next: LearnerState) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // storage full or blocked: keep the in-memory copy
  }
  window.dispatchEvent(new Event(EVENT));
}

function update(fn: (s: LearnerState) => LearnerState) {
  write(fn(read()));
}

function subscribe(notify: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      notify();
    }
  };
  window.addEventListener(EVENT, notify);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(EVENT, notify);
    window.removeEventListener("storage", onStorage);
  };
}

export function useLearner(): LearnerState {
  return useSyncExternalStore(subscribe, read, () => empty);
}

export function getLearner(): LearnerState {
  return read();
}

/** For tests. */
export function resetLearner() {
  cache = null;
  if (typeof window !== "undefined") localStorage.removeItem(KEY);
}

function markActive(s: LearnerState, now: number): string[] {
  const day = isoDay(now);
  return s.activeDays.includes(day) ? s.activeDays : [...s.activeDays, day].slice(-400);
}

export function recordAnswer(q: Question, marks: number, maxMarks: number, now = Date.now()) {
  update((s) => {
    const next: LearnerState = {
      ...s,
      answers: [...s.answers, { questionId: q.id, at: now, marks, maxMarks }].slice(-5000),
      activeDays: markActive(s, now),
    };
    // A missed question becomes a flashcard automatically.
    if (marks < maxMarks && !s.flashcards.some((c) => c.questionId === q.id)) {
      next.flashcards = [...s.flashcards, flashcardFromQuestion(q, now)];
    }
    return next;
  });
}

export function flashcardFromQuestion(q: Question, now: number): Flashcard {
  if (q.kind === "sba") {
    return {
      id: `fc-${q.id}`,
      front: q.stem,
      back: `${q.options[q.answerIndex]}\n\n${q.explanation}`,
      articleSlug: q.articleSlug,
      questionId: q.id,
      createdAt: now,
      schedule: newSchedule(now),
    };
  }
  return {
    id: `fc-${q.id}`,
    front: `${q.stem}\n${q.items.map((i) => `• ${i.text}`).join("\n")}`,
    back: q.items.map((i) => `${i.answer ? "True" : "False"}: ${i.text} ${i.explanation}`).join("\n"),
    articleSlug: q.articleSlug,
    questionId: q.id,
    createdAt: now,
    schedule: newSchedule(now),
  };
}

export function addFlashcard(front: string, back: string, articleSlug?: string, now = Date.now()) {
  update((s) => ({
    ...s,
    flashcards: [
      ...s.flashcards,
      { id: `fc-${now.toString(36)}-${Math.random().toString(36).slice(2, 7)}`, front, back, articleSlug, createdAt: now, schedule: newSchedule(now) },
    ],
  }));
}

export function gradeFlashcard(id: string, grade: Grade, now = Date.now()) {
  update((s) => ({
    ...s,
    flashcards: s.flashcards.map((c) => (c.id === id ? { ...c, schedule: review(c.schedule, grade, now) } : c)),
    activeDays: markActive(s, now),
  }));
}

export function removeFlashcard(id: string, now = Date.now()) {
  update((s) => ({
    ...s,
    flashcards: s.flashcards.filter((c) => c.id !== id),
    deleted: { ...s.deleted, [`card:${id}`]: now },
  }));
}

export function markArticleRead(slug: string, now = Date.now()) {
  update((s) => ({ ...s, readArticles: { ...s.readArticles, [slug]: now }, activeDays: markActive(s, now) }));
}

export function toggleBookmark(slug: string, now = Date.now()) {
  update((s) => {
    if (s.bookmarks.includes(slug)) {
      return { ...s, bookmarks: s.bookmarks.filter((b) => b !== slug), deleted: { ...s.deleted, [`bookmark:${slug}`]: now } };
    }
    return { ...s, bookmarks: [...s.bookmarks, slug], bookmarkedAt: { ...s.bookmarkedAt, [slug]: now } };
  });
}

/** Save (or clear, with empty text) the learner's own note on an article. */
export function setArticleNote(slug: string, text: string, now = Date.now()) {
  const trimmed = text.slice(0, 5000);
  update((s) => ({ ...s, notes: { ...s.notes, [slug]: { text: trimmed, at: now } } }));
}

export function setExamDate(date: string | undefined) {
  update((s) => ({ ...s, examDate: date }));
}

export function dueFlashcards(s: LearnerState, now = Date.now()): Flashcard[] {
  return s.flashcards.filter((c) => isDue(c.schedule, now));
}

export function streak(s: LearnerState, now = Date.now()): number {
  const days = new Set(s.activeDays);
  let count = 0;
  let cursor = now;
  // Today not done yet does not break the streak.
  if (!days.has(isoDay(cursor))) cursor -= 86_400_000;
  while (days.has(isoDay(cursor))) {
    count += 1;
    cursor -= 86_400_000;
  }
  return count;
}

export interface TopicStat {
  topic: string;
  subject: Question["subject"];
  articleSlug?: string;
  marks: number;
  maxMarks: number;
  percent: number;
}

/** Latest attempt per question, grouped by topic, weakest first. */
export function topicStats(s: LearnerState): TopicStat[] {
  const latest = new Map<string, AnswerRecord>();
  for (const a of s.answers) latest.set(a.questionId, a);
  const byTopic = new Map<string, TopicStat>();
  for (const a of latest.values()) {
    const q = getQuestion(a.questionId);
    if (!q) continue;
    const t = byTopic.get(q.topic) ?? { topic: q.topic, subject: q.subject, articleSlug: q.articleSlug, marks: 0, maxMarks: 0, percent: 0 };
    t.marks += a.marks;
    t.maxMarks += a.maxMarks;
    byTopic.set(q.topic, t);
  }
  return [...byTopic.values()]
    .map((t) => ({ ...t, percent: t.maxMarks ? Math.round((Math.max(0, t.marks) / t.maxMarks) * 100) : 0 }))
    .sort((a, b) => a.percent - b.percent);
}

export function answeredIds(s: LearnerState): Set<string> {
  return new Set(s.answers.map((a) => a.questionId));
}

export function daysUntil(date: string | undefined, now = Date.now()): number | null {
  if (!date) return null;
  const target = new Date(`${date}T00:00:00`).getTime();
  if (Number.isNaN(target)) return null;
  return Math.ceil((target - new Date(isoDay(now) + "T00:00:00").getTime()) / 86_400_000);
}
