import type { ArticleFigure, ArticleSection } from "../types";
import figureManifest from "./figures.json";
import { moreLForensicDeep } from "../articles/more-l-forensic";
import { moreLCommunityDeep } from "../articles/more-l-community";
import { moreLPsychDeep } from "../articles/more-l-psych";
import { moreLGynDeep } from "../articles/more-l-gyn";
import { moreLObsDeep } from "../articles/more-l-obs";
import { moreLEntEyeDeep } from "../articles/more-l-enteye";
import { moreLVascUroDeep } from "../articles/more-l-vascuro";
import { moreLOrthoDeep } from "../articles/more-l-ortho";
import { moreLSurgeryDeep } from "../articles/more-l-surgery";
import { moreLPaedsBDeep } from "../articles/more-l-paeds-b";
import { moreLPaedsADeep } from "../articles/more-l-paeds-a";
import { moreLNeoDeep } from "../articles/more-l-neo";
import { moreLElderlyDeep } from "../articles/more-l-elderly";
import { moreLAcuteDeep } from "../articles/more-l-acute";
import { moreLRheumDermDeep } from "../articles/more-l-rheumderm";
import { moreLNeuroDeep } from "../articles/more-l-neuro";
import { moreLToxDeep } from "../articles/more-l-tox";
import { moreLInfectDeep } from "../articles/more-l-infect";
import { moreLHaemDeep } from "../articles/more-l-haem";
import { moreLEndoDeep } from "../articles/more-l-endo";
import { moreKGiRenal } from "./more-k-girenal";
import { moreKCardioResp } from "./more-k-cardioresp";
import { moreJDeep } from "./more-j-deep";
import { moreIDeep } from "./more-i-deep";
import { moreHDeep } from "./more-h-deep";
import { communityForensicA } from "./community-forensic-a";
import { psychA } from "./psych-a";
import { obgynA } from "./obgyn-a";
import { traumaA } from "./trauma-a";
import { surgeryA } from "./surgery-a";
import { paedsA } from "./paeds-a";
import { rheumDermA } from "./rheum-derm-a";
import { neuroAcuteA } from "./neuro-acute-a";
import { infectToxA } from "./infect-tox-a";
import { endoHaemA } from "./endo-haem-a";
import { giRenalA } from "./gi-renal-a";
import { respA } from "./resp-a";
import { cardioA } from "./cardio-a";
import { tropicalA } from "./tropical-a";

/**
 * Full-length article bodies, keyed by article slug. Each follows the same
 * order: definition, epidemiology, aetiology, pathophysiology, clinical
 * features, investigations, differentials, management, complications and
 * prognosis. Written in Orizon's own words; every fact traces to the
 * article's listed sources.
 */
export const DEEP_SECTIONS: Record<string, ArticleSection[]> = {
  ...moreLForensicDeep,
  ...moreLCommunityDeep,
  ...moreLPsychDeep,
  ...moreLGynDeep,
  ...moreLObsDeep,
  ...moreLEntEyeDeep,
  ...moreLVascUroDeep,
  ...moreLOrthoDeep,
  ...moreLSurgeryDeep,
  ...moreLPaedsBDeep,
  ...moreLPaedsADeep,
  ...moreLNeoDeep,
  ...moreLElderlyDeep,
  ...moreLAcuteDeep,
  ...moreLRheumDermDeep,
  ...moreLNeuroDeep,
  ...moreLToxDeep,
  ...moreLInfectDeep,
  ...moreLHaemDeep,
  ...moreLEndoDeep,
  ...moreKGiRenal,
  ...moreKCardioResp,
  ...moreJDeep,
  ...moreIDeep,
  ...moreHDeep,
  ...communityForensicA,
  ...psychA,
  ...obgynA,
  ...traumaA,
  ...surgeryA,
  ...paedsA,
  ...rheumDermA,
  ...neuroAcuteA,
  ...infectToxA,
  ...endoHaemA,
  ...giRenalA,
  ...respA,
  ...tropicalA,
  ...cardioA,
};

const FIGURES = figureManifest as Record<string, Record<string, ArticleFigure[]>>;

/** Sections for a slug with their figures attached, or undefined when not yet written in full. */
export function deepSectionsFor(slug: string): ArticleSection[] | undefined {
  const sections = DEEP_SECTIONS[slug];
  if (!sections) return undefined;
  const figs = FIGURES[slug];
  if (!figs) return sections;
  return sections.map((s) => (figs[s.id] ? { ...s, figures: [...(s.figures ?? []), ...figs[s.id]] } : s));
}
