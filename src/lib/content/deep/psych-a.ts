import type { ArticleSection } from "../types";

/** Core psychiatry topics in full. */
export const psychA: Record<string, ArticleSection[]> = {
  depression: [
    {
      id: "definition",
      heading: "Definition (ICD-11 and DSM-5)",
      body: [
        "A depressive episode is at least 2 weeks of low mood or loss of interest or pleasure (anhedonia), nearly every day, with other symptoms causing significant distress or impairment.",
        "Other symptoms: poor concentration, feelings of worthlessness or excessive guilt, hopelessness, thoughts of death or suicide, sleep change, appetite or weight change, psychomotor agitation or retardation, low energy.",
        "Severity: mild, moderate or severe (with or without psychotic symptoms).",
      ],
    },
    {
      id: "epidemiology",
      heading: "Epidemiology",
      body: ["One of the leading causes of disability worldwide; lifetime prevalence around 15%, twice as common in women. In Sri Lanka, stigma and somatic presentations (tiredness, aches, headache) often delay diagnosis."],
    },
    {
      id: "aetiology",
      heading: "Causes and risk factors",
      body: ["- Biological: family history, chronic physical illness (diabetes, stroke, heart disease, cancer, hypothyroidism), drugs (steroids, beta-blockers, isotretinoin), alcohol and substance misuse, postpartum period.", "- Psychological: adverse childhood experiences, negative cognitive style.", "- Social: loss, unemployment, debt, isolation, domestic violence."],
    },
    {
      id: "clinical-features",
      heading: "Assessment",
      body: [
        "- Screen with two questions (PHQ-2): over the last month, have you often felt down, depressed or hopeless? Have you had little interest or pleasure in doing things?",
        "- Severity with PHQ-9; always assess suicide risk.",
        "- Mental state examination: appearance, slowed speech, low mood and flat affect, negative thoughts, guilt, nihilistic delusions in psychotic depression, insight.",
        "- Rule out organic causes: thyroid function, full blood count, glucose, B12 and folate, alcohol history.",
        "- Ask about past manic or hypomanic episodes (bipolar depression needs different treatment).",
      ],
    },
    {
      id: "management",
      heading: "Management (NICE NG222, WHO mhGAP)",
      body: [
        "- Less severe depression: guided self-help, group CBT or behavioural activation, exercise; antidepressants are not first line unless the person prefers them.",
        "- More severe depression: combination of an antidepressant and individual CBT.",
        "- First-line antidepressant: an SSRI (sertraline, fluoxetine, escitalopram). Warn about early side effects (nausea, agitation, sexual dysfunction) and a delay of 2 to 4 weeks before benefit. Review at 2 weeks (1 week if under 25 or at high suicide risk).",
        "- Continue for at least 6 months after remission (2 years or more if recurrent); taper gradually to avoid discontinuation symptoms.",
        "- Inadequate response: increase the dose, switch (another SSRI, mirtazapine, venlafaxine), or augment (lithium, an antipsychotic).",
        "- Psychotic or life-threatening depression (refusal to eat or drink): electroconvulsive therapy (ECT).",
        "- Elderly: watch for hyponatraemia and bleeding with SSRIs (add a PPI with NSAIDs).",
      ],
    },
  ],

  "self-harm-suicide-risk": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Self-harm is any intentional act of self-poisoning or self-injury, whatever the motive. Suicide is a death from intentional self-harm. Sri Lanka once had one of the highest suicide rates in the world; restricting the most toxic pesticides (paraquat, endosulfan, monocrotophos) cut deaths by around 70% without reducing self-harm attempts."],
    },
    {
      id: "aetiology",
      heading: "Risk factors",
      body: [
        "- Previous self-harm (the strongest predictor), mental illness (depression, psychosis, substance misuse, personality disorder), chronic pain or illness.",
        "- Male sex, older age, living alone, unemployment, debt, relationship breakdown, bereavement, domestic violence, exposure to suicide in family or friends.",
        "- Access to lethal means: pesticides, medicines at home, firearms, hanging points.",
        "- Young people in Sri Lanka: impulsive self-poisoning after interpersonal conflict is common.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Assessment",
      body: [
        "- Treat the physical injury or poisoning first and make the person safe.",
        "- Ask directly about suicidal thoughts: asking does not increase risk.",
        "- The act: planning, precautions against discovery, final acts (note, will), lethality the person believed, feelings now (regret or disappointment at survival).",
        "- Current mental state: hopelessness, ongoing intent and plans, psychotic symptoms (command hallucinations).",
        "- Protective factors: family support, children, religious beliefs, future plans, engagement with help.",
        "- Risk scales should not be used to predict suicide or decide treatment (NICE NG225); focus on a needs-based psychosocial assessment.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Medical care: toxicology (paracetamol, organophosphates, oleander), wound care.",
        "- A psychosocial assessment by a trained clinician before discharge.",
        "- Safety plan: warning signs, coping strategies, people to contact, crisis numbers (Sri Lanka: 1926 National Mental Health Helpline; Sumithrayo), and reducing access to means (lock away pesticides and medicines).",
        "- Treat underlying mental illness; involve family where the person agrees.",
        "- Admit (voluntarily or under the Mental Diseases Ordinance if needed) when the risk is high and cannot be managed at home.",
        "- Follow-up within 48 hours to a week after discharge (the highest-risk period).",
        "- Treat self-harm as a health issue, not a legal one: respond with care and without judgement.",
      ],
    },
    {
      id: "prevention",
      heading: "Population prevention",
      body: ["Means restriction (pesticide regulation), safe medication storage and pack size limits, responsible media reporting, alcohol policy, school mental health programmes, gatekeeper training, and accessible crisis lines."],
    },
  ],

  schizophrenia: [
    {
      id: "definition",
      heading: "Definition",
      body: ["A severe mental disorder with persistent psychotic symptoms (delusions, hallucinations, disorganised thinking), negative symptoms and cognitive impairment, lasting at least 1 month (ICD-11) with functional decline. Lifetime prevalence about 1%."],
    },
    {
      id: "aetiology",
      heading: "Aetiology",
      body: ["- Genetic (about 10% risk with one affected parent, about 50% for an identical twin), obstetric complications, urban upbringing, migration, childhood adversity, cannabis use (especially high-potency, in adolescence).", "- Dopamine hypothesis: excess mesolimbic dopamine (positive symptoms), reduced mesocortical dopamine (negative and cognitive symptoms); glutamate dysfunction also contributes."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Positive: delusions (persecutory, reference, control), hallucinations (third-person auditory voices discussing or commenting), thought disorder, thought insertion, withdrawal and broadcasting.",
        "- Negative: blunted affect, alogia (poverty of speech), avolition, social withdrawal, anhedonia.",
        "- Cognitive: poor attention, memory and executive function.",
        "- Often a prodrome of social withdrawal and declining performance before the first episode.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Exclude organic causes: drug screen, full blood count, thyroid function, glucose, HIV and syphilis serology, brain imaging if atypical features (late onset, neurological signs).", "- Baseline before antipsychotics: weight, BMI, waist, BP, glucose or HbA1c, lipids, prolactin, ECG (QTc)."],
    },
    {
      id: "management",
      heading: "Management (NICE CG178)",
      body: [
        "- Early intervention in psychosis services.",
        "- Antipsychotic (second-generation such as risperidone, olanzapine, aripiprazole, or first-generation such as haloperidol), chosen with the patient based on side effects. Trial at an adequate dose for 4 to 6 weeks.",
        "- Depot (long-acting injectable) antipsychotics help with adherence (fluphenazine decanoate is widely used in Sri Lanka).",
        "- Treatment-resistant (two antipsychotics failed, including one second-generation): clozapine, with mandatory blood count monitoring (agranulocytosis), and watch for myocarditis, constipation and seizures.",
        "- Psychological and social: CBT for psychosis, family intervention, supported employment, housing.",
        "- Physical health: yearly checks for metabolic syndrome, smoking cessation.",
        "- Side effects: extrapyramidal (acute dystonia, parkinsonism, akathisia, tardive dyskinesia), hyperprolactinaemia, weight gain and diabetes, QT prolongation, neuroleptic malignant syndrome.",
      ],
    },
    {
      id: "prognosis",
      heading: "Prognosis",
      body: ["About a quarter recover well, half have a relapsing course, and a quarter have persistent disability. Life expectancy is shortened by 15 to 20 years (cardiovascular disease, suicide). Better outcomes with acute onset, clear trigger, good premorbid function, prominent mood symptoms, and early treatment."],
    },
  ],

  "bipolar-disorder": [
    {
      id: "definition",
      heading: "Definition",
      body: [
        "A mood disorder with episodes of mania or hypomania, usually alternating with depression.",
        "- Bipolar I: at least one manic episode (at least 1 week, or any duration if hospitalised, with severe impairment or psychosis).",
        "- Bipolar II: hypomania (at least 4 days, no marked impairment) and major depression.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features of mania",
      body: [
        "- Elevated, expansive or irritable mood, increased energy.",
        "- Reduced need for sleep, pressured speech, flight of ideas, distractibility.",
        "- Grandiosity, disinhibition, overspending, sexual indiscretion, risky behaviour.",
        "- Psychotic features (grandiose delusions) in severe mania.",
        "- Lack of insight.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Exclude organic causes: drugs (steroids, amphetamines, cocaine, antidepressants), hyperthyroidism, frontal lobe lesions.", "- Before lithium: kidney function, thyroid function, calcium, ECG, weight, pregnancy test."],
    },
    {
      id: "management",
      heading: "Management (NICE CG185)",
      body: [
        "Acute mania:",
        "- Stop antidepressants. Start an antipsychotic (olanzapine, quetiapine, risperidone or haloperidol); add lithium or valproate if inadequate.",
        "- Short-term benzodiazepine for agitation and sleep.",
        "Bipolar depression:",
        "- Quetiapine, olanzapine with fluoxetine, or lamotrigine. Avoid antidepressants alone (switch to mania).",
        "Long-term prevention:",
        "- Lithium is first line. Target level 0.6 to 0.8 mmol/L (12 hours after dose). Check levels weekly after each change, then every 3 months; kidney and thyroid function every 6 months.",
        "- Lithium toxicity (over 1.5 mmol/L): coarse tremor, vomiting, diarrhoea, ataxia, confusion, seizures. Precipitated by dehydration, NSAIDs, ACE inhibitors and diuretics. Stop lithium, give fluids, consider haemodialysis.",
        "- Valproate must not be used in women who could become pregnant (teratogenicity) unless under a pregnancy prevention programme.",
        "- Psychoeducation, mood monitoring, regular sleep, avoiding substances, relapse signature plan.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- High suicide risk, financial and relationship damage, substance misuse, metabolic side effects of treatment, lithium-related kidney and thyroid disease."],
    },
  ],

  "alcohol-withdrawal": [
    {
      id: "definition",
      heading: "Definition",
      body: ["A syndrome that develops 6 to 24 hours after stopping or reducing heavy, prolonged alcohol use. Severe forms (seizures, delirium tremens) can be fatal."],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: ["Chronic alcohol enhances GABA-A (inhibitory) activity and inhibits NMDA (excitatory) receptors. The brain adapts by downregulating GABA and upregulating NMDA receptors; when alcohol stops suddenly, unopposed excitation causes autonomic overactivity, seizures and delirium."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features and timeline",
      body: [
        "- 6 to 12 hours: tremor, sweating, anxiety, nausea, tachycardia, hypertension, insomnia.",
        "- 12 to 48 hours: alcoholic hallucinosis (usually visual or tactile, with clear consciousness); withdrawal seizures (generalised).",
        "- 48 to 72 hours: delirium tremens: confusion, disorientation, vivid hallucinations, severe autonomic instability, fever. Mortality up to 5% with treatment.",
        "- Wernicke's encephalopathy: confusion, ophthalmoplegia (nystagmus), ataxia; only a minority have all three.",
      ],
    },
    {
      id: "investigations",
      heading: "Assessment",
      body: ["- CIWA-Ar score to guide treatment.", "- Full blood count (macrocytosis, low platelets), liver tests, GGT, glucose, electrolytes, magnesium, phosphate, clotting.", "- Look for injuries (subdural haematoma), infection, GI bleeding, pancreatitis, liver failure."],
    },
    {
      id: "management",
      heading: "Management (NICE CG100)",
      body: [
        "- Benzodiazepines: chlordiazepoxide by a fixed reducing regimen or symptom-triggered dosing using CIWA-Ar; lorazepam or oxazepam in liver failure.",
        "- Thiamine: IV Pabrinex for anyone at risk of Wernicke's (before glucose), then oral thiamine.",
        "- Fluids, electrolyte replacement (magnesium, potassium, phosphate; watch for refeeding syndrome).",
        "- Delirium tremens: manage in a high-dependency setting with IV benzodiazepines, monitoring, and treatment of complications.",
        "- Seizures: benzodiazepines (phenytoin is not effective for withdrawal seizures).",
        "- Long term: brief intervention, motivational interviewing, relapse prevention medicines (acamprosate, naltrexone, disulfiram), mutual help groups.",
      ],
    },
  ],

  delirium: [
    {
      id: "definition",
      heading: "Definition",
      body: ["An acute, fluctuating disturbance of attention and awareness with altered cognition, caused by a medical condition, drug or withdrawal. It affects up to a third of older inpatients and is associated with longer stays, falls, dementia and death."],
    },
    {
      id: "aetiology",
      heading: "Causes (PINCH ME)",
      body: ["- Pain, Infection (UTI, pneumonia, sepsis), Nutrition and dehydration, Constipation, Hydration and urinary retention, Medication (opioids, anticholinergics, benzodiazepines, steroids) and alcohol withdrawal, Environment (move, sensory deprivation).", "- Also metabolic (hyponatraemia, hypercalcaemia, hypoglycaemia, uraemia, hepatic encephalopathy), hypoxia, stroke, head injury, myocardial infarction.", "- Predisposing: age over 65, dementia, frailty, sensory impairment, severe illness, hip fracture."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Acute onset over hours to days, fluctuating course, worse at night.",
        "- Inattention, disorientation, disorganised thinking, perceptual disturbances (visual hallucinations, illusions), sleep-wake reversal.",
        "- Hyperactive (agitated), hypoactive (quiet, withdrawn: often missed) or mixed.",
        "- Screen with the 4AT (Alertness, AMT4, Attention months backwards, Acute change); a score of 4 or more suggests delirium.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Collateral history of baseline function.", "- Full blood count, urea and electrolytes, calcium, glucose, liver and thyroid function, CRP, blood cultures, urinalysis (interpret with caution in the elderly), chest X-ray, ECG, oxygen saturation.", "- Medication review; bladder scan; CT head if focal signs or head injury."],
    },
    {
      id: "management",
      heading: "Management (NICE CG103)",
      body: [
        "- Find and treat the cause(s).",
        "- Non-drug measures: reorientation (clock, calendar), glasses and hearing aids, familiar faces, consistent staff, good lighting by day and quiet at night, mobilise, hydrate, treat constipation and pain, avoid catheters and restraints.",
        "- Drugs only if distressed or a risk to self or others and de-escalation fails: low-dose haloperidol (avoid in Parkinson's disease and Lewy body dementia) for under a week. Avoid benzodiazepines except in alcohol withdrawal.",
        "- Prevention in at-risk patients reduces incidence by about a third.",
      ],
    },
  ],

  "psychotropic-emergencies": [
    {
      id: "overview",
      heading: "Overview",
      body: ["Psychotropic drugs can cause life-threatening reactions. Recognise them early, stop the drug and give supportive care."],
    },
    {
      id: "nms",
      heading: "Neuroleptic malignant syndrome (NMS)",
      body: [
        "- Antipsychotics (any, more with high-potency or rapid dose increases), or abrupt withdrawal of dopamine agonists.",
        "- Develops over days: fever, lead-pipe rigidity, altered consciousness, autonomic instability; very high CK, leucocytosis, AKI.",
        "- Management: stop the antipsychotic, ICU, cooling, IV fluids, benzodiazepines; dantrolene or bromocriptine in severe cases.",
      ],
    },
    {
      id: "serotonin",
      heading: "Serotonin syndrome",
      body: [
        "- Serotonergic drugs, often in combination (SSRIs, SNRIs, MAOIs, tramadol, linezolid, ondansetron, MDMA).",
        "- Rapid onset (hours): agitation, tremor, hyperreflexia and clonus (especially inducible ankle clonus), mydriasis, sweating, diarrhoea, hyperthermia (Hunter criteria).",
        "- Management: stop the drugs, supportive care, benzodiazepines, cyproheptadine; cooling and ICU for severe cases.",
      ],
    },
    {
      id: "lithium",
      heading: "Lithium toxicity",
      body: ["- Level over 1.5 mmol/L (toxicity can occur in the therapeutic range in chronic toxicity).", "- Vomiting, diarrhoea, coarse tremor, ataxia, dysarthria, confusion, seizures, arrhythmias.", "- Management: stop lithium, IV fluids, avoid nephrotoxins; haemodialysis for severe toxicity, especially with kidney impairment or neurological features."],
    },
    {
      id: "others",
      heading: "Other emergencies",
      body: [
        "- Acute dystonia (hours to days after starting antipsychotics, especially in young men): oculogyric crisis, torticollis; give IM or IV procyclidine or benztropine.",
        "- Clozapine: agranulocytosis (stop if neutrophils fall; urgent blood count for fever or sore throat), myocarditis (in the first 2 months), severe constipation and ileus, seizures.",
        "- Tricyclic overdose: anticholinergic signs, seizures, broad QRS; IV sodium bicarbonate.",
        "- Rapid tranquillisation for acute disturbance: de-escalation first; oral then IM lorazepam or an antipsychotic (haloperidol with promethazine), with monitoring of vitals and ECG.",
      ],
    },
  ],

  "anxiety-disorders": [
    {
      id: "definition",
      heading: "Definition",
      body: ["A group of disorders with excessive fear or worry causing distress and impairment. The most common mental disorders, often co-existing with depression."],
    },
    {
      id: "pathophysiology",
      heading: "Causes and mechanisms",
      body: ["Genetic vulnerability, an overactive threat system (amygdala) with weaker prefrontal control, and learned avoidance that keeps fear going. Stressful life events, childhood adversity, chronic illness, and caffeine, alcohol or drug use contribute. Avoidance and reassurance-seeking relieve anxiety in the short term but maintain it."],
    },
    {
      id: "classification",
      heading: "Types",
      body: [
        "- Generalised anxiety disorder (GAD): persistent, uncontrollable worry about many things for at least several months, with restlessness, tension, poor sleep and concentration.",
        "- Panic disorder: recurrent unexpected panic attacks (palpitations, breathlessness, chest pain, fear of dying) with worry about further attacks, sometimes with agoraphobia.",
        "- Social anxiety disorder, specific phobias.",
        "- Related: obsessive-compulsive disorder (obsessions and compulsions), post-traumatic stress disorder (re-experiencing, avoidance, hyperarousal after trauma).",
      ],
    },
    {
      id: "investigations",
      heading: "Assessment",
      body: ["- GAD-7 for severity.", "- Exclude physical causes: hyperthyroidism, arrhythmias, hypoglycaemia, phaeochromocytoma, caffeine, alcohol or benzodiazepine withdrawal, stimulants, asthma.", "- Screen for depression, substance misuse and suicide risk."],
    },
    {
      id: "management",
      heading: "Management (NICE CG113 stepped care)",
      body: [
        "- Step 1: education and active monitoring.",
        "- Step 2: low-intensity psychological interventions (guided self-help, psychoeducation groups).",
        "- Step 3: high-intensity CBT or applied relaxation, or an SSRI (sertraline first line for GAD); for panic disorder, CBT or an SSRI.",
        "- Second line: another SSRI or SNRI (venlafaxine, duloxetine); pregabalin.",
        "- Avoid benzodiazepines except for short-term crisis use (dependence).",
        "- PTSD: trauma-focused CBT or EMDR; OCD: CBT with exposure and response prevention, SSRIs.",
      ],
    },
  ],

  "mental-state-examination": [
    {
      id: "overview",
      heading: "Overview",
      body: ["The mental state examination (MSE) is a structured description of a person's mental state at the time of assessment, like a physical examination of the mind. Record what you observe and what the person says, using their own words where useful."],
    },
    {
      id: "components",
      heading: "Components",
      body: [
        "- Appearance and behaviour: dress, hygiene, eye contact, rapport, psychomotor activity, abnormal movements, signs of self-harm or intoxication.",
        "- Speech: rate, volume, tone, quantity (pressured, poverty), coherence.",
        "- Mood (the patient's own description) and affect (what you observe: range, reactivity, congruence).",
        "- Thought form: flight of ideas, loosening of associations, tangentiality, circumstantiality, thought block, neologisms.",
        "- Thought content: preoccupations, obsessions, delusions (type), overvalued ideas, suicidal and homicidal thoughts (always ask).",
        "- Perception: hallucinations (modality, second or third person, command), illusions, depersonalisation.",
        "- Cognition: orientation (time, place, person), attention (months backwards), memory; formal tests (MMSE, MoCA) where indicated.",
        "- Insight: does the person recognise that they are unwell and accept treatment?",
        "- Judgement and risk: to self, to others, from others, self-neglect.",
      ],
    },
    {
      id: "terms",
      heading: "Key definitions",
      body: [
        "- Delusion: a fixed, false belief held with conviction despite evidence, not explained by culture or religion.",
        "- Hallucination: a perception without an external stimulus, experienced as real.",
        "- Illusion: a misperception of a real stimulus.",
        "- Pseudohallucination: perceived as coming from inside the mind, with insight.",
        "- Passivity phenomena: the experience that thoughts, feelings or actions are controlled by an outside force.",
      ],
    },
    {
      id: "presentation",
      heading: "Presenting the MSE",
      body: ["Present in the standard order, concisely, followed by a summary and a risk assessment. In OSCEs, link the findings to a differential diagnosis (for example, pressured speech, flight of ideas and grandiosity suggest mania)."],
    },
    {
      id: "cultural",
      heading: "Cultural context",
      body: ["Interpret beliefs against the person's cultural and religious background: beliefs in spirit possession, charms (huniyam) or planetary influences may be culturally shared rather than delusional. Use interpreters and family collateral sensibly, with consent."],
    },
  ],
};
