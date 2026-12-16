import type { Article, ArticleSection } from "../types";

const checked = { status: "author-checked", checkedAt: "2026-12-16", by: "Orizon editorial" } as const;

type Brief = Omit<Article, "calculators" | "review"> & { calculators?: string[] };
const a = (b: Brief): Article => ({ calculators: [], review: checked, ...b });
const s = (id: string, heading: string, body: string[]): ArticleSection => ({ id, heading, body });

/** Neurology beyond the ERPM core, written in full. */
export const moreLNeuroArticles: Article[] = [
  a({
    slug: "parkinsons-disease",
    title: "Parkinson's disease",
    subject: "medicine",
    aliases: ["Parkinsonism", "levodopa", "bradykinesia", "resting tremor", "dopamine agonist"],
    summary: "A progressive neurodegenerative disease from loss of dopaminergic neurons in the substantia nigra. Diagnosis is clinical: bradykinesia plus rest tremor or rigidity. Levodopa is the most effective treatment. Always look for drug-induced parkinsonism first.",
    nutshell: [
      "Bradykinesia (slow, decrementing movements) plus rest tremor and/or rigidity; usually asymmetrical.",
      "Non-motor: loss of smell, constipation, REM sleep behaviour disorder, depression, postural hypotension, dementia later.",
      "Exclude drug-induced parkinsonism: antipsychotics, metoclopramide, prochlorperazine, flunarizine, cinnarizine.",
      "Levodopa (with carbidopa or benserazide) first line when motor symptoms affect life; dopamine agonists and MAO-B inhibitors are alternatives.",
      "Never stop levodopa abruptly (risk of neuroleptic malignant-like syndrome); give doses on time in hospital.",
    ],
    redFlags: ["Early falls, rapid progression, poor levodopa response, early dementia or autonomic failure: think atypical parkinsonism.", "Missed doses in hospital causing rigidity, aspiration and fever."],
    consultantAsks: ["What are the cardinal features?", "Which drugs cause parkinsonism?", "What are the long-term problems with levodopa?"],
    sourceIds: ["nice-ng71"],
    sections: [
      s("definition", "Definition", ["Parkinson's disease is a progressive neurodegenerative disorder with loss of dopaminergic neurons in the substantia nigra pars compacta and Lewy bodies (alpha-synuclein). Symptoms appear after about 60 to 80% of these neurons are lost. Prevalence rises with age; mean onset about 60."]),
      s("clinical-features", "Clinical features", ["- Motor: bradykinesia (slow movements, reduced amplitude, micrographia, hypomimia, soft voice), rest tremor (pill-rolling, 4 to 6 Hz, reduces with movement), lead-pipe or cogwheel rigidity, shuffling gait with reduced arm swing, festination, freezing; postural instability later.", "- Non-motor: anosmia, constipation, REM sleep behaviour disorder (often years before), depression and anxiety, apathy, cognitive impairment and dementia, hallucinations, orthostatic hypotension, urinary urgency, drooling, pain."]),
      s("differentials", "Differential diagnosis", ["- Drug-induced parkinsonism (symmetrical, tremor less prominent): antipsychotics, metoclopramide, prochlorperazine, flunarizine and cinnarizine (commonly prescribed in Sri Lanka), valproate.", "- Essential tremor: action and postural tremor, family history, improves with alcohol.", "- Vascular parkinsonism: lower body, gait-predominant, vascular risk factors.", "- Atypical parkinsonian syndromes: progressive supranuclear palsy (vertical gaze palsy, early falls), multiple system atrophy (autonomic failure, cerebellar signs), dementia with Lewy bodies (early dementia, hallucinations, fluctuation), corticobasal degeneration.", "- Wilson's disease in young patients; normal pressure hydrocephalus."]),
      s("investigations", "Investigations", ["- Clinical diagnosis (UK Brain Bank or MDS criteria); response to levodopa supports it.", "- MRI brain to exclude vascular or structural causes if atypical.", "- DaTscan (dopamine transporter SPECT) when distinguishing from essential tremor or drug-induced parkinsonism.", "- Copper and caeruloplasmin under 50 years."]),
      s("management", "Management (NICE NG71)", ["- Specialist assessment; multidisciplinary care (physiotherapy, occupational therapy, speech and language therapy, Parkinson's nurse).", "- Levodopa with a dopa decarboxylase inhibitor (co-careldopa, co-beneldopa) first line for motor symptoms affecting quality of life.", "- Alternatives or add-ons: dopamine agonists (ropinirole, pramipexole, rotigotine patch; warn about impulse control disorders and sleepiness), MAO-B inhibitors (rasagiline, selegiline), COMT inhibitors (entacapone), amantadine for dyskinesia.", "- Motor complications after years: wearing-off, on-off fluctuations, dyskinesias; adjust dosing; advanced therapies (deep brain stimulation, apomorphine, levodopa gel).", "- Non-motor: laxatives, treat depression, rivastigmine for dementia, quetiapine or clozapine for psychosis (avoid typical antipsychotics), midodrine or fludrocortisone for orthostatic hypotension.", "- In hospital: give medicines on time; if nil by mouth, use a rotigotine patch or NG tube."]),
      s("prognosis", "Prognosis", ["Slowly progressive over 10 to 20 years. Later stages bring falls, swallowing problems, dementia and aspiration pneumonia (a common cause of death). Exercise helps mobility and mood throughout."]),
    ],
  }),

  a({
    slug: "multiple-sclerosis",
    title: "Multiple sclerosis",
    subject: "medicine",
    aliases: ["MS", "demyelination", "optic neuritis", "relapsing-remitting", "McDonald criteria", "NMOSD"],
    summary: "An immune-mediated demyelinating disease of the CNS, separated in time and space. Typical presentations are optic neuritis, sensory symptoms, transverse myelitis and brainstem syndromes in young adults. MRI and CSF oligoclonal bands support diagnosis. Relapses are treated with steroids; disease-modifying therapy reduces relapses.",
    nutshell: [
      "Young adult (20 to 40), more often women, with episodes of neurological dysfunction lasting over 24 hours.",
      "Optic neuritis: painful eye movements, reduced vision and colour vision, relative afferent pupillary defect.",
      "MRI: periventricular, juxtacortical, infratentorial and spinal cord lesions; McDonald criteria.",
      "In Asia, consider neuromyelitis optica spectrum disorder (aquaporin-4 antibodies): some MS drugs worsen it.",
      "Relapse: methylprednisolone 500 mg to 1 g daily for 3 to 5 days. Disease-modifying therapy for relapsing disease.",
    ],
    redFlags: ["Severe bilateral optic neuritis or longitudinally extensive myelitis: test for NMOSD.", "Fever with apparent relapse: look for infection (pseudo-relapse)."],
    consultantAsks: ["What is dissemination in time and space?", "How does optic neuritis present?", "How is a relapse treated?"],
    sourceIds: ["nice-ng220"],
    sections: [
      s("definition", "Definition", ["Multiple sclerosis is a chronic autoimmune inflammatory disease causing demyelination and axonal loss in the brain, optic nerves and spinal cord. Forms: relapsing-remitting (85% at onset), secondary progressive, and primary progressive. It is less common in South Asia than in Europe, where NMOSD makes up a larger share of demyelinating disease."]),
      s("clinical-features", "Clinical features", ["- Optic neuritis: subacute unilateral visual loss, pain on eye movement, colour desaturation, RAPD.", "- Sensory: numbness, tingling, Lhermitte's sign (electric shock down the spine on neck flexion).", "- Motor: weakness, spasticity, myelitis with sensory level and bladder symptoms.", "- Brainstem and cerebellar: internuclear ophthalmoplegia, diplopia, vertigo, ataxia, intention tremor, dysarthria.", "- Fatigue, depression, cognitive change, bladder and bowel dysfunction, sexual dysfunction, pain.", "- Uhthoff's phenomenon: worsening with heat or exercise."]),
      s("investigations", "Investigations", ["- MRI brain and spine with gadolinium: T2 lesions in typical sites; enhancing and non-enhancing lesions show dissemination in time.", "- McDonald 2017 criteria: clinical attacks plus MRI dissemination in space and time; CSF oligoclonal bands can substitute for dissemination in time.", "- Lumbar puncture: oligoclonal bands (unmatched in serum).", "- Visual evoked potentials.", "- Exclude mimics: aquaporin-4 and MOG antibodies, B12, HIV, syphilis, ANA, vitamin D, sarcoidosis, lupus."]),
      s("management", "Management (NICE NG220)", ["- Acute relapse affecting function: oral or IV methylprednisolone 500 mg to 1 g daily for 3 to 5 days (exclude infection first); plasma exchange for severe steroid-resistant relapses.", "- Disease-modifying therapies for relapsing disease: interferon beta, glatiramer, teriflunomide, dimethyl fumarate, and high-efficacy drugs (natalizumab, ocrelizumab, ofatumumab, alemtuzumab, cladribine); ocrelizumab for early primary progressive MS. Cost and access vary widely.", "- Symptom management: baclofen or gabapentin for spasticity, physiotherapy, bladder care (anticholinergics, intermittent self-catheterisation), amantadine or exercise for fatigue, treat depression and neuropathic pain.", "- Vitamin D, stop smoking, exercise, pregnancy planning (relapse rate falls in pregnancy and rises after delivery)."]),
      s("nmosd", "Neuromyelitis optica spectrum disorder", ["Severe optic neuritis (often bilateral) and longitudinally extensive transverse myelitis (three or more vertebral segments), area postrema syndrome (intractable hiccups and vomiting). Aquaporin-4 antibodies are positive in most. Treat attacks with steroids and plasma exchange; prevent with azathioprine, mycophenolate, rituximab or newer biologics. Interferon beta and natalizumab can worsen NMOSD."]),
      s("prognosis", "Prognosis", ["Highly variable. Poorer outcome with male sex, older onset, motor or cerebellar onset, frequent early relapses and high MRI lesion load. Modern disease-modifying therapy has substantially reduced disability progression."]),
    ],
  }),

  a({
    slug: "peripheral-neuropathy",
    title: "Peripheral neuropathy",
    subject: "medicine",
    aliases: ["polyneuropathy", "glove and stocking", "diabetic neuropathy", "mononeuritis multiplex", "neuropathic pain"],
    summary: "Damage to peripheral nerves causing sensory loss, weakness and pain, most often a length-dependent 'glove and stocking' polyneuropathy. Diabetes is the leading cause; alcohol, B12 deficiency, CKD, leprosy, drugs and toxins follow. Find the cause, protect the feet and treat neuropathic pain.",
    nutshell: [
      "Pattern matters: symmetrical distal polyneuropathy, mononeuropathy (carpal tunnel), mononeuritis multiplex (vasculitis, diabetes, leprosy), or acute (GBS).",
      "Screen: glucose or HbA1c, B12, folate, TSH, kidney and liver function, FBC, protein electrophoresis, HIV and syphilis if risk.",
      "Nerve conduction studies separate axonal from demyelinating neuropathies.",
      "Neuropathic pain: amitriptyline, duloxetine, gabapentin or pregabalin.",
      "Foot care and fall prevention for sensory loss.",
    ],
    redFlags: ["Rapidly ascending weakness with areflexia: Guillain-Barré syndrome.", "Painful asymmetrical multiple nerve palsies: vasculitis.", "Weakness with breathing difficulty."],
    consultantAsks: ["What are the common causes?", "What is mononeuritis multiplex?", "Which drugs treat neuropathic pain?"],
    sourceIds: ["nice-cg173", "iwgdf-2023"],
    sections: [
      s("definition", "Definition", ["Peripheral neuropathy is dysfunction of peripheral nerves (motor, sensory and/or autonomic). It may affect axons (axonal; most common) or myelin (demyelinating), and be acute, subacute or chronic."]),
      s("aetiology", "Causes", ["- Metabolic: diabetes (the commonest), CKD, hypothyroidism, B12 deficiency (including metformin and vegetarian diets), thiamine deficiency (alcohol), folate deficiency.", "- Toxic: alcohol, drugs (isoniazid without pyridoxine, vincristine, platinum chemotherapy, metronidazole, nitrofurantoin, amiodarone, phenytoin, some antiretrovirals), heavy metals (arsenic, lead), organophosphate-induced delayed polyneuropathy.", "- Infective: leprosy (thickened nerves, a key cause in Sri Lanka), HIV, diphtheria, Lyme disease.", "- Inflammatory: Guillain-Barré syndrome, chronic inflammatory demyelinating polyneuropathy (CIDP), vasculitis, sarcoidosis.", "- Malignant and paraproteinaemic: myeloma, MGUS, amyloidosis, paraneoplastic.", "- Hereditary: Charcot-Marie-Tooth disease (pes cavus, family history).", "- Mononeuropathies: carpal tunnel (median), ulnar at the elbow, common peroneal at the fibular head (foot drop)."]),
      s("clinical-features", "Clinical features", ["- Sensory: numbness, tingling, burning pain in feet then hands (glove and stocking), loss of vibration and proprioception (sensory ataxia, positive Romberg).", "- Motor: distal weakness, wasting, foot drop, reduced or absent reflexes.", "- Autonomic: postural hypotension, gastroparesis, erectile dysfunction, bladder dysfunction, abnormal sweating.", "- Complications: painless foot ulcers, Charcot joints, falls, burns."]),
      s("investigations", "Investigations", ["- First line: glucose or HbA1c, FBC, B12 and folate, TSH, kidney and liver function, ESR or CRP, serum protein electrophoresis.", "- Second line: HIV, syphilis, ANA, ANCA, vitamin B1, heavy metals, anti-ganglioside antibodies, genetic testing.", "- Nerve conduction studies and EMG.", "- Skin slit smear or nerve biopsy if leprosy or vasculitis suspected.", "- Lumbar puncture (raised protein in GBS and CIDP)."]),
      s("management", "Management", ["- Treat the cause: glucose control, stop alcohol and offending drugs, B12 replacement, pyridoxine with isoniazid, leprosy MDT, immunotherapy (IVIG, steroids) for CIDP and vasculitis.", "- Neuropathic pain (NICE CG173): amitriptyline, duloxetine, gabapentin or pregabalin as first choice, switching if ineffective; tramadol only for short-term rescue; capsaicin cream for localised pain.", "- Foot care: daily inspection, footwear, podiatry.", "- Physiotherapy, ankle-foot orthosis for foot drop, fall prevention.", "- Autonomic symptoms: compression stockings, fludrocortisone or midodrine, prokinetics."]),
    ],
  }),

  a({
    slug: "dementia",
    title: "Dementia",
    subject: "medicine",
    aliases: ["Alzheimer's disease", "vascular dementia", "Lewy body dementia", "frontotemporal dementia", "cognitive impairment", "MMSE"],
    summary: "Progressive decline in memory and other cognitive functions enough to interfere with daily life. Alzheimer's disease is the commonest, then vascular dementia. Always screen for reversible causes and delirium. Sri Lanka's ageing population makes dementia care a growing priority.",
    nutshell: [
      "Rule out delirium (acute, fluctuating attention) and depression ('pseudodementia').",
      "Screen with a validated tool (MMSE, MoCA, Mini-Cog); collateral history is essential.",
      "Reversible screen: B12, folate, TSH, calcium, glucose, kidney and liver function, FBC; syphilis and HIV if indicated; brain imaging.",
      "Alzheimer's: acetylcholinesterase inhibitor (donepezil) for mild to moderate; memantine for moderate to severe.",
      "Avoid antipsychotics for behavioural symptoms unless risk of harm; they increase stroke and death risk.",
    ],
    redFlags: ["Rapidly progressive dementia (weeks to months).", "Young onset under 65.", "Sudden worsening: delirium from infection, drugs or subdural haematoma."],
    consultantAsks: ["How do you distinguish delirium from dementia?", "What reversible causes do you screen for?", "Why avoid antipsychotics?"],
    sourceIds: ["nice-ng97"],
    sections: [
      s("definition", "Definition", ["Dementia (major neurocognitive disorder) is an acquired, usually progressive, decline in cognition (memory, language, executive function, visuospatial skills, behaviour) severe enough to affect independence. Mild cognitive impairment describes decline without loss of independence."]),
      s("aetiology", "Types and causes", ["- Alzheimer's disease (about 60%): amyloid plaques and tau tangles; insidious memory loss first.", "- Vascular dementia: stepwise decline, focal signs, vascular risk factors; often mixed with Alzheimer's.", "- Dementia with Lewy bodies: fluctuating cognition, visual hallucinations, parkinsonism, REM sleep behaviour disorder, severe sensitivity to antipsychotics.", "- Frontotemporal dementia: younger onset, personality change, disinhibition, language problems.", "- Parkinson's disease dementia; alcohol-related brain damage.", "- Potentially reversible: hypothyroidism, B12 deficiency, normal pressure hydrocephalus (gait disturbance, urinary incontinence, dementia), chronic subdural haematoma, neurosyphilis, HIV, depression, medication effects (anticholinergics), brain tumour."]),
      s("clinical-features", "Clinical features", ["- Memory loss for recent events, repeating questions, getting lost, misplacing items.", "- Word-finding difficulty, impaired judgement and planning, difficulty with finances and medicines.", "- Behavioural and psychological symptoms: agitation, aggression, wandering, apathy, depression, psychosis, sleep disturbance.", "- Late: incontinence, immobility, swallowing problems, weight loss."]),
      s("investigations", "Investigations", ["- History from patient and carer; cognitive testing (MMSE, MoCA, Addenbrooke's).", "- Blood tests: FBC, kidney and liver function, calcium, glucose, TSH, B12, folate; HIV and syphilis if indicated.", "- CT or MRI brain (atrophy pattern, vascular change, structural lesions).", "- Specialist: FDG-PET, CSF amyloid and tau, DaTscan for Lewy body dementia."]),
      s("management", "Management (NICE NG97)", ["- Diagnosis disclosure, information, care planning including advance decisions, lasting power of attorney equivalent arrangements, driving and finances.", "- Non-drug: cognitive stimulation, exercise, routine, orientation aids, carer education and support (the family is the main carer in Sri Lanka).", "- Alzheimer's: donepezil, rivastigmine or galantamine for mild to moderate; memantine for moderate to severe or if intolerant; check heart rate (bradycardia).", "- Lewy body dementia: rivastigmine or donepezil; avoid typical antipsychotics.", "- Vascular: control risk factors (BP, diabetes, lipids, smoking, antiplatelets after stroke).", "- Behavioural symptoms: look for pain, infection, constipation, environment; antipsychotics (risperidone) only for severe distress or risk, at the lowest dose, briefly, with review.", "- Review medicines that worsen cognition (anticholinergics, sedatives)."]),
      s("prevention", "Risk reduction", ["Treat hypertension, diabetes and hearing loss; stop smoking; physical activity; limit alcohol; social engagement; education and cognitive activity; prevent head injury. These modifiable factors account for a large share of dementia risk (Lancet Commission)."]),
    ],
  }),

  a({
    slug: "motor-neurone-disease",
    title: "Motor neurone disease",
    subject: "medicine",
    aliases: ["MND", "ALS", "amyotrophic lateral sclerosis", "fasciculations", "riluzole", "bulbar palsy"],
    summary: "A progressive neurodegenerative disease of upper and lower motor neurones, causing weakness, wasting, fasciculations and brisk reflexes together, with no sensory loss. Median survival is 2 to 4 years. Care is multidisciplinary: riluzole, nutrition, non-invasive ventilation and palliative care.",
    nutshell: [
      "Mixed upper (spasticity, brisk reflexes, upgoing plantars) and lower (wasting, fasciculations) motor neurone signs.",
      "No sensory loss, eye movements and sphincters usually spared.",
      "Bulbar onset: slurred speech, swallowing difficulty, tongue fasciculations.",
      "EMG confirms widespread denervation; exclude cervical myelopathy and multifocal motor neuropathy.",
      "Riluzole modestly prolongs survival; NIV improves survival and quality of life; gastrostomy for nutrition.",
    ],
    redFlags: ["Breathlessness lying flat, morning headache, poor sleep: respiratory muscle weakness.", "Weight loss and choking: aspiration risk."],
    consultantAsks: ["What signs suggest MND?", "What does not occur in MND?", "How is respiratory failure managed?"],
    sourceIds: ["nice-ng42"],
    sections: [
      s("definition", "Definition", ["Motor neurone disease is a group of disorders with degeneration of motor neurones in the cortex, brainstem and spinal cord. Amyotrophic lateral sclerosis (mixed upper and lower) is most common; other forms are progressive bulbar palsy, progressive muscular atrophy (lower only) and primary lateral sclerosis (upper only). About 5 to 10% are familial (C9orf72, SOD1). About 15% develop frontotemporal dementia."]),
      s("clinical-features", "Clinical features", ["- Limb onset: asymmetric weakness (hand clumsiness, foot drop), wasting, fasciculations, cramps.", "- Bulbar onset: dysarthria, dysphagia, drooling, wasted fasciculating tongue; emotional lability (pseudobulbar affect).", "- Upper motor neurone signs: spasticity, hyperreflexia, upgoing plantars, brisk jaw jerk.", "- Respiratory weakness: breathlessness, orthopnoea, morning headaches, daytime sleepiness.", "- Cognitive and behavioural change.", "- Typically spared: sensation, eye movements, bladder and bowel."]),
      s("investigations", "Investigations", ["- Clinical diagnosis supported by EMG and nerve conduction studies (widespread denervation with normal sensory studies); revised El Escorial or Gold Coast criteria.", "- MRI brain and cervical spine to exclude compressive myelopathy.", "- Bloods: CK (mildly raised), B12, TSH, calcium, protein electrophoresis, anti-GM1 antibodies (multifocal motor neuropathy, treatable with IVIG).", "- Forced vital capacity and overnight oximetry for respiratory monitoring."]),
      s("management", "Management (NICE NG42)", ["- Coordinated multidisciplinary care with regular review; honest discussion of prognosis and early advance care planning.", "- Riluzole 50 mg twice daily (monitor liver function and FBC).", "- Respiratory: monitor FVC; non-invasive ventilation when respiratory insufficiency develops; cough assist.", "- Nutrition: dietitian, texture-modified diet, gastrostomy (PEG or RIG) before FVC falls too low.", "- Communication aids; saliva control (glycopyrronium, botulinum toxin); spasticity (baclofen); cramps (quinine in some settings).", "- Psychological support for patient and family; palliative care for breathlessness and end-of-life care."]),
      s("prognosis", "Prognosis", ["Median survival is 2 to 4 years from symptom onset, shorter with bulbar onset; about 10% live over 10 years. Death is usually from respiratory failure or aspiration pneumonia."]),
    ],
  }),

  a({
    slug: "coma-approach",
    title: "Coma: approach",
    subject: "medicine",
    aliases: ["unconscious patient", "reduced consciousness", "GCS", "Glasgow Coma Scale", "altered sensorium"],
    summary: "A structured approach to the unresponsive patient: stabilise ABCDE, check glucose, assess GCS and pupils, look for structural versus metabolic and toxic causes, and treat reversible causes fast. In Sri Lanka, poisoning, stroke, sepsis, hypoglycaemia, head injury, liver failure and CNS infections are common causes.",
    nutshell: [
      "ABCDE and glucose first; GCS 8 or less usually needs airway protection.",
      "GCS: eyes 4, verbal 5, motor 6. Report each part (for example E2V2M4).",
      "Pupils: pinpoint (opioids, organophosphates, pontine haemorrhage), unilateral fixed dilated (uncal herniation), bilateral fixed dilated (severe hypoxia, atropine, brainstem death).",
      "Focal signs suggest structural lesions (CT head); symmetrical signs suggest metabolic or toxic causes.",
      "Give IV thiamine before glucose in at-risk patients; naloxone if opioid toxidrome; treat meningitis empirically if suspected.",
    ],
    redFlags: ["Cushing's response (bradycardia, hypertension, irregular breathing): raised ICP.", "Fever with neck stiffness or rash.", "Unequal pupils with falling GCS."],
    consultantAsks: ["How do you calculate the GCS?", "What do the pupils tell you?", "What are the first steps in an unconscious patient?"],
    sourceIds: ["gcs-teasdale", "nice-ng232"],
    sections: [
      s("definition", "Definition", ["Coma is a state of unrousable unresponsiveness with eyes closed, usually GCS 8 or less. It results from damage to both cerebral hemispheres or the reticular activating system in the brainstem, from structural lesions or diffuse metabolic, toxic or infective insults."]),
      s("aetiology", "Causes", ["- Structural: stroke (haemorrhage, large infarct, brainstem), head injury, subdural or extradural haematoma, tumour, abscess, hydrocephalus.", "- Metabolic: hypoglycaemia, hyperglycaemia (DKA, HHS), hyponatraemia, hypercalcaemia, uraemia, hepatic encephalopathy, hypoxia, hypercapnia, hypothermia, hyperthermia, Wernicke's, hypothyroidism, Addisonian crisis.", "- Toxic: alcohol, opioids, sedatives, tricyclics, organophosphates, carbon monoxide, oleander and other poisons.", "- Infective: meningitis, encephalitis, cerebral malaria, sepsis.", "- Seizures: postictal state, non-convulsive status epilepticus.", "- Psychogenic unresponsiveness (diagnosis of exclusion)."]),
      s("assessment", "Assessment", ["- ABCDE, oxygen, IV access, capillary glucose immediately.", "- GCS: eyes (4 spontaneous, 3 to sound, 2 to pressure, 1 none), verbal (5 oriented, 4 confused, 3 words, 2 sounds, 1 none), motor (6 obeys, 5 localises, 4 normal flexion, 3 abnormal flexion, 2 extension, 1 none).", "- Collateral history: onset, drugs, alcohol, seizures, trauma, diabetes, travel, empty containers.", "- Examination: temperature, BP, breathing pattern, breath smell, skin (rash, needle marks, injuries), neck stiffness (unless trauma), fundi (papilloedema), pupils and eye movements (doll's eye reflex), limb tone, reflexes and plantars for asymmetry.", "- Look for raised ICP and herniation signs."]),
      s("investigations", "Investigations", ["- Glucose, blood gas with lactate, electrolytes, calcium, kidney and liver function, ammonia, FBC, coagulation, cultures, malaria tests, paracetamol and salicylate levels, toxicology, cholinesterase, TFTs and cortisol if suspected.", "- ECG.", "- CT head urgently if focal signs, trauma, or no clear metabolic cause; CT angiography if basilar thrombosis suspected.", "- Lumbar puncture after CT if infection suspected and no contraindication.", "- EEG for non-convulsive status."]),
      s("management", "Management", ["- Protect the airway (recovery position, airway adjuncts, intubation if GCS 8 or less or unprotected airway); maintain oxygenation and BP.", "- Treat reversible causes: IV dextrose for hypoglycaemia (with thiamine first if alcohol or malnutrition), naloxone for opioids, atropine for organophosphates, antibiotics (ceftriaxone) and aciclovir for suspected CNS infection, antimalarials, correct sodium slowly.", "- Raised ICP: head up 30°, avoid hypotonic fluids, mannitol or hypertonic saline, urgent neurosurgical referral.", "- Treat seizures; manage temperature.", "- Supportive care: pressure areas, eye care, bladder, VTE prophylaxis, nutrition."]),
      s("prognosis", "Prognosis and brainstem death", ["Prognosis depends on the cause: metabolic and toxic coma often recovers fully, while hypoxic-ischaemic coma after cardiac arrest has a poorer outlook. Brainstem death is diagnosed with strict preconditions and tests by two senior doctors per national guidelines; in Sri Lanka this enables deceased organ donation under the Transplantation of Human Tissues Act."]),
    ],
  }),

  a({
    slug: "vertigo",
    title: "Vertigo",
    subject: "medicine",
    aliases: ["dizziness", "BPPV", "vestibular neuritis", "Meniere's disease", "Dix-Hallpike", "Epley manoeuvre", "HINTS"],
    summary: "A false sensation of movement, usually spinning. Most cases are peripheral (BPPV, vestibular neuritis, Ménière's), but posterior circulation stroke must not be missed. Use timing and triggers, then Dix-Hallpike for BPPV and the HINTS exam for acute continuous vertigo.",
    nutshell: [
      "BPPV: brief (under 1 minute) vertigo triggered by head movement; positive Dix-Hallpike; cure with the Epley manoeuvre.",
      "Vestibular neuritis: acute continuous vertigo for days with nausea, no hearing loss.",
      "Ménière's: attacks of vertigo for hours with fluctuating hearing loss, tinnitus and aural fullness.",
      "Central (stroke) red flags: inability to walk, new headache, neck pain, diplopia, dysarthria, other neuro signs, normal head impulse test.",
      "Vestibular sedatives (prochlorperazine, cinnarizine) only for short-term relief; long-term use slows recovery.",
    ],
    redFlags: ["Acute vertigo with any other neurological sign or inability to stand: posterior circulation stroke.", "Sudden hearing loss with vertigo.", "Vertigo with severe headache."],
    consultantAsks: ["How do you diagnose BPPV?", "What is the HINTS exam?", "How do you treat vestibular neuritis?"],
    sourceIds: ["nice-cks-vertigo", "aao-bppv-2017"],
    sections: [
      s("definition", "Definition", ["Vertigo is an illusion of movement (spinning, tilting) of self or surroundings, arising from asymmetry in the vestibular system. It must be distinguished from presyncope (light-headedness), disequilibrium (unsteadiness) and non-specific dizziness."]),
      s("aetiology", "Causes", ["- Peripheral: benign paroxysmal positional vertigo (BPPV; otoliths in the semicircular canal, commonest), vestibular neuritis and labyrinthitis (often post-viral), Ménière's disease (endolymphatic hydrops), vestibular migraine, drug ototoxicity (aminoglycosides), acoustic neuroma (vestibular schwannoma; progressive unilateral hearing loss), middle ear disease (cholesteatoma).", "- Central: posterior circulation stroke or TIA, cerebellar haemorrhage, multiple sclerosis, tumours, vestibular migraine."]),
      s("clinical-features", "Clinical features by timing", ["- Seconds, triggered by turning in bed or looking up: BPPV.", "- Minutes to hours, recurrent with ear symptoms: Ménière's; with headache or photophobia: vestibular migraine.", "- Days, continuous, sudden onset: vestibular neuritis (no hearing loss), labyrinthitis (with hearing loss), or stroke.", "- Associated: nausea, vomiting, nystagmus, unsteadiness."]),
      s("examination", "Examination", ["- Full neurological exam including cerebellar signs and gait.", "- Dix-Hallpike test: torsional upbeating nystagmus with latency and fatigue confirms posterior canal BPPV.", "- HINTS (for acute continuous vertigo with nystagmus): Head Impulse (abnormal corrective saccade suggests peripheral; normal is worrying), Nystagmus (unidirectional horizontal suggests peripheral; direction-changing or vertical suggests central), Test of Skew (vertical skew suggests central). Any central feature needs urgent imaging.", "- Otoscopy and hearing assessment (Rinne, Weber; audiometry)."]),
      s("management", "Management", ["- BPPV: Epley (particle repositioning) manoeuvre; Brandt-Daroff exercises at home; recurrence is common.", "- Vestibular neuritis: short course of prochlorperazine or antihistamine (cinnarizine, betahistine is of uncertain benefit) for severe nausea only (up to 3 days); early vestibular rehabilitation exercises; steroids may help if started early.", "- Ménière's: salt restriction, betahistine, diuretics, vestibular rehabilitation; intratympanic steroids or gentamicin for refractory cases (ENT).", "- Vestibular migraine: migraine prophylaxis and trigger avoidance.", "- Suspected central cause: urgent MRI (CT misses posterior fossa infarcts) and stroke pathway.", "- Avoid long-term vestibular sedatives, which delay compensation and cause parkinsonism (cinnarizine, flunarizine) in older adults."]),
    ],
  }),
];

export const moreLNeuroDeep: Record<string, ArticleSection[]> = Object.fromEntries(moreLNeuroArticles.map((x) => [x.slug, x.sections]));
