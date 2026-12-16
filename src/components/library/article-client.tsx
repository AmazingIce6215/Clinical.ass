"use client";

import Link from "next/link";
import { Bookmark, BookmarkCheck, GalleryVerticalEnd, GraduationCap, NotebookPen, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { askOrizon } from "@/components/ask-panel";
import { addFlashcard, markArticleRead, setArticleNote, toggleBookmark, useLearner } from "@/lib/learner/store";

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

/** The learner's own note on this article: kept on the device, synced when cloud sync is on. */
export function ArticleNotes({ slug }: { slug: string }) {
  const learner = useLearner();
  const savedText = learner.notes?.[slug]?.text ?? "";
  const [draft, setDraft] = useState<string | null>(null);
  const text = draft ?? savedText;

  useEffect(() => {
    if (draft === null || draft === savedText) return;
    const t = window.setTimeout(() => setArticleNote(slug, draft), 600);
    return () => window.clearTimeout(t);
  }, [draft, savedText, slug]);

  return (
    <section aria-labelledby="my-notes" className="mt-8 rounded-[16px] border border-dashed border-border p-5">
      <h2 id="my-notes" className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-muted">
        <NotebookPen aria-hidden="true" className="h-4 w-4" /> My notes
      </h2>
      <label htmlFor={`note-${slug}`} className="sr-only">Your notes on this topic</label>
      <textarea
        id={`note-${slug}`}
        value={text}
        onChange={(e) => setDraft(e.target.value)}
        maxLength={5000}
        rows={text ? Math.min(12, Math.max(3, text.split("\n").length + 1)) : 3}
        placeholder="Add your own points: a case you saw, a mnemonic, what your consultant said."
        className="reading mt-3 w-full resize-y rounded-[10px] border border-border bg-surface p-3 text-[15px] leading-7 text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand"
      />
      <p className="mt-1 text-xs text-muted">{draft !== null && draft !== savedText ? "Saving..." : savedText ? "Saved on this device." : "Notes stay on this device, and sync if you sign in."}</p>
    </section>
  );
}
