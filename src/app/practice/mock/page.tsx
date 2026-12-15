"use client";

import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { PAPER_LABEL, QUESTIONS, SUBJECT_LABEL, SUBJECT_PAPER, questionsForPaper, type ErpmPaper, type Subject } from "@/lib/content";
import { ERPM_PAPER_LENGTH, ERPM_PASS_PERCENT, PRACTICE_MINUTES_PER_QUESTION } from "@/lib/qbank/engine";

const PAPERS: ErpmPaper[] = [1, 2, 3];

export default function MockPage() {
  return (
    <AppShell backHref="/practice" title="Mock papers">
      <div className="space-y-6">
        <header className="border-b border-border pb-5">
          <p className="section-label">ERPM Part I · new format</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-4xl">Sit a paper.</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted sm:text-base">
            Each real paper has {ERPM_PAPER_LENGTH} questions mixing True/False and single best answer, with a pass mark of {ERPM_PASS_PERCENT}%. Mocks run under exam conditions: no feedback until you submit. The pass mark and timing can change between sittings, so check your sitting&apos;s notice on the <a href="https://www.slmc.gov.lk" target="_blank" rel="noreferrer" className="underline">SLMC website</a>.
          </p>
        </header>

        <div className="grid gap-4 md:grid-cols-3">
          {PAPERS.map((p) => {
            const n = Math.min(ERPM_PAPER_LENGTH, questionsForPaper(p).length);
            const subjects = (Object.keys(SUBJECT_PAPER) as Subject[]).filter((s) => SUBJECT_PAPER[s] === p);
            return (
              <Link key={p} href={`/practice/session?mode=mock&paper=${p}`} className="surface-card surface-card--interactive flex flex-col">
                <p className="font-mono text-xs text-muted">Paper {p}</p>
                <p className="mt-1 text-lg font-semibold tracking-[-0.02em] text-foreground">{PAPER_LABEL[p].split(" · ")[1]}</p>
                <p className="mt-2 text-sm text-muted">{subjects.map((s) => SUBJECT_LABEL[s]).join(" · ")}</p>
                <div className="mt-auto flex items-center justify-between pt-5">
                  <span className="text-sm text-foreground">{n} questions · {n * PRACTICE_MINUTES_PER_QUESTION} min</span>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent">Start <ArrowRight aria-hidden="true" className="h-4 w-4" /></span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="flex gap-3 rounded-[12px] border border-info/25 bg-info-soft p-4 text-sm leading-6 text-foreground">
          <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-info" />
          <p>
            Orizon builds mocks for the new ERPM format (Part I papers, Part II 18-station OSCE), because that is what candidates will sit from 2026 onwards. The bank has {QUESTIONS.length} questions today, so papers run as minis until each reaches {ERPM_PAPER_LENGTH}. Timing is {PRACTICE_MINUTES_PER_QUESTION} minutes a question for practice; check the SLMC notice for your sitting&apos;s official time.
          </p>
        </div>
      </div>
    </AppShell>
  );
}
