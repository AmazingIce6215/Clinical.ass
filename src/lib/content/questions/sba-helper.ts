import type { Article, Question } from "../types";
import { moreLForensicArticles } from "../articles/more-l-forensic";
import { moreLCommunityArticles } from "../articles/more-l-community";
import { moreLPsychArticles } from "../articles/more-l-psych";
import { moreLGynArticles } from "../articles/more-l-gyn";
import { moreLObsArticles } from "../articles/more-l-obs";
import { moreLEntEyeArticles } from "../articles/more-l-enteye";
import { moreLVascUroArticles } from "../articles/more-l-vascuro";
import { moreLOrthoArticles } from "../articles/more-l-ortho";
import { moreLSurgeryArticles } from "../articles/more-l-surgery";
import { moreLPaedsBArticles } from "../articles/more-l-paeds-b";
import { moreLPaedsAArticles } from "../articles/more-l-paeds-a";
import { moreLNeoArticles } from "../articles/more-l-neo";
import { moreLElderlyArticles } from "../articles/more-l-elderly";
import { moreLAcuteArticles } from "../articles/more-l-acute";
import { moreLRheumDermArticles } from "../articles/more-l-rheumderm";
import { moreLNeuroArticles } from "../articles/more-l-neuro";
import { moreLToxArticles } from "../articles/more-l-tox";
import { moreLInfectArticles } from "../articles/more-l-infect";
import { moreLHaemArticles } from "../articles/more-l-haem";
import { moreLEndoArticles } from "../articles/more-l-endo";

const ALL: Article[] = [
  ...moreLForensicArticles, ...moreLCommunityArticles, ...moreLPsychArticles, ...moreLGynArticles, ...moreLObsArticles,
  ...moreLEntEyeArticles, ...moreLVascUroArticles, ...moreLOrthoArticles, ...moreLSurgeryArticles, ...moreLPaedsBArticles,
  ...moreLPaedsAArticles, ...moreLNeoArticles, ...moreLElderlyArticles, ...moreLAcuteArticles, ...moreLRheumDermArticles,
  ...moreLNeuroArticles, ...moreLToxArticles, ...moreLInfectArticles, ...moreLHaemArticles, ...moreLEndoArticles,
];
const BY_SLUG = new Map(ALL.map((a) => [a.slug, a]));

/**
 * One best-answer question tied to an article. Subject, topic and sources
 * come from the article so they can never drift apart.
 */
export function sba(
  id: string,
  slug: string,
  difficulty: 1 | 2 | 3,
  stem: string,
  options: string[],
  answerIndex: number,
  explanation: string,
): Question {
  const art = BY_SLUG.get(slug);
  if (!art) throw new Error(`sba(): unknown article slug ${slug}`);
  return {
    id, kind: "sba", subject: art.subject, topic: art.title, articleSlug: slug, difficulty,
    sourceIds: art.sourceIds.slice(0, 2), stem, options, answerIndex, explanation,
  };
}
