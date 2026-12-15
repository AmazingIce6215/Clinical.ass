import type { Article } from "../types";

const checked = { status: "author-checked", checkedAt: "2026-12-15", by: "Orizon editorial" } as const;

export const paper2MoreArticles: Article[] = [
  {
    slug: "small-bowel-obstruction",
    title: "Small bowel obstruction",
    subject: "surgery",
    aliases: ["SBO", "intestinal obstruction", "adhesions", "ASBO", "drip and suck", "Gastrografin"],
    summary: "Colicky pain, vomiting, distension and absolute constipation. Adhesions are the commonest cause in a previously operated abdomen; hernias in the rest. Most adhesional obstruction settles with conservative care.",
    nutshell: [
      "Four cardinal features: colicky abdominal pain, vomiting, distension and absolute constipation. Proximal obstruction vomits early; distal obstruction distends more.",
      "Causes: adhesions (most common after surgery), hernias (always examine the groins), tumours, and less often volvulus or intussusception.",
      "CT with contrast confirms the level and cause and looks for ischaemia.",
      "Adhesional obstruction without ischaemia: nil by mouth, IV fluids, nasogastric decompression and correction of electrolytes.",
      "Water-soluble contrast (Gastrografin) is diagnostic and may be therapeutic: contrast in the colon within 24 hours predicts resolution.",
    ],
    redFlags: [
      "Constant pain, fever, tachycardia, peritonism or rising lactate: strangulation; operate.",
      "An irreducible tender hernia with obstruction: urgent surgery.",
    ],
    sections: [
      {
        id: "x-ray",
        heading: "On the X-ray",
        body: [
          "Dilated small bowel loops lie centrally, measure more than about 3 cm, and show valvulae conniventes that cross the whole width of the bowel. Large bowel haustra do not cross the whole width.",
        ],
      },
    ],
    consultantAsks: ["What are the causes in this patient?", "When would you operate?", "How does Gastrografin help?"],
    calculators: [],
    sourceIds: ["wses-asbo-2018"],
    review: checked,
  },
  {
    slug: "acute-cholecystitis",
    title: "Gallstones and acute cholecystitis",
    subject: "surgery",
    aliases: ["cholecystitis", "biliary colic", "gallstones", "cholangitis", "Murphy sign", "Charcot triad", "Tokyo guidelines"],
    summary: "Gallstone disease ranges from biliary colic to cholecystitis, cholangitis and pancreatitis. Ultrasound is the first test; early laparoscopic cholecystectomy is preferred for cholecystitis.",
    nutshell: [
      "Biliary colic: right upper quadrant or epigastric pain, often after fatty meals, settling within hours, without fever.",
      "Acute cholecystitis: persistent right upper quadrant pain, fever, raised inflammatory markers and a positive Murphy's sign.",
      "Ultrasound shows stones, a thick gallbladder wall, pericholecystic fluid and a sonographic Murphy's sign.",
      "Treatment: fluids, analgesia, antibiotics, and early laparoscopic cholecystectomy (ideally within 1 week of onset) in fit patients.",
      "Cholangitis: Charcot's triad of fever, jaundice and right upper quadrant pain. Needs antibiotics and biliary drainage, usually ERCP.",
    ],
    redFlags: [
      "Reynolds' pentad (Charcot's triad plus confusion and hypotension): severe cholangitis; urgent drainage.",
      "Gallbladder perforation or gangrene: worsening peritonism; surgery or drainage.",
    ],
    sections: [
      {
        id: "severity",
        heading: "Tokyo severity grading",
        body: [
          "Grade I is mild. Grade II (moderate) has features such as a raised white cell count above 18,000, a palpable tender mass, symptoms for more than 72 hours, or marked local inflammation. Grade III (severe) has organ dysfunction. Very unfit patients with severe disease may need percutaneous cholecystostomy.",
        ],
      },
    ],
    consultantAsks: ["What is Murphy's sign?", "What is Charcot's triad?", "When should she have her gallbladder removed?"],
    calculators: [],
    sourceIds: ["tokyo-2018"],
    review: checked,
  },
  {
    slug: "head-injury",
    title: "Head injury",
    subject: "surgery",
    aliases: ["traumatic brain injury", "TBI", "extradural haematoma", "subdural haematoma", "CT head rules", "concussion"],
    summary: "Assess with ATLS principles and the Glasgow Coma Scale, decide on CT using validated rules, and look for the expanding haematoma that needs surgery.",
    nutshell: [
      "Protect the cervical spine and assess airway, breathing and circulation first; hypoxia and hypotension worsen brain injury.",
      "GCS 8 or less: secure the airway.",
      "CT head within 1 hour for GCS below 13 on first assessment, GCS below 15 at 2 hours, suspected open or depressed skull fracture, signs of base of skull fracture, post-traumatic seizure, focal deficit, or more than one episode of vomiting.",
      "Patients on anticoagulants with a head injury and no other CT indication should be considered for a CT within 8 hours.",
      "Extradural haematoma: classically a lucid interval, then rapid deterioration; lens-shaped on CT.",
    ],
    redFlags: [
      "Falling GCS, a new unequal pupil or Cushing's response (hypertension and bradycardia): rising intracranial pressure; neurosurgery now.",
      "Clear fluid from the nose or ear, Battle's sign or raccoon eyes: base of skull fracture.",
    ],
    sections: [
      {
        id: "types",
        heading: "Haematoma types",
        body: [
          "- Extradural: usually middle meningeal artery bleeding after a temporal fracture; biconvex (lens-shaped) and limited by suture lines.",
          "- Acute subdural: torn bridging veins; crescent-shaped and crosses suture lines. Chronic subdural is common in older people and those on anticoagulants.",
        ],
      },
    ],
    consultantAsks: ["What is his GCS?", "Does he need a CT and how soon?", "How do extradural and subdural haematomas differ?"],
    calculators: ["gcs", "canadian-ct-head", "pecarn-head"],
    sourceIds: ["nice-ng232", "atls"],
    review: checked,
  },
  {
    slug: "acute-limb-ischaemia",
    title: "Acute limb ischaemia",
    subject: "surgery",
    aliases: ["ALI", "embolus", "acute arterial occlusion", "6 Ps", "cold leg", "embolectomy"],
    summary: "A sudden fall in limb perfusion that threatens the limb. Recognise the 6 Ps, start heparin and get vascular surgery to revascularise within hours.",
    nutshell: [
      "The 6 Ps: pain, pallor, pulselessness, perishingly cold, paraesthesia and paralysis.",
      "Sensory loss and muscle weakness mean the limb is immediately threatened.",
      "Causes: embolus (often from atrial fibrillation) or thrombosis on existing atherosclerosis.",
      "Give IV unfractionated heparin promptly unless contraindicated, and call vascular surgery.",
      "Treatment: embolectomy, thrombolysis or bypass depending on the cause and severity; fasciotomy may be needed after reperfusion.",
    ],
    redFlags: [
      "Fixed mottling and a rigid, paralysed limb: irreversible ischaemia; amputation may be needed.",
      "Pain on passive movement after revascularisation: compartment syndrome.",
    ],
    sections: [
      {
        id: "embolus-vs-thrombus",
        heading: "Embolus or thrombosis?",
        body: [
          "Embolus: sudden onset, a source such as atrial fibrillation, and normal pulses in the other leg. Thrombosis: previous claudication, absent pulses in both legs, and a less abrupt onset because collaterals have formed.",
        ],
      },
    ],
    consultantAsks: ["What are the 6 Ps?", "Is this an embolus or thrombosis?", "What complication follows reperfusion?"],
    calculators: [],
    sourceIds: ["esvs-ali-2020"],
    review: checked,
  },
  {
    slug: "renal-colic",
    title: "Renal colic",
    subject: "surgery",
    aliases: ["ureteric colic", "kidney stone", "urolithiasis", "nephrolithiasis", "loin to groin pain"],
    summary: "Severe colicky loin pain radiating to the groin from a ureteric stone. Give an NSAID, confirm with non-contrast CT, and drain urgently if the kidney is obstructed and infected.",
    nutshell: [
      "Sudden severe loin pain radiating to the groin; the patient cannot keep still. Haematuria is common.",
      "Non-contrast CT of the kidneys, ureters and bladder is the investigation of choice in adults; ultrasound in pregnancy and children.",
      "NSAIDs (such as diclofenac) are first-line analgesia if not contraindicated.",
      "Stones under about 5 mm usually pass on their own; alpha-blockers may help distal ureteric stones over 5 mm.",
      "Larger or non-passing stones: ureteroscopy, shock wave lithotripsy or percutaneous nephrolithotomy.",
    ],
    redFlags: [
      "Fever with an obstructed kidney: urinary sepsis; emergency decompression by nephrostomy or ureteric stent.",
      "Stone in a single kidney or bilateral obstruction with rising creatinine: urgent urology.",
    ],
    sections: [
      {
        id: "differentials",
        heading: "Do not miss",
        body: [
          "In an older patient with 'renal colic', consider a leaking abdominal aortic aneurysm. In women, ectopic pregnancy.",
        ],
      },
    ],
    consultantAsks: ["Which imaging would you request?", "When is drainage urgent?", "What else could cause this pain in a 70-year-old?"],
    calculators: [],
    sourceIds: ["eau-urolithiasis"],
    review: checked,
  },
  {
    slug: "breast-lump",
    title: "Breast lump",
    subject: "surgery",
    aliases: ["breast mass", "triple assessment", "breast cancer", "fibroadenoma", "breast abscess", "two-week wait"],
    summary: "Every breast lump gets triple assessment: clinical examination, imaging and tissue sampling. Know which features need urgent referral.",
    nutshell: [
      "Triple assessment: history and examination, imaging (ultrasound under about 35 to 40 years, mammography with ultrasound above), and core needle biopsy.",
      "Fibroadenoma: smooth, mobile, painless lump in young women ('breast mouse').",
      "Cancer: hard, irregular, fixed lump; skin tethering, peau d'orange, nipple retraction, bloody nipple discharge, or axillary nodes.",
      "Urgent referral for women aged 30 and over with an unexplained breast lump, and for 50 and over with nipple discharge, retraction or other worrying changes.",
      "Breast abscess, usually in lactating women: aspirate or drain and give antibiotics; continue breastfeeding if possible.",
    ],
    redFlags: [
      "A lump that persists after the abscess has been treated: biopsy to exclude cancer.",
      "Skin changes or a fixed lump at any age: urgent referral.",
    ],
    sections: [
      {
        id: "staging",
        heading: "If cancer is confirmed",
        body: [
          "Receptor status (oestrogen, progesterone, HER2) guides treatment with hormonal therapy, anti-HER2 agents or chemotherapy, alongside surgery and radiotherapy.",
        ],
      },
    ],
    consultantAsks: ["What is triple assessment?", "How would you tell a fibroadenoma from cancer?", "Who needs urgent referral?"],
    calculators: [],
    sourceIds: ["nice-ng12"],
    review: checked,
  },
  {
    slug: "testicular-torsion",
    title: "Testicular torsion and the acute scrotum",
    subject: "surgery",
    aliases: ["torsion", "acute scrotum", "epididymo-orchitis", "torsion of the testis", "bell clapper"],
    summary: "A urological emergency of boys and young men. Sudden severe testicular pain is torsion until proven otherwise: explore within hours.",
    nutshell: [
      "Peak incidence in adolescence; sudden severe testicular pain, often with nausea and vomiting.",
      "The testis may lie high and horizontal, and the cremasteric reflex is usually absent.",
      "Do not delay surgery for imaging when torsion is likely.",
      "Testicular salvage is highest within about 6 hours of onset and falls sharply after.",
      "Surgery: detorsion and fixation of both testes (bilateral orchidopexy).",
    ],
    redFlags: [
      "Pain onset within the last few hours in an adolescent: emergency scrotal exploration.",
      "Abdominal pain in a boy: always examine the testes.",
    ],
    sections: [
      {
        id: "differentials",
        heading: "Differentials",
        body: [
          "Epididymo-orchitis (gradual onset, dysuria, fever, often sexually transmitted in younger men), torsion of a testicular appendage (blue dot sign), and incarcerated inguinal hernia.",
        ],
      },
    ],
    consultantAsks: ["How long do we have?", "Why fix both testes?", "How would you tell epididymo-orchitis apart?"],
    calculators: [],
    sourceIds: ["eau-paed-urology"],
    review: checked,
  },
  {
    slug: "antepartum-haemorrhage",
    title: "Antepartum haemorrhage",
    subject: "obstetrics-gynaecology",
    aliases: ["APH", "placenta praevia", "placental abruption", "abruptio placentae", "vasa praevia", "bleeding in pregnancy"],
    summary: "Bleeding from the genital tract after 24 weeks and before birth. Abruption and placenta praevia are the main causes; resuscitate the mother first.",
    nutshell: [
      "Placenta praevia: painless, often recurrent bright red bleeding; soft, non-tender uterus; the fetal head is often high or malpresenting.",
      "Placental abruption: painful bleeding with a tender, tense ('woody') uterus; shock may be out of proportion to visible loss.",
      "Never do a digital vaginal examination until placenta praevia is excluded by ultrasound.",
      "Give anti-D to RhD-negative women after any antepartum haemorrhage.",
      "Steroids for fetal lung maturity if delivery before 35 weeks is likely.",
    ],
    redFlags: [
      "Maternal shock or fetal distress: deliver urgently after resuscitation.",
      "Abruption can cause disseminated intravascular coagulation: check clotting and fibrinogen.",
    ],
    sections: [
      {
        id: "risk-factors",
        heading: "Risk factors",
        body: [
          "- Abruption: pre-eclampsia and hypertension, smoking, cocaine, abdominal trauma, previous abruption, and sudden decompression of the uterus.",
          "- Praevia: previous caesarean section, multiparity, advanced maternal age, assisted conception and smoking.",
        ],
      },
    ],
    consultantAsks: ["How do you tell praevia from abruption?", "What must you avoid in examination?", "What blood tests are needed?"],
    calculators: [],
    sourceIds: ["rcog-gtg63", "rcog-gtg27a"],
    review: checked,
  },
  {
    slug: "normal-labour",
    title: "Normal labour",
    subject: "obstetrics-gynaecology",
    aliases: ["labour", "stages of labour", "partogram", "cervical dilatation", "active phase", "third stage", "AMTSL"],
    summary: "Know the stages of labour, what normal progress looks like, and the routine care that prevents harm, including active management of the third stage.",
    nutshell: [
      "First stage: from the onset of labour to full cervical dilatation. WHO (2018) defines the active first stage as starting from 5 cm.",
      "A cervical dilatation rate of 1 cm an hour is no longer used alone to diagnose slow progress in the active first stage.",
      "Second stage: full dilatation to birth of the baby. Third stage: birth of the baby to delivery of the placenta.",
      "Active management of the third stage: oxytocin 10 IU IM after birth, delayed cord clamping and controlled cord traction.",
      "Monitor fetal heart intermittently in low-risk labour; continuous CTG when risk factors are present.",
    ],
    redFlags: [
      "Meconium-stained liquor, abnormal fetal heart rate, fever or bleeding: escalate.",
      "Prolonged second stage: assess for instrumental delivery or caesarean section.",
    ],
    sections: [
      {
        id: "mechanism",
        heading: "Mechanism of labour",
        body: [
          "For a vertex presentation: engagement, descent, flexion, internal rotation, extension, restitution, external rotation and expulsion.",
        ],
      },
    ],
    consultantAsks: ["What are the stages of labour?", "How do you manage the third stage?", "When would you start continuous CTG?"],
    calculators: ["bishop", "apgar"],
    sourceIds: ["who-intrapartum-2018", "who-pph-2012"],
    review: checked,
  },
  {
    slug: "anaemia-in-pregnancy",
    title: "Anaemia in pregnancy",
    subject: "obstetrics-gynaecology",
    aliases: ["iron deficiency anaemia pregnancy", "haemoglobin pregnancy", "iron and folic acid", "IV iron"],
    summary: "Common in Sri Lanka and worldwide, mostly from iron deficiency. Screen, supplement and treat early so the woman enters labour with good reserves.",
    nutshell: [
      "WHO defines anaemia in pregnancy as haemoglobin below 11 g/dL.",
      "WHO recommends daily oral iron (30 to 60 mg elemental iron) and folic acid (400 micrograms) for all pregnant women.",
      "Iron deficiency is the commonest cause; also consider thalassaemia trait (common in Sri Lanka), folate or B12 deficiency and hookworm.",
      "Oral iron is first-line; IV iron when oral iron is not tolerated or not working, or late in pregnancy with low haemoglobin.",
      "Take oral iron away from tea, coffee and calcium, which reduce absorption.",
    ],
    redFlags: [
      "Severe anaemia (haemoglobin below 7 g/dL) or symptoms near term: urgent senior review and a plan for delivery.",
      "Low MCV that does not respond to iron: check haemoglobin electrophoresis for thalassaemia.",
    ],
    sections: [
      {
        id: "why",
        heading: "Why it matters",
        body: [
          "Anaemia increases the risk of postpartum haemorrhage complications, the need for transfusion, preterm birth and low birth weight.",
        ],
      },
    ],
    consultantAsks: ["What is the cut-off for anaemia in pregnancy?", "What else causes a low MCV here?", "When would you give IV iron?"],
    calculators: ["mentzer-index"],
    sourceIds: ["who-anc-2016"],
    review: checked,
  },
  {
    slug: "contraception",
    title: "Contraception",
    subject: "obstetrics-gynaecology",
    aliases: ["family planning", "COCP", "pill", "IUCD", "copper coil", "implant", "DMPA", "emergency contraception", "UKMEC", "WHO MEC"],
    summary: "Match the method to the woman using the WHO Medical Eligibility Criteria. Long-acting reversible methods are the most effective.",
    nutshell: [
      "WHO Medical Eligibility Criteria score each method from 1 (no restriction) to 4 (unacceptable health risk).",
      "Long-acting reversible contraception (implant, copper IUD, hormonal IUD) has typical-use failure rates below 1% a year.",
      "Combined hormonal contraception is category 4 for women with migraine with aura, current breast cancer, history of venous thromboembolism, and smokers of 15 or more cigarettes a day aged 35 or over.",
      "Emergency contraception: a copper IUD within 5 days is the most effective; levonorgestrel within 72 hours; ulipristal within 120 hours.",
      "Enzyme-inducing drugs (such as rifampicin, carbamazepine) reduce the effect of the pill and implant.",
    ],
    redFlags: [
      "Calf pain, chest pain or breathlessness on the combined pill: think venous thromboembolism.",
      "Pain and a positive pregnancy test with an IUD: exclude ectopic pregnancy.",
    ],
    sections: [
      {
        id: "postpartum",
        heading: "After birth",
        body: [
          "Progestogen-only methods and the copper IUD (inserted within 48 hours or after 4 weeks) are suitable after delivery. Combined methods are avoided in the first weeks after birth because of clot risk, and early while breastfeeding.",
        ],
      },
    ],
    consultantAsks: ["Which method is most effective?", "Who cannot take the combined pill?", "What are the emergency options?"],
    calculators: [],
    sourceIds: ["who-mec-2015"],
    review: checked,
  },
  {
    slug: "cervical-screening",
    title: "Cervical cancer screening",
    subject: "obstetrics-gynaecology",
    aliases: ["Pap smear", "HPV test", "cervical cytology", "CIN", "colposcopy", "VIA", "HPV vaccine"],
    summary: "Cervical cancer is caused by persistent high-risk HPV infection and is largely preventable through vaccination and screening.",
    nutshell: [
      "Persistent infection with high-risk HPV types, especially 16 and 18, causes nearly all cervical cancers.",
      "WHO recommends HPV DNA testing as the primary screening test, starting at 30 years and repeating every 5 to 10 years in the general population.",
      "Women living with HIV start at 25 and are screened more often.",
      "Positive results lead to triage (cytology, visual inspection or colposcopy) and treatment of precancer, for example with thermal ablation or LLETZ.",
      "HPV vaccination of girls before sexual debut is the most effective prevention; Sri Lanka includes it in the school programme.",
    ],
    redFlags: [
      "Post-coital or intermenstrual bleeding: examine the cervix, do not rely on a screening test alone.",
      "A visible cervical lesion: refer for colposcopy and biopsy whatever the screening history.",
    ],
    sections: [
      {
        id: "cin",
        heading: "Precancer",
        body: [
          "Cervical intraepithelial neoplasia (CIN) is graded 1 to 3 by the depth of abnormal cells. CIN 1 often regresses; CIN 2 and 3 are treated.",
        ],
      },
    ],
    consultantAsks: ["What causes cervical cancer?", "What is the primary screening test now?", "What happens after a positive test?"],
    calculators: [],
    sourceIds: ["who-cervical-2021"],
    review: checked,
  },
];
