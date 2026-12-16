import type { ArticleSection } from "../types";

/** Full-length versions of the additional cardiology and respiratory topics. */
export const moreKCardioResp: Record<string, ArticleSection[]> = {
  "ventricular-tachycardia": [
    {
      id: "definition",
      heading: "Definition",
      body: ["A broad-complex tachycardia (QRS 120 ms or more, rate over 100) arising in the ventricles. Sustained VT lasts over 30 seconds or causes haemodynamic compromise. Any regular broad-complex tachycardia should be treated as VT until proven otherwise."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: ["- Ischaemic heart disease (scar from previous MI, acute ischaemia), cardiomyopathies (dilated, hypertrophic, arrhythmogenic right ventricular), myocarditis, congenital heart disease after repair.", "- Electrolytes (hypokalaemia, hypomagnesaemia), drugs, inherited channelopathies.", "- Torsades de pointes: polymorphic VT with long QT (drugs such as macrolides, antipsychotics, ondansetron, methadone; hypokalaemia, hypomagnesaemia; congenital long QT)."],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- 12-lead ECG during the arrhythmia: features favouring VT over SVT with aberrancy include AV dissociation, capture or fusion beats, very broad QRS (over 160 ms), extreme axis, concordance across chest leads.",
        "- Electrolytes, magnesium, troponin, drug levels.",
        "- Echocardiogram, coronary angiography, cardiac MRI to find the substrate.",
      ],
    },
    {
      id: "management",
      heading: "Acute management (Resuscitation Council UK tachycardia algorithm)",
      body: [
        "- Pulseless: follow the cardiac arrest algorithm (shockable rhythm).",
        "- With pulse and adverse features (shock, syncope, ischaemia, heart failure): synchronised DC cardioversion up to three attempts, then amiodarone 300 mg IV over 10 to 20 minutes and repeat shock.",
        "- Stable: amiodarone 300 mg IV over 20 to 60 minutes then 900 mg over 24 hours; correct potassium and magnesium; expert help.",
        "- Torsades: IV magnesium sulfate 2 g over 10 minutes, stop QT-prolonging drugs, correct electrolytes; overdrive pacing or isoprenaline.",
      ],
    },
    {
      id: "long-term",
      heading: "Long-term management",
      body: ["- Implantable cardioverter defibrillator (ICD) for secondary prevention after VT or VF arrest, and for primary prevention in high-risk patients (ejection fraction 35% or less despite therapy).", "- Beta-blockers, amiodarone; catheter ablation for recurrent VT.", "- Treat ischaemia and heart failure; driving restrictions."],
    },
  ],

  "valvular-heart-disease": [
    {
      id: "overview",
      heading: "Overview",
      body: ["Valve disease in Sri Lanka is still often due to rheumatic heart disease (mitral stenosis and regurgitation in young adults), while degenerative calcific aortic stenosis is rising with ageing. Echocardiography is the key test; severe symptomatic disease usually needs intervention."],
    },
    {
      id: "aortic",
      heading: "Aortic valve disease",
      body: [
        "Aortic stenosis:",
        "- Causes: age-related calcification, bicuspid valve, rheumatic disease.",
        "- Symptoms: exertional breathlessness, angina, syncope (each predicts poor survival without surgery).",
        "- Signs: slow-rising, low-volume pulse; ejection systolic murmur radiating to the carotids; soft or absent second sound; heaving apex.",
        "Aortic regurgitation:",
        "- Causes: rheumatic, endocarditis, bicuspid valve, aortic root dilatation (Marfan, hypertension, dissection), ankylosing spondylitis, syphilis.",
        "- Signs: collapsing pulse, wide pulse pressure, early diastolic murmur at the left sternal edge (sitting forward, breath held in expiration), displaced apex.",
      ],
    },
    {
      id: "mitral",
      heading: "Mitral valve disease",
      body: [
        "Mitral stenosis:",
        "- Almost always rheumatic; symptoms worsen with AF and pregnancy.",
        "- Breathlessness, haemoptysis, AF, systemic emboli; malar flush.",
        "- Signs: tapping apex, loud first sound, opening snap, low-pitched mid-diastolic rumble at the apex (left lateral position, bell).",
        "Mitral regurgitation:",
        "- Causes: rheumatic, degenerative (prolapse), functional (dilated LV), papillary muscle rupture after MI, endocarditis.",
        "- Signs: pansystolic murmur at the apex radiating to the axilla, displaced apex, third heart sound.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- ECG (AF, LVH, left atrial enlargement), chest X-ray.", "- Transthoracic echocardiography: valve area, gradients, regurgitant volume, LV size and function, pulmonary pressure.", "- Transoesophageal echo for mitral valve detail, endocarditis, and before balloon valvotomy.", "- Coronary angiography before surgery in older patients."],
    },
    {
      id: "management",
      heading: "Management (ESC/EACTS 2021)",
      body: [
        "- Severe symptomatic aortic stenosis: surgical (SAVR) or transcatheter aortic valve implantation (TAVI), the latter for older or higher-risk patients.",
        "- Severe aortic regurgitation: surgery if symptomatic or LV dilated or dysfunctional.",
        "- Mitral stenosis: percutaneous balloon mitral commissurotomy for suitable valves; surgery otherwise. Beta-blockers for rate control; anticoagulation (warfarin) if AF.",
        "- Mitral regurgitation: repair preferred over replacement; transcatheter edge-to-edge repair in selected patients.",
        "- Mechanical valves need lifelong warfarin (DOACs are contraindicated); bioprosthetic valves degrade over 10 to 15 years.",
        "- Rheumatic disease: secondary prophylaxis with benzathine penicillin; dental hygiene.",
      ],
    },
  ],

  "pericarditis-and-tamponade": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Acute pericarditis is inflammation of the pericardium. Cardiac tamponade is compression of the heart by pericardial fluid, reducing filling and causing shock: a medical emergency."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: ["- Viral or idiopathic (most in high-income settings).", "- TB (a major cause of pericardial effusion in South Asia and with HIV), bacterial (purulent).", "- After MI (early, or Dressler's syndrome weeks later), after cardiac surgery.", "- Uraemia, autoimmune disease (SLE, RA), malignancy, hypothyroidism, radiation, trauma, drugs."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Pericarditis: sharp central chest pain, worse lying flat and on inspiration, eased by sitting forward; pericardial friction rub; fever.",
        "- Tamponade: Beck's triad (hypotension, raised JVP, muffled heart sounds), tachycardia, pulsus paradoxus (systolic fall over 10 mmHg on inspiration), Kussmaul's sign.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- ECG: widespread saddle-shaped ST elevation with PR depression (PR elevation in aVR); low voltage and electrical alternans in large effusions.",
        "- Troponin (raised in myopericarditis), CRP, full blood count, kidney function.",
        "- Echocardiogram: effusion size; tamponade shows right atrial and ventricular diastolic collapse and a dilated IVC.",
        "- Chest X-ray (globular heart in large effusion).",
        "- Pericardial fluid analysis (TB: adenosine deaminase, culture, PCR) when cause is unclear.",
      ],
    },
    {
      id: "management",
      heading: "Management (ESC 2015)",
      body: [
        "- Acute idiopathic or viral pericarditis: NSAID (ibuprofen 600 mg three times daily) or aspirin for 1 to 2 weeks with tapering, plus colchicine 500 micrograms once or twice daily for 3 months (reduces recurrence); restrict strenuous exercise.",
        "- Avoid steroids as first line (increase recurrence) unless specific indications.",
        "- Admit high-risk features: fever over 38 °C, large effusion, tamponade, no response to NSAIDs, immunosuppression, trauma, anticoagulation, myopericarditis.",
        "- Tamponade: urgent echo-guided pericardiocentesis (or surgical drainage); fluids may help briefly; avoid diuretics and vasodilators.",
        "- TB pericarditis: anti-TB therapy; steroids may reduce constriction.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Recurrent pericarditis, tamponade, constrictive pericarditis (raised JVP, pericardial knock, ascites; TB is a key cause), myocarditis."],
    },
  ],

  cardiomyopathies: [
    {
      id: "definition",
      heading: "Definition",
      body: ["Diseases of the heart muscle not explained by coronary disease or abnormal loading conditions. Main types: dilated (DCM), hypertrophic (HCM), restrictive (RCM), arrhythmogenic (ARVC), and non-dilated left ventricular cardiomyopathy."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: [
        "- Dilated: genetic, alcohol, myocarditis (viral, Chagas), peripartum cardiomyopathy, chemotherapy (anthracyclines), tachycardia-induced, thyroid disease, nutritional deficiencies (thiamine).",
        "- Hypertrophic: autosomal dominant sarcomere gene mutations; the commonest cause of sudden cardiac death in young athletes.",
        "- Restrictive: amyloidosis, sarcoidosis, haemochromatosis, endomyocardial fibrosis (tropical regions).",
        "- Arrhythmogenic: desmosomal gene mutations, fibro-fatty replacement of myocardium.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Heart failure symptoms, arrhythmias, syncope, chest pain, thromboembolism, sudden death.",
        "- HCM: ejection systolic murmur that increases with Valsalva and standing (dynamic outflow obstruction), jerky pulse, double apical impulse.",
        "- Peripartum: heart failure in the last month of pregnancy or within 5 months after delivery.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- ECG (LVH with deep T inversion in HCM, epsilon waves in ARVC), Holter monitoring.", "- Echocardiogram and cardiac MRI (tissue characterisation, late gadolinium enhancement).", "- Bloods: BNP, troponin, thyroid function, iron studies, serum free light chains (amyloid).", "- Genetic testing and family screening of first-degree relatives."],
    },
    {
      id: "management",
      heading: "Management (ESC 2023)",
      body: [
        "- DCM: heart failure therapy (ACE inhibitor or ARNI, beta-blocker, MRA, SGLT2 inhibitor), devices (ICD, CRT), treat causes (stop alcohol), transplant.",
        "- HCM: beta-blockers or verapamil for symptoms; mavacamten for obstruction; septal myectomy or alcohol septal ablation; ICD for those at high sudden death risk (ESC risk calculator); avoid dehydration and vasodilators; anticoagulate AF.",
        "- Restrictive: treat the cause (tafamidis for transthyretin amyloid), diuretics cautiously.",
        "- ARVC: avoid competitive sport, beta-blockers, ICD.",
        "- Peripartum: standard heart failure therapy (avoiding ACE inhibitors in pregnancy), bromocriptine in some cases, anticoagulation; counsel about future pregnancies.",
      ],
    },
  ],

  dyslipidaemia: [
    {
      id: "definition",
      heading: "Definition",
      body: ["Abnormal blood lipids (raised LDL cholesterol, raised triglycerides, low HDL) that increase cardiovascular risk. LDL cholesterol is causal for atherosclerosis: lower is better."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: [
        "- Primary: familial hypercholesterolaemia (FH; autosomal dominant LDL receptor mutations, very high LDL from childhood, tendon xanthomas), familial combined hyperlipidaemia, polygenic.",
        "- Secondary: diabetes, obesity, hypothyroidism, nephrotic syndrome, CKD, cholestatic liver disease, alcohol (triglycerides), drugs (thiazides, steroids, antipsychotics, antiretrovirals).",
      ],
    },
    {
      id: "investigations",
      heading: "Assessment",
      body: [
        "- Non-fasting full lipid profile (total, HDL, LDL, non-HDL cholesterol, triglycerides).",
        "- Exclude secondary causes: HbA1c, TSH, liver and kidney function, urine protein.",
        "- Cardiovascular risk estimation: WHO/ISH risk charts for South Asia or local tools (QRISK3 in the UK); risk is often underestimated in South Asians.",
        "- Suspect FH if total cholesterol over 7.5 mmol/L with family history of premature heart disease (Simon Broome or Dutch Lipid Clinic criteria).",
      ],
    },
    {
      id: "management",
      heading: "Management (NICE NG238, ESC 2019)",
      body: [
        "- Lifestyle: diet low in saturated and trans fats, more fibre, fruit and vegetables, exercise, weight loss, stop smoking, limit alcohol.",
        "- Primary prevention: atorvastatin 20 mg for 10-year risk 10% or more (lower thresholds increasingly used); type 2 diabetes over 40 usually qualifies.",
        "- Secondary prevention (established cardiovascular disease): atorvastatin 80 mg, aiming for a non-HDL reduction over 40% or LDL under 1.8 mmol/L (ESC: under 1.4 mmol/L for very high risk); add ezetimibe, then PCSK9 inhibitors or inclisiran where available.",
        "- Check lipids, ALT and symptoms at 3 months; myalgia is common, serious myopathy is rare (check CK if symptoms).",
        "- Very high triglycerides (over 10 mmol/L): risk of pancreatitis; treat secondary causes, fibrates, omega-3.",
        "- FH: high-intensity statin from childhood (age 8 to 10), cascade screening of relatives.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Coronary heart disease, stroke, peripheral arterial disease; acute pancreatitis with severe hypertriglyceridaemia; xanthomas and xanthelasma."],
    },
  ],

  syncope: [
    {
      id: "definition",
      heading: "Definition",
      body: ["Transient loss of consciousness due to global cerebral hypoperfusion, with rapid onset, short duration and spontaneous complete recovery. The main task is to identify the minority with cardiac syncope, who are at risk of sudden death."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: [
        "- Reflex (vasovagal, most common): triggered by standing, heat, pain, emotion; prodrome of nausea, sweating, light-headedness; situational (cough, micturition), carotid sinus hypersensitivity.",
        "- Orthostatic hypotension: dehydration, blood loss, drugs (antihypertensives, diuretics, alpha-blockers), autonomic failure (diabetes, Parkinson's).",
        "- Cardiac: arrhythmias (bradycardia, heart block, VT, long QT, Brugada), structural disease (aortic stenosis, HCM), PE, tamponade.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Red flags for cardiac syncope (ESC 2018)",
      body: [
        "- Syncope during exertion or while lying down.",
        "- Sudden onset palpitations followed by syncope; no prodrome.",
        "- Known structural heart disease or heart failure.",
        "- Family history of sudden cardiac death under 40.",
        "- Abnormal ECG, a heart murmur, or persistent hypotension.",
        "Distinguish from seizure: tongue biting on the side, prolonged confusion afterwards and head turning favour seizure; brief jerks can occur in syncope.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- 12-lead ECG in all: look for heart block, long or short QT, pre-excitation, Brugada pattern, LVH, Q waves, epsilon waves.",
        "- Lying and standing BP (fall of 20 mmHg systolic or 10 diastolic within 3 minutes).",
        "- Full blood count, electrolytes, glucose; troponin and D-dimer if indicated.",
        "- Echocardiogram for suspected structural disease; ambulatory ECG monitoring or implantable loop recorder; tilt table testing for recurrent unexplained syncope.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Reflex syncope: reassurance, avoid triggers, fluid and salt intake, physical counter-pressure manoeuvres (leg crossing, hand gripping).",
        "- Orthostatic: review drugs, fluids, compression stockings, fludrocortisone or midodrine.",
        "- Cardiac: treat the cause (pacemaker, ICD, valve replacement, ablation).",
        "- Driving advice according to local regulations.",
      ],
    },
  ],

  "aortic-dissection": [
    {
      id: "definition",
      heading: "Definition",
      body: ["A tear in the aortic intima allowing blood to split the media, creating a false lumen. Stanford type A involves the ascending aorta (surgical emergency); type B involves only the descending aorta (usually medical or endovascular). Untreated type A mortality rises 1 to 2% per hour early on."],
    },
    {
      id: "aetiology",
      heading: "Risk factors",
      body: ["Hypertension (the main factor), connective tissue disorders (Marfan, Ehlers-Danlos, Loeys-Dietz), bicuspid aortic valve, coarctation, cocaine, pregnancy, trauma, previous cardiac surgery, aortic aneurysm, Turner syndrome."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Sudden severe chest or back pain, often tearing or ripping, maximal at onset, may migrate.",
        "- Pulse deficit or a blood pressure difference over 20 mmHg between arms.",
        "- Early diastolic murmur (aortic regurgitation), syncope, stroke, paraplegia, limb ischaemia, abdominal pain (mesenteric ischaemia), tamponade, inferior MI (right coronary involvement).",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- CT angiography of the aorta (diagnostic in stable patients).",
        "- Transoesophageal echocardiography if unstable; bedside echo for tamponade and aortic regurgitation.",
        "- ECG (may show ischaemia), chest X-ray (widened mediastinum, often normal), D-dimer (a negative result in low-risk patients makes dissection unlikely), cross-match.",
        "- Aortic dissection detection risk score (ADD-RS) helps stratify.",
      ],
    },
    {
      id: "management",
      heading: "Management (ESC 2024 aortic guidelines)",
      body: [
        "- Analgesia (IV opioids).",
        "- Reduce heart rate and blood pressure: IV beta-blocker (labetalol or esmolol) to heart rate around 60 and systolic 100 to 120 mmHg; add a vasodilator after beta-blockade if needed.",
        "- Withhold antiplatelets and anticoagulants until dissection is excluded.",
        "- Type A: emergency cardiothoracic surgery.",
        "- Type B: medical therapy; thoracic endovascular aortic repair (TEVAR) for complications (malperfusion, rupture, refractory pain or hypertension).",
        "- Lifelong BP control and imaging surveillance; screen relatives if a genetic cause is suspected.",
      ],
    },
  ],

  "pulmonary-hypertension": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Mean pulmonary arterial pressure over 20 mmHg at rest on right heart catheterisation (ESC/ERS 2022). It causes progressive right heart strain and failure."],
    },
    {
      id: "classification",
      heading: "Classification (WHO groups)",
      body: [
        "- Group 1: pulmonary arterial hypertension (idiopathic, heritable, drugs, connective tissue disease such as systemic sclerosis, HIV, portal hypertension, congenital heart disease with shunts).",
        "- Group 2: left heart disease (the most common).",
        "- Group 3: lung disease and hypoxia (COPD, ILD, sleep apnoea).",
        "- Group 4: chronic thromboembolic pulmonary hypertension (CTEPH).",
        "- Group 5: unclear or multifactorial (haemolytic anaemias such as thalassaemia, sarcoidosis, myeloproliferative disorders).",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: ["- Progressive exertional breathlessness, fatigue, chest pain, syncope on exertion.", "- Loud pulmonary second sound, right ventricular heave, raised JVP with giant v waves (tricuspid regurgitation), peripheral oedema, hepatomegaly."],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Echocardiography: estimated pulmonary pressure, right ventricular size and function; look for left heart disease.",
        "- ECG (right axis deviation, RV hypertrophy), chest X-ray (enlarged pulmonary arteries), BNP.",
        "- Lung function, high-resolution CT, V/Q scan (to exclude CTEPH), autoimmune screen, HIV, liver tests.",
        "- Right heart catheterisation confirms the diagnosis and tests vasoreactivity.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Treat the underlying cause (left heart failure, lung disease, oxygen for hypoxia, CPAP for sleep apnoea).",
        "- Supportive: diuretics, oxygen, exercise rehabilitation, vaccinations, avoid pregnancy (high maternal mortality).",
        "- Group 1 in specialist centres: calcium channel blockers for vasoreactive patients; endothelin receptor antagonists (bosentan, ambrisentan), PDE-5 inhibitors (sildenafil), prostacyclin analogues; combination therapy.",
        "- CTEPH: lifelong anticoagulation, pulmonary endarterectomy, balloon angioplasty, riociguat.",
        "- Lung transplantation for advanced disease.",
      ],
    },
  ],

  "adult-congenital-heart-disease": [
    {
      id: "overview",
      heading: "Overview",
      body: ["Over 90% of children with congenital heart disease now survive to adulthood, so adults with repaired or unrepaired lesions are increasingly common. Many 'repaired' lesions are not cured and need lifelong specialist follow-up."],
    },
    {
      id: "lesions",
      heading: "Common lesions seen in adults",
      body: [
        "- Atrial septal defect: may present in adulthood with breathlessness, AF, or paradoxical embolism; device or surgical closure.",
        "- Ventricular septal defect: small defects may be left alone; endocarditis risk.",
        "- Bicuspid aortic valve: aortic stenosis or regurgitation and aortic dilatation.",
        "- Coarctation of the aorta: hypertension, radio-femoral delay; recurrent coarctation and aneurysm after repair.",
        "- Repaired tetralogy of Fallot: pulmonary regurgitation, right ventricular dilatation, arrhythmias, sudden death; pulmonary valve replacement.",
        "- Eisenmenger syndrome: reversal of a shunt due to severe pulmonary hypertension, causing cyanosis, clubbing and polycythaemia.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Problems in adulthood",
      body: ["- Arrhythmias (atrial flutter, AF, VT), heart failure, endocarditis, pulmonary hypertension, thromboembolism, residual lesions and reoperations, pregnancy risks, psychosocial issues."],
    },
    {
      id: "pregnancy",
      heading: "Pregnancy",
      body: ["Pre-pregnancy counselling with the modified WHO risk classification. Pregnancy is contraindicated (mWHO IV) in Eisenmenger syndrome and severe pulmonary arterial hypertension, severe systemic ventricular dysfunction, severe left heart obstruction, and Marfan with marked aortic dilatation. Offer fetal echocardiography (higher recurrence risk) and joint cardiac-obstetric care."],
    },
    {
      id: "management",
      heading: "Management principles (ESC 2020)",
      body: [
        "- Lifelong follow-up in an adult congenital heart disease service, with echo or MRI surveillance.",
        "- Endocarditis prevention: dental hygiene; antibiotic prophylaxis for high-risk lesions (prosthetic valves, previous endocarditis, unrepaired cyanotic disease, recent repairs with prosthetic material).",
        "- Eisenmenger: avoid dehydration, venesection only for hyperviscosity symptoms, iron replacement for deficiency, pulmonary vasodilators; avoid air in IV lines (paradoxical embolism).",
        "- Contraception advice (avoid oestrogen in cyanotic and high thrombotic risk), exercise and career guidance.",
      ],
    },
  ],

  bronchiectasis: [
    {
      id: "definition",
      heading: "Definition",
      body: ["Permanent abnormal dilatation of the bronchi with a cycle of infection, inflammation and airway damage, causing chronic productive cough and recurrent chest infections."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: [
        "- Post-infective: previous TB (a major cause in Sri Lanka), childhood pneumonia, measles, pertussis.",
        "- Immune deficiency (hypogammaglobulinaemia, HIV), allergic bronchopulmonary aspergillosis, cystic fibrosis, primary ciliary dyskinesia, rheumatoid arthritis and other connective tissue diseases, inflammatory bowel disease, aspiration, airway obstruction, COPD.",
        "- About 40% idiopathic.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: ["- Daily cough with large volumes of purulent sputum, haemoptysis, breathlessness, fatigue, recurrent exacerbations.", "- Coarse crackles, wheeze, clubbing."],
    },
    {
      id: "investigations",
      heading: "Investigations (BTS 2019)",
      body: [
        "- High-resolution CT chest: dilated bronchi larger than the adjacent artery (signet ring sign), lack of tapering, bronchial wall thickening.",
        "- Sputum culture (Haemophilus influenzae, Pseudomonas aeruginosa, NTM) and AFB.",
        "- Full blood count, immunoglobulins, Aspergillus serology and total IgE, spirometry.",
        "- Targeted tests: sweat test or CF genetics, ciliary studies, rheumatoid factor, HIV.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Airway clearance techniques taught by a physiotherapist (active cycle of breathing, oscillating devices), with nebulised hypertonic saline if needed.",
        "- Exercise and pulmonary rehabilitation; vaccination (influenza, pneumococcal).",
        "- Exacerbations: 14 days of antibiotics guided by previous sputum culture (amoxicillin, or ciprofloxacin for Pseudomonas).",
        "- Three or more exacerbations a year: long-term macrolide (azithromycin), or inhaled antibiotics for chronic Pseudomonas infection.",
        "- Treat the cause (immunoglobulin replacement, ABPA treatment).",
        "- Surgery for localised disease; bronchial artery embolisation for major haemoptysis.",
      ],
    },
  ],

  "interstitial-lung-disease": [
    {
      id: "definition",
      heading: "Definition",
      body: ["A group of diseases causing inflammation and fibrosis of the lung interstitium, with restrictive physiology and impaired gas transfer. Idiopathic pulmonary fibrosis (IPF) is the commonest and most serious idiopathic form."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: [
        "- Idiopathic: IPF (usual interstitial pneumonia pattern), non-specific interstitial pneumonia.",
        "- Connective tissue disease: systemic sclerosis, rheumatoid arthritis, myositis, SLE.",
        "- Exposures: hypersensitivity pneumonitis (birds, moulds), occupational (asbestosis, silicosis in quarry and gem-cutting workers), drugs (amiodarone, methotrexate, nitrofurantoin, bleomycin), radiation.",
        "- Sarcoidosis.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: ["- Progressive exertional breathlessness, dry cough.", "- Fine bibasal 'velcro' crackles, clubbing (IPF), signs of connective tissue disease.", "- Later: cyanosis, signs of pulmonary hypertension."],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- High-resolution CT: pattern (honeycombing and traction bronchiectasis at the bases in UIP).",
        "- Lung function: restrictive pattern (reduced FVC, normal or high FEV1/FVC), reduced transfer factor (DLCO); 6-minute walk test.",
        "- Autoimmune screen (ANA, RF, anti-CCP, myositis antibodies, ANCA), hypersensitivity pneumonitis panel.",
        "- Multidisciplinary team discussion; bronchoalveolar lavage or lung biopsy in selected cases.",
      ],
    },
    {
      id: "management",
      heading: "Management (NICE CG163)",
      body: [
        "- Remove exposures (birds, drugs, occupational).",
        "- IPF: antifibrotic drugs (pirfenidone or nintedanib) slow decline; avoid steroids.",
        "- Connective tissue and inflammatory ILD: immunosuppression (steroids, mycophenolate); nintedanib for progressive fibrosing ILD.",
        "- Supportive: oxygen for hypoxia, pulmonary rehabilitation, vaccinations, stop smoking, treat reflux, palliative care for breathlessness.",
        "- Lung transplantation for suitable patients.",
        "- Prognosis in IPF: median survival 3 to 5 years without treatment.",
      ],
    },
  ],

  "lung-cancer": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Malignancy arising from the bronchial epithelium. Non-small cell lung cancer (NSCLC: adenocarcinoma, squamous cell, large cell) is about 85%; small cell lung cancer (SCLC) is about 15% and spreads early. A leading cause of cancer death in Sri Lankan men."],
    },
    {
      id: "aetiology",
      heading: "Risk factors",
      body: ["- Smoking (cigarettes and beedi) causes most cases; passive smoking.", "- Occupational: asbestos, radon, silica, heavy metals; air pollution; previous lung disease (TB scars, COPD, fibrosis); family history.", "- Adenocarcinoma is the commonest type in never-smokers (often with EGFR mutations, more common in Asian populations)."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Persistent cough, haemoptysis, breathlessness, chest pain, weight loss, recurrent pneumonia, hoarseness (recurrent laryngeal nerve).",
        "- Clubbing, lymphadenopathy, pleural effusion, collapse.",
        "- Local spread: superior vena cava obstruction, Pancoast tumour (Horner's syndrome, arm pain), phrenic nerve palsy.",
        "- Paraneoplastic: SIADH and Cushing's (SCLC), hypercalcaemia (PTHrP; squamous), Lambert-Eaton syndrome, hypertrophic pulmonary osteoarthropathy.",
        "- Metastases: bone pain, brain (headache, seizures), liver, adrenals.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Chest X-ray (urgent if over 40 with suggestive symptoms), then contrast CT chest, liver and adrenals.",
        "- Tissue diagnosis: bronchoscopy, EBUS-guided node sampling, CT-guided biopsy, pleural fluid cytology.",
        "- Molecular testing in NSCLC (EGFR, ALK, ROS1, KRAS, PD-L1).",
        "- Staging: PET-CT, MRI brain; TNM.",
        "- Fitness: performance status, lung function.",
      ],
    },
    {
      id: "management",
      heading: "Management (NICE NG122)",
      body: [
        "- MDT decisions.",
        "- Early NSCLC: surgical resection (lobectomy) or stereotactic radiotherapy if unfit; adjuvant chemotherapy or targeted therapy.",
        "- Locally advanced: chemoradiotherapy followed by immunotherapy (durvalumab).",
        "- Advanced NSCLC: targeted therapy for driver mutations (osimertinib for EGFR, alectinib for ALK), immunotherapy (pembrolizumab) with or without chemotherapy.",
        "- SCLC: chemotherapy (platinum plus etoposide) with immunotherapy; radiotherapy for limited disease.",
        "- Palliative care early: symptom control, stenting for SVC obstruction (with steroids), pleural drainage, radiotherapy for bone pain.",
      ],
    },
    {
      id: "prevention",
      heading: "Prevention",
      body: ["Tobacco control (taxation, smoke-free laws, cessation services), occupational protection, and low-dose CT screening of high-risk smokers where programmes exist."],
    },
  ],

  sarcoidosis: [
    {
      id: "definition",
      heading: "Definition",
      body: ["A multisystem disease of unknown cause characterised by non-caseating granulomas, most often in the lungs and intrathoracic lymph nodes. In South Asia, distinguishing it from TB (caseating granulomas) is critical before starting steroids."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Often found incidentally on chest X-ray (bilateral hilar lymphadenopathy).",
        "- Respiratory: dry cough, breathlessness, chest discomfort.",
        "- Löfgren's syndrome: fever, erythema nodosum, bilateral hilar lymphadenopathy and arthralgia (good prognosis).",
        "- Skin: lupus pernio, plaques, nodules in scars.",
        "- Eyes: uveitis; parotid enlargement; lacrimal gland swelling.",
        "- Heart: heart block, arrhythmias, sudden death, cardiomyopathy.",
        "- Nervous system: facial palsy, meningitis, pituitary involvement.",
        "- Hypercalcaemia (granulomas make active vitamin D), kidney stones.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Chest X-ray staging (0 to IV); high-resolution CT.",
        "- Tissue biopsy (EBUS-guided lymph node sampling, skin, transbronchial biopsy) showing non-caseating granulomas, with AFB and TB culture to exclude TB.",
        "- Serum calcium, ACE (non-specific), kidney and liver function, urine calcium.",
        "- Lung function (restrictive, low transfer factor), ECG in all, eye examination, cardiac MRI or PET if cardiac symptoms.",
      ],
    },
    {
      id: "differentials",
      heading: "Differential diagnosis",
      body: ["TB (especially in Sri Lanka), lymphoma, fungal infection, hypersensitivity pneumonitis, berylliosis, metastatic cancer."],
    },
    {
      id: "management",
      heading: "Management (ERS 2021)",
      body: [
        "- Many cases remit without treatment (especially Löfgren's): observe.",
        "- Treat if organ-threatening (heart, eye, nervous system, kidney, hypercalcaemia) or significant symptoms or declining lung function: oral prednisolone 20 to 40 mg daily, tapered over 6 to 12 months.",
        "- Steroid-sparing agents: methotrexate, azathioprine; infliximab for refractory disease.",
        "- Cardiac sarcoid: immunosuppression and ICD as needed.",
        "- Bone protection on steroids; avoid vitamin D supplements if hypercalcaemic.",
      ],
    },
  ],

  "obstructive-sleep-apnoea": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Recurrent upper airway collapse during sleep causing apnoeas and hypopnoeas, oxygen desaturation and sleep fragmentation. Severity by apnoea-hypopnoea index (AHI): mild 5 to 14, moderate 15 to 30, severe over 30 events per hour."],
    },
    {
      id: "aetiology",
      heading: "Risk factors",
      body: ["Obesity (neck circumference over 43 cm in men), male sex, older age, retrognathia, enlarged tonsils (the main cause in children), alcohol and sedatives, hypothyroidism, acromegaly, smoking, nasal obstruction."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: ["- Loud snoring, witnessed apnoeas, choking awakenings, unrefreshing sleep, excessive daytime sleepiness, morning headache, poor concentration, nocturia.", "- Epworth Sleepiness Scale (over 10 suggests excessive sleepiness); STOP-BANG questionnaire for screening.", "- Associated: hypertension (often resistant), AF, heart failure, stroke, type 2 diabetes, road traffic crashes."],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Home respiratory polygraphy or overnight oximetry; full polysomnography if uncertain.", "- Thyroid function; check BP and glucose; ENT examination."],
    },
    {
      id: "management",
      heading: "Management (NICE NG202)",
      body: [
        "- Weight loss, avoid alcohol and sedatives in the evening, stop smoking, sleep on the side.",
        "- Continuous positive airway pressure (CPAP) for moderate to severe OSA, or mild OSA with symptoms.",
        "- Mandibular advancement devices for mild OSA or CPAP intolerance.",
        "- Surgery: tonsillectomy (especially children), nasal surgery, upper airway surgery in selected adults.",
        "- Advise sleepy drivers not to drive until symptoms are controlled; inform licensing authorities as required.",
      ],
    },
  ],

  "respiratory-failure-and-oxygen-therapy": [
    {
      id: "definition",
      heading: "Definition",
      body: [
        "- Type 1 (hypoxaemic) respiratory failure: PaO₂ under 8 kPa with normal or low PaCO₂. Caused by ventilation-perfusion mismatch (pneumonia, pulmonary oedema, PE, ARDS, asthma).",
        "- Type 2 (hypercapnic) respiratory failure: PaCO₂ over 6 kPa (with or without hypoxia). Caused by alveolar hypoventilation (COPD, neuromuscular disease such as GBS or myasthenia, chest wall deformity, obesity hypoventilation, sedative or opioid overdose, exhaustion in severe asthma).",
      ],
    },
    {
      id: "investigations",
      heading: "Assessment",
      body: [
        "- Arterial blood gas: pH, PaO₂, PaCO₂, bicarbonate, lactate. Acute type 2 failure shows acidosis with normal bicarbonate; chronic shows compensated pH with high bicarbonate.",
        "- Look for the cause: chest X-ray, ECG, bloods, peak flow, FVC in neuromuscular disease.",
      ],
    },
    {
      id: "oxygen",
      heading: "Oxygen therapy (BTS 2017)",
      body: [
        "- Prescribe oxygen with a target saturation: 94 to 98% for most acutely ill patients; 88 to 92% for those at risk of hypercapnic failure (COPD, obesity hypoventilation, neuromuscular disease, chest wall disease, cystic fibrosis) until a blood gas is available.",
        "- Critically ill (cardiac arrest, shock, sepsis, anaphylaxis, major trauma): high-flow oxygen 15 L/min via a reservoir mask initially.",
        "- Devices: nasal cannulae (1 to 4 L/min), simple face mask (5 to 10 L/min), Venturi masks (fixed 24 to 60%, best for controlled oxygen in COPD), reservoir mask (60 to 90%), high-flow nasal oxygen.",
        "- Avoid hyperoxia: excess oxygen can worsen hypercapnia in at-risk patients and is harmful in MI and stroke without hypoxia.",
        "- In paraquat poisoning, give oxygen only for marked hypoxia.",
      ],
    },
    {
      id: "management",
      heading: "Ventilatory support",
      body: [
        "- Treat the cause (bronchodilators, antibiotics, diuretics, naloxone).",
        "- Non-invasive ventilation (bilevel NIV) for acute hypercapnic respiratory failure with pH under 7.35 and PaCO₂ over 6.5 kPa despite optimal medical therapy (COPD exacerbation, obesity hypoventilation, neuromuscular disease); CPAP for cardiogenic pulmonary oedema and type 1 failure in selected cases.",
        "- Plan escalation in advance (is the patient for intubation if NIV fails?).",
        "- Invasive ventilation for failing NIV, reduced consciousness, inability to protect the airway, or severe hypoxia; lung-protective ventilation in ARDS (tidal volume 6 mL/kg ideal body weight, prone positioning).",
      ],
    },
    {
      id: "long-term",
      heading: "Long-term oxygen therapy",
      body: ["For stable COPD with PaO₂ under 7.3 kPa (or under 8 kPa with polycythaemia, pulmonary hypertension or peripheral oedema) on two readings 3 weeks apart, for at least 15 hours a day; not for active smokers (fire risk)."],
    },
  ],

  "hospital-acquired-pneumonia": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Pneumonia developing 48 hours or more after hospital admission that was not incubating at admission. Ventilator-associated pneumonia (VAP) develops 48 hours or more after intubation."],
    },
    {
      id: "aetiology",
      heading: "Causes and risk factors",
      body: [
        "- Early-onset (under 5 days): organisms similar to community-acquired pneumonia.",
        "- Late-onset and VAP: gram-negatives (Pseudomonas, Klebsiella, Acinetobacter, E. coli including ESBL and carbapenem-resistant strains), MRSA.",
        "- Risk factors: mechanical ventilation, aspiration (stroke, reduced consciousness, dysphagia), supine position, surgery, immunosuppression, recent antibiotics, older age.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: ["- New fever, purulent secretions, worsening oxygenation, rising white cell count or CRP, new infiltrate on chest X-ray.", "- Non-specific in the elderly: confusion, falls."],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Chest X-ray; sputum or endotracheal aspirate culture (bronchoalveolar lavage in ventilated patients); blood cultures; full blood count, CRP, kidney function, blood gas.", "- Review previous microbiology and local resistance patterns."],
    },
    {
      id: "management",
      heading: "Management (NICE NG139, IDSA 2016)",
      body: [
        "- Non-severe, low resistance risk: oral co-amoxiclav (or doxycycline or co-trimoxazole if allergic) for 5 days.",
        "- Severe or high resistance risk: IV broad-spectrum antibiotics guided by local antibiograms, such as piperacillin-tazobactam, ceftazidime or meropenem; add vancomycin or linezolid for MRSA risk.",
        "- De-escalate once cultures return; usually 5 to 7 days total.",
        "- Supportive care: oxygen, physiotherapy, fluids.",
      ],
    },
    {
      id: "prevention",
      heading: "Prevention",
      body: ["Hand hygiene, head-of-bed elevation (30 to 45°), daily sedation holds and weaning assessment, oral care, swallow screening after stroke, early mobilisation, antibiotic stewardship."],
    },
  ],

  "cystic-fibrosis": [
    {
      id: "definition",
      heading: "Definition",
      body: ["An autosomal recessive disease caused by mutations in the CFTR gene (commonest F508del), a chloride channel. Thick secretions affect the lungs, pancreas, liver, gut and reproductive tract. Less common in South Asians than in Europeans, but under-recognised."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Neonates: meconium ileus, prolonged jaundice.",
        "- Children: recurrent chest infections, chronic productive cough, failure to thrive, steatorrhoea (pancreatic insufficiency), rectal prolapse, nasal polyps, salty-tasting skin.",
        "- Adults: bronchiectasis, CF-related diabetes, liver disease, distal intestinal obstruction syndrome, male infertility (congenital absence of the vas deferens), osteoporosis.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Newborn screening (immunoreactive trypsinogen) where available.", "- Sweat chloride test: 60 mmol/L or more is diagnostic.", "- CFTR genetic testing.", "- Faecal elastase (pancreatic function), sputum cultures (Staph aureus, Pseudomonas, Burkholderia), lung function, CT chest."],
    },
    {
      id: "management",
      heading: "Management (NICE NG78)",
      body: [
        "- Specialist multidisciplinary CF centre care.",
        "- Airway clearance physiotherapy daily; mucolytics (dornase alfa, hypertonic saline); exercise.",
        "- Antibiotics: prompt treatment of exacerbations, eradication of Pseudomonas, long-term inhaled antibiotics and azithromycin.",
        "- CFTR modulators (elexacaftor-tezacaftor-ivacaftor) for eligible mutations transform outcomes, but cost limits access.",
        "- Nutrition: high-calorie diet, pancreatic enzyme replacement with meals, fat-soluble vitamins (A, D, E, K).",
        "- Screen for CF-related diabetes, liver disease and bone disease; lung transplantation for end-stage disease.",
        "- Infection control: separate patients to prevent cross-infection.",
      ],
    },
    {
      id: "prognosis",
      heading: "Prognosis",
      body: ["Median survival in high-income countries is now over 50 years and rising with modulators; outcomes are much worse where diagnosis is late and treatment limited. Genetic counselling: a 1 in 4 risk for each pregnancy when both parents are carriers."],
    },
  ],
};
