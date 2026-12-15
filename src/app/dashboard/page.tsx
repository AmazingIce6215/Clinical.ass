"use client";

import Link from "next/link";
import { ArrowRight, BedDouble, BookOpenText, CalendarDays, Flame, GalleryVerticalEnd, GraduationCap, Sparkles, Target, Timer } from "lucide-react";
import { useState } from "react";
import { useNow } from "@/lib/use-now";
import { AppShell } from "@/components/app-shell";
import { askOrizon } from "@/components/ask-panel";
import { openSearch } from "@/components/command-palette";
import { useAuth } from "@/context/auth-context";
import { ARTICLES, QUESTIONS, SUBJECT_LABEL, getArticle } from "@/lib/content";
import { daysUntil, dueFlashcards, setExamDate, streak, topicStats, useLearner } from "@/lib/learner/store";
import { useRoundsCards } from "@/lib/rounds/cards";


function greeting(hour: number) {
  if (hour < 5) return "Burning the midnight oil";
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export default function DashboardPage() {
  const { session } = useAuth();
  const learner = useLearner();
  const cards = useRoundsCards();
  const now = useNow();
  const [editingDate, setEditingDate] = useState(false);

  const due = now ? dueFlashcards(learner, now) : [];
  const days = now ? streak(learner, now) : 0;
  const weak = topicStats(learner).filter((t) => t.percent < 70);
  const answered = new Set(learner.answers.map((a) => a.questionId)).size;
  const read = Object.keys(learner.readArticles).length;
  const countdown = now ? daysUntil(learner.examDate, now) : null;
  const unread = ARTICLES.filter((a) => !learner.readArticles[a.slug]);
  const nextRead = weak[0]?.articleSlug ? getArticle(weak[0].articleSlug) : unread[0];
  const name = session?.firstName?.trim();
  const hour = now ? new Date(now).getHours() : 9;

  const steps: Array<{ href: string; title: string; detail: string; Icon: typeof Flame; tone: string }> = [];
  if (due.length) steps.push({ href: "/practice/review", title: `Review ${due.length} flashcard${due.length === 1 ? "" : "s"}`, detail: "Made from questions you missed. About " + Math.max(1, Math.round(due.length * 0.5)) + " min.", Icon: GalleryVerticalEnd, tone: "bg-accent text-accent-foreground" });
  if (weak[0]) steps.push({ href: `/practice/session?topic=${encodeURIComponent(weak[0].topic)}`, title: `Shore up ${weak[0].topic}`, detail: `You're at ${weak[0].percent}% here. Five focused questions.`, Icon: Target, tone: "bg-brand text-surface" });
  steps.push({ href: "/practice/session?count=10", title: "Quickfire 10", detail: "Ten mixed ERPM-style questions with instant explanations.", Icon: GraduationCap, tone: "bg-brand-soft text-brand-strong" });
  if (nextRead) steps.push({ href: `/library/${nextRead.slug}`, title: `Read: ${nextRead.title}`, detail: `${SUBJECT_LABEL[nextRead.subject]} · ${nextRead.nutshell.length} nutshell points`, Icon: BookOpenText, tone: "bg-surface-subtle text-brand-strong" });
  if (!due.length) steps.push({ href: "/practice/mock", title: "Sit a mock paper", detail: "Timed Part I paper with the real subject mix.", Icon: Timer, tone: "bg-surface-subtle text-brand-strong" });

  // Reveal the app gradually: a first visit sees one thing to do.
  if (now && answered === 0 && !cards.length) {
    return (
      <AppShell>
        <div className="mx-auto max-w-xl py-6 sm:py-12">
          <p className="text-muted">{greeting(hour)}{name ? `, ${name}` : ""}.</p>
          <h1 className="mt-2 text-4xl font-bold tracking-[-0.03em] text-foreground">Start with five questions.</h1>
          <p className="mt-4 text-lg leading-8 text-muted">
            It takes about ten minutes. You&apos;ll see why each answer is right, and anything you miss comes back tomorrow as a flashcard.
          </p>
          <Link href="/practice/session?count=5&first=1" className="mt-8 inline-flex min-h-14 items-center justify-center rounded-[6px] bg-accent px-7 text-base font-bold text-accent-foreground hover:bg-[color-mix(in_srgb,var(--accent)_88%,black)]">
            Start the 5 questions
          </Link>
          <p className="mt-10 border-t border-border pt-6 text-sm leading-6 text-muted">
            Prefer to read first? Open the <Link href="/library/dengue" className="font-semibold text-brand underline underline-offset-4">dengue article</Link>, the most examined topic, or browse the <Link href="/library" className="font-semibold text-brand underline underline-offset-4">library</Link>.
          </p>
        </div>
      </AppShell>
    );
  }

  const settledIn = answered >= 10;

  return (
    <AppShell>
      <div className="space-y-6">
        <section className="dawn-hero px-5 py-6 sm:px-8 sm:py-8">
          <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-white/70">{greeting(hour)}{name ? `, ${name}` : ""}</p>
              <h1 className="mt-1 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
                {due.length ? "A few cards, then something new." : answered ? "Ready for today's round?" : "Let's get you exam-ready."}
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-white/75 sm:text-base">
                {settledIn ? "Learn it in the library, practise it in the question bank, and use it on the ward." : `You've answered ${answered} question${answered === 1 ? "" : "s"}. A few more and Orizon will start showing your weak spots.`}
              </p>
              <button
                type="button"
                onClick={() => openSearch()}
                hidden={!settledIn}
                className="mt-5 flex min-h-12 w-full max-w-md items-center gap-3 rounded-[12px] bg-white/12 px-4 text-left text-sm text-white/80 ring-1 ring-white/20 backdrop-blur transition hover:bg-white/18"
              >
                <Sparkles aria-hidden="true" className="h-4 w-4 text-amber-300" />
                <span className="flex-1">Search a topic, calculator, or ask a question</span>
                <span className="rounded-md bg-white/15 px-1.5 py-0.5 font-mono text-[11px]">⌘K</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 lg:w-[380px]">
              <Stat label="Day streak" value={days} icon={<Flame aria-hidden="true" className="h-4 w-4 text-amber-300" />} />
              <Stat label="Questions" value={answered} />
              <Stat label="Articles read" value={read} />
            </div>
          </div>
        </section>

        <div className={settledIn ? "grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]" : "max-w-2xl"}>
          <section aria-labelledby="next-heading" className="space-y-3">
            <div className="flex items-end justify-between">
              <h2 id="next-heading" className="text-lg font-semibold tracking-[-0.02em] text-foreground">Your next best steps</h2>
              <Link href="/stats" className="text-sm font-medium text-muted hover:text-foreground">Progress</Link>
            </div>
            <ol className="space-y-2.5">
              {steps.slice(0, settledIn ? 4 : 2).map((s, i) => (
                <li key={s.href} className="rise-in" style={{ animationDelay: `${i * 60}ms` }}>
                  <Link href={s.href} className="surface-card surface-card--interactive flex items-center gap-4 !p-4">
                    <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-[12px] ${s.tone}`}>
                      <s.Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold text-foreground">{s.title}</span>
                      <span className="block truncate text-sm text-muted">{s.detail}</span>
                    </span>
                    <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-muted" />
                  </Link>
                </li>
              ))}
            </ol>

            <div className={settledIn ? "grid gap-3 pt-3 sm:grid-cols-2" : "hidden"}>
              <Link href="/rounds" className="surface-card surface-card--interactive">
                <BedDouble aria-hidden="true" className="h-5 w-5 text-brand-strong" />
                <p className="mt-3 font-semibold text-foreground">Rounds</p>
                <p className="mt-1 text-sm text-muted">
                  {cards.length ? `${cards.length} patient card${cards.length === 1 ? "" : "s"} today. Present one in a tap.` : "Add de-identified patient cards and get a pre-round check."}
                </p>
              </Link>
              <button type="button" onClick={() => askOrizon()} className="surface-card surface-card--interactive text-left">
                <Sparkles aria-hidden="true" className="h-5 w-5 text-accent" />
                <p className="mt-3 font-semibold text-foreground">Ask Orizon</p>
                <p className="mt-1 text-sm text-muted">A cited answer from the library, and an honest “I don&apos;t know” when it isn&apos;t covered.</p>
              </button>
            </div>
          </section>

          <aside className={settledIn ? "space-y-4" : "hidden"}>
            <div className="surface-card">
              <div className="flex items-center justify-between">
                <p className="flex items-center gap-2 text-sm font-semibold text-foreground"><CalendarDays aria-hidden="true" className="h-4 w-4 text-brand-strong" /> ERPM countdown</p>
                <button type="button" className="text-xs font-medium text-muted hover:text-foreground" onClick={() => setEditingDate((v) => !v)}>
                  {learner.examDate ? "Change" : "Set date"}
                </button>
              </div>
              {editingDate ? (
                <input
                  type="date"
                  defaultValue={learner.examDate}
                  aria-label="Exam date"
                  className="mt-3 min-h-11 w-full rounded-[10px] border border-border bg-surface-subtle px-3 text-sm"
                  onChange={(e) => {
                    setExamDate(e.target.value || undefined);
                    setEditingDate(false);
                  }}
                />
              ) : countdown !== null ? (
                <p className="mt-3">
                  <span className="metric-value">{Math.max(0, countdown)}</span>
                  <span className="ml-2 text-sm text-muted">days to go</span>
                </p>
              ) : (
                <p className="mt-2 text-sm text-muted">Add your exam date and Orizon will pace your plan.</p>
              )}
              {countdown !== null && countdown > 0 ? (
                <p className="mt-2 text-xs leading-5 text-muted">
                  At {Math.ceil(Math.max(0, QUESTIONS.length - answered) / Math.max(1, countdown))} new question{Math.ceil(Math.max(0, QUESTIONS.length - answered) / Math.max(1, countdown)) === 1 ? "" : "s"} a day you&apos;ll finish the bank before the exam.
                </p>
              ) : null}
            </div>

            <div className="surface-card">
              <p className="text-sm font-semibold text-foreground">Weakest topics</p>
              {weak.length ? (
                <ul className="mt-3 space-y-3">
                  {weak.slice(0, 4).map((t) => (
                    <li key={t.topic}>
                      <div className="flex justify-between text-sm">
                        <Link href={`/practice/session?topic=${encodeURIComponent(t.topic)}`} className="font-medium text-foreground hover:underline">{t.topic}</Link>
                        <span className="font-mono text-xs text-muted">{t.percent}%</span>
                      </div>
                      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-subtle">
                        <div className="dawn-bar h-full rounded-full" style={{ width: `${Math.max(4, t.percent)}%` }} />
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-muted">Answer a few questions and your weak spots will show up here.</p>
              )}
            </div>

            <p className="px-1 text-xs leading-5 text-muted">Educational use only. Content is author-checked against public guidelines and not yet doctor-reviewed. Use “Report an error” on anything that looks wrong.</p>
          </aside>
        </div>
      </div>
    </AppShell>
  );
}

function Stat({ label, value, icon }: { label: string; value: number; icon?: React.ReactNode }) {
  return (
    <div className="rounded-[8px] bg-white/8 p-3 ring-1 ring-white/15">
      <p className="flex items-center gap-1.5 text-2xl font-bold tabular-nums">{icon}{value}</p>
      <p className="mt-1 text-sm text-white/70">{label}</p>
    </div>
  );
}
