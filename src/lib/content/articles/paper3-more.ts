import type { Article } from "../types";

const checked = { status: "author-checked", checkedAt: "2026-12-15", by: "Orizon editorial" } as const;

export const paper3MoreArticles: Article[] = [
  {
    slug: "schizophrenia",
    title: "Schizophrenia and first-episode psychosis",
    subject: "psychiatry",
    aliases: ["psychosis", "first episode psychosis", "FEP", "antipsychotics", "clozapine", "hallucinations", "delusions"],
    summary: "Psychosis means losing contact with reality through hallucinations, delusions or disorganised thinking. Assess risk, exclude organic causes, and offer an antipsychotic with psychological and family support.",
    nutshell: [
      "Positive symptoms: hallucinations (often third-person auditory), delusions, thought disorder. Negative symptoms: blunted affect, poverty of speech, social withdrawal, poor motivation.",
      "Exclude organic causes: substances (cannabis, amphetamines), delirium, epilepsy, endocrine disease and medication.",
      "Offer an oral antipsychotic with cognitive behavioural therapy for psychosis and family intervention.",
      "Clozapine is offered when schizophrenia has not responded to two different antipsychotics at adequate dose and duration.",
      "Check weight, glucose, lipids, blood pressure and prolactin as antipsychotics cause metabolic and hormonal side effects.",
    ],
    redFlags: [
      "Command hallucinations to harm self or others: urgent risk assessment.",
      "Fever, rigidity, confusion and high CK on an antipsychotic: neuroleptic malignant syndrome.",
      "Sore throat or fever on clozapine: urgent full blood count for agranulocytosis.",
    ],
    sections: [
      {
        id: "side-effects",
        heading: "Antipsychotic side effects",
        body: [
          "- Extrapyramidal: acute dystonia (hours to days), parkinsonism, akathisia, and tardive dyskinesia after long use. More with first-generation drugs such as haloperidol.",
          "- Metabolic: weight gain, diabetes and dyslipidaemia, worst with olanzapine and clozapine.",
          "- Others: raised prolactin (especially risperidone), QT prolongation, sedation.",
        ],
      },
    ],
    consultantAsks: ["What are the first-rank symptoms?", "What organic causes would you exclude?", "When would you use clozapine?"],
    calculators: [],
    sourceIds: ["nice-cg178"],
    review: checked,
  },
  {
    slug: "alcohol-withdrawal",
    title: "Alcohol withdrawal and Wernicke's encephalopathy",
    subject: "psychiatry",
    aliases: ["alcohol withdrawal", "delirium tremens", "DTs", "Wernicke", "Korsakoff", "thiamine", "CIWA", "chlordiazepoxide"],
    summary: "Withdrawal starts hours after the last drink and can progress to seizures and delirium tremens. Treat with a benzodiazepine and protect the brain with parenteral thiamine.",
    nutshell: [
      "Symptoms begin about 6 to 12 hours after the last drink: tremor, sweating, anxiety, nausea, tachycardia.",
      "Withdrawal seizures usually occur within 12 to 48 hours; delirium tremens around 48 to 72 hours.",
      "Treat with a long-acting benzodiazepine such as chlordiazepoxide, by a fixed or symptom-triggered regimen (for example guided by CIWA-Ar).",
      "Wernicke's encephalopathy: confusion, ataxia and ophthalmoplegia (the full triad is often absent). Give parenteral thiamine to anyone at risk.",
      "Give thiamine before or with glucose in a malnourished drinker.",
    ],
    redFlags: [
      "Delirium tremens (confusion, hallucinations, fever, autonomic instability): a medical emergency.",
      "Any confusion in a heavy drinker: treat as Wernicke's encephalopathy until proven otherwise.",
    ],
    sections: [
      {
        id: "korsakoff",
        heading: "Korsakoff's syndrome",
        body: [
          "Untreated Wernicke's can progress to Korsakoff's syndrome: profound anterograde and retrograde memory loss with confabulation. It is often permanent.",
        ],
      },
    ],
    consultantAsks: ["When does withdrawal start?", "What is the triad of Wernicke's encephalopathy?", "Why thiamine before glucose?"],
    calculators: ["ciwa-ar", "audit-c", "cage"],
    sourceIds: ["nice-cg100"],
    review: checked,
  },
  {
    slug: "delirium",
    title: "Delirium",
    subject: "psychiatry",
    aliases: ["acute confusion", "acute confusional state", "CAM", "4AT", "hypoactive delirium"],
    summary: "An acute, fluctuating disturbance of attention and awareness caused by a physical illness or drug. Find and treat the cause; most patients need no sedation.",
    nutshell: [
      "Key features: acute onset, fluctuating course, inattention, and either disorganised thinking or altered consciousness.",
      "Hypoactive delirium (quiet, withdrawn) is common and easily missed.",
      "Common causes: infection, drugs (anticholinergics, opioids, sedatives), dehydration, electrolyte disturbance, urinary retention, constipation, pain, hypoxia and alcohol withdrawal.",
      "Non-drug care first: reorientation, glasses and hearing aids, sleep, mobilisation, a familiar person, and avoid moving the patient between wards.",
      "Short-term low-dose antipsychotic only if the patient is distressed or a risk to themselves or others; avoid in Parkinson's disease and Lewy body dementia.",
    ],
    redFlags: [
      "Delirium means a physical illness until proven otherwise: full examination and investigations.",
      "Benzodiazepines can worsen delirium, except in alcohol or benzodiazepine withdrawal.",
    ],
    sections: [
      {
        id: "vs-dementia",
        heading: "Delirium or dementia?",
        body: [
          "Delirium starts over hours to days and fluctuates, with inattention early. Dementia develops over months to years with intact attention until late. Dementia is a major risk factor for delirium, so both may coexist.",
        ],
      },
    ],
    consultantAsks: ["How do you test attention?", "What causes have you excluded?", "When would you use medication?"],
    calculators: [],
    sourceIds: ["nice-cg103"],
    review: checked,
  },
  {
    slug: "immunisation-programme",
    title: "Immunisation and the national schedule",
    subject: "community-medicine",
    aliases: ["EPI", "vaccination", "national immunization programme", "BCG", "pentavalent", "MMR", "cold chain", "AEFI"],
    summary: "Sri Lanka's National Immunization Programme achieves very high coverage. Know the vaccine types, the cold chain, contraindications and how adverse events are reported.",
    nutshell: [
      "Live attenuated vaccines include BCG, oral polio, measles-mumps-rubella and live Japanese encephalitis vaccine; they are generally avoided in pregnancy and severe immunosuppression.",
      "BCG is given at birth. The pentavalent vaccine (DTP, hepatitis B, Hib) and polio vaccines are given in infancy; MMR follows later. Always check the current Epidemiology Unit schedule.",
      "Cold chain: most vaccines are stored at +2 to +8 °C; freezing damages adsorbed vaccines such as DTP and hepatitis B (check with the shake test).",
      "Mild fever or a minor illness is not a reason to delay vaccination.",
      "Adverse events following immunisation (AEFI) are reported through the national surveillance system.",
    ],
    redFlags: [
      "Anaphylaxis after a previous dose is a contraindication to that vaccine.",
      "Missed or delayed doses: catch up rather than restart the series.",
    ],
    sections: [
      {
        id: "types",
        heading: "Vaccine types",
        body: [
          "- Live attenuated: BCG, OPV, MMR, live JE.",
          "- Inactivated or subunit: IPV, hepatitis B, Hib, pertussis (whole cell or acellular), HPV.",
          "- Toxoids: diphtheria, tetanus.",
        ],
      },
    ],
    consultantAsks: ["Which vaccines are live?", "How is the cold chain maintained?", "What are true contraindications?"],
    calculators: [],
    sourceIds: ["sl-epid-immunisation", "who-immunization-schedule"],
    review: checked,
  },
  {
    slug: "outbreak-investigation",
    title: "Outbreak investigation",
    subject: "community-medicine",
    aliases: ["outbreak", "epidemic", "epidemic curve", "food poisoning outbreak", "attack rate", "case definition"],
    summary: "A structured approach to confirming an outbreak, finding the source and controlling it.",
    nutshell: [
      "An outbreak is more cases than expected in a given place, time and population.",
      "Steps: confirm the diagnosis and the outbreak, write a case definition, find and count cases, describe by time, place and person, form and test hypotheses, control, and communicate.",
      "The epidemic curve shows the pattern: a point source gives a single sharp peak within one incubation period; a propagated outbreak gives successive peaks.",
      "Attack rate is the number of new cases divided by the population at risk during the outbreak.",
      "Control measures can start before the investigation is finished.",
    ],
    redFlags: [
      "Notifiable diseases must be reported to the Medical Officer of Health.",
    ],
    sections: [
      {
        id: "food",
        heading: "Food-borne outbreaks",
        body: [
          "Compare attack rates in people who ate and did not eat each food (a retrospective cohort). The food with the largest difference and highest relative risk is the likely source.",
        ],
      },
    ],
    consultantAsks: ["What are the steps of an outbreak investigation?", "What does this epidemic curve show?", "How do you calculate the attack rate?"],
    calculators: [],
    sourceIds: ["who-basic-epi"],
    review: checked,
  },
  {
    slug: "health-indicators",
    title: "Health indicators and vital statistics",
    subject: "community-medicine",
    aliases: ["MMR", "maternal mortality ratio", "IMR", "infant mortality rate", "crude birth rate", "life expectancy", "DALY"],
    summary: "Standard measures of a population's health. Know their numerators and denominators exactly; examiners test them often.",
    nutshell: [
      "Infant mortality rate: deaths under 1 year per 1,000 live births in the same year.",
      "Neonatal mortality rate: deaths in the first 28 days per 1,000 live births.",
      "Maternal mortality ratio: maternal deaths per 100,000 live births.",
      "Crude birth rate: live births per 1,000 mid-year population.",
      "Perinatal mortality rate: stillbirths plus early neonatal deaths (first week) per 1,000 total births.",
    ],
    redFlags: [],
    sections: [
      {
        id: "maternal-death",
        heading: "Maternal death",
        body: [
          "The death of a woman while pregnant or within 42 days of the end of pregnancy, from any cause related to or aggravated by the pregnancy or its management, but not from accidental or incidental causes.",
        ],
      },
      {
        id: "daly",
        heading: "DALY",
        body: [
          "Disability-adjusted life years add years of life lost to premature death and years lived with disability. One DALY is one lost year of healthy life.",
        ],
      },
    ],
    consultantAsks: ["What is the denominator of the maternal mortality ratio?", "Define a maternal death.", "What is a DALY?"],
    calculators: [],
    sourceIds: ["who-basic-epi", "who-icd"],
    review: checked,
  },
  {
    slug: "death-certification-inquest",
    title: "Death certification and inquests",
    subject: "forensic-medicine",
    aliases: ["death certificate", "cause of death", "inquest", "ISD", "inquirer into sudden deaths", "postmortem", "medico-legal death"],
    summary: "Certify the cause of death in the internationally agreed sequence, and know which deaths must be referred for an inquest.",
    nutshell: [
      "Part I of the certificate lists the sequence from the immediate cause (Ia) back to the underlying cause on the lowest line used. Part II lists other significant conditions that contributed but were not in the sequence.",
      "The underlying cause is the disease or injury that started the train of events leading to death.",
      "Do not write a mode of death (such as cardiac arrest or respiratory failure) alone as the cause.",
      "In Sri Lanka, sudden, unexpected, unnatural or suspicious deaths are referred for an inquest by an Inquirer into Sudden Deaths or a Magistrate under the Code of Criminal Procedure.",
      "Deaths from injury, poisoning, in custody, or after medical or surgical procedures where the cause is uncertain need a medico-legal inquest.",
    ],
    redFlags: [
      "If you are unsure whether a death is natural, do not issue a certificate: refer it.",
    ],
    sections: [
      {
        id: "example",
        heading: "Worked example",
        body: [
          "Ia Pulmonary oedema; Ib Acute myocardial infarction; Ic Coronary atherosclerosis. Part II: Type 2 diabetes mellitus.",
        ],
      },
    ],
    consultantAsks: ["What is the underlying cause of death here?", "Which deaths go for an inquest?", "Why is 'cardiac arrest' not acceptable?"],
    calculators: [],
    sourceIds: ["who-icd", "sl-ccp-act"],
    review: checked,
  },
  {
    slug: "child-maltreatment",
    title: "Child maltreatment",
    subject: "forensic-medicine",
    aliases: ["child abuse", "non-accidental injury", "NAI", "safeguarding", "shaken baby", "child protection"],
    summary: "Recognise features that should make you suspect abuse or neglect, record carefully, and act through child protection services.",
    nutshell: [
      "Suspect maltreatment when the explanation does not fit the injury, the history changes, or there is unexplained delay in seeking care.",
      "Bruises in a baby who is not yet mobile, and bruises on the ears, neck, buttocks or in the shape of an object, are concerning.",
      "Fractures in a non-ambulant child, especially rib and metaphyseal fractures, are suspicious.",
      "Retinal haemorrhages with subdural haemorrhage in an infant suggest abusive head trauma.",
      "Neglect is the commonest form of maltreatment.",
    ],
    redFlags: [
      "If a child is at immediate risk, keep them safe in hospital and inform the police and child protection authorities.",
      "Siblings of an abused child may also be at risk.",
    ],
    sections: [
      {
        id: "documentation",
        heading: "Documentation",
        body: [
          "Record the history in the words used, who gave it and when. Describe and draw each injury with its size, colour and site. Photographs with consent help. In Sri Lanka, the National Child Protection Authority and the police are involved.",
        ],
      },
    ],
    consultantAsks: ["What features suggest abuse?", "How would you document the injuries?", "Who would you inform?"],
    calculators: [],
    sourceIds: ["nice-cg89"],
    review: checked,
  },
  {
    slug: "consent-confidentiality",
    title: "Consent and confidentiality",
    subject: "forensic-medicine",
    aliases: ["informed consent", "capacity", "confidentiality", "medical ethics", "SLMC", "Gillick", "disclosure"],
    summary: "Valid consent needs capacity, information and voluntariness. Confidentiality can only be broken for strong, defined reasons.",
    nutshell: [
      "Valid consent: the patient has capacity, has received enough information (nature, benefits, risks, alternatives), and decides freely.",
      "Capacity is decision-specific: the person must understand, retain and weigh the information, and communicate a decision.",
      "In an emergency, treatment necessary to save life or prevent serious harm can be given without consent if the patient lacks capacity.",
      "Confidentiality may be broken when required by law (for example notifiable diseases, court orders) or to protect others from serious harm.",
      "The Sri Lanka Medical Council's ethics guidance sets the professional standard.",
    ],
    redFlags: [
      "Do not examine or photograph a patient for medico-legal purposes without consent, except where the law requires it.",
    ],
    sections: [
      {
        id: "minors",
        heading: "Children",
        body: [
          "Parents or guardians usually consent for children. Older children who understand the treatment may be able to consent themselves, depending on local law and maturity.",
        ],
      },
    ],
    consultantAsks: ["What makes consent valid?", "How do you assess capacity?", "When can you break confidentiality?"],
    calculators: [],
    sourceIds: ["slmc-ethics"],
    review: checked,
  },
];
