"use client";

import Link from "next/link";
import { AlertTriangle, BookOpenText, Loader2, Send, Sparkles, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { findIdentifiers, IDENTIFIER_LABEL } from "@/lib/rounds/deidentify";
import { ReportErrorButton } from "@/components/report-error";

const ASK_EVENT = "orizon:ask";

export function askOrizon(question = "", context = "") {
  window.dispatchEvent(new CustomEvent(ASK_EVENT, { detail: { question, context } }));
}

interface Citation {
  n: number;
  slug: string;
  title: string;
  sources: string[];
}

interface AskResult {
  mode: "ai" | "library";
  covered: boolean;
  answer: string;
  bullets: string[];
  citations: Citation[];
  escalate: string[];
}

function renderWithCitations(text: string, citations: Citation[]) {
  const parts = text.split(/(\[\d+\])/g);
  return parts.map((part, i) => {
    const m = part.match(/^\[(\d+)\]$/);
    if (!m) return <span key={i}>{part}</span>;
    const c = citations.find((x) => x.n === Number(m[1]));
    if (!c) return null;
    return (
      <Link key={i} href={`/library/${c.slug}`} className="mx-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-soft px-1.5 align-text-top text-[11px] font-bold text-brand-strong hover:bg-brand hover:text-surface" title={c.title}>
        {c.n}
      </Link>
    );
  });
}

export function AskButton() {
  return (
    <button
      type="button"
      onClick={() => askOrizon()}
      className="fixed bottom-24 right-4 z-30 inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-4 text-sm font-semibold text-accent-foreground shadow-panel transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 lg:hidden"
      aria-label="Ask Orizon"
    >
      <Sparkles aria-hidden="true" className="h-4 w-4" />
      <span className="hidden sm:inline">Ask Orizon</span>
    </button>
  );
}

/** On laptops the Ask entry lives in the sidebar, so nothing floats over the page. */
export function AskSidebarButton() {
  return (
    <button
      type="button"
      onClick={() => askOrizon()}
      className="mt-2 flex min-h-11 w-full items-center gap-3 rounded-[10px] px-3 text-sm font-semibold text-accent transition-colors hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      <Sparkles aria-hidden="true" className="h-4 w-4" />
      Ask Orizon
    </button>
  );
}

export function AskPanel() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [context, setContext] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AskResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const identifiers = findIdentifiers(question, { capitalisedPairs: false });

  const ask = async (q: string, ctx: string) => {
    if (q.trim().length < 3 || findIdentifiers(q, { capitalisedPairs: false }).length) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q, context: ctx }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      setResult(data as AskResult);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const onAsk = (e: Event) => {
      const detail = (e as CustomEvent<{ question: string; context: string }>).detail;
      setOpen(true);
      setQuestion(detail.question);
      setContext(detail.context);
      setResult(null);
      setError(null);
      if (detail.question) void ask(detail.question, detail.context);
      else window.setTimeout(() => inputRef.current?.focus(), 20);
    };
    window.addEventListener(ASK_EVENT, onAsk);
    return () => window.removeEventListener(ASK_EVENT, onAsk);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    void ask(question, context);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[65]" role="dialog" aria-modal="true" aria-label="Ask Orizon">
      <button type="button" aria-label="Close" className="absolute inset-0 bg-slate-950/40" onClick={() => setOpen(false)} />
      <div className="rise-in absolute inset-x-0 bottom-0 flex max-h-[88dvh] flex-col rounded-t-[20px] border border-border bg-surface shadow-panel sm:inset-y-0 sm:left-auto sm:right-0 sm:max-h-none sm:w-[440px] sm:rounded-none sm:rounded-l-[20px]">
        <div className="dawn-bar h-1 rounded-t-[20px] sm:rounded-tl-[20px] sm:rounded-tr-none" />
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-accent text-accent-foreground">
              <Sparkles aria-hidden="true" className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">Ask Orizon</p>
              <p className="text-xs text-muted">Answers come only from the cited library</p>
            </div>
          </div>
          <button type="button" onClick={() => setOpen(false)} className="icon-button" aria-label="Close Ask Orizon">
            <X aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4" aria-live="polite">
          {!result && !loading && !error ? (
            <div className="space-y-3 text-sm text-muted">
              <p>Ask about any topic in the library. Orizon shows the article behind every point, and says so when it doesn&apos;t know.</p>
              <div className="flex flex-wrap gap-2">
                {["What is the fluid quota in dengue?", "Signs of magnesium toxicity?", "How do I atropinise in OP poisoning?"].map((q) => (
                  <button key={q} type="button" className="chip" onClick={() => { setQuestion(q); void ask(q, ""); }}>
                    {q}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {loading ? (
            <div className="space-y-3" role="status">
              <div className="flex items-center gap-2 text-sm text-muted"><Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" /> Reading the library…</div>
              <div className="skeleton h-4 w-11/12" />
              <div className="skeleton h-4 w-9/12" />
              <div className="skeleton h-4 w-10/12" />
            </div>
          ) : null}

          {error ? <p className="rounded-[10px] border border-danger/25 bg-danger-soft p-3 text-sm text-danger">{error}</p> : null}

          {result ? (
            <div className="space-y-4">
              {result.escalate.length ? (
                <div className="rounded-[12px] border border-danger/30 bg-danger-soft p-3 text-sm text-danger">
                  <p className="flex items-center gap-2 font-semibold"><AlertTriangle aria-hidden="true" className="h-4 w-4" /> Escalate first</p>
                  <ul className="mt-1 list-disc pl-5">{result.escalate.map((m) => <li key={m}>{m}</li>)}</ul>
                </div>
              ) : null}
              <p className="text-[15px] leading-7 text-foreground">{renderWithCitations(result.answer, result.citations)}</p>
              {result.bullets.length ? (
                <ul className="space-y-2">
                  {result.bullets.map((b, i) => (
                    <li key={i} className="flex gap-2 text-sm leading-6 text-foreground">
                      <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{renderWithCitations(b, result.citations)}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
              {result.citations.length ? (
                <div className="rounded-[12px] border border-border bg-surface-subtle p-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">Sources</p>
                  <ol className="mt-2 space-y-2">
                    {result.citations.map((c) => (
                      <li key={c.n} className="text-sm">
                        <Link href={`/library/${c.slug}`} className="inline-flex items-center gap-1.5 font-semibold text-brand-strong hover:underline">
                          <BookOpenText aria-hidden="true" className="h-3.5 w-3.5" /> [{c.n}] {c.title}
                        </Link>
                        <p className="text-xs leading-5 text-muted">{c.sources.join(" ")}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : null}
              <div className="flex items-center justify-between gap-3 text-xs text-muted">
                <span>{result.mode === "ai" ? "AI summary of cited articles" : "Straight from the library"} · educational support only</span>
                <ReportErrorButton target={`ask:${question.slice(0, 80)}`} compact />
              </div>
            </div>
          ) : null}
        </div>

        <form onSubmit={submit} className="border-t border-border p-4 pb-safe">
          {identifiers.length ? (
            <p className="mb-2 rounded-[10px] border border-warning/30 bg-warning-soft px-3 py-2 text-xs text-warning">
              Remove patient details first: {[...new Set(identifiers.map((f) => IDENTIFIER_LABEL[f.type]))].join(", ")}.
            </p>
          ) : null}
          <div className="flex items-end gap-2">
            <textarea
              ref={inputRef}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  void ask(question, context);
                }
              }}
              rows={2}
              placeholder="Ask a clinical question…"
              aria-label="Your question"
              className="min-h-12 flex-1 resize-none rounded-[12px] border border-border bg-surface-subtle px-3 py-2.5 text-sm text-foreground outline-none focus:border-brand"
            />
            <button type="submit" disabled={loading || question.trim().length < 3 || identifiers.length > 0} className="grid h-12 w-12 place-items-center rounded-[12px] bg-accent text-accent-foreground disabled:opacity-40" aria-label="Ask">
              <Send aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
