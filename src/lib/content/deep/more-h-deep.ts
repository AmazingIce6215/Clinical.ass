import type { ArticleSection } from "../types";

/** Full-length versions of the first set of additional medicine topics. */
export const moreHDeep: Record<string, ArticleSection[]> = {
  "cardiac-arrest-and-als": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Cardiac arrest is the sudden loss of effective cardiac output. Survival depends on the chain of survival: early recognition and call for help, early CPR, early defibrillation, and post-resuscitation care."],
    },
    {
      id: "aetiology",
      heading: "Reversible causes (4 Hs and 4 Ts)",
      body: [
        "- Hypoxia, Hypovolaemia, Hypo- or hyperkalaemia and other metabolic causes, Hypothermia or hyperthermia.",
        "- Thrombosis (coronary or pulmonary), Tension pneumothorax, Tamponade, Toxins (including organophosphates, tricyclics, oleander).",
      ],
    },
    {
      id: "rhythms",
      heading: "Rhythms",
      body: [
        "- Shockable: ventricular fibrillation (VF) and pulseless ventricular tachycardia (pVT).",
        "- Non-shockable: asystole and pulseless electrical activity (PEA).",
      ],
    },
    {
      id: "management",
      heading: "Adult ALS algorithm (Resuscitation Council UK / ERC 2021)",
      body: [
        "- Confirm arrest (unresponsive, not breathing normally), call the arrest team, start CPR 30:2: rate 100 to 120 per minute, depth 5 to 6 cm, full recoil, minimal interruptions.",
        "- Attach the defibrillator and assess rhythm.",
        "Shockable (VF/pVT):",
        "- Shock (biphasic 150 to 200 J, then up to 360 J), immediately resume CPR for 2 minutes.",
        "- Adrenaline 1 mg IV or IO after the third shock, then every 3 to 5 minutes (alternate cycles).",
        "- Amiodarone 300 mg IV after the third shock; a further 150 mg after the fifth.",
        "Non-shockable (PEA/asystole):",
        "- Adrenaline 1 mg IV as soon as access is obtained, then every 3 to 5 minutes; CPR for 2-minute cycles.",
        "During CPR:",
        "- High-quality compressions, oxygen, airway (supraglottic or tube; capnography confirms placement and quality), IV or IO access.",
        "- Identify and treat reversible causes (point-of-care ultrasound by an experienced operator).",
        "- Consider thrombolysis for suspected PE (continue CPR 60 to 90 minutes after).",
      ],
    },
    {
      id: "post-resuscitation",
      heading: "After return of spontaneous circulation (ROSC)",
      body: [
        "- ABCDE; SpO₂ 94 to 98%, normocapnia; systolic BP over 100 mmHg.",
        "- 12-lead ECG; urgent coronary angiography for STEMI or likely cardiac cause.",
        "- Temperature control (avoid fever over 37.7 °C for 72 hours), glucose control, seizure management.",
        "- ICU care; neuroprognostication no earlier than 72 hours.",
      ],
    },
    {
      id: "ethics",
      heading: "Decisions about resuscitation",
      body: ["Discuss treatment escalation and DNACPR decisions in advance with patients and families when CPR would be unlikely to succeed or would not be wanted. Document clearly."],
    },
  ],

  "bradyarrhythmias-and-heart-block": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Bradycardia is a heart rate under 60 per minute. It may be physiological (athletes, sleep) or due to sinus node dysfunction or atrioventricular (AV) conduction block."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: [
        "- Drugs: beta-blockers, rate-limiting calcium channel blockers, digoxin, amiodarone, ivabradine.",
        "- Ischaemia (inferior MI affects the AV node), degenerative fibrosis of the conduction system (elderly).",
        "- Hypothyroidism, hypothermia, hyperkalaemia, raised intracranial pressure.",
        "- Poisoning: yellow oleander, organophosphates, beta-blocker or calcium channel blocker overdose.",
        "- Infection: Lyme disease, endocarditis (aortic root abscess), rheumatic fever, diphtheria.",
      ],
    },
    {
      id: "classification",
      heading: "ECG types",
      body: [
        "- Sinus bradycardia and sick sinus syndrome (sinus pauses, tachy-brady syndrome).",
        "- First-degree AV block: PR over 200 ms, every P conducted.",
        "- Second-degree Mobitz I (Wenckebach): progressive PR lengthening then a dropped beat; usually AV node, benign.",
        "- Second-degree Mobitz II: constant PR with sudden dropped beats; infranodal, risk of complete block.",
        "- 2:1 block.",
        "- Third-degree (complete) heart block: no relation between P waves and QRS; slow escape rhythm.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: ["- Dizziness, fatigue, breathlessness, syncope (Stokes-Adams attacks), chest pain.", "- Adverse features: shock, syncope, myocardial ischaemia, heart failure.", "- Complete heart block: cannon a waves in the JVP, variable first heart sound."],
    },
    {
      id: "management",
      heading: "Management (Resuscitation Council UK bradycardia algorithm)",
      body: [
        "- Treat reversible causes (stop drugs, correct potassium, treat ischaemia).",
        "- Adverse features: atropine 500 micrograms IV, repeat to a maximum of 3 mg.",
        "- If no response: transcutaneous pacing, or isoprenaline or adrenaline infusion, then transvenous pacing.",
        "- Even without adverse features, risk of asystole (recent asystole, Mobitz II, complete heart block with broad QRS, ventricular pause over 3 seconds) needs pacing.",
        "- Permanent pacemaker for symptomatic sinus node disease, Mobitz II, and complete heart block not due to a reversible cause.",
      ],
    },
  ],

  "supraventricular-tachycardia": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Narrow-complex (QRS under 120 ms) tachycardias arising above the ventricles. The term SVT usually means paroxysmal re-entrant tachycardias: AV nodal re-entrant tachycardia (AVNRT, most common) and AV re-entrant tachycardia (AVRT) using an accessory pathway (Wolff-Parkinson-White)."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: ["- Sudden onset and offset of rapid regular palpitations, often in young people.", "- Dizziness, breathlessness, chest discomfort, polyuria after the attack.", "- Rarely syncope or heart failure."],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- 12-lead ECG during the episode: regular narrow-complex tachycardia at 140 to 250 per minute; P waves hidden or retrograde.",
        "- Sinus rhythm ECG: look for pre-excitation (short PR, delta wave in WPW).",
        "- Electrolytes, thyroid function; echocardiogram for structural disease.",
        "- Differential of a regular narrow-complex tachycardia: sinus tachycardia, atrial flutter with 2:1 block (rate about 150), atrial tachycardia.",
      ],
    },
    {
      id: "management",
      heading: "Acute management (ESC 2019)",
      body: [
        "- Unstable (shock, syncope, ischaemia, heart failure): synchronised DC cardioversion.",
        "- Stable: vagal manoeuvres first (modified Valsalva: strain for 15 seconds then lie flat with legs raised).",
        "- Adenosine 6 mg rapid IV bolus with a flush, then 12 mg, then a further 12 to 18 mg. Warn about transient chest tightness and a sense of doom. Avoid in severe asthma; use verapamil instead.",
        "- Verapamil or a beta-blocker IV if adenosine fails or is contraindicated.",
        "- Adenosine may unmask atrial flutter (flutter waves) as the diagnosis.",
      ],
    },
    {
      id: "long-term",
      heading: "Long-term management",
      body: [
        "- Catheter ablation is curative (over 95% success) and first line for recurrent symptomatic SVT and for WPW.",
        "- Otherwise: 'pill in the pocket' or regular beta-blocker or verapamil.",
        "- WPW with AF (irregular broad complexes): avoid AV nodal blockers (adenosine, verapamil, digoxin); use cardioversion or procainamide, then ablation.",
      ],
    },
  ],

  "stable-angina": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Chest discomfort caused by myocardial ischaemia, brought on predictably by exertion or emotion and relieved within minutes by rest or GTN. Usually caused by fixed atherosclerotic coronary stenosis (chronic coronary syndrome)."],
    },
    {
      id: "aetiology",
      heading: "Risk factors and other causes",
      body: ["- Atherosclerosis risk factors: smoking, diabetes, hypertension, dyslipidaemia, family history, obesity, South Asian ethnicity, CKD.", "- Other causes of angina: aortic stenosis, hypertrophic cardiomyopathy, severe anaemia, thyrotoxicosis, coronary spasm, microvascular dysfunction."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "Typical angina has all three of: constricting discomfort in the chest, neck, shoulders, jaw or arms; triggered by exertion; relieved by rest or GTN within about 5 minutes. Atypical angina has two; non-anginal pain one or none.",
        "Examination is often normal; look for risk factor signs and murmurs (aortic stenosis).",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations (NICE CG95, ESC 2024)",
      body: [
        "- ECG (often normal), full blood count, HbA1c, lipids, kidney and thyroid function.",
        "- CT coronary angiography as first-line test in many guidelines when coronary disease cannot be excluded clinically.",
        "- Functional testing (stress echocardiography, myocardial perfusion scan, stress MRI) if CT is non-diagnostic.",
        "- Invasive coronary angiography if non-invasive tests suggest high risk.",
        "- Exercise ECG is no longer recommended for diagnosis but is still used where other tests are unavailable.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Lifestyle: stop smoking, exercise, diet, weight, cardiac rehabilitation.",
        "- Symptom relief: sublingual GTN for attacks; first-line anti-anginal: beta-blocker or a rate-limiting calcium channel blocker; combine them (with a dihydropyridine such as amlodipine) if needed; then long-acting nitrates, ivabradine, nicorandil or ranolazine.",
        "- Prevention of events: aspirin 75 mg, high-intensity statin (atorvastatin 80 mg), ACE inhibitor in diabetes or LV dysfunction, BP control.",
        "- Revascularisation (PCI or CABG) for symptoms despite optimal medical therapy, or for prognostic benefit (left main stenosis, three-vessel disease, especially with diabetes or reduced LV function).",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Progression to acute coronary syndrome, heart failure, arrhythmia, sudden death. Unstable features (pain at rest, increasing frequency) need urgent assessment."],
    },
  ],

  pneumothorax: [
    {
      id: "definition",
      heading: "Definition",
      body: ["Air in the pleural space causing partial or complete lung collapse. Primary spontaneous pneumothorax occurs without known lung disease; secondary occurs with underlying lung disease (COPD, TB, pneumonia, cystic fibrosis, ILD). Tension pneumothorax is a life-threatening one-way valve effect with mediastinal shift and shock."],
    },
    {
      id: "aetiology",
      heading: "Risk factors",
      body: ["- Primary: tall thin young men, smoking (including cannabis), family history, Marfan syndrome.", "- Secondary: COPD (most common), asthma, TB, Pneumocystis pneumonia, cystic fibrosis, lung cancer.", "- Traumatic and iatrogenic: rib fractures, central line insertion, lung biopsy, mechanical ventilation."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Sudden pleuritic chest pain and breathlessness.",
        "- Reduced expansion, hyperresonance, reduced breath sounds on the affected side.",
        "- Tension: severe distress, tachycardia, hypotension, tracheal deviation away, raised JVP; diagnose clinically.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Erect chest X-ray: visible pleural edge with no lung markings beyond. Size measured at the hilum: 2 cm or more is large (BTS).", "- CT chest if uncertain or to plan surgery; ultrasound (absent lung sliding) at the bedside.", "- Never delay treatment of a suspected tension pneumothorax for an X-ray."],
    },
    {
      id: "management",
      heading: "Management (BTS 2023)",
      body: [
        "- Tension: immediate needle decompression (4th or 5th intercostal space, mid-axillary line, or 2nd intercostal space mid-clavicular line) then chest drain.",
        "- Primary, minimal symptoms: conservative management with outpatient review, regardless of size, if the patient is comfortable and can return.",
        "- Primary, symptomatic: needle aspiration, ambulatory drain, or chest drain depending on patient priorities.",
        "- Secondary: admit; drain if over 2 cm or breathless; aspiration if 1 to 2 cm; oxygen.",
        "- Persistent air leak (over 3 to 5 days) or recurrence: surgical referral (VATS pleurodesis and bullectomy).",
        "- Advice: stop smoking; avoid flying until resolution confirmed (usually 1 to 2 weeks), and diving permanently unless surgically treated.",
      ],
    },
  ],

  "inflammatory-bowel-disease": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Chronic relapsing inflammatory diseases of the gut: ulcerative colitis (UC), affecting the colonic mucosa continuously from the rectum, and Crohn's disease, which can affect any part from mouth to anus with transmural, skip lesions. Incidence is rising in South Asia, including Sri Lanka."],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: ["An inappropriate immune response to gut microbes in genetically susceptible people (NOD2 in Crohn's). Smoking worsens Crohn's but appears protective in UC. Crohn's causes granulomas, fissures, strictures and fistulae; UC causes crypt abscesses and continuous superficial ulceration."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- UC: bloody diarrhoea with mucus, urgency, tenesmus, crampy abdominal pain.",
        "- Crohn's: diarrhoea, abdominal pain (often right iliac fossa), weight loss, fatigue, perianal disease (fistulae, abscesses), mouth ulcers, growth failure in children.",
        "- Extraintestinal: arthritis, uveitis and episcleritis, erythema nodosum, pyoderma gangrenosum, primary sclerosing cholangitis (UC), gallstones and kidney stones (Crohn's).",
        "- Acute severe UC (Truelove and Witts): 6 or more bloody stools a day plus fever, tachycardia, anaemia, or raised ESR.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Full blood count, CRP, albumin, iron studies, B12 and folate.",
        "- Stool cultures and C. difficile toxin; in Sri Lanka, exclude amoebiasis and intestinal TB (which can mimic Crohn's) before steroids.",
        "- Faecal calprotectin (raised in inflammation).",
        "- Colonoscopy with biopsies; MR enterography or CT for small bowel Crohn's; MRI pelvis for perianal disease.",
        "- Abdominal X-ray in acute severe UC (toxic megacolon: colon over 6 cm).",
      ],
    },
    {
      id: "management",
      heading: "Management (BSG 2025, ECCO)",
      body: [
        "UC:",
        "- Mild to moderate: oral and rectal 5-ASA (mesalazine). Add oral prednisolone if no response.",
        "- Acute severe UC: admit, IV hydrocortisone, VTE prophylaxis; rescue therapy (infliximab or ciclosporin) or colectomy if no response by day 3.",
        "- Maintenance: 5-ASA; thiopurines, biologics (anti-TNF, vedolizumab, ustekinumab) or JAK inhibitors for steroid-dependent disease.",
        "Crohn's:",
        "- Induction: steroids (prednisolone or budesonide for ileocaecal disease); exclusive enteral nutrition in children.",
        "- Maintenance: azathioprine or methotrexate; biologics early for high-risk disease.",
        "- Stop smoking.",
        "- Surgery for strictures, abscesses, fistulae or failed medical therapy.",
        "All: screen for TB and hepatitis B before immunosuppression; bone protection on steroids; colonoscopic cancer surveillance after 8 to 10 years of colitis.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Toxic megacolon, perforation, haemorrhage, strictures and obstruction, fistulae, abscesses, colorectal cancer, VTE, malnutrition, osteoporosis."],
    },
  ],

  "urinary-tract-infection": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Infection anywhere in the urinary tract: lower UTI (cystitis), upper UTI (pyelonephritis), and urosepsis. Complicated UTI occurs in men, pregnancy, structural or functional abnormalities, catheters, or immunosuppression."],
    },
    {
      id: "aetiology",
      heading: "Causes and risk factors",
      body: ["- E. coli (most), Klebsiella, Proteus (stones), Enterococcus, Staphylococcus saprophyticus (young women), Pseudomonas (catheters, hospital).", "- Risk factors: female sex, sexual activity, pregnancy, menopause, diabetes, stones, obstruction (BPH), catheters, neurogenic bladder."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Cystitis: dysuria, frequency, urgency, suprapubic pain, haematuria, cloudy smelly urine.",
        "- Pyelonephritis: fever, rigors, loin pain and tenderness, vomiting.",
        "- Older people: confusion, falls; avoid diagnosing UTI on a dipstick alone in those over 65.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Women under 65 with typical symptoms: diagnosis on symptoms; dipstick (nitrites, leucocytes) supports it.",
        "- Urine culture: men, pregnancy, pyelonephritis, recurrent or treatment failure, catheterised patients, over 65s.",
        "- Pyelonephritis and urosepsis: full blood count, CRP, kidney function, blood cultures; ultrasound to exclude obstruction if severe or not improving.",
        "- Asymptomatic bacteriuria should not be treated except in pregnancy and before urological procedures.",
      ],
    },
    {
      id: "management",
      heading: "Management (NICE NG109, NG111; adapt to local resistance)",
      body: [
        "- Uncomplicated cystitis in non-pregnant women: nitrofurantoin for 3 days (if eGFR 45 or more) or trimethoprim if low resistance risk; pivmecillinam or fosfomycin alternatives.",
        "- Men: nitrofurantoin or trimethoprim for 7 days.",
        "- Pregnancy: nitrofurantoin (avoid near term), amoxicillin or cefalexin for 7 days; send culture and test of cure.",
        "- Pyelonephritis: cefalexin, co-amoxiclav or ciprofloxacin for 7 days; IV ceftriaxone or gentamicin if severe; check local ESBL rates.",
        "- Catheter-associated: change the catheter before starting antibiotics.",
        "- Recurrent UTI: hydration, avoid spermicides, vaginal oestrogen after menopause, consider prophylaxis.",
      ],
    },
  ],

  "adrenal-insufficiency": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Deficient production of glucocorticoids (with or without mineralocorticoids). Primary (Addison's disease) is failure of the adrenal glands; secondary is ACTH deficiency (pituitary); tertiary is suppression of the hypothalamic-pituitary axis, most often after stopping long-term steroids."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: ["- Primary: autoimmune adrenalitis (most common in high-income countries), TB (important in Sri Lanka), HIV and fungal infections, adrenal haemorrhage (meningococcal sepsis, anticoagulants), metastases, congenital adrenal hyperplasia.", "- Secondary: pituitary tumours, surgery, radiotherapy, Sheehan syndrome.", "- Tertiary: exogenous glucocorticoids (oral, inhaled, topical, injected) stopped suddenly."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Fatigue, weakness, anorexia, weight loss, nausea, abdominal pain, dizziness on standing, salt craving.",
        "- Hyperpigmentation (palmar creases, buccal mucosa, scars) in primary disease from high ACTH.",
        "- Adrenal crisis: shock, vomiting, abdominal pain, confusion, often precipitated by infection, surgery or missed doses.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Hyponatraemia, hyperkalaemia (primary), hypoglycaemia, raised urea, eosinophilia.",
        "- 9 am cortisol: under 100 nmol/L strongly suggests the diagnosis; over 450 nmol/L makes it unlikely (thresholds depend on the assay).",
        "- Short Synacthen test: cortisol fails to rise above the assay-specific cut-off (around 430 to 500 nmol/L) 30 minutes after 250 micrograms of tetracosactide.",
        "- ACTH (high in primary, low or normal in secondary), renin and aldosterone, adrenal antibodies, adrenal CT, TB workup.",
      ],
    },
    {
      id: "management",
      heading: "Management (Endocrine Society 2016, SfE adrenal crisis guidance)",
      body: [
        "Adrenal crisis (do not delay for tests: take a cortisol sample if possible):",
        "- Hydrocortisone 100 mg IV or IM immediately, then 200 mg over 24 hours (infusion or 50 mg every 6 hours).",
        "- 1 L of 0.9% saline over the first hour, then guided by response; glucose if hypoglycaemic.",
        "- Treat the trigger.",
        "Long term:",
        "- Hydrocortisone 15 to 25 mg daily in two or three doses (largest in the morning); fludrocortisone 50 to 200 micrograms in primary disease.",
        "- Sick day rules: double the dose with fever or illness; injectable hydrocortisone for vomiting; extra cover for surgery.",
        "- Steroid emergency card and medical alert bracelet.",
      ],
    },
  ],

  "blood-transfusion": [
    {
      id: "overview",
      heading: "Overview",
      body: ["Blood components save lives but carry risks. In Sri Lanka the National Blood Transfusion Service (NBTS) relies on voluntary donors. Transfuse only when the benefit outweighs the risk, and follow patient identification procedures at every step."],
    },
    {
      id: "components",
      heading: "Components and indications",
      body: [
        "- Red cells: restrictive threshold of 70 g/L (80 g/L with acute coronary syndrome), with a target of 70 to 90 g/L; one unit raises haemoglobin by about 10 g/L in an adult. Not for iron deficiency without severe symptoms.",
        "- Platelets: under 10 × 10⁹/L prophylactically (not in dengue without bleeding); under 50 for surgery or bleeding; under 100 for neurosurgery.",
        "- Fresh frozen plasma: bleeding with coagulopathy, massive haemorrhage; not to correct a raised INR without bleeding (use prothrombin complex concentrate and vitamin K for warfarin reversal).",
        "- Cryoprecipitate: fibrinogen under 1.5 g/L (2 g/L in obstetric haemorrhage) with bleeding.",
        "- Major haemorrhage protocols: red cells and plasma in a 1:1 ratio, with platelets and cryoprecipitate guided by tests, plus tranexamic acid.",
      ],
    },
    {
      id: "safety",
      heading: "Safe practice",
      body: [
        "- Valid consent; document the reason.",
        "- Group and save and crossmatch samples labelled at the bedside; two samples for patients without a historical group.",
        "- Bedside check of the patient's identity against the component and prescription (the commonest serious errors are wrong-patient transfusions).",
        "- Observations before, 15 minutes after starting, and at the end. Complete each red cell unit within 4 hours.",
        "- Special requirements: irradiated components (risk of transfusion-associated graft-versus-host disease), CMV-negative, and phenotype-matched for thalassaemia.",
      ],
    },
    {
      id: "complications",
      heading: "Adverse reactions",
      body: [
        "- Acute haemolytic reaction (ABO incompatibility): fever, loin pain, hypotension, haemoglobinuria, DIC. Stop the transfusion immediately, keep the line open with saline, inform the blood bank, send samples.",
        "- Febrile non-haemolytic reaction: slow or pause, paracetamol.",
        "- Allergic reactions from urticaria to anaphylaxis (IM adrenaline).",
        "- Transfusion-associated circulatory overload (TACO): breathlessness, hypertension, raised JVP; prevent with slower rates and furosemide in at-risk patients.",
        "- Transfusion-related acute lung injury (TRALI): hypoxia and bilateral infiltrates within 6 hours, without overload.",
        "- Delayed haemolytic reaction, infection (bacterial contamination of platelets; viral transmission now rare due to screening), iron overload in chronic transfusion.",
      ],
    },
    {
      id: "alternatives",
      heading: "Patient blood management",
      body: ["Treat anaemia before planned surgery (iron), minimise blood loss (tranexamic acid, cell salvage), and use single-unit transfusions with reassessment. Respect informed refusal (for example by Jehovah's Witnesses) and plan alternatives."],
    },
  ],

  "paraquat-poisoning": [
    {
      id: "overview",
      heading: "Overview",
      body: ["Paraquat is a highly toxic herbicide. Before it was banned in Sri Lanka (2008), paraquat self-poisoning had a case fatality over 50%; the ban contributed to a large fall in suicides. Cases still occur from stored or imported stock and related herbicides."],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: ["Paraquat is actively taken up by the lungs, where it generates reactive oxygen species through redox cycling, causing alveolar damage and progressive fibrosis. It also damages the kidneys, liver, heart and GI tract. Oxygen worsens the toxicity."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Burning mouth and throat, ulceration of mouth and oesophagus ('paraquat tongue'), vomiting, abdominal pain.",
        "- Large ingestions (over 50 mL of 20% solution): multi-organ failure and death within 1 to 4 days.",
        "- Moderate: AKI and liver injury over 2 to 5 days, then progressive pulmonary fibrosis and death over weeks.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Urine dithionite test: a blue colour confirms ingestion; dark blue suggests a poor prognosis.", "- Plasma paraquat level plotted against time (Proudfoot nomogram) predicts survival.", "- Kidney and liver function, blood gas, chest X-ray, lipase."],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Resuscitate. Avoid supplemental oxygen unless SpO₂ is very low (aim for the lowest acceptable saturation).",
        "- GI decontamination early: activated charcoal or Fuller's earth if within 1 to 2 hours.",
        "- Supportive care: fluids, analgesia (mouth ulcers are very painful), antiemetics, monitor kidney function; haemodialysis for AKI.",
        "- Immunosuppression (cyclophosphamide with methylprednisolone) has been tried but trials have not shown benefit.",
        "- Early palliative care discussion when the prognosis is very poor; psychiatric assessment for survivors.",
      ],
    },
  ],

  "hump-nosed-viper-envenoming": [
    {
      id: "overview",
      heading: "Overview",
      body: ["Hump-nosed pit vipers (Hypnale species: H. hypnale, H. zara, H. nepa) cause most venomous snakebites in Sri Lanka, especially in the wet zone. Bites are usually in home gardens and plantations. There is no effective antivenom: the Indian polyvalent antivenom does not neutralise Hypnale venom."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Local: pain, swelling, blistering, bruising; necrosis in some.",
        "- Systemic (a minority): coagulopathy (prolonged 20-minute whole blood clotting test), thrombocytopenia, AKI (often from thrombotic microangiopathy), rarely myocardial infarction.",
        "- AKI may appear 24 to 72 hours after the bite and can need dialysis; chronic kidney disease may follow.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Identify the snake if brought (photo); clinical syndrome otherwise.", "- 20-minute whole blood clotting test (20WBCT) on arrival and every 6 hours for 24 hours; prothrombin time, fibrinogen, full blood count, blood film for fragments, kidney function, urine output, CK, ECG."],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- First aid: reassure, immobilise the limb, remove rings; no tourniquets or cutting.",
        "- Admit and observe for at least 24 hours (longer if signs develop).",
        "- Do not give the available polyvalent antivenom for a confirmed hump-nosed viper bite: it is ineffective and risks reactions. If the snake is not identified and there is systemic envenoming, follow the national snakebite guideline, which considers other vipers (Russell's viper) that do respond to antivenom.",
        "- Supportive care: analgesia, limb elevation, tetanus prophylaxis, wound care; antibiotics only for infection.",
        "- Monitor kidney function and urine output closely; early dialysis for AKI. Plasma exchange has been used for thrombotic microangiopathy.",
        "- Follow up kidney function after discharge.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- AKI, chronic kidney disease, local necrosis and loss of digits, compartment-like swelling (fasciotomy rarely justified), death in a small number."],
    },
  ],

  "myasthenia-gravis": [
    {
      id: "definition",
      heading: "Definition",
      body: ["An autoimmune disease of the neuromuscular junction causing fatigable weakness of skeletal muscles, usually due to antibodies against the acetylcholine receptor (AChR), or less often against MuSK or LRP4."],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: ["Antibodies block and destroy postsynaptic acetylcholine receptors, reducing the safety margin of transmission, so repeated activity causes weakness. The thymus plays a role: thymic hyperplasia in young patients and thymoma in about 10 to 15%."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Fatigable weakness, worse at the end of the day and with repeated use.",
        "- Ocular: ptosis and diplopia (presenting feature in most; 'ocular myasthenia' if limited).",
        "- Bulbar: dysarthria, dysphagia, nasal speech, chewing fatigue.",
        "- Proximal limb and neck weakness; reflexes and sensation are normal.",
        "- Myasthenic crisis: respiratory failure, often triggered by infection, surgery, pregnancy or drugs (aminoglycosides, magnesium, beta-blockers, fluoroquinolones, macrolides).",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- AChR antibodies (positive in about 85% of generalised MG), then MuSK antibodies.", "- Neurophysiology: decrement on repetitive nerve stimulation, jitter on single-fibre EMG.", "- Ice pack test for ptosis at the bedside.", "- CT or MRI chest for thymoma; thyroid function (association).", "- Forced vital capacity to monitor respiratory function."],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Symptomatic: pyridostigmine (acetylcholinesterase inhibitor).",
        "- Immunosuppression: prednisolone (start low and increase slowly to avoid early worsening), then steroid-sparing agents such as azathioprine or mycophenolate; rituximab for MuSK disease; newer agents (efgartigimod, eculizumab).",
        "- Thymectomy for thymoma and for AChR-positive generalised MG under about 65.",
        "- Myasthenic crisis: ICU, intubation if FVC under 15 to 20 mL/kg or bulbar compromise, IV immunoglobulin or plasma exchange, treat triggers.",
        "- Avoid drugs that worsen MG; check before prescribing.",
      ],
    },
  ],

  "subarachnoid-haemorrhage": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Bleeding into the subarachnoid space. Spontaneous SAH is caused by a ruptured berry aneurysm in about 85%, with high mortality (around a third) and morbidity."],
    },
    {
      id: "aetiology",
      heading: "Risk factors",
      body: ["- Hypertension, smoking, heavy alcohol, cocaine, family history, polycystic kidney disease, connective tissue disorders (Ehlers-Danlos), coarctation of the aorta.", "- Other causes: arteriovenous malformations, perimesencephalic (non-aneurysmal) bleeding, trauma (the most common cause overall)."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Thunderclap headache: sudden, severe ('worst ever'), peak within a minute; often occipital.",
        "- Vomiting, neck stiffness, photophobia, reduced consciousness, seizures, focal signs; third nerve palsy suggests a posterior communicating artery aneurysm.",
        "- A 'sentinel headache' may precede a major bleed.",
        "- Severity graded by the World Federation of Neurosurgical Societies (WFNS) scale using GCS.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Non-contrast CT head: nearly 100% sensitive within 6 hours of headache onset.",
        "- If CT is normal beyond 6 hours: lumbar puncture at least 12 hours after onset for xanthochromia (bilirubin on spectrophotometry).",
        "- CT angiography to locate the aneurysm; digital subtraction angiography if needed.",
        "- ECG (ST changes, arrhythmias), electrolytes (hyponatraemia).",
      ],
    },
    {
      id: "management",
      heading: "Management (NICE NG228, AHA 2023)",
      body: [
        "- ABC, urgent neurosurgical referral.",
        "- Nimodipine 60 mg every 4 hours for 21 days to reduce delayed cerebral ischaemia.",
        "- Secure the aneurysm early (within 24 to 72 hours): endovascular coiling is preferred where suitable; surgical clipping otherwise.",
        "- Blood pressure control before securing (avoid extremes; systolic under about 160 mmHg), analgesia, antiemetics, euvolaemia.",
        "- Reverse anticoagulation; treat seizures.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Rebleeding (highest in the first 24 hours), delayed cerebral ischaemia from vasospasm (days 3 to 14), hydrocephalus (may need external ventricular drain), hyponatraemia (SIADH or cerebral salt wasting), seizures, cardiac dysfunction."],
    },
  ],

  "spinal-cord-compression": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Compression of the spinal cord (or cauda equina) causing neurological deficit. Metastatic spinal cord compression (MSCC) and cauda equina syndrome are emergencies: the level of function at the start of treatment determines the outcome."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: ["- Metastases (breast, lung, prostate, kidney, myeloma, lymphoma).", "- Infection: spinal TB (Pott's disease, common in Sri Lanka), epidural abscess (diabetes, IV drug use).", "- Disc prolapse (cauda equina), trauma, haematoma (anticoagulants), primary tumours."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Back pain (often the first symptom of MSCC): progressive, thoracic, worse lying down or with coughing, band-like.",
        "- Limb weakness, sensory level, upper motor neuron signs below the level (spasticity, brisk reflexes, upgoing plantars; may be flaccid early).",
        "- Bladder and bowel dysfunction (late).",
        "- Cauda equina: saddle anaesthesia, urinary retention or incontinence, faecal incontinence, bilateral sciatica, lower motor neuron leg weakness.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Whole spine MRI within 24 hours for suspected MSCC (immediately if neurological deficit); urgent MRI for cauda equina.", "- Bloods: full blood count, calcium, ESR, CRP, PSA, myeloma screen, cultures if infection suspected.", "- CT-guided biopsy for diagnosis if no known primary; TB tests."],
    },
    {
      id: "management",
      heading: "Management (NICE NG234)",
      body: [
        "- MSCC: dexamethasone 16 mg daily (with PPI) as soon as suspected; flat bed rest with spinal precautions if mechanical instability is suspected.",
        "- Definitive treatment within 24 hours: surgical decompression and stabilisation for suitable patients, or radiotherapy.",
        "- Cauda equina from disc prolapse: emergency surgical decompression.",
        "- Epidural abscess: drainage and IV antibiotics; spinal TB: anti-TB therapy, surgery for instability or deficit.",
        "- VTE prophylaxis, bladder and bowel care, pressure area care, rehabilitation.",
      ],
    },
  ],

  "cellulitis-and-skin-infections": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Cellulitis is a bacterial infection of the deep dermis and subcutaneous tissue. Erysipelas is a superficial form with a sharply raised edge. Necrotising fasciitis is a rapidly spreading infection of the fascia and a surgical emergency."],
    },
    {
      id: "aetiology",
      heading: "Causes and risk factors",
      body: ["- Streptococcus pyogenes and Staphylococcus aureus (including MRSA); Vibrio vulnificus and Aeromonas after water exposure; Pasteurella after animal bites.", "- Risk factors: broken skin (tinea pedis between toes, ulcers, eczema, wounds), lymphoedema, diabetes, obesity, venous insufficiency, previous cellulitis."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Unilateral, spreading redness, warmth, swelling and tenderness, usually on the leg; fever and malaise.",
        "- Bilateral red legs are rarely cellulitis (think venous eczema, lipodermatosclerosis).",
        "- Red flags for necrotising fasciitis: pain out of proportion to the skin findings, rapid spread, bullae, skin necrosis, crepitus, anaesthesia of the skin, systemic toxicity.",
        "- Eron classification: class I (no systemic toxicity) to class IV (sepsis or necrotising infection).",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Clinical diagnosis; mark the edge of erythema.", "- Bloods in moderate to severe cases: full blood count, CRP, kidney function, glucose, blood cultures, CK; swab of wounds.", "- LRINEC score can support suspicion of necrotising fasciitis but must not delay surgical review."],
    },
    {
      id: "management",
      heading: "Management (NICE NG141)",
      body: [
        "- Mild: oral flucloxacillin 500 mg to 1 g four times daily for 5 to 7 days (clarithromycin or doxycycline if penicillin allergic).",
        "- Severe or systemic: IV flucloxacillin or co-amoxiclav; add clindamycin for toxin suppression in severe streptococcal infection.",
        "- Facial cellulitis near the eye: co-amoxiclav; ophthalmology review if orbital signs.",
        "- Abscess: incision and drainage.",
        "- Necrotising fasciitis: emergency surgical debridement, broad-spectrum IV antibiotics (such as piperacillin-tazobactam plus clindamycin), ICU.",
        "- Elevate the limb; treat tinea pedis and manage oedema to prevent recurrence.",
      ],
    },
  ],

  scabies: [
    {
      id: "definition",
      heading: "Definition",
      body: ["A contagious skin infestation with the mite Sarcoptes scabiei var. hominis, causing intense itching. Common in crowded settings (households, institutions, schools); WHO classes it as a neglected tropical disease."],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: ["Female mites burrow into the stratum corneum and lay eggs. A delayed hypersensitivity reaction to mites and their products causes itching 3 to 6 weeks after a first infestation (1 to 3 days with reinfestation). Spread is by prolonged skin-to-skin contact."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Intense itching, worse at night; household members often affected.",
        "- Burrows (short grey wavy lines) in finger webs, wrists, elbows, axillae, around the nipples, umbilicus, buttocks, genitals (papules on the penis are characteristic).",
        "- Infants: face, scalp, palms and soles.",
        "- Crusted (Norwegian) scabies: thick crusts with huge mite numbers in immunosuppressed or elderly people; highly contagious.",
        "- Secondary bacterial infection (impetigo), which can lead to post-streptococcal glomerulonephritis.",
      ],
    },
    {
      id: "investigations",
      heading: "Diagnosis",
      body: ["- Usually clinical (IACS 2020 criteria).", "- Dermoscopy (the 'delta-wing jet' sign) or skin scraping microscopy showing mites, eggs or faeces."],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Permethrin 5% cream applied to the whole body from the neck down (including scalp and face in infants and the elderly), left for 8 to 12 hours, repeated after 7 days.",
        "- Treat all household and close contacts at the same time, even without symptoms.",
        "- Wash clothing and bedding at 50 °C or seal in a bag for 72 hours.",
        "- Oral ivermectin 200 micrograms/kg, two doses a week apart, for crusted scabies (with topical treatment), institutional outbreaks, or when topical treatment is impractical (not in pregnancy or children under 15 kg).",
        "- Itch can persist for 2 to 4 weeks after successful treatment: use emollients and antihistamines.",
        "- Treat secondary infection.",
      ],
    },
  ],
};
