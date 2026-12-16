"use client";

/**
 * Cloud sync for the learner profile. Works only for hosted (Supabase) accounts
 * and only once migration 00006 is applied; until then it quietly does nothing.
 */
import { useSyncExternalStore } from "react";
import { createClient } from "@/lib/supabase/client";
import { getLearner, type LearnerState } from "./store";

const KEY = "orizon:learner:v1";
const EVENT = "orizon:learner-change";

const TOMBSTONE_DAYS = 120;

function mergeTimes(a: Record<string, number> = {}, b: Record<string, number> = {}): Record<string, number> {
  const out: Record<string, number> = { ...a };
  for (const [k, t] of Object.entries(b)) out[k] = Math.max(t, out[k] ?? 0);
  return out;
}

export function mergeLearner(local: LearnerState, remote: Partial<LearnerState> | null, now = Date.now()): LearnerState {
  if (!remote) return local;
  const cutoff = now - TOMBSTONE_DAYS * 86_400_000;
  const deleted = Object.fromEntries(
    Object.entries(mergeTimes(remote.deleted, local.deleted)).filter(([, t]) => t >= cutoff),
  );
  const bookmarkedAt = mergeTimes(remote.bookmarkedAt, local.bookmarkedAt);
  const answers = new Map<string, LearnerState["answers"][number]>();
  for (const a of [...(remote.answers ?? []), ...local.answers]) answers.set(`${a.questionId}:${a.at}`, a);
  const cards = new Map<string, LearnerState["flashcards"][number]>();
  for (const c of [...(remote.flashcards ?? []), ...local.flashcards]) {
    const existing = cards.get(c.id);
    // Keep whichever copy has been reviewed more.
    if (!existing || c.schedule.reps + c.schedule.lapses >= existing.schedule.reps + existing.schedule.lapses) cards.set(c.id, c);
  }
  const notes: NonNullable<LearnerState["notes"]> = { ...(remote.notes ?? {}) };
  for (const [slug, note] of Object.entries(local.notes ?? {})) {
    if (!notes[slug] || note.at >= notes[slug].at) notes[slug] = note;
  }
  const read: Record<string, number> = { ...(remote.readArticles ?? {}) };
  for (const [slug, at] of Object.entries(local.readArticles)) read[slug] = Math.max(at, read[slug] ?? 0);
  return {
    version: 1,
    answers: [...answers.values()].sort((a, b) => a.at - b.at).slice(-5000),
    // A card deleted after it was created stays deleted on every device.
    flashcards: [...cards.values()].filter((c) => !((deleted[`card:${c.id}`] ?? -1) >= c.createdAt)),
    readArticles: read,
    bookmarks: [...new Set([...(remote.bookmarks ?? []), ...local.bookmarks])].filter(
      (slug) => !((deleted[`bookmark:${slug}`] ?? -1) > (bookmarkedAt[slug] ?? 0)),
    ),
    bookmarkedAt,
    deleted,
    activeDays: [...new Set([...(remote.activeDays ?? []), ...local.activeDays])].sort().slice(-400),
    notes,
    examDate: local.examDate ?? remote.examDate,
    displayName: local.displayName ?? remote.displayName,
  };
}

/**
 * "local": not signed in, progress lives on this device only.
 * "unavailable": signed in but cloud sync is not switched on yet (or offline).
 */
export type SyncStatus = "local" | "syncing" | "synced" | "unavailable";

let status = "local" as SyncStatus;
let lastSyncedAt: number | null = null;
const listeners = new Set<() => void>();

function setStatus(next: SyncStatus) {
  status = next;
  if (next === "synced") lastSyncedAt = Date.now();
  for (const l of listeners) l();
}

export function getSyncStatus(): { status: SyncStatus; lastSyncedAt: number | null } {
  return snapshot;
}

let snapshot: { status: SyncStatus; lastSyncedAt: number | null } = { status, lastSyncedAt };
listeners.add(() => {
  snapshot = { status, lastSyncedAt };
});

export function useSyncStatus() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => snapshot,
    () => snapshot,
  );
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

  setStatus("syncing");
  const { data, error } = await supabase.from("learner_state").select("state").eq("user_id", userId).maybeSingle();
  if (error) {
    setStatus("unavailable"); // table not created yet, or offline
    return;
  }
  const merged = mergeLearner(getLearner(), (data?.state as Partial<LearnerState>) ?? null);
  localStorage.setItem(KEY, JSON.stringify(merged));
  window.dispatchEvent(new StorageEvent("storage", { key: KEY }));

  const push = () => {
    window.clearTimeout(timer);
    setStatus("syncing");
    timer = window.setTimeout(() => {
      void supabase
        .from("learner_state")
        .upsert({ user_id: userId, state: getLearner(), updated_at: new Date().toISOString() })
        .then(({ error: pushError }) => setStatus(pushError ? "unavailable" : "synced"));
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
  if (status !== "local") setStatus("local");
}
