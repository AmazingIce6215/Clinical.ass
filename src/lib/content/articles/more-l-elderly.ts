import type { Article, ArticleSection } from "../types";

const checked = { status: "author-checked", checkedAt: "2026-12-16", by: "Orizon editorial" } as const;

type Brief = Omit<Article, "calculators" | "review"> & { calculators?: string[] };
const a = (b: Brief): Article => ({ calculators: [], review: checked, ...b });
const s = (id: string, heading: string, body: string[]): ArticleSection => ({ id, heading, body });

/** Care of older people and palliative care, written in full. */
export const moreLElderlyArticles: Article[] = [
  a({
    slug: "falls",
    title: "Falls in older people",
    subject: "medicine",
    aliases: ["falls", "fall assessment", "multifactorial falls risk", "long lie", "postural hypotension"],
    summary: "Falls are common, injurious and often the first sign of illness in older people. Assess the fall itself (syncope? injury? long lie?), then the person's multifactorial risk: medicines, postural BP, vision, gait and balance, cognition, continence, feet and home hazards. Strength and balance training prevents falls.",
    nutshell: [
      "Ask: what happened, loss of consciousness, how long on the floor, injuries, previous falls.",
      "Look for acute causes: infection, arrhythmia, stroke, hypoglycaemia, dehydration, new medicines.",
      "Check lying and standing BP, ECG, gait (Timed Up and Go), vision, cognition, feet, and medicines.",
      "Fall-risk drugs: sedatives, antipsychotics, antidepressants, antihypertensives, diuretics, opioids, anticholinergics, hypoglycaemics.",
      "Interventions: strength and balance exercise, medication review, home hazard modification, vision correction, bone protection.",
    ],
    redFlags: ["Long lie: rhabdomyolysis, pressure injury, hypothermia, dehydration.", "Head injury on anticoagulants.", "Syncope with cardiac features."],
    consultantAsks: ["How do you assess an older person after a fall?", "Which medicines increase falls risk?", "What interventions prevent falls?"],
    sourceIds: ["world-falls-2022", "nogg-2022"],
    sections: [
      s("epidemiology", "Epidemiology", ["About a third of people over 65 fall each year, rising to half of those over 80. Falls are a leading cause of injury, hip fracture, loss of independence and admission to care. Sri Lanka has one of the fastest-ageing populations in South Asia, so falls are a growing problem."]),
      s("aetiology", "Risk factors", ["- Intrinsic: muscle weakness, gait and balance disorders, previous falls, postural hypotension, cognitive impairment, visual impairment (cataract), foot problems, urinary incontinence and nocturia, Parkinson's disease, stroke, arthritis, depression, fear of falling.", "- Medicines: polypharmacy (4 or more), benzodiazepines, Z-drugs, antipsychotics, antidepressants, opioids, antihypertensives, diuretics, alpha-blockers, anticholinergics, hypoglycaemics.", "- Environmental: poor lighting, slippery floors (wet bathrooms, polished cement), loose mats, steps without rails, squatting toilets, unsuitable footwear (slippers)."]),
      s("assessment", "Assessment", ["- History of the fall: activity, symptoms before (dizziness, palpitations, chest pain), loss of consciousness, witness account, ability to get up, time on floor.", "- Examination: injuries, cardiovascular (murmurs, arrhythmia), lying and standing BP, neurological exam, joints and feet, vision, cognition (AMT or MoCA), gait and balance (Timed Up and Go over 12 seconds indicates risk).", "- Investigations: ECG, FBC, electrolytes, glucose, kidney function, CK if long lie, urine dipstick only if urinary symptoms, X-rays for injuries, CT head if head injury per guidelines (lower threshold if anticoagulated), Holter or echo if cardiac syncope suspected.", "- Bone health: FRAX and DEXA."]),
      s("management", "Management (World Falls Guidelines 2022)", ["- Treat injuries and acute causes.", "- Multifactorial intervention for high-risk people: individualised strength and balance exercise (for example Otago programme, tai chi) at least 3 times weekly, medication review and deprescribing, treat postural hypotension, cataract surgery and single-vision glasses for walking outdoors, podiatry and footwear, continence management, home hazard assessment (rails, lighting, raised toilet seats, non-slip mats).", "- Osteoporosis treatment and vitamin D for those at risk.", "- Teach how to get up after a fall and how to summon help (alarms, mobile phone).", "- Address fear of falling."]),
      s("complications", "Complications", ["- Fractures (hip, wrist, vertebrae, pelvis), head injury and subdural haematoma, rhabdomyolysis, pressure ulcers, pneumonia, hypothermia after a long lie, loss of confidence, functional decline and institutionalisation."]),
    ],
  }),

  a({
    slug: "frailty",
    title: "Frailty",
    subject: "medicine",
    aliases: ["frail elderly", "Clinical Frailty Scale", "comprehensive geriatric assessment", "sarcopenia"],
    summary: "A state of reduced physiological reserve that makes older people vulnerable to sudden deterioration after minor stressors. Identify it (Clinical Frailty Scale), then use comprehensive geriatric assessment to plan care. Frailty presents with falls, immobility, delirium and incontinence rather than classic symptoms.",
    nutshell: [
      "Frailty syndromes: falls, immobility ('off legs'), delirium, incontinence, and medication side effects.",
      "Screen with the Clinical Frailty Scale (1 very fit to 9 terminally ill); 5 or more indicates frailty.",
      "Comprehensive geriatric assessment covers medical, functional, psychological, social and environmental needs.",
      "Exercise (resistance training) and nutrition (protein) can reverse early frailty.",
      "Frailty guides decisions on treatment intensity, surgery and advance care planning.",
    ],
    redFlags: ["Sudden functional decline: look for infection, delirium, stroke, medication changes.", "Weight loss and reduced intake."],
    consultantAsks: ["What is frailty?", "How do you measure it?", "What is comprehensive geriatric assessment?"],
    sourceIds: ["clegg-frailty-2013", "world-falls-2022"],
    sections: [
      s("definition", "Definition", ["Frailty is a clinically recognisable state of increased vulnerability resulting from age-associated decline in reserve and function across multiple systems, so that the ability to cope with everyday or acute stressors is compromised. It is related to but distinct from ageing, disability and multimorbidity."]),
      s("models", "Models and measurement", ["- Phenotype model (Fried): 3 or more of unintentional weight loss, exhaustion, weakness (grip strength), slow walking speed, low physical activity.", "- Cumulative deficit model: frailty index from the number of health deficits.", "- Clinical Frailty Scale (Rockwood): quick judgement-based scale used in hospitals; 5 mildly frail, 6 moderately frail, 7 severely frail.", "- Gait speed under 0.8 m/s and Timed Up and Go over 10 seconds suggest frailty.", "- Sarcopenia (loss of muscle mass and strength) is a core component."]),
      s("clinical-features", "Clinical presentation", ["- Frailty syndromes: falls, immobility, delirium, incontinence, susceptibility to medication side effects.", "- Small insults (a urinary tract infection, a new drug) cause disproportionate decline.", "- Atypical presentations of illness: confusion or reduced mobility instead of fever or pain.", "- Prolonged recovery and higher risk of complications after surgery or hospital admission."]),
      s("management", "Management", ["- Comprehensive geriatric assessment by a multidisciplinary team: medical problems, medication review, function (ADLs), mobility, cognition and mood, nutrition, continence, social support, home environment, carer needs, goals of care.", "- Progressive resistance and balance exercise.", "- Nutrition: adequate protein and energy, vitamin D, treat dental and swallowing problems.", "- Deprescribing (STOPP/START).", "- Manage chronic conditions with goals appropriate to frailty (for example less tight glucose and BP targets).", "- Advance care planning and shared decision-making on hospital admission, surgery, resuscitation.", "- Support carers; community services."]),
      s("prognosis", "Prognosis", ["Frailty predicts falls, hospitalisation, care home admission, post-operative complications and death better than age alone. It is dynamic: people can move between states, and early frailty is partly reversible."]),
    ],
  }),

  a({
    slug: "polypharmacy",
    title: "Polypharmacy",
    subject: "medicine",
    aliases: ["deprescribing", "STOPP START", "Beers criteria", "medication review", "anticholinergic burden"],
    summary: "Use of many medicines, often defined as 5 or more. Appropriate polypharmacy helps; problematic polypharmacy causes falls, confusion, kidney injury and admissions. A structured medication review using STOPP/START criteria and shared decisions about stopping drugs improves outcomes.",
    nutshell: [
      "Review all medicines, including over-the-counter, ayurvedic and herbal products.",
      "Ask for each drug: what is it for, is it still needed, is it working, is it harming, is the dose right for age and kidney function?",
      "High-risk drugs in older people: NSAIDs, benzodiazepines, anticholinergics, antipsychotics, sulfonylureas, digoxin, opioids, warfarin.",
      "Use STOPP/START to find inappropriate drugs and missed beneficial drugs.",
      "Stop one drug at a time, taper where needed, and follow up.",
    ],
    redFlags: ["New confusion, falls, constipation, urinary retention: think anticholinergic burden.", "Acute kidney injury in a patient on ACE inhibitor, diuretic and NSAID ('triple whammy')."],
    consultantAsks: ["What are STOPP/START criteria?", "Which drugs cause the most harm in older people?", "How do you conduct a medication review?"],
    sourceIds: ["stopp-start-2023"],
    sections: [
      s("definition", "Definition", ["Polypharmacy is the concurrent use of multiple medicines, commonly 5 or more. It is appropriate when each drug is evidence-based and fits the patient's goals, and problematic when medicines are inappropriate, unnecessary, or their combined burden outweighs benefit. Prescribing cascades occur when a drug's side effect is treated with another drug (for example amlodipine ankle oedema treated with furosemide)."]),
      s("risks", "Why it matters", ["- Adverse drug reactions cause a substantial share of hospital admissions in older people.", "- Age-related changes: reduced kidney and liver clearance, increased sensitivity to CNS drugs, more body fat.", "- Consequences: falls, delirium, constipation, urinary retention, hypoglycaemia, bleeding, AKI, hyponatraemia, reduced adherence, cost.", "- Self-medication and multiple prescribers (private and government clinics, ayurvedic practitioners) are common in Sri Lanka."]),
      s("review", "Structured medication review", ["- Gather a full list (brown bag review of all containers).", "- Clarify goals of care and patient preferences.", "- For each medicine: indication, effectiveness, harms, dose, interactions, adherence.", "- Use tools: STOPP/START v3, Beers criteria, anticholinergic burden scales.", "- Prioritise stopping drugs with high harm and low benefit.", "- Agree changes with the patient and carers; document; follow up."]),
      s("examples", "Common STOPP examples", ["- Benzodiazepines and Z-drugs in older people (falls, confusion).", "- First-generation antihistamines (chlorphenamine), tricyclics and bladder antimuscarinics in dementia.", "- NSAIDs with heart failure, CKD, or concurrent anticoagulant without gastroprotection.", "- Long-acting sulfonylureas (glibenclamide) causing hypoglycaemia.", "- PPIs beyond 8 weeks without indication.", "- Antipsychotics for behavioural symptoms of dementia without review.", "- Aspirin for primary prevention in the very old.", "- Flunarizine and cinnarizine in the elderly (parkinsonism, depression)."]),
      s("start", "Common START examples (omissions)", ["- Statin after vascular events (unless end of life).", "- Anticoagulant in AF.", "- ACE inhibitor in heart failure with reduced ejection fraction.", "- Bone protection on long-term steroids or after fragility fracture.", "- Laxative with regular opioids.", "- Vaccines (influenza, pneumococcal)."]),
    ],
  }),

  a({
    slug: "palliative-care-symptom-control",
    title: "Palliative care symptom control",
    subject: "medicine",
    aliases: ["palliative care", "symptom control", "breathlessness", "nausea in palliative care", "syringe driver", "anticipatory medicines"],
    summary: "Palliative care improves quality of life for people with life-limiting illness and their families, from diagnosis onwards. Key skills: control pain, breathlessness, nausea, constipation, agitation and secretions; communicate honestly; and support the family. Sri Lanka's palliative care services are expanding but many patients are cared for at home by family.",
    nutshell: [
      "Pain: WHO approach with oral morphine; laxative with every opioid.",
      "Breathlessness: treat reversible causes, fan and positioning, low-dose oral morphine; oxygen only if hypoxic.",
      "Nausea: choose antiemetic by cause (metoclopramide for gastric stasis, haloperidol for metabolic or drug causes, cyclizine for raised ICP or bowel obstruction, ondansetron for chemotherapy).",
      "Constipation: stimulant plus softener; exclude obstruction and hypercalcaemia.",
      "Anticipatory medicines for the last days: pain, breathlessness, nausea, agitation, secretions.",
    ],
    redFlags: ["Spinal cord compression, hypercalcaemia, SVC obstruction, neutropenic sepsis, catastrophic bleeding.", "Uncontrolled pain or distress: specialist palliative care input."],
    consultantAsks: ["How do you manage breathlessness in advanced cancer?", "Which antiemetic would you choose and why?", "What are anticipatory medicines?"],
    sourceIds: ["who-cancer-pain-2018", "nice-ng31"],
    sections: [
      s("principles", "Principles", ["- WHO defines palliative care as an approach that improves quality of life of patients and families facing life-threatening illness through prevention and relief of suffering: physical, psychosocial and spiritual.", "- Applies to cancer, organ failure (heart, lung, kidney, liver), neurological disease, frailty and dementia, and children with life-limiting conditions.", "- Integrated early alongside disease-directed treatment, not only at the end."]),
      s("pain-breathlessness", "Pain and breathlessness", ["- Pain: see pain management; consider bone pain (NSAIDs, radiotherapy), neuropathic pain (adjuvants), and total pain.", "- Breathlessness: treat causes (pleural effusion drainage, anaemia, infection, heart failure, bronchospasm); non-drug measures (handheld fan, breathing techniques, positioning, pacing); oral morphine 1 to 2.5 mg as needed or low-dose modified release; benzodiazepines for associated anxiety; oxygen only if hypoxaemic."]),
      s("gi", "Gastrointestinal symptoms", ["- Nausea and vomiting by mechanism: gastric stasis (metoclopramide, domperidone), chemical or metabolic (haloperidol), raised ICP (cyclizine, dexamethasone), vestibular (cyclizine), chemotherapy (ondansetron, dexamethasone), anxiety (lorazepam); levomepromazine as broad-spectrum.", "- Constipation: stimulant (senna, bisacodyl) plus softener (lactulose, docusate); rectal measures if needed; methylnaltrexone for opioid-induced constipation.", "- Malignant bowel obstruction: avoid prokinetics if colicky; hyoscine butylbromide, octreotide, dexamethasone, antiemetics, venting NG tube; surgical opinion in selected patients.", "- Anorexia and weight loss: small frequent meals, steroids short-term; focus on comfort rather than forced feeding.", "- Mouth care: candidiasis (nystatin, fluconazole), dry mouth."]),
      s("other", "Other symptoms", ["- Agitation and delirium: look for causes (pain, urinary retention, constipation, hypercalcaemia, drugs); haloperidol or midazolam.", "- Respiratory secretions near death: repositioning, glycopyrronium or hyoscine butylbromide.", "- Depression and anxiety: support, antidepressants (mirtazapine helps sleep and appetite).", "- Fatigue, pruritus (cholestasis, uraemia), hiccups, fungating wounds (metronidazole gel for odour), lymphoedema."]),
      s("emergencies", "Palliative emergencies", ["- Metastatic spinal cord compression: dexamethasone 16 mg, urgent MRI, radiotherapy or surgery.", "- Hypercalcaemia: fluids, bisphosphonate.", "- SVC obstruction: dexamethasone, stenting, radiotherapy.", "- Catastrophic haemorrhage: dark towels, stay with the patient, midazolam.", "- Neutropenic sepsis: treat urgently if consistent with goals of care."]),
      s("services", "Services and communication", ["- Honest, compassionate communication; explore understanding, hopes and fears; involve family as the patient wishes (family-centred decision-making is common in Sri Lanka).", "- Advance care planning, including preferred place of care and death.", "- Home-based palliative care, hospice services, and hospital palliative care teams; morphine access for home use.", "- Bereavement support."]),
    ],
  }),

  a({
    slug: "end-of-life-care",
    title: "End of life care",
    subject: "medicine",
    aliases: ["dying patient", "last days of life", "DNACPR", "advance care planning", "terminal care", "breaking bad news"],
    summary: "Recognising that a person may be dying, communicating this sensitively, and focusing on comfort, dignity and family support. Stop burdensome treatments, prescribe anticipatory medicines, review hydration and nutrition individually, and document resuscitation decisions. Respect cultural and religious practices.",
    nutshell: [
      "Signs of the last days: profound weakness, bedbound, drowsy, reduced intake, difficulty swallowing, changes in breathing and circulation.",
      "Discuss with the patient (if able) and family: what is happening, goals, preferred place of death.",
      "Review and stop non-essential medicines, observations and investigations.",
      "Anticipatory SC medicines: opioid (pain, breathlessness), midazolam (agitation), antiemetic, anti-secretory.",
      "Make and document a DNACPR decision through discussion; it does not mean withdrawing care.",
    ],
    redFlags: ["Reversible causes of deterioration (infection, hypercalcaemia, opioid toxicity) in someone not expected to die.", "Uncontrolled distress: urgent palliative care help."],
    consultantAsks: ["How do you recognise that someone is dying?", "What anticipatory medicines do you prescribe?", "How do you discuss resuscitation?"],
    sourceIds: ["nice-ng31", "slmc-ethics"],
    sections: [
      s("recognition", "Recognising dying", ["- Gradual decline with increasing weakness, sleepiness, reduced oral intake, difficulty swallowing tablets, withdrawal, confusion, cool peripheries, mottling, changed breathing pattern (Cheyne-Stokes, noisy breathing).", "- Uncertainty is common; review regularly and look for reversible causes when appropriate.", "- Involve the most senior clinician available."]),
      s("communication", "Communication", ["- Use a structured approach to difficult conversations (for example SPIKES: setting, perception, invitation, knowledge, emotions, strategy).", "- Explore the patient's and family's understanding, wishes, values and religious or cultural needs (Buddhist, Hindu, Muslim and Christian practices around death differ).", "- Explain changes to expect, the plan for comfort, and that care continues.", "- Discuss preferred place of death; many Sri Lankans prefer to die at home.", "- Document conversations and decisions; share with the team."]),
      s("resuscitation", "Resuscitation and treatment decisions", ["- CPR is unlikely to succeed and may cause harm in people dying from advanced irreversible illness; a DNACPR decision is a clinical decision made with sensitive discussion, not a request for the family to choose.", "- It applies only to CPR; all other appropriate care continues.", "- Ceilings of care: ICU, ventilation, dialysis, antibiotics, IV fluids reviewed against goals.", "- Legal and ethical guidance from the Sri Lanka Medical Council on consent and end-of-life decisions; euthanasia and assisted suicide are illegal."]),
      s("care", "Care in the last days (NICE NG31)", ["- Stop non-essential medicines, routine blood tests and frequent observations.", "- Anticipatory 'just in case' SC medicines: morphine (or oxycodone in kidney failure) for pain and breathlessness; midazolam for agitation or anxiety; haloperidol or levomepromazine for nausea or delirium; glycopyrronium or hyoscine butylbromide for respiratory secretions.", "- Syringe driver (continuous SC infusion) when oral route is lost.", "- Hydration: support drinking if wanted; consider clinically assisted hydration individually, discussing benefits and burdens.", "- Mouth care, eye care, pressure care, bladder care, positioning.", "- Psychological and spiritual support for patient and family."]),
      s("after-death", "After death", ["- Verify death per local procedure; inform family compassionately.", "- Complete the death certificate accurately; refer to the inquirer into sudden deaths or coroner if required (unnatural, sudden or suspicious deaths).", "- Respect cultural practices; discuss organ and eye donation where appropriate (Sri Lanka's eye donation programme is well established).", "- Bereavement support and follow-up."]),
    ],
  }),

  a({
    slug: "pressure-ulcers",
    title: "Pressure ulcers",
    subject: "medicine",
    aliases: ["pressure injury", "bed sores", "decubitus ulcer", "Waterlow score", "Braden scale"],
    summary: "Localised damage to skin and underlying tissue over bony prominences from pressure, shear and friction. They are largely preventable with risk assessment, regular repositioning, pressure-relieving surfaces, skin care and nutrition. Grade them (1 to 4) and treat with pressure relief, wound care and treatment of infection.",
    nutshell: [
      "Risk: immobility, sensory loss, incontinence, malnutrition, frailty, critical illness.",
      "Use a risk tool (Braden, Waterlow) on admission and inspect skin daily.",
      "Reposition at least every 2 to 4 hours, use pressure-redistributing mattresses, keep skin clean and dry.",
      "Grades: 1 non-blanching redness, 2 partial thickness, 3 full thickness to fat, 4 to muscle or bone.",
      "Treatment: offload, debride dead tissue, moist dressings, nutrition, treat infection and osteomyelitis.",
    ],
    redFlags: ["Spreading cellulitis, fever or sepsis.", "Exposed bone: osteomyelitis.", "Rapid deterioration in a frail patient."],
    consultantAsks: ["How are pressure ulcers graded?", "How do you prevent them?", "Where do they occur?"],
    sourceIds: ["nice-cg179"],
    sections: [
      s("definition", "Definition", ["A pressure ulcer (pressure injury) is localised damage to the skin and/or underlying tissue, usually over a bony prominence, from sustained pressure, often combined with shear. Common sites: sacrum, heels, ischial tuberosities, greater trochanters, occiput, elbows, and under medical devices."]),
      s("aetiology", "Risk factors", ["- Immobility: stroke, spinal cord injury, sedation, fractures, frailty, surgery.", "- Reduced sensation: diabetes, neuropathy, spinal injury.", "- Moisture: urinary or faecal incontinence, sweating.", "- Malnutrition and dehydration, anaemia, poor perfusion (shock, peripheral arterial disease), previous ulcers.", "- Devices: casts, oxygen masks, nasogastric tubes, catheters."]),
      s("classification", "Classification", ["- Category 1: intact skin with non-blanching redness (harder to see on dark skin: look for warmth, firmness, colour change, pain).", "- Category 2: partial-thickness skin loss or blister.", "- Category 3: full-thickness skin loss, fat visible, no bone or muscle.", "- Category 4: full-thickness tissue loss with exposed bone, tendon or muscle.", "- Unstageable: base covered by slough or eschar.", "- Suspected deep tissue injury: purple or maroon intact skin."]),
      s("prevention", "Prevention (NICE CG179)", ["- Risk assessment on admission and regularly (Braden, Waterlow), with skin inspection.", "- Repositioning at least every 6 hours for at-risk adults and every 4 hours for high-risk (more often in practice), using 30° tilt, and heel offloading.", "- High-specification foam mattress for at-risk patients; dynamic (alternating air) mattresses for very high risk or existing category 3 to 4 ulcers.", "- Skin care: barrier creams, manage incontinence, avoid massage over bony prominences.", "- Nutrition and hydration; early mobilisation; teach carers (many patients are nursed at home by family in Sri Lanka)."]),
      s("management", "Management", ["- Relieve pressure (repositioning, mattresses, cushions).", "- Wound care: clean, debride slough and necrotic tissue (sharp, autolytic), moist wound dressings appropriate to exudate, negative pressure wound therapy for selected deep ulcers.", "- Treat infection: systemic antibiotics for spreading cellulitis, sepsis or osteomyelitis (not for colonisation); MRI or bone biopsy for osteomyelitis.", "- Nutrition support (protein, energy), treat anaemia, glucose control.", "- Pain control, especially before dressing changes.", "- Surgical reconstruction (flaps) for selected category 3 and 4 ulcers.", "- Pressure ulcers are a marker of care quality: report and review."]),
    ],
  }),

  a({
    slug: "oncological-emergencies",
    title: "Oncological emergencies",
    subject: "medicine",
    aliases: ["spinal cord compression", "tumour lysis syndrome", "SVC obstruction", "hypercalcaemia of malignancy", "neutropenic sepsis"],
    summary: "Life-threatening complications of cancer or its treatment that need urgent action: neutropenic sepsis, metastatic spinal cord compression, hypercalcaemia, superior vena cava obstruction, tumour lysis syndrome, raised intracranial pressure and hyperviscosity. Many are the first presentation of cancer.",
    nutshell: [
      "Neutropenic sepsis: IV antibiotics within 1 hour.",
      "Spinal cord compression: back pain with neurological signs; dexamethasone 16 mg and urgent whole-spine MRI within 24 hours; radiotherapy or surgery.",
      "Hypercalcaemia: IV saline then bisphosphonate.",
      "SVC obstruction: facial swelling, distended neck and chest veins, breathlessness; steroids, stenting, treat the tumour.",
      "Tumour lysis syndrome: high potassium, phosphate, urate and low calcium after starting treatment of bulky or high-grade tumours; prevent with fluids and allopurinol or rasburicase.",
    ],
    redFlags: ["New back pain in a person with cancer (even before neurology).", "Stridor with SVC obstruction.", "Arrhythmia from hyperkalaemia in tumour lysis."],
    consultantAsks: ["How does spinal cord compression present?", "What is tumour lysis syndrome?", "How do you treat hypercalcaemia of malignancy?"],
    sourceIds: ["nice-ng234", "nice-cg151", "sfe-hypercalcaemia-2016"],
    sections: [
      s("mscc", "Metastatic spinal cord compression", ["- Common with breast, lung, prostate, kidney cancers, myeloma and lymphoma; thoracic spine most often.", "- Early symptom: progressive back pain, worse lying flat or coughing, band-like radicular pain; later weakness, sensory level, bladder and bowel dysfunction (late signs mean worse outcomes).", "- Management (NICE NG234): dexamethasone 16 mg daily (with PPI), urgent MRI of the whole spine within 24 hours (immediately if neurological signs), radiotherapy or surgical decompression and stabilisation; flat bed rest if mechanical instability is suspected; VTE prophylaxis, bladder care."]),
      s("hypercalcaemia", "Hypercalcaemia of malignancy", ["- Mechanisms: PTHrP (squamous cancers, kidney, breast), bone metastases, myeloma, calcitriol (lymphoma).", "- Features: thirst, polyuria, nausea, constipation, abdominal pain, confusion, drowsiness, arrhythmia.", "- Management: IV 0.9% saline 3 to 4 L/day, then IV zoledronic acid (adjust for kidney function) or pamidronate; denosumab if refractory or kidney failure; stop thiazides, calcium and vitamin D; treat the cancer. Indicates poor prognosis."]),
      s("svco", "Superior vena cava obstruction", ["- Usually lung cancer or lymphoma compressing or invading the SVC; also thrombosis around central lines.", "- Features: facial and arm swelling, distended neck and chest wall veins, plethora, breathlessness, headache worse bending forward, Pemberton's sign; stridor or confusion indicate urgency.", "- Management: sit up, oxygen, dexamethasone (after tissue diagnosis if lymphoma possible), endovascular stenting for rapid relief, chemotherapy or radiotherapy for the tumour, anticoagulation for thrombosis."]),
      s("tls", "Tumour lysis syndrome", ["- After starting treatment (sometimes spontaneously) in high-grade lymphomas (Burkitt), acute leukaemias with high counts, bulky chemosensitive tumours.", "- Biochemistry: high potassium, phosphate and urate, low calcium; AKI (urate and calcium phosphate crystals), arrhythmias, seizures.", "- Prevention: IV hydration 2 to 3 L/m²/day, allopurinol, rasburicase for high risk (contraindicated in G6PD deficiency, which is common in Sri Lanka: test first).", "- Treatment: fluids, treat hyperkalaemia, avoid calcium unless symptomatic, rasburicase, dialysis."]),
      s("others", "Other emergencies", ["- Neutropenic sepsis: see the dedicated article; antibiotics within 1 hour.", "- Raised intracranial pressure from brain metastases: dexamethasone, antiepileptics for seizures, radiotherapy or surgery.", "- Hyperviscosity (myeloma, Waldenström's, very high white counts): visual blurring, headache, bleeding; plasmapheresis or leucapheresis.", "- Malignant pericardial effusion with tamponade, airway obstruction, massive haemoptysis, malignant bowel obstruction, SIADH, immune-related adverse events of immunotherapy (colitis, pneumonitis, endocrine)."]),
    ],
  }),
];

export const moreLElderlyDeep: Record<string, ArticleSection[]> = Object.fromEntries(moreLElderlyArticles.map((x) => [x.slug, x.sections]));
