import { paper1Articles } from "./articles/paper1";
import { paper1MoreArticles } from "./articles/paper1-more";
import { paper2Articles } from "./articles/paper2";
import { paper2MoreArticles } from "./articles/paper2-more";
import { paper3Articles } from "./articles/paper3";
import { paper3MoreArticles } from "./articles/paper3-more";
import { coreAArticles } from "./articles/core-a";
import { coreBArticles } from "./articles/core-b";
import { coreCArticles } from "./articles/core-c";
import { coreDArticles } from "./articles/core-d";
import { coreEArticles } from "./articles/core-e";
import { coreFArticles } from "./articles/core-f";
import { coreGArticles } from "./articles/core-g";
import { moreHArticles } from "./articles/more-h";
import { moreIArticles } from "./articles/more-i";
import { moreJArticles } from "./articles/more-j";
import { paper1Questions } from "./questions/paper1";
import { paper1MoreQuestions } from "./questions/paper1-more";
import { paper2Questions } from "./questions/paper2";
import { paper2MoreQuestions } from "./questions/paper2-more";
import { paper3Questions } from "./questions/paper3";
import { paper3MoreQuestions } from "./questions/paper3-more";
import { coreAQuestions } from "./questions/core-a";
import { coreBQuestions } from "./questions/core-b";
import { coreCQuestions } from "./questions/core-c";
import { coreDQuestions } from "./questions/core-d";
import { coreEQuestions } from "./questions/core-e";
import { coreFQuestions } from "./questions/core-f";
import { coreGQuestions } from "./questions/core-g";
import { moreHQuestions } from "./questions/more-h";
import { moreIQuestions } from "./questions/more-i";
import { moreJQuestions } from "./questions/more-j";
import { moreKQuestions } from "./questions/more-k";
import { moreLQ1 } from "./questions/more-l-q1";
import { moreLQ2 } from "./questions/more-l-q2";
import { moreLQ3 } from "./questions/more-l-q3";
import { moreLQ4 } from "./questions/more-l-q4";
import { moreKArticles } from "./articles/more-k";
import { moreLForensicArticles } from "./articles/more-l-forensic";
import { moreLCommunityArticles } from "./articles/more-l-community";
import { moreLPsychArticles } from "./articles/more-l-psych";
import { moreLGynArticles } from "./articles/more-l-gyn";
import { moreLObsArticles } from "./articles/more-l-obs";
import { moreLEntEyeArticles } from "./articles/more-l-enteye";
import { moreLVascUroArticles } from "./articles/more-l-vascuro";
import { moreLOrthoArticles } from "./articles/more-l-ortho";
import { moreLSurgeryArticles } from "./articles/more-l-surgery";
import { moreLPaedsBArticles } from "./articles/more-l-paeds-b";
import { moreLPaedsAArticles } from "./articles/more-l-paeds-a";
import { moreLNeoArticles } from "./articles/more-l-neo";
import { moreLElderlyArticles } from "./articles/more-l-elderly";
import { moreLAcuteArticles } from "./articles/more-l-acute";
import { moreLRheumDermArticles } from "./articles/more-l-rheumderm";
import { moreLNeuroArticles } from "./articles/more-l-neuro";
import { moreLToxArticles } from "./articles/more-l-tox";
import { moreLInfectArticles } from "./articles/more-l-infect";
import { moreLHaemArticles } from "./articles/more-l-haem";
import { moreLEndoArticles } from "./articles/more-l-endo";
import { deepSectionsFor } from "./deep";
import { SUBJECT_PAPER, type Article, type ErpmPaper, type Question, type Subject } from "./types";

export * from "./types";
export { SOURCES, getSource, formatSource } from "./sources";

const BASE_ARTICLES: Article[] = [...paper1Articles, ...paper1MoreArticles, ...paper2Articles, ...paper2MoreArticles, ...paper3Articles, ...paper3MoreArticles, ...coreAArticles, ...coreBArticles, ...coreCArticles, ...coreDArticles, ...coreEArticles, ...coreFArticles, ...coreGArticles, ...moreHArticles, ...moreIArticles, ...moreJArticles, ...moreKArticles, ...moreLForensicArticles, ...moreLCommunityArticles, ...moreLPsychArticles, ...moreLGynArticles, ...moreLObsArticles, ...moreLEntEyeArticles, ...moreLVascUroArticles, ...moreLOrthoArticles, ...moreLSurgeryArticles, ...moreLPaedsBArticles, ...moreLPaedsAArticles, ...moreLNeoArticles, ...moreLElderlyArticles, ...moreLAcuteArticles, ...moreLRheumDermArticles, ...moreLNeuroArticles, ...moreLToxArticles, ...moreLInfectArticles, ...moreLHaemArticles, ...moreLEndoArticles];

/** Full AMBOSS-style sections live in ./deep and replace the short ones where written. */
export const ARTICLES: Article[] = BASE_ARTICLES.map((a) => {
  const deep = deepSectionsFor(a.slug);
  return deep ? { ...a, sections: deep } : a;
});

export const QUESTIONS: Question[] = [...paper1Questions, ...paper1MoreQuestions, ...paper2Questions, ...paper2MoreQuestions, ...paper3Questions, ...paper3MoreQuestions, ...coreAQuestions, ...coreBQuestions, ...coreCQuestions, ...coreDQuestions, ...coreEQuestions, ...coreFQuestions, ...coreGQuestions, ...moreHQuestions, ...moreIQuestions, ...moreJQuestions, ...moreKQuestions, ...moreLQ1, ...moreLQ2, ...moreLQ3, ...moreLQ4];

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
