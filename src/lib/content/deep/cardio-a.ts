import type { ArticleSection } from "../types";

/** Core cardiology in full: ACS, heart failure, hypertension, AF, endocarditis, rheumatic fever. */
export const cardioA: Record<string, ArticleSection[]> = {
  "acute-coronary-syndrome": [
    {
      id: "definition",
      heading: "Definition",
      body: [
        "Acute coronary syndrome (ACS) covers the spectrum of acute myocardial ischaemia from a sudden fall in coronary blood flow:",
        "- ST-elevation myocardial infarction (STEMI): persistent ST elevation from complete coronary occlusion.",
        "- Non-ST-elevation myocardial infarction (NSTEMI): ischaemic symptoms with a rise and fall of high-sensitivity troponin, without persistent ST elevation.",
        "- Unstable angina: ischaemic symptoms at rest or rapidly worsening, with no troponin rise.",
      ],
    },
    {
      id: "epidemiology",
      heading: "Epidemiology",
      body: [
        "Ischaemic heart disease is the leading cause of death worldwide and in Sri Lanka. South Asians develop coronary disease earlier and with more diffuse disease, often with diabetes.",
      ],
    },
    {
      id: "aetiology",
      heading: "Aetiology and risk factors",
      body: [
        "Most ACS comes from rupture or erosion of an atherosclerotic plaque with thrombus on top.",
        "- Modifiable: smoking, diabetes, hypertension, dyslipidaemia, obesity, physical inactivity, psychosocial stress.",
        "- Non-modifiable: age, male sex, family history of premature coronary disease, South Asian ethnicity.",
        "Less common causes: coronary spasm, spontaneous coronary artery dissection (young women, peripartum), embolism, cocaine. Type 2 infarction is supply-demand mismatch (sepsis, anaemia, tachyarrhythmia) without plaque rupture.",
      ],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: [
        "A ruptured plaque exposes collagen and lipid core, activating platelets and the clotting cascade. A fully occlusive thrombus causes transmural ischaemia and ST elevation; a partly occlusive or intermittent thrombus causes subendocardial ischaemia (NSTEMI or unstable angina).",
        "Myocardial necrosis starts within 20 to 40 minutes of occlusion and spreads from endocardium to epicardium over hours: 'time is muscle'. This is why reperfusion is time-critical.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Central chest pain or pressure over 15 minutes, radiating to the arm, jaw or neck, with sweating, nausea and breathlessness.",
        "- Atypical presentations (breathlessness, epigastric pain, fatigue, confusion) are common in women, older adults and people with diabetes.",
        "- Examination is often normal. Look for shock, heart failure (crackles, raised JVP, third heart sound), new murmurs (mitral regurgitation, VSD) and arrhythmia.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- 12-lead ECG within 10 minutes of arrival, repeated if pain continues.",
        "- STEMI criteria: new ST elevation at the J point in two contiguous leads (at least 1 mm in most leads; larger thresholds in V2 and V3), or new left bundle branch block with a convincing story. Look for reciprocal ST depression and posterior MI (ST depression V1 to V3, confirm with V7 to V9).",
        "- High-sensitivity troponin at presentation and repeated per local 0/1-hour or 0/3-hour algorithm. A rise and fall above the 99th centile confirms infarction.",
        "- Full blood count, renal function, electrolytes, glucose, HbA1c, lipids.",
        "- Chest X-ray for heart failure or other causes; echocardiography for wall motion, ejection fraction and mechanical complications.",
      ],
    },
    {
      id: "differentials",
      heading: "Differential diagnosis",
      body: [
        "- Aortic dissection (tearing pain to the back, unequal arm pulses): never thrombolyse until considered.",
        "- Pulmonary embolism, pericarditis, myocarditis, tension pneumothorax.",
        "- Oesophageal rupture, peptic ulcer, biliary colic, pancreatitis.",
        "- Musculoskeletal pain, anxiety (diagnoses of exclusion).",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "Immediate:",
        "- Aspirin 300 mg loading dose.",
        "- Oxygen only if saturation is below 90%.",
        "- Sublingual or IV nitrate for pain, unless hypotensive or right ventricular infarction is suspected; IV morphine with an antiemetic for persistent pain.",
        "STEMI: reperfusion is the priority.",
        "- Primary PCI if it can be delivered within 120 minutes of diagnosis.",
        "- If not, fibrinolysis within 12 hours of symptom onset (streptokinase is still used widely in Sri Lanka; tenecteplase where available), then transfer for angiography. Check contraindications: previous haemorrhagic stroke, recent major surgery or bleeding, suspected dissection, uncontrolled hypertension.",
        "- Failed reperfusion (less than 50% ST resolution at 60 to 90 minutes) needs rescue PCI.",
        "NSTEMI and unstable angina:",
        "- Dual antiplatelet therapy (aspirin plus a P2Y12 inhibitor such as ticagrelor or clopidogrel) and anticoagulation (fondaparinux or low molecular weight heparin).",
        "- Risk-stratify (for example GRACE score). High-risk patients go for invasive angiography within 24 hours; very high risk (shock, ongoing pain, arrhythmia) immediately.",
        "Secondary prevention for all:",
        "- Dual antiplatelet therapy for 12 months, then aspirin long-term.",
        "- High-intensity statin (atorvastatin 80 mg).",
        "- Beta-blocker, ACE inhibitor (or ARB), and mineralocorticoid antagonist if the ejection fraction is reduced.",
        "- Stop smoking, cardiac rehabilitation, diet, exercise, diabetes and blood pressure control.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: [
        "- Early: ventricular fibrillation and other arrhythmias, heart block (especially inferior MI), cardiogenic shock, acute heart failure.",
        "- Mechanical (days 2 to 7): papillary muscle rupture with acute mitral regurgitation, ventricular septal rupture, free wall rupture with tamponade.",
        "- Later: left ventricular aneurysm, mural thrombus with embolism, Dressler syndrome (pericarditis weeks later), depression.",
      ],
    },
    {
      id: "prognosis",
      heading: "Prognosis",
      body: [
        "Outcome depends on infarct size, ejection fraction, time to reperfusion and complications. Secondary prevention markedly reduces recurrence and death.",
      ],
    },
  ],

  "heart-failure": [
    {
      id: "definition",
      heading: "Definition",
      body: [
        "Heart failure is a clinical syndrome of symptoms (breathlessness, fatigue, ankle swelling) and signs caused by a structural or functional cardiac abnormality, with raised filling pressures or low cardiac output.",
        "It is classified by left ventricular ejection fraction (LVEF): reduced (HFrEF, 40% or less), mildly reduced (HFmrEF, 41 to 49%), and preserved (HFpEF, 50% or more).",
      ],
    },
    {
      id: "epidemiology",
      heading: "Epidemiology",
      body: ["Prevalence rises steeply with age. It is a leading cause of hospital admission in older adults, with high readmission and mortality."],
    },
    {
      id: "aetiology",
      heading: "Aetiology",
      body: [
        "- Ischaemic heart disease (the commonest cause).",
        "- Hypertension.",
        "- Valvular disease, including rheumatic heart disease in Sri Lanka.",
        "- Cardiomyopathies: dilated, hypertrophic, peripartum, alcohol-related.",
        "- Arrhythmias (AF), myocarditis, thyroid disease, anaemia, chemotherapy.",
        "Precipitants of decompensation: ischaemia, arrhythmia, infection, non-adherence, excess salt or fluid, NSAIDs, uncontrolled blood pressure, kidney injury.",
      ],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: [
        "Falling cardiac output activates the sympathetic nervous system and the renin-angiotensin-aldosterone system. In the short term these support pressure; in the long term they cause salt and water retention, vasoconstriction and remodelling of the ventricle, which worsens failure.",
        "Most effective drug treatment blocks these neurohormonal loops. Natriuretic peptides (BNP) are released from stretched myocardium and are used as a diagnostic marker.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Symptoms: exertional breathlessness, orthopnoea, paroxysmal nocturnal dyspnoea, fatigue, ankle swelling, nocturnal cough.",
        "- Signs: tachycardia, raised JVP, displaced apex beat, third heart sound, bibasal crackles, pleural effusions, pitting oedema, hepatomegaly, ascites.",
        "- NYHA class I to IV describes symptom severity and guides treatment.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- NT-proBNP: a normal level makes heart failure unlikely. Raised levels need echocardiography (urgently when very high).",
        "- Echocardiography: ejection fraction, valves, wall motion, filling pressures.",
        "- ECG (ischaemia, AF, LVH, bundle branch block) and chest X-ray (cardiomegaly, upper lobe diversion, Kerley B lines, effusions, bat-wing oedema).",
        "- Bloods: full blood count, renal function, electrolytes, liver tests, thyroid, glucose, lipids, iron studies.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "Acute decompensated heart failure:",
        "- Sit up, oxygen if saturation is under 94%, IV furosemide (at least the usual oral dose), monitor weight, fluid balance and renal function.",
        "- IV nitrate if blood pressure allows; CPAP for pulmonary oedema with respiratory distress.",
        "- Treat the trigger. Cardiogenic shock needs inotropes and specialist care.",
        "Chronic HFrEF: the four pillars, each reducing mortality, started early and titrated:",
        "- ACE inhibitor, ARB or sacubitril-valsartan (ARNI).",
        "- Beta-blocker licensed for heart failure (bisoprolol, carvedilol, metoprolol succinate).",
        "- Mineralocorticoid receptor antagonist (spironolactone or eplerenone).",
        "- SGLT2 inhibitor (dapagliflozin or empagliflozin).",
        "Plus loop diuretics for congestion, IV iron for iron deficiency, and devices (ICD, cardiac resynchronisation therapy) for selected patients.",
        "HFpEF: diuretics for congestion, SGLT2 inhibitor, and treatment of hypertension, AF and other comorbidities.",
        "Everyone: salt restraint, daily weights, exercise rehabilitation, vaccination, avoid NSAIDs, and palliative care in advanced disease.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Arrhythmias and sudden death, cardiorenal syndrome, hyperkalaemia from treatment, thromboembolism, cachexia, depression."],
    },
    {
      id: "prognosis",
      heading: "Prognosis",
      body: ["Mortality is high: roughly half of patients die within 5 years of diagnosis, though modern treatment has improved this substantially for HFrEF."],
    },
  ],

  hypertension: [
    {
      id: "definition",
      heading: "Definition",
      body: [
        "Persistently raised arterial blood pressure. NICE defines stage 1 hypertension as clinic BP of 140/90 mmHg or more with ambulatory or home average of 135/85 or more; stage 2 as clinic 160/100 or more with ambulatory 150/95 or more; severe as clinic systolic 180 or diastolic 120 or more.",
      ],
    },
    {
      id: "epidemiology",
      heading: "Epidemiology",
      body: ["About a quarter to a third of adults in Sri Lanka have hypertension, and many are undiagnosed. It is the leading modifiable risk factor for stroke and a major one for heart and kidney disease."],
    },
    {
      id: "aetiology",
      heading: "Aetiology",
      body: [
        "- Primary (essential) hypertension in about 90%: age, genetics, salt, obesity, alcohol, inactivity.",
        "- Secondary causes (suspect in under-40s, resistant or sudden hypertension): kidney disease, renal artery stenosis, primary aldosteronism (low potassium), phaeochromocytoma, Cushing's syndrome, thyroid disease, coarctation, obstructive sleep apnoea, drugs (NSAIDs, steroids, oral contraceptives).",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features and target organ damage",
      body: [
        "Usually no symptoms. Look for target organ damage:",
        "- Heart: left ventricular hypertrophy, heart failure, coronary disease.",
        "- Brain: stroke, TIA, vascular dementia.",
        "- Kidney: albuminuria, falling eGFR.",
        "- Eyes: hypertensive retinopathy (arteriolar narrowing, AV nipping, haemorrhages, exudates, papilloedema).",
        "Hypertensive emergency: severe BP with acute organ damage (encephalopathy, papilloedema, acute kidney injury, pulmonary oedema, dissection).",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Confirm with ambulatory or home BP monitoring before diagnosing (except severe hypertension with organ damage).",
        "- Urine albumin:creatinine ratio and dipstick for blood.",
        "- Blood: creatinine and eGFR, electrolytes, HbA1c, lipids.",
        "- 12-lead ECG; fundoscopy.",
        "- Assess overall cardiovascular risk.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "Lifestyle for everyone: salt under 6 g a day, weight loss, exercise, less alcohol, stop smoking, a diet rich in fruit and vegetables.",
        "Drug treatment (NICE stepwise approach):",
        "- Step 1: ACE inhibitor or ARB if under 55 or with type 2 diabetes; calcium channel blocker if 55 or over or of Black African or African-Caribbean origin.",
        "- Step 2: add a calcium channel blocker or thiazide-like diuretic (or ACE inhibitor/ARB).",
        "- Step 3: ACE inhibitor/ARB plus calcium channel blocker plus thiazide-like diuretic.",
        "- Step 4 (resistant): check adherence and measurement, then add low-dose spironolactone if potassium is 4.5 mmol/L or less, or an alpha- or beta-blocker; seek specialist advice.",
        "Targets: under 140/90 clinic (under 135/85 home) for adults under 80; under 150/90 clinic for 80 and over.",
        "Hypertensive emergency: admit, lower BP gradually with IV agents (for example labetalol or nitrate), aiming for no more than a 25% fall in the first hour, except in aortic dissection.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Stroke, myocardial infarction, heart failure, chronic kidney disease, peripheral arterial disease, aortic aneurysm and dissection, retinopathy, dementia."],
    },
  ],

  "atrial-fibrillation": [
    {
      id: "definition",
      heading: "Definition",
      body: [
        "An irregularly irregular supraventricular tachyarrhythmia with no organised atrial activity. Classified as paroxysmal (stops within 7 days), persistent (over 7 days), long-standing persistent (over 1 year) and permanent (accepted, no rhythm control planned).",
      ],
    },
    {
      id: "epidemiology",
      heading: "Epidemiology",
      body: ["The commonest sustained arrhythmia; prevalence rises with age. It increases stroke risk about five-fold."],
    },
    {
      id: "aetiology",
      heading: "Aetiology",
      body: [
        "- Cardiac: hypertension, ischaemic heart disease, heart failure, valve disease (rheumatic mitral stenosis), cardiomyopathy, after cardiac surgery.",
        "- Non-cardiac: thyrotoxicosis, sepsis, pneumonia, pulmonary embolism, alcohol ('holiday heart'), obesity, sleep apnoea, electrolyte imbalance.",
      ],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: [
        "Ectopic triggers, mostly from the pulmonary veins, initiate chaotic re-entrant wavelets in the atria. Atrial stretch and fibrosis maintain it ('AF begets AF').",
        "Loss of atrial contraction lowers cardiac output, and blood stasis in the left atrial appendage forms thrombus that can embolise to the brain.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Palpitations, breathlessness, fatigue, chest pain, dizziness; often no symptoms.",
        "- Irregularly irregular pulse, pulse deficit (apex rate faster than radial).",
        "- Presentation may be a stroke or heart failure.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- 12-lead ECG: no P waves, irregularly irregular QRS, fibrillatory baseline. Ambulatory monitoring for paroxysmal AF.",
        "- Thyroid function, electrolytes, renal function (for anticoagulant dosing), full blood count.",
        "- Echocardiography for structural and valve disease.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "Haemodynamically unstable (shock, syncope, ischaemia, heart failure): emergency synchronised DC cardioversion.",
        "Stroke prevention:",
        "- Assess risk with CHA₂DS₂-VA (ESC 2024; CHA₂DS₂-VASc in older guidance). Anticoagulate at 2 or more, and consider at 1.",
        "- Prefer a DOAC (apixaban, rivaroxaban, edoxaban, dabigatran) over warfarin, except in moderate to severe mitral stenosis or mechanical valves, where warfarin is used.",
        "- Aspirin is not a substitute for anticoagulation.",
        "- Review bleeding risk and correct modifiable factors (blood pressure, alcohol, NSAIDs) rather than withholding anticoagulation.",
        "Rate control (most patients): beta-blocker or rate-limiting calcium channel blocker (diltiazem, verapamil; avoid in HFrEF); digoxin in sedentary patients or heart failure. Aim for resting heart rate under 110.",
        "Rhythm control: for new-onset AF, persistent symptoms or heart failure. Cardioversion (electrical or with flecainide or amiodarone) if onset is clearly under 48 hours or after 3 weeks of anticoagulation; catheter ablation for selected patients.",
        "Treat triggers and risk factors: blood pressure, weight, alcohol, sleep apnoea, thyroid disease.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Ischaemic stroke and systemic embolism, heart failure, tachycardia-induced cardiomyopathy, bleeding from anticoagulation, dementia."],
    },
  ],

  "infective-endocarditis": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Infection of the endocardial surface of the heart, usually the valves or prosthetic material, with formation of vegetations."],
    },
    {
      id: "epidemiology",
      heading: "Epidemiology and risk factors",
      body: [
        "- Prosthetic valves and intracardiac devices.",
        "- Previous endocarditis.",
        "- Rheumatic heart disease (important in South Asia) and congenital heart disease.",
        "- Injection drug use (right-sided, tricuspid valve).",
        "- Haemodialysis, central lines, poor dental hygiene, older degenerative valves.",
      ],
    },
    {
      id: "aetiology",
      heading: "Organisms",
      body: [
        "- Staphylococcus aureus: now the commonest overall; acute and destructive; drug users and healthcare-associated.",
        "- Viridans streptococci: subacute, after dental sources.",
        "- Enterococci: older patients, after genitourinary procedures.",
        "- Coagulase-negative staphylococci: prosthetic valves early after surgery.",
        "- Streptococcus gallolyticus (bovis): look for colorectal cancer.",
        "- Culture-negative: prior antibiotics, HACEK organisms, Coxiella, Bartonella, fungi.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "Fever plus a new or changed murmur is endocarditis until proven otherwise.",
        "- Systemic: fever, sweats, weight loss, fatigue.",
        "- Vascular: splinter haemorrhages, Janeway lesions (painless palm lesions), conjunctival haemorrhages, emboli to brain, spleen, kidney and limbs.",
        "- Immunological: Osler nodes (painful finger pulp nodules), Roth spots, glomerulonephritis (microscopic haematuria), splenomegaly, clubbing (subacute).",
        "- Heart failure from valve destruction.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Three sets of blood cultures from separate venepunctures before antibiotics.",
        "- Echocardiography: transthoracic first; transoesophageal for prosthetic valves, poor windows or suspected abscess.",
        "- Full blood count (anaemia), CRP, ESR, renal function, urinalysis for blood, ECG (a new long PR interval suggests aortic root abscess).",
        "- Modified Duke (ESC 2023) criteria combine major (typical organisms on blood culture, imaging evidence) and minor criteria (predisposition, fever, vascular and immunological signs).",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Managed by an endocarditis team (cardiology, microbiology, cardiac surgery).",
        "- Prolonged IV bactericidal antibiotics guided by culture, usually 4 to 6 weeks. Empirical native-valve therapy often combines a penicillin (amoxicillin or flucloxacillin) with gentamicin or uses vancomycin, per local guidance.",
        "- Surgery for heart failure from valve dysfunction, uncontrolled infection (abscess, persistent bacteraemia, fungi), or large vegetations with high embolic risk.",
        "- Prophylaxis: dental hygiene for all at risk; antibiotic prophylaxis before high-risk dental procedures for the highest-risk patients (prosthetic valve, previous endocarditis, some congenital heart disease), per ESC guidance.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Heart failure, perivalvular abscess and heart block, emboli (stroke, splenic and renal infarcts), mycotic aneurysms, glomerulonephritis and acute kidney injury."],
    },
    {
      id: "prognosis",
      heading: "Prognosis",
      body: ["In-hospital mortality is about 15 to 30%, higher with Staphylococcus aureus, prosthetic valves and heart failure."],
    },
  ],

  "rheumatic-fever-and-rheumatic-heart-disease": [
    {
      id: "definition",
      heading: "Definition",
      body: [
        "Acute rheumatic fever (ARF) is an immune-mediated inflammatory illness that follows group A streptococcal pharyngitis. Rheumatic heart disease (RHD) is the permanent valve damage that follows one or more attacks.",
      ],
    },
    {
      id: "epidemiology",
      heading: "Epidemiology",
      body: ["ARF peaks at 5 to 15 years of age. RHD remains a major cause of acquired heart disease in young people in South Asia, including Sri Lanka, linked to overcrowding and limited access to treatment for sore throat."],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: [
        "Antibodies and T cells against streptococcal M protein cross-react with host tissues (molecular mimicry), causing inflammation in the heart, joints, skin and brain.",
        "Carditis is a pancarditis, but lasting damage is to the valves: the mitral valve most often, then the aortic valve. Repeated attacks cause fibrosis, fusion of commissures and stenosis.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features: revised Jones criteria",
      body: [
        "Evidence of preceding group A streptococcal infection plus 2 major, or 1 major and 2 minor criteria (for a first episode). Criteria differ slightly for low- and moderate-to-high-risk populations.",
        "Major:",
        "- Carditis (clinical or on echocardiography)",
        "- Arthritis (migratory polyarthritis of large joints; polyarthralgia or monoarthritis also count in high-risk populations)",
        "- Sydenham chorea",
        "- Erythema marginatum",
        "- Subcutaneous nodules",
        "Minor: fever, raised ESR or CRP, prolonged PR interval, polyarthralgia (or monoarthralgia in high-risk populations).",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Evidence of streptococcal infection: raised or rising ASOT or anti-DNase B, positive throat culture or rapid antigen test.",
        "- ESR and CRP; ECG for PR prolongation.",
        "- Echocardiography for every suspected case: it detects subclinical carditis and valve regurgitation.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Eradicate streptococcus: penicillin (oral penicillin V for 10 days or a single IM benzathine benzylpenicillin).",
        "- Arthritis and fever: aspirin or NSAIDs (naproxen).",
        "- Severe carditis with heart failure: heart failure treatment; corticosteroids are sometimes used.",
        "- Chorea: usually self-limiting; medication for severe cases.",
        "- Secondary prophylaxis: benzathine penicillin G every 3 to 4 weeks, for at least 10 years after the last attack or until age 21 (longer with significant carditis, often to 40 or lifelong).",
        "Established RHD: heart failure and AF treatment (warfarin for AF with mitral stenosis), percutaneous balloon mitral valvotomy or valve surgery when indicated, endocarditis prevention and pregnancy planning.",
      ],
    },
    {
      id: "prevention",
      heading: "Prevention",
      body: ["Primary prevention is prompt penicillin treatment of streptococcal sore throat in children. Secondary prophylaxis prevents recurrences and progression of valve disease."],
    },
  ],
};
