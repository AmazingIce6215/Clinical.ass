import type { Question } from "../types";

export const coreDQuestions: Question[] = [
  {
    id: "paed-nls-01", kind: "sba", subject: "paediatrics", topic: "Neonatal resuscitation", articleSlug: "neonatal-resuscitation", difficulty: 1, sourceIds: ["resus-nls-2021"],
    stem: "A term baby is floppy and not breathing after drying and stimulation. Heart rate is 80/min. What is the next step?",
    options: ["Chest compressions", "Open the airway and give inflation breaths", "IV adrenaline", "Intubate immediately", "Wait and reassess in 2 minutes"],
    answerIndex: 1,
    explanation: "Effective lung inflation is the priority. Compressions start only if the heart rate stays below 60/min despite effective ventilation.",
  },
  {
    id: "paed-nsepsis-01", kind: "tf", subject: "paediatrics", topic: "Neonatal sepsis", articleSlug: "neonatal-sepsis", difficulty: 2, sourceIds: ["nice-ng195", "who-pocketbook-2013"],
    stem: "Regarding neonatal sepsis:",
    items: [
      { text: "Prolonged rupture of membranes is a risk factor.", answer: true, explanation: "Ascending infection." },
      { text: "Fever is always present.", answer: false, explanation: "Low temperature or instability is common." },
      { text: "Blood cultures should be taken before antibiotics.", answer: true, explanation: "Do not delay treatment for long." },
      { text: "Benzylpenicillin with gentamicin is a common first-line regimen.", answer: true, explanation: "Covers GBS and Gram negatives." },
      { text: "Jaundice in the first 24 hours can be a sign.", answer: true, explanation: "Also think haemolysis." },
    ],
  },
  {
    id: "paed-preterm-01", kind: "sba", subject: "paediatrics", topic: "Preterm and low-birthweight babies", articleSlug: "preterm-and-low-birthweight-babies", difficulty: 1, sourceIds: ["who-preterm-2022"],
    stem: "A stable 1600 g baby born at 33 weeks has a temperature of 36.2 °C. What is the best way to keep the baby warm?",
    options: ["Bathe in warm water", "Kangaroo mother care (skin-to-skin)", "Hot water bottle under the cot", "Increase room fan speed", "Wrap and leave in a separate room"],
    answerIndex: 1,
    explanation: "WHO recommends kangaroo mother care for preterm and low-birthweight babies as soon as possible after birth. It improves warmth, breastfeeding and survival.",
  },
  {
    id: "paed-pneumonia-01", kind: "sba", subject: "paediatrics", topic: "Pneumonia in children", articleSlug: "childhood-pneumonia", difficulty: 1, sourceIds: ["who-pocketbook-2013"],
    stem: "An 8-month-old has cough and a breathing rate of 54/min. No chest indrawing or danger signs, SpO₂ 96%. What is the management?",
    options: ["Admit for IV ceftriaxone", "Oral amoxicillin and review", "Cough syrup only", "Nebulised salbutamol only", "No treatment, it is normal for age"],
    answerIndex: 1,
    explanation: "At 2 to 12 months, 50 breaths per minute or more is fast breathing. Without danger signs, treat with oral amoxicillin and follow up.",
  },
  {
    id: "paed-asthma-01", kind: "sba", subject: "paediatrics", topic: "Acute asthma in children", articleSlug: "acute-asthma-in-children", difficulty: 2, sourceIds: ["bts-sign-asthma-2019"],
    stem: "A 7-year-old with acute asthma is quiet, drowsy, with a silent chest and SpO₂ 88%. How severe is this attack?",
    options: ["Mild", "Moderate", "Severe", "Life-threatening", "Not asthma"],
    answerIndex: 3,
    explanation: "Silent chest, drowsiness and low saturations are life-threatening features. Give oxygen and nebulised bronchodilators and call for senior and intensive care help.",
  },
  {
    id: "paed-dev-01", kind: "sba", subject: "paediatrics", topic: "Growth and development", articleSlug: "growth-and-development", difficulty: 2, sourceIds: ["who-growth-standards"],
    stem: "Which of these is a red flag that needs developmental assessment?",
    options: ["Not walking alone at 12 months", "Not sitting without support at 5 months", "No words at 18 months", "No social smile at 3 weeks", "Not saying sentences at 2 years"],
    answerIndex: 2,
    explanation: "No words at 18 months is a red flag for speech delay; check hearing. The other ages are within the normal range.",
  },
  {
    id: "paed-imm-01", kind: "tf", subject: "paediatrics", topic: "Immunisation in children", articleSlug: "immunisation-in-children", difficulty: 1, sourceIds: ["sl-epid-immunisation", "who-immunization-schedule"],
    stem: "Regarding childhood immunisation:",
    items: [
      { text: "A mild cold is a reason to postpone vaccination.", answer: false, explanation: "Minor illness is not a contraindication." },
      { text: "Anaphylaxis to a previous dose is a contraindication to that vaccine.", answer: true, explanation: "A true contraindication." },
      { text: "BCG is a live vaccine.", answer: true, explanation: "Avoid in severe immunosuppression." },
      { text: "Preterm babies should be vaccinated by chronological age.", answer: true, explanation: "Not corrected age." },
      { text: "Adverse events following immunisation should be reported.", answer: true, explanation: "AEFI surveillance." },
    ],
  },
  {
    id: "paed-sam-01", kind: "sba", subject: "paediatrics", topic: "Severe acute malnutrition", articleSlug: "severe-acute-malnutrition", difficulty: 2, sourceIds: ["who-sam-2023"],
    stem: "Which finding alone defines severe acute malnutrition in a 2-year-old?",
    options: ["Weight-for-age below −2 SD", "MUAC of 110 mm", "Height-for-age below −2 SD", "Hb of 9 g/dL", "Refusal to eat vegetables"],
    answerIndex: 1,
    explanation: "MUAC below 115 mm, weight-for-height below −3 SD, or bilateral pitting oedema defines SAM. Low height-for-age is stunting.",
  },
  {
    id: "paed-chd-01", kind: "sba", subject: "paediatrics", topic: "Congenital heart disease", articleSlug: "congenital-heart-disease", difficulty: 3, sourceIds: ["aha-chd-screening-2009"],
    stem: "A 4-day-old baby becomes grey and breathless with weak femoral pulses. Which drug should be started urgently?",
    options: ["IV digoxin", "IV prostaglandin E infusion", "IV furosemide alone", "IV adenosine", "Oral propranolol"],
    answerIndex: 1,
    explanation: "Collapse with weak femoral pulses in the first days suggests a duct-dependent lesion such as critical coarctation. Prostaglandin keeps the duct open while the baby is transferred.",
  },
];
