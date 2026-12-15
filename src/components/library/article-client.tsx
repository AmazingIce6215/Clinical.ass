"use client";

import Link from "next/link";
import { Bookmark, BookmarkCheck, GalleryVerticalEnd, GraduationCap, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { askOrizon } from "@/components/ask-panel";
import { addFlashcard, markArticleRead, toggleBookmark, useLearner } from "@/lib/learner/store";

export function ArticleReadTracker({ slug }: { slug: string }) {
  useEffect(() => {
    // Count it as read after 20 seconds on the page.
    const t = window.setTimeout(() => markArticleRead(slug), 20_000);
    return () => window.clearTimeout(t);
  }, [slug]);
  return null;
}

export function ArticleActions({ slug, title, nutshell }: { slug: string; title: string; nutshell: string[] }) {
  const learner = useLearner();
  const saved = learner.bookmarks.includes(slug);
  const hasCard = learner.flashcards.some((c) => c.articleSlug === slug && c.front.startsWith("Nutshell:"));
  const [made, setMade] = useState(false);

  return (
    <>
      <button type="button" onClick={() => toggleBookmark(slug)} className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 font-medium text-foreground hover:bg-surface-subtle" aria-pressed={saved}>
        {saved ? <BookmarkCheck aria-hidden="true" className="h-3.5 w-3.5 text-accent" /> : <Bookmark aria-hidden="true" className="h-3.5 w-3.5" />}
        {saved ? "Saved" : "Save"}
      </button>
      <button
        type="button"
        disabled={hasCard || made}
        onClick={() => {
          addFlashcard(`Nutshell: ${title}`, nutshell.map((n) => `• ${n}`).join("\n"), slug);
          setMade(true);
        }}
        className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 font-medium text-foreground hover:bg-surface-subtle disabled:opacity-60"
      >
        <GalleryVerticalEnd aria-hidden="true" className="h-3.5 w-3.5" /> {hasCard || made ? "Flashcard added" : "Make flashcard"}
      </button>
      <button type="button" onClick={() => askOrizon("", title)} className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-accent px-2.5 font-semibold text-accent-foreground">
        <Sparkles aria-hidden="true" className="h-3.5 w-3.5" /> Ask about this
      </button>
    </>
  );
}

export function TestYourself({ slug, count }: { slug: string; count: number }) {
  return (
    <section className="mt-8 flex flex-col gap-4 rounded-[16px] bg-brand p-5 text-surface sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-lg font-semibold">Test yourself</p>
        <p className="text-sm opacity-80">{count} ERPM-style question{count === 1 ? "" : "s"} on this topic. Missed ones become flashcards.</p>
      </div>
      <Link href={`/practice/session?article=${slug}`} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] bg-accent px-4 text-sm font-semibold text-accent-foreground">
        <GraduationCap aria-hidden="true" className="h-4 w-4" /> Start
      </Link>
    </section>
  );
}
