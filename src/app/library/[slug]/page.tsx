import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, Calculator, ExternalLink, MessageCircleQuestion } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { ArticleActions, ArticleNotes, ArticleReadTracker, TestYourself } from "@/components/library/article-client";
import { ReportErrorButton } from "@/components/report-error";
import { getCalculator } from "@/lib/calculators/registry";
import { ARTICLES, SUBJECT_LABEL, getArticle, getSource, questionsForArticle, type ArticleFigure } from "@/lib/content";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  return a ? { title: a.title, description: a.summary } : {};
}

function Paragraph({ text }: { text: string }) {
  if (text.startsWith("- ")) {
    return (
      <li className="flex gap-3">
        <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
        <span>{text.slice(2)}</span>
      </li>
    );
  }
  return <p>{text}</p>;
}

function Body({ lines }: { lines: string[] }) {
  const groups: Array<{ list: boolean; items: string[] }> = [];
  for (const l of lines) {
    const list = l.startsWith("- ");
    const last = groups[groups.length - 1];
    if (last && last.list === list) last.items.push(l);
    else groups.push({ list, items: [l] });
  }
  return (
    <div className="reading space-y-3">
      {groups.map((g, i) =>
        g.list ? (
          <ul key={i} className="space-y-1.5">{g.items.map((t, j) => <Paragraph key={j} text={t} />)}</ul>
        ) : (
          g.items.map((t, j) => <Paragraph key={`${i}-${j}`} text={t} />)
        ),
      )}
    </div>
  );
}

function Figures({ figures }: { figures: ArticleFigure[] }) {
  return (
    <div className={`mt-5 grid gap-4 ${figures.length > 1 ? "sm:grid-cols-2" : ""}`}>
      {figures.map((f) => (
        <figure key={f.src} className="overflow-hidden rounded-[14px] border border-border bg-surface">
          <a href={f.src} target="_blank" rel="noreferrer" className="block bg-surface-subtle">
            <Image
              src={f.src}
              alt={f.alt}
              width={f.width}
              height={f.height}
              unoptimized
              sizes="(max-width: 640px) 100vw, 420px"
              className="h-auto max-h-[360px] w-full object-contain"
            />
          </a>
          <figcaption className="space-y-1 p-3 text-sm leading-6 text-foreground">
            <span className="block">{f.caption}</span>
            <span className="block text-xs text-muted">
              {f.credit.replace(/[.,;\s]+$/, "")},{" "}
              {f.licenceUrl ? (
                <a href={f.licenceUrl} target="_blank" rel="noreferrer" className="underline underline-offset-2">{f.licence}</a>
              ) : f.licence}
              {f.sourceUrl ? (
                <>
                  , via{" "}
                  <a href={f.sourceUrl} target="_blank" rel="noreferrer" className="underline underline-offset-2">
                    {f.sourceUrl.includes("wikimedia.org") ? "Wikimedia Commons" : "source"}
                  </a>
                </>
              ) : null}
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const sources = article.sourceIds.map((id) => getSource(id)).filter((s): s is NonNullable<typeof s> => Boolean(s));
  const calculators = article.calculators.map((c) => getCalculator(c)).filter((c): c is NonNullable<typeof c> => Boolean(c));
  const questions = questionsForArticle(article.slug);

  return (
    <AppShell backHref="/library" title={article.title} subtitle={SUBJECT_LABEL[article.subject]}>
      <ArticleReadTracker slug={article.slug} />
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[minmax(0,1fr)_280px]">
        <article className="min-w-0">
          <p className="section-label">{SUBJECT_LABEL[article.subject]}</p>
          <h1 className="mt-1 text-3xl font-semibold leading-tight tracking-[-0.035em] text-foreground sm:text-[2.6rem]">{article.title}</h1>
          <p className="reading mt-3 text-muted">{article.summary}</p>
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-muted">
            <span className="rounded-full border border-border bg-surface px-2.5 py-1">Author-checked {article.review.checkedAt}</span>
            <span className="rounded-full border border-warning/30 bg-warning-soft px-2.5 py-1 text-warning">Not yet doctor-reviewed</span>
            <ArticleActions slug={article.slug} title={article.title} nutshell={article.nutshell} />
          </div>

          <section aria-labelledby="nutshell" className="mt-6 overflow-hidden rounded-[16px] border border-brand/15 bg-brand-soft/60">
            <div className="dawn-bar h-1" />
            <div className="p-5 sm:p-6">
              <h2 id="nutshell" className="text-sm font-semibold uppercase tracking-[0.12em] text-brand-strong">In a nutshell</h2>
              <ul className="reading mt-3 space-y-2">
                {article.nutshell.map((n) => (
                  <li key={n} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{n}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {article.redFlags.length ? (
            <section aria-labelledby="red-flags" className="mt-5 rounded-[16px] border border-danger/25 bg-danger-soft p-5">
              <h2 id="red-flags" className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-danger">
                <AlertTriangle aria-hidden="true" className="h-4 w-4" /> Red flags: escalate
              </h2>
              <ul className="mt-3 space-y-2 text-[15px] leading-7 text-foreground">
                {article.redFlags.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </section>
          ) : null}

          {article.sections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`h-${s.id}`} className="mt-8 scroll-mt-24">
              <h2 id={`h-${s.id}`} className="mb-3 text-xl font-semibold tracking-[-0.02em] text-foreground">{s.heading}</h2>
              <Body lines={s.body} />
              {s.figures?.length ? <Figures figures={s.figures} /> : null}
            </section>
          ))}

          <section aria-labelledby="consultant" className="mt-8 rounded-[16px] border border-border bg-surface p-5 shadow-card">
            <h2 id="consultant" className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-brand-strong">
              <MessageCircleQuestion aria-hidden="true" className="h-4 w-4" /> What the consultant will ask
            </h2>
            <ol className="reading mt-3 list-decimal space-y-1.5 pl-5">
              {article.consultantAsks.map((q) => <li key={q}>{q}</li>)}
            </ol>
          </section>

          <ArticleNotes slug={article.slug} />

          {questions.length ? <TestYourself slug={article.slug} count={questions.length} /> : null}

          <section aria-labelledby="sources" className="mt-8 border-t border-border pt-5">
            <h2 id="sources" className="text-sm font-semibold text-foreground">Sources</h2>
            <p className="mt-1 text-xs text-muted">Written in Orizon&apos;s own words from these public sources. Check the original before acting.</p>
            <ol className="mt-3 space-y-2">
              {sources.map((s, i) => (
                <li key={s.id} className="text-sm leading-6">
                  <span className="mr-1 font-mono text-xs text-muted">[{i + 1}]</span>
                  <a href={s.url} target="_blank" rel="noreferrer" className="text-foreground underline decoration-border underline-offset-4 hover:decoration-brand">
                    {s.publisher}. {s.title}{s.year ? ` (${s.year})` : ""}
                  </a>
                  <ExternalLink aria-hidden="true" className="ml-1 inline h-3 w-3 text-muted" />
                </li>
              ))}
            </ol>
            <div className="mt-4">
              <ReportErrorButton target={`article:${article.slug}`} />
            </div>
          </section>
        </article>

        <aside className="space-y-4 lg:sticky lg:top-6 lg:self-start">
          <nav aria-label="On this page" className="hidden rounded-[14px] border border-border bg-surface p-4 lg:block">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">On this page</p>
            <ul className="mt-2 space-y-1 text-sm">
              <li><a href="#nutshell" className="text-muted hover:text-foreground">In a nutshell</a></li>
              {article.sections.map((s) => <li key={s.id}><a href={`#${s.id}`} className="text-muted hover:text-foreground">{s.heading}</a></li>)}
              <li><a href="#consultant" className="text-muted hover:text-foreground">Consultant questions</a></li>
            </ul>
          </nav>
          {calculators.length ? (
            <div className="rounded-[14px] border border-border bg-surface p-4">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-muted"><Calculator aria-hidden="true" className="h-3.5 w-3.5" /> Tools for this topic</p>
              <ul className="mt-2 space-y-1">
                {calculators.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/calculators/${c.slug}`} className="flex min-h-10 items-center justify-between rounded-[8px] px-2 text-sm font-medium text-foreground hover:bg-surface-subtle">
                      {c.shortName}<span aria-hidden="true" className="text-muted">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </aside>
      </div>
    </AppShell>
  );
}
