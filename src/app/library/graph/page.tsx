"use client";

import Link from "next/link";
import { Search, X } from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { TopicGlobe } from "@/components/topic-globe";
import { buildTopicGraph, neighbours } from "@/lib/content/topic-graph";
import { cn } from "@/lib/utils";

export default function TopicGraphPage() {
  const graph = useMemo(() => buildTopicGraph(), []);
  const [selected, setSelected] = useState<number | null>(null);
  const [focusKey, setFocusKey] = useState(0);
  const [query, setQuery] = useState("");

  const near = useMemo(() => (selected === null ? [] : neighbours(graph, selected)), [graph, selected]);
  const lit = useMemo(() => new Set(near), [near]);

  const select = useCallback((i: number | null) => {
    setSelected(i);
    if (i !== null) setFocusKey((k) => k + 1);
  }, []);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return graph.nodes
      .map((n, i) => ({ n, i }))
      .filter(({ n }) => n.label.toLowerCase().includes(q))
      .sort((a, b) => Number(b.n.written) - Number(a.n.written) || a.n.label.length - b.n.label.length)
      .slice(0, 6);
  }, [graph, query]);

  const node = selected === null ? null : graph.nodes[selected];
  const specialty = node ? graph.nodes.find((n) => n.kind === "specialty" && n.specialtyId === node.specialtyId) : null;
  const topics = graph.nodes.filter((n) => n.kind === "topic");
  const written = topics.filter((n) => n.written).length;

  return (
    <AppShell>
      <div className="space-y-5">
        <header className="border-b border-border pb-5">
          <p className="section-label">
            <Link href="/library" className="hover:underline">Library</Link> / Topic web
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-4xl">How it all connects.</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted sm:text-base">
            {topics.length} topics on one globe, grouped by specialty. A line means one article talks about the other topic, so you can follow
            a disease to its complications, drugs and differentials. Tap any point.
          </p>
        </header>

        <div className="relative">
          <label className="flex min-h-12 items-center gap-3 rounded-[12px] border border-border bg-surface px-4 focus-within:border-brand">
            <Search className="h-4 w-4 shrink-0 text-muted" aria-hidden />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Find a topic on the globe"
              className="min-w-0 flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-muted"
              aria-label="Find a topic on the globe"
            />
          </label>
          {matches.length > 0 && (
            <ul className="absolute inset-x-0 top-full z-20 mt-1 overflow-hidden rounded-[12px] border border-border bg-surface shadow-lg">
              {matches.map(({ n, i }) => (
                <li key={n.id}>
                  <button
                    type="button"
                    onClick={() => {
                      select(i);
                      setQuery("");
                    }}
                    className="flex min-h-11 w-full items-center justify-between gap-3 px-4 text-left text-sm hover:bg-surface-subtle"
                  >
                    <span className="text-foreground">{n.label}</span>
                    <span className="text-xs text-muted">{n.kind === "specialty" ? "Specialty" : n.written ? "Written" : "Coming"}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="relative aspect-square max-h-[78vh] w-full overflow-hidden rounded-[16px] border border-border bg-surface sm:aspect-[4/3] lg:aspect-auto lg:h-[640px]">
            <TopicGlobe graph={graph} selected={selected} lit={lit} focusKey={focusKey} onSelect={select} />
            <div className="pointer-events-none absolute bottom-3 left-3 flex flex-wrap gap-x-4 gap-y-1 rounded-[10px] bg-surface/90 px-3 py-2 text-xs text-muted">
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-brand" aria-hidden />Specialty</span>
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-accent" aria-hidden />Written ({written})</span>
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full border border-muted" aria-hidden />Still to come</span>
            </div>
          </div>

          <aside className="rounded-[16px] border border-border bg-surface p-5" aria-live="polite">
            {node ? (
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm text-muted">{node.kind === "specialty" ? "Specialty" : specialty?.label}</p>
                    <h2 className="mt-0.5 text-xl font-semibold tracking-[-0.02em] text-foreground">{node.label}</h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => select(null)}
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-muted hover:bg-surface-subtle"
                    aria-label="Clear selection"
                  >
                    <X className="h-4 w-4" aria-hidden />
                  </button>
                </div>
                {node.kind === "topic" && (
                  <p className="text-sm text-muted">
                    {node.written ? "Written, with a cited guideline." : "Mapped. The article is still to come."}
                    {node.core && " ERPM core topic."}
                  </p>
                )}
                {node.kind === "topic" && node.written ? (
                  <Link href={`/library/${node.id}`} className="inline-flex min-h-11 items-center rounded-[10px] bg-accent px-4 text-sm font-semibold text-accent-foreground">
                    Read the article
                  </Link>
                ) : (
                  <Link href="/library/map" className="inline-flex min-h-11 items-center rounded-[10px] border border-border px-4 text-sm font-semibold text-foreground hover:bg-surface-subtle">
                    See it on the topic map
                  </Link>
                )}
                <div>
                  <h3 className="text-sm font-semibold text-foreground">Connected ({near.length})</h3>
                  <ul className="mt-2 flex max-h-72 flex-wrap gap-1.5 overflow-y-auto">
                    {near.map((i) => {
                      const n = graph.nodes[i];
                      return (
                        <li key={n.id}>
                          <button
                            type="button"
                            onClick={() => select(i)}
                            className={cn(
                              "min-h-9 rounded-full border px-3 text-left text-[13px] hover:bg-surface-subtle",
                              n.kind === "specialty" ? "border-brand/40 text-brand" : n.written ? "border-border text-foreground" : "border-dashed border-border text-muted",
                            )}
                          >
                            {n.label}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="space-y-3 text-sm leading-6 text-muted">
                <h2 className="text-base font-semibold text-foreground">Nothing picked yet</h2>
                <p>Drag the globe to turn it. Pinch or scroll to zoom. Tap a point, or search above, to see what it links to.</p>
                <p>
                  {graph.crossLinkCount} links come from the articles themselves. They grow as more topics are written.
                </p>
                <Link href="/library/map" className="inline-block font-semibold text-brand hover:underline">
                  Prefer a list? Open the topic map
                </Link>
              </div>
            )}
          </aside>
        </div>
      </div>
    </AppShell>
  );
}
