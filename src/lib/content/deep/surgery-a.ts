import type { ArticleSection } from "../types";

/** Core general surgery topics in full. */
export const surgeryA: Record<string, ArticleSection[]> = {
  "acute-appendicitis": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Acute inflammation of the vermiform appendix, the commonest surgical emergency, with a lifetime risk of about 7 to 8%. Peak age 10 to 30 years."],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: ["Obstruction of the lumen (faecolith, lymphoid hyperplasia, rarely tumour or worms) causes mucus build-up, distension, bacterial overgrowth and ischaemia, leading to gangrene and perforation, typically within 24 to 72 hours. Pain moves from the umbilicus (visceral, midgut) to the right iliac fossa once the parietal peritoneum is irritated."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Central abdominal pain migrating to the right iliac fossa, anorexia, nausea, vomiting, low-grade fever.",
        "- Tenderness at McBurney's point, guarding, rebound or percussion tenderness.",
        "- Rovsing's sign (RIF pain on pressing the LIF), psoas sign (retrocaecal), obturator sign (pelvic).",
        "- Atypical in children, the elderly and pregnancy (pain higher in the abdomen).",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Full blood count (neutrophilia), CRP, urinalysis (mild pyuria possible), pregnancy test in every woman of childbearing age.",
        "- Scores: Alvarado (MANTRELS) or the Appendicitis Inflammatory Response (AIR) score to stratify risk.",
        "- Ultrasound first in children and young women; CT in adults when the diagnosis is unclear; MRI in pregnancy.",
      ],
    },
    {
      id: "differentials",
      heading: "Differential diagnosis",
      body: ["Mesenteric adenitis, gastroenteritis, ectopic pregnancy, ovarian cyst torsion or rupture, PID, UTI or ureteric colic, Meckel's diverticulitis, Crohn's disease, caecal cancer in older people, right lower lobe pneumonia in children."],
    },
    {
      id: "management",
      heading: "Management (WSES 2020)",
      body: [
        "- Nil by mouth, IV fluids, analgesia (does not mask signs), antiemetic.",
        "- Laparoscopic appendicectomy is the standard; prophylactic antibiotics at induction, continued for 3 to 5 days if complicated.",
        "- Selected uncomplicated cases (CT-confirmed, no faecolith) may be treated with antibiotics alone, with a recurrence rate of about 30 to 40% over 5 years.",
        "- Appendix mass: conservative treatment with antibiotics; consider colonoscopy in those over 40 to exclude cancer.",
        "- Appendix abscess: antibiotics and percutaneous drainage.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Perforation and generalised peritonitis, abscess, appendix mass, wound infection, adhesional obstruction, and in pregnancy, fetal loss."],
    },
  ],

  "small-bowel-obstruction": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Mechanical blockage of the small bowel lumen. Strangulation (compromised blood supply) and closed-loop obstruction are surgical emergencies."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: [
        "- Adhesions from previous surgery (about 60 to 75%).",
        "- Hernias (inguinal, femoral, incisional, internal): check all hernial orifices.",
        "- Others: Crohn's strictures, tumours, intussusception, volvulus, gallstone ileus, bezoars, TB (ileocaecal), ascaris worm bolus in children in endemic areas.",
      ],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: ["Bowel proximal to the block dilates with gas and fluid; secretion rises and absorption falls, causing third-space fluid loss, vomiting, hypovolaemia and electrolyte disturbance. Rising intraluminal pressure compromises venous then arterial flow, causing ischaemia, bacterial translocation and perforation."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Colicky central abdominal pain, vomiting (early and bilious in proximal obstruction), abdominal distension, absolute constipation (late in proximal obstruction).",
        "- Tinkling bowel sounds.",
        "- Signs of strangulation: constant severe pain, fever, tachycardia, peritonism, raised lactate, leucocytosis.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Bloods: full blood count, urea and electrolytes, lactate, amylase, venous gas, group and save.",
        "- Abdominal X-ray: dilated central small bowel loops over 3 cm with valvulae conniventes crossing the whole width.",
        "- CT abdomen with contrast: confirms the site and cause and shows signs of ischaemia or closed loop.",
        "- Water-soluble contrast (Gastrografin) study in adhesional obstruction: contrast in the colon within 24 hours predicts non-operative resolution.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- 'Drip and suck': IV fluids with potassium, nasogastric tube to decompress, catheter and fluid balance chart, analgesia.",
        "- Adhesional obstruction without signs of strangulation: non-operative management for up to 72 hours with a contrast study.",
        "- Surgery (laparotomy or laparoscopy) for strangulation, closed loop, peritonitis, hernia, failure of conservative management, or no previous surgery (no adhesions to explain it).",
        "- Resect non-viable bowel.",
      ],
    },
  ],

  "acute-cholecystitis": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Acute inflammation of the gallbladder, usually caused by a gallstone blocking the cystic duct (90 to 95%). Acalculous cholecystitis occurs in critically ill patients."],
    },
    {
      id: "aetiology",
      heading: "Gallstone risk factors",
      body: ["- Female, over 40, obesity, pregnancy, rapid weight loss, oral contraceptives, family history, haemolysis (pigment stones in thalassaemia and spherocytosis), ileal disease."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Constant right upper quadrant pain over 6 hours, radiating to the right shoulder, with fever, nausea and vomiting.",
        "- Murphy's sign: inspiratory arrest on palpation of the right upper quadrant.",
        "- Compare: biliary colic (pain under 6 hours, no fever); cholangitis (Charcot's triad: fever, jaundice, RUQ pain; Reynolds' pentad adds confusion and shock); obstructive jaundice from a common bile duct stone.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Full blood count, CRP, liver function tests, amylase or lipase.",
        "- Ultrasound: gallstones, thickened gallbladder wall (over 3 mm), pericholecystic fluid, sonographic Murphy's sign; check the common bile duct diameter.",
        "- MRCP if a duct stone is suspected; HIDA scan if ultrasound is equivocal.",
        "- Severity grading: Tokyo Guidelines 2018.",
      ],
    },
    {
      id: "management",
      heading: "Management (Tokyo Guidelines 2018)",
      body: [
        "- IV fluids, analgesia, antibiotics (such as co-amoxiclav or ceftriaxone with metronidazole per local policy).",
        "- Early laparoscopic cholecystectomy within 72 hours (up to a week) of symptoms for fit patients.",
        "- Unfit or severe cases: percutaneous cholecystostomy, with interval cholecystectomy later.",
        "- Common bile duct stones: ERCP before or during surgery. Cholangitis needs urgent biliary drainage (ERCP) with antibiotics.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Empyema, gangrene and perforation of the gallbladder, Mirizzi syndrome, cholecystoenteric fistula and gallstone ileus, cholangitis, pancreatitis."],
    },
  ],

  "acute-pancreatitis": [
    {
      id: "definition",
      heading: "Definition",
      body: [
        "Acute inflammation of the pancreas. Diagnosis needs two of three (revised Atlanta 2012): typical epigastric pain, serum lipase or amylase at least three times the upper limit, characteristic imaging.",
        "Severity: mild (no organ failure), moderately severe (transient organ failure under 48 hours or local complications), severe (persistent organ failure over 48 hours).",
      ],
    },
    {
      id: "aetiology",
      heading: "Causes (I GET SMASHED)",
      body: ["- Gallstones and alcohol cause about 80%.", "- Others: idiopathic, trauma, steroids, mumps and other infections, autoimmune, scorpion venom, hypertriglyceridaemia (over 11 mmol/L), hypercalcaemia, ERCP, drugs (azathioprine, valproate, thiazides, sodium valproate)."],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: ["Premature activation of trypsin within acinar cells causes autodigestion, inflammation and, in severe cases, a systemic inflammatory response with capillary leak, ARDS, AKI and shock. Necrosis can become infected, usually after the first week."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: ["- Severe epigastric pain radiating to the back, relieved by sitting forward; vomiting.", "- Tachycardia, fever, hypotension, epigastric tenderness, reduced bowel sounds.", "- Rare signs of haemorrhagic pancreatitis: Grey Turner's (flank) and Cullen's (periumbilical) bruising."],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Lipase (preferred) or amylase.",
        "- Full blood count, urea and electrolytes, CRP (over 150 mg/L at 48 hours suggests severe disease), liver tests, calcium, glucose, triglycerides, arterial blood gas.",
        "- Severity scores: modified Glasgow (Imrie) criteria (PANCREAS) at 48 hours, BISAP.",
        "- Ultrasound for gallstones in all; CT with contrast only if the diagnosis is uncertain or after 72 hours to assess necrosis when the patient is not improving.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Goal-directed IV fluid (moderate rather than aggressive: Ringer's lactate, about 1.5 mL/kg/h after a bolus if hypovolaemic), avoiding overload.",
        "- Analgesia (opioids are acceptable), antiemetics, oxygen.",
        "- Early oral feeding as tolerated (within 24 to 72 hours); enteral (nasogastric or nasojejunal) feeding in severe disease rather than parenteral.",
        "- No prophylactic antibiotics; treat proven infection, including infected necrosis.",
        "- Gallstone pancreatitis: urgent ERCP only with cholangitis; cholecystectomy during the same admission for mild cases.",
        "- ICU for organ failure.",
        "- Infected necrosis: step-up approach (antibiotics, percutaneous or endoscopic drainage, then necrosectomy if needed), ideally delayed to 4 weeks when walled off.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Local: acute peripancreatic fluid collection, pseudocyst (after 4 weeks), necrosis and walled-off necrosis, splenic vein thrombosis, pseudoaneurysm.", "- Systemic: ARDS, AKI, shock, DIC, hypocalcaemia, hyperglycaemia.", "- Long term: recurrent pancreatitis, chronic pancreatitis, diabetes, exocrine insufficiency."],
    },
  ],

  hernias: [
    {
      id: "definition",
      heading: "Definition",
      body: ["A hernia is the protrusion of a viscus or part of a viscus through a defect in the wall of its containing cavity. Abdominal wall hernias are among the commonest surgical conditions."],
    },
    {
      id: "classification",
      heading: "Types",
      body: [
        "- Indirect inguinal (most common, all ages): through the deep ring, lateral to the inferior epigastric vessels, can enter the scrotum; patent processus vaginalis in children.",
        "- Direct inguinal: through a weak posterior wall (Hesselbach's triangle), medial to the inferior epigastric vessels, in older men.",
        "- Femoral: below and lateral to the pubic tubercle, more common in women, high strangulation risk.",
        "- Umbilical (infants: usually close by 3 to 5 years), paraumbilical (adults), incisional, epigastric, Spigelian, obturator.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Lump that appears on standing or coughing and reduces on lying; dragging discomfort.",
        "- Examine standing: cough impulse, reducibility, relation to the pubic tubercle (inguinal above and medial, femoral below and lateral). Control at the deep ring to separate indirect from direct (unreliable).",
        "- Complications: irreducible (incarcerated), obstructed (bowel obstruction features), strangulated (tender, red, tense lump with systemic upset).",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Usually clinical.", "- Ultrasound for an uncertain groin lump or occult hernia; CT for complex incisional hernias or suspected obstruction."],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Inguinal hernia in adults: mesh repair (open Lichtenstein or laparoscopic TEP or TAPP); watchful waiting is reasonable for minimally symptomatic men.",
        "- Children's inguinal hernias: herniotomy soon after diagnosis (urgently in infants due to incarceration risk).",
        "- Femoral hernia: repair promptly due to strangulation risk.",
        "- Strangulated or obstructed hernia: emergency surgery with assessment of bowel viability.",
        "- Reduce risk factors: chronic cough, constipation, prostatism, obesity, smoking.",
      ],
    },
  ],

  "perforated-viscus": [
    {
      id: "definition",
      heading: "Definition",
      body: ["A hole in the wall of a hollow organ (stomach, duodenum, small bowel, colon) releasing contents into the peritoneal cavity, causing peritonitis. A surgical emergency."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: ["- Perforated peptic ulcer (NSAIDs, H. pylori, smoking, steroids).", "- Perforated diverticulitis, colorectal cancer, appendicitis.", "- Typhoid perforation of the ileum, trauma, iatrogenic (endoscopy), ischaemic bowel, toxic megacolon, Boerhaave's (oesophagus)."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Sudden severe abdominal pain, often generalising, worse on movement; the patient lies still.",
        "- Board-like rigidity, guarding, rebound tenderness, absent bowel sounds, loss of liver dullness.",
        "- Tachycardia, fever, then signs of sepsis and shock. Elderly patients and those on steroids may have few signs.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Erect chest X-ray (sitting up for 10 minutes): free gas under the diaphragm in about 75%.",
        "- CT abdomen and pelvis is more sensitive and shows the site.",
        "- Full blood count, CRP, urea and electrolytes, amylase (to exclude pancreatitis), lactate, blood gas, group and cross-match, blood cultures.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Resuscitate: IV fluids, nil by mouth, nasogastric tube, catheter, analgesia.",
        "- Broad-spectrum IV antibiotics (such as piperacillin-tazobactam or ceftriaxone plus metronidazole) and IV PPI for peptic perforation.",
        "- Emergency laparotomy or laparoscopy: omental (Graham) patch for perforated ulcer with peritoneal washout; resection (Hartmann's procedure) for perforated diverticulitis or cancer.",
        "- Selected small sealed perforations in unfit patients may be managed conservatively (Taylor approach).",
        "- After ulcer repair: test and eradicate H. pylori; stop NSAIDs.",
      ],
    },
  ],

  "colorectal-cancer": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Adenocarcinoma of the colon or rectum, arising mostly from adenomatous polyps over about 10 years (adenoma-carcinoma sequence). A common cancer worldwide; incidence in Sri Lanka is rising, including in younger adults."],
    },
    {
      id: "aetiology",
      heading: "Risk factors",
      body: [
        "- Age over 50, family history, inherited syndromes (Lynch syndrome: HNPCC; familial adenomatous polyposis).",
        "- Ulcerative colitis and Crohn's colitis.",
        "- Diet high in red and processed meat and low in fibre, obesity, inactivity, smoking, alcohol, diabetes.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Right-sided: iron deficiency anaemia, weight loss, right iliac fossa mass (often late).",
        "- Left-sided and rectal: change in bowel habit, rectal bleeding (dark blood mixed with stool), tenesmus, obstruction.",
        "- Emergencies: large bowel obstruction, perforation.",
        "- Metastases: liver (hepatomegaly, jaundice), lung, peritoneum.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Colonoscopy with biopsy (gold standard); CT colonography if colonoscopy is unsuitable.",
        "- FIT (faecal immunochemical test) to triage symptomatic patients in primary care (NICE DG56).",
        "- Staging: CT chest, abdomen and pelvis; MRI pelvis for rectal cancer; CEA as a baseline for follow-up.",
        "- Full blood count, iron studies, liver tests.",
        "- TNM staging; mismatch repair (MMR) testing of all tumours for Lynch syndrome.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Multidisciplinary team decision.",
        "- Colon cancer: surgical resection (right or left hemicolectomy, sigmoid colectomy) with lymph nodes; adjuvant chemotherapy (FOLFOX or CAPOX) for stage III and high-risk stage II.",
        "- Rectal cancer: total mesorectal excision (anterior resection or abdominoperineal resection), with neoadjuvant chemoradiotherapy for locally advanced tumours; organ preservation in complete responders.",
        "- Metastatic disease: chemotherapy plus targeted agents (anti-EGFR for RAS wild-type, anti-VEGF), resection of limited liver or lung metastases, immunotherapy for MMR-deficient tumours.",
        "- Obstruction: stent as a bridge or emergency resection with or without stoma.",
        "- Follow-up with CEA and CT for 3 to 5 years, and colonoscopy.",
      ],
    },
    {
      id: "prevention",
      heading: "Screening and prevention",
      body: ["Population screening (FIT or colonoscopy) from 45 to 50 in many countries; earlier colonoscopy surveillance for those with strong family history, Lynch syndrome, FAP or inflammatory bowel disease. Polypectomy prevents cancer."],
    },
  ],

  "breast-lump": [
    {
      id: "overview",
      heading: "Overview",
      body: ["Most breast lumps are benign, but every new lump needs triple assessment to exclude cancer. Breast cancer is the commonest cancer in Sri Lankan women, often presenting at a later stage than in high-income countries."],
    },
    {
      id: "differentials",
      heading: "Causes",
      body: [
        "- Fibroadenoma: smooth, mobile, painless 'breast mouse' in women under 35.",
        "- Cysts: smooth, sometimes tender, in women 35 to 55.",
        "- Fibrocystic change (lumpiness, cyclical pain).",
        "- Breast abscess: painful, red, hot, usually during breastfeeding.",
        "- Fat necrosis after trauma (can mimic cancer), duct ectasia, intraductal papilloma (bloody discharge), phyllodes tumour.",
        "- Breast cancer: hard, irregular, fixed lump, skin tethering or peau d'orange, nipple inversion or bloody discharge, axillary nodes.",
      ],
    },
    {
      id: "clinical-features",
      heading: "History and examination",
      body: [
        "- Duration, change with menstrual cycle, pain, nipple discharge, skin change, previous breast problems.",
        "- Risk factors: age, family history (BRCA1 and 2), early menarche, late menopause, nulliparity or late first pregnancy, no breastfeeding, HRT, obesity, alcohol, previous chest radiotherapy.",
        "- Examine both breasts and axillae sitting and lying: size, shape, consistency, mobility, fixity to skin or chest wall.",
      ],
    },
    {
      id: "investigations",
      heading: "Triple assessment",
      body: [
        "- Clinical examination.",
        "- Imaging: ultrasound under 35 to 40 years; mammography plus ultrasound over that age.",
        "- Tissue: core needle biopsy (histology plus ER, PR and HER2 receptors); fine needle aspiration for cysts or axillary nodes.",
        "Each part is scored 1 (normal) to 5 (malignant). Any discordant result needs further assessment.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Fibroadenoma: reassure if small and confirmed on biopsy; excise if large, growing or the patient wishes.",
        "- Cyst: aspirate; investigate if blood-stained or residual mass.",
        "- Abscess: antibiotics (flucloxacillin), needle aspiration or incision and drainage; continue breastfeeding or expressing.",
        "- Breast cancer: multidisciplinary management with surgery (breast-conserving surgery plus radiotherapy, or mastectomy), sentinel node biopsy or axillary clearance, and systemic therapy guided by receptors (endocrine therapy for ER-positive: tamoxifen or aromatase inhibitors; trastuzumab for HER2-positive; chemotherapy).",
      ],
    },
    {
      id: "prevention",
      heading: "Early detection",
      body: ["Breast awareness and clinical breast examination (Well Woman Clinics in Sri Lanka), mammographic screening where available, genetic counselling for high-risk families."],
    },
  ],
};
