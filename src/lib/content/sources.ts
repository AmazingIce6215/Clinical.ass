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
  // Added December 2026 with the bank expansion.
  { id: "esc-hf-2021", publisher: "European Heart Journal", title: "McDonagh TA, et al. 2021 ESC Guidelines for the diagnosis and treatment of acute and chronic heart failure", year: 2021, url: "https://doi.org/10.1093/eurheartj/ehab368" },
  { id: "nice-ng106", publisher: "NICE", title: "Chronic heart failure in adults: diagnosis and management (NG106)", url: "https://www.nice.org.uk/guidance/ng106" },
  { id: "nice-ng128", publisher: "NICE", title: "Stroke and transient ischaemic attack in over 16s: diagnosis and initial management (NG128)", url: "https://www.nice.org.uk/guidance/ng128" },
  { id: "nice-cg141", publisher: "NICE", title: "Acute upper gastrointestinal bleeding in over 16s: management (CG141)", url: "https://www.nice.org.uk/guidance/cg141" },
  { id: "nice-cg191", publisher: "NICE", title: "Pneumonia in adults: diagnosis and management (CG191)", url: "https://www.nice.org.uk/guidance/cg191" },
  { id: "nice-ng138", publisher: "NICE", title: "Pneumonia (community-acquired): antimicrobial prescribing (NG138)", url: "https://www.nice.org.uk/guidance/ng138" },
  { id: "kdigo-aki-2012", publisher: "KDIGO", title: "KDIGO Clinical Practice Guideline for Acute Kidney Injury", year: 2012, url: "https://kdigo.org/guidelines/acute-kidney-injury/" },
  { id: "jbds-hypo", publisher: "Joint British Diabetes Societies Inpatient Care Group", title: "The hospital management of hypoglycaemia in adults with diabetes mellitus", url: "https://abcd.care/jbds-ip" },
  { id: "mhra-paracetamol-2012", publisher: "Medicines and Healthcare products Regulatory Agency", title: "Treating paracetamol overdose with intravenous acetylcysteine: new guidance", year: 2012, url: "https://www.gov.uk/drug-safety-update/treating-paracetamol-overdose-with-intravenous-acetylcysteine-new-guidance" },
  { id: "who-tb", publisher: "World Health Organization", title: "WHO consolidated guidelines on tuberculosis (treatment and diagnosis modules)", url: "https://www.who.int/health-topics/tuberculosis" },
  { id: "nice-ng9", publisher: "NICE", title: "Bronchiolitis in children: diagnosis and management (NG9)", url: "https://www.nice.org.uk/guidance/ng9" },
  { id: "nice-ng240", publisher: "NICE", title: "Meningitis (bacterial) and meningococcal disease: recognition, diagnosis and management (NG240)", year: 2024, url: "https://www.nice.org.uk/guidance/ng240" },
  { id: "kdigo-gn-2021", publisher: "KDIGO", title: "KDIGO 2021 Clinical Practice Guideline for the Management of Glomerular Diseases", year: 2021, url: "https://kdigo.org/guidelines/gd/" },
  { id: "wses-asbo-2018", publisher: "World Journal of Emergency Surgery", title: "ten Broek RPG, et al. Bologna guidelines for diagnosis and management of adhesive small bowel obstruction (ASBO): 2017 update", year: 2018, url: "https://doi.org/10.1186/s13017-018-0185-2" },
  { id: "tokyo-2018", publisher: "Journal of Hepato-Biliary-Pancreatic Sciences", title: "Yokoe M, et al. Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholecystitis", year: 2018, url: "https://doi.org/10.1002/jhbp.515" },
  { id: "nice-ng232", publisher: "NICE", title: "Head injury: assessment and early management (NG232)", year: 2023, url: "https://www.nice.org.uk/guidance/ng232" },
  { id: "esvs-ali-2020", publisher: "European Journal of Vascular and Endovascular Surgery", title: "Björck M, et al. European Society for Vascular Surgery 2020 Clinical Practice Guidelines on the Management of Acute Limb Ischaemia", year: 2020, url: "https://doi.org/10.1016/j.ejvs.2019.09.006" },
  { id: "eau-urolithiasis", publisher: "European Association of Urology", title: "EAU Guidelines on Urolithiasis", url: "https://uroweb.org/guidelines/urolithiasis" },
  { id: "nice-ng12", publisher: "NICE", title: "Suspected cancer: recognition and referral (NG12)", url: "https://www.nice.org.uk/guidance/ng12" },
  { id: "eau-paed-urology", publisher: "European Association of Urology", title: "EAU Guidelines on Paediatric Urology", url: "https://uroweb.org/guidelines/paediatric-urology" },
  { id: "rcog-gtg63", publisher: "Royal College of Obstetricians and Gynaecologists", title: "Antepartum haemorrhage (Green-top Guideline No. 63)", url: "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/antepartum-haemorrhage-green-top-guideline-no-63/" },
  { id: "rcog-gtg27a", publisher: "Royal College of Obstetricians and Gynaecologists", title: "Placenta praevia and placenta accreta: diagnosis and management (Green-top Guideline No. 27a)", year: 2018, url: "https://www.rcog.org.uk/guidance/browse-all-guidance/green-top-guidelines/placenta-praevia-and-placenta-accreta-diagnosis-and-management-green-top-guideline-no-27a/" },
  { id: "who-intrapartum-2018", publisher: "World Health Organization", title: "WHO recommendations: intrapartum care for a positive childbirth experience", year: 2018, url: "https://www.who.int/publications/i/item/9789241550215" },
  { id: "who-anc-2016", publisher: "World Health Organization", title: "WHO recommendations on antenatal care for a positive pregnancy experience", year: 2016, url: "https://www.who.int/publications/i/item/9789241549912" },
  { id: "who-mec-2015", publisher: "World Health Organization", title: "Medical eligibility criteria for contraceptive use, 5th edition", year: 2015, url: "https://www.who.int/publications/i/item/9789241549158" },
  { id: "who-cervical-2021", publisher: "World Health Organization", title: "WHO guideline for screening and treatment of cervical pre-cancer lesions for cervical cancer prevention, 2nd edition", year: 2021, url: "https://www.who.int/publications/i/item/9789240030824" },
  { id: "nice-cg178", publisher: "NICE", title: "Psychosis and schizophrenia in adults: prevention and management (CG178)", url: "https://www.nice.org.uk/guidance/cg178" },
  { id: "nice-cg100", publisher: "NICE", title: "Alcohol-use disorders: diagnosis and management of physical complications (CG100)", url: "https://www.nice.org.uk/guidance/cg100" },
  { id: "nice-cg103", publisher: "NICE", title: "Delirium: prevention, diagnosis and management in hospital and long-term care (CG103)", url: "https://www.nice.org.uk/guidance/cg103" },
  { id: "sl-epid-immunisation", publisher: "Epidemiology Unit, Ministry of Health, Sri Lanka", title: "National Immunization Programme of Sri Lanka: schedule and immunization handbook", url: "https://www.epid.gov.lk" },
  { id: "who-immunization-schedule", publisher: "World Health Organization", title: "WHO recommendations for routine immunization: summary tables", url: "https://www.who.int/teams/immunization-vaccines-and-biologicals/policies/who-recommendations-for-routine-immunization---summary-tables" },
  { id: "who-icd", publisher: "World Health Organization", title: "International Classification of Diseases: instructions for medical certification of cause of death", url: "https://www.who.int/standards/classifications/classification-of-diseases" },
  { id: "sl-ccp-act", publisher: "Government of Sri Lanka", title: "Code of Criminal Procedure Act No. 15 of 1979, Chapter XXXI (inquests of death)", url: "https://www.lawnet.gov.lk" },
  { id: "nice-cg89", publisher: "NICE", title: "Child maltreatment: when to suspect maltreatment in under 18s (CG89)", url: "https://www.nice.org.uk/guidance/cg89" },
  { id: "slmc-ethics", publisher: "Sri Lanka Medical Council", title: "Guidelines on ethical conduct for medical and dental practitioners", url: "https://www.slmc.gov.lk" },
];

export const SOURCES: Record<string, Source> = Object.fromEntries(list.map((s) => [s.id, s]));

export function getSource(id: string): Source | undefined {
  return SOURCES[id];
}

export function formatSource(source: Source): string {
  return `${source.publisher}. ${source.title}${source.year ? ` (${source.year})` : ""}.`;
}
