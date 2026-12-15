"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { TOPIC_MAP, topicMapStats } from "@/lib/content/topic-map";
import { cn } from "@/lib/utils";

type Filter = "all" | "core" | "written" | "coming";

const FILTERS: Array<{ id: Filter; label: string }> = [
  { id: "all", label: "Everything" },
  { id: "core", label: "ERPM core" },
  { id: "written", label: "Written" },
  { id: "coming", label: "Still to come" },
];

export default function TopicMapPage() {
  const stats = topicMapStats();
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const specialties = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOPIC_MAP.map((s) => ({
      ...s,
      shown: s.topics.filter((t) => {
        if (q && !t.title.toLowerCase().includes(q)) return false;
        if (filter === "core") return t.core;
        if (filter === "written") return t.written;
        if (filter === "coming") return !t.written;
        return true;
      }),
    })).filter((s) => s.shown.length > 0);
  }, [filter, query]);

  const pct = Math.round((stats.written / stats.total) * 100);

  return (
    <AppShell>
      <div className="space-y-6">
        <header className="border-b border-border pb-5">
          <p className="section-label">
            <Link href="/library" className="hover:underline">Library</Link> / Topic map
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-4xl">All of medicine, one map.</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted sm:text-base">
            Every topic we plan to cover, by specialty, most examined first. <span className="hl">{stats.written} of {stats.total}</span> are
            written with a cited guideline; the rest are mapped and on the way. ERPM core topics come first: {stats.coreWritten} of {stats.core} done.{" "}
            <Link href="/library/graph" className="font-semibold text-brand hover:underline">See them as a connected globe</Link>.
          </p>
          <div className="mt-4 max-w-md">
            <div className="h-2 overflow-hidden rounded-full bg-surface-subtle" role="img" aria-label={`${pct}% of topics written`}>
              <div className="dawn-bar h-full rounded-full" style={{ width: `${pct}%` }} />
            </div>
          </div>
        </header>

        <div className="space-y-3">
          <label className="flex min-h-12 items-center gap-3 rounded-[12px] border border-border bg-surface px-4 focus-within:border-brand">
            <Search aria-hidden="true" className="h-4 w-4 text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Find a topic"
              className="flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted"
              aria-label="Find a topic"
            />
          </label>
          <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]" role="group" aria-label="Show">
            {FILTERS.map((f) => (
              <button key={f.id} type="button" className="chip shrink-0" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {specialties.map((s) => {
            const done = s.topics.filter((t) => t.written).length;
            return (
              <section key={s.id} className="surface-card" aria-labelledby={`map-${s.id}`}>
                <div className="flex items-baseline justify-between gap-3">
                  <h2 id={`map-${s.id}`} className="text-lg font-semibold tracking-[-0.02em] text-foreground">{s.label}</h2>
                  <span className="text-xs text-muted">{done} of {s.topics.length} written</span>
                </div>
                <div className="mt-2 h-1 overflow-hidden rounded-full bg-surface-subtle" aria-hidden="true">
                  <div className="dawn-bar h-full" style={{ width: `${(done / s.topics.length) * 100}%` }} />
                </div>
                <ul className="mt-3 flex flex-wrap gap-x-1.5 gap-y-1.5">
                  {s.shown.map((t) => (
                    <li key={`${s.id}-${t.slug}`}>
                      {t.written ? (
                        <Link
                          href={`/library/${t.slug}`}
                          className="inline-flex min-h-8 items-center gap-1.5 rounded-[8px] border border-accent/30 bg-accent/[0.08] px-2.5 text-[13px] font-medium text-foreground hover:border-accent"
                        >
                          {t.core ? <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" /> : null}
                          {t.title}
                        </Link>
                      ) : (
                        <span
                          className={cn(
                            "inline-flex min-h-8 items-center gap-1.5 rounded-[8px] border border-dashed border-border px-2.5 text-[13px] text-muted",
                          )}
                        >
                          {t.core ? <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-muted" /> : null}
                          {t.title}
                          <span className="sr-only"> (coming)</span>
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        <p className="text-xs leading-5 text-muted">
          Solid boxes open a written article. Dashed boxes are mapped and still to come. A dot marks an ERPM core topic.
          Want a topic sooner? Use Report an error on any page to ask.
        </p>
      </div>
    </AppShell>
  );
}
