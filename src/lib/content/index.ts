import { paper1Articles } from "./articles/paper1";
import { paper2Articles } from "./articles/paper2";
import { paper3Articles } from "./articles/paper3";
import { paper1Questions } from "./questions/paper1";
import { paper2Questions } from "./questions/paper2";
import { paper3Questions } from "./questions/paper3";
import { SUBJECT_PAPER, type Article, type ErpmPaper, type Question, type Subject } from "./types";

export * from "./types";
export { SOURCES, getSource, formatSource } from "./sources";

export const ARTICLES: Article[] = [...paper1Articles, ...paper2Articles, ...paper3Articles];
export const QUESTIONS: Question[] = [...paper1Questions, ...paper2Questions, ...paper3Questions];

const articleBySlug = new Map(ARTICLES.map((a) => [a.slug, a]));
const questionById = new Map(QUESTIONS.map((q) => [q.id, q]));

export function getArticle(slug: string): Article | undefined {
  return articleBySlug.get(slug);
}

export function getQuestion(id: string): Question | undefined {
  return questionById.get(id);
}

export function articlesBySubject(subject: Subject): Article[] {
  return ARTICLES.filter((a) => a.subject === subject);
}

export function questionsForArticle(slug: string): Question[] {
  return QUESTIONS.filter((q) => q.articleSlug === slug);
}

export function questionsForPaper(paper: ErpmPaper): Question[] {
  return QUESTIONS.filter((q) => SUBJECT_PAPER[q.subject] === paper);
}

export function questionsForSubject(subject: Subject): Question[] {
  return QUESTIONS.filter((q) => q.subject === subject);
}

/** Number of scorable marks in a question: 1 for SBA, one per statement for T/F. */
export function questionMarks(q: Question): number {
  return q.kind === "sba" ? 1 : q.items.length;
}
