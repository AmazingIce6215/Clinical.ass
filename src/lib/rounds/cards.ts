"use client";

/**
 * De-identified rounds patient cards. Saved on this device, filtered for
 * identifiers before saving, and deleted automatically when they expire.
 */
import { useSyncExternalStore } from "react";
import { redact, type IdentifierFinding } from "./deidentify";

export type AgeBand = "neonate" | "infant" | "child" | "adolescent" | "18-29" | "30-44" | "45-59" | "60-74" | "75-89" | "90+";
export type Sex = "female" | "male" | "other";

export const AGE_BANDS: AgeBand[] = ["neonate", "infant", "child", "adolescent", "18-29", "30-44", "45-59", "60-74", "75-89", "90+"];

export interface RoundsTask {
  id: string;
  text: string;
  done: boolean;
}

export interface PatientCard {
  id: string;
  /** A ward label you choose, e.g. "Bed 4" or "Ward 7 – red tag". Never a name. */
  label: string;
  ageBand: AgeBand;
  sex: Sex;
  problem: string;
  history: string;
  findings: string;
  investigations: string;
  impression: string;
  plan: string;
  tasks: RoundsTask[];
  createdAt: number;
  expiresAt: number;
}

export type CardDraft = Omit<PatientCard, "id" | "createdAt" | "expiresAt" | "tasks"> & { tasks?: RoundsTask[] };

const KEY = "orizon:rounds:v1";
const EVENT = "orizon:rounds-change";
export const DEFAULT_TTL_HOURS = 48;
const TEXT_FIELDS = ["label", "problem", "history", "findings", "investigations", "impression", "plan"] as const;

let cache: PatientCard[] | null = null;
const emptyList: PatientCard[] = [];

function readAll(now = Date.now()): PatientCard[] {
  if (typeof window === "undefined") return emptyList;
  if (!cache) {
    try {
      cache = JSON.parse(localStorage.getItem(KEY) ?? "[]") as PatientCard[];
    } catch {
      cache = [];
    }
  }
  const live = cache.filter((c) => c.expiresAt > now);
  if (live.length !== cache.length) {
    cache = live;
    localStorage.setItem(KEY, JSON.stringify(live));
  }
  return cache;
}

function writeAll(cards: PatientCard[]) {
  cache = cards;
  localStorage.setItem(KEY, JSON.stringify(cards));
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(notify: () => void) {
  window.addEventListener(EVENT, notify);
  return () => window.removeEventListener(EVENT, notify);
}

export function useRoundsCards(): PatientCard[] {
  return useSyncExternalStore(subscribe, () => readAll(), () => emptyList);
}

/** Remove identifiers from every free-text field. Returns what was removed. */
export function sanitiseDraft<T extends Partial<CardDraft>>(draft: T): { draft: T; findings: Array<IdentifierFinding & { field: string }> } {
  const out = { ...draft };
  const findings: Array<IdentifierFinding & { field: string }> = [];
  for (const field of TEXT_FIELDS) {
    const value = out[field];
    if (typeof value !== "string") continue;
    const r = redact(value, { capitalisedPairs: false });
    (out as Record<string, unknown>)[field] = r.text;
    findings.push(...r.findings.map((f) => ({ ...f, field })));
  }
  if (out.tasks) {
    out.tasks = out.tasks.map((t) => {
      const r = redact(t.text, { capitalisedPairs: false });
      findings.push(...r.findings.map((f) => ({ ...f, field: "tasks" })));
      return { ...t, text: r.text };
    });
  }
  return { draft: out, findings };
}

export function saveCard(draft: CardDraft, ttlHours = DEFAULT_TTL_HOURS, now = Date.now()): PatientCard {
  const { draft: clean } = sanitiseDraft(draft);
  const card: PatientCard = {
    ...clean,
    tasks: clean.tasks ?? [],
    id: `pc-${now.toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    createdAt: now,
    expiresAt: now + ttlHours * 3_600_000,
  };
  writeAll([...readAll(now), card]);
  return card;
}

export function updateCard(id: string, patch: Partial<CardDraft>) {
  const { draft: clean } = sanitiseDraft(patch);
  writeAll(readAll().map((c) => (c.id === id ? { ...c, ...clean } : c)));
}

export function deleteCard(id: string) {
  writeAll(readAll().filter((c) => c.id !== id));
}

export function extendCard(id: string, hours: number) {
  writeAll(readAll().map((c) => (c.id === id ? { ...c, expiresAt: c.expiresAt + hours * 3_600_000 } : c)));
}

export function clearAllCards() {
  writeAll([]);
}

/** For tests. */
export function resetRoundsCache() {
  cache = null;
}
