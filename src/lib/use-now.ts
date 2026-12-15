"use client";

import { useSyncExternalStore } from "react";

/*
 * The current time, refreshed once a minute. useSyncExternalStore needs a
 * snapshot that stays the same between renders, so we keep a cached value
 * instead of calling Date.now() inside the snapshot (which loops forever).
 * Returns 0 during server rendering.
 */
let clockNow = 0;
const listeners = new Set<() => void>();
let timer: number | undefined;

function subscribe(notify: () => void) {
  listeners.add(notify);
  if (timer === undefined) {
    timer = window.setInterval(() => {
      clockNow = Date.now();
      listeners.forEach((l) => l());
    }, 60_000);
  }
  return () => {
    listeners.delete(notify);
    if (!listeners.size && timer !== undefined) {
      window.clearInterval(timer);
      timer = undefined;
    }
  };
}

function read() {
  if (!clockNow) clockNow = Date.now();
  return clockNow;
}

export function useNow(): number {
  return useSyncExternalStore(subscribe, read, () => 0);
}
