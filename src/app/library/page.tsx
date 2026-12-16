"use client";

import Link from "next/link";
import { BookOpenCheck, Bookmark, Calculator, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { ARTICLES, PAPER_LABEL, SUBJECT_LABEL, SUBJECT_PAPER, type Subject } from "@/lib/content";
import { useLearner } from "@/lib/learner/store";
import { search } from "@/lib/search";
import { topicMapStats } from "@/lib/content/topic-map";

const MAP_STATS = topicMapStats();

const SUBJECTS = Object.keys(SUBJECT_LABEL) as Subject[];

export default function LibraryPage() {
  const learner = useLearner();
  const [subject, setSubject] = useState<Subject | "all" | "saved">("all");
  const [query, setQuery] = useState("");

  const list = useMemo(() => {
    let items = ARTICLES;
    if (query.trim()) {
      const slugs = search(query, 60).filter((h) => h.kind === "article").map((h) => h.id.replace("article-", ""));
      items = slugs.map((s) => ARTICLES.find((a) => a.slug === s)!).filter(Boolean);
    }
    if (subject === "saved") return items.filter((a) => learner.bookmarks.includes(a.slug));
    if (subject !== "all") return items.filter((a) => a.subject === subject);
    return items;
  }, [query, subject, learner.bookmarks]);

  const readCount = ARTICLES.filter((a) => learner.readArticles[a.slug]).length;

  return (
    <AppShell>
      <div className="space-y-6">
        <header className="flex flex-col gap-4 border-b border-border pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-label">Library</p>
            <h1 className="mt-1 text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-4xl">Read it once, properly.</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted sm:text-base">
              {ARTICLES.length} topics written so far, each with a nutshell, red flags, what the consultant will ask, and the public guideline it is based on.{" "}
              <Link href="/library/map" className="font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4">
                See all {MAP_STATS.total} topics on the map
              </Link>{" "}
              or{" "}
              <Link href="/library/graph" className="font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4">
                explore how they connect
              </Link>
              .
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="font-mono text-xl font-semibold text-foreground">{readCount}/{ARTICLES.length}</p>
              <p className="text-xs text-muted">read</p>
            </div>
            <Link href="/calculators" className="inline-flex min-h-11 items-center gap-2 rounded-[10px] border border-border bg-surface px-4 text-sm font-semibold text-foreground hover:bg-surface-subtle">
              <Calculator aria-hidden="true" className="h-4 w-4" /> Calculators
            </Link>
          </div>
        </header>

        <div className="space-y-3">
          <label className="flex min-h-12 items-center gap-3 rounded-[12px] border border-border bg-surface px-4 focus-within:border-brand">
            <Search aria-hidden="true" className="h-4 w-4 text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter topics (try DHF, PPH, OP, NNT)"
              className="flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted"
              aria-label="Filter articles"
            />
          </label>
          <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]" role="group" aria-label="Filter by subject">
            <button type="button" className="chip shrink-0" aria-pressed={subject === "all"} onClick={() => setSubject("all")}>All</button>
            <button type="button" className="chip shrink-0" aria-pressed={subject === "saved"} onClick={() => setSubject("saved")}>
              <Bookmark aria-hidden="true" className="h-3.5 w-3.5" /> Saved
            </button>
            {SUBJECTS.map((s) => (
              <button key={s} type="button" className="chip shrink-0" aria-pressed={subject === s} onClick={() => setSubject(s)}>
                {SUBJECT_LABEL[s]}
              </button>
            ))}
          </div>
        </div>

        {list.length ? (
          <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {list.map((a, i) => {
              const read = Boolean(learner.readArticles[a.slug]);
              return (
                <li key={a.slug} className="rise-in" style={{ animationDelay: `${Math.min(i, 12) * 25}ms` }}>
                  <Link href={`/library/${a.slug}`} className="surface-card surface-card--interactive flex h-full flex-col">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">{SUBJECT_LABEL[a.subject]}</span>
                      {read ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-success"><BookOpenCheck aria-hidden="true" className="h-3.5 w-3.5" /> Read</span>
                      ) : (
                        <span className="text-[11px] text-muted">{PAPER_LABEL[SUBJECT_PAPER[a.subject]].split(" · ")[0]}</span>
                      )}
                    </div>
                    <h2 className="mt-2 text-[17px] font-semibold leading-snug tracking-[-0.02em] text-foreground">{a.title}</h2>
                    <p className="mt-1.5 line-clamp-3 text-sm leading-6 text-muted">{a.summary}</p>
                    {a.redFlags.length ? (
                      <p className="mt-auto pt-3 text-xs font-medium text-danger">{a.redFlags.length} red flag{a.redFlags.length === 1 ? "" : "s"}</p>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="surface-card py-12 text-center">
            <p className="font-semibold text-foreground">{subject === "saved" ? "No saved articles yet" : "No articles match"}</p>
            <p className="mt-1 text-sm text-muted">{subject === "saved" ? "Tap the bookmark on any article to keep it here." : "Try an abbreviation or a broader term. The library grows every week."}</p>
          </div>
        )}
      </div>
    </AppShell>
  );
}
