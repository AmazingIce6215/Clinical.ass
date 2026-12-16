import type { Article } from "../types";

const checked = { status: "author-checked", checkedAt: "2026-12-15", by: "Orizon editorial" } as const;

export const paper2Articles: Article[] = [
  {
    slug: "acute-appendicitis",
    title: "Acute appendicitis",
    subject: "surgery",
    aliases: ["appendicitis", "RIF pain", "right iliac fossa", "McBurney", "appendix mass", "appendicectomy"],
    summary: "The commonest surgical emergency of the abdomen. Diagnose clinically with scores and imaging where needed; treat with appendicectomy or, in selected uncomplicated cases, antibiotics.",
    nutshell: [
      "Classic story: central abdominal pain that moves to the right iliac fossa, with anorexia, nausea and low-grade fever.",
      "Signs: tenderness at McBurney's point, guarding, Rovsing's sign, psoas and obturator signs.",
      "The Alvarado score helps stratify risk. Ultrasound first in children and pregnancy; CT in adults when unsure.",
      "Appendicectomy (usually laparoscopic) is standard. Antibiotics alone are an option for selected uncomplicated cases.",
      "An appendix mass is usually treated conservatively first.",
    ],
    redFlags: [
      "Generalised peritonitis or sepsis: perforation. Resuscitate and operate.",
      "Pregnant woman with right-sided pain: the appendix moves upwards; do not delay imaging.",
    ],
    sections: [
      {
        id: "differentials",
        heading: "Differentials to exclude",
        body: [
          "Mesenteric adenitis, ectopic pregnancy and ovarian pathology (always do a pregnancy test in women of reproductive age), urinary tract infection or stone, Meckel's diverticulitis, Crohn's disease, and in older patients caecal carcinoma.",
        ],
      },
    ],
    consultantAsks: [
      "What is the Alvarado score?",
      "What would you exclude in a young woman?",
      "How do you manage an appendix mass?",
    ],
    calculators: ["alvarado"],
    sourceIds: ["wses-appendicitis-2020"],
    review: checked,
  },
  {
    slug: "acute-pancreatitis",
    title: "Acute pancreatitis",
    subject: "surgery",
    aliases: ["pancreatitis", "amylase", "lipase", "Atlanta", "gallstone pancreatitis", "GET SMASHED"],
    summary: "Inflammation of the pancreas, most often from gallstones or alcohol. Diagnose with 2 of 3 criteria, grade severity by organ failure, and give supportive care.",
    nutshell: [
      "Diagnosis needs 2 of 3: typical epigastric pain (often radiating to the back), lipase or amylase at least 3 times the upper limit, or typical imaging.",
      "Revised Atlanta severity: mild (no organ failure), moderately severe (organ failure resolving within 48 hours or local complications), severe (organ failure for more than 48 hours).",
      "Treatment: moderate goal-directed IV fluids, analgesia, early oral or enteral feeding.",
      "Prophylactic antibiotics are not recommended.",
      "Mild gallstone pancreatitis: cholecystectomy during the same admission.",
    ],
    redFlags: [
      "Organ failure: hypotension, hypoxia, rising creatinine. High-dependency care.",
      "Cholangitis (fever, jaundice, pain): urgent ERCP.",
    ],
    sections: [
      {
        id: "causes",
        heading: "Causes",
        body: [
          "Gallstones and alcohol cause most cases. Others: hypertriglyceridaemia, hypercalcaemia, post-ERCP, drugs (for example azathioprine, valproate), trauma, infections, autoimmune disease, scorpion venom.",
        ],
      },
      {
        id: "fluids",
        heading: "Fluids",
        body: [
          "Moderate, goal-directed fluid resuscitation is now preferred over aggressive regimens, which caused more fluid overload without better outcomes in recent trials. Reassess often.",
        ],
      },
    ],
    consultantAsks: [
      "How did you make the diagnosis?",
      "How severe is it, and how will you know at 48 hours?",
      "Why not give prophylactic antibiotics?",
    ],
    calculators: ["ranson", "bisap", "ct-severity-pancreatitis"],
    sourceIds: ["atlanta-2012"],
    review: checked,
  },
  {
    slug: "trauma-primary-survey",
    title: "Major trauma: the primary survey",
    subject: "surgery",
    aliases: ["ATLS", "ABCDE", "primary survey", "polytrauma", "haemorrhagic shock", "tension pneumothorax"],
    summary: "A fixed sequence that finds and treats immediate threats to life before anything else: catastrophic bleeding, airway, breathing, circulation, disability and exposure.",
    nutshell: [
      "<C> Catastrophic external haemorrhage first: direct pressure, tourniquet.",
      "A: airway with cervical spine protection.",
      "B: breathing. Treat tension pneumothorax, open pneumothorax and massive haemothorax now.",
      "C: circulation. Two large-bore cannulas, warmed blood products, find and stop the bleeding. Tranexamic acid within 3 hours of injury.",
      "D: disability (GCS, pupils, glucose). E: exposure, while preventing hypothermia.",
    ],
    redFlags: [
      "Tracheal deviation, absent breath sounds, hypotension: tension pneumothorax. Decompress without waiting for an X-ray.",
      "Hypotension in trauma is bleeding until proven otherwise.",
    ],
    sections: [
      {
        id: "shock",
        heading: "Classes of haemorrhagic shock",
        body: [
          "- Class I: under 15% blood loss, minimal changes.",
          "- Class II: 15 to 30%, tachycardia, narrowed pulse pressure.",
          "- Class III: 31 to 40%, hypotension, confusion, reduced urine output.",
          "- Class IV: over 40%, life-threatening, marked hypotension, negligible urine output.",
          "Heart rate may not rise in the elderly, athletes or patients on beta-blockers.",
        ],
      },
    ],
    consultantAsks: [
      "Talk me through your primary survey.",
      "What are the signs of tension pneumothorax, and where do you decompress?",
      "Which class of shock is this?",
    ],
    calculators: ["gcs", "canadian-ct-head", "canadian-cspine", "nexus-cspine", "shock-index"],
    sourceIds: ["atls"],
    review: checked,
  },
  {
    slug: "burns",
    title: "Burns: assessment and fluid resuscitation",
    subject: "surgery",
    aliases: ["burn", "Parkland", "rule of nines", "Lund and Browder", "TBSA", "escharotomy", "inhalational injury"],
    summary: "Estimate burn size and depth, protect the airway, and resuscitate large burns with Parkland-guided fluids titrated to urine output.",
    nutshell: [
      "Adult rule of nines: head 9%, each arm 9%, front of trunk 18%, back 18%, each leg 18%, perineum 1%. Use the Lund and Browder chart for children.",
      "Do not count simple erythema (superficial burns) in the total body surface area.",
      "Parkland: 4 mL × weight (kg) × %TBSA of crystalloid in the first 24 hours, half in the first 8 hours from the time of the burn.",
      "Titrate to urine output (about 0.5 mL/kg/hour in adults, 1 mL/kg/hour in children).",
      "Suspected inhalational injury: early senior airway assessment.",
    ],
    redFlags: [
      "Stridor, hoarse voice, singed nasal hair, soot in the mouth, burns in an enclosed space: airway at risk.",
      "Circumferential full-thickness burns of the chest or limbs: may need escharotomy.",
    ],
    sections: [
      {
        id: "depth",
        heading: "Depth",
        body: [
          "- Superficial (epidermal): red, painful, no blisters.",
          "- Superficial partial thickness: blisters, pink, painful, blanches.",
          "- Deep partial thickness: blotchy, less painful, slow capillary refill.",
          "- Full thickness: white or leathery, painless, does not blanch.",
        ],
      },
    ],
    consultantAsks: [
      "What is the %TBSA, and how did you estimate it?",
      "Calculate the fluids for the first 8 hours.",
      "When would you intubate?",
    ],
    calculators: ["parkland"],
    sourceIds: ["atls"],
    review: checked,
  },
  {
    slug: "postpartum-haemorrhage",
    title: "Postpartum haemorrhage",
    subject: "obstetrics-gynaecology",
    aliases: ["PPH", "4 Ts", "uterine atony", "oxytocin", "tranexamic acid"],
    summary: "Blood loss of 500 mL or more within 24 hours of birth. Prevent it with active management of the third stage, and treat it fast with a team approach.",
    nutshell: [
      "Primary PPH: 500 mL or more within 24 hours of birth; severe at 1,000 mL or more.",
      "Causes, the 4 Ts: tone (atony, the commonest), trauma, tissue (retained placenta), thrombin (coagulopathy).",
      "Prevention: oxytocin 10 IU IM or IV for every birth.",
      "Treatment: call for help, rub up the uterus, uterotonics (oxytocin, ergometrine unless hypertensive, misoprostol), and tranexamic acid 1 g IV within 3 hours of birth.",
      "Then bimanual compression, balloon tamponade, and surgery if bleeding continues.",
    ],
    redFlags: [
      "Tachycardia and hypotension after delivery: estimated blood loss is often underestimated.",
      "Ergometrine is contraindicated in hypertension and pre-eclampsia.",
    ],
    sections: [
      {
        id: "team",
        heading: "Running the emergency",
        body: [
          "Call the senior obstetrician, anaesthetist and midwife. Two large-bore cannulas, bloods for group and crossmatch and clotting, warmed fluids and blood. Empty the bladder. Measure, do not guess, blood loss.",
        ],
      },
    ],
    consultantAsks: [
      "Which T is it?",
      "Which uterotonic would you avoid in this woman, and why?",
      "When does tranexamic acid stop being useful?",
    ],
    calculators: ["shock-index"],
    sourceIds: ["who-pph-2012", "who-txa-pph-2017"],
    review: checked,
  },
  {
    slug: "pre-eclampsia",
    title: "Pre-eclampsia and eclampsia",
    subject: "obstetrics-gynaecology",
    aliases: ["PET", "PIH", "eclampsia", "HELLP", "magnesium sulfate", "MgSO4", "hypertension in pregnancy"],
    summary: "New hypertension after 20 weeks with proteinuria or organ dysfunction. Control blood pressure, prevent seizures with magnesium sulfate, and plan delivery, which is the cure.",
    nutshell: [
      "Diagnosis: BP 140/90 or more after 20 weeks plus proteinuria or maternal organ dysfunction (kidney, liver, neurological, haematological) or fetal growth restriction.",
      "Magnesium sulfate prevents and treats eclamptic seizures. A common IV regimen: 4 g loading over 5 to 15 minutes, then 1 g/hour for 24 hours.",
      "Magnesium toxicity: loss of patellar reflexes, respiratory depression, low urine output. Antidote: 10 mL of 10% calcium gluconate IV.",
      "Treat severe hypertension urgently with labetalol, nifedipine or hydralazine.",
      "Low-dose aspirin from 12 weeks for women at high risk.",
    ],
    redFlags: [
      "Severe headache, visual disturbance, epigastric pain, vomiting, clonus: severe pre-eclampsia.",
      "BP 160/110 or more: treat within the hour.",
      "Low platelets, raised liver enzymes, haemolysis: HELLP syndrome.",
    ],
    sections: [
      {
        id: "magnesium",
        heading: "Magnesium monitoring",
        body: [
          "Check patellar reflexes, respiratory rate, oxygen saturation and urine output regularly while magnesium runs. Stop the infusion if reflexes disappear or breathing slows, and give calcium gluconate for respiratory depression.",
          "Reduce the dose in oliguria, because magnesium is excreted by the kidneys.",
        ],
      },
    ],
    consultantAsks: [
      "What are the features of severe pre-eclampsia?",
      "How do you give magnesium, and how do you monitor it?",
      "What is the definitive treatment?",
    ],
    calculators: ["mean-arterial-pressure"],
    sourceIds: ["who-preeclampsia-2011", "nice-ng133"],
    review: checked,
  },
  {
    slug: "ectopic-pregnancy",
    title: "Ectopic pregnancy",
    subject: "obstetrics-gynaecology",
    aliases: ["ectopic", "tubal pregnancy", "PUL", "pregnancy of unknown location", "methotrexate", "salpingectomy"],
    summary: "A pregnancy outside the uterine cavity, usually in a fallopian tube. Think of it in every woman of reproductive age with abdominal pain or bleeding.",
    nutshell: [
      "Risk factors: previous ectopic, pelvic inflammatory disease, tubal surgery, IUD in place, assisted conception, smoking.",
      "Diagnosis: transvaginal ultrasound plus serum hCG.",
      "Methotrexate first-line (NICE) if no significant pain, unruptured mass under 35 mm with no heartbeat, hCG below 1,500 IU/L, and follow-up is possible.",
      "Surgery if significant pain, mass 35 mm or more, a visible heartbeat, or hCG 5,000 IU/L or more.",
      "Salpingectomy if the other tube is healthy; consider salpingotomy if not.",
    ],
    redFlags: [
      "Shoulder-tip pain, collapse, peritonism, tachycardia: rupture. Resuscitate and take to theatre.",
    ],
    sections: [
      {
        id: "anti-d",
        heading: "Anti-D",
        body: [
          "Offer anti-D immunoglobulin to rhesus-negative women who have surgical management of an ectopic pregnancy.",
        ],
      },
    ],
    consultantAsks: [
      "What are the criteria for methotrexate?",
      "How would you counsel her about future pregnancies?",
    ],
    calculators: ["shock-index"],
    sourceIds: ["nice-ng126"],
    review: checked,
  },
  {
    slug: "gestational-diabetes",
    title: "Gestational diabetes",
    subject: "obstetrics-gynaecology",
    aliases: ["GDM", "OGTT", "diabetes in pregnancy", "hyperglycaemia in pregnancy"],
    summary: "Hyperglycaemia first detected in pregnancy. Diagnose with a 75 g OGTT and treat to reduce macrosomia and neonatal complications.",
    nutshell: [
      "WHO 2013 criteria (75 g OGTT), any one of: fasting 5.1 to 6.9 mmol/L, 1 hour 10.0 mmol/L or more, 2 hours 8.5 to 11.0 mmol/L.",
      "Fasting 7.0 or more, or 2 hours 11.1 or more, means diabetes in pregnancy (overt diabetes).",
      "Complications: macrosomia, shoulder dystocia, polyhydramnios, neonatal hypoglycaemia, later type 2 diabetes in the mother.",
      "Treatment: diet and exercise first, then metformin and/or insulin.",
      "Retest glucose after delivery and screen yearly for type 2 diabetes.",
    ],
    redFlags: [
      "Newborn of a diabetic mother: check blood glucose early and feed early.",
    ],
    sections: [],
    consultantAsks: [
      "What are the OGTT thresholds?",
      "What are the fetal and neonatal risks?",
    ],
    calculators: [],
    sourceIds: ["who-gdm-2013"],
    review: checked,
  },
];
