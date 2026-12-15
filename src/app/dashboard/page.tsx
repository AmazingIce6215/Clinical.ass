"use client";

import Link from "next/link";
import { BookOpenText, Flame, GalleryVerticalEnd, GraduationCap, Target, Timer } from "lucide-react";
import { useNow } from "@/lib/use-now";
import { AppShell } from "@/components/app-shell";
import { askOrizon } from "@/components/ask-panel";
import { ExamCard, StudyChart, SyllabusMap, todayLabel } from "@/components/today/overview";
import { useAuth } from "@/context/auth-context";
import { ARTICLES, SUBJECT_LABEL, getArticle } from "@/lib/content";
import { dueFlashcards, topicStats, useLearner } from "@/lib/learner/store";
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

  const due = now ? dueFlashcards(learner, now) : [];
  const weak = topicStats(learner).filter((t) => t.percent < 70);
  const answered = new Set(learner.answers.map((a) => a.questionId)).size;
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
  const plan = due.length
    ? { text: `Review ${due.length} flashcard${due.length === 1 ? "" : "s"}, then try something new.`, href: "/practice/review", cta: "Start with your flashcards" }
    : weak[0]
      ? { text: `Shore up ${weak[0].topic}, where you're at ${weak[0].percent}%.`, href: `/practice/session?topic=${encodeURIComponent(weak[0].topic)}`, cta: `Practise ${weak[0].topic}` }
      : { text: "Ten fresh questions you haven't seen yet.", href: "/practice/session?count=10&unseen=1", cta: "Start 10 new questions" };
  const upNext = steps.filter((s) => s.href !== plan.href).slice(0, 3);

  return (
    <AppShell>
      <div className="space-y-5 pb-6">
        <header className="flex flex-col gap-5 pt-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-muted">{now ? todayLabel(now) : "\u00a0"}</p>
            <h1 className="mt-1 text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-4xl">
              {greeting(hour)}{name ? `, ${name}` : ""}.
            </h1>
            <p className="mt-2 max-w-xl text-lg leading-7 text-muted">{plan.text}</p>
          </div>
          <Link href={plan.href} className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-[6px] bg-accent px-6 font-bold text-accent-foreground hover:bg-[color-mix(in_srgb,var(--accent)_88%,black)]">
            {plan.cta}
          </Link>
        </header>

        {now ? (
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
            <StudyChart learner={learner} now={now} />
            <ExamCard learner={learner} now={now} />
          </div>
        ) : null}

        <SyllabusMap learner={learner} />

        <section aria-labelledby="next-heading">
          <h2 id="next-heading" className="text-lg font-bold text-foreground">Up next</h2>
          <ol className="mt-3 grid gap-3 md:grid-cols-3">
            {upNext.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="surface-card surface-card--interactive flex h-full items-start gap-3 !p-4">
                  <s.Icon aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <span className="min-w-0">
                    <span className="block font-bold text-foreground">{s.title}</span>
                    <span className="mt-0.5 block text-sm leading-6 text-muted">{s.detail}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        {settledIn ? (
          <p className="text-sm text-muted">
            On the ward today? Add a patient in <Link href="/rounds" className="font-semibold text-brand underline underline-offset-4">Rounds</Link>{cards.length ? ` (${cards.length} card${cards.length === 1 ? "" : "s"} saved)` : ""}, or{" "}
            <button type="button" onClick={() => askOrizon()} className="font-semibold text-brand underline underline-offset-4">ask Orizon</button> a question.
          </p>
        ) : null}
      </div>
    </AppShell>
  );
}
