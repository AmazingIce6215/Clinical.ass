import type { Source } from "./types";

/**
 * Public, citable sources. Orizon summarises these in its own words and
 * never copies text from them. Each entry links to the publisher so a
 * learner can check the original.
 */
const list: Source[] = [
  { id: "slmoh-dengue-adult", publisher: "Ministry of Health, Sri Lanka", title: "National Guidelines: Guidelines on Management of Dengue Fever & Dengue Haemorrhagic Fever in Adults", url: "https://www.epid.gov.lk" },
  { id: "who-dengue-2012", publisher: "World Health Organization", title: "Handbook for clinical management of dengue", year: 2012, url: "https://www.who.int/publications/i/item/9789241504713" },
  { id: "who-snakebite-sea-2016", publisher: "WHO Regional Office for South-East Asia", title: "Guidelines for the management of snakebites, 2nd edition", year: 2016, url: "https://www.who.int/publications/i/item/9789290225300" },
  { id: "slma-snakebite", publisher: "Sri Lanka Medical Association", title: "Guidelines for the management of snakebite in hospital", url: "https://slma.lk" },
  { id: "eddleston-op-2008", publisher: "The Lancet", title: "Eddleston M, et al. Management of acute organophosphorus pesticide poisoning", year: 2008, url: "https://doi.org/10.1016/S0140-6736(07)61202-1" },
  { id: "who-lepto-2003", publisher: "World Health Organization", title: "Human leptospirosis: guidance for diagnosis, surveillance and control", year: 2003, url: "https://www.who.int/publications/i/item/human-leptospirosis-guidance-for-diagnosis-surveillance-and-control" },
  { id: "nice-ng185", publisher: "NICE", title: "Acute coronary syndromes (NG185)", year: 2020, url: "https://www.nice.org.uk/guidance/ng185" },
  { id: "jbds-dka", publisher: "Joint British Diabetes Societies Inpatient Care Group", title: "The management of diabetic ketoacidosis in adults", url: "https://abcd.care/jbds-ip" },
  { id: "ukka-hyperkalaemia-2020", publisher: "UK Kidney Association", title: "Clinical practice guidelines: treatment of acute hyperkalaemia in adults", year: 2020, url: "https://ukkidney.org/health-professionals/guidelines/guidelines-commentaries" },
  { id: "sepsis3-2016", publisher: "JAMA", title: "Singer M, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3)", year: 2016, url: "https://doi.org/10.1001/jama.2016.0287" },
  { id: "ssc-2021", publisher: "Critical Care Medicine", title: "Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021", year: 2021, url: "https://doi.org/10.1097/CCM.0000000000005337" },
  { id: "gina", publisher: "Global Initiative for Asthma", title: "Global Strategy for Asthma Management and Prevention", url: "https://ginasthma.org/reports/" },
  { id: "who-rabies-2018", publisher: "World Health Organization", title: "Rabies vaccines: WHO position paper", year: 2018, url: "https://www.who.int/publications/i/item/who-wer9316" },
  { id: "who-pocketbook-2013", publisher: "World Health Organization", title: "Pocket book of hospital care for children, 2nd edition", year: 2013, url: "https://www.who.int/publications/i/item/978-92-4-154837-3" },
  { id: "nice-cg98", publisher: "NICE", title: "Jaundice in newborn babies under 28 days (CG98)", url: "https://www.nice.org.uk/guidance/cg98" },
  { id: "nice-cks-febrile-seizure", publisher: "NICE Clinical Knowledge Summaries", title: "Febrile seizure", url: "https://cks.nice.org.uk/topics/febrile-seizure/" },
  { id: "aha-kawasaki-2017", publisher: "Circulation", title: "McCrindle BW, et al. Diagnosis, treatment, and long-term management of Kawasaki disease (AHA scientific statement)", year: 2017, url: "https://doi.org/10.1161/CIR.0000000000000484" },
  { id: "wses-appendicitis-2020", publisher: "World Journal of Emergency Surgery", title: "Di Saverio S, et al. Diagnosis and treatment of acute appendicitis: 2020 update of the WSES Jerusalem guidelines", year: 2020, url: "https://doi.org/10.1186/s13017-020-00306-3" },
  { id: "atlanta-2012", publisher: "Gut", title: "Banks PA, et al. Classification of acute pancreatitis 2012: revision of the Atlanta classification", year: 2013, url: "https://doi.org/10.1136/gutjnl-2012-302779" },
  { id: "atls", publisher: "American College of Surgeons", title: "Advanced Trauma Life Support (ATLS)", url: "https://www.facs.org/quality-programs/trauma/education/advanced-trauma-life-support/" },
  { id: "who-pph-2012", publisher: "World Health Organization", title: "WHO recommendations for the prevention and treatment of postpartum haemorrhage", year: 2012, url: "https://www.who.int/publications/i/item/9789241548502" },
  { id: "who-txa-pph-2017", publisher: "World Health Organization", title: "WHO recommendation on tranexamic acid for the treatment of postpartum haemorrhage", year: 2017, url: "https://www.who.int/publications/i/item/9789241550154" },
  { id: "who-preeclampsia-2011", publisher: "World Health Organization", title: "WHO recommendations for prevention and treatment of pre-eclampsia and eclampsia", year: 2011, url: "https://www.who.int/publications/i/item/9789241548335" },
  { id: "nice-ng133", publisher: "NICE", title: "Hypertension in pregnancy: diagnosis and management (NG133)", url: "https://www.nice.org.uk/guidance/ng133" },
  { id: "nice-ng126", publisher: "NICE", title: "Ectopic pregnancy and miscarriage: diagnosis and initial management (NG126)", url: "https://www.nice.org.uk/guidance/ng126" },
  { id: "who-gdm-2013", publisher: "World Health Organization", title: "Diagnostic criteria and classification of hyperglycaemia first detected in pregnancy", year: 2013, url: "https://www.who.int/publications/i/item/WHO-NMH-MND-13.2" },
  { id: "nice-ng222", publisher: "NICE", title: "Depression in adults: treatment and management (NG222)", url: "https://www.nice.org.uk/guidance/ng222" },
  { id: "who-mhgap-2016", publisher: "World Health Organization", title: "mhGAP Intervention Guide, version 2.0", year: 2016, url: "https://www.who.int/publications/i/item/9789241549790" },
  { id: "nice-ng225", publisher: "NICE", title: "Self-harm: assessment, management and preventing recurrence (NG225)", url: "https://www.nice.org.uk/guidance/ng225" },
  { id: "nice-cg185", publisher: "NICE", title: "Bipolar disorder: assessment and management (CG185)", url: "https://www.nice.org.uk/guidance/cg185" },
  { id: "boyer-serotonin-2005", publisher: "New England Journal of Medicine", title: "Boyer EW, Shannon M. The serotonin syndrome", year: 2005, url: "https://doi.org/10.1056/NEJMra041867" },
  { id: "who-basic-epi", publisher: "World Health Organization", title: "Bonita R, Beaglehole R, Kjellström T. Basic epidemiology, 2nd edition", year: 2006, url: "https://iris.who.int/handle/10665/43541" },
  { id: "who-screening-1968", publisher: "World Health Organization", title: "Wilson JMG, Jungner G. Principles and practice of screening for disease", year: 1968, url: "https://iris.who.int/handle/10665/37650" },
  { id: "sl-penal-code", publisher: "Government of Sri Lanka", title: "Penal Code of Sri Lanka, sections 310–311 (hurt and grievous hurt)", url: "https://www.lawnet.gov.lk" },
  { id: "who-medicolegal-sv-2003", publisher: "World Health Organization", title: "Guidelines for medico-legal care for victims of sexual violence", year: 2003, url: "https://www.who.int/publications/i/item/924154628X" },
];

export const SOURCES: Record<string, Source> = Object.fromEntries(list.map((s) => [s.id, s]));

export function getSource(id: string): Source | undefined {
  return SOURCES[id];
}

export function formatSource(source: Source): string {
  return `${source.publisher}. ${source.title}${source.year ? ` (${source.year})` : ""}.`;
}
