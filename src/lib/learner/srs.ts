/**
 * A small SM-2 style scheduler for flashcards.
 * Grades: 0 again, 1 hard, 2 good, 3 easy.
 */
export type Grade = 0 | 1 | 2 | 3;

export interface CardSchedule {
  /** Days until next review. */
  interval: number;
  ease: number;
  reps: number;
  lapses: number;
  /** ISO date (yyyy-mm-dd) the card is next due. */
  due: string;
}

export const DAY_MS = 86_400_000;

export function isoDay(date: Date | number): string {
  const d = new Date(date);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function newSchedule(now: number): CardSchedule {
  return { interval: 0, ease: 2.5, reps: 0, lapses: 0, due: isoDay(now) };
}

export function review(card: CardSchedule, grade: Grade, now: number): CardSchedule {
  let { interval, ease, reps, lapses } = card;
  if (grade === 0) {
    lapses += 1;
    reps = 0;
    interval = 1;
    ease = Math.max(1.3, ease - 0.2);
  } else {
    reps += 1;
    if (reps === 1) interval = grade === 3 ? 3 : 1;
    else if (reps === 2) interval = grade === 1 ? 3 : 6;
    else interval = Math.round(interval * (grade === 1 ? 1.2 : grade === 3 ? ease * 1.3 : ease));
    ease = Math.max(1.3, ease + (grade === 1 ? -0.15 : grade === 3 ? 0.15 : 0));
  }
  return { interval, ease: Math.round(ease * 100) / 100, reps, lapses, due: isoDay(now + interval * DAY_MS) };
}

export function isDue(card: CardSchedule, now: number): boolean {
  return card.due <= isoDay(now);
}
