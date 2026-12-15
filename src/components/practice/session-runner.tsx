"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Flag, PartyPopper, RotateCcw, Timer, Trophy } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { QuestionView } from "@/components/practice/question-view";
import { PAPER_LABEL, SUBJECT_LABEL, type ErpmPaper, type Question, type Subject } from "@/lib/content";
import { emptyResponse, isAnswered, scoreQuestion, scoreSession, ERPM_PASS_PERCENT, type QuestionResponse } from "@/lib/qbank/engine";
import { recordAnswer } from "@/lib/learner/store";
import { cn } from "@/lib/utils";

export type RunnerMode = "tutor" | "exam";

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function SessionRunner({
  questions,
  mode,
  title,
  minutes,
  paper,
  firstRun = false,
}: {
  questions: Question[];
  mode: RunnerMode;
  title: string;
  minutes?: number;
  paper?: ErpmPaper;
  /** A first-time visitor's taster session: keep the results simple and point them home. */
  firstRun?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const [responses, setResponses] = useState<Record<string, QuestionResponse>>(() =>
    Object.fromEntries(questions.map((q) => [q.id, emptyResponse(q)])),
  );
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [finished, setFinished] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState((minutes ?? 0) * 60);

  const q = questions[index];

  const finish = useCallback(() => {
    if (mode === "exam") {
      const now = Date.now();
      for (const question of questions) {
        const s = scoreQuestion(question, responses[question.id]);
        if (isAnswered(question, responses[question.id])) recordAnswer(question, s.marks, s.maxMarks, now);
      }
    }
    setFinished(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [mode, questions, responses]);

  // Keep the latest finish() for the timer without restarting the interval.
  const finishRef = useRef(finish);
  useEffect(() => {
    finishRef.current = finish;
  }, [finish]);

  useEffect(() => {
    if (mode !== "exam" || finished || !minutes) return;
    const endsAt = Date.now() + secondsLeft * 1000;
    const t = window.setInterval(() => {
      const left = Math.max(0, Math.round((endsAt - Date.now()) / 1000));
      setSecondsLeft(left);
      if (left <= 0) {
        window.clearInterval(t);
        finishRef.current();
      }
    }, 1000);
    return () => window.clearInterval(t);
    // secondsLeft is read once when the timer starts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, finished, minutes]);

  const check = useCallback(() => {
    if (!q) return;
    const s = scoreQuestion(q, responses[q.id]);
    recordAnswer(q, s.marks, s.maxMarks);
    setRevealed((r) => ({ ...r, [q.id]: true }));
  }, [q, responses]);

  const next = useCallback(() => {
    if (index < questions.length - 1) {
      setIndex((i) => i + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else finish();
  }, [index, questions.length, finish]);

  // Keyboard: 1-5 choose (SBA), Enter to check / next.
  useEffect(() => {
    if (finished || !q) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (q.kind === "sba" && !revealed[q.id] && /^[1-6]$/.test(e.key)) {
        const i = Number(e.key) - 1;
        if (i < q.options.length) setResponses((r) => ({ ...r, [q.id]: { kind: "sba", choice: i } }));
      }
      if (e.key === "Enter") {
        if (mode === "tutor" && !revealed[q.id] && isAnswered(q, responses[q.id])) check();
        else if (mode === "tutor" && revealed[q.id]) next();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [q, revealed, responses, mode, check, next, finished]);

  const result = useMemo(() => scoreSession(questions, responses), [questions, responses]);

  if (!questions.length) {
    return (
      <div className="surface-card py-12 text-center">
        <p className="font-semibold text-foreground">No questions match yet</p>
        <p className="mt-1 text-sm text-muted">The bank is growing. Try another topic.</p>
        <Link href="/practice" className="mt-4 inline-flex min-h-11 items-center rounded-[10px] bg-accent px-4 text-sm font-semibold text-accent-foreground">Back to practice</Link>
      </div>
    );
  }

  if (finished) {
    return <Results questions={questions} responses={responses} result={result} mode={mode} paper={paper} title={title} firstRun={firstRun} />;
  }

  const answeredCount = questions.filter((x) => isAnswered(x, responses[x.id])).length;
  const isRevealed = mode === "tutor" && Boolean(revealed[q!.id]);

  return (
    <div className="mx-auto max-w-3xl space-y-5 pb-10">
      <div className="z-20 rounded-[12px] border border-border bg-background/95 px-4 py-3 backdrop-blur lg:sticky lg:top-2">
        <div className="flex items-center justify-between gap-3">
          <p className="truncate text-sm font-semibold text-foreground">{title}</p>
          {mode === "exam" && minutes ? (
            <span className={cn("inline-flex items-center gap-1.5 font-mono text-sm font-semibold tabular-nums", secondsLeft < 300 ? "text-danger" : "text-foreground")} aria-live="off">
              <Timer aria-hidden="true" className="h-4 w-4" /> {formatTime(Math.max(0, secondsLeft))}
            </span>
          ) : (
            <span className="font-mono text-xs text-muted">{index + 1}/{questions.length}</span>
          )}
        </div>
        <div className="mt-2 h-1 overflow-hidden rounded-full bg-surface-subtle">
          <div className="dawn-bar h-full transition-all" style={{ width: `${((index + (isRevealed ? 1 : 0)) / questions.length) * 100}%` }} />
        </div>
      </div>

      <QuestionView
        question={q!}
        response={responses[q!.id]!}
        onChange={(r) => setResponses((all) => ({ ...all, [q!.id]: r }))}
        revealed={isRevealed}
        number={index + 1}
        total={questions.length}
      />

      <div className="flex items-center justify-between gap-3">
        <button type="button" disabled={index === 0} onClick={() => setIndex((i) => i - 1)} className="inline-flex min-h-11 items-center gap-2 rounded-[10px] border border-border bg-surface px-4 text-sm font-semibold text-foreground disabled:opacity-40">
          <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Back
        </button>
        {mode === "exam" ? (
          <button type="button" onClick={() => setFlagged((f) => ({ ...f, [q!.id]: !f[q!.id] }))} className={cn("inline-flex min-h-11 items-center gap-2 rounded-[10px] border px-3 text-sm font-medium", flagged[q!.id] ? "border-warning/40 bg-warning-soft text-warning" : "border-border text-muted")} aria-pressed={Boolean(flagged[q!.id])}>
            <Flag aria-hidden="true" className="h-4 w-4" /> {flagged[q!.id] ? "Flagged" : "Flag"}
          </button>
        ) : null}
        {mode === "tutor" && !isRevealed ? (
          <button type="button" disabled={!isAnswered(q!, responses[q!.id])} onClick={check} className="inline-flex min-h-11 items-center gap-2 rounded-[10px] bg-accent px-5 text-sm font-semibold text-accent-foreground disabled:opacity-40">
            Check answer
          </button>
        ) : (
          <button type="button" onClick={next} className="inline-flex min-h-11 items-center gap-2 rounded-[10px] bg-brand px-5 text-sm font-semibold text-surface">
            {index === questions.length - 1 ? (mode === "exam" ? "Review & submit" : "Finish") : "Next"} <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </button>
        )}
      </div>

      {mode === "exam" ? (
        <div className="surface-card">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-foreground">Navigator</p>
            <p className="text-xs text-muted">{answeredCount}/{questions.length} answered</p>
          </div>
          <div className="mt-3 grid grid-cols-8 gap-1.5 sm:grid-cols-10">
            {questions.map((x, i) => (
              <button
                key={x.id}
                type="button"
                onClick={() => setIndex(i)}
                className={cn(
                  "relative h-9 rounded-[8px] border font-mono text-xs font-semibold",
                  i === index ? "border-brand bg-brand text-surface" : isAnswered(x, responses[x.id]) ? "border-brand/30 bg-brand-soft text-brand-strong" : "border-border text-muted",
                )}
                aria-label={`Question ${i + 1}${flagged[x.id] ? ", flagged" : ""}`}
              >
                {i + 1}
                {flagged[x.id] ? <span aria-hidden="true" className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-warning" /> : null}
              </button>
            ))}
          </div>
          <button type="button" onClick={finish} className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-[10px] bg-accent text-sm font-semibold text-accent-foreground">
            Submit paper
          </button>
        </div>
      ) : (
        <p className="text-center text-xs text-muted">Tip: press 1–5 to choose and Enter to check.</p>
      )}
    </div>
  );
}

function Results({
  questions,
  responses,
  result,
  mode,
  paper,
  title,
  firstRun,
}: {
  questions: Question[];
  responses: Record<string, QuestionResponse>;
  result: ReturnType<typeof scoreSession>;
  mode: RunnerMode;
  paper?: ErpmPaper;
  title: string;
  firstRun?: boolean;
}) {
  const [reviewing, setReviewing] = useState<number | null>(null);
  const missed = questions.filter((q) => !scoreQuestion(q, responses[q.id]).fullyCorrect);

  if (reviewing !== null) {
    const q = questions[reviewing]!;
    return (
      <div className="mx-auto max-w-3xl space-y-5 pb-10">
        <button type="button" onClick={() => setReviewing(null)} className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-foreground">
          <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Back to results
        </button>
        <QuestionView question={q} response={responses[q.id]!} onChange={() => {}} revealed number={reviewing + 1} total={questions.length} />
        <div className="flex justify-between">
          <button type="button" disabled={reviewing === 0} onClick={() => setReviewing(reviewing - 1)} className="inline-flex min-h-11 items-center gap-2 rounded-[10px] border border-border px-4 text-sm font-semibold disabled:opacity-40">Previous</button>
          <button type="button" disabled={reviewing === questions.length - 1} onClick={() => setReviewing(reviewing + 1)} className="inline-flex min-h-11 items-center gap-2 rounded-[10px] bg-brand px-4 text-sm font-semibold text-surface disabled:opacity-40">Next</button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5 pb-10">
      <section className="dawn-hero px-6 py-8 text-center">
        <div className="relative z-10">
          {result.passed ? <Trophy aria-hidden="true" className="mx-auto h-10 w-10 text-amber-300" /> : <PartyPopper aria-hidden="true" className="mx-auto h-10 w-10 text-amber-300" />}
          <p className="mt-3 text-sm text-white/70">{title}</p>
          <p className="mt-1 text-5xl font-bold tabular-nums">{Math.round(result.percent)}%</p>
          <p className="mt-2 text-white/80">
            {result.marks} of {result.maxMarks} marks ·{" "}
            {mode === "exam" && paper
              ? result.passed ? `Above the ${ERPM_PASS_PERCENT}% pass mark for ${PAPER_LABEL[paper].split(" · ")[0]}` : `Below the ${ERPM_PASS_PERCENT}% pass mark. Keep going.`
              : firstRun ? "Here is how you did." : result.percent >= 70 ? "Strong work." : "Every miss is now a flashcard."}
          </p>
        </div>
      </section>

      {firstRun ? (
        <div className="surface-card text-center">
          <p className="text-lg font-semibold text-foreground">That&apos;s the idea.</p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
            {missed.length
              ? `The ${missed.length} you missed ${missed.length === 1 ? "is" : "are"} saved as flashcards, so they come back tomorrow. Your home page keeps track of what to do next.`
              : "Your home page keeps track of what to do next, and anything you miss later comes back as a flashcard."}
          </p>
          <div className="mt-5 flex flex-col justify-center gap-2 sm:flex-row">
            <Link href="/dashboard" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] bg-accent px-5 text-sm font-semibold text-accent-foreground">
              Go to my home page
            </Link>
            <button type="button" onClick={() => window.location.reload()} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] border border-border bg-surface px-5 text-sm font-semibold text-foreground">
              <RotateCcw aria-hidden="true" className="h-4 w-4" /> 5 more questions
            </button>
          </div>
        </div>
      ) : null}

      <div className={cn("surface-card", firstRun && "hidden")}>
        <p className="text-sm font-semibold text-foreground">By subject</p>
        <ul className="mt-3 space-y-3">
          {(Object.entries(result.bySubject) as Array<[Subject, { marks: number; maxMarks: number }]>).map(([s, v]) => {
            const pct = v.maxMarks ? Math.max(0, Math.round((v.marks / v.maxMarks) * 100)) : 0;
            return (
              <li key={s}>
                <div className="flex justify-between text-sm"><span className="font-medium text-foreground">{SUBJECT_LABEL[s]}</span><span className="font-mono text-xs text-muted">{pct}%</span></div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-subtle"><div className="dawn-bar h-full" style={{ width: `${Math.max(3, pct)}%` }} /></div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="surface-card">
        <p className="text-sm font-semibold text-foreground">Review answers</p>
        <div className="mt-3 grid grid-cols-8 gap-1.5 sm:grid-cols-10">
          {questions.map((q, i) => {
            const s = scoreQuestion(q, responses[q.id]);
            return (
              <button key={q.id} type="button" onClick={() => setReviewing(i)} className={cn("h-9 rounded-[8px] font-mono text-xs font-semibold", s.fullyCorrect ? "bg-success-soft text-success" : s.marks > 0 ? "bg-warning-soft text-warning" : "bg-danger-soft text-danger")} aria-label={`Review question ${i + 1}`}>
                {i + 1}
              </button>
            );
          })}
        </div>
      </div>

      <div className={cn("flex flex-col gap-2 sm:flex-row", firstRun && "hidden")}>
        {missed.length ? (
          <Link href="/practice/review" className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-[10px] bg-accent px-4 text-sm font-semibold text-accent-foreground">
            Review {missed.length} new flashcard{missed.length === 1 ? "" : "s"}
          </Link>
        ) : null}
        <button type="button" onClick={() => window.location.reload()} className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-[10px] border border-border bg-surface px-4 text-sm font-semibold text-foreground">
          <RotateCcw aria-hidden="true" className="h-4 w-4" /> New session
        </button>
        <Link href="/practice" className="inline-flex min-h-11 flex-1 items-center justify-center rounded-[10px] border border-border bg-surface px-4 text-sm font-semibold text-foreground">Practice home</Link>
      </div>
    </div>
  );
}
