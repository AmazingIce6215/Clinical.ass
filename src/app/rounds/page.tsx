"use client";

import Link from "next/link";
import { AlertTriangle, BedDouble, Check, ClipboardCopy, Clock, Loader2, LockKeyhole, Plus, Sparkles, Trash2, Wand2 } from "lucide-react";
import { useMemo, useState } from "react";
import { useNow } from "@/lib/use-now";
import { AppShell } from "@/components/app-shell";
import { ReportErrorButton } from "@/components/report-error";
import {
  AGE_BANDS,
  DEFAULT_TTL_HOURS,
  clearAllCards,
  deleteCard,
  extendCard,
  sanitiseDraft,
  saveCard,
  updateCard,
  useRoundsCards,
  type CardDraft,
  type PatientCard,
} from "@/lib/rounds/cards";
import { findIdentifiers, IDENTIFIER_LABEL } from "@/lib/rounds/deidentify";
import { localPrecheck, type Precheck } from "@/lib/rounds/precheck";
import { oneLiner, present, type PresentationFormat } from "@/lib/rounds/present";
import { cn } from "@/lib/utils";


const emptyDraft: CardDraft = {
  label: "",
  ageBand: "45-59",
  sex: "female",
  problem: "",
  history: "",
  findings: "",
  investigations: "",
  impression: "",
  plan: "",
};

const FIELDS: Array<{ key: keyof CardDraft; label: string; placeholder: string; rows?: number }> = [
  { key: "problem", label: "Presenting problem", placeholder: "Fever for 4 days, abdominal pain since this morning", rows: 2 },
  { key: "history", label: "Background", placeholder: "Known T2DM on metformin. No previous admissions.", rows: 2 },
  { key: "findings", label: "Key findings", placeholder: "Afebrile now, HR 110, BP 100/85, tender RUQ, cold peripheries", rows: 2 },
  { key: "investigations", label: "Investigations", placeholder: "Plt 65,000 (from 140,000), HCT 46% (baseline 38%), US: free fluid", rows: 2 },
  { key: "impression", label: "Working impression", placeholder: "Dengue in critical phase with compensated shock", rows: 1 },
  { key: "plan", label: "Plan", placeholder: "Fluid chart against M+5% quota, hourly obs, HCT 4-hourly", rows: 2 },
];

export default function RoundsPage() {
  const cards = useRoundsCards();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const selected = cards.find((c) => c.id === selectedId) ?? null;

  return (
    <AppShell>
      <div className="space-y-6">
        <header className="flex flex-col gap-4 border-b border-border pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-label">Rounds</p>
            <h1 className="mt-1 text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-4xl">Today&apos;s patients</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted sm:text-base">Add de-identified cards, get a pre-round check, and present any patient in one tap.</p>
          </div>
          <button type="button" onClick={() => { setCreating(true); setSelectedId(null); }} className="inline-flex min-h-11 items-center gap-2 rounded-[10px] bg-accent px-4 text-sm font-semibold text-accent-foreground">
            <Plus aria-hidden="true" className="h-4 w-4" /> New patient card
          </button>
        </header>

        <div className="flex items-start gap-3 rounded-[12px] border border-brand/15 bg-brand-soft/60 p-4 text-sm leading-6 text-foreground">
          <LockKeyhole aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-strong" />
          <p>
            <strong>Privacy by design.</strong> There are no name or number fields. Your device tries to catch NIC, phone, BHT and clinic numbers, dates and names before saving (it can miss some, so check), cards stay on this device, and each card deletes itself after {DEFAULT_TTL_HOURS} hours. Use a ward label like “Bed 7”.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
          <section aria-label="Patient cards" className="space-y-2">
            {cards.length ? (
              cards.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => { setSelectedId(c.id); setCreating(false); }}
                  className={cn("surface-card surface-card--interactive block w-full !p-4 text-left", selectedId === c.id && "!border-brand ring-1 ring-brand")}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-semibold text-foreground"><BedDouble aria-hidden="true" className="h-4 w-4 text-brand-strong" /> {c.label || "Unlabelled"}</span>
                    <ExpiresIn at={c.expiresAt} />
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-sm text-muted">{oneLiner(c)}</p>
                  {c.tasks.length ? <p className="mt-2 text-xs font-medium text-foreground">{c.tasks.filter((t) => !t.done).length} open task{c.tasks.filter((t) => !t.done).length === 1 ? "" : "s"}</p> : null}
                </button>
              ))
            ) : (
              <div className="surface-card py-10 text-center">
                <BedDouble aria-hidden="true" className="mx-auto h-8 w-8 text-muted" />
                <p className="mt-2 font-semibold text-foreground">No patients yet</p>
                <p className="mt-1 text-sm text-muted">Add your first card before the round.</p>
              </div>
            )}
            {cards.length ? (
              <button type="button" onClick={() => { clearAllCards(); setSelectedId(null); }} className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-danger">
                <Trash2 aria-hidden="true" className="h-3.5 w-3.5" /> Clear all cards now
              </button>
            ) : null}
          </section>

          <section aria-label="Card detail" className="min-w-0">
            {creating ? (
              <CardForm
                onCancel={() => setCreating(false)}
                onSave={(draft) => {
                  const card = saveCard(draft);
                  setCreating(false);
                  setSelectedId(card.id);
                }}
              />
            ) : selected ? (
              <CardDetail key={selected.id} card={selected} onDeleted={() => setSelectedId(null)} />
            ) : (
              <div className="surface-card hidden h-full min-h-64 place-items-center text-center lg:grid">
                <div>
                  <p className="font-semibold text-foreground">Pick a patient, or add a new card</p>
                  <p className="mt-1 text-sm text-muted">Then present it as a one-liner, SOAP or ISBAR.</p>
                </div>
              </div>
            )}
          </section>
        </div>

        <p className="text-xs leading-5 text-muted">
          Rounds tools support learning and organisation. They never replace the clinical team&apos;s decisions. Prefer a structured workup? Use the <Link href="/clinical" className="underline">case workup</Link>.
        </p>
      </div>
    </AppShell>
  );
}

function ExpiresIn({ at }: { at: number }) {
  const now = useNow();
  if (!now) return null;
  const hours = Math.max(0, Math.round((at - now) / 3_600_000));
  return <span className={cn("inline-flex items-center gap-1 text-[11px]", hours < 6 ? "text-warning" : "text-muted")}><Clock aria-hidden="true" className="h-3 w-3" /> {hours}h</span>;
}

function CardForm({ initial = emptyDraft, onSave, onCancel, submitLabel = "Save card" }: { initial?: CardDraft; onSave: (d: CardDraft) => void; onCancel: () => void; submitLabel?: string }) {
  const [draft, setDraft] = useState<CardDraft>(initial);
  const [confirmed, setConfirmed] = useState(false);
  const findings = useMemo(() => {
    const out: Record<string, string[]> = {};
    for (const key of ["label", ...FIELDS.map((f) => f.key)] as const) {
      const v = draft[key as keyof CardDraft];
      if (typeof v === "string") {
        const f = findIdentifiers(v);
        if (f.length) out[key] = [...new Set(f.map((x) => IDENTIFIER_LABEL[x.type]))];
      }
    }
    return out;
  }, [draft]);
  const flagged = Object.keys(findings).length > 0;

  const set = (key: keyof CardDraft, value: string) => setDraft((d) => ({ ...d, [key]: value }));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!draft.problem.trim() || !confirmed) return;
        onSave(draft);
      }}
      className="surface-card space-y-4"
    >
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="block text-sm">
          <span className="font-medium text-foreground">Ward label</span>
          <input value={draft.label} onChange={(e) => set("label", e.target.value)} placeholder="Bed 7" className="mt-1 min-h-11 w-full rounded-[10px] border border-border bg-surface-subtle px-3 text-sm" />
          {findings.label ? <FieldWarning items={findings.label} /> : null}
        </label>
        <label className="block text-sm">
          <span className="font-medium text-foreground">Age band</span>
          <select value={draft.ageBand} onChange={(e) => set("ageBand", e.target.value)} className="mt-1 min-h-11 w-full rounded-[10px] border border-border bg-surface-subtle px-3 text-sm">
            {AGE_BANDS.map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
        </label>
        <label className="block text-sm">
          <span className="font-medium text-foreground">Sex</span>
          <select value={draft.sex} onChange={(e) => set("sex", e.target.value)} className="mt-1 min-h-11 w-full rounded-[10px] border border-border bg-surface-subtle px-3 text-sm">
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="other">Other / not stated</option>
          </select>
        </label>
      </div>
      {FIELDS.map((f) => (
        <label key={f.key} className="block text-sm">
          <span className="font-medium text-foreground">{f.label}{f.key === "problem" ? " *" : ""}</span>
          <textarea
            value={draft[f.key] as string}
            onChange={(e) => set(f.key, e.target.value)}
            placeholder={f.placeholder}
            rows={f.rows ?? 2}
            required={f.key === "problem"}
            className={cn("mt-1 w-full rounded-[10px] border bg-surface-subtle px-3 py-2 text-sm leading-6", findings[f.key] ? "border-warning" : "border-border")}
          />
          {findings[f.key] ? <FieldWarning items={findings[f.key]!} /> : null}
        </label>
      ))}

      {flagged ? (
        <div className="flex flex-col gap-2 rounded-[12px] border border-warning/30 bg-warning-soft p-3 text-sm text-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>Some words look like a name, place, date or number. Numbers and dates are removed when you save. Check the rest yourself.</p>
          <button type="button" onClick={() => setDraft(sanitiseDraft(draft).draft)} className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-[10px] bg-warning px-3 text-xs font-semibold text-white dark:text-black">
            <Wand2 aria-hidden="true" className="h-3.5 w-3.5" /> Remove them now
          </button>
        </div>
      ) : null}

      <label className="flex items-start gap-3 rounded-[12px] border border-border bg-surface-subtle p-3 text-sm leading-6 text-foreground">
        <input
          type="checkbox"
          checked={confirmed}
          onChange={(e) => setConfirmed(e.target.checked)}
          className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent)]"
        />
        <span>
          I have left out names, relatives, hometowns, dates and hospital numbers.
          <span className="block text-xs text-muted">The filter tries to catch these, but it can miss things. You are the last check.</span>
        </span>
      </label>

      <div className="flex justify-end gap-2">
        <button type="button" onClick={onCancel} className="min-h-11 rounded-[10px] border border-border px-4 text-sm font-semibold">Cancel</button>
        <button type="submit" disabled={!draft.problem.trim() || !confirmed} className="min-h-11 rounded-[10px] bg-accent px-5 text-sm font-semibold text-accent-foreground disabled:opacity-40">{submitLabel}</button>
      </div>
    </form>
  );
}

function FieldWarning({ items }: { items: string[] }) {
  return <span className="mt-1 block text-xs text-warning">Looks like: {items.join(", ")}</span>;
}

interface AiPrecheck {
  differentials: Array<{ name: string; reasoning: string; citations: Array<{ n: number; slug: string; title: string }> }>;
  lookFor: string[];
  questions: string[];
}

function CardDetail({ card, onDeleted }: { card: PatientCard; onDeleted: () => void }) {
  const [tab, setTab] = useState<"present" | "check" | "tasks" | "edit">("present");
  const [format, setFormat] = useState<PresentationFormat>("one-liner");
  const [copied, setCopied] = useState(false);
  const [newTask, setNewTask] = useState("");
  const [check, setCheck] = useState<(Precheck & { ai: AiPrecheck | null; mode: string }) | null>(null);
  const [loading, setLoading] = useState(false);
  const text = present(card, format);

  const runCheck = async () => {
    setLoading(true);
    const local = localPrecheck(card);
    setCheck({ ...local, ai: null, mode: "library" });
    try {
      const res = await fetch("/api/rounds/precheck", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ageBand: card.ageBand, sex: card.sex, problem: card.problem, history: card.history, findings: card.findings, investigations: card.investigations, impression: card.impression }),
      });
      if (res.ok) setCheck(await res.json());
    } catch {
      // offline: the local, library-based check is already showing
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="surface-card space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-lg font-semibold text-foreground">{card.label || "Unlabelled"}</p>
          <p className="text-sm text-muted">{oneLiner(card)}</p>
        </div>
        <div className="flex gap-2 text-xs">
          <button type="button" onClick={() => extendCard(card.id, 24)} className="min-h-9 rounded-[8px] border border-border px-2.5 font-medium text-muted hover:text-foreground">Keep 24h longer</button>
          <button type="button" onClick={() => { deleteCard(card.id); onDeleted(); }} className="inline-flex min-h-9 items-center gap-1 rounded-[8px] border border-border px-2.5 font-medium text-muted hover:text-danger"><Trash2 aria-hidden="true" className="h-3.5 w-3.5" /> Delete</button>
        </div>
      </div>

      <div className="flex gap-1 rounded-[12px] bg-surface-subtle p-1" role="tablist">
        {(["present", "check", "tasks", "edit"] as const).map((t) => (
          <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => { setTab(t); if (t === "check" && !check) void runCheck(); }} className={cn("min-h-10 flex-1 rounded-[9px] text-sm font-semibold capitalize", tab === t ? "bg-surface text-foreground shadow-card" : "text-muted")}>
            {t === "check" ? "Pre-round check" : t}
          </button>
        ))}
      </div>

      {tab === "present" ? (
        <div className="space-y-3">
          <div className="flex gap-2">
            {(["one-liner", "soap", "isbar"] as const).map((f) => (
              <button key={f} type="button" className="chip" aria-pressed={format === f} onClick={() => setFormat(f)}>{f === "one-liner" ? "One-liner" : f.toUpperCase()}</button>
            ))}
          </div>
          <pre className="reading whitespace-pre-wrap rounded-[12px] border border-border bg-surface-subtle p-4 font-[inherit] text-[16px]">{text}</pre>
          <button
            type="button"
            onClick={async () => {
              await navigator.clipboard?.writeText(text);
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1500);
            }}
            className="inline-flex min-h-10 items-center gap-2 rounded-[10px] bg-brand px-4 text-sm font-semibold text-surface"
          >
            {copied ? <Check aria-hidden="true" className="h-4 w-4" /> : <ClipboardCopy aria-hidden="true" className="h-4 w-4" />} {copied ? "Copied" : "Copy"}
          </button>
        </div>
      ) : null}

      {tab === "check" ? (
        <div className="space-y-4" aria-live="polite">
          {check?.escalate.length ? (
            <div className="rounded-[12px] border border-danger/30 bg-danger-soft p-4 text-sm text-foreground">
              <p className="flex items-center gap-2 font-semibold text-danger"><AlertTriangle aria-hidden="true" className="h-4 w-4" /> Escalate now</p>
              <ul className="mt-2 list-disc space-y-1 pl-5">{check.escalate.map((m) => <li key={m}>{m}</li>)}</ul>
            </div>
          ) : null}

          {loading ? <p className="flex items-center gap-2 text-sm text-muted"><Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" /> Checking against the library…</p> : null}

          {check?.ai ? (
            <div className="rounded-[12px] border border-accent/30 bg-accent/5 p-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-foreground"><Sparkles aria-hidden="true" className="h-4 w-4 text-accent" /> Think it through</p>
              <ol className="mt-3 space-y-3">
                {check.ai.differentials.map((d, i) => (
                  <li key={d.name} className="text-sm leading-6">
                    <p className="font-semibold text-foreground">{i + 1}. {d.name}</p>
                    <p className="text-muted">{d.reasoning}</p>
                    {d.citations.length ? (
                      <p className="text-xs">{d.citations.map((c) => <Link key={c.n} href={`/library/${c.slug}`} className="mr-2 text-brand-strong underline">{c.title}</Link>)}</p>
                    ) : <p className="text-xs text-warning">Not covered by the library. Check with your team.</p>}
                  </li>
                ))}
              </ol>
              {check.ai.lookFor.length ? (
                <>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-muted">Check at the bedside</p>
                  <ul className="mt-1 list-disc pl-5 text-sm text-foreground">{check.ai.lookFor.map((x) => <li key={x}>{x}</li>)}</ul>
                </>
              ) : null}
            </div>
          ) : null}

          {check?.topics.length ? (
            check.topics.map((t) => (
              <div key={t.slug} className="rounded-[12px] border border-border p-4">
                <Link href={`/library/${t.slug}`} className="font-semibold text-brand-strong hover:underline">{t.title}</Link>
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-danger">Red flags not to miss</p>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-foreground">{t.redFlags.map((r) => <li key={r}>{r}</li>)}</ul>
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-muted">The consultant may ask</p>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-foreground">{t.consultantAsks.map((r) => <li key={r}>{r}</li>)}</ul>
                {t.calculators.length ? (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {t.calculators.map((c) => <Link key={c.slug} href={`/calculators/${c.slug}`} className="chip">{c.name}</Link>)}
                  </div>
                ) : null}
              </div>
            ))
          ) : check && !loading ? (
            <p className="text-sm text-muted">The library doesn&apos;t cover this presentation yet. Add more detail to the card, or ask your senior.</p>
          ) : null}

          {check ? (
            <div className="flex items-center justify-between text-xs text-muted">
              <span>{check.mode === "ai" ? "Library + AI reasoning (Groq, no retention by default)" : "From the Orizon library"} · educational support only</span>
              <ReportErrorButton target={`precheck:${card.problem.slice(0, 60)}`} compact />
            </div>
          ) : null}
        </div>
      ) : null}

      {tab === "tasks" ? (
        <div className="space-y-3">
          <ul className="space-y-1.5">
            {card.tasks.map((t) => (
              <li key={t.id}>
                <label className="flex min-h-11 items-center gap-3 rounded-[10px] px-2 hover:bg-surface-subtle">
                  <input type="checkbox" checked={t.done} onChange={() => updateCard(card.id, { tasks: card.tasks.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)) })} className="h-5 w-5 accent-[var(--accent)]" />
                  <span className={cn("text-sm", t.done ? "text-muted line-through" : "text-foreground")}>{t.text}</span>
                </label>
              </li>
            ))}
          </ul>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newTask.trim()) return;
              updateCard(card.id, { tasks: [...card.tasks, { id: `t-${Date.now().toString(36)}`, text: newTask.trim(), done: false }] });
              setNewTask("");
            }}
            className="flex gap-2"
          >
            <input value={newTask} onChange={(e) => setNewTask(e.target.value)} placeholder="Chase FBC, repeat HCT at 4 pm…" className="min-h-11 flex-1 rounded-[10px] border border-border bg-surface-subtle px-3 text-sm" aria-label="New task" />
            <button type="submit" className="min-h-11 rounded-[10px] bg-brand px-4 text-sm font-semibold text-surface">Add</button>
          </form>
        </div>
      ) : null}

      {tab === "edit" ? (
        <CardForm
          initial={card}
          submitLabel="Save changes"
          onCancel={() => setTab("present")}
          onSave={(d) => {
            updateCard(card.id, d);
            setCheck(null);
            setTab("present");
          }}
        />
      ) : null}
    </div>
  );
}
