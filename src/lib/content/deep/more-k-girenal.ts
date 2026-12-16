import type { ArticleSection } from "../types";

/** Full-length versions of the additional gut, liver and kidney topics. */
export const moreKGiRenal: Record<string, ArticleSection[]> = {
  "coeliac-disease": [
    {
      id: "definition",
      heading: "Definition",
      body: ["An immune-mediated enteropathy triggered by gluten (wheat, barley, rye) in genetically susceptible people (HLA-DQ2 or DQ8), causing villous atrophy of the small bowel. It is under-diagnosed in South Asia, where wheat intake is rising."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Diarrhoea or steatorrhoea, bloating, abdominal pain, weight loss; children: failure to thrive, abdominal distension, irritability.",
        "- Many present with non-gut features: iron deficiency anaemia not responding to iron, fatigue, folate or B12 deficiency, osteoporosis, short stature, delayed puberty, infertility, raised transaminases, peripheral neuropathy, ataxia.",
        "- Dermatitis herpetiformis: itchy blisters on elbows, knees and buttocks.",
        "- Associations: type 1 diabetes, autoimmune thyroid disease, Down and Turner syndromes, IgA deficiency, first-degree relatives.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations (NICE NG20, BSG 2014)",
      body: [
        "- Patient must be eating gluten (at least one meal containing gluten daily for 6 weeks) before testing.",
        "- Serology: IgA tissue transglutaminase (tTG) with total IgA; if IgA deficient, use IgG-based tests (IgG DGP or tTG). Endomysial antibody as second-line.",
        "- Duodenal biopsies (at least four) at endoscopy: intraepithelial lymphocytes, crypt hyperplasia, villous atrophy (Marsh classification). Some children with very high tTG can be diagnosed without biopsy (ESPGHAN).",
        "- Baseline: full blood count, ferritin, folate, B12, calcium, vitamin D, liver function, DEXA in adults at risk.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Lifelong strict gluten-free diet with dietitian support; rice, maize, millet (kurakkan) and pulses are naturally gluten-free and widely available in Sri Lanka. Oats are tolerated by most.",
        "- Correct deficiencies (iron, folate, calcium, vitamin D).",
        "- Pneumococcal vaccine (hyposplenism).",
        "- Annual review: symptoms, diet adherence, weight, tTG falling over 6 to 12 months.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Osteoporosis, anaemia, hyposplenism, refractory coeliac disease, enteropathy-associated T-cell lymphoma, small bowel adenocarcinoma, oesophageal cancer. Risks fall with dietary adherence."],
    },
  ],

  "irritable-bowel-syndrome": [
    {
      id: "definition",
      heading: "Definition",
      body: ["A disorder of gut-brain interaction with recurrent abdominal pain associated with altered bowel habit, without structural disease. Rome IV: pain on at least 1 day a week for 3 months, linked to defecation or change in stool frequency or form, with onset at least 6 months earlier. Subtypes: IBS-D, IBS-C, IBS-M."],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: ["Visceral hypersensitivity, altered gut motility, gut-brain axis dysregulation, post-infectious changes (after gastroenteritis), microbiome changes and psychological factors (anxiety, depression, stress)."],
    },
    {
      id: "red-flags",
      heading: "Red flags that need investigation",
      body: ["Age over 50 with new symptoms, rectal bleeding, unexplained weight loss, anaemia, nocturnal symptoms, family history of bowel or ovarian cancer, abdominal or rectal mass, raised inflammatory markers. Consider ovarian cancer in women over 50 with new bloating (CA-125)."],
    },
    {
      id: "investigations",
      heading: "Investigations (NICE CG61)",
      body: ["- Full blood count, CRP or ESR, coeliac serology; faecal calprotectin to exclude IBD in under-40s with diarrhoea.", "- Stool for ova, cysts and parasites in endemic areas (giardia, amoebiasis).", "- Colonoscopy only if red flags. Diagnosis is positive, not purely by exclusion."],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Explain the condition and reassure; a good relationship is therapeutic.",
        "- Diet: regular meals, adequate fluids, limit caffeine, alcohol, fizzy drinks and insoluble fibre; soluble fibre (ispaghula) for constipation; low-FODMAP diet under dietitian guidance if symptoms persist.",
        "- Pain and bloating: antispasmodics (mebeverine, hyoscine butylbromide, peppermint oil).",
        "- Diarrhoea: loperamide. Constipation: laxatives (avoid lactulose, which increases bloating); linaclotide if refractory.",
        "- Second line: low-dose tricyclic antidepressant (amitriptyline 5 to 10 mg at night), SSRIs.",
        "- Psychological therapies (CBT, gut-directed hypnotherapy) for refractory symptoms; exercise.",
      ],
    },
  ],

  dysphagia: [
    {
      id: "definition",
      heading: "Definition",
      body: ["Difficulty swallowing. Oropharyngeal dysphagia is difficulty starting a swallow (coughing, choking, nasal regurgitation); oesophageal dysphagia is a sensation of food sticking after swallowing. New dysphagia at any age is a red flag needing urgent endoscopy."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: [
        "- Oropharyngeal: stroke, Parkinson's disease, motor neurone disease, myasthenia gravis, myopathies, pharyngeal pouch, head and neck cancer.",
        "- Oesophageal mechanical: oesophageal cancer (squamous cell carcinoma is common in Sri Lanka, linked to smoking, alcohol, betel quid and hot drinks; adenocarcinoma from Barrett's), peptic stricture, Schatzki ring, eosinophilic oesophagitis, external compression (lung cancer, lymph nodes, goitre), corrosive stricture after ingestion.",
        "- Oesophageal motility: achalasia, diffuse oesophageal spasm, systemic sclerosis.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clues from history",
      body: [
        "- Solids then liquids, progressive, with weight loss: malignancy or stricture.",
        "- Solids and liquids from the start, regurgitation of undigested food: achalasia.",
        "- Intermittent food bolus impaction in a young atopic man: eosinophilic oesophagitis.",
        "- Gurgling, halitosis, neck swelling: pharyngeal pouch.",
        "- Fatigable swallowing: myasthenia gravis.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Urgent upper GI endoscopy with biopsies (NICE NG12: dysphagia at any age warrants urgent direct-access endoscopy).",
        "- Barium swallow (pouch, motility), high-resolution oesophageal manometry (achalasia), CT chest and abdomen for staging cancer.",
        "- Bedside swallow assessment and videofluoroscopy for oropharyngeal dysphagia; speech and language therapy.",
        "- Full blood count, albumin, nutritional assessment.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Treat the cause: dilatation of peptic strictures with PPI; achalasia with pneumatic dilatation, Heller myotomy or peroral endoscopic myotomy (POEM); eosinophilic oesophagitis with PPI, topical steroids or elimination diet.",
        "- Oesophageal cancer: surgery with neoadjuvant chemotherapy or chemoradiotherapy for early disease; definitive chemoradiotherapy; palliative stenting for obstruction.",
        "- Oropharyngeal: texture-modified diet and thickened fluids, positioning, swallowing therapy; nasogastric or gastrostomy feeding where unsafe.",
        "- Prevent aspiration pneumonia and malnutrition.",
      ],
    },
  ],

  "gastro-oesophageal-reflux-disease": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Reflux of gastric contents causing troublesome symptoms (heartburn, regurgitation) or complications such as oesophagitis. Very common and often managed in primary care."],
    },
    {
      id: "aetiology",
      heading: "Risk factors",
      body: ["Obesity, hiatus hernia, pregnancy, smoking, alcohol, large late meals, fatty or spicy food, coffee, drugs that relax the lower oesophageal sphincter (calcium channel blockers, nitrates, anticholinergics, theophylline), systemic sclerosis."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: ["- Heartburn after meals and on lying down, acid regurgitation, waterbrash.", "- Atypical: chronic cough, hoarseness, asthma worsening, dental erosion, non-cardiac chest pain (exclude cardiac causes first)."],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Diagnosis is clinical with a response to PPI.",
        "- Urgent endoscopy for alarm features: dysphagia, age 55 or over with weight loss and dyspepsia, upper abdominal mass, GI bleeding, persistent vomiting, iron deficiency anaemia.",
        "- Test for H. pylori in dyspepsia (stool antigen or urea breath test, off PPI for 2 weeks).",
        "- 24-hour pH impedance monitoring and manometry before surgery or if diagnosis is unclear.",
      ],
    },
    {
      id: "management",
      heading: "Management (NICE CG184)",
      body: [
        "- Lifestyle: weight loss, stop smoking, reduce alcohol, avoid late meals, raise the head of the bed.",
        "- Review causative drugs.",
        "- Full-dose PPI (omeprazole 20 mg) for 4 weeks, or 8 weeks for severe oesophagitis; then lowest effective dose or on-demand use.",
        "- H2 receptor antagonist if inadequate response; alginates (Gaviscon) for symptoms.",
        "- Surgery (laparoscopic fundoplication) for those who respond to PPI but do not want long-term drugs or who have refractory regurgitation.",
        "- Long-term PPI risks: C. difficile, hypomagnesaemia, fractures, B12 deficiency; review need regularly.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Oesophagitis, peptic stricture, Barrett's oesophagus (metaplasia from squamous to columnar epithelium; endoscopic surveillance due to adenocarcinoma risk), adenocarcinoma, aspiration."],
    },
  ],

  "alcoholic-liver-disease": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Liver damage due to excess alcohol, a spectrum from fatty liver (reversible with abstinence), to alcoholic hepatitis, to cirrhosis. Alcohol, including illicit arrack and kasippu, is a major cause of cirrhosis in Sri Lankan men."],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: ["Ethanol metabolism by alcohol dehydrogenase and CYP2E1 produces acetaldehyde and reactive oxygen species, causing fat accumulation, inflammation (Mallory-Denk bodies, neutrophils), and stellate cell activation leading to fibrosis. Risk rises with heavy daily intake (over about 40 to 60 g a day for years), female sex, obesity, hepatitis B or C, and genetic factors (PNPLA3)."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Fatty liver: usually no symptoms, hepatomegaly.",
        "- Alcoholic hepatitis: jaundice, fever, tender hepatomegaly, anorexia, ascites, encephalopathy, after a heavy drinking spell.",
        "- Cirrhosis: spider naevi, palmar erythema, gynaecomastia, Dupuytren's contracture, parotid enlargement, ascites, splenomegaly, caput medusae, asterixis.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- LFTs: raised GGT, AST:ALT ratio over 2, raised MCV; bilirubin, albumin, INR (synthetic function).",
        "- Full blood count (thrombocytopenia in portal hypertension).",
        "- Ultrasound with Doppler, transient elastography (FibroScan) for fibrosis.",
        "- Exclude other causes: hepatitis B and C serology, autoimmune screen, ferritin.",
        "- Severity of alcoholic hepatitis: Maddrey discriminant function (32 or more severe), Glasgow alcoholic hepatitis score, MELD.",
        "- Screen for alcohol use disorder: AUDIT.",
      ],
    },
    {
      id: "management",
      heading: "Management (NICE NG50, EASL 2018)",
      body: [
        "- Abstinence is the single most important treatment; support with brief intervention, counselling, and relapse prevention drugs (acamprosate, naltrexone where liver allows; baclofen is used in cirrhosis).",
        "- Prevent and treat alcohol withdrawal (chlordiazepoxide or lorazepam in severe liver disease) and give IV thiamine (Pabrinex) before glucose to prevent Wernicke's encephalopathy.",
        "- Nutrition: high-protein, high-calorie diet with late-evening snack.",
        "- Severe alcoholic hepatitis: prednisolone 40 mg daily for 28 days if no infection or GI bleeding (Lille score at day 7 identifies non-responders).",
        "- Manage cirrhosis complications; liver transplant for selected abstinent patients.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Portal hypertension with variceal bleeding, ascites and spontaneous bacterial peritonitis, hepatic encephalopathy, hepatorenal syndrome, hepatocellular carcinoma, malnutrition, pancreatitis, cardiomyopathy."],
    },
  ],

  "non-alcoholic-fatty-liver-disease": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Now called metabolic dysfunction-associated steatotic liver disease (MASLD): fat in over 5% of hepatocytes with at least one cardiometabolic risk factor and little or no alcohol. It ranges from simple steatosis to steatohepatitis (MASH), fibrosis and cirrhosis. Studies in Sri Lanka suggest about a third of urban adults are affected."],
    },
    {
      id: "aetiology",
      heading: "Risk factors",
      body: ["Central obesity, type 2 diabetes, insulin resistance, dyslipidaemia, hypertension, polycystic ovary syndrome, obstructive sleep apnoea. South Asians develop it at lower BMI."],
    },
    {
      id: "investigations",
      heading: "Assessment",
      body: [
        "- Usually found by raised ALT or fatty liver on ultrasound; most have no symptoms.",
        "- Exclude alcohol excess, viral hepatitis, drugs (steroids, amiodarone, methotrexate, tamoxifen), autoimmune and metabolic causes.",
        "- Fibrosis assessment is key: FIB-4 score (age, AST, ALT, platelets); if indeterminate or high, transient elastography or the ELF blood test; refer advanced fibrosis to hepatology.",
        "- Screen for cardiovascular risk and diabetes (cardiovascular disease is the main cause of death).",
      ],
    },
    {
      id: "management",
      heading: "Management (NICE NG49, EASL-EASD-EASO 2024)",
      body: [
        "- Weight loss of 7 to 10% improves steatohepatitis and fibrosis; Mediterranean-style diet, reduce sugar-sweetened drinks and refined carbohydrates (white rice portions), 150 minutes a week of exercise.",
        "- Limit alcohol, stop smoking.",
        "- Treat diabetes with agents that also help the liver (GLP-1 receptor agonists, SGLT2 inhibitors, pioglitazone); statins are safe and recommended for cardiovascular risk.",
        "- Resmetirom is approved in some countries for MASH with fibrosis; bariatric surgery for severe obesity.",
        "- Cirrhosis: surveillance for HCC and varices.",
      ],
    },
    {
      id: "prognosis",
      heading: "Prognosis",
      body: ["Most have simple steatosis and a good liver outlook; fibrosis stage is the strongest predictor of liver-related death. It is becoming a leading cause of cirrhosis, HCC and transplantation worldwide."],
    },
  ],

  "hepatic-encephalopathy": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Brain dysfunction caused by liver insufficiency or portosystemic shunting, ranging from subtle cognitive change to coma. Ammonia and other gut-derived toxins bypass the liver and affect astrocytes."],
    },
    {
      id: "precipitants",
      heading: "Precipitants (look for these in every case)",
      body: ["GI bleeding, infection (spontaneous bacterial peritonitis, UTI, pneumonia), constipation, dehydration and diuretic overuse, electrolyte imbalance (hypokalaemia, hyponatraemia), sedatives and opioids, alcohol binge, renal failure, TIPS, hepatocellular carcinoma, portal vein thrombosis."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features and grading (West Haven)",
      body: [
        "- Grade 1: altered sleep pattern, mild confusion, short attention span.",
        "- Grade 2: lethargy, disorientation to time, personality change, asterixis (flapping tremor).",
        "- Grade 3: somnolent but rousable, gross disorientation, bizarre behaviour.",
        "- Grade 4: coma.",
        "- Fetor hepaticus; constructional apraxia (cannot draw a five-pointed star).",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Diagnosis is clinical; exclude other causes (hypoglycaemia, intracranial bleed after falls, alcohol withdrawal, Wernicke's, drugs, sepsis).", "- Glucose, full blood count, kidney function and electrolytes, LFTs, INR, cultures, diagnostic ascitic tap, chest X-ray, urine. CT head if focal signs or head injury.", "- Ammonia level is not needed for diagnosis; a normal level makes HE less likely."],
    },
    {
      id: "management",
      heading: "Management (AASLD/EASL 2014)",
      body: [
        "- Protect the airway in grade 3 to 4 (ICU, intubation).",
        "- Treat the precipitant: stop sedatives and diuretics, correct fluids and electrolytes, treat infection, manage bleeding.",
        "- Lactulose 20 to 30 mL two to four times daily, titrated to 2 to 3 soft stools a day (via nasogastric tube or enema if unable to swallow).",
        "- Rifaximin 550 mg twice daily added for recurrent episodes (secondary prevention).",
        "- Nutrition: do not restrict protein (1.2 to 1.5 g/kg a day), small frequent meals, late-evening snack.",
        "- Consider liver transplantation; HE indicates poor prognosis.",
      ],
    },
  ],

  "ascites-and-spontaneous-bacterial-peritonitis": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Ascites is pathological fluid in the peritoneal cavity; in about 75% of cases it is due to cirrhosis with portal hypertension. Spontaneous bacterial peritonitis (SBP) is infection of ascitic fluid without a surgical source."],
    },
    {
      id: "aetiology",
      heading: "Causes and SAAG",
      body: [
        "Serum-ascites albumin gradient (SAAG) separates causes:",
        "- SAAG 11 g/L or more (portal hypertension): cirrhosis, heart failure, constrictive pericarditis, Budd-Chiari syndrome, portal vein thrombosis.",
        "- SAAG under 11 g/L: peritoneal malignancy, TB peritonitis (important in Sri Lanka), pancreatitis, nephrotic syndrome, serositis.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Diagnostic paracentesis in every patient with new ascites and every admitted cirrhotic with ascites: cell count, albumin, total protein, Gram stain and culture (inoculate blood culture bottles at the bedside), cytology, AFB and ADA if TB is suspected, amylase.",
        "- SBP: ascitic neutrophils 250 cells/mm³ or more.",
        "- Ultrasound with Doppler, LFTs, INR, kidney function, electrolytes, urine sodium.",
      ],
    },
    {
      id: "management",
      heading: "Management of ascites (BSG 2020, EASL 2018)",
      body: [
        "- Salt restriction (about 5 g salt a day, no added salt); fluid restriction only if sodium under 125 mmol/L.",
        "- Diuretics: spironolactone 100 mg daily, increase stepwise to 400 mg; add furosemide 40 mg (up to 160 mg) if needed. Aim for weight loss of up to 0.5 kg a day (1 kg if oedema).",
        "- Monitor weight, kidney function and electrolytes; stop diuretics for severe hyponatraemia, AKI, encephalopathy or severe cramps.",
        "- Tense or refractory ascites: large-volume paracentesis with IV human albumin 20% (8 g per litre removed when over 5 L); TIPS; transplant assessment.",
        "- Avoid NSAIDs and ACE inhibitors.",
      ],
    },
    {
      id: "sbp",
      heading: "Spontaneous bacterial peritonitis",
      body: [
        "- Presents with fever, abdominal pain or tenderness, worsening encephalopathy or kidney function; may have no symptoms.",
        "- Common organisms: E. coli, Klebsiella, streptococci.",
        "- Treat: IV cefotaxime or ceftriaxone (or per local resistance; piperacillin-tazobactam for hospital-acquired), plus IV albumin 1.5 g/kg on day 1 and 1 g/kg on day 3 to reduce hepatorenal syndrome.",
        "- Secondary prophylaxis after an episode: ciprofloxacin or co-trimoxazole long term; primary prophylaxis for low ascitic protein with advanced disease.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Hepatorenal syndrome (treat with terlipressin and albumin), hyponatraemia, umbilical hernia, hepatic hydrothorax. Development of ascites means about 50% two-year mortality without transplantation."],
    },
  ],

  "chronic-diarrhoea-and-malabsorption": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Chronic diarrhoea: loose stools (Bristol 5 to 7) for over 4 weeks. Malabsorption: impaired absorption of nutrients, causing steatorrhoea, weight loss and deficiencies."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: [
        "- Infective: giardiasis, amoebiasis, strongyloides, TB, HIV-related infections (cryptosporidium, microsporidia).",
        "- Inflammatory: ulcerative colitis, Crohn's disease, microscopic colitis.",
        "- Malabsorptive: coeliac disease, tropical sprue (seen in South Asia; responds to folate and tetracycline), chronic pancreatitis (tropical calcific pancreatitis in Sri Lanka), small intestinal bacterial overgrowth, bile acid malabsorption, lactose intolerance, short bowel.",
        "- Others: colorectal cancer, IBS, hyperthyroidism, diabetes (autonomic), drugs (metformin, PPIs, laxatives, magnesium), alcohol, neuroendocrine tumours.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical clues",
      body: ["- Pale, bulky, offensive, floating stools that are hard to flush: fat malabsorption.", "- Blood and mucus: colitis or cancer.", "- Nocturnal diarrhoea, weight loss, raised inflammatory markers: organic disease rather than IBS.", "- Signs of deficiency: anaemia, glossitis, bruising (vitamin K), oedema (protein), tetany (calcium), night blindness (vitamin A), neuropathy (B12)."],
    },
    {
      id: "investigations",
      heading: "Investigations (BSG 2018)",
      body: [
        "- Full blood count, ferritin, folate, B12, CRP, albumin, calcium, LFTs, TSH, coeliac serology, HbA1c.",
        "- Stool: microscopy for ova, cysts and parasites (three samples), culture, C. difficile toxin, faecal calprotectin, faecal elastase (pancreatic function).",
        "- HIV test.",
        "- Colonoscopy with biopsies (microscopic colitis needs random biopsies); upper GI endoscopy with duodenal biopsies.",
        "- SeHCAT scan for bile acid malabsorption, hydrogen breath tests, CT pancreas.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Treat the cause: antiparasitic drugs (metronidazole for giardia and amoebiasis, ivermectin for strongyloides), gluten-free diet, pancreatic enzyme replacement, bile acid sequestrants (colestyramine), antibiotics for bacterial overgrowth, budesonide for microscopic colitis.",
        "- Rehydration and nutritional support; replace vitamins and minerals.",
        "- Symptomatic loperamide once infection and colitis are excluded.",
      ],
    },
  ],

  "amoebic-liver-abscess": [
    {
      id: "definition",
      heading: "Definition",
      body: ["A liver abscess caused by Entamoeba histolytica, spread from the colon via the portal vein. The most common extra-intestinal form of amoebiasis and still common in Sri Lanka, typically in men who drink alcohol."],
    },
    {
      id: "aetiology",
      heading: "Epidemiology and transmission",
      body: ["Faecal-oral spread of cysts in contaminated water and food. Risk factors: male sex (10 times more common), alcohol (including kasippu), poor sanitation, immunosuppression, travel to endemic areas. Often there is no history of dysentery."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: ["- Fever, right upper quadrant pain that may radiate to the right shoulder, tender hepatomegaly, intercostal tenderness, weight loss.", "- Usually a single abscess in the right lobe.", "- Jaundice is uncommon and suggests a large or multiple abscesses."],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Ultrasound: round, hypoechoic lesion near the liver capsule; CT if unclear.",
        "- Full blood count (neutrophil leucocytosis), raised ALP, CRP; blood cultures to look for pyogenic abscess.",
        "- Amoebic serology (positive in over 90%, but stays positive after previous infection in endemic areas); stool microscopy is often negative.",
        "- Aspiration only if diagnosis uncertain, rupture is imminent, or no response: 'anchovy sauce' pus, usually sterile.",
        "- Differentials: pyogenic liver abscess (older, diabetics, biliary disease; multiple), hydatid cyst, hepatoma, infected cyst.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Metronidazole 750 mg three times daily for 7 to 10 days (response within 72 hours is expected).",
        "- Follow with a luminal agent to clear gut cysts and prevent relapse: diloxanide furoate 500 mg three times daily for 10 days (or paromomycin).",
        "- Ultrasound-guided aspiration or drainage for large abscesses (over 5 to 10 cm), left lobe abscesses (risk of rupture into the pericardium), no response after 3 to 5 days, or suspected secondary bacterial infection.",
        "- Stop alcohol; safe water and sanitation advice.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Rupture into the peritoneum, pleura (empyema), lung (coughing up anchovy-sauce sputum, hepatobronchial fistula) or pericardium (from a left lobe abscess, life-threatening); secondary bacterial infection; IVC compression."],
    },
  ],

  "hepatocellular-carcinoma": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Primary malignant tumour of hepatocytes, usually arising in a cirrhotic liver. A leading cause of cancer death worldwide; in Sri Lanka associated with alcohol, hepatitis B and increasingly MASLD."],
    },
    {
      id: "aetiology",
      heading: "Risk factors",
      body: ["Cirrhosis of any cause (alcohol, hepatitis B and C, MASLD, haemochromatosis), chronic hepatitis B even without cirrhosis, aflatoxin (mould on stored grains and peanuts), diabetes, obesity, smoking, male sex."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: ["- Often found on surveillance before symptoms.", "- Decompensation of previously stable cirrhosis (new ascites, jaundice, encephalopathy, variceal bleed), right upper quadrant pain, weight loss, hard irregular hepatomegaly, hepatic bruit.", "- Paraneoplastic: hypoglycaemia, hypercalcaemia, polycythaemia. Tumour rupture causes haemoperitoneum."],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Surveillance in cirrhosis and high-risk hepatitis B: ultrasound every 6 months, with or without AFP.",
        "- Diagnosis: multiphase contrast CT or MRI showing arterial phase hyperenhancement with washout (LI-RADS 5) is diagnostic in cirrhosis without biopsy; biopsy if imaging is atypical or no cirrhosis.",
        "- AFP (raised in about 60%), LFTs, INR, platelets; staging CT chest.",
        "- Barcelona Clinic Liver Cancer (BCLC) staging combines tumour burden, liver function (Child-Pugh) and performance status.",
      ],
    },
    {
      id: "management",
      heading: "Management (EASL 2025, BCLC 2022)",
      body: [
        "- Very early and early stage: surgical resection (without significant portal hypertension), liver transplantation (Milan criteria: one tumour up to 5 cm or up to three tumours up to 3 cm), or thermal ablation (radiofrequency or microwave).",
        "- Intermediate (multinodular, preserved liver function): transarterial chemoembolisation (TACE).",
        "- Advanced: systemic therapy, first-line atezolizumab plus bevacizumab or durvalumab plus tremelimumab; sorafenib or lenvatinib as alternatives.",
        "- Terminal (Child-Pugh C, poor performance status): best supportive care.",
        "- Treat underlying liver disease (antivirals for hepatitis B and C, stop alcohol).",
      ],
    },
    {
      id: "prevention",
      heading: "Prevention",
      body: ["Hepatitis B vaccination (in the Sri Lankan EPI schedule since 2003), screening and treating viral hepatitis, reducing alcohol, tackling obesity and diabetes, safe grain storage to reduce aflatoxin, and surveillance of at-risk patients."],
    },
  ],

  "nephrotic-syndrome-in-adults": [
    {
      id: "definition",
      heading: "Definition",
      body: ["A triad of proteinuria over 3.5 g per day (urine protein:creatinine ratio over 300 mg/mmol), hypoalbuminaemia (under 30 g/L) and oedema, usually with hyperlipidaemia."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: [
        "- Primary glomerular disease: membranous nephropathy (most common in white adults; anti-PLA2R antibodies), focal segmental glomerulosclerosis (FSGS), minimal change disease (NSAIDs, lymphoma), membranoproliferative GN.",
        "- Secondary: diabetic nephropathy (the most common cause overall), SLE (class V lupus nephritis), amyloidosis, hepatitis B and C, HIV, malignancy (solid tumours with membranous), drugs (NSAIDs, gold, penicillamine), obesity.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: ["- Periorbital and leg oedema, frothy urine, weight gain, ascites and pleural effusions.", "- Signs of underlying disease (diabetic retinopathy, lupus rash).", "- Xanthelasma from hyperlipidaemia."],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Urine dipstick and protein:creatinine ratio, urine microscopy (haematuria or casts suggest a nephritic element).",
        "- Serum albumin, creatinine and eGFR, lipids, glucose and HbA1c.",
        "- Cause: anti-PLA2R, ANA and dsDNA, complement (C3, C4), hepatitis B, C and HIV serology, serum free light chains and protein electrophoresis, age-appropriate cancer screening.",
        "- Renal ultrasound, then renal biopsy (unless diabetes explains it or anti-PLA2R positive with typical features).",
      ],
    },
    {
      id: "management",
      heading: "Management (KDIGO 2021)",
      body: [
        "- Oedema: salt restriction (under 2 g sodium a day), loop diuretics (often high dose because of gut oedema and protein binding), add thiazide if resistant.",
        "- Reduce proteinuria: ACE inhibitor or ARB titrated to maximum tolerated dose; SGLT2 inhibitor.",
        "- Hyperlipidaemia: statin.",
        "- Thrombosis prophylaxis: consider anticoagulation in membranous nephropathy with albumin under 20 to 25 g/L and low bleeding risk.",
        "- Specific therapy: steroids for minimal change disease; rituximab or cyclophosphamide with steroids for high-risk membranous nephropathy; treat secondary causes.",
        "- Vaccinations (pneumococcal, influenza); avoid NSAIDs.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Venous and arterial thrombosis (renal vein thrombosis, DVT, PE) from loss of antithrombin and increased clotting factors; infection (loss of immunoglobulins; peritonitis); AKI; hyperlipidaemia and atherosclerosis; progression to CKD."],
    },
  ],

  "nephritic-syndrome-and-glomerulonephritis": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Nephritic syndrome: haematuria (with red cell casts), proteinuria (usually under 3.5 g a day), hypertension, oedema and reduced kidney function from glomerular inflammation. Rapidly progressive GN (RPGN) loses kidney function over days to weeks and is an emergency."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: [
        "- IgA nephropathy: the commonest primary GN worldwide; visible haematuria 1 to 2 days after an upper respiratory infection.",
        "- Post-infectious (post-streptococcal) GN: 1 to 3 weeks after throat or 3 to 6 weeks after skin infection, low C3.",
        "- ANCA-associated vasculitis (granulomatosis with polyangiitis, microscopic polyangiitis): pauci-immune crescentic GN with lung haemorrhage, sinusitis.",
        "- Anti-GBM disease (Goodpasture's): kidney and lung haemorrhage.",
        "- Lupus nephritis (low complement, anti-dsDNA), IgA vasculitis (HSP), cryoglobulinaemia (hepatitis C), infective endocarditis, membranoproliferative GN.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: ["- Cola-coloured urine, reduced urine output, puffiness, hypertension.", "- Systemic clues: haemoptysis (pulmonary-renal syndrome), rash, arthralgia, sinus disease, recent sore throat or impetigo."],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Urine dipstick and microscopy (dysmorphic red cells, red cell casts), protein:creatinine ratio.",
        "- Creatinine, electrolytes (watch potassium), full blood count, CRP.",
        "- Immunology: ANCA (MPO and PR3), anti-GBM, ANA, anti-dsDNA, complement C3 and C4, ASO titre, hepatitis B and C, HIV, cryoglobulins, blood cultures.",
        "- Chest X-ray (pulmonary haemorrhage), renal ultrasound, urgent renal biopsy.",
      ],
    },
    {
      id: "management",
      heading: "Management (KDIGO 2021)",
      body: [
        "- Supportive: BP control with ACE inhibitor or ARB, salt and fluid restriction, diuretics, manage hyperkalaemia, dialysis if needed.",
        "- RPGN is an emergency: refer to nephrology the same day.",
        "- ANCA vasculitis: IV methylprednisolone then oral steroids with rituximab or cyclophosphamide; plasma exchange in selected cases.",
        "- Anti-GBM disease: plasma exchange, steroids and cyclophosphamide.",
        "- Lupus nephritis: mycophenolate or cyclophosphamide with steroids and hydroxychloroquine.",
        "- Post-streptococcal GN: supportive care, penicillin for persisting infection; good prognosis in children.",
        "- IgA nephropathy: optimise RAS blockade and SGLT2 inhibitor; steroids in selected high-risk patients.",
      ],
    },
  ],

  "chronic-kidney-disease-of-unknown-aetiology-ckdu": [
    {
      id: "definition",
      heading: "Definition",
      body: ["A form of chronic kidney disease, also called chronic interstitial nephritis in agricultural communities (CINAC), affecting farmers in Sri Lanka's North Central Province (Anuradhapura, Polonnaruwa, Medawachchiya, Padaviya) and nearby areas, without the usual causes (diabetes, hypertension, glomerulonephritis). Similar epidemics occur in Central America and India."],
    },
    {
      id: "aetiology",
      heading: "Proposed causes",
      body: [
        "The cause is still debated; likely multifactorial:",
        "- Heat stress and repeated dehydration during farm work.",
        "- Agrochemicals (glyphosate, other pesticides) and heavy metals (cadmium, arsenic) in water and food; evidence remains mixed.",
        "- Hard water with high fluoride in shallow wells.",
        "- Nephrotoxic drugs (NSAIDs), ayurvedic preparations, genetic susceptibility, infections (leptospirosis).",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Usually men aged 30 to 60 in paddy-farming families; often found on screening with no symptoms until late.",
        "- Late: fatigue, anorexia, nocturia, back pain, anaemia, symptoms of uraemia.",
        "- Typically little or no proteinuria and hypertension appears late (tubulo-interstitial pattern).",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations and case definition",
      body: [
        "- Sri Lanka Ministry of Health case definition: eGFR under 60 or albuminuria, with no history of diabetes, long-standing hypertension, snakebite, urological disease or glomerulonephritis.",
        "- Urine albumin:creatinine ratio, serum creatinine and eGFR, HbA1c, BP.",
        "- Ultrasound: small, echogenic kidneys.",
        "- Renal biopsy (when done): chronic tubulointerstitial nephritis with interstitial fibrosis and tubular atrophy.",
      ],
    },
    {
      id: "management",
      heading: "Management and prevention",
      body: [
        "- Standard CKD care: BP control, ACE inhibitor or ARB if proteinuric, avoid NSAIDs and nephrotoxins, treat anaemia, bone disease, acidosis.",
        "- Plan for dialysis or transplantation in advanced disease; capacity is limited in affected districts.",
        "- Public health measures by the government and NGOs: screening programmes in endemic areas, reverse osmosis water plants for safe drinking water, protective equipment and safe agrochemical use, hydration and shade breaks during farm work.",
        "- Social support for affected families, who often lose their main earner.",
      ],
    },
  ],

  "renal-replacement-therapy": [
    {
      id: "overview",
      heading: "Overview",
      body: ["Renal replacement therapy (RRT) replaces kidney function by haemodialysis, peritoneal dialysis or kidney transplantation. In Sri Lanka demand is high (CKD and CKDu) and transplantation, mostly living-donor, offers the best outcomes."],
    },
    {
      id: "indications",
      heading: "When to start",
      body: [
        "Acute indications (AEIOU) in AKI or CKD:",
        "- Acidosis (pH under 7.1–7.2) not responding to treatment.",
        "- Electrolytes: refractory hyperkalaemia (over 6.5 mmol/L or ECG changes).",
        "- Intoxication with dialysable drugs (lithium, methanol, salicylates, ethylene glycol).",
        "- Overload: fluid overload or pulmonary oedema not responding to diuretics.",
        "- Uraemia: encephalopathy, pericarditis, bleeding.",
        "In CKD, planned start is guided by symptoms (pruritus, nausea, malnutrition, refractory overload) usually when eGFR is around 5 to 10, not by a number alone. Start preparing (education, access) when eGFR is under 20.",
      ],
    },
    {
      id: "haemodialysis",
      heading: "Haemodialysis",
      body: [
        "- Usually 4 hours three times a week in a unit; blood is filtered across a semi-permeable membrane.",
        "- Access: arteriovenous fistula is best (create months before needed; protect the arm from cannulas and BP cuffs); graft; tunnelled central venous catheter (higher infection risk).",
        "- Complications: intradialytic hypotension, cramps, access thrombosis and infection, line sepsis, dialysis disequilibrium, hepatitis B and C transmission (unit screening and vaccination).",
        "- Continuous RRT (haemofiltration) is used in ICU for unstable patients.",
      ],
    },
    {
      id: "peritoneal-dialysis",
      heading: "Peritoneal dialysis",
      body: ["- Uses the peritoneum as the membrane, with fluid exchanged through a Tenckhoff catheter several times a day (CAPD) or overnight by machine (APD).", "- Done at home, preserves residual function, no needles; useful where travel to a unit is hard.", "- Complications: peritonitis (cloudy bag, abdominal pain; intraperitoneal antibiotics), exit-site infection, hernias, hyperglycaemia, membrane failure, encapsulating peritoneal sclerosis."],
    },
    {
      id: "transplantation",
      heading: "Kidney transplantation",
      body: [
        "- Best survival and quality of life; pre-emptive transplant before dialysis is ideal.",
        "- Donors: living related or unrelated (with legal and ethical safeguards against organ trade), deceased donors.",
        "- Lifelong immunosuppression: tacrolimus, mycophenolate, prednisolone.",
        "- Complications: rejection (rising creatinine; biopsy), infections (CMV, BK virus, PJP; prophylaxis), cancers (skin, lymphoma), new-onset diabetes, cardiovascular disease, drug toxicity.",
      ],
    },
    {
      id: "conservative",
      heading: "Conservative kidney management",
      body: ["For frail older patients with many comorbidities, dialysis may not prolong life or improve its quality. Conservative care focuses on symptom control, anaemia and fluid management, and advance care planning."],
    },
  ],

  "acid-base-disorders": [
    {
      id: "approach",
      heading: "Stepwise approach to a blood gas",
      body: [
        "1. pH: under 7.35 acidaemia, over 7.45 alkalaemia.",
        "2. Primary process: PaCO₂ (respiratory) or bicarbonate (metabolic) moving in the direction that explains the pH.",
        "3. Compensation: in metabolic acidosis, expected PaCO₂ (kPa) = (0.2 × HCO₃) + 1.1 (Winter's formula in kPa; in mmHg 1.5 × HCO₃ + 8 ± 2). If PaCO₂ is higher than expected, there is also respiratory acidosis.",
        "4. Anion gap = Na − (Cl + HCO₃), normal about 8 to 12 mmol/L (lower if albumin is low: add 2.5 per 10 g/L fall in albumin).",
        "5. If anion gap is high, check the delta ratio for a coexisting process.",
        "6. Always interpret with the clinical picture, glucose, lactate, ketones and kidney function.",
      ],
    },
    {
      id: "metabolic-acidosis",
      heading: "Metabolic acidosis",
      body: [
        "- High anion gap: lactic acidosis (shock, sepsis, ischaemic bowel, metformin), ketoacidosis (diabetic, alcoholic, starvation), kidney failure, toxins (methanol in illicit alcohol, ethylene glycol, salicylates, paracetamol-induced 5-oxoproline).",
        "- Normal anion gap (hyperchloraemic): diarrhoea, ileostomy, renal tubular acidosis, large volumes of 0.9% saline, acetazolamide, Addison's disease, ureteric diversion.",
        "- Management: treat the cause; bicarbonate is for severe acidosis in specific settings (normal anion gap acidosis with bicarbonate loss, hyperkalaemia, some poisonings, CKD), not routinely for lactic or ketoacidosis.",
      ],
    },
    {
      id: "metabolic-alkalosis",
      heading: "Metabolic alkalosis",
      body: [
        "- Chloride-responsive (urine chloride low): vomiting, nasogastric suction, diuretics (afterwards), dehydration; treat with 0.9% saline and potassium.",
        "- Chloride-resistant (urine chloride high): hyperaldosteronism (Conn's), Cushing's, Bartter and Gitelman syndromes, ongoing diuretic use, severe hypokalaemia.",
        "- Pyloric stenosis in infants: hypochloraemic, hypokalaemic metabolic alkalosis.",
      ],
    },
    {
      id: "respiratory",
      heading: "Respiratory disorders",
      body: [
        "- Respiratory acidosis: hypoventilation (COPD, opioids, neuromuscular disease, chest wall disease, obesity). Acute: bicarbonate rises 1 mmol/L per 10 mmHg CO₂; chronic: 3.5 to 4 mmol/L per 10 mmHg. Treat cause, controlled oxygen, NIV.",
        "- Respiratory alkalosis: hyperventilation (anxiety, pain, PE, pneumonia, early salicylate poisoning, pregnancy, liver failure, sepsis, high altitude). Treat cause.",
      ],
    },
    {
      id: "mixed",
      heading: "Mixed disorders: examples",
      body: ["- Salicylate poisoning: respiratory alkalosis plus high anion gap metabolic acidosis.", "- Cardiac arrest: metabolic (lactic) plus respiratory acidosis.", "- Vomiting in DKA: metabolic alkalosis masking ketoacidosis (normal bicarbonate with high anion gap).", "- Sepsis with liver failure: respiratory alkalosis with lactic acidosis."],
    },
  ],

  hypernatraemia: [
    {
      id: "definition",
      heading: "Definition",
      body: ["Serum sodium over 145 mmol/L, always indicating a relative deficit of water. Severe if over 160 mmol/L. It is most common in people who cannot access or ask for water: infants, the elderly, and those with altered consciousness."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: [
        "- Water loss without replacement: reduced intake (dementia, stroke, immobility), insensible losses (fever, burns, heat), GI losses (diarrhoea, especially in children), osmotic diuresis (hyperglycaemia in HHS, mannitol, urea after recovery from AKI).",
        "- Diabetes insipidus: cranial (head injury, pituitary surgery, tumours) or nephrogenic (lithium, hypercalcaemia, hypokalaemia).",
        "- Sodium gain (rare): hypertonic saline or sodium bicarbonate, salt poisoning, Conn's or Cushing's (mild).",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: ["- Thirst (often absent in the elderly), lethargy, irritability, weakness, confusion, seizures, coma.", "- Signs of dehydration; polyuria in diabetes insipidus.", "- Rapid rises cause brain shrinkage and intracranial haemorrhage."],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Serum and urine osmolality, urine sodium, glucose, urea, creatinine, calcium, potassium.", "- Urine osmolality over 600 mOsm/kg suggests extrarenal losses with intact concentration; inappropriately dilute urine suggests diabetes insipidus (water deprivation test and desmopressin response to distinguish cranial from nephrogenic)."],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Treat the cause and give water: oral or nasogastric water if possible; otherwise IV 5% glucose (or 0.45% saline if also hypovolaemic). Shocked patients need 0.9% saline first.",
        "- Calculate water deficit = 0.6 (men) or 0.5 (women, elderly) × weight × (Na/140 − 1).",
        "- Chronic hypernatraemia (over 48 hours): lower sodium slowly, no more than 10 mmol/L in 24 hours, to avoid cerebral oedema; check sodium every 4 to 6 hours.",
        "- Cranial diabetes insipidus: desmopressin. Nephrogenic: treat cause, thiazides, low-salt diet.",
      ],
    },
  ],

  "calcium-and-phosphate-disorders": [
    {
      id: "physiology",
      heading: "Physiology",
      body: ["Calcium is controlled by parathyroid hormone (raises calcium, lowers phosphate by renal excretion), active vitamin D (calcitriol, raises both), and calcitonin. Correct total calcium for albumin: corrected Ca = measured Ca + 0.02 × (40 − albumin g/L). Ionised calcium on a blood gas is most accurate."],
    },
    {
      id: "hypercalcaemia",
      heading: "Hypercalcaemia",
      body: [
        "- Causes: primary hyperparathyroidism (most common outpatient cause; PTH high or inappropriately normal) and malignancy (most common inpatient cause; PTH suppressed: PTHrP from squamous cancers, bone metastases, myeloma). Others: granulomatous disease (sarcoidosis, TB), vitamin D excess, thiazides, lithium, immobilisation, thyrotoxicosis, familial hypocalciuric hypercalcaemia.",
        "- Symptoms: 'bones, stones, groans and psychic moans': bone pain, kidney stones, constipation, abdominal pain, pancreatitis, polyuria, thirst, confusion, depression; short QT, arrhythmias.",
        "- Treatment of severe or symptomatic hypercalcaemia (over 3.0 mmol/L): IV 0.9% saline 3 to 4 L in 24 hours, then IV bisphosphonate (zoledronic acid 4 mg or pamidronate) once rehydrated; calcitonin for rapid effect; steroids for granulomatous disease or myeloma; denosumab if bisphosphonates contraindicated; dialysis if refractory.",
        "- Primary hyperparathyroidism: parathyroidectomy if symptomatic, kidney stones, osteoporosis, young age, or calcium over 2.85.",
      ],
    },
    {
      id: "hypocalcaemia",
      heading: "Hypocalcaemia",
      body: [
        "- Causes: vitamin D deficiency, CKD, hypoparathyroidism (after thyroid or parathyroid surgery, autoimmune), hypomagnesaemia, pancreatitis, rhabdomyolysis, tumour lysis, massive transfusion (citrate), drugs (bisphosphonates, denosumab).",
        "- Features: perioral and fingertip tingling, muscle cramps, tetany, carpopedal spasm, Trousseau's sign (BP cuff) and Chvostek's sign (facial tap), seizures, laryngospasm, prolonged QT.",
        "- Treatment: severe or symptomatic: IV calcium gluconate 10%, 10 to 20 mL over 10 minutes with cardiac monitoring, then an infusion; correct magnesium. Mild or chronic: oral calcium and vitamin D (alfacalcidol or calcitriol in hypoparathyroidism and CKD).",
      ],
    },
    {
      id: "phosphate",
      heading: "Phosphate disorders",
      body: [
        "- Hyperphosphataemia: CKD (most common), tumour lysis, rhabdomyolysis, hypoparathyroidism. In CKD: low-phosphate diet, phosphate binders (calcium carbonate, sevelamer) with meals, dialysis.",
        "- Hypophosphataemia: refeeding syndrome (start feeding slowly in malnourished patients and monitor), alcohol excess, DKA treatment, hyperparathyroidism, vitamin D deficiency. Severe deficiency causes muscle weakness, respiratory failure, haemolysis and heart failure; treat with oral or IV phosphate.",
      ],
    },
    {
      id: "ckd-mbd",
      heading: "CKD mineral and bone disorder",
      body: ["Falling kidney function causes phosphate retention, reduced calcitriol, low calcium and secondary hyperparathyroidism, leading to renal osteodystrophy and vascular calcification. Manage with phosphate control, active vitamin D, calcimimetics (cinacalcet), and parathyroidectomy for tertiary hyperparathyroidism (KDIGO 2017)."],
    },
  ],

  "polycystic-kidney-disease": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Autosomal dominant polycystic kidney disease (ADPKD) is the most common inherited kidney disease (about 1 in 1000), caused by PKD1 (85%, more severe) or PKD2 mutations. Multiple cysts progressively enlarge both kidneys, leading to kidney failure typically in the 50s to 60s. Autosomal recessive PKD is a rare, severe childhood form."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Often found on scans or family screening.",
        "- Hypertension (early, common), flank or back pain, visible haematuria (cyst rupture), cyst infection, kidney stones, UTIs, bilateral ballotable flank masses, progressive CKD.",
        "- Extrarenal: liver cysts (most common), intracranial berry aneurysms (risk of subarachnoid haemorrhage, higher with family history), mitral valve prolapse, colonic diverticula, abdominal hernias, pancreatic cysts.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Ultrasound diagnosis in at-risk individuals (Pei criteria): age 15 to 39 with 3 or more cysts in total, 40 to 59 with 2 or more cysts in each kidney.",
        "- MRI for total kidney volume (predicts progression; Mayo classification).",
        "- Genetic testing if imaging is equivocal or for living-related donor assessment.",
        "- Creatinine and eGFR, urine albumin, BP.",
        "- MR angiography screening for intracranial aneurysms if a family history of aneurysm or SAH, or a high-risk occupation.",
      ],
    },
    {
      id: "management",
      heading: "Management (KDIGO 2025)",
      body: [
        "- BP control with ACE inhibitor or ARB, target lower than usual (110/75 in younger patients with preserved function).",
        "- High water intake (2.5 to 3 L a day) to suppress vasopressin; low-salt diet; avoid NSAIDs.",
        "- Tolvaptan (vasopressin V2 antagonist) slows growth and decline in rapidly progressive disease; monitor liver function.",
        "- Pain: paracetamol, cyst aspiration or sclerotherapy, nephrectomy if needed.",
        "- Cyst infection: lipophilic antibiotics (fluoroquinolones, co-trimoxazole) for prolonged courses.",
        "- Plan RRT; transplantation outcomes are good.",
        "- Genetic counselling: each child has a 50% risk.",
      ],
    },
    {
      id: "complications",
      heading: "Complications and prognosis",
      body: ["- Kidney failure in about half of patients by age 60 (earlier with PKD1 and large kidneys), cyst haemorrhage and infection, stones, ruptured intracranial aneurysm, massive polycystic liver disease, cardiovascular disease from hypertension. Living-related donors must be screened carefully because they may carry the gene."],
    },
  ],
};
