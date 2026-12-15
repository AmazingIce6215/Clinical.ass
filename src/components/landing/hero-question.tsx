"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { getQuestion, getSource } from "@/lib/content";
import { useAuth } from "@/context/auth-context";
import { cn } from "@/lib/utils";
import { FIRST_RUN_HREF } from "./landing-actions";

const QUESTION_ID = "med-dengue-03";
const LETTERS = "ABCDE";

/** A real question from the bank, answerable right on the landing page. */
export function HeroQuestion() {
  const router = useRouter();
  const { session, goAnonymous } = useAuth();
  const [choice, setChoice] = useState<number | null>(null);
  const q = getQuestion(QUESTION_ID);
  if (!q || q.kind !== "sba") return null;
  const source = getSource(q.sourceIds[0]!);
  const answered = choice !== null;
  const right = choice === q.answerIndex;

  const keepGoing = () => {
    if (!session) goAnonymous();
    router.push(FIRST_RUN_HREF);
  };

  return (
    <article className="relative rounded-[6px] border border-border bg-surface shadow-[0_1px_0_var(--border),0_24px_60px_-28px_rgba(18,51,46,0.35)]" aria-labelledby="hero-q">
      <header className="flex items-baseline justify-between border-b border-dashed border-border px-5 py-3 text-sm text-muted sm:px-7">
        <span>Paper I, Medicine</span>
        <span>Sample question</span>
      </header>

      <div className="px-5 pb-6 pt-5 sm:px-7">
        <p id="hero-q" className="font-serif text-[1.075rem] leading-[1.7] text-foreground">{q.stem}</p>

        <ul className="mt-5 space-y-2" role="list">
          {q.options.map((opt, i) => {
            const isKey = i === q.answerIndex;
            const picked = i === choice;
            return (
              <li key={opt}>
                <button
                  type="button"
                  disabled={answered}
                  onClick={() => setChoice(i)}
                  className={cn(
                    "group flex min-h-12 w-full items-center gap-3 rounded-[6px] border px-3 text-left text-[0.97rem] transition-colors",
                    !answered && "border-border hover:border-accent hover:bg-success-soft/60",
                    answered && isKey && "border-accent bg-success-soft",
                    answered && picked && !isKey && "border-danger/50 bg-danger-soft",
                    answered && !isKey && !picked && "border-border opacity-55",
                  )}
                >
                  <span className={cn(
                    "grid h-7 w-7 shrink-0 place-items-center rounded-full border text-sm font-bold",
                    answered && isKey ? "border-accent bg-accent text-accent-foreground" : answered && picked ? "border-danger bg-danger text-white" : "border-border text-muted group-hover:border-accent group-hover:text-accent",
                  )}>
                    {answered && isKey ? <Check aria-hidden="true" className="h-4 w-4" /> : answered && picked ? <X aria-hidden="true" className="h-4 w-4" /> : LETTERS[i]}
                  </span>
                  <span className="text-foreground">{opt}</span>
                </button>
              </li>
            );
          })}
        </ul>

        {answered ? (
          <div className="mt-5" aria-live="polite">
            <p className={cn("font-serif text-2xl italic", right ? "text-accent" : "text-danger")}>
              {right ? "Correct." : "Not quite."}
            </p>
            <p className="mt-2 leading-7 text-foreground">
              <span className="hl">{q.explanation.split(". ")[0]}.</span>{" "}
              {q.explanation.split(". ").slice(1).join(". ")}
            </p>
            {source ? (
              <p className="mt-3 text-sm text-muted">
                Source: <a href={source.url} target="_blank" rel="noreferrer" className="text-brand underline underline-offset-4">{source.title}</a>, {source.publisher}
              </p>
            ) : null}
            <button
              type="button"
              onClick={keepGoing}
              className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-[6px] bg-accent px-5 font-semibold text-accent-foreground transition-colors hover:bg-[color-mix(in_srgb,var(--accent)_88%,black)] sm:w-auto"
            >
              Now try 5 more
            </button>
          </div>
        ) : (
          <p className="mt-4 text-sm text-muted">Pick an answer to see the explanation.</p>
        )}
      </div>
    </article>
  );
}
