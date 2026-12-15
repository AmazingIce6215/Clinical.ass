"use client";

/**
 * Cloud sync for the learner profile. Works only for hosted (Supabase) accounts
 * and only once migration 00006 is applied; until then it quietly does nothing.
 */
import { createClient } from "@/lib/supabase/client";
import { getLearner, type LearnerState } from "./store";

const KEY = "orizon:learner:v1";
const EVENT = "orizon:learner-change";

export function mergeLearner(local: LearnerState, remote: Partial<LearnerState> | null): LearnerState {
  if (!remote) return local;
  const answers = new Map<string, LearnerState["answers"][number]>();
  for (const a of [...(remote.answers ?? []), ...local.answers]) answers.set(`${a.questionId}:${a.at}`, a);
  const cards = new Map<string, LearnerState["flashcards"][number]>();
  for (const c of [...(remote.flashcards ?? []), ...local.flashcards]) {
    const existing = cards.get(c.id);
    // Keep whichever copy has been reviewed more.
    if (!existing || c.schedule.reps + c.schedule.lapses >= existing.schedule.reps + existing.schedule.lapses) cards.set(c.id, c);
  }
  const read: Record<string, number> = { ...(remote.readArticles ?? {}) };
  for (const [slug, at] of Object.entries(local.readArticles)) read[slug] = Math.max(at, read[slug] ?? 0);
  return {
    version: 1,
    answers: [...answers.values()].sort((a, b) => a.at - b.at).slice(-5000),
    flashcards: [...cards.values()],
    readArticles: read,
    bookmarks: [...new Set([...(remote.bookmarks ?? []), ...local.bookmarks])],
    activeDays: [...new Set([...(remote.activeDays ?? []), ...local.activeDays])].sort().slice(-400),
    examDate: local.examDate ?? remote.examDate,
    displayName: local.displayName ?? remote.displayName,
  };
}

let timer: number | undefined;
let stop: (() => void) | null = null;

export async function startLearnerSync(userId: string) {
  stopLearnerSync();
  let supabase: ReturnType<typeof createClient>;
  try {
    supabase = createClient();
  } catch {
    return;
  }
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user || auth.user.id !== userId) return;

  const { data, error } = await supabase.from("learner_state").select("state").eq("user_id", userId).maybeSingle();
  if (error) return; // table not created yet, or offline
  const merged = mergeLearner(getLearner(), (data?.state as Partial<LearnerState>) ?? null);
  localStorage.setItem(KEY, JSON.stringify(merged));
  window.dispatchEvent(new StorageEvent("storage", { key: KEY }));

  const push = () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      void supabase.from("learner_state").upsert({ user_id: userId, state: getLearner(), updated_at: new Date().toISOString() });
    }, 3000);
  };
  push();
  window.addEventListener(EVENT, push);
  stop = () => window.removeEventListener(EVENT, push);
}

export function stopLearnerSync() {
  stop?.();
  stop = null;
  window.clearTimeout(timer);
}
