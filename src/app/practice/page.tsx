"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, GalleryVerticalEnd, Shuffle, Timer } from "lucide-react";
import { useState } from "react";
import { useNow } from "@/lib/use-now";
import { AppShell } from "@/components/app-shell";
import { PAPER_LABEL, QUESTIONS, SUBJECT_LABEL, questionsForSubject, type Subject } from "@/lib/content";
import { dueFlashcards, topicStats, useLearner } from "@/lib/learner/store";

const SUBJECTS = Object.keys(SUBJECT_LABEL) as Subject[];

export default function PracticePage() {
  const router = useRouter();
  const learner = useLearner();
  const now = useNow();
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [kind, setKind] = useState<"all" | "sba" | "tf">("all");
  const [count, setCount] = useState(10);
  const [unseen, setUnseen] = useState(false);

  const answered = new Set(learner.answers.map((a) => a.questionId));
  const due = now ? dueFlashcards(learner, now).length : 0;
  const stats = topicStats(learner);

  const start = () => {
    const params = new URLSearchParams();
    if (subjects.length) params.set("subjects", subjects.join(","));
    if (kind !== "all") params.set("kind", kind);
    if (unseen) params.set("unseen", "1");
    params.set("count", String(count));
    router.push(`/practice/session?${params.toString()}`);
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <header className="border-b border-border pb-5">
          <p className="section-label">Practice</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-4xl">Questions that teach.</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted sm:text-base">
            {QUESTIONS.length} ERPM-style questions in the new Part I format: True/False and single best answer. Every explanation links to the article paragraph and public guideline behind it.
          </p>
        </header>

        <div className="grid gap-4 md:grid-cols-3">
          <Link href="/practice/mock" className="surface-card surface-card--interactive">
            <Timer aria-hidden="true" className="h-5 w-5 text-accent" />
            <p className="mt-3 font-semibold text-foreground">Mock papers</p>
            <p className="mt-1 text-sm text-muted">Timed Part I papers with the real subject mix and a 50% pass line.</p>
          </Link>
          <Link href="/practice/review" className="surface-card surface-card--interactive">
            <GalleryVerticalEnd aria-hidden="true" className="h-5 w-5 text-brand-strong" />
            <p className="mt-3 font-semibold text-foreground">Flashcards {due ? <span className="ml-1 rounded-full bg-accent px-2 py-0.5 text-xs text-accent-foreground">{due} due</span> : null}</p>
            <p className="mt-1 text-sm text-muted">Every question you miss becomes a card, scheduled with spaced repetition.</p>
          </Link>
          <Link href="/practice/session?count=10" className="surface-card surface-card--interactive">
            <Shuffle aria-hidden="true" className="h-5 w-5 text-brand-strong" />
            <p className="mt-3 font-semibold text-foreground">Quickfire 10</p>
            <p className="mt-1 text-sm text-muted">Ten mixed questions, instant explanations. Good for a bus ride.</p>
          </Link>
        </div>

        <section aria-labelledby="custom" className="surface-card space-y-5">
          <h2 id="custom" className="text-lg font-semibold tracking-[-0.02em] text-foreground">Build a session</h2>
          <fieldset>
            <legend className="text-sm font-medium text-foreground">Subjects</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              <button type="button" className="chip" aria-pressed={!subjects.length} onClick={() => setSubjects([])}>All</button>
              {SUBJECTS.map((s) => {
                const n = questionsForSubject(s).length;
                const done = questionsForSubject(s).filter((q) => answered.has(q.id)).length;
                return (
                  <button key={s} type="button" className="chip" aria-pressed={subjects.includes(s)} onClick={() => setSubjects((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]))}>
                    {SUBJECT_LABEL[s]} <span className="font-mono text-[11px] opacity-70">{done}/{n}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>
          <div className="flex flex-wrap gap-6">
            <fieldset>
              <legend className="text-sm font-medium text-foreground">Format</legend>
              <div className="mt-2 flex gap-2">
                {(["all", "sba", "tf"] as const).map((k) => (
                  <button key={k} type="button" className="chip" aria-pressed={kind === k} onClick={() => setKind(k)}>
                    {k === "all" ? "Mixed" : k === "sba" ? "SBA" : "True/False"}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="text-sm font-medium text-foreground">Questions</legend>
              <div className="mt-2 flex gap-2">
                {[5, 10, 20, 50].map((n) => (
                  <button key={n} type="button" className="chip" aria-pressed={count === n} onClick={() => setCount(n)}>{n}</button>
                ))}
              </div>
            </fieldset>
            <label className="flex items-end gap-2 pb-2 text-sm text-foreground">
              <input type="checkbox" checked={unseen} onChange={(e) => setUnseen(e.target.checked)} className="h-4 w-4 accent-[var(--accent)]" /> Unseen only
            </label>
          </div>
          <button type="button" onClick={start} className="inline-flex min-h-12 items-center gap-2 rounded-[12px] bg-accent px-6 text-sm font-semibold text-accent-foreground">
            Start practising <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </button>
        </section>

        {stats.length ? (
          <section className="surface-card">
            <h2 className="text-lg font-semibold tracking-[-0.02em] text-foreground">By topic</h2>
            <ul className="mt-3 divide-y divide-border">
              {stats.map((t) => (
                <li key={t.topic} className="flex items-center gap-3 py-2.5">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-foreground">{t.topic}</p>
                    <p className="text-xs text-muted">{SUBJECT_LABEL[t.subject]}</p>
                  </div>
                  <div className="hidden h-1.5 w-32 overflow-hidden rounded-full bg-surface-subtle sm:block"><div className="dawn-bar h-full" style={{ width: `${Math.max(4, t.percent)}%` }} /></div>
                  <span className="w-10 text-right font-mono text-xs text-muted">{t.percent}%</span>
                  <Link href={`/practice/session?topic=${encodeURIComponent(t.topic)}`} className="text-sm font-semibold text-brand-strong hover:underline">Redo</Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <p className="text-xs leading-5 text-muted">Format follows the new ERPM Part I ({PAPER_LABEL[1]}; {PAPER_LABEL[2]}; {PAPER_LABEL[3]}). Questions are original, author-checked against public guidelines, and not yet doctor-reviewed.</p>
      </div>
    </AppShell>
  );
}
