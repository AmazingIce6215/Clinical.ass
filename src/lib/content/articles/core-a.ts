import type { Article } from "../types";

const checked = { status: "author-checked", checkedAt: "2026-12-16", by: "Orizon editorial" } as const;

export const coreAArticles: Article[] = [
  {
    slug: "hypertension",
    title: "Hypertension",
    subject: "medicine",
    aliases: ["high blood pressure", "HTN", "BP", "ABPM", "hypertensive emergency", "malignant hypertension"],
    summary: "Persistently raised blood pressure that damages the heart, brain, kidneys and eyes. Confirm it properly, assess risk and target organ damage, and treat with lifestyle change and stepwise drugs.",
    nutshell: [
      "Confirm a clinic reading of 140/90 mmHg or more with ambulatory (ABPM) or home monitoring before diagnosing, unless it is very high.",
      "Look for target organ damage: urine albumin and blood, creatinine and eGFR, ECG, fundi, and cardiovascular risk (glucose, lipids).",
      "Lifestyle: less salt, weight loss, exercise, less alcohol, stop smoking.",
      "First-line drugs: an ACE inhibitor or ARB (especially in diabetes or under 55), or a calcium channel blocker; add a thiazide-like diuretic next.",
      "Clinic target for most adults under 80 is below 140/90 mmHg.",
    ],
    redFlags: [
      "BP of 180/120 mmHg or more with papilloedema, retinal haemorrhages, chest pain, confusion, or acute kidney injury: hypertensive emergency.",
      "Young patient or resistant hypertension: look for secondary causes (renal artery stenosis, hyperaldosteronism, phaeochromocytoma).",
    ],
    sections: [
      {
        id: "emergency",
        heading: "Hypertensive emergency",
        body: [
          "Lower blood pressure in a controlled way with IV drugs in a monitored setting. A sudden fall can cause stroke or kidney injury; usually reduce mean arterial pressure by no more than about 25% in the first hours, except in aortic dissection.",
        ],
      },
    ],
    consultantAsks: ["How did you confirm the diagnosis?", "Which drug would you start and why?", "What target organ damage did you look for?"],
    calculators: ["framingham-chf", "mean-arterial-pressure"],
    sourceIds: ["nice-ng136"],
    review: checked,
  },
  {
    slug: "atrial-fibrillation",
    title: "Atrial fibrillation",
    subject: "medicine",
    aliases: ["AF", "irregularly irregular", "rate control", "rhythm control", "anticoagulation AF", "CHA2DS2-VASc"],
    summary: "The commonest sustained arrhythmia. Treat the unstable patient with cardioversion, control rate or rhythm in the stable, and prevent stroke with anticoagulation according to risk.",
    nutshell: [
      "Irregularly irregular pulse; ECG shows no P waves and irregular QRS complexes.",
      "Haemodynamically unstable (shock, syncope, ischaemia, heart failure): emergency electrical cardioversion.",
      "Stable: rate control with a beta-blocker or rate-limiting calcium channel blocker (digoxin in sedentary patients or heart failure).",
      "Stroke risk by CHA₂DS₂-VASc (or CHA₂DS₂-VA). Anticoagulation is offered when the score shows raised risk; direct oral anticoagulants are usually preferred to warfarin, except with mechanical valves or moderate to severe mitral stenosis.",
      "Look for causes: hypertension, valve disease, thyrotoxicosis, alcohol, sepsis, pulmonary embolism.",
    ],
    redFlags: [
      "AF with fast ventricular rate and shock: synchronised DC cardioversion.",
      "AF with mitral stenosis (rheumatic): high stroke risk; warfarin, not a DOAC.",
    ],
    sections: [
      {
        id: "cardioversion",
        heading: "Cardioversion in stable AF",
        body: [
          "If AF has lasted 48 hours or more, or the duration is unknown, the patient needs at least 3 weeks of anticoagulation (or a transoesophageal echo to exclude clot) before elective cardioversion, and anticoagulation for at least 4 weeks after.",
        ],
      },
    ],
    consultantAsks: ["Rate or rhythm control, and why?", "What is the CHA₂DS₂-VASc score?", "What caused the AF?"],
    calculators: ["cha2ds2-vasc", "has-bled", "chads2", "atria-bleed"],
    sourceIds: ["nice-ng196", "esc-af-2024"],
    review: checked,
  },
  {
    slug: "infective-endocarditis",
    title: "Infective endocarditis",
    subject: "medicine",
    aliases: ["IE", "SBE", "Duke criteria", "vegetation", "endocarditis"],
    summary: "Infection of the endocardium, usually a valve. Suspect it in fever with a new murmur or embolic signs; take three sets of blood cultures before antibiotics.",
    nutshell: [
      "Fever plus a new or changed murmur is endocarditis until proven otherwise.",
      "Take at least three sets of blood cultures from separate sites before starting antibiotics.",
      "Echocardiography: transthoracic first, transoesophageal if negative but suspicion remains, or with prosthetic valves.",
      "Diagnosis uses the modified Duke criteria (major: typical organism in blood cultures, evidence of endocardial involvement on imaging).",
      "Staphylococcus aureus is the commonest cause in many settings, especially in people who inject drugs (often tricuspid).",
    ],
    redFlags: [
      "Heart failure from valve destruction, uncontrolled infection or large vegetations with emboli: urgent surgical review.",
      "Rheumatic heart disease and prosthetic valves greatly increase risk.",
    ],
    sections: [
      {
        id: "signs",
        heading: "Peripheral signs",
        body: [
          "Splinter haemorrhages, Janeway lesions (painless palm lesions), Osler's nodes (painful finger pulp nodules), Roth spots in the retina, clubbing, splenomegaly and microscopic haematuria.",
        ],
      },
    ],
    consultantAsks: ["What are the Duke criteria?", "How many blood cultures and when?", "When is surgery needed?"],
    calculators: ["duke-endocarditis"],
    sourceIds: ["esc-ie-2023"],
    review: checked,
  },
  {
    slug: "rheumatic-fever-and-rheumatic-heart-disease",
    title: "Rheumatic fever and rheumatic heart disease",
    subject: "medicine",
    aliases: ["ARF", "RHD", "Jones criteria", "mitral stenosis", "secondary prophylaxis", "benzathine penicillin"],
    summary: "An immune reaction after group A streptococcal throat infection that can scar the heart valves. Diagnose with the Jones criteria and prevent recurrence with regular penicillin.",
    nutshell: [
      "Follows group A streptococcal pharyngitis by about 2 to 4 weeks, mostly in children aged 5 to 15.",
      "Major Jones criteria: carditis, polyarthritis, chorea, erythema marginatum, subcutaneous nodules.",
      "Minor criteria: fever, arthralgia, raised ESR or CRP, prolonged PR interval.",
      "Diagnosis: evidence of preceding streptococcal infection plus 2 major, or 1 major and 2 minor criteria.",
      "Secondary prophylaxis with benzathine penicillin every 3 to 4 weeks for years prevents recurrences and valve damage.",
    ],
    redFlags: [
      "Carditis with heart failure: admit; the mitral valve is most often affected.",
      "Pregnancy with rheumatic mitral stenosis: high risk of pulmonary oedema; specialist care.",
    ],
    sections: [
      {
        id: "rhd",
        heading: "Chronic rheumatic heart disease",
        body: [
          "Mitral regurgitation early; mitral stenosis develops over years. Mitral stenosis causes atrial fibrillation and stroke, and needs anticoagulation with warfarin if AF develops.",
        ],
      },
    ],
    consultantAsks: ["What are the Jones criteria?", "How do you prevent recurrence?", "Which valve is most affected?"],
    calculators: [],
    sourceIds: ["aha-jones-2015", "who-rhd"],
    review: checked,
  },
  {
    slug: "copd",
    title: "COPD",
    subject: "medicine",
    aliases: ["chronic obstructive pulmonary disease", "emphysema", "chronic bronchitis", "AECOPD", "GOLD", "exacerbation"],
    summary: "Persistent airflow limitation from smoking or biomass smoke. Confirm with spirometry, give bronchodilators, and manage exacerbations with controlled oxygen, steroids and antibiotics when indicated.",
    nutshell: [
      "Diagnosis needs post-bronchodilator spirometry with FEV₁/FVC below 0.7.",
      "Risk factors: tobacco smoking and, especially in Sri Lankan women, smoke from cooking with wood.",
      "Stopping smoking is the single most effective intervention; also vaccinations and pulmonary rehabilitation.",
      "Inhalers: long-acting bronchodilators (LAMA, LABA); add inhaled steroid if frequent exacerbations and raised eosinophils.",
      "Exacerbation: controlled oxygen targeting saturation 88 to 92%, nebulised bronchodilators, oral prednisolone 5 days, antibiotics if sputum is purulent.",
    ],
    redFlags: [
      "Respiratory acidosis (pH below 7.35 with raised CO₂) despite treatment: non-invasive ventilation.",
      "High-flow oxygen without monitoring can cause CO₂ retention.",
    ],
    sections: [
      {
        id: "oxygen",
        heading: "Oxygen",
        body: [
          "Use a Venturi mask (24 or 28%) and check an arterial or venous blood gas. Long-term oxygen therapy improves survival in stable patients with chronic hypoxaemia.",
        ],
      },
    ],
    consultantAsks: ["How did you confirm COPD?", "What oxygen target and why?", "When is NIV indicated?"],
    calculators: ["bode-index"],
    sourceIds: ["gold-copd"],
    review: checked,
  },
  {
    slug: "pulmonary-embolism",
    title: "Pulmonary embolism",
    subject: "medicine",
    aliases: ["PE", "VTE", "Wells score", "CTPA", "D-dimer", "thrombolysis PE"],
    summary: "A clot in the pulmonary arteries, usually from a leg DVT. Use a clinical probability score, D-dimer and CT pulmonary angiography, and anticoagulate promptly.",
    nutshell: [
      "Symptoms: pleuritic chest pain, breathlessness, haemoptysis, syncope; signs of DVT may be present.",
      "Two-level Wells score: PE likely (more than 4) goes straight to CTPA; PE unlikely gets a D-dimer, and CTPA only if raised.",
      "PERC rule can exclude PE without testing in low-risk patients.",
      "Start anticoagulation (usually a DOAC or LMWH) while waiting for imaging if the delay is long.",
      "Massive PE with shock: systemic thrombolysis unless contraindicated.",
    ],
    redFlags: [
      "Hypotension or shock: high-risk PE; thrombolysis.",
      "Right ventricular strain on echo or raised troponin: intermediate risk; monitor closely.",
    ],
    sections: [
      {
        id: "duration",
        heading: "How long to anticoagulate",
        body: [
          "At least 3 months for a provoked PE with a temporary risk factor. Unprovoked PE often needs longer or indefinite treatment, balancing bleeding risk.",
        ],
      },
    ],
    consultantAsks: ["What is the Wells score?", "When would you thrombolyse?", "Provoked or unprovoked?"],
    calculators: ["wells-pe", "perc", "pesi", "revised-geneva"],
    sourceIds: ["nice-ng158", "esc-pe-2019"],
    review: checked,
  },
  {
    slug: "pleural-effusion",
    title: "Pleural effusion",
    subject: "medicine",
    aliases: ["effusion", "Light's criteria", "transudate", "exudate", "empyema", "thoracocentesis", "pleural tap"],
    summary: "Fluid in the pleural space. Decide whether it is a transudate or exudate with Light's criteria, then find the cause.",
    nutshell: [
      "Signs: stony dull percussion, reduced breath sounds and reduced vocal resonance on the affected side.",
      "Bilateral effusions in heart failure usually need no tap unless atypical.",
      "Ultrasound-guided aspiration: protein, LDH, pH, glucose, cytology, Gram stain and culture, and AFB with ADA where TB is common.",
      "Light's criteria: exudate if pleural/serum protein ratio above 0.5, pleural/serum LDH above 0.6, or pleural LDH above two-thirds of the upper normal serum limit.",
      "Transudates: heart failure, cirrhosis, nephrotic syndrome. Exudates: infection, TB, malignancy, PE.",
    ],
    redFlags: [
      "Pleural fluid pH below 7.2 in infection, or pus: empyema; chest drain.",
      "Large effusion with breathlessness or mediastinal shift: therapeutic aspiration.",
    ],
    sections: [
      {
        id: "tb",
        heading: "TB pleural effusion",
        body: [
          "Common in Sri Lanka: a lymphocytic exudate with raised adenosine deaminase. Culture is often negative; pleural biopsy improves the yield.",
        ],
      },
    ],
    consultantAsks: ["Transudate or exudate?", "What will you send the fluid for?", "When does it need a drain?"],
    calculators: ["lights-criteria"],
    sourceIds: ["bts-pleural-2023"],
    review: checked,
  },
  {
    slug: "chronic-liver-disease-and-cirrhosis",
    title: "Chronic liver disease and cirrhosis",
    subject: "medicine",
    aliases: ["cirrhosis", "CLD", "portal hypertension", "Child-Pugh", "MELD", "stigmata of liver disease"],
    summary: "Progressive fibrosis of the liver from alcohol, fatty liver, viral hepatitis and other causes. Grade severity, prevent and treat complications, and screen for cancer.",
    nutshell: [
      "Common causes: alcohol, non-alcoholic fatty liver disease, hepatitis B and C.",
      "Signs: spider naevi, palmar erythema, gynaecomastia, ascites, splenomegaly, jaundice, asterixis.",
      "Severity: Child-Pugh class and MELD-Na score.",
      "Complications: variceal bleeding, ascites, spontaneous bacterial peritonitis, hepatic encephalopathy, hepatorenal syndrome and hepatocellular carcinoma.",
      "Surveillance: ultrasound every 6 months for hepatocellular carcinoma, and endoscopy to look for varices.",
    ],
    redFlags: [
      "Confusion: hepatic encephalopathy; look for a trigger (infection, bleeding, constipation, drugs, electrolytes).",
      "Fever or abdominal pain with ascites: diagnostic tap for SBP (neutrophils 250/mm³ or more).",
    ],
    sections: [
      {
        id: "ascites",
        heading: "Ascites",
        body: [
          "Salt restriction and spironolactone, adding furosemide if needed. Large-volume paracentesis with albumin for tense ascites. A serum-ascites albumin gradient of 1.1 g/dL or more points to portal hypertension.",
        ],
      },
    ],
    consultantAsks: ["What is the Child-Pugh class?", "What precipitated this decompensation?", "How do you prevent variceal bleeding?"],
    calculators: ["child-pugh", "meld-na", "saag", "maddrey-discriminant-function"],
    sourceIds: ["nice-ng50", "easl-decompensated-2018"],
    review: checked,
  },
  {
    slug: "viral-hepatitis",
    title: "Viral hepatitis",
    subject: "medicine",
    aliases: ["hepatitis A", "hepatitis B", "hepatitis C", "hepatitis E", "HBsAg", "jaundice infective"],
    summary: "Hepatitis A and E spread faecal-orally and cause acute illness; B and C spread by blood and body fluids and can become chronic.",
    nutshell: [
      "Hepatitis A and E: faecal-oral, acute, usually self-limiting. Hepatitis E can be severe in pregnancy.",
      "Hepatitis B: blood, sexual and mother-to-child spread. HBsAg positive for more than 6 months means chronic infection.",
      "Hepatitis C: mostly blood-borne; often chronic and silent. Direct-acting antivirals cure most people.",
      "Hepatitis B is preventable by vaccination; babies of HBsAg-positive mothers need vaccine and immunoglobulin at birth.",
      "Chronic B and C lead to cirrhosis and hepatocellular carcinoma.",
    ],
    redFlags: [
      "Rising INR, confusion or falling liver size in acute hepatitis: acute liver failure.",
      "Hepatitis in pregnancy: think hepatitis E and pregnancy-specific liver disease.",
    ],
    sections: [
      {
        id: "serology",
        heading: "Hepatitis B serology",
        body: [
          "- HBsAg: current infection.",
          "- Anti-HBc IgM: acute infection.",
          "- Anti-HBs alone: immunity from vaccination.",
          "- Anti-HBc IgG and anti-HBs: past infection with immunity.",
          "- HBeAg: high infectivity.",
        ],
      },
    ],
    consultantAsks: ["Interpret this hepatitis B serology.", "How do A and E spread?", "Who needs hepatitis B immunoglobulin?"],
    calculators: ["apri", "fib-4"],
    sourceIds: ["who-hepb-2024", "who-hepc-2022"],
    review: checked,
  },
  {
    slug: "acute-liver-failure",
    title: "Acute liver failure",
    subject: "medicine",
    aliases: ["fulminant hepatic failure", "ALF", "King's College criteria", "hepatic encephalopathy acute"],
    summary: "Rapid loss of liver function with coagulopathy and encephalopathy in a person without previous liver disease. Paracetamol, viral hepatitis and dengue are important causes.",
    nutshell: [
      "Definition: INR of 1.5 or more with encephalopathy within 26 weeks in someone without pre-existing liver disease.",
      "Causes: paracetamol, viral hepatitis (A, B, E), dengue, drugs (anti-TB), Wilson's disease, autoimmune hepatitis, and pregnancy-related liver disease.",
      "Monitor glucose closely: hypoglycaemia is common.",
      "Give acetylcysteine in paracetamol-related, and often in non-paracetamol, acute liver failure.",
      "Refer early to a liver unit; the King's College criteria help select transplant candidates.",
    ],
    redFlags: [
      "Worsening encephalopathy: risk of cerebral oedema; protect the airway.",
      "Do not correct INR with plasma routinely: it is the key prognostic marker, unless bleeding or for procedures.",
    ],
    sections: [
      {
        id: "dengue",
        heading: "Dengue and the liver",
        body: [
          "Raised transaminases are common in dengue; severe hepatitis and acute liver failure occur, especially with shock. Avoid hepatotoxic drugs and use paracetamol at standard doses only.",
        ],
      },
    ],
    consultantAsks: ["How do you define acute liver failure?", "What will you monitor?", "When would you refer for transplant?"],
    calculators: ["meld-na"],
    sourceIds: ["easl-alf-2017"],
    review: checked,
  },
  {
    slug: "peptic-ulcer-disease",
    title: "Peptic ulcer disease",
    subject: "medicine",
    aliases: ["PUD", "gastric ulcer", "duodenal ulcer", "H. pylori", "Helicobacter pylori", "dyspepsia", "eradication therapy"],
    summary: "Ulcers of the stomach or duodenum caused mainly by Helicobacter pylori and NSAIDs. Test for and eradicate H. pylori, stop NSAIDs, and look for alarm features.",
    nutshell: [
      "Causes: H. pylori infection and NSAIDs or aspirin; also smoking.",
      "Duodenal ulcer pain is often relieved by food; gastric ulcer pain may be worse with food.",
      "Test for H. pylori with a urea breath test or stool antigen (stop PPIs 2 weeks before) or biopsy at endoscopy.",
      "Eradication: a PPI with two antibiotics (such as amoxicillin with clarithromycin or metronidazole) for 7 to 14 days; check local resistance.",
      "Alarm features (weight loss, dysphagia, anaemia, persistent vomiting, age over 55 with new symptoms) need endoscopy.",
    ],
    redFlags: [
      "Sudden severe pain with a rigid abdomen: perforation; erect chest X-ray and surgery.",
      "Haematemesis or melaena: manage as upper GI bleeding.",
    ],
    sections: [
      {
        id: "follow-up",
        heading: "Follow-up",
        body: [
          "Gastric ulcers need repeat endoscopy to confirm healing and exclude cancer. Confirm H. pylori eradication with a breath or stool test at least 4 weeks after treatment.",
        ],
      },
    ],
    consultantAsks: ["How would you test for H. pylori?", "What is triple therapy?", "Which ulcers need repeat endoscopy?"],
    calculators: ["blatchford", "rockall"],
    sourceIds: ["nice-cg184", "maastricht-vi-2022"],
    review: checked,
  },
  {
    slug: "chronic-kidney-disease",
    title: "Chronic kidney disease",
    subject: "medicine",
    aliases: ["CKD", "CKDu", "eGFR", "ACR", "renal failure chronic", "dialysis"],
    summary: "Kidney damage or reduced function for more than 3 months. Stage it by eGFR and albuminuria, slow progression, manage complications and prepare for renal replacement in time.",
    nutshell: [
      "CKD: eGFR below 60 mL/min/1.73 m², or markers of damage (such as albuminuria), for more than 3 months.",
      "Stage by eGFR (G1 to G5) and urine albumin-to-creatinine ratio (A1 to A3).",
      "Common causes: diabetes, hypertension, glomerulonephritis, and in Sri Lanka's dry zone, CKD of unknown aetiology (CKDu) among farmers.",
      "Slow progression: control BP, ACE inhibitor or ARB if albuminuria, SGLT2 inhibitor in many patients, and avoid nephrotoxins.",
      "Complications: anaemia, mineral and bone disorder, acidosis, hyperkalaemia and fluid overload.",
    ],
    redFlags: [
      "Rapid fall in eGFR or new haematuria with proteinuria: look for another acute cause.",
      "eGFR below about 20 or symptoms: plan for dialysis access or transplant early.",
    ],
    sections: [
      {
        id: "drugs",
        heading: "Drug safety",
        body: [
          "Adjust doses for eGFR, avoid NSAIDs, and be careful with metformin, aminoglycosides and contrast. Pause ACE inhibitors, ARBs, diuretics and metformin during acute illness with dehydration (sick day rules).",
        ],
      },
    ],
    consultantAsks: ["What stage is this?", "What slows progression?", "What complications have you screened for?"],
    calculators: ["ckd-epi-2021", "cockcroft-gault", "mdrd-egfr"],
    sourceIds: ["kdigo-ckd-2024"],
    review: checked,
  },
  {
    slug: "hyponatraemia",
    title: "Hyponatraemia",
    subject: "medicine",
    aliases: ["low sodium", "SIADH", "osmotic demyelination", "hypertonic saline"],
    summary: "Serum sodium below 135 mmol/L. Treat severe symptoms urgently with hypertonic saline, then correct slowly and find the cause using volume status, serum and urine osmolality.",
    nutshell: [
      "Severe symptoms (seizures, coma, vomiting, confusion): 150 mL of 3% saline over 20 minutes, repeated as needed to raise sodium by about 5 mmol/L.",
      "Correct chronic hyponatraemia by no more than about 10 mmol/L in the first 24 hours to avoid osmotic demyelination.",
      "Check serum osmolality (exclude pseudohyponatraemia and hyperglycaemia), urine osmolality and urine sodium.",
      "Assess volume: hypovolaemic (losses, diuretics), euvolaemic (SIADH, hypothyroidism, adrenal insufficiency) or hypervolaemic (heart failure, cirrhosis, nephrotic).",
      "SIADH: fluid restriction and treat the cause; exclude adrenal insufficiency and hypothyroidism first.",
    ],
    redFlags: [
      "Seizures or reduced consciousness with low sodium: hypertonic saline in a monitored bed.",
      "Sodium rising too fast after treatment: stop the hypertonic fluid and get senior help.",
    ],
    sections: [
      {
        id: "dengue",
        heading: "In Sri Lankan wards",
        body: [
          "Hyponatraemia is common with thiazides, in dengue, after excessive hypotonic fluids, and with leptospirosis. Check sodium when patients become confused.",
        ],
      },
    ],
    consultantAsks: ["What is the volume status?", "How fast will you correct it?", "How do you diagnose SIADH?"],
    calculators: ["sodium-deficit-hyponatremia", "corrected-sodium-hyperglycemia", "osmolal-gap"],
    sourceIds: ["esicm-hyponatraemia-2014"],
    review: checked,
  },
];
