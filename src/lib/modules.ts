/**
 * Orizon navigation: five tabs (Today, Library, Practice, Rounds, Simulate),
 * each holding the modules that live under it.
 */
export type TabId = "today" | "library" | "practice" | "rounds" | "simulate";

export type ModuleIconName =
  | "activity"
  | "bed"
  | "book"
  | "calculator"
  | "cards"
  | "chart"
  | "clipboard"
  | "graduation"
  | "image"
  | "library"
  | "presentation"
  | "stethoscope"
  | "sun"
  | "timer"
  | "theater";

export interface TabDefinition {
  id: TabId;
  label: string;
  href: string;
  icon: ModuleIconName;
  description: string;
}

export interface ModuleDefinition {
  id: string;
  href: string;
  label: string;
  shortLabel: string;
  description: string;
  tab: TabId;
  icon: ModuleIconName;
}

export const tabs: TabDefinition[] = [
  { id: "today", label: "Today", href: "/dashboard", icon: "sun", description: "What to do next, due cards and your streak." },
  { id: "library", label: "Library", href: "/library", icon: "book", description: "Cited articles for ERPM topics, and calculators." },
  { id: "practice", label: "Practice", href: "/practice", icon: "graduation", description: "Question bank, mock papers and flashcards." },
  { id: "rounds", label: "Rounds", href: "/rounds", icon: "bed", description: "De-identified patient cards and presentations." },
  { id: "simulate", label: "Simulate", href: "/simulate", icon: "theater", description: "OSCE stations, case workups and image review." },
];

export const modules: ModuleDefinition[] = [
  { id: "today", href: "/dashboard", label: "Today", shortLabel: "Today", description: "Your plan for today.", tab: "today", icon: "sun" },
  { id: "stats", href: "/stats", label: "Progress", shortLabel: "Progress", description: "Practice history, strengths and areas to revisit.", tab: "today", icon: "chart" },

  { id: "library", href: "/library", label: "Articles", shortLabel: "Library", description: "Cited articles for the most examined ERPM topics.", tab: "library", icon: "book" },
  { id: "calculators", href: "/calculators", label: "Calculators", shortLabel: "Calculators", description: "Over 100 scores and formulas with their evidence.", tab: "library", icon: "calculator" },
  { id: "saved", href: "/library/saved", label: "Saved cases", shortLabel: "Saved", description: "Cases and sessions saved on this device.", tab: "library", icon: "library" },

  { id: "practice", href: "/practice", label: "Question bank", shortLabel: "Qbank", description: "Cited True/False and single best answer questions.", tab: "practice", icon: "graduation" },
  { id: "mock", href: "/practice/mock", label: "Mock papers", shortLabel: "Mocks", description: "Timed ERPM Part I papers.", tab: "practice", icon: "timer" },
  { id: "review", href: "/practice/review", label: "Flashcards", shortLabel: "Cards", description: "Spaced repetition from your mistakes.", tab: "practice", icon: "cards" },

  { id: "rounds", href: "/rounds", label: "Patient cards", shortLabel: "Rounds", description: "De-identified cards, presentations and pre-round checks.", tab: "rounds", icon: "bed" },
  { id: "clinical", href: "/clinical", label: "Case workup", shortLabel: "Workup", description: "Structured reasoning from findings to differential.", tab: "rounds", icon: "stethoscope" },
  { id: "classic", href: "/classic", label: "Case report", shortLabel: "Report", description: "Turn findings into a structured case report.", tab: "rounds", icon: "clipboard" },

  { id: "simulate", href: "/simulate", label: "Simulation hub", shortLabel: "Simulate", description: "Choose a station or case.", tab: "simulate", icon: "theater" },
  { id: "osce", href: "/osce", label: "OSCE stations", shortLabel: "OSCE", description: "Timed AI patient with voice and examiner feedback.", tab: "simulate", icon: "activity" },
  { id: "image-diagnosis", href: "/image-diagnosis", label: "Image diagnosis", shortLabel: "Images", description: "Review a de-identified clinical image.", tab: "simulate", icon: "image" },
  { id: "teaching", href: "/teaching", label: "AI practice (not checked)", shortLabel: "AI practice", description: "AI-written cases with no source check. Not part of the cited question bank.", tab: "simulate", icon: "presentation" },
];

export function getModuleByPath(pathname: string): ModuleDefinition | undefined {
  return modules
    .filter((module) => pathname === module.href || pathname.startsWith(`${module.href}/`))
    .sort((a, b) => b.href.length - a.href.length)[0];
}

export function getTabByPath(pathname: string): TabDefinition | undefined {
  const mod = getModuleByPath(pathname);
  return mod ? tabs.find((t) => t.id === mod.tab) : undefined;
}

export function modulesForTab(tab: TabId): ModuleDefinition[] {
  return modules.filter((m) => m.tab === tab);
}
