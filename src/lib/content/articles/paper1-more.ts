import type { Article } from "../types";

const checked = { status: "author-checked", checkedAt: "2026-12-15", by: "Orizon editorial" } as const;

export const paper1MoreArticles: Article[] = [
  {
    slug: "heart-failure",
    title: "Heart failure",
    subject: "medicine",
    aliases: ["HF", "HFrEF", "HFpEF", "CCF", "congestive cardiac failure", "LVF", "pulmonary oedema", "BNP"],
    summary: "A syndrome of breathlessness, fatigue and fluid retention from a structural or functional heart problem. Classify by ejection fraction, relieve congestion with diuretics, and in reduced ejection fraction start the drugs that improve survival.",
    nutshell: [
      "Classify by left ventricular ejection fraction: reduced (40% or less), mildly reduced (41 to 49%) and preserved (50% or more).",
      "Suspect it from symptoms and signs, then measure NT-proBNP and get an echocardiogram.",
      "Loop diuretics relieve congestion but do not improve survival.",
      "In reduced ejection fraction four drug classes reduce death: ACE inhibitor or ARNI, beta-blocker, mineralocorticoid receptor antagonist and SGLT2 inhibitor.",
      "Start beta-blockers at a low dose once the patient is stable and increase slowly.",
    ],
    redFlags: [
      "Acute pulmonary oedema with hypoxia or low blood pressure: sit up, oxygen, IV furosemide, and call for senior help early.",
      "Cardiogenic shock (cold peripheries, low urine output, confusion): needs intensive care.",
    ],
    sections: [
      {
        id: "acute",
        heading: "Acute decompensation",
        body: [
          "Look for the trigger: acute coronary syndrome, arrhythmia (especially atrial fibrillation), infection, uncontrolled hypertension, missed medicines, or excess salt and fluid.",
          "- Sit the patient up and give oxygen if saturation is below target.",
          "- IV loop diuretic; monitor urine output, weight, electrolytes and renal function.",
          "- Nitrates help if blood pressure allows. Routine opioids are no longer advised.",
        ],
      },
      {
        id: "chronic",
        heading: "Long-term care",
        body: [
          "Titrate the survival drugs to the doses used in trials, check potassium and creatinine after each change, give influenza and pneumococcal vaccines, and refer for cardiac rehabilitation.",
          "Device therapy (ICD, cardiac resynchronisation) is considered when the ejection fraction stays low despite optimal treatment.",
        ],
      },
    ],
    consultantAsks: [
      "Which drugs improve survival in reduced ejection fraction?",
      "What triggered this admission?",
      "How will you monitor diuresis?",
    ],
    calculators: ["framingham-chf"],
    sourceIds: ["esc-hf-2021", "nice-ng106"],
    review: checked,
  },
  {
    slug: "acute-stroke",
    title: "Acute stroke and TIA",
    subject: "medicine",
    aliases: ["stroke", "CVA", "TIA", "thrombolysis", "thrombectomy", "FAST", "ischaemic stroke", "haemorrhagic stroke"],
    summary: "Sudden focal neurological deficit of vascular origin. Time is brain: image urgently, thrombolyse eligible ischaemic strokes within the window, and start secondary prevention.",
    nutshell: [
      "Recognise it fast: face, arm, speech, time. Always check capillary glucose, because hypoglycaemia mimics stroke.",
      "Non-contrast CT of the head straight away to exclude haemorrhage.",
      "Alteplase or tenecteplase for ischaemic stroke within 4.5 hours of onset when there is no contraindication.",
      "Mechanical thrombectomy for large vessel occlusion in the anterior circulation, ideally within 6 hours, up to 24 hours in selected patients.",
      "If no thrombolysis, give aspirin 300 mg once haemorrhage is excluded, then continue antiplatelets and a statin.",
    ],
    redFlags: [
      "Falling conscious level, vomiting or severe headache: think haemorrhage or raised pressure; repeat imaging.",
      "Swallow not yet screened: nothing by mouth, including tablets.",
    ],
    sections: [
      {
        id: "tia",
        heading: "Transient ischaemic attack",
        body: [
          "Symptoms resolve completely. Start aspirin 300 mg at once unless contraindicated and refer to a specialist for assessment within 24 hours. Advise not to drive until seen.",
        ],
      },
      {
        id: "blood-pressure",
        heading: "Blood pressure",
        body: [
          "Before thrombolysis, blood pressure should be below 185/110 mmHg. Otherwise, lowering blood pressure in acute ischaemic stroke is only done when it is very high or another condition demands it.",
        ],
      },
    ],
    consultantAsks: [
      "When did the patient last look normal?",
      "What are the contraindications to thrombolysis?",
      "Which vessel territory is involved?",
    ],
    calculators: ["abcd2", "cha2ds2-vasc", "ich-score"],
    sourceIds: ["nice-ng128"],
    review: checked,
  },
  {
    slug: "upper-gi-bleed",
    title: "Upper gastrointestinal bleeding",
    subject: "medicine",
    aliases: ["UGIB", "haematemesis", "melaena", "variceal bleed", "peptic ulcer bleed", "Glasgow-Blatchford", "Rockall"],
    summary: "Bleeding proximal to the ligament of Treitz, most often from peptic ulcers or varices. Resuscitate, risk-stratify, and arrange endoscopy within 24 hours.",
    nutshell: [
      "Resuscitate first: two large-bore cannulae, bloods including group and crossmatch, and blood transfusion when needed.",
      "The Glasgow-Blatchford score at presentation; a score of 0 may allow early discharge.",
      "Endoscopy within 24 hours of admission, sooner if unstable.",
      "Suspected variceal bleeding: terlipressin and prophylactic antibiotics before endoscopy.",
      "Proton pump inhibitors are given after endoscopy for non-variceal bleeding with stigmata of recent haemorrhage, not routinely before.",
    ],
    redFlags: [
      "Shock (tachycardia, hypotension) or ongoing haematemesis: urgent endoscopy after resuscitation.",
      "Known liver disease: assume varices until proven otherwise.",
    ],
    sections: [
      {
        id: "causes",
        heading: "Causes",
        body: [
          "Peptic ulcer disease (NSAIDs, Helicobacter pylori), oesophagogastric varices, oesophagitis, Mallory-Weiss tear and malignancy.",
        ],
      },
      {
        id: "transfusion",
        heading: "Transfusion",
        body: [
          "A restrictive strategy (transfuse when haemoglobin is below about 7 g/dL, higher in coronary disease) improves outcomes compared with liberal transfusion, particularly in variceal bleeding.",
        ],
      },
    ],
    consultantAsks: [
      "What is the Glasgow-Blatchford score?",
      "How would you manage a variceal bleed?",
      "When is a PPI indicated?",
    ],
    calculators: ["blatchford", "rockall", "forrest-classification", "child-pugh"],
    sourceIds: ["nice-cg141"],
    review: checked,
  },
  {
    slug: "community-acquired-pneumonia",
    title: "Community-acquired pneumonia",
    subject: "medicine",
    aliases: ["CAP", "pneumonia", "CURB-65", "chest infection", "LRTI"],
    summary: "Acute lower respiratory tract infection with new consolidation, acquired outside hospital. Severity by CURB-65 guides place of care and antibiotics.",
    nutshell: [
      "Diagnosis: symptoms of lower respiratory infection with new shadowing on chest X-ray.",
      "CURB-65 scores 1 point each for confusion, urea above 7 mmol/L, respiratory rate 30 or more, systolic below 90 or diastolic 60 or less, and age 65 or more.",
      "Score 0 to 1: usually home treatment. 2: consider admission. 3 or more: high severity, consider intensive care.",
      "Start antibiotics within 4 hours of presentation, within 1 hour if septic.",
      "Streptococcus pneumoniae is the commonest cause.",
    ],
    redFlags: [
      "Hypoxia, respiratory rate 30 or more, or hypotension: high-severity pneumonia.",
      "Not improving after 72 hours: think empyema, resistant organism, aspiration, tuberculosis or obstruction.",
    ],
    sections: [
      {
        id: "follow-up",
        heading: "Follow-up",
        body: [
          "Repeat the chest X-ray about 6 weeks later only if symptoms persist or the patient is at high risk of lung cancer, such as a smoker over 50.",
        ],
      },
    ],
    consultantAsks: ["What is the CURB-65 score here?", "Which organisms would you cover?", "When would you repeat the X-ray?"],
    calculators: ["curb-65", "psi-port"],
    sourceIds: ["nice-cg191", "nice-ng138"],
    review: checked,
  },
  {
    slug: "acute-kidney-injury",
    title: "Acute kidney injury",
    subject: "medicine",
    aliases: ["AKI", "acute renal failure", "ARF", "KDIGO", "oliguria", "rising creatinine"],
    summary: "An abrupt fall in kidney function detected by rising creatinine or falling urine output. Find and treat the cause, stop nephrotoxins and watch for life-threatening complications.",
    nutshell: [
      "KDIGO definition: creatinine rise of 0.3 mg/dL (26.5 µmol/L) or more within 48 hours, or 1.5 times baseline within 7 days, or urine output below 0.5 mL/kg/h for 6 hours.",
      "Think pre-renal (hypovolaemia, sepsis), intrinsic (acute tubular necrosis, glomerulonephritis, drugs) and post-renal (obstruction).",
      "Dipstick the urine in every patient: blood and protein suggest glomerular disease.",
      "Ultrasound within 24 hours if obstruction is possible.",
      "Hold nephrotoxic and risky drugs: NSAIDs, ACE inhibitors, ARBs, diuretics, metformin, aminoglycosides.",
    ],
    redFlags: [
      "Indications for urgent dialysis: refractory hyperkalaemia, severe acidosis, fluid overload with pulmonary oedema, uraemic pericarditis or encephalopathy.",
      "Haematuria and proteinuria with AKI: possible rapidly progressive glomerulonephritis; urgent nephrology.",
    ],
    sections: [
      {
        id: "staging",
        heading: "KDIGO staging",
        body: [
          "- Stage 1: creatinine 1.5 to 1.9 times baseline, or urine below 0.5 mL/kg/h for 6 to 12 hours.",
          "- Stage 2: 2.0 to 2.9 times baseline, or below 0.5 mL/kg/h for 12 hours or more.",
          "- Stage 3: 3 times baseline, creatinine of 4.0 mg/dL (354 µmol/L) or more, renal replacement therapy, or below 0.3 mL/kg/h for 24 hours or anuria for 12 hours.",
        ],
      },
    ],
    consultantAsks: ["What stage is this AKI?", "Which drugs will you stop?", "What are the indications for dialysis?"],
    calculators: ["fractional-excretion-sodium", "fractional-excretion-urea", "ckd-epi-2021"],
    sourceIds: ["kdigo-aki-2012"],
    review: checked,
  },
  {
    slug: "hypoglycaemia",
    title: "Hypoglycaemia in adults",
    subject: "medicine",
    aliases: ["hypo", "low sugar", "low blood glucose", "insulin overdose", "sulfonylurea"],
    summary: "Blood glucose below 4.0 mmol/L in a person with diabetes. Treat at once with fast-acting carbohydrate or IV glucose, recheck, then give a longer-acting carbohydrate and find the cause.",
    nutshell: [
      "Hypoglycaemia is a capillary glucose below 4.0 mmol/L (72 mg/dL).",
      "Conscious and able to swallow: 15 to 20 g of fast-acting carbohydrate, recheck after 10 to 15 minutes, repeat up to 3 times.",
      "Unconscious or unable to swallow: IV glucose (for example about 150 mL of 10% glucose over 10 to 15 minutes) or IM glucagon 1 mg.",
      "Once glucose is above 4.0 mmol/L, give a longer-acting carbohydrate such as bread or the next meal.",
      "Do not omit insulin in type 1 diabetes after a hypo; review the dose.",
    ],
    redFlags: [
      "Sulfonylurea-related hypoglycaemia can recur for many hours: admit and monitor.",
      "Glucagon is less effective after prolonged fasting, in alcohol excess or liver disease.",
    ],
    sections: [
      {
        id: "causes",
        heading: "Why did it happen?",
        body: [
          "Missed meals, too much insulin or sulfonylurea, exercise, alcohol, renal impairment, weight loss, and less commonly adrenal insufficiency.",
        ],
      },
    ],
    consultantAsks: ["How would you treat a hypo in an unconscious patient?", "Why admit after a sulfonylurea hypo?", "What caused this episode?"],
    calculators: [],
    sourceIds: ["jbds-hypo"],
    review: checked,
  },
  {
    slug: "paracetamol-poisoning",
    title: "Paracetamol poisoning",
    subject: "medicine",
    aliases: ["paracetamol overdose", "acetaminophen", "NAC", "acetylcysteine", "Parvolex", "treatment nomogram"],
    summary: "A common overdose that can cause delayed liver failure. Measure the 4-hour level, plot it on the treatment line, and give acetylcysteine early.",
    nutshell: [
      "Check a paracetamol level 4 hours or more after a single acute ingestion and plot it on the nomogram.",
      "In the UK approach, treat if the level is on or above the line joining 100 mg/L at 4 hours.",
      "Treat without waiting for a level when the ingestion was staggered, the time is unknown, or presentation is more than 8 hours after ingestion.",
      "Acetylcysteine is close to 100% protective when started within 8 hours.",
      "Reactions to acetylcysteine are mostly non-allergic (anaphylactoid); stop briefly, treat, then restart at a slower rate.",
    ],
    redFlags: [
      "Encephalopathy, rising INR, acidosis or rising creatinine after overdose: liver unit referral.",
      "Every overdose needs a psychosocial assessment before discharge.",
    ],
    sections: [
      {
        id: "monitoring",
        heading: "Monitoring",
        body: [
          "Check INR, ALT, creatinine and venous blood gas at presentation and at the end of acetylcysteine. Continue treatment if ALT or INR are rising.",
        ],
      },
    ],
    consultantAsks: ["When will you take the level?", "When do you treat without a level?", "How do you manage a reaction to acetylcysteine?"],
    calculators: [],
    sourceIds: ["mhra-paracetamol-2012"],
    review: checked,
  },
  {
    slug: "tuberculosis",
    title: "Pulmonary tuberculosis",
    subject: "medicine",
    aliases: ["TB", "PTB", "Koch", "AFB", "GeneXpert", "anti-TB treatment", "DOTS"],
    summary: "A chronic infection with Mycobacterium tuberculosis, still common in Sri Lanka. Confirm with sputum molecular testing, treat with 6 months of combination drugs under supervision, and trace contacts.",
    nutshell: [
      "Suspect it with a cough for 2 weeks or more, fever, night sweats, weight loss or haemoptysis.",
      "Send sputum for a rapid molecular test (such as Xpert MTB/RIF), which also detects rifampicin resistance.",
      "Standard treatment for drug-susceptible TB: 2 months of isoniazid, rifampicin, pyrazinamide and ethambutol, then 4 months of isoniazid and rifampicin.",
      "Give pyridoxine with isoniazid to prevent neuropathy in people at risk.",
      "TB is a notifiable disease: notify and screen household contacts.",
    ],
    redFlags: [
      "Jaundice on treatment: stop the hepatotoxic drugs and check liver function.",
      "Visual change on ethambutol: stop it and check acuity and colour vision.",
    ],
    sections: [
      {
        id: "side-effects",
        heading: "Side effects worth knowing",
        body: [
          "- Rifampicin: orange urine and tears, liver injury, and it induces liver enzymes, so it reduces the effect of the oral contraceptive pill and warfarin.",
          "- Isoniazid: peripheral neuropathy and hepatitis.",
          "- Pyrazinamide: hepatitis, raised uric acid and gout.",
          "- Ethambutol: optic neuritis.",
        ],
      },
    ],
    consultantAsks: ["How would you confirm the diagnosis?", "What are the side effects of each drug?", "What do you do for the family?"],
    calculators: [],
    sourceIds: ["who-tb"],
    review: checked,
  },
  {
    slug: "bronchiolitis",
    title: "Bronchiolitis",
    subject: "paediatrics",
    aliases: ["RSV", "wheezy infant", "respiratory syncytial virus"],
    summary: "A viral lower respiratory infection of infants, usually RSV, peaking at 3 to 6 months. Care is supportive: oxygen, fluids and feeding support.",
    nutshell: [
      "Usually under 1 year: coryza for a few days, then cough, fast breathing, chest recession, crackles and often wheeze.",
      "Symptoms peak around days 3 to 5; the cough can last 3 weeks or more.",
      "Give oxygen if saturation stays below 92%, and nasal or nasogastric feeds if the baby cannot feed enough.",
      "Do not use antibiotics, salbutamol, adrenaline, steroids or hypertonic saline routinely.",
      "Higher risk: prematurity, age under 3 months, congenital heart disease, chronic lung disease, immunodeficiency.",
    ],
    redFlags: [
      "Apnoea, grunting, severe recession or a respiratory rate above 70: admit, consider high-dependency care.",
      "Exhaustion or rising carbon dioxide: may need ventilatory support.",
    ],
    sections: [
      {
        id: "admit",
        heading: "When to admit",
        body: [
          "Admit for apnoea, persistent oxygen saturation below 92% in air, inadequate oral intake (below 50 to 75% of usual), or severe respiratory distress.",
        ],
      },
    ],
    consultantAsks: ["Which organism is commonest?", "What treatment helps?", "When would you admit?"],
    calculators: [],
    sourceIds: ["nice-ng9"],
    review: checked,
  },
  {
    slug: "bacterial-meningitis",
    title: "Bacterial meningitis",
    subject: "paediatrics",
    aliases: ["meningitis", "meningococcal disease", "meningococcal septicaemia", "LP", "lumbar puncture", "purpuric rash"],
    summary: "A medical emergency in children and adults. Give antibiotics without delay, do a lumbar puncture when safe, and look for signs of meningococcal septicaemia.",
    nutshell: [
      "Fever, headache, neck stiffness, altered consciousness and photophobia; infants may only have fever, poor feeding, irritability or a bulging fontanelle.",
      "A non-blanching rash with fever suggests meningococcal disease: give antibiotics at once.",
      "Ceftriaxone (or cefotaxime in some neonates) is the usual empirical antibiotic; add amoxicillin under 3 months to cover Listeria.",
      "In children over 3 months, give dexamethasone when bacterial meningitis is likely (for example frankly purulent CSF), ideally with or before the first antibiotic dose.",
      "Bacterial CSF: high neutrophils, high protein, low glucose compared with blood.",
    ],
    redFlags: [
      "Do not delay antibiotics for a lumbar puncture or imaging.",
      "Contraindications to lumbar puncture: signs of raised intracranial pressure, shock, coagulopathy, or local infection at the site.",
    ],
    sections: [
      {
        id: "public-health",
        heading: "Public health",
        body: [
          "Notify suspected meningococcal disease. Close contacts are offered prophylaxis, for example ciprofloxacin.",
        ],
      },
    ],
    consultantAsks: ["What antibiotic would you give and why?", "When is lumbar puncture unsafe?", "Who needs prophylaxis?"],
    calculators: ["gcs"],
    sourceIds: ["nice-ng240"],
    review: checked,
  },
  {
    slug: "nephrotic-syndrome-children",
    title: "Nephrotic syndrome in children",
    subject: "paediatrics",
    aliases: ["nephrotic syndrome", "minimal change disease", "proteinuria", "oedema child", "steroid-sensitive nephrotic syndrome"],
    summary: "Heavy proteinuria, low albumin and oedema, usually from minimal change disease in children. Most respond to prednisolone; watch for infection and clots.",
    nutshell: [
      "Triad: nephrotic-range proteinuria, hypoalbuminaemia and oedema (often periorbital first). Hyperlipidaemia is common.",
      "Minimal change disease is the commonest cause in children aged 1 to 10 years.",
      "First episode: oral prednisolone, commonly 60 mg/m² a day for 4 weeks, then 40 mg/m² on alternate days for 4 weeks (KDIGO suggests 8 to 12 weeks in total).",
      "Most children respond within 4 weeks (steroid-sensitive). Relapses are common.",
      "Atypical features (age under 1 or over 12, haematuria, hypertension, low complement, renal impairment) suggest another cause: consider biopsy.",
    ],
    redFlags: [
      "Abdominal pain and fever: spontaneous bacterial peritonitis, usually pneumococcal.",
      "Thrombosis risk is raised; avoid dehydration.",
    ],
    sections: [
      {
        id: "home",
        heading: "At home",
        body: [
          "Parents test the urine with dipsticks daily, especially during infections. Pneumococcal and other routine vaccines are encouraged when the child is off high-dose steroids.",
        ],
      },
    ],
    consultantAsks: ["What is the commonest cause?", "How do you treat the first episode?", "What complications concern you?"],
    calculators: [],
    sourceIds: ["kdigo-gn-2021"],
    review: checked,
  },
];
