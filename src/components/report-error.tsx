"use client";

import { Check, Flag, Loader2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";

/** "Report an error" on every article, question and AI answer. */
export function ReportErrorButton({ target, compact = false, className }: { target: string; compact?: boolean; className?: string }) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch("/api/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ target, message }),
      });
      setState(res.ok ? "sent" : "error");
    } catch {
      setState("error");
    }
  };

  if (state === "sent") {
    return (
      <span className={cn("inline-flex items-center gap-1.5 text-xs font-medium text-success", className)}>
        <Check aria-hidden="true" className="h-3.5 w-3.5" /> Thanks, we&apos;ll check it
      </span>
    );
  }

  return (
    <span className={cn("relative inline-flex", className)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={cn("inline-flex items-center gap-1.5 rounded-[8px] text-xs font-medium text-muted hover:text-foreground", compact ? "px-1 py-1" : "min-h-9 border border-border px-2.5")}
        aria-expanded={open}
      >
        <Flag aria-hidden="true" className="h-3.5 w-3.5" /> Report an error
      </button>
      {open ? (
        <form onSubmit={submit} className="absolute bottom-[calc(100%+0.5rem)] right-0 z-30 w-72 rounded-[12px] border border-border bg-surface p-3 shadow-panel">
          <label className="text-xs font-semibold text-foreground" htmlFor={`report-${target}`}>What looks wrong?</label>
          <textarea
            id={`report-${target}`}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={3}
            className="mt-1.5 w-full rounded-[8px] border border-border bg-surface-subtle p-2 text-sm text-foreground outline-none focus:border-brand"
            placeholder="For example: the dose differs from the guideline…"
          />
          {state === "error" ? <p className="mt-1 text-xs text-danger">Could not send. Try again.</p> : null}
          <div className="mt-2 flex justify-end gap-2">
            <button type="button" className="text-xs text-muted" onClick={() => setOpen(false)}>Cancel</button>
            <button type="submit" disabled={message.trim().length < 5 || state === "sending"} className="inline-flex min-h-8 items-center gap-1 rounded-[8px] bg-brand px-3 text-xs font-semibold text-surface disabled:opacity-40">
              {state === "sending" ? <Loader2 aria-hidden="true" className="h-3 w-3 animate-spin" /> : null} Send
            </button>
          </div>
        </form>
      ) : null}
    </span>
  );
}
