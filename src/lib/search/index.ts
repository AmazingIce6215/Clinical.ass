import { getAllCalculators } from "@/lib/calculators/registry";
import { ARTICLES, QUESTIONS, SUBJECT_LABEL } from "@/lib/content";

export type SearchKind = "article" | "calculator" | "practice" | "page";

export interface SearchItem {
  id: string;
  kind: SearchKind;
  title: string;
  subtitle: string;
  href: string;
  /** Lower-cased text used for matching. */
  haystack: string;
  /** Lower-cased high-weight terms (title, aliases). */
  keys: string[];
}

export interface SearchHit extends SearchItem {
  score: number;
}

/**
 * Abbreviations students type on rounds. Each expands to extra search terms,
 * so "SOB" finds asthma and pneumonia and "DKA" finds diabetic ketoacidosis.
 */
export const ABBREVIATIONS: Record<string, string[]> = {
  sob: ["shortness of breath", "breathless", "asthma", "pneumonia", "pulmonary embolism"],
  cp: ["chest pain", "coronary"],
  aki: ["acute kidney injury", "creatinine", "egfr"],
  ckd: ["chronic kidney disease", "egfr"],
  dka: ["diabetic ketoacidosis"],
  acs: ["acute coronary syndrome"],
  mi: ["myocardial infarction", "coronary"],
  pe: ["pulmonary embolism", "wells"],
  dvt: ["deep vein thrombosis", "wells"],
  af: ["atrial fibrillation", "cha2ds2"],
  cap: ["community-acquired pneumonia", "curb"],
  gcs: ["glasgow coma"],
  ugib: ["upper gastrointestinal bleeding", "blatchford", "rockall"],
  pph: ["postpartum haemorrhage"],
  pet: ["pre-eclampsia"],
  gdm: ["gestational diabetes"],
  op: ["organophosphate"],
  dhf: ["dengue"],
  dss: ["dengue shock"],
  lepto: ["leptospirosis"],
  tbsa: ["burns", "parkland"],
  rif: ["right iliac fossa", "appendicitis"],
  dsh: ["self-harm"],
  nms: ["neuroleptic malignant"],
  nnt: ["number needed to treat"],
  ppv: ["predictive value"],
  egfr: ["kidney", "ckd-epi"],
  k: ["potassium", "hyperkalaemia"],
  na: ["sodium"],
};

const PAGES: Array<Omit<SearchItem, "haystack" | "keys"> & { terms: string }> = [
  { id: "page-today", kind: "page", title: "Today", subtitle: "Your plan, due cards and streak", href: "/dashboard", terms: "home dashboard plan" },
  { id: "page-practice", kind: "page", title: "Question bank", subtitle: "ERPM-style T/F and SBA practice", href: "/practice", terms: "qbank mcq questions practice exam" },
  { id: "page-mock", kind: "page", title: "Mock papers", subtitle: "Timed ERPM Part I papers", href: "/practice/mock", terms: "mock exam paper erpm part i timed" },
  { id: "page-review", kind: "page", title: "Flashcards", subtitle: "Spaced repetition review", href: "/practice/review", terms: "flashcards anki spaced repetition review cards" },
  { id: "page-rounds", kind: "page", title: "Rounds", subtitle: "De-identified patient cards and presentations", href: "/rounds", terms: "ward round patients soap isbar handover present" },
  { id: "page-osce", kind: "page", title: "OSCE practice", subtitle: "AI patient with voice and examiner feedback", href: "/osce", terms: "osce station history taking simulate" },
  { id: "page-images", kind: "page", title: "Image diagnosis", subtitle: "Review a de-identified clinical image", href: "/image-diagnosis", terms: "image xray ecg derm photo" },
  { id: "page-workup", kind: "page", title: "Case workup", subtitle: "Structured clinical reasoning", href: "/clinical", terms: "clinical reasoning differential workup" },
  { id: "page-calculators", kind: "page", title: "All calculators", subtitle: "102 scores and formulas", href: "/calculators", terms: "calculators scores tools" },
  { id: "page-library", kind: "page", title: "Library", subtitle: "Cited ERPM topic articles", href: "/library", terms: "library articles read topics" },
];

let cachedIndex: SearchItem[] | null = null;

export function buildIndex(): SearchItem[] {
  if (cachedIndex) return cachedIndex;
  const items: SearchItem[] = [];

  for (const a of ARTICLES) {
    items.push({
      id: `article-${a.slug}`,
      kind: "article",
      title: a.title,
      subtitle: `${SUBJECT_LABEL[a.subject]} · ${a.summary}`,
      href: `/library/${a.slug}`,
      keys: [a.title, a.slug.replace(/-/g, " "), ...a.aliases].map((k) => k.toLowerCase()),
      haystack: [a.title, a.summary, ...a.aliases, ...a.nutshell, ...a.sections.map((s) => s.heading)].join(" ").toLowerCase(),
    });
  }

  for (const c of getAllCalculators()) {
    items.push({
      id: `calc-${c.slug}`,
      kind: "calculator",
      title: c.shortName === c.title ? c.title : `${c.shortName} · ${c.title}`,
      subtitle: c.description,
      href: `/calculators/${c.slug}`,
      keys: [c.title, c.shortName, c.slug.replace(/-/g, " ")].map((k) => k.toLowerCase()),
      haystack: [c.title, c.shortName, c.description, c.category, c.clinicalApplication].join(" ").toLowerCase(),
    });
  }

  const topics = new Map<string, { subject: string; slug?: string; count: number }>();
  for (const q of QUESTIONS) {
    const t = topics.get(q.topic) ?? { subject: SUBJECT_LABEL[q.subject], slug: q.articleSlug, count: 0 };
    t.count += 1;
    topics.set(q.topic, t);
  }
  for (const [topic, t] of topics) {
    items.push({
      id: `practice-${topic}`,
      kind: "practice",
      title: `Practise: ${topic}`,
      subtitle: `${t.count} questions · ${t.subject}`,
      href: `/practice/session?topic=${encodeURIComponent(topic)}`,
      keys: [topic.toLowerCase()],
      haystack: `${topic} ${t.subject} questions mcq`.toLowerCase(),
    });
  }

  for (const p of PAGES) {
    const { terms, ...rest } = p;
    items.push({ ...rest, keys: [p.title.toLowerCase()], haystack: `${p.title} ${p.subtitle} ${terms}`.toLowerCase() });
  }

  cachedIndex = items;
  return items;
}

export function expandQuery(query: string): { tokens: string[]; expansions: string[] } {
  const tokens = query
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  const expansions = tokens.flatMap((t) => ABBREVIATIONS[t] ?? []);
  return { tokens, expansions };
}

const KIND_BOOST: Record<SearchKind, number> = { article: 3, calculator: 2, practice: 1, page: 1.5 };

export function search(query: string, limit = 12): SearchHit[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const { tokens, expansions } = expandQuery(q);
  const hits: SearchHit[] = [];

  for (const item of buildIndex()) {
    let score = 0;
    if (item.keys.some((k) => k === q)) score += 50;
    if (item.keys.some((k) => k.startsWith(q))) score += 20;
    if (item.haystack.includes(q)) score += 8;
    for (const t of tokens) {
      if (t.length < 2 && !ABBREVIATIONS[t]) continue;
      if (item.keys.some((k) => k.split(/[\s-]+/).some((w) => w.startsWith(t)))) score += 6;
      else if (item.haystack.includes(t)) score += 2;
    }
    for (const e of expansions) {
      if (item.keys.some((k) => k.includes(e))) score += 10;
      else if (item.haystack.includes(e)) score += 4;
    }
    if (score > 0) hits.push({ ...item, score: score + KIND_BOOST[item.kind] });
  }

  return hits.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title)).slice(0, limit);
}

/** Articles most relevant to free text, for grounding AI answers. */
export function relevantArticles(text: string, limit = 3) {
  const slugs = search(text, 40)
    .filter((h) => h.kind === "article")
    .slice(0, limit)
    .map((h) => h.id.replace(/^article-/, ""));
  return ARTICLES.filter((a) => slugs.includes(a.slug)).sort((a, b) => slugs.indexOf(a.slug) - slugs.indexOf(b.slug));
}
