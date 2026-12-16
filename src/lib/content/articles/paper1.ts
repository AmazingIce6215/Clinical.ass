import type { Article } from "../types";

const checked = { status: "author-checked", checkedAt: "2026-12-15", by: "Orizon editorial" } as const;

export const paper1Articles: Article[] = [
  {
    slug: "dengue",
    title: "Dengue fever and dengue haemorrhagic fever",
    subject: "medicine",
    aliases: ["DF", "DHF", "DSS", "dengue shock", "plasma leakage", "critical phase"],
    summary: "A mosquito-borne flavivirus infection. The danger is not the fever but the 24 to 48 hour critical phase of plasma leakage that usually starts as the fever settles.",
    nutshell: [
      "Three phases: febrile (2 to 7 days), critical (24 to 48 hours of plasma leakage), recovery.",
      "The critical phase often begins around defervescence. A falling platelet count (below 100,000/mm³ in the Sri Lankan guideline) warns that it may be starting.",
      "Leakage shows as a rising haematocrit (about 20% above baseline), fluid in the pleura or abdomen on ultrasound, and a narrowing pulse pressure.",
      "Fluids are rationed, not generous: the Sri Lankan quota for the whole 48-hour critical phase is maintenance for 24 hours plus a 5% deficit (M + 5%), using ideal weight capped at 50 kg.",
      "Avoid NSAIDs, aspirin and intramuscular injections. Prophylactic platelet transfusion is not recommended.",
    ],
    redFlags: [
      "Warning signs: abdominal pain, persistent vomiting, mucosal bleeding, lethargy or restlessness, liver enlargement, clinical fluid accumulation.",
      "Pulse pressure 20 mmHg or less, cold peripheries, capillary refill over 2 seconds: compensated shock.",
      "A falling haematocrit without clinical improvement suggests concealed bleeding.",
    ],
    sections: [
      {
        id: "phases",
        heading: "The three phases",
        body: [
          "Febrile phase: high fever, headache, retro-orbital pain, myalgia, flushing, a positive tourniquet test, leucopenia. NS1 antigen is useful in the first days; IgM becomes positive later.",
          "Critical phase: selective plasma leakage lasting about 24 to 48 hours. Not every patient leaks. Those who do are at risk of shock (dengue shock syndrome), organ impairment and bleeding.",
          "Recovery phase: leaked fluid returns to the circulation. Bradycardia, a convalescent rash and diuresis are typical. Continuing IV fluids now causes fluid overload and pulmonary oedema.",
        ],
      },
      {
        id: "monitoring",
        heading: "Monitoring in the critical phase",
        body: [
          "- Pulse, blood pressure with pulse pressure, capillary refill and respiratory rate, at least hourly once leaking.",
          "- Haematocrit every 4 to 6 hours or more often when unstable, compared with the patient's own baseline.",
          "- Urine output: aim for about 0.5 mL/kg/h. Much more suggests overload, much less suggests under-filling.",
          "- Ultrasound of chest and abdomen to confirm leakage.",
          "- A fluid chart that tracks how much of the quota has been used and how many hours of leakage remain.",
        ],
      },
      {
        id: "fluids",
        heading: "Fluid management",
        body: [
          "The Sri Lankan national guideline sets a total fluid quota for the entire critical phase of M + 5%, where M is the 24-hour maintenance volume calculated from ideal body weight (maximum 50 kg). For a 50 kg adult this is about 4,600 mL over 48 hours, oral and IV combined.",
          "The rate is titrated to the clinical picture and haematocrit: give the least fluid that keeps the patient perfused. Boluses for shock come out of the same quota. Follow the national shock algorithm for crystalloid and colloid boluses.",
          "If the haematocrit falls but the patient is not improving, suspect bleeding and transfuse blood rather than giving more crystalloid.",
        ],
      },
      {
        id: "drugs",
        heading: "What to avoid",
        body: [
          "- NSAIDs and aspirin (bleeding, gastritis).",
          "- Intramuscular injections (haematomas).",
          "- Steroids, which do not help.",
          "- Prophylactic platelet transfusion, which does not prevent bleeding and adds fluid.",
          "Paracetamol within safe daily limits is the antipyretic of choice; tepid sponging helps.",
        ],
      },
    ],
    consultantAsks: [
      "Which day of illness is this, and is the patient in the critical phase?",
      "What is the baseline haematocrit, and how much has it risen?",
      "How much of the fluid quota has been used, and how many hours of leakage are left?",
      "How would you tell recovery-phase overload from ongoing leakage?",
    ],
    calculators: ["dengue-fluid-quota", "mean-arterial-pressure", "shock-index"],
    sourceIds: ["slmoh-dengue-adult", "who-dengue-2012"],
    review: checked,
  },
  {
    slug: "snakebite",
    title: "Snakebite envenoming",
    subject: "medicine",
    aliases: ["snake bite", "Russell's viper", "krait", "cobra", "hump-nosed viper", "20WBCT", "antivenom", "ASV"],
    summary: "A common rural emergency in Sri Lanka. Identify the syndrome, test clotting, give antivenom for systemic envenoming and be ready for anaphylaxis and respiratory paralysis.",
    nutshell: [
      "Medically important species include Russell's viper, the common and Sri Lankan krait, the cobra, the saw-scaled viper and the hump-nosed viper.",
      "The 20-minute whole blood clotting test (20WBCT) is the bedside test for venom-induced coagulopathy.",
      "Antivenom is for systemic envenoming (coagulopathy, neurotoxicity, shock, acute kidney injury) or severe local envenoming, not for every bite.",
      "Krait bites are often painless and happen at night to people sleeping on the floor. There may be no local swelling, but paralysis can follow hours later.",
      "There is no specific antivenom for the hump-nosed viper.",
    ],
    redFlags: [
      "Ptosis, ophthalmoplegia, difficulty swallowing or breathing: neurotoxicity that can progress to respiratory failure.",
      "Unclotted blood at 20 minutes, bleeding from gums or venepuncture sites: coagulopathy.",
      "Falling urine output, dark urine: acute kidney injury (typical of Russell's viper).",
    ],
    sections: [
      {
        id: "first-aid",
        heading: "First aid and arrival",
        body: [
          "Reassure, immobilise the limb and transport. Do not use tight tourniquets, incisions, suction or herbal remedies.",
          "On arrival, assess airway, breathing and circulation, then examine for local swelling, bleeding and neurological signs. Ask about the time of the bite and, if the dead snake was brought, identify it, but treat the syndrome you see.",
        ],
      },
      {
        id: "20wbct",
        heading: "The 20WBCT",
        body: [
          "Put about 2 mL of venous blood in a new, clean, dry glass tube. Leave it undisturbed for 20 minutes, then tilt it once. Blood that is still liquid means coagulopathy, which is an indication for antivenom.",
          "Repeat the test about 6 hours after antivenom to decide whether more is needed, and repeat it every few hours in the first day for a bite of unknown species.",
        ],
      },
      {
        id: "antivenom",
        heading: "Antivenom",
        body: [
          "Polyvalent antivenom is given intravenously for systemic envenoming. Reactions are common, so give it where adrenaline, oxygen and airway equipment are ready.",
          "The Sri Lankan guideline supports low-dose subcutaneous adrenaline (0.25 mg) before antivenom to reduce severe reactions, based on a Sri Lankan randomised trial.",
          "Treat anaphylaxis with intramuscular adrenaline (0.5 mg of 1 in 1,000 for an adult), stop the infusion, and restart cautiously once settled.",
        ],
      },
      {
        id: "neurotoxicity",
        heading: "Neurotoxic envenoming",
        body: [
          "Watch for ptosis, external ophthalmoplegia, bulbar weakness and neck flexor weakness. Measure single-breath count or vital capacity serially.",
          "Intubate and ventilate early for bulbar or respiratory paralysis. Patients recover fully with ventilation even when antivenom cannot reverse presynaptic (krait) toxicity.",
        ],
      },
    ],
    consultantAsks: [
      "Which syndrome is this: local, haemotoxic, neurotoxic, or mixed?",
      "What was the 20WBCT, and when will you repeat it?",
      "Why do we not give antivenom for every bite?",
      "How would you manage an antivenom reaction?",
    ],
    calculators: ["gcs"],
    sourceIds: ["slma-snakebite", "who-snakebite-sea-2016"],
    review: checked,
  },
  {
    slug: "organophosphate-poisoning",
    title: "Organophosphate and carbamate poisoning",
    subject: "medicine",
    aliases: ["OP poisoning", "pesticide poisoning", "atropine", "cholinergic crisis", "intermediate syndrome", "DUMBELS"],
    summary: "Acetylcholinesterase inhibition causes a cholinergic crisis. Early, rapid atropine titrated to clear chest signs saves lives.",
    nutshell: [
      "Muscarinic features: bronchorrhoea, bronchospasm, bradycardia, miosis, salivation, lacrimation, urination, diarrhoea, vomiting.",
      "Nicotinic features: fasciculations, weakness and paralysis. Tachycardia and hypertension may occur.",
      "Give atropine 1 to 3 mg IV and double the dose every 5 minutes until atropinised, then run an infusion.",
      "Atropinised means a clear chest, heart rate above 80, systolic BP above 80, pupils no longer pinpoint and dry axillae.",
      "The intermediate syndrome (1 to 4 days after ingestion) causes proximal and neck flexor weakness and can stop breathing.",
    ],
    redFlags: [
      "Wet chest, falling oxygen saturation, or a GCS that is dropping: secure the airway.",
      "Neck flexor weakness: an early sign of the intermediate syndrome and impending respiratory failure.",
      "Agitation, hyperthermia, absent bowel sounds and urinary retention: atropine toxicity, so pause and reduce.",
    ],
    sections: [
      {
        id: "atropine",
        heading: "Atropine titration",
        body: [
          "Start with 1 to 3 mg IV bolus. Reassess at 5 minutes. If the targets are not met, give double the previous dose. Continue until the chest is clear and the other targets are met.",
          "Then start an infusion at about 10 to 20% of the total loading dose per hour, and review frequently for under- or over-atropinisation.",
          "Tachycardia is not a reason to withhold atropine when the chest is still wet: hypoxia and pneumonia can cause it.",
        ],
      },
      {
        id: "supportive",
        heading: "Supportive care",
        body: [
          "Remove contaminated clothes and wash the skin. Gastric lavage is not routine. Give oxygen and position the patient on the left side to protect the airway.",
          "The role of oximes (such as pralidoxime) is uncertain; follow local practice.",
          "Every patient needs a psychiatric and social assessment once well, because most ingestions are deliberate self-harm.",
        ],
      },
    ],
    consultantAsks: [
      "What are your atropinisation targets?",
      "How do you recognise the intermediate syndrome?",
      "How would you tell atropine toxicity from ongoing poisoning?",
    ],
    calculators: ["gcs"],
    sourceIds: ["eddleston-op-2008"],
    review: checked,
  },
  {
    slug: "leptospirosis",
    title: "Leptospirosis",
    subject: "medicine",
    aliases: ["rat fever", "Weil's disease", "Weil disease", "lepto", "MAT"],
    summary: "A spirochaetal zoonosis spread through water contaminated with animal urine. Common after paddy work and floods; severe disease causes jaundice, kidney injury, bleeding and pulmonary haemorrhage.",
    nutshell: [
      "Exposure: paddy fields, floods, sewers, animal handling.",
      "Fever, severe myalgia (especially calves), headache and conjunctival suffusion are classic.",
      "Weil's disease is the severe form: jaundice, acute kidney injury and bleeding.",
      "Mild disease: oral doxycycline. Severe disease: IV benzylpenicillin or ceftriaxone.",
      "Doxycycline 200 mg once weekly is used as prophylaxis for people at high exposure.",
    ],
    redFlags: [
      "Breathlessness, haemoptysis or falling saturation: pulmonary haemorrhage, which carries high mortality.",
      "Oliguria or rising creatinine: acute kidney injury that may need dialysis.",
      "Hypotension, arrhythmia or chest pain: myocarditis.",
    ],
    sections: [
      {
        id: "diagnosis",
        heading: "Diagnosis",
        body: [
          "Diagnosis is often clinical in endemic settings. PCR is most useful in the first week; IgM ELISA after about day 5. The microscopic agglutination test (MAT) is the reference test but is slow.",
          "Typical blood results: neutrophil leucocytosis, thrombocytopenia, raised bilirubin with only modestly raised transaminases, raised creatinine and CK.",
        ],
      },
      {
        id: "treatment",
        heading: "Treatment",
        body: [
          "- Mild: doxycycline 100 mg twice daily for 7 days.",
          "- Severe: IV benzylpenicillin or ceftriaxone, with supportive care for kidney, lung and bleeding complications.",
          "A Jarisch-Herxheimer reaction can occur after the first dose of antibiotic.",
        ],
      },
    ],
    consultantAsks: [
      "What exposure history would you ask about?",
      "How do you tell leptospirosis from dengue at the bedside?",
      "What complications are you monitoring for today?",
    ],
    calculators: ["qsofa", "sofa"],
    sourceIds: ["who-lepto-2003"],
    review: checked,
  },
  {
    slug: "acute-coronary-syndrome",
    title: "Acute coronary syndrome",
    subject: "medicine",
    aliases: ["ACS", "STEMI", "NSTEMI", "unstable angina", "MI", "myocardial infarction", "heart attack", "chest pain"],
    summary: "Myocardial ischaemia from an unstable coronary plaque. STEMI needs reperfusion now; NSTEMI and unstable angina need risk-stratified care.",
    nutshell: [
      "STEMI: ST elevation in two contiguous leads with symptoms. Reperfuse.",
      "Primary PCI if it can be delivered within 120 minutes of when fibrinolysis could have been given; otherwise fibrinolysis within 12 hours of symptom onset.",
      "Aspirin 300 mg loading plus a second antiplatelet, anticoagulation, high-intensity statin.",
      "Oxygen only for hypoxaemia.",
      "Inferior STEMI (II, III, aVF) may involve the right ventricle: avoid nitrates and support preload.",
    ],
    redFlags: [
      "Ongoing pain with ST elevation: activate the reperfusion pathway now.",
      "Hypotension, crackles, new murmur: cardiogenic shock or mechanical complication.",
      "Ventricular arrhythmias: defibrillator at the bedside.",
    ],
    sections: [
      {
        id: "assessment",
        heading: "Assessment",
        body: [
          "A 12-lead ECG within 10 minutes of arrival, repeated if pain continues. High-sensitivity troponin at presentation and as per the local pathway.",
          "Look for posterior MI (ST depression V1 to V3 with tall R waves) and right ventricular involvement (right-sided leads).",
        ],
      },
      {
        id: "stemi",
        heading: "STEMI management",
        body: [
          "Reperfusion is the priority. In many Sri Lankan hospitals without PCI, fibrinolysis (for example streptokinase or tenecteplase) is the realistic first option, followed by transfer for angiography.",
          "Check for contraindications to fibrinolysis: previous intracranial haemorrhage, recent ischaemic stroke, active bleeding, suspected aortic dissection, recent major surgery or trauma.",
        ],
      },
      {
        id: "nstemi",
        heading: "NSTEMI and unstable angina",
        body: [
          "Antiplatelet therapy and anticoagulation, then risk stratification with a validated score such as GRACE to decide the timing of angiography.",
          "Secondary prevention for all: dual antiplatelet therapy, statin, beta-blocker, ACE inhibitor, cardiac rehabilitation and stopping smoking.",
        ],
      },
    ],
    consultantAsks: [
      "Which territory is this, and which artery?",
      "Is this patient a candidate for fibrinolysis? What are the contraindications?",
      "What is the GRACE score and what does it change?",
    ],
    calculators: ["grace", "timi-nstemi", "timi-stemi", "heart-score", "killip-class"],
    sourceIds: ["nice-ng185"],
    review: checked,
  },
  {
    slug: "diabetic-ketoacidosis",
    title: "Diabetic ketoacidosis",
    subject: "medicine",
    aliases: ["DKA", "ketoacidosis", "FRIII", "fixed rate insulin"],
    summary: "Insulin deficiency causing ketonaemia, acidosis and dehydration. Treat with fluids, a fixed-rate insulin infusion and careful potassium replacement.",
    nutshell: [
      "Diagnosis: ketones 3.0 mmol/L or more (or urine 2+), glucose above 11.0 mmol/L or known diabetes, and bicarbonate below 15.0 mmol/L and/or venous pH below 7.3.",
      "0.9% sodium chloride: 1 L over 1 hour, then 1 L over 2 hours, 2 hours, 4 hours, 4 hours and 6 hours, adjusted for age, heart and kidney function.",
      "Fixed-rate IV insulin at 0.1 units/kg/hour. Continue the patient's long-acting insulin.",
      "Potassium: add 40 mmol/L to fluids if K is 3.5 to 5.5; none if above 5.5; senior review if below 3.5.",
      "Add 10% glucose when blood glucose falls below 14 mmol/L, and keep the insulin running until ketones clear.",
    ],
    redFlags: [
      "Potassium below 3.5 mmol/L: insulin will push it lower. Get senior help.",
      "Headache, confusion or falling GCS, especially in children and young adults: cerebral oedema.",
      "pH below 7.0, GCS below 12, or shock: severe DKA needing high-dependency care.",
    ],
    sections: [
      {
        id: "targets",
        heading: "Hourly targets",
        body: [
          "- Ketones falling by at least 0.5 mmol/L/hour.",
          "- Bicarbonate rising by about 3 mmol/L/hour.",
          "- Glucose falling by about 3 mmol/L/hour.",
          "If targets are missed, check the infusion and lines first, then increase the insulin rate by 1 unit/hour.",
        ],
      },
      {
        id: "resolution",
        heading: "Resolution and handover",
        body: [
          "DKA has resolved when ketones are below 0.6 mmol/L and venous pH is above 7.3. Convert to subcutaneous insulin when the patient is eating, overlapping by 30 to 60 minutes before stopping the infusion.",
          "Find the trigger: infection, missed insulin, new diagnosis, myocardial infarction, SGLT2 inhibitors (euglycaemic DKA).",
          "Children follow separate paediatric guidance with more cautious fluid volumes.",
        ],
      },
    ],
    consultantAsks: [
      "How did you confirm the diagnosis?",
      "What is the potassium, and what are you adding to the fluids?",
      "When will you start dextrose, and why keep the insulin running?",
      "What precipitated this episode?",
    ],
    calculators: ["anion-gap", "corrected-sodium-hyperglycemia", "osmolal-gap"],
    sourceIds: ["jbds-dka"],
    review: checked,
  },
  {
    slug: "hyperkalaemia",
    title: "Hyperkalaemia",
    subject: "medicine",
    aliases: ["high potassium", "raised K", "K+"],
    summary: "A potassium of 6.5 mmol/L or more, or any level with ECG changes, is an emergency. Protect the heart, shift potassium into cells, then remove it.",
    nutshell: [
      "ECG changes: peaked T waves, flattened P waves, prolonged PR, broad QRS, sine wave, then VF or asystole.",
      "Protect the myocardium: 30 mL of 10% calcium gluconate (or 10 mL of 10% calcium chloride) IV if ECG changes.",
      "Shift: 10 units soluble insulin with 25 g glucose IV over 15 minutes; nebulised salbutamol 10 to 20 mg.",
      "Remove: treat the cause, potassium binders, and dialysis when needed.",
      "Check glucose regularly for 6 hours after insulin-glucose.",
    ],
    redFlags: [
      "Broad QRS or sine-wave pattern: peri-arrest.",
      "Anuric patient: likely to need dialysis.",
    ],
    sections: [
      {
        id: "causes",
        heading: "Causes",
        body: [
          "Kidney injury or chronic kidney disease, drugs (ACE inhibitors, ARBs, spironolactone, potassium supplements, trimethoprim), rhabdomyolysis, DKA, adrenal insufficiency and a haemolysed sample (pseudohyperkalaemia).",
        ],
      },
    ],
    consultantAsks: [
      "Is this real? Was the sample haemolysed?",
      "What does the ECG show?",
      "What will you do in the next 15 minutes, and the next 4 hours?",
    ],
    calculators: ["ckd-epi-2021", "cockcroft-gault"],
    sourceIds: ["ukka-hyperkalaemia-2020"],
    review: checked,
  },
  {
    slug: "sepsis",
    title: "Sepsis and septic shock",
    subject: "medicine",
    aliases: ["septic shock", "sepsis six", "qSOFA", "SOFA", "SIRS"],
    summary: "Life-threatening organ dysfunction caused by a dysregulated host response to infection. Recognise it early and give antibiotics within the hour.",
    nutshell: [
      "Sepsis-3: infection plus an acute rise in SOFA of 2 points or more.",
      "Septic shock: vasopressors needed to keep MAP at 65 mmHg or more, and lactate above 2 mmol/L despite adequate fluids.",
      "qSOFA (RR 22 or more, altered mentation, systolic BP 100 or less) flags patients at risk but does not define sepsis.",
      "First hour: cultures, broad-spectrum antibiotics, lactate, fluids for hypoperfusion, oxygen if hypoxic, urine output.",
      "Noradrenaline is the first-line vasopressor.",
    ],
    redFlags: [
      "Lactate 4 mmol/L or more, or hypotension: start fluid resuscitation and call critical care.",
      "New confusion, mottled skin, no urine.",
    ],
    sections: [
      {
        id: "fluids",
        heading: "Fluid resuscitation",
        body: [
          "For sepsis-induced hypoperfusion or shock, the Surviving Sepsis Campaign suggests at least 30 mL/kg of IV crystalloid within the first 3 hours, reassessing after each bolus.",
          "Balanced crystalloids are preferred. Watch for overload, especially in heart or kidney failure, and in dengue, where fluids follow a different logic.",
        ],
      },
      {
        id: "source",
        heading: "Source control",
        body: [
          "Find and control the source: drain abscesses, relieve obstruction, remove infected lines. Narrow antibiotics once cultures are back.",
        ],
      },
    ],
    consultantAsks: [
      "What is the likely source?",
      "What was the time from recognition to antibiotics?",
      "Has the patient responded to fluids? How do you know?",
    ],
    calculators: ["qsofa", "sofa", "sirs", "mean-arterial-pressure"],
    sourceIds: ["sepsis3-2016", "ssc-2021"],
    review: checked,
  },
  {
    slug: "acute-asthma",
    title: "Acute severe asthma",
    subject: "medicine",
    aliases: ["asthma attack", "status asthmaticus", "wheeze", "bronchospasm"],
    summary: "Grade the attack quickly, give oxygen, back-to-back bronchodilators and steroids, and escalate early for life-threatening features.",
    nutshell: [
      "Severe: PEF 33 to 50% of best or predicted, RR 25 or more, HR 110 or more, cannot complete sentences.",
      "Life-threatening: PEF below 33%, SpO2 below 92%, silent chest, cyanosis, poor effort, exhaustion, arrhythmia, hypotension, altered consciousness.",
      "A normal or raised PaCO2 in an acute attack is near-fatal: the patient is tiring.",
      "Treatment: oxygen to target saturation, nebulised salbutamol 5 mg repeated, ipratropium 0.5 mg, prednisolone 40 to 50 mg or IV hydrocortisone 100 mg.",
      "IV magnesium sulfate 1.2 to 2 g over 20 minutes for severe attacks not responding to initial therapy.",
    ],
    redFlags: [
      "Silent chest, exhaustion or a rising CO2: call ICU now.",
    ],
    sections: [
      {
        id: "after",
        heading: "Before discharge",
        body: [
          "Check inhaler technique, give a written asthma action plan, make sure the patient has inhaled corticosteroid controller therapy, and arrange follow-up. A short course of oral steroid is usual.",
        ],
      },
    ],
    consultantAsks: [
      "How severe is this attack, by objective measures?",
      "What would make you call ICU?",
      "Why is a normal PaCO2 worrying here?",
    ],
    calculators: ["rox-index", "a-a-gradient"],
    sourceIds: ["gina"],
    review: checked,
  },
  {
    slug: "diarrhoea-dehydration-children",
    title: "Acute diarrhoea and dehydration in children",
    subject: "paediatrics",
    aliases: ["gastroenteritis", "AGE", "ORS", "plan A", "plan B", "plan C", "dehydration"],
    summary: "Classify dehydration with the WHO signs and treat with plan A, B or C. Give zinc and keep feeding.",
    nutshell: [
      "Severe dehydration: two or more of lethargy or unconsciousness, sunken eyes, unable to drink or drinking poorly, skin pinch going back very slowly (2 seconds or more).",
      "Some dehydration: two or more of restlessness or irritability, sunken eyes, drinking eagerly, skin pinch going back slowly.",
      "Plan A (no dehydration): ORS after each loose stool, zinc, continue feeding.",
      "Plan B (some): ORS 75 mL/kg over 4 hours.",
      "Plan C (severe): IV Ringer's lactate 100 mL/kg. Under 12 months: 30 mL/kg in 1 hour then 70 mL/kg in 5 hours. 12 months and over: 30 mL/kg in 30 minutes then 70 mL/kg in 2.5 hours.",
    ],
    redFlags: [
      "Lethargy, unable to drink, shock: plan C now.",
      "Blood in stool: think dysentery (Shigella) and give antibiotics per guideline.",
      "Severe acute malnutrition: do not use plan C rates; follow the malnutrition protocol.",
    ],
    sections: [
      {
        id: "zinc",
        heading: "Zinc and feeding",
        body: [
          "Give zinc for 10 to 14 days: 10 mg daily under 6 months, 20 mg daily from 6 months. Continue breastfeeding and age-appropriate food. Antibiotics are not routine for watery diarrhoea.",
        ],
      },
    ],
    consultantAsks: [
      "How dehydrated is this child, by WHO signs?",
      "Calculate plan B for a 10 kg child.",
      "Why zinc?",
    ],
    calculators: ["maintenance-fluids"],
    sourceIds: ["who-pocketbook-2013"],
    review: checked,
  },
  {
    slug: "neonatal-jaundice",
    title: "Neonatal jaundice",
    subject: "paediatrics",
    aliases: ["newborn jaundice", "hyperbilirubinaemia", "phototherapy", "prolonged jaundice", "biliary atresia"],
    summary: "Most neonatal jaundice is physiological, but jaundice in the first 24 hours, rapidly rising bilirubin or prolonged conjugated jaundice needs urgent action.",
    nutshell: [
      "Jaundice in the first 24 hours of life is pathological: measure serum bilirubin urgently (within 2 hours).",
      "Do not rely on visual inspection to estimate the level. Use a transcutaneous meter (35 weeks or more, older than 24 hours) or serum bilirubin.",
      "Plot the level on a gestation-specific treatment threshold chart to decide on phototherapy or exchange transfusion.",
      "Prolonged jaundice (beyond 14 days in term, 21 days in preterm babies) needs a conjugated bilirubin.",
      "Pale stools and dark urine with conjugated jaundice suggest biliary atresia, which needs surgery early.",
    ],
    redFlags: [
      "Jaundice under 24 hours of age.",
      "Lethargy, poor feeding, high-pitched cry, arching: acute bilirubin encephalopathy.",
      "Pale chalky stools.",
    ],
    sections: [
      {
        id: "causes",
        heading: "Causes to look for",
        body: [
          "Early haemolysis: ABO or Rh incompatibility (check the mother's group and a direct antiglobulin test), G6PD deficiency, spherocytosis. Also sepsis, bruising and breastfeeding difficulties.",
        ],
      },
    ],
    consultantAsks: [
      "How old was the baby when jaundice appeared?",
      "Where does the level sit on the treatment chart?",
      "What investigations does prolonged jaundice need?",
    ],
    calculators: ["apgar"],
    sourceIds: ["nice-cg98"],
    review: checked,
  },
  {
    slug: "febrile-seizure",
    title: "Febrile seizures",
    subject: "paediatrics",
    aliases: ["febrile convulsion", "febrile fit", "simple febrile seizure", "complex febrile seizure"],
    summary: "A seizure with fever in a child aged about 6 months to 5 years without CNS infection. Usually benign, but rule out meningitis and treat prolonged seizures.",
    nutshell: [
      "Simple: generalised, under 15 minutes, not repeated within 24 hours.",
      "Complex: focal features, 15 minutes or longer, or recurrence within 24 hours or the same illness.",
      "About 1 in 3 children will have another febrile seizure.",
      "Antipyretics make the child comfortable but do not prevent seizures.",
      "A seizure lasting 5 minutes or more needs treatment: buccal midazolam or rectal diazepam per local protocol.",
    ],
    redFlags: [
      "Neck stiffness, bulging fontanelle, petechial rash, persistent drowsiness: meningitis until proven otherwise.",
      "Seizure lasting 5 minutes or more.",
    ],
    sections: [
      {
        id: "parents",
        heading: "Talking to parents",
        body: [
          "Explain that simple febrile seizures do not cause brain damage, that the risk of later epilepsy is only slightly raised, and what to do in a future seizure: put the child on the side, time it, do not put anything in the mouth, and call for help if it lasts 5 minutes.",
        ],
      },
    ],
    consultantAsks: [
      "Was this simple or complex?",
      "What features would make you do a lumbar puncture?",
      "What would you tell the parents?",
    ],
    calculators: ["gcs"],
    sourceIds: ["nice-cks-febrile-seizure"],
    review: checked,
  },
  {
    slug: "kawasaki-disease",
    title: "Kawasaki disease",
    subject: "paediatrics",
    aliases: ["Kawasaki", "mucocutaneous lymph node syndrome", "IVIG", "coronary aneurysm"],
    summary: "A medium-vessel vasculitis of young children. Recognise it early, because IVIG within 10 days lowers the risk of coronary artery aneurysms.",
    nutshell: [
      "Fever for 5 days or more plus 4 of 5: bilateral non-exudative conjunctival injection, oral changes (red cracked lips, strawberry tongue), polymorphous rash, extremity changes (red, swollen hands and feet, later peeling), cervical lymphadenopathy (1.5 cm or more, usually one side).",
      "Incomplete Kawasaki is common in infants: fewer criteria plus supportive labs or echo findings.",
      "Treatment: IVIG 2 g/kg as a single infusion, plus aspirin.",
      "Echocardiogram at diagnosis and again at 1 to 2 weeks and 4 to 6 weeks.",
    ],
    redFlags: [
      "Infant with prolonged unexplained fever: consider incomplete Kawasaki.",
      "Shock or poor perfusion: Kawasaki shock syndrome.",
    ],
    sections: [
      {
        id: "aspirin",
        heading: "Aspirin in a child",
        body: [
          "Kawasaki disease is one of the few indications for aspirin in children despite the Reye syndrome risk. Avoid live vaccines for about 11 months after IVIG because the antibodies can stop them working.",
        ],
      },
    ],
    consultantAsks: [
      "Which criteria does this child meet?",
      "Why does the timing of IVIG matter?",
      "What follow-up does the heart need?",
    ],
    calculators: [],
    sourceIds: ["aha-kawasaki-2017"],
    review: checked,
  },
];
