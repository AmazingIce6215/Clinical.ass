"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { SessionRunner } from "@/components/practice/session-runner";
import { PAPER_LABEL, QUESTIONS, SUBJECT_LABEL, getArticle, type ErpmPaper, type Question, type Subject } from "@/lib/content";
import { buildMockPaper, buildSession } from "@/lib/qbank/engine";
import { getLearner } from "@/lib/learner/store";

function SessionContent() {
  const params = useSearchParams();
  const [seed] = useState(() => Date.now());

  const config = useMemo(() => {
    const mode = params.get("mode");
    if (mode === "mock") {
      const paper = Number(params.get("paper")) as ErpmPaper;
      if ([1, 2, 3].includes(paper)) {
        const mock = buildMockPaper(QUESTIONS, paper, seed);
        return { questions: mock.questions, title: `${PAPER_LABEL[paper]}${mock.isMini ? ` (mini, ${mock.questions.length} Qs)` : ""}`, mode: "exam" as const, minutes: mock.minutes, paper, firstRun: false };
      }
    }

    const topic = params.get("topic");
    const article = params.get("article");
    const subjects = (params.get("subjects")?.split(",").filter((s) => s in SUBJECT_LABEL) ?? []) as Subject[];
    const kind = params.get("kind");
    const count = Math.min(100, Math.max(1, Number(params.get("count")) || 10));
    let bank: Question[] = QUESTIONS;
    let title = "Mixed practice";
    if (topic) {
      bank = QUESTIONS.filter((q) => q.topic === topic);
      title = topic;
    } else if (article) {
      bank = QUESTIONS.filter((q) => q.articleSlug === article);
      title = getArticle(article)?.title ?? "Topic practice";
    } else if (subjects.length) {
      title = subjects.map((s) => SUBJECT_LABEL[s]).join(", ");
    }
    if (params.get("unseen") === "1") {
      const seen = new Set(getLearner().answers.map((a) => a.questionId));
      bank = bank.filter((q) => !seen.has(q.id));
    }
    // A first visit has just answered the sample on the landing page; don't repeat it.
    if (params.get("first") === "1") bank = bank.filter((q) => q.id !== "med-dengue-03");
    const questions = buildSession(bank, {
      subjects,
      kinds: kind === "sba" || kind === "tf" ? [kind] : undefined,
      count: topic || article ? undefined : count,
      seed,
    });
    const firstRun = params.get("first") === "1";
    return { questions, title: firstRun ? "Your first 5 questions" : title, mode: "tutor" as const, minutes: undefined, paper: undefined, firstRun };
  }, [params, seed]);

  return (
    <AppShell backHref="/practice" title={config.title} subtitle={config.mode === "exam" ? "Mock paper · exam conditions" : "Tutor mode · instant feedback"}>
      <SessionRunner key={seed} questions={config.questions} mode={config.mode} title={config.title} minutes={config.minutes} paper={config.paper} firstRun={config.firstRun} />
    </AppShell>
  );
}

export default function SessionPage() {
  return (
    <Suspense fallback={<div className="grid min-h-dvh place-items-center"><div className="skeleton h-40 w-full max-w-xl" /></div>}>
      <SessionContent />
    </Suspense>
  );
}
