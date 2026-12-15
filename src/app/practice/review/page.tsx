"use client";

import Link from "next/link";
import { BookOpenText, PartyPopper, Trash2 } from "lucide-react";
import { useState } from "react";
import { useNow } from "@/lib/use-now";
import { AppShell } from "@/components/app-shell";
import { dueFlashcards, gradeFlashcard, removeFlashcard, useLearner } from "@/lib/learner/store";
import type { Grade } from "@/lib/learner/srs";

const GRADES: Array<{ grade: Grade; label: string; hint: string; className: string }> = [
  { grade: 0, label: "Again", hint: "1", className: "border-danger/30 bg-danger-soft text-danger" },
  { grade: 1, label: "Hard", hint: "2", className: "border-warning/30 bg-warning-soft text-warning" },
  { grade: 2, label: "Good", hint: "3", className: "border-success/30 bg-success-soft text-success" },
  { grade: 3, label: "Easy", hint: "4", className: "border-info/30 bg-info-soft text-info" },
];

export default function ReviewPage() {
  const learner = useLearner();
  const now = useNow();
  const [flipped, setFlipped] = useState(false);
  const [done, setDone] = useState(0);
  const due = now ? dueFlashcards(learner, now) : [];
  const card = due[0];

  const grade = (g: Grade) => {
    if (!card) return;
    gradeFlashcard(card.id, g);
    setFlipped(false);
    setDone((d) => d + 1);
  };

  return (
    <AppShell backHref="/practice" title="Flashcards" subtitle={`${due.length} due · ${learner.flashcards.length} total`}>
      <div className="mx-auto max-w-2xl space-y-5">
        {card ? (
          <>
            <div className="flex items-center justify-between text-xs text-muted">
              <span>{done} reviewed this session</span>
              <span className="font-mono">{due.length} left</span>
            </div>
            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              onKeyDown={(e) => {
                if (e.key === " ") { e.preventDefault(); setFlipped((f) => !f); }
                if (flipped && /^[1-4]$/.test(e.key)) grade((Number(e.key) - 1) as Grade);
              }}
              className="flip-card block w-full text-left"
              aria-label={flipped ? "Answer side. Press 1 to 4 to grade." : "Question side. Press space to flip."}
            >
              <div className="flip-card__inner min-h-[320px]" data-flipped={flipped}>
                <div className="flip-card__face surface-card min-h-[320px]">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Question</p>
                  <p className="reading mt-3 whitespace-pre-line">{card.front}</p>
                  <p className="mt-6 text-xs text-muted">Tap to reveal</p>
                </div>
                <div className="flip-card__face flip-card__back surface-card overflow-y-auto">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">Answer</p>
                  <p className="reading mt-3 whitespace-pre-line text-[16px]">{card.back}</p>
                </div>
              </div>
            </button>
            {flipped ? (
              <div className="grid grid-cols-4 gap-2">
                {GRADES.map((g) => (
                  <button key={g.grade} type="button" onClick={() => grade(g.grade)} className={`min-h-12 rounded-[12px] border text-sm font-semibold ${g.className}`}>
                    {g.label}
                    <span className="ml-1 hidden font-mono text-[10px] opacity-60 sm:inline">{g.hint}</span>
                  </button>
                ))}
              </div>
            ) : (
              <button type="button" onClick={() => setFlipped(true)} className="min-h-12 w-full rounded-[12px] bg-brand text-sm font-semibold text-surface">Show answer</button>
            )}
            <div className="flex items-center justify-between text-sm">
              {card.articleSlug ? (
                <Link href={`/library/${card.articleSlug}`} className="inline-flex items-center gap-1.5 font-medium text-brand-strong hover:underline"><BookOpenText aria-hidden="true" className="h-4 w-4" /> Open article</Link>
              ) : <span />}
              <button type="button" onClick={() => { removeFlashcard(card.id); setFlipped(false); }} className="inline-flex items-center gap-1.5 text-muted hover:text-danger"><Trash2 aria-hidden="true" className="h-4 w-4" /> Delete card</button>
            </div>
          </>
        ) : (
          <div className="surface-card py-14 text-center">
            <PartyPopper aria-hidden="true" className="mx-auto h-10 w-10 text-accent" />
            <p className="mt-3 text-lg font-semibold text-foreground">{done ? "All caught up." : learner.flashcards.length ? "Nothing due right now." : "No flashcards yet."}</p>
            <p className="mx-auto mt-1 max-w-sm text-sm text-muted">
              {learner.flashcards.length ? "Come back tomorrow. Cards return just before you'd forget them." : "Answer questions in the bank: every miss becomes a card automatically. You can also make cards from any article."}
            </p>
            <Link href="/practice/session?count=10" className="mt-5 inline-flex min-h-11 items-center rounded-[10px] bg-accent px-5 text-sm font-semibold text-accent-foreground">Practise 10 questions</Link>
          </div>
        )}
      </div>
    </AppShell>
  );
}
