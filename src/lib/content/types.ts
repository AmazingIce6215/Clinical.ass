/**
 * Orizon content model.
 *
 * Every article, question and station is a typed record that names its
 * public sources. Nothing is generated live: AI may help draft, but what
 * ships is stored, versioned and cited so a learner can check it.
 */

export type Subject =
  | "medicine"
  | "paediatrics"
  | "surgery"
  | "obstetrics-gynaecology"
  | "psychiatry"
  | "community-medicine"
  | "forensic-medicine";

/** ERPM Part I (new format, from 2026): three theory papers. */
export type ErpmPaper = 1 | 2 | 3;

export const SUBJECT_PAPER: Record<Subject, ErpmPaper> = {
  medicine: 1,
  paediatrics: 1,
  surgery: 2,
  "obstetrics-gynaecology": 2,
  psychiatry: 3,
  "community-medicine": 3,
  "forensic-medicine": 3,
};

export const SUBJECT_LABEL: Record<Subject, string> = {
  medicine: "Medicine",
  paediatrics: "Paediatrics",
  surgery: "Surgery",
  "obstetrics-gynaecology": "Obstetrics & Gynaecology",
  psychiatry: "Psychiatry",
  "community-medicine": "Community Medicine",
  "forensic-medicine": "Forensic Medicine",
};

export const PAPER_LABEL: Record<ErpmPaper, string> = {
  1: "Paper 1 · Medicine & Paediatrics",
  2: "Paper 2 · Surgery & O&G",
  3: "Paper 3 · Psychiatry, Community & Forensic",
};

export interface Source {
  id: string;
  /** Publisher or body, e.g. "Ministry of Health, Sri Lanka". */
  publisher: string;
  title: string;
  year?: number;
  url: string;
}

export type ReviewStatus = "author-checked" | "doctor-reviewed";

/** An openly licensed image, stored in /public/figures with its credit. */
export interface ArticleFigure {
  /** Path under /public, e.g. "/figures/dengue-rash.jpg". */
  src: string;
  alt: string;
  caption: string;
  /** Author as the source credits them. */
  credit: string;
  /** Short licence name, e.g. "CC BY-SA 4.0" or "Public domain". */
  licence: string;
  licenceUrl?: string;
  /** The page the image came from (its Wikimedia Commons file page). */
  sourceUrl: string;
  width: number;
  height: number;
}

export interface ArticleSection {
  id: string;
  heading: string;
  /** Paragraphs. A line starting with "- " renders as a bullet. */
  body: string[];
  figures?: ArticleFigure[];
}

export interface Article {
  slug: string;
  title: string;
  subject: Subject;
  /** Search aliases and abbreviations, e.g. ["DHF", "DSS"]. */
  aliases: string[];
  summary: string;
  /** "In a nutshell" bullets shown at the top. */
  nutshell: string[];
  /** Points that demand escalation. Rendered in red: red is only for red flags. */
  redFlags: string[];
  sections: ArticleSection[];
  /** What the consultant will ask on rounds or in the viva. */
  consultantAsks: string[];
  /** Calculator slugs that belong with this topic. */
  calculators: string[];
  sourceIds: string[];
  review: { status: ReviewStatus; checkedAt: string; by: string };
}

export interface TrueFalseStem {
  text: string;
  answer: boolean;
  explanation: string;
}

interface QuestionBase {
  id: string;
  subject: Subject;
  topic: string;
  /** Article that answers it, plus the section id when known. */
  articleSlug?: string;
  sectionId?: string;
  difficulty: 1 | 2 | 3;
  sourceIds: string[];
}

export interface SbaQuestion extends QuestionBase {
  kind: "sba";
  stem: string;
  options: string[];
  answerIndex: number;
  explanation: string;
  /** Why each option is right or wrong, same order as options. */
  optionNotes?: string[];
}

export interface TrueFalseQuestion extends QuestionBase {
  kind: "tf";
  /** The lead-in, e.g. "Regarding dengue haemorrhagic fever:". */
  stem: string;
  items: TrueFalseStem[];
}

export type Question = SbaQuestion | TrueFalseQuestion;
