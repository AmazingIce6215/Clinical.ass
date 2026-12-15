"use client";

import Link from "next/link";
import { BookOpenText, Check, X } from "lucide-react";
import { SUBJECT_LABEL, getArticle, getSource, type Question } from "@/lib/content";
import type { QuestionResponse } from "@/lib/qbank/engine";
import { cn } from "@/lib/utils";
import { ReportErrorButton } from "@/components/report-error";

const LETTERS = ["A", "B", "C", "D", "E", "F"];

export function QuestionView({
  question,
  response,
  onChange,
  revealed,
  number,
  total,
}: {
  question: Question;
  response: QuestionResponse;
  onChange: (r: QuestionResponse) => void;
  revealed: boolean;
  number: number;
  total: number;
}) {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
        <span className="font-mono">Q{number}/{total}</span>
        <span aria-hidden="true">·</span>
        <span>{SUBJECT_LABEL[question.subject]}</span>
        <span aria-hidden="true">·</span>
        <span>{question.kind === "sba" ? "Single best answer" : "True / False"}</span>
      </div>

      <p className="reading text-foreground">{question.stem}</p>

      {question.kind === "sba" && response.kind === "sba" ? (
        <div className="space-y-2" role="radiogroup" aria-label="Answer options">
          {question.options.map((opt, i) => {
            const chosen = response.choice === i;
            const correct = i === question.answerIndex;
            return (
              <button
                key={i}
                type="button"
                role="radio"
                aria-checked={chosen}
                disabled={revealed}
                onClick={() => onChange({ kind: "sba", choice: i })}
                className={cn(
                  "flex w-full items-start gap-3 rounded-[12px] border px-4 py-3 text-left text-[15px] leading-6 transition-colors",
                  !revealed && (chosen ? "border-brand bg-brand-soft text-foreground" : "border-border bg-surface hover:border-brand/40 hover:bg-surface-subtle"),
                  revealed && correct && "border-success/50 bg-success-soft text-foreground",
                  revealed && chosen && !correct && "border-danger/40 bg-danger-soft text-foreground",
                  revealed && !chosen && !correct && "border-border bg-surface opacity-70",
                )}
              >
                <span className={cn("grid h-7 w-7 shrink-0 place-items-center rounded-full border text-xs font-bold", chosen ? "border-brand bg-brand text-surface" : "border-border text-muted")}>
                  {LETTERS[i]}
                </span>
                <span className="flex-1 pt-0.5">
                  {opt}
                  {revealed && question.optionNotes?.[i] ? <span className="mt-1 block text-sm text-muted">{question.optionNotes[i]}</span> : null}
                </span>
                {revealed && correct ? <Check aria-label="Correct answer" className="mt-1 h-4 w-4 text-success" /> : null}
                {revealed && chosen && !correct ? <X aria-label="Your answer" className="mt-1 h-4 w-4 text-danger" /> : null}
              </button>
            );
          })}
        </div>
      ) : null}

      {question.kind === "tf" && response.kind === "tf" ? (
        <ol className="space-y-2">
          {question.items.map((item, i) => {
            const choice = response.choices[i];
            const right = choice === item.answer;
            return (
              <li
                key={i}
                className={cn(
                  "rounded-[12px] border px-4 py-3",
                  !revealed && "border-border bg-surface",
                  revealed && choice === null && "border-border bg-surface-subtle",
                  revealed && choice !== null && right && "border-success/50 bg-success-soft",
                  revealed && choice !== null && !right && "border-danger/40 bg-danger-soft",
                )}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <p className="flex-1 text-[15px] leading-6 text-foreground">
                    <span className="mr-2 font-mono text-xs text-muted">{String.fromCharCode(97 + i)}.</span>
                    {item.text}
                  </p>
                  <div className="flex shrink-0 gap-1.5" role="radiogroup" aria-label={`Statement ${String.fromCharCode(97 + i)}`}>
                    {([true, false] as const).map((val) => (
                      <button
                        key={String(val)}
                        type="button"
                        role="radio"
                        aria-checked={choice === val}
                        disabled={revealed}
                        onClick={() => {
                          const choices = [...response.choices];
                          choices[i] = choices[i] === val ? null : val;
                          onChange({ kind: "tf", choices });
                        }}
                        className={cn(
                          "min-h-10 min-w-16 rounded-[10px] border px-3 text-sm font-semibold transition-colors",
                          choice === val ? "border-brand bg-brand text-surface" : "border-border bg-surface text-muted hover:text-foreground",
                          revealed && item.answer === val && "ring-2 ring-success/60",
                        )}
                      >
                        {val ? "True" : "False"}
                      </button>
                    ))}
                  </div>
                </div>
                {revealed ? (
                  <p className="mt-2 text-sm leading-6 text-muted">
                    <strong className={item.answer ? "text-success" : "text-danger"}>{item.answer ? "True." : "False."}</strong> {item.explanation}
                  </p>
                ) : null}
              </li>
            );
          })}
        </ol>
      ) : null}

      {revealed ? <Explanation question={question} /> : null}
    </div>
  );
}

export function Explanation({ question }: { question: Question }) {
  const article = question.articleSlug ? getArticle(question.articleSlug) : undefined;
  const sources = question.sourceIds.map((id) => getSource(id)).filter(Boolean);
  return (
    <div className="rise-in space-y-3 rounded-[14px] border border-border bg-surface-subtle p-4">
      {question.kind === "sba" ? <p className="reading text-[16px] text-foreground">{question.explanation}</p> : null}
      {article ? (
        <Link href={`/library/${article.slug}${question.sectionId ? `#${question.sectionId}` : ""}`} className="inline-flex items-center gap-2 text-sm font-semibold text-brand-strong hover:underline">
          <BookOpenText aria-hidden="true" className="h-4 w-4" /> Read: {article.title}
          {question.sectionId ? ` › ${article.sections.find((s) => s.id === question.sectionId)?.heading ?? ""}` : ""}
        </Link>
      ) : null}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
        <span>Source: {sources.map((s) => s!.publisher).join("; ")}</span>
        <ReportErrorButton target={`question:${question.id}`} compact />
      </div>
    </div>
  );
}
