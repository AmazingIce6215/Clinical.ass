"use client";

import { useRouter } from "next/navigation";
import { ArrowRight, BookOpenText, Calculator, CornerDownLeft, GraduationCap, Search, Sparkles, SquareArrowOutUpRight } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { search, type SearchHit, type SearchKind } from "@/lib/search";
import { cn } from "@/lib/utils";
import { askOrizon } from "@/components/ask-panel";

const OPEN_EVENT = "orizon:open-search";

export function openSearch(query = "") {
  window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: query }));
}

const KIND_META: Record<SearchKind, { label: string; Icon: typeof Search }> = {
  article: { label: "Article", Icon: BookOpenText },
  calculator: { label: "Calculator", Icon: Calculator },
  practice: { label: "Practice", Icon: GraduationCap },
  page: { label: "Go to", Icon: SquareArrowOutUpRight },
};

const SUGGESTIONS = ["dengue fluids", "DKA", "SOB", "PPH", "CURB-65", "snakebite", "NNT"];

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onOpen = (e: Event) => {
      setQuery(typeof (e as CustomEvent).detail === "string" ? (e as CustomEvent<string>).detail : "");
      setActive(0);
      setOpen(true);
    };
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "/" && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener(OPEN_EVENT, onOpen);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => inputRef.current?.focus(), 10);
    return () => {
      document.body.style.overflow = previous;
      window.clearTimeout(t);
    };
  }, [open]);

  const hits = useMemo(() => search(query, 10), [query]);
  const showAsk = query.trim().length >= 3;
  const total = hits.length + (showAsk ? 1 : 0);

  const choose = (index: number) => {
    if (showAsk && index === hits.length) {
      setOpen(false);
      askOrizon(query.trim());
      return;
    }
    const hit = hits[index];
    if (!hit) return;
    setOpen(false);
    router.push(hit.href);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (total ? (a + 1) % total : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (total ? (a - 1 + total) % total : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      choose(active);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center px-3 pt-[8vh] sm:pt-[12vh]" role="dialog" aria-modal="true" aria-label="Search Orizon" onKeyDown={onKeyDown}>
      <button type="button" aria-label="Close search" className="absolute inset-0 bg-slate-950/45 backdrop-blur-[2px]" onClick={() => setOpen(false)} />
      <div className="rise-in relative w-full max-w-xl overflow-hidden rounded-[16px] border border-border bg-surface shadow-panel">
        <div className="dawn-bar h-0.5" />
        <div className="flex items-center gap-3 border-b border-border px-4">
          <Search aria-hidden="true" className="h-5 w-5 text-muted" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            placeholder="Search topics, calculators, questions… or ask"
            className="min-h-14 flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-muted"
            aria-label="Search"
            aria-controls="search-results"
            aria-activedescendant={total ? `search-result-${active}` : undefined}
            role="combobox"
            aria-expanded="true"
            aria-autocomplete="list"
          />
          <span className="kbd hidden sm:inline-flex">esc</span>
        </div>

        <ul id="search-results" role="listbox" className="max-h-[60vh] overflow-y-auto p-2">
          {!query.trim() ? (
            <li className="px-2 py-3">
              <p className="px-1 text-xs font-semibold uppercase tracking-[0.12em] text-muted">Try</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button key={s} type="button" className="chip" onClick={() => setQuery(s)}>
                    {s}
                  </button>
                ))}
              </div>
              <p className="mt-4 px-1 text-xs leading-5 text-muted">Abbreviations work: SOB, AKI, DKA, PPH, OP. Ask a question and Orizon answers from its cited library.</p>
            </li>
          ) : null}

          {hits.map((hit: SearchHit, i) => {
            const { Icon, label } = KIND_META[hit.kind];
            return (
              <li key={hit.id} id={`search-result-${i}`} role="option" aria-selected={active === i}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onClick={() => choose(i)}
                  className={cn("flex w-full items-start gap-3 rounded-[10px] px-3 py-2.5 text-left", active === i ? "bg-brand-soft" : "hover:bg-surface-subtle")}
                >
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-[8px] bg-surface-subtle text-brand-strong">
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-foreground">{hit.title}</span>
                    <span className="block truncate text-xs text-muted">{label} · {hit.subtitle}</span>
                  </span>
                  {active === i ? <CornerDownLeft aria-hidden="true" className="mt-2 h-4 w-4 text-muted" /> : null}
                </button>
              </li>
            );
          })}

          {showAsk ? (
            <li id={`search-result-${hits.length}`} role="option" aria-selected={active === hits.length}>
              <button
                type="button"
                onMouseEnter={() => setActive(hits.length)}
                onClick={() => choose(hits.length)}
                className={cn("mt-1 flex w-full items-center gap-3 rounded-[10px] px-3 py-3 text-left", active === hits.length ? "bg-accent/10" : "hover:bg-surface-subtle")}
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[8px] bg-accent text-accent-foreground">
                  <Sparkles aria-hidden="true" className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-foreground">Ask Orizon: “{query.trim()}”</span>
                  <span className="block text-xs text-muted">An answer from the library, with sources</span>
                </span>
                <ArrowRight aria-hidden="true" className="h-4 w-4 text-muted" />
              </button>
            </li>
          ) : null}

          {query.trim() && !hits.length && !showAsk ? <li className="px-3 py-6 text-center text-sm text-muted">Keep typing…</li> : null}
        </ul>
      </div>
    </div>
  );
}
