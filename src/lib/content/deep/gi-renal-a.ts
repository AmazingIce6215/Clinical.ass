import type { ArticleSection } from "../types";

/** Core gastroenterology, hepatology and nephrology in full. */
export const giRenalA: Record<string, ArticleSection[]> = {
  "upper-gi-bleed": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Bleeding from the gastrointestinal tract proximal to the ligament of Treitz, presenting with haematemesis, coffee-ground vomit or melaena."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: [
        "- Peptic ulcer disease (the commonest): Helicobacter pylori, NSAIDs, aspirin.",
        "- Oesophageal and gastric varices from portal hypertension.",
        "- Oesophagitis, gastritis and duodenitis.",
        "- Mallory-Weiss tear after retching.",
        "- Upper GI cancer, angiodysplasia, Dieulafoy lesion.",
        "Risk is increased by anticoagulants, antiplatelets, SSRIs and steroids combined with NSAIDs.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Haematemesis, melaena (black tarry stool), or fresh rectal blood with shock in a brisk upper bleed.",
        "- Shock: tachycardia, hypotension, postural drop, cool peripheries, reduced urine output.",
        "- Clues to cause: NSAID use, dyspepsia, alcohol and stigmata of chronic liver disease, weight loss.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Full blood count (haemoglobin may be normal early), urea (raised out of proportion to creatinine from digested blood), creatinine, liver tests, clotting, group and cross-match.",
        "- Glasgow-Blatchford score at first assessment: patients scoring 0 may be managed as outpatients.",
        "- Rockall score after endoscopy for rebleeding and mortality risk.",
        "- Endoscopy within 24 hours of admission; immediately after resuscitation if unstable.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "Resuscitate: two large-bore cannulae, fluid boluses, and blood transfusion with a restrictive threshold (usually haemoglobin under 70 g/L, or 80 g/L with heart disease) unless massively bleeding. Activate the major haemorrhage protocol when needed.",
        "Correct clotting: platelets if under 50 × 10⁹/L and actively bleeding, prothrombin complex concentrate for warfarin; specialist advice for DOACs.",
        "Non-variceal bleeding:",
        "- Endoscopic therapy (adrenaline injection plus a mechanical method such as clips, or thermal coagulation).",
        "- PPI after endoscopy (not before) for patients with high-risk stigmata.",
        "- If rebleeding: repeat endoscopy, then interventional radiology or surgery.",
        "- Test and treat H. pylori; stop NSAIDs.",
        "Variceal bleeding:",
        "- Terlipressin and prophylactic antibiotics (for example ceftriaxone) at presentation.",
        "- Band ligation for oesophageal varices; cyanoacrylate injection for gastric varices.",
        "- Balloon tamponade as a bridge; TIPS if bleeding is uncontrolled.",
        "- Secondary prevention: non-selective beta-blocker (propranolol or carvedilol) plus repeated banding.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Hypovolaemic shock, rebleeding, aspiration, hepatic encephalopathy in cirrhosis, acute kidney injury, transfusion reactions."],
    },
  ],

  "chronic-liver-disease-and-cirrhosis": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Cirrhosis is the end stage of chronic liver injury: diffuse fibrosis with regenerating nodules that distort liver architecture, causing portal hypertension and liver failure. It is 'compensated' until ascites, variceal bleeding, encephalopathy or jaundice appear."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: [
        "- Alcohol-related liver disease.",
        "- Metabolic dysfunction-associated steatotic liver disease (fatty liver with obesity and diabetes).",
        "- Chronic hepatitis B and C.",
        "- Autoimmune hepatitis, primary biliary cholangitis, primary sclerosing cholangitis.",
        "- Haemochromatosis, Wilson's disease (young patients), alpha-1 antitrypsin deficiency.",
        "- Drugs (methotrexate), Budd-Chiari syndrome, cryptogenic.",
      ],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: [
        "Persistent injury activates hepatic stellate cells, which lay down collagen. Fibrosis and nodules raise resistance to portal flow, causing portal hypertension with varices, splenomegaly and ascites.",
        "Splanchnic vasodilation lowers effective circulating volume, activating the renin-angiotensin system and causing salt and water retention, and in time hepatorenal syndrome.",
        "Loss of hepatocyte function lowers albumin and clotting factors and impairs clearance of bilirubin and ammonia.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Often silent until decompensation; fatigue, anorexia, weight loss, muscle wasting.",
        "- Stigmata: palmar erythema, spider naevi, gynaecomastia, testicular atrophy, Dupuytren's contracture, leuconychia, clubbing, caput medusae, splenomegaly.",
        "- Decompensation: jaundice, ascites, variceal bleeding, encephalopathy (asterixis, confusion).",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Liver tests, albumin, bilirubin, INR, full blood count (low platelets from hypersplenism), renal function and sodium.",
        "- Cause screen: hepatitis B and C serology, autoantibodies and immunoglobulins, ferritin and transferrin saturation, caeruloplasmin (under 40s), alpha-1 antitrypsin, lipids and HbA1c.",
        "- Ultrasound with Doppler: nodular liver, splenomegaly, ascites, portal vein thrombosis, focal lesions.",
        "- Transient elastography to measure stiffness; biopsy only when the cause is unclear.",
        "- Severity: Child-Pugh (bilirubin, albumin, INR, ascites, encephalopathy) and MELD scores.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Treat the cause: stop alcohol, antivirals for hepatitis B or C, weight loss for fatty liver, immunosuppression for autoimmune hepatitis.",
        "- Nutrition: adequate protein and calories, late-evening snack; avoid protein restriction.",
        "- Surveillance: ultrasound for hepatocellular carcinoma every 6 months; endoscopy for varices (or non-selective beta-blocker).",
        "- Vaccinate against hepatitis A and B, influenza and pneumococcus.",
        "- Avoid NSAIDs, sedatives and aminoglycosides; adjust drug doses.",
        "- Manage complications as in the ascites, encephalopathy and upper GI bleeding articles.",
        "- Refer for transplant assessment when decompensated or MELD is high.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Ascites and spontaneous bacterial peritonitis, variceal bleeding, hepatic encephalopathy, hepatorenal syndrome, hepatocellular carcinoma, hyponatraemia, sarcopenia, portal vein thrombosis, infections."],
    },
  ],

  "viral-hepatitis": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Liver inflammation caused by the hepatotropic viruses A to E. A and E spread by the faecal-oral route and cause acute illness; B, C and D spread through blood and body fluids and can become chronic."],
    },
    {
      id: "aetiology",
      heading: "The five viruses",
      body: [
        "- Hepatitis A: contaminated food and water; outbreaks; self-limiting; vaccine available.",
        "- Hepatitis B: blood, sex, mother-to-child (the main route in endemic areas); chronic in about 90% infected at birth but under 5% of adults. Vaccine in the Sri Lankan EPI schedule.",
        "- Hepatitis C: blood (unsafe injections, transfusion before screening, injecting drug use); chronic in most; curable with antivirals.",
        "- Hepatitis D: only with hepatitis B; makes disease more severe.",
        "- Hepatitis E: faecal-oral (waterborne outbreaks) or undercooked pork; severe in pregnancy (third trimester).",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Prodrome: fever, malaise, anorexia, nausea, right upper quadrant discomfort, aversion to smoking.",
        "- Then jaundice, dark urine, pale stools; tender hepatomegaly.",
        "- Many infections (especially in children and with hepatitis C) cause no symptoms.",
        "- Chronic hepatitis is often silent until cirrhosis or liver cancer.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Very high transaminases (often over 1,000 IU/L) in acute hepatitis; bilirubin; INR to judge severity.",
        "- Hepatitis A IgM; hepatitis E IgM.",
        "- Hepatitis B: HBsAg (infection), anti-HBc IgM (acute), HBeAg and HBV DNA (replication), anti-HBs (immunity from vaccine or recovery).",
        "- Hepatitis C: antibody, then HCV RNA to confirm current infection.",
        "- Ultrasound to exclude obstruction; elastography for fibrosis in chronic disease.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Acute hepatitis: supportive; avoid alcohol and hepatotoxic drugs; check INR and mental state for liver failure.",
        "- Chronic hepatitis B: treat (tenofovir or entecavir, usually long-term) according to HBV DNA, ALT and fibrosis; all with cirrhosis are treated. Monitor for liver cancer.",
        "- Hepatitis C: pan-genotypic direct-acting antivirals (for example sofosbuvir plus velpatasvir for 12 weeks) cure over 95%.",
        "- Prevention: hepatitis B vaccine for infants (birth dose where possible) and at-risk adults; screening of pregnant women and blood donors; vaccine plus immunoglobulin for babies of HBsAg-positive mothers; safe water and sanitation for A and E.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Acute liver failure, chronic hepatitis, cirrhosis, hepatocellular carcinoma, extrahepatic disease (glomerulonephritis, polyarteritis nodosa with B; cryoglobulinaemia with C)."],
    },
  ],

  "acute-liver-failure": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Severe acute liver injury with encephalopathy and coagulopathy (INR 1.5 or more) in a patient without pre-existing cirrhosis, usually within 26 weeks of onset."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: [
        "- Paracetamol overdose (a leading cause in many countries).",
        "- Viral hepatitis: A, B, E (especially in pregnancy); herpes viruses.",
        "- Dengue (expanded dengue syndrome) and leptospirosis in Sri Lanka.",
        "- Drug-induced: anti-TB drugs, antiepileptics, herbal remedies.",
        "- Mushroom poisoning, Wilson's disease, autoimmune hepatitis, Budd-Chiari, acute fatty liver of pregnancy and HELLP, ischaemic hepatitis.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Jaundice, nausea, malaise, then confusion progressing to coma.",
        "- Bleeding, hypoglycaemia, infection, hypotension, acute kidney injury.",
        "- Cerebral oedema with raised intracranial pressure in hyperacute cases.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- INR or prothrombin time (the best marker of synthetic function), bilirubin, transaminases, glucose (hourly in severe cases), lactate, arterial blood gas, ammonia, creatinine, phosphate.",
        "- Cause screen: paracetamol level, viral serology, autoimmune screen, caeruloplasmin, pregnancy test, ultrasound with Doppler.",
        "- King's College criteria identify those who need transplantation (for paracetamol: arterial pH under 7.3 after resuscitation, or INR over 6.5 with creatinine over 300 µmol/L and grade 3 to 4 encephalopathy).",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Discuss early with a liver unit; ICU care for encephalopathy grade 3 or more.",
        "- N-acetylcysteine for paracetamol, and also considered in non-paracetamol early disease.",
        "- Glucose infusion to prevent hypoglycaemia; careful fluids, vasopressors for hypotension.",
        "- Avoid sedatives; protect the airway in deep coma; measures against raised intracranial pressure.",
        "- Do not correct INR routinely: it is a prognostic marker. Give products for bleeding or procedures.",
        "- Treat infection early; renal replacement therapy for kidney injury.",
        "- Emergency liver transplantation for patients who meet criteria.",
      ],
    },
    {
      id: "prognosis",
      heading: "Prognosis",
      body: ["Survival without transplant is best with paracetamol and hepatitis A, and worst with idiosyncratic drug reactions and subacute presentations."],
    },
  ],

  "peptic-ulcer-disease": [
    {
      id: "definition",
      heading: "Definition",
      body: ["A break in the mucosa of the stomach or duodenum extending through the muscularis mucosae, caused by acid and pepsin when mucosal defences fail."],
    },
    {
      id: "aetiology",
      heading: "Aetiology",
      body: [
        "- Helicobacter pylori infection (most duodenal and many gastric ulcers).",
        "- NSAIDs and aspirin, especially with steroids, anticoagulants or SSRIs.",
        "- Smoking, physiological stress (ICU), Zollinger-Ellison syndrome (gastrinoma; multiple or unusual ulcers).",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Epigastric pain: duodenal ulcer pain is classically eased by eating and wakes the patient at night; gastric ulcer pain is worse with food.",
        "- Bloating, nausea, early satiety.",
        "- Complications may be the first presentation: bleeding, perforation (sudden severe pain, peritonism), gastric outlet obstruction (projectile vomiting, succussion splash).",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Urgent endoscopy for alarm features: age 55 or over with weight loss, dysphagia, upper abdominal mass, anaemia, GI bleeding, persistent vomiting.",
        "- H. pylori testing: urea breath test or stool antigen (stop PPI for 2 weeks and antibiotics for 4 weeks before), or rapid urease test on biopsy.",
        "- Gastric ulcers are biopsied and re-scoped after treatment to confirm healing and exclude cancer.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Stop NSAIDs where possible; if they must continue, add a PPI.",
        "- H. pylori eradication: triple therapy for 14 days (PPI plus two antibiotics such as amoxicillin with clarithromycin or metronidazole), or bismuth quadruple therapy, chosen by local resistance. Confirm eradication with a breath or stool test.",
        "- PPI for 4 to 8 weeks to heal the ulcer.",
        "- Bleeding ulcers: see upper GI bleeding. Perforation: resuscitation and surgery (or conservative care in selected cases).",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Haemorrhage, perforation, gastric outlet obstruction, and (with H. pylori) gastric cancer and MALT lymphoma."],
    },
  ],

  "acute-kidney-injury": [
    {
      id: "definition",
      heading: "Definition (KDIGO)",
      body: [
        "Any of:",
        "- Rise in creatinine of 26.5 µmol/L or more within 48 hours",
        "- Rise to 1.5 times baseline or more within 7 days",
        "- Urine output under 0.5 mL/kg/h for more than 6 hours",
        "Staged 1 to 3 by the size of the creatinine rise or fall in urine output.",
      ],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: [
        "Pre-renal (most common): hypovolaemia (vomiting, diarrhoea, bleeding), sepsis, heart failure, cirrhosis, drugs that impair autoregulation (ACE inhibitors, ARBs, NSAIDs, diuretics).",
        "Intrinsic renal:",
        "- Acute tubular necrosis from prolonged hypoperfusion or toxins (aminoglycosides, contrast, rhabdomyolysis, snake venom, leptospirosis).",
        "- Glomerulonephritis, acute interstitial nephritis (drugs, infection), vasculitis.",
        "Post-renal: obstruction from prostate enlargement, stones, tumours, blocked catheter.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Often found on blood tests. Reduced urine output, fluid overload or dehydration.",
        "- Uraemic features: nausea, confusion, pericarditis, asterixis.",
        "- Look for the cause: fluid status, sepsis, drug history, palpable bladder, rash or arthritis (vasculitis), muscle tenderness.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Creatinine, urea, potassium, bicarbonate (venous gas), calcium, phosphate; compare with baseline.",
        "- Urine dipstick before catheterisation: blood and protein suggest glomerular disease; send urine PCR and microscopy.",
        "- Renal tract ultrasound within 24 hours if obstruction or no clear cause.",
        "- Extra tests when suspected: CK, ANCA, anti-GBM, ANA, complement, immunoglobulins and serum free light chains, blood film for haemolysis, leptospirosis and dengue tests.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Assess and correct fluid status; give IV fluid boluses if hypovolaemic and reassess; avoid overload.",
        "- Treat sepsis and the underlying cause; relieve obstruction (catheter, nephrostomy).",
        "- Stop or hold nephrotoxic and risky drugs (NSAIDs, ACE inhibitors, ARBs, diuretics, metformin, aminoglycosides) and adjust doses (the 'sick day' rules).",
        "- Monitor urine output, daily weights, fluid balance and daily bloods.",
        "- Treat hyperkalaemia and acidosis.",
        "- Refer to nephrology for intrinsic renal disease, stage 3, or failing to improve. Indications for dialysis: refractory hyperkalaemia, acidosis or pulmonary oedema, uraemic complications, dialysable toxins.",
      ],
    },
    {
      id: "prognosis",
      heading: "Prognosis",
      body: ["Most pre-renal AKI recovers with prompt treatment. AKI raises the risk of later chronic kidney disease and death, so follow up kidney function after discharge."],
    },
  ],

  "chronic-kidney-disease": [
    {
      id: "definition",
      heading: "Definition",
      body: [
        "Abnormal kidney structure or function for more than 3 months with health implications: eGFR under 60 mL/min/1.73m², or markers of damage such as albuminuria (ACR 3 mg/mmol or more), haematuria or structural abnormality.",
        "Staged by eGFR (G1 to G5) and albuminuria (A1 to A3).",
      ],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: [
        "- Diabetes (the commonest cause worldwide) and hypertension.",
        "- Chronic kidney disease of unknown aetiology (CKDu) in Sri Lanka's dry-zone farming communities.",
        "- Glomerulonephritis, polycystic kidney disease, obstructive uropathy, reflux nephropathy, recurrent stones, drugs (NSAIDs, lithium).",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Usually silent until advanced. Later: fatigue, pruritus, nausea, anorexia, oedema, breathlessness, nocturia, restless legs.",
        "- Hypertension, pallor (anaemia), uraemic frost and pericardial rub in end-stage disease.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- eGFR (repeat to confirm chronicity), urine albumin:creatinine ratio, urine dipstick for haematuria.",
        "- Full blood count, electrolytes, bicarbonate, calcium, phosphate, PTH, vitamin D, lipids, HbA1c.",
        "- Renal ultrasound: small kidneys suggest chronic disease; asymmetry, cysts and obstruction.",
        "- Further tests for suspected glomerular disease.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "Slow progression and reduce cardiovascular risk:",
        "- Blood pressure control (ACE inhibitor or ARB at maximum tolerated dose if albuminuria is present).",
        "- SGLT2 inhibitor for most patients with CKD and albuminuria or diabetes, per KDIGO 2024.",
        "- Statin for cardiovascular risk; glucose control in diabetes; stop smoking.",
        "- Avoid nephrotoxins; adjust drug doses for eGFR.",
        "Treat complications:",
        "- Anaemia: check iron and replace, then erythropoiesis-stimulating agents.",
        "- Mineral and bone disorder: phosphate restriction and binders, vitamin D.",
        "- Acidosis: sodium bicarbonate; hyperkalaemia: diet and binders.",
        "- Fluid overload: diuretics, salt restriction.",
        "Plan ahead for end-stage disease: education, fistula formation, dialysis, transplantation, or conservative care.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Cardiovascular disease (the main cause of death), anaemia, bone disease, hyperkalaemia, acidosis, fluid overload, uraemia, infection, malnutrition."],
    },
  ],

  hyperkalaemia: [
    {
      id: "definition",
      heading: "Definition",
      body: ["Serum potassium above 5.5 mmol/L (mild 5.5 to 5.9, moderate 6.0 to 6.4, severe 6.5 or above, per UK Kidney Association). It can cause fatal arrhythmias."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: [
        "- Reduced excretion: acute kidney injury, chronic kidney disease, adrenal insufficiency.",
        "- Drugs: ACE inhibitors, ARBs, spironolactone, potassium-sparing diuretics, NSAIDs, trimethoprim, heparin, potassium supplements.",
        "- Shift out of cells: diabetic ketoacidosis, acidosis, rhabdomyolysis, tumour lysis, haemolysis, massive transfusion.",
        "- Spurious: haemolysed sample, delay in processing, high white cells or platelets. Repeat if unexpected, but do not delay treatment if the ECG is abnormal.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: ["- Often none. Muscle weakness, paralysis, palpitations, cardiac arrest."],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- 12-lead ECG at once and continuous monitoring when potassium is 6.5 mmol/L or more or the ECG is abnormal.",
        "- ECG changes progress from peaked T waves to flattened or absent P waves, prolonged PR, broad QRS, a sine wave pattern, then VF or asystole. A normal ECG does not exclude danger.",
        "- Repeat potassium (a venous blood gas gives a fast result), renal function, glucose, bicarbonate, CK, full blood count.",
        "- Look for the cause: drug chart, urine output, cortisol if adrenal insufficiency is suspected.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "Five steps (UK Kidney Association 2020):",
        "- Protect the heart: 10% calcium gluconate 30 mL IV (or calcium chloride 10 mL) over 5 to 10 minutes if ECG changes; repeat if changes persist.",
        "- Shift potassium into cells: insulin-glucose (10 units soluble insulin with 25 g glucose IV), with hourly glucose checks for at least 6 hours; nebulised salbutamol 10 to 20 mg as an adjunct.",
        "- Remove potassium: potassium binders (sodium zirconium cyclosilicate or patiromer), treat the cause, dialysis for refractory cases or AKI with oliguria.",
        "- Monitor potassium and glucose.",
        "- Prevent recurrence: review drugs and diet.",
        "Sodium bicarbonate may help in metabolic acidosis on specialist advice.",
      ],
    },
  ],

  hyponatraemia: [
    {
      id: "definition",
      heading: "Definition",
      body: ["Serum sodium under 135 mmol/L; severe under 125 mmol/L. Symptoms depend more on how fast it falls than on the level itself."],
    },
    {
      id: "aetiology",
      heading: "Causes by volume status",
      body: [
        "First check serum osmolality to exclude pseudohyponatraemia (high lipids or protein) and hypertonic causes (hyperglycaemia).",
        "Hypovolaemic: vomiting, diarrhoea, diuretics (thiazides especially), adrenal insufficiency, salt-wasting.",
        "Euvolaemic: SIADH (lung disease, CNS disease, drugs such as SSRIs, carbamazepine, PPIs; cancer, pain and nausea after surgery), hypothyroidism, glucocorticoid deficiency, excess water intake (psychogenic polydipsia, beer potomania).",
        "Hypervolaemic: heart failure, cirrhosis, nephrotic syndrome, advanced kidney disease.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Mild: nausea, headache, unsteadiness, falls, confusion.",
        "- Severe: vomiting, seizures, reduced consciousness, respiratory arrest from cerebral oedema.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Serum osmolality, urine osmolality and urine sodium (before fluids if possible).",
        "- Clinical assessment of volume status.",
        "- Thyroid function and a morning cortisol (or short Synacthen test) before diagnosing SIADH.",
        "- SIADH: low serum osmolality, urine osmolality over 100 mOsm/kg, urine sodium over 30 mmol/L, clinically euvolaemic, normal thyroid and adrenal function.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "Severe symptoms (seizures, coma, vomiting), whatever the cause:",
        "- 150 mL of 3% hypertonic saline IV over 20 minutes, repeated up to twice while checking sodium, aiming for a 5 mmol/L rise.",
        "Then limit correction to no more than 10 mmol/L in the first 24 hours and 8 mmol/L each further day, to avoid osmotic demyelination.",
        "By cause:",
        "- Hypovolaemic: 0.9% saline (watch for rapid correction as ADH switches off).",
        "- SIADH: fluid restriction (about 1 L a day), treat the cause; options include oral urea or tolvaptan.",
        "- Hypervolaemic: fluid restriction and treatment of the underlying disease.",
        "- Stop offending drugs.",
        "If sodium rises too fast, re-lower with 5% dextrose and desmopressin on specialist advice.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Cerebral oedema and seizures from rapid falls; osmotic demyelination syndrome (dysarthria, dysphagia, quadriparesis, locked-in) from over-rapid correction, especially in alcohol use, malnutrition and hypokalaemia."],
    },
  ],
};
