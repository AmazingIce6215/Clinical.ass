import type { Article } from "../types";

const checked = { status: "author-checked", checkedAt: "2026-12-15", by: "Orizon editorial" } as const;

export const paper3Articles: Article[] = [
  {
    slug: "depression",
    title: "Depression in adults",
    subject: "psychiatry",
    aliases: ["major depressive disorder", "MDD", "low mood", "SSRI", "antidepressant", "PHQ-9"],
    summary: "Persistent low mood or loss of interest for at least two weeks with other symptoms. Always assess suicide risk; treat with psychological therapy and/or antidepressants.",
    nutshell: [
      "Core features for 2 weeks or more: low mood and/or loss of interest or pleasure.",
      "Other features: sleep and appetite change, fatigue, poor concentration, guilt or worthlessness, psychomotor change, thoughts of death or suicide.",
      "Ask about suicide directly. Asking does not increase risk.",
      "SSRIs (for example fluoxetine, sertraline) are first-line drugs. Benefit takes 2 to 4 weeks. Continue for at least 6 months after remission.",
      "Under 25s: watch for agitation and suicidal thoughts early in treatment. Older adults: watch for hyponatraemia.",
    ],
    redFlags: [
      "Suicidal plans, psychotic features, not eating or drinking: urgent psychiatric review.",
    ],
    sections: [
      {
        id: "treatment",
        heading: "Treatment",
        body: [
          "Less severe depression: guided self-help, behavioural activation, CBT, exercise. More severe: combine psychological therapy with an antidepressant.",
          "Stop antidepressants by tapering to avoid discontinuation symptoms. ECT is an option for severe, life-threatening or psychotic depression.",
        ],
      },
    ],
    consultantAsks: [
      "How did you assess suicide risk?",
      "Which antidepressant would you start, and what would you warn the patient about?",
      "How long would you continue treatment?",
    ],
    calculators: ["phq-9", "phq-2"],
    sourceIds: ["nice-ng222", "who-mhgap-2016"],
    review: checked,
  },
  {
    slug: "self-harm-suicide-risk",
    title: "Self-harm and suicide risk",
    subject: "psychiatry",
    aliases: ["DSH", "deliberate self-harm", "suicide", "overdose", "suicidal ideation"],
    summary: "Every act of self-harm needs a compassionate psychosocial assessment. Focus on needs, safety and means, not on a risk score.",
    nutshell: [
      "Risk factors: previous self-harm, mental illness, substance misuse, chronic illness, social isolation, recent loss, access to lethal means.",
      "Ask about the act: planning, precautions against being found, final acts (notes, wills), lethality and current intent.",
      "Do not use risk scales or tools alone to predict suicide or to decide discharge (NICE NG225).",
      "Make a safety plan and reduce access to means. Restricting highly toxic pesticides lowered suicide rates in Sri Lanka.",
      "Treat the medical effects of the act first, then assess.",
    ],
    redFlags: [
      "Ongoing intent, a plan with access to means, or psychosis: do not leave the person alone.",
    ],
    sections: [],
    consultantAsks: [
      "What features of the act suggest high intent?",
      "What is in the safety plan?",
    ],
    calculators: ["phq-9"],
    sourceIds: ["nice-ng225", "who-mhgap-2016"],
    review: checked,
  },
  {
    slug: "psychotropic-emergencies",
    title: "Lithium toxicity, NMS and serotonin syndrome",
    subject: "psychiatry",
    aliases: ["lithium", "NMS", "neuroleptic malignant syndrome", "serotonin syndrome", "serotonin toxicity", "Hunter criteria"],
    summary: "Three drug emergencies that are easy to confuse. The time course, the tone and the reflexes separate them.",
    nutshell: [
      "Lithium has a narrow therapeutic range. Toxicity: coarse tremor, ataxia, slurred speech, vomiting, diarrhoea, confusion, seizures.",
      "Lithium toxicity is triggered by dehydration, NSAIDs, ACE inhibitors and thiazides. Check levels 12 hours after the dose.",
      "NMS (dopamine antagonists): develops over days, lead-pipe rigidity, high fever, autonomic instability, high CK, slow reflexes.",
      "Serotonin syndrome (serotonergic drugs): develops over hours, clonus and hyperreflexia (often worse in the legs), agitation, sweating, dilated pupils, diarrhoea.",
      "Treatment for all: stop the drug and give supportive care. Specific options: haemodialysis for severe lithium toxicity, dantrolene or bromocriptine for NMS, cyproheptadine for serotonin syndrome.",
    ],
    redFlags: [
      "Temperature above 40 °C, rigidity, falling GCS: intensive care.",
    ],
    sections: [
      {
        id: "lithium-long-term",
        heading: "Long-term lithium monitoring",
        body: [
          "Lithium can cause hypothyroidism, nephrogenic diabetes insipidus, chronic kidney disease and hypercalcaemia. Check levels, kidney, thyroid and calcium regularly. It is associated with Ebstein's anomaly when used in early pregnancy.",
        ],
      },
    ],
    consultantAsks: [
      "How do you tell NMS from serotonin syndrome at the bedside?",
      "What drugs interact with lithium?",
    ],
    calculators: [],
    sourceIds: ["nice-cg185", "boyer-serotonin-2005"],
    review: checked,
  },
  {
    slug: "screening-and-diagnostic-tests",
    title: "Screening and diagnostic test accuracy",
    subject: "community-medicine",
    aliases: ["sensitivity", "specificity", "PPV", "NPV", "predictive value", "screening", "Wilson Jungner", "lead time bias"],
    summary: "How to read a 2 × 2 table, why predictive values depend on prevalence, and what makes a good screening programme.",
    nutshell: [
      "Sensitivity = TP / (TP + FN): the proportion of people with the disease who test positive.",
      "Specificity = TN / (TN + FP): the proportion without the disease who test negative.",
      "PPV = TP / (TP + FP). NPV = TN / (TN + FN). Both change with prevalence; sensitivity and specificity do not.",
      "In low-prevalence populations most positives are false positives, so PPV is low.",
      "Wilson and Jungner: an important problem, a recognisable early stage, an acceptable test, effective treatment, and a programme that is worth its cost.",
    ],
    redFlags: [],
    sections: [
      {
        id: "biases",
        heading: "Screening biases",
        body: [
          "- Lead-time bias: earlier diagnosis makes survival look longer without changing the time of death.",
          "- Length-time bias: screening finds slower-growing disease more often.",
          "- Overdiagnosis: finding disease that would never have caused harm.",
          "Randomised trials with mortality as the outcome avoid these biases.",
        ],
      },
    ],
    consultantAsks: [
      "Calculate PPV from this table.",
      "Why does PPV fall when prevalence falls?",
      "Give two criteria for a screening programme.",
    ],
    calculators: [],
    sourceIds: ["who-screening-1968", "who-basic-epi"],
    review: checked,
  },
  {
    slug: "epidemiological-measures-study-designs",
    title: "Epidemiological measures and study designs",
    subject: "community-medicine",
    aliases: ["incidence", "prevalence", "relative risk", "odds ratio", "NNT", "cohort study", "case-control", "RCT", "confounding"],
    summary: "The measures and designs that ERPM community medicine questions test most often.",
    nutshell: [
      "Incidence: new cases in a period divided by the population at risk. Prevalence: all existing cases at a point or period.",
      "Prevalence is roughly incidence × average duration of disease.",
      "Cohort studies give relative risk; case-control studies give odds ratios and suit rare diseases.",
      "Absolute risk reduction = control event rate minus experimental event rate. NNT = 1 / ARR.",
      "Randomisation controls known and unknown confounders; blinding reduces measurement bias.",
    ],
    redFlags: [],
    sections: [
      {
        id: "designs",
        heading: "Choosing a design",
        body: [
          "- Cross-sectional: prevalence and associations at one time.",
          "- Case-control: rare outcomes; recall bias is a risk.",
          "- Cohort: incidence and multiple outcomes from one exposure; loss to follow-up is a risk.",
          "- Randomised controlled trial: the best design to test an intervention.",
        ],
      },
    ],
    consultantAsks: [
      "Calculate the NNT from these event rates.",
      "Which design would you use for a rare cancer?",
    ],
    calculators: [],
    sourceIds: ["who-basic-epi"],
    review: checked,
  },
  {
    slug: "rabies-post-exposure-prophylaxis",
    title: "Rabies post-exposure prophylaxis",
    subject: "community-medicine",
    aliases: ["rabies", "dog bite", "animal bite", "PEP", "ARV", "rabies immunoglobulin", "RIG"],
    summary: "Rabies is almost always fatal once symptoms start but fully preventable. Classify the exposure, wash the wound, vaccinate and give immunoglobulin when indicated.",
    nutshell: [
      "WHO category I: touching or feeding animals, licks on intact skin. No prophylaxis.",
      "Category II: nibbling of uncovered skin, minor scratches or abrasions without bleeding. Vaccine straight away.",
      "Category III: bites or scratches that break the skin, licks on broken skin, saliva on mucous membranes, any bat exposure. Vaccine plus rabies immunoglobulin.",
      "Wash the wound for about 15 minutes with soap and running water as first aid.",
      "WHO-endorsed schedules include the intradermal 1-week, 2-site regimen (days 0, 3 and 7).",
    ],
    redFlags: [
      "Category III exposure on the head, face or hands: high risk; give immunoglobulin into and around the wound.",
    ],
    sections: [],
    consultantAsks: [
      "Which category is this exposure?",
      "Where do you inject the immunoglobulin?",
    ],
    calculators: [],
    sourceIds: ["who-rabies-2018"],
    review: checked,
  },
  {
    slug: "hurt-and-medico-legal-injuries",
    title: "Hurt, grievous hurt and wounds",
    subject: "forensic-medicine",
    aliases: ["grievous hurt", "MLEF", "medico-legal", "injury categories", "laceration", "incised wound", "contusion", "abrasion", "section 311"],
    summary: "How Sri Lankan law categorises injuries, and how to describe the wounds you see so your report holds up in court.",
    nutshell: [
      "Section 311 of the Penal Code lists grievous hurt. It includes permanent loss of sight or hearing, loss or permanent impairment of a limb or joint, permanent disfigurement of the head or face, fracture or dislocation of a bone or tooth, and hurt that endangers life or causes severe pain or inability to follow ordinary pursuits for 20 days.",
      "The medico-legal report categorises injuries as non-grievous, grievous, endangering life, or fatal in the ordinary course of nature.",
      "Laceration: blunt force, irregular bruised margins, tissue bridges in the depth.",
      "Incised wound: sharp edge, clean margins, longer than deep, no tissue bridges.",
      "Stab wound: deeper than it is long, may injure internal organs.",
    ],
    redFlags: [
      "Treat first, document second: a stab wound to the chest or abdomen, or any head injury with falling GCS, needs urgent surgical care before the report.",
      "Record injuries on the day you see them; bruises change colour and wounds heal, so late notes weaken the report.",
    ],
    sections: [
      {
        id: "describe",
        heading: "Describing a wound",
        body: [
          "Record the type, site (measured from fixed anatomical landmarks), size, shape, direction, margins, depth if visible, and any surrounding bruising or foreign material. Photograph with a scale when possible.",
        ],
      },
    ],
    consultantAsks: [
      "Is this injury grievous? Under which limb of section 311?",
      "How do you tell a laceration on the scalp from an incised wound?",
    ],
    calculators: [],
    sourceIds: ["sl-penal-code"],
    review: checked,
  },
  {
    slug: "sexual-violence-examination",
    title: "Medico-legal care after sexual violence",
    subject: "forensic-medicine",
    aliases: ["rape", "sexual assault", "emergency contraception", "PEP", "forensic evidence"],
    summary: "Health care comes first: consent, treatment of injuries, emergency contraception, HIV and STI prophylaxis, and evidence collection when consented.",
    nutshell: [
      "Get informed consent for each part of the examination and for evidence collection.",
      "Emergency contraception can be given up to 120 hours after the assault (effectiveness falls with time).",
      "HIV post-exposure prophylaxis should start as soon as possible and within 72 hours.",
      "Offer STI prophylaxis or testing, hepatitis B vaccination, and psychological support.",
      "Collect, label and seal specimens carefully and keep the chain of custody.",
    ],
    redFlags: [
      "Serious injuries or suicidal thoughts: treat and refer first.",
    ],
    sections: [],
    consultantAsks: [
      "What time limits matter after an assault?",
      "What is the chain of custody?",
    ],
    calculators: [],
    sourceIds: ["who-medicolegal-sv-2003"],
    review: checked,
  },
];
