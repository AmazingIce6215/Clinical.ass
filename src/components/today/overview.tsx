"use client";

import Link from "next/link";
import { useState } from "react";
import { ARTICLES, QUESTIONS, SUBJECT_LABEL, SUBJECT_PAPER, type Article, type ErpmPaper, type Subject } from "@/lib/content";
import { TOPIC_MAP, topicMapStats } from "@/lib/content/topic-map";
import { articleMastery, dailyTallies, overallAccuracy, type MasteryBand } from "@/lib/learner/overview";
import { daysUntil, dueFlashcards, setExamDate, streak, topicStats, type LearnerState } from "@/lib/learner/store";
import { studyPlan } from "@/lib/learner/plan";
import { cn } from "@/lib/utils";

const WEEKDAY = new Intl.DateTimeFormat("en-GB", { weekday: "narrow" });
const LONG_DATE = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long" });
const SHORT_DATE = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short" });

const PAPER_NAME: Record<ErpmPaper, string> = { 1: "Paper I", 2: "Paper II", 3: "Paper III" };

const BAND_STYLE: Record<MasteryBand, string> = {
  unseen: "border border-dashed border-border bg-transparent text-muted",
  low: "bg-[var(--mastery-1)] text-foreground",
  mid: "bg-[var(--mastery-2)] text-white dark:text-[#04201a]",
  high: "bg-[var(--mastery-3)] text-white dark:text-[#04201a]",
};
const BAND_LABEL: Record<MasteryBand, string> = {
  unseen: "Not started",
  low: "Under 50%",
  mid: "50 to 79%",
  high: "80% or more",
};

function shortTitle(a: Article) {
  return a.title.split(/ and | \(|, /)[0]!;
}

export function StudyChart({ learner, now }: { learner: LearnerState; now: number }) {
  const days = dailyTallies(learner.answers, now, 14);
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(5, ...days.map((d) => d.answered));
  const total = days.reduce((n, d) => n + d.answered, 0);
  const accuracy = overallAccuracy(learner.answers.filter((a) => a.at >= days[0]!.date - 86_400_000));
  const run = streak(learner, now);
  const active = hover === null ? null : days[hover]!;

  return (
    <section className="surface-card !p-5 sm:!p-6" aria-labelledby="chart-h">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="chart-h" className="text-lg font-bold text-foreground">Your last two weeks</h2>
        <p className="text-sm text-muted" aria-live="polite">
          {active
            ? `${SHORT_DATE.format(active.date)}: ${active.answered} question${active.answered === 1 ? "" : "s"}${active.maxMarks ? `, ${Math.round((active.marks / active.maxMarks) * 100)}% correct` : ""}`
            : "Questions answered each day"}
        </p>
      </div>

      <div className="mt-5 flex gap-3">
        <div className="flex h-40 flex-col justify-between pb-6 text-right text-xs tabular-nums text-muted" aria-hidden="true">
          <span>{max}</span>
          <span>0</span>
        </div>
        <div className="min-w-0 flex-1">
          <div className="chart-paper relative flex h-34 items-end border-b border-foreground/30" style={{ height: "8.5rem" }} onMouseLeave={() => setHover(null)}>
            {total === 0 ? (
              <p className="absolute inset-0 grid place-items-center px-4 text-center text-sm text-muted">Your answers will show up here, one bar a day.</p>
            ) : null}
            {days.map((d, i) => {
              const h = (d.answered / max) * 100;
              const today = i === days.length - 1;
              return (
                <button
                  key={d.day}
                  type="button"
                  aria-label={`${SHORT_DATE.format(d.date)}: ${d.answered} questions`}
                  onMouseEnter={() => setHover(i)}
                  onFocus={() => setHover(i)}
                  onBlur={() => setHover(null)}
                  className="group flex h-full flex-1 items-end justify-center px-[3px] focus-visible:outline-none"
                >
                  <span
                    className={cn(
                      "block w-full max-w-7 rounded-t-[4px] transition-colors",
                      d.answered ? (today ? "bg-accent" : "bg-[var(--mastery-2)]") : "bg-transparent",
                      hover === i && "bg-accent ring-2 ring-accent/30",
                      "group-focus-visible:ring-2 group-focus-visible:ring-brand",
                    )}
                    style={{ height: d.answered ? `${Math.max(4, h)}%` : 0 }}
                  />
                </button>
              );
            })}
          </div>
          <div className="mt-1.5 flex text-center text-xs text-muted" aria-hidden="true">
            {days.map((d, i) => (
              <span key={d.day} className={cn("flex-1", i === days.length - 1 && "font-bold text-foreground")}>
                {i === days.length - 1 ? "Today" : WEEKDAY.format(d.date)}
              </span>
            ))}
          </div>
        </div>
      </div>

      <table className="sr-only">
        <caption>Questions answered in the last 14 days</caption>
        <thead><tr><th>Day</th><th>Questions</th></tr></thead>
        <tbody>{days.map((d) => <tr key={d.day}><td>{SHORT_DATE.format(d.date)}</td><td>{d.answered}</td></tr>)}</tbody>
      </table>

      <dl className="mt-6 grid grid-cols-3 divide-x divide-border border-t border-border pt-5">
        <Figure value={total} label="questions" />
        <Figure value={accuracy === null ? "–" : `${accuracy}%`} label="correct" />
        <Figure value={run} label={run === 1 ? "day in a row" : "days in a row"} />
      </dl>
    </section>
  );
}

function Figure({ value, label }: { value: number | string; label: string }) {
  return (
    <div className="px-3 first:pl-0">
      <dd className="text-3xl font-bold tabular-nums tracking-[-0.02em] text-foreground">{value}</dd>
      <dt className="mt-0.5 text-sm text-muted">{label}</dt>
    </div>
  );
}

export function ExamCard({ learner, now }: { learner: LearnerState; now: number }) {
  const [editing, setEditing] = useState(false);
  const left = daysUntil(learner.examDate, now);
  const seen = new Set(learner.answers.map((a) => a.questionId)).size;
  const pct = Math.round((seen / QUESTIONS.length) * 100);
  const seenIds = new Set(learner.answers.map((a) => a.questionId));
  const byPaper = ([1, 2, 3] as ErpmPaper[]).map((paper) => {
    const qs = QUESTIONS.filter((q) => SUBJECT_PAPER[q.subject] === paper);
    return { paper, total: qs.length, seen: qs.filter((q) => seenIds.has(q.id)).length };
  });
  const remaining = QUESTIONS.length - seen;
  const perDay = left !== null && left > 0 ? Math.ceil(remaining / left) : null;

  return (
    <section className="flex flex-col rounded-[14px] bg-[var(--ink-panel)] p-5 text-[#f4f7f6] sm:p-6" aria-labelledby="exam-h">
      <h2 id="exam-h" className="text-lg font-bold">ERPM</h2>
      {left !== null && !editing ? (
        <p className="mt-4">
          <span className="font-serif text-7xl leading-none tabular-nums">{Math.max(0, left)}</span>
          <span className="mt-2 block text-white/75">{left === 1 ? "day to go" : "days to go"}</span>
        </p>
      ) : (
        <label className="mt-4 block text-white/80">
          When is your exam?
          <input
            type="date"
            defaultValue={learner.examDate}
            className="mt-2 block min-h-11 w-full rounded-[8px] border border-white/20 bg-white/10 px-3 text-white [color-scheme:dark]"
            onChange={(e) => {
              setExamDate(e.target.value || undefined);
              setEditing(false);
            }}
          />
        </label>
      )}
      {perDay !== null && !editing ? (
        <p className="mt-3 text-sm leading-6 text-white/75">
          {remaining === 0 ? "You have seen the whole bank. Keep your flashcards going." : `About ${perDay} new ${perDay === 1 ? "question" : "questions"} a day covers the rest of the bank before then.`}
        </p>
      ) : null}
      <dl className="mt-5 grid grid-cols-3 gap-2 border-t border-white/15 pt-4 text-sm">
        {byPaper.map((p) => (
          <div key={p.paper}>
            <dt className="text-white/65">Paper {"I".repeat(p.paper)}</dt>
            <dd className="mt-0.5 tabular-nums text-white">{p.seen}<span className="text-white/55"> / {p.total}</span></dd>
          </div>
        ))}
      </dl>
      <div className="mt-auto pt-5">
        <div className="flex justify-between text-sm text-white/75">
          <span>Question bank</span>
          <span className="tabular-nums">{seen} of {QUESTIONS.length}</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/15" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Question bank seen">
          <div className="h-full rounded-full bg-[#4fc2a3]" style={{ width: `${Math.max(2, pct)}%` }} />
        </div>
        {left !== null && !editing ? (
          <button type="button" onClick={() => setEditing(true)} className="mt-4 text-sm text-white/70 underline underline-offset-4 hover:text-white">Change exam date</button>
        ) : null}
      </div>
    </section>
  );
}

export function SyllabusMap({ learner }: { learner: LearnerState }) {
  const mastery = articleMastery(learner.answers);
  const papers: ErpmPaper[] = [1, 2, 3];
  const subjects = (Object.keys(SUBJECT_PAPER) as Subject[]);
  const mapStats = topicMapStats();
  const comingCore: Partial<Record<Subject, number>> = {};
  const seen = new Set<string>();
  for (const sp of TOPIC_MAP) for (const t of sp.topics) {
    if (!t.core || t.written || seen.has(t.slug)) continue;
    seen.add(t.slug);
    comingCore[sp.subject] = (comingCore[sp.subject] ?? 0) + 1;
  }

  return (
    <section className="surface-card !p-5 sm:!p-6" aria-labelledby="map-h">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 id="map-h" className="text-lg font-bold text-foreground">Your syllabus</h2>
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted" aria-label="Key">
          {(Object.keys(BAND_LABEL) as MasteryBand[]).map((b) => (
            <li key={b} className="flex items-center gap-1.5">
              <span className={cn("h-3 w-3 rounded-[3px]", BAND_STYLE[b])} aria-hidden="true" />
              {BAND_LABEL[b]}
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-5 grid gap-6 lg:grid-cols-3">
        {papers.map((p) => (
          <div key={p}>
            <h3 className="border-b border-border pb-2 font-bold text-foreground">{PAPER_NAME[p]}</h3>
            {subjects.filter((s) => SUBJECT_PAPER[s] === p).map((s) => {
              const arts = ARTICLES.filter((a) => a.subject === s);
              if (!arts.length) return null;
              return (
                <div key={s} className="mt-3">
                  <p className="text-sm text-muted">{SUBJECT_LABEL[s]}</p>
                  <ul className="mt-1.5 flex flex-wrap gap-1.5">
                    {arts.map((a) => {
                      const m = mastery.get(a.slug);
                      const band = m?.band ?? "unseen";
                      return (
                        <li key={a.slug}>
                          <Link
                            href={band === "unseen" ? `/library/${a.slug}` : `/practice/session?article=${a.slug}`}
                            title={m ? `${a.title}: ${m.percent}% over ${m.answered} question${m.answered === 1 ? "" : "s"}` : `${a.title}: not started`}
                            className={cn("inline-flex min-h-8 items-center rounded-[6px] px-2.5 text-sm font-medium transition-transform hover:-translate-y-px", BAND_STYLE[band])}
                          >
                            {shortTitle(a)}
                            {m ? <span className="sr-only">, {m.percent}% correct</span> : <span className="sr-only">, not started</span>}
                          </Link>
                        </li>
                      );
                    })}
                    {comingCore[s] ? (
                      <li>
                        <Link href="/library/map" className="inline-flex min-h-8 items-center rounded-[6px] border border-dashed border-border px-2.5 text-sm text-muted hover:text-foreground">
                          +{comingCore[s]} coming
                        </Link>
                      </li>
                    ) : null}
                  </ul>
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <p className="mt-5 text-sm text-muted">
        <Link href="/library/map" className="font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4">
          See all {mapStats.total} topics across medicine
        </Link>{" "}
        ({mapStats.written} written so far).
      </p>
    </section>
  );
}

export function todayLabel(now: number) {
  return LONG_DATE.format(now);
}

const CORE_SLUGS = [...new Set(TOPIC_MAP.flatMap((sp) => sp.topics).filter((t) => t.core && t.written).map((t) => t.slug))];
const CORE_SET = new Set(CORE_SLUGS);
const OTHER_SLUGS = ARTICLES.map((a) => a.slug).filter((slug) => !CORE_SET.has(slug));
const QUESTION_IDS = QUESTIONS.map((q) => q.id);
const TITLE = new Map(ARTICLES.map((a) => [a.slug, a.title]));

function PlanRow({ done, target, label, children, count = true }: { done: number; target: number; label: string; children?: React.ReactNode; count?: boolean }) {
  const pct = target ? Math.min(100, Math.round((done / target) * 100)) : 100;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <p className="font-semibold text-foreground">{label}</p>
        {count ? <p className="shrink-0 text-sm tabular-nums text-muted">{Math.min(done, target)} / {target}</p> : null}
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-subtle" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
        <div className={cn("h-full rounded-full", pct >= 100 ? "bg-[var(--mastery-3)]" : "bg-accent")} style={{ width: `${Math.max(3, pct)}%` }} />
      </div>
      {children}
    </div>
  );
}

/** Today's targets from the exam date: what to read, how many questions, flashcards due. */
export function StudyPlanCard({ learner, now }: { learner: LearnerState; now: number }) {
  const weakSlugs = topicStats(learner).filter((t) => t.percent < 70 && t.articleSlug).map((t) => t.articleSlug!);
  const plan = studyPlan({ learner, now, coreSlugs: CORE_SLUGS, otherSlugs: OTHER_SLUGS, questionIds: QUESTION_IDS, weakSlugs });
  const due = dueFlashcards(learner, now).length;
  const finishBy = plan.daysLeft !== null && plan.phase === "learn" ? SHORT_DATE.format(new Date(now + plan.studyDays * 86_400_000)) : null;

  const intro =
    plan.phase === "no-date" ? "Set your exam date and this plan will pace itself. For now it assumes 60 days."
      : plan.phase === "revise" ? "Final week: no new topics. Mixed questions, mock papers and your flashcards."
        : plan.phase === "past" ? "Your exam date has passed. Set the next one to start a new plan."
          : `${plan.coreLeft} core topic${plan.coreLeft === 1 ? "" : "s"} left. At this pace you cover them by ${finishBy}, with a week spare for revision.`;

  return (
    <section className="surface-card" aria-labelledby="plan-h">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="plan-h" className="text-lg font-bold text-foreground">Today&apos;s plan</h2>
        {plan.phase === "revise" ? (
          <Link href="/practice/mock" className="text-sm font-semibold text-brand underline underline-offset-4">Sit a mock paper</Link>
        ) : null}
      </div>
      <p className="mt-1 text-sm leading-6 text-muted">{intro}</p>
      <div className="mt-4 grid gap-5 md:grid-cols-3">
        {plan.readTarget ? (
          <PlanRow done={plan.readDoneToday} target={plan.readTarget} label={`Read ${plan.readTarget} topic${plan.readTarget === 1 ? "" : "s"}`}>
            <ul className="mt-2 space-y-1 text-sm">
              {plan.readToday.map((slug) => (
                <li key={slug}>
                  <Link href={`/library/${slug}`} className={cn("underline decoration-border underline-offset-4 hover:decoration-brand", learner.readArticles[slug] ? "text-muted line-through" : "text-foreground")}>
                    {TITLE.get(slug) ?? slug}
                  </Link>
                </li>
              ))}
            </ul>
          </PlanRow>
        ) : null}
        {plan.questionTarget ? (
          <PlanRow done={plan.questionsDoneToday} target={plan.questionTarget} label={`Answer ${plan.questionTarget} questions`}>
            <Link href={`/practice/session?count=${Math.min(20, Math.max(5, plan.questionTarget - plan.questionsDoneToday))}&unseen=1`} className="mt-2 inline-block text-sm font-semibold text-brand underline underline-offset-4">
              {plan.questionsDoneToday >= plan.questionTarget ? "Done. Keep going?" : "Start a set"}
            </Link>
          </PlanRow>
        ) : null}
        <PlanRow count={false} done={due ? 0 : 1} target={1} label={due ? `Review ${due} flashcard${due === 1 ? "" : "s"}` : "Flashcards: all caught up"}>
          {due ? <Link href="/practice/review" className="mt-2 inline-block text-sm font-semibold text-brand underline underline-offset-4">Review now</Link> : null}
        </PlanRow>
      </div>
    </section>
  );
}
