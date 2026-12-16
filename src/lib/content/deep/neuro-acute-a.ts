import type { ArticleSection } from "../types";

/** Core neurology and acute medicine topics in full. */
export const neuroAcuteA: Record<string, ArticleSection[]> = {
  "acute-stroke": [
    {
      id: "definition",
      heading: "Definition",
      body: [
        "Stroke is a sudden focal neurological deficit of vascular origin lasting over 24 hours or with infarction on imaging. About 85% are ischaemic and 15% haemorrhagic (intracerebral or subarachnoid).",
        "Transient ischaemic attack (TIA): a transient deficit without infarction on imaging, usually resolving within an hour. It carries a high early stroke risk.",
      ],
    },
    {
      id: "aetiology",
      heading: "Causes and risk factors",
      body: [
        "- Ischaemic: large artery atherosclerosis (carotid), cardioembolism (AF, recent MI, valve disease, endocarditis), small vessel (lacunar) disease, dissection, vasculitis, hypercoagulable states.",
        "- Haemorrhagic: hypertension, amyloid angiopathy, anticoagulants, aneurysm or AVM, liver disease.",
        "- Risk factors: hypertension (the biggest), diabetes, smoking, AF, dyslipidaemia, alcohol, inactivity.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "FAST: Face drooping, Arm weakness, Speech difficulty, Time to call.",
        "- Total anterior circulation (TACS): all three of hemiparesis or hemisensory loss, homonymous hemianopia, higher cortical dysfunction (aphasia, neglect).",
        "- Partial anterior (PACS): two of the three, or higher dysfunction alone.",
        "- Lacunar (LACS): pure motor, pure sensory, sensorimotor, or ataxic hemiparesis, without cortical signs.",
        "- Posterior circulation (POCS): cerebellar signs, cranial nerve palsies with crossed limb signs, isolated hemianopia, vertigo with other signs.",
        "Mimics: hypoglycaemia, seizure with Todd's paresis, migraine with aura, sepsis, functional disorders, tumour, subdural haematoma.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Capillary glucose immediately.",
        "- Non-contrast CT head as soon as possible (within an hour) to exclude haemorrhage; CT angiography if thrombectomy is possible; CT perfusion or MRI for wake-up or late presentations.",
        "- ECG and monitoring for AF; full blood count, clotting, electrolytes, lipids, HbA1c.",
        "- Carotid Doppler for anterior circulation events in those fit for surgery; echocardiogram when cardioembolism is suspected.",
      ],
    },
    {
      id: "management",
      heading: "Management (NICE NG128, AHA/ASA)",
      body: [
        "Ischaemic stroke, hyperacute:",
        "- IV thrombolysis with alteplase (0.9 mg/kg) or tenecteplase within 4.5 hours of onset (last known well), once haemorrhage is excluded and there are no contraindications. Lower BP to 185/110 or less before treating.",
        "- Mechanical thrombectomy for large vessel occlusion in the anterior circulation up to 6 hours (up to 24 hours with favourable imaging), combined with thrombolysis if eligible.",
        "- Aspirin 300 mg within 24 hours once haemorrhage is excluded (24 hours after thrombolysis), for 2 weeks, then long-term antiplatelet (clopidogrel 75 mg).",
        "- Swallow screen before anything by mouth; keep glucose 4 to 11 mmol/L; oxygen only if hypoxic; intermittent pneumatic compression for VTE prevention.",
        "- Admit to a stroke unit (the intervention with the largest benefit in many settings).",
        "Intracerebral haemorrhage:",
        "- Reverse anticoagulation urgently. Lower systolic BP to around 140 mmHg (avoid drops over 70 mmHg). Neurosurgical referral for hydrocephalus or posterior fossa bleeds.",
        "TIA: aspirin 300 mg at once; specialist assessment within 24 hours; dual antiplatelet (aspirin plus clopidogrel for 21 days) for minor stroke or high-risk TIA.",
        "Secondary prevention: antiplatelet (or anticoagulation for AF, usually started within days depending on infarct size), high-intensity statin, BP control, carotid endarterectomy for symptomatic 50 to 99% stenosis within 2 weeks, lifestyle.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Aspiration pneumonia, VTE, haemorrhagic transformation, cerebral oedema, seizures, depression, spasticity, shoulder pain, pressure ulcers, incontinence. Early multidisciplinary rehabilitation improves outcome."],
    },
  ],

  "epilepsy-and-status-epilepticus": [
    {
      id: "definition",
      heading: "Definition",
      body: [
        "Epilepsy: a tendency to recurrent unprovoked seizures, diagnosed after two unprovoked seizures more than 24 hours apart, or one seizure with a high recurrence risk, or an epilepsy syndrome.",
        "Status epilepticus: a seizure lasting 5 minutes or more, or repeated seizures without recovery in between.",
      ],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: [
        "- Genetic (idiopathic generalised epilepsies such as juvenile myoclonic epilepsy), structural (stroke, tumour, trauma, hippocampal sclerosis, cortical malformation), infective (neurocysticercosis, encephalitis), metabolic, immune, unknown.",
        "- Provoked seizures: hypoglycaemia, hyponatraemia, hypocalcaemia, alcohol withdrawal, drugs, eclampsia, CNS infection.",
      ],
    },
    {
      id: "classification",
      heading: "Seizure types (ILAE 2017)",
      body: [
        "- Focal: aware or impaired awareness; motor or non-motor onset; can become bilateral tonic-clonic.",
        "- Generalised: tonic-clonic, absence, myoclonic, atonic, tonic.",
        "- Unknown onset.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features and history",
      body: [
        "- A witness account is key: onset, movements, duration, colour, tongue biting (side of the tongue), incontinence, post-ictal confusion.",
        "- Distinguish from syncope (brief, quick recovery, triggered by posture) and from non-epileptic attacks (eyes closed, side-to-side movements, long duration).",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Glucose, electrolytes, calcium, magnesium, ECG (QT, arrhythmias).", "- EEG to classify (a normal EEG does not exclude epilepsy).", "- MRI brain for most adults and focal seizures; CT in acute settings."],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "Status epilepticus (adult):",
        "- 0 to 5 minutes: ABC, oxygen, glucose (thiamine first if alcohol excess), time the seizure.",
        "- 5 minutes: benzodiazepine. IV lorazepam 4 mg (repeat once after 5 to 10 minutes), or buccal midazolam 10 mg or rectal diazepam 10 to 20 mg if no IV access.",
        "- 20 minutes, if still fitting: second-line IV levetiracetam 60 mg/kg (max 4.5 g), sodium valproate 40 mg/kg (max 3 g), or phenytoin 20 mg/kg with ECG monitoring.",
        "- 40 minutes: refractory status; ICU for general anaesthesia (propofol or thiopental) with intubation.",
        "- Look for and treat the cause (eclampsia: magnesium sulfate).",
        "Long-term epilepsy:",
        "- Usually start an antiseizure medicine after the second seizure.",
        "- Generalised: sodium valproate (avoid in women who could become pregnant, because of teratogenicity; use levetiracetam or lamotrigine).",
        "- Focal: lamotrigine or levetiracetam (carbamazepine also used).",
        "- Counsel on driving (inform the licensing authority), safety (no bathing alone, heights, swimming), contraception and pregnancy (folic acid 5 mg), and SUDEP.",
      ],
    },
  ],

  headache: [
    {
      id: "overview",
      heading: "Overview",
      body: ["Most headaches are primary (tension-type, migraine, cluster). The task in practice is to spot the small number of dangerous secondary headaches using red flags."],
    },
    {
      id: "red-flags",
      heading: "Red flags (SNOOP4)",
      body: [
        "- Systemic: fever, weight loss, cancer, HIV, immunosuppression.",
        "- Neurological signs or reduced consciousness, papilloedema.",
        "- Onset: thunderclap (peak within a minute), suggesting subarachnoid haemorrhage.",
        "- Older: new headache over 50 (giant cell arteritis, tumour).",
        "- Positional, precipitated by cough or Valsalva, progressive, pregnancy or postpartum (venous sinus thrombosis, pre-eclampsia).",
      ],
    },
    {
      id: "differentials",
      heading: "Important causes",
      body: [
        "- Subarachnoid haemorrhage: sudden worst headache, vomiting, neck stiffness. CT within 6 hours is highly sensitive; after that, lumbar puncture at 12 hours for xanthochromia.",
        "- Meningitis or encephalitis: fever, neck stiffness, rash, confusion.",
        "- Raised intracranial pressure: worse lying down and in the morning, vomiting, papilloedema.",
        "- Giant cell arteritis: over 50, scalp tenderness, jaw claudication, visual symptoms; check ESR and CRP, start prednisolone the same day.",
        "- Venous sinus thrombosis, carbon monoxide poisoning, acute angle-closure glaucoma, hypertensive emergency, pituitary apoplexy.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Primary headaches",
      body: [
        "- Migraine: unilateral, throbbing, 4 to 72 hours, with nausea, light and sound sensitivity, worse with activity; aura in a third.",
        "- Tension-type: bilateral, pressing, mild to moderate, no nausea.",
        "- Cluster: severe unilateral orbital pain lasting 15 to 180 minutes, with tearing, nasal blockage, ptosis; restless; in bouts.",
        "- Medication overuse headache: on simple analgesics 15 or more days a month or triptans or opioids 10 or more days a month.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Migraine attack: aspirin 900 mg or ibuprofen 400 mg, with or without a triptan, plus an antiemetic. Prevention when frequent: propranolol, amitriptyline or topiramate (avoid topiramate in pregnancy).",
        "- Tension-type: simple analgesia, address stress; amitriptyline for chronic cases.",
        "- Cluster: 100% oxygen 12 to 15 L/min and subcutaneous or nasal sumatriptan; verapamil for prevention.",
        "- Medication overuse: stop the overused drug.",
        "- Secondary headache: treat the cause urgently.",
      ],
    },
  ],

  "guillain-barre-syndrome": [
    {
      id: "definition",
      heading: "Definition",
      body: ["An acute immune-mediated polyradiculoneuropathy causing rapidly progressive, symmetrical, ascending flaccid weakness with reduced or absent reflexes, reaching its worst within 4 weeks."],
    },
    {
      id: "aetiology",
      heading: "Triggers",
      body: ["About two-thirds follow an infection 1 to 6 weeks earlier: Campylobacter jejuni (axonal forms), CMV, EBV, Zika, influenza, COVID-19, Mycoplasma. Molecular mimicry generates antibodies against nerve gangliosides."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Weakness starting in the legs and ascending; distal paraesthesia; back or limb pain.",
        "- Areflexia, facial and bulbar weakness, respiratory muscle weakness.",
        "- Autonomic instability: arrhythmias, labile BP, ileus, urinary retention.",
        "- Variants: Miller Fisher syndrome (ophthalmoplegia, ataxia, areflexia; anti-GQ1b), acute motor axonal neuropathy (AMAN).",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Nerve conduction studies: demyelinating or axonal pattern.",
        "- Lumbar puncture: raised protein with normal cell count (albuminocytological dissociation), often normal in the first week.",
        "- Forced vital capacity (FVC) serially; single breath count at the bedside. Peak flow and saturations are not reliable.",
        "- ECG, electrolytes; ganglioside antibodies; exclude hypokalaemia, myasthenia, spinal cord compression (MRI if a sensory level or sphincter disturbance).",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- IV immunoglobulin 0.4 g/kg/day for 5 days, or plasma exchange, within 2 weeks of onset for those who cannot walk unaided. Steroids do not help.",
        "- Monitor FVC at least every 6 hours; refer to ICU if FVC is under 20 mL/kg, falling quickly, or with bulbar weakness (the 20-30-40 rule: FVC under 20 mL/kg, max inspiratory pressure under 30 cmH₂O, max expiratory pressure under 40 cmH₂O).",
        "- VTE prophylaxis, pain control (gabapentin), bowel and bladder care, physiotherapy and rehabilitation.",
      ],
    },
    {
      id: "prognosis",
      heading: "Prognosis",
      body: ["Most recover over weeks to months, but about 20% cannot walk unaided at 6 months, and mortality is 3 to 7%. Older age, preceding diarrhoea and rapid severe onset predict a poor outcome (Erasmus GBS outcome score)."],
    },
  ],

  "meningitis-and-encephalitis": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Meningitis is inflammation of the meninges; encephalitis is inflammation of the brain parenchyma, causing altered behaviour, seizures or focal signs. They often overlap (meningoencephalitis)."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: [
        "- Bacterial: Streptococcus pneumoniae and Neisseria meningitidis (adults), group B strep, E. coli and Listeria (neonates), Listeria (over 50s, pregnancy, immunosuppressed), Haemophilus influenzae.",
        "- Viral: enteroviruses (meningitis), herpes simplex (encephalitis), Japanese encephalitis (Sri Lanka, though reduced by vaccination), dengue, varicella.",
        "- TB meningitis (subacute), cryptococcal (HIV), autoimmune encephalitis (anti-NMDA receptor).",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Meningitis: fever, headache, neck stiffness, photophobia, vomiting, reduced consciousness; Kernig's and Brudzinski's signs (insensitive).",
        "- Meningococcal septicaemia: non-blanching petechial or purpuric rash, shock.",
        "- Encephalitis: confusion, behavioural change, seizures, focal signs.",
        "- Infants: irritability, poor feeding, bulging fontanelle.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Blood cultures, glucose, lactate, full blood count, CRP, meningococcal and pneumococcal PCR.",
        "- Lumbar puncture unless contraindicated: opening pressure, cells, protein, glucose (with paired blood glucose), Gram stain, culture, viral PCR (HSV, VZV, enterovirus).",
        "- CT before LP only if: focal signs, papilloedema, GCS under 13 or falling, new seizures, immunosuppression; do not delay antibiotics for CT.",
        "- CSF patterns: bacterial (neutrophils, high protein, low glucose), viral (lymphocytes, normal glucose), TB (lymphocytes, very high protein, low glucose).",
        "- MRI and EEG for encephalitis.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Antibiotics within 1 hour: IV ceftriaxone 2 g twice daily (or cefotaxime). Add amoxicillin or ampicillin for Listeria cover in those over 50, pregnant or immunosuppressed. Add vancomycin where pneumococcal penicillin resistance is common.",
        "- In primary care, give IM or IV benzylpenicillin for a suspected meningococcal rash before transfer.",
        "- Dexamethasone 10 mg IV four times daily for 4 days, with or just before the first antibiotic dose, in suspected pneumococcal meningitis (reduces hearing loss and death).",
        "- Suspected encephalitis: IV aciclovir 10 mg/kg every 8 hours without delay, continued for 14 to 21 days if HSV is confirmed.",
        "- Fluids, seizure control, ICU for shock or low GCS.",
        "- Notify the case; ciprofloxacin or rifampicin prophylaxis for close contacts of meningococcal disease.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Hearing loss (test all survivors), seizures, hydrocephalus, cerebral abscess, cognitive deficits, limb loss from meningococcal septicaemia, death."],
    },
  ],

  anaphylaxis: [
    {
      id: "definition",
      heading: "Definition",
      body: ["A severe, life-threatening, generalised hypersensitivity reaction, with rapidly developing airway and/or breathing and/or circulation problems, usually with skin and mucosal changes (which may be absent in up to 20%)."],
    },
    {
      id: "aetiology",
      heading: "Common triggers",
      body: ["- Drugs (antibiotics, NSAIDs, neuromuscular blockers, contrast, antivenom), foods (peanuts, tree nuts, shellfish, milk, egg), stings (wasps, bees, hornets), latex.", "- In Sri Lanka, reactions to snake antivenom are frequent and must be anticipated."],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: ["IgE-mediated (or direct) mast cell and basophil degranulation releases histamine, tryptase and leukotrienes, causing vasodilatation, capillary leak, bronchospasm and angioedema."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Airway: throat or tongue swelling, hoarseness, stridor.",
        "- Breathing: wheeze, breathlessness, cyanosis, falling saturation.",
        "- Circulation: hypotension, tachycardia, collapse, cardiac arrest.",
        "- Skin and mucosa: urticaria, flushing, angioedema.",
        "- Gut: abdominal pain, vomiting.",
      ],
    },
    {
      id: "management",
      heading: "Management (Resuscitation Council UK 2021)",
      body: [
        "- Call for help, remove the trigger, lie the patient flat (raise legs; sit up if breathing is difficult; left lateral if pregnant).",
        "- IM adrenaline 1:1000 into the anterolateral thigh: adults and children over 12, 500 micrograms (0.5 mL); 6 to 12 years, 300 micrograms; 6 months to 6 years, 150 micrograms; under 6 months, 100 to 150 micrograms.",
        "- Repeat IM adrenaline after 5 minutes if there is no improvement.",
        "- High-flow oxygen, IV access, a fluid bolus (500 to 1,000 mL crystalloid in adults, 10 mL/kg in children).",
        "- Refractory anaphylaxis (no improvement after two IM doses): get expert help for a low-dose IV adrenaline infusion.",
        "- Antihistamines are second line, for skin symptoms only; steroids are no longer routine.",
        "- Take mast cell tryptase as soon as possible after the start, then at 1 to 2 hours and at 24 hours.",
        "- Observe (usually 6 to 12 hours), prescribe two adrenaline auto-injectors with training, and refer to an allergy clinic.",
      ],
    },
  ],

  shock: [
    {
      id: "definition",
      heading: "Definition",
      body: ["Shock is acute circulatory failure with inadequate oxygen delivery to tissues. It is a clinical diagnosis: hypotension (or MAP under 65 mmHg) with signs of hypoperfusion and usually lactate over 2 mmol/L. Blood pressure may be normal early because of compensation."],
    },
    {
      id: "classification",
      heading: "Types",
      body: [
        "- Hypovolaemic: haemorrhage (trauma, GI bleed, ruptured ectopic, postpartum haemorrhage) or fluid loss (diarrhoea, burns, DKA, dengue plasma leak).",
        "- Distributive: sepsis, anaphylaxis, neurogenic (spinal cord injury), adrenal crisis.",
        "- Cardiogenic: MI, arrhythmia, myocarditis, valve failure.",
        "- Obstructive: tension pneumothorax, cardiac tamponade, massive PE.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Tachycardia, hypotension, narrow pulse pressure (early hypovolaemia), tachypnoea.",
        "- Cold clammy peripheries and prolonged capillary refill (warm and flushed in early distributive shock).",
        "- Oliguria, confusion, raised lactate.",
        "- Clues: raised JVP (cardiogenic or obstructive), flat neck veins (hypovolaemic), tracheal deviation, muffled heart sounds, urticaria, fever.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Blood gas with lactate, full blood count, cross-match, electrolytes, troponin, cultures, ECG, chest X-ray.", "- Bedside point-of-care ultrasound (RUSH): heart function, pericardial fluid, IVC filling, free fluid, pneumothorax, aorta."],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- ABCDE approach, high-flow oxygen, two large-bore cannulae, senior help.",
        "- Hypovolaemic: stop bleeding; give blood early in haemorrhage (activate the major haemorrhage protocol, tranexamic acid in trauma within 3 hours); crystalloid boluses for fluid loss.",
        "- Septic: antibiotics within the hour, fluids, noradrenaline.",
        "- Anaphylactic: IM adrenaline.",
        "- Cardiogenic: avoid excess fluid; revascularise MI; inotropes (dobutamine) and specialist support.",
        "- Obstructive: needle decompression and chest drain, pericardiocentesis, thrombolysis for massive PE.",
        "- Targets: MAP 65 mmHg or more, urine output 0.5 mL/kg/h or more, falling lactate, improving mental state.",
      ],
    },
  ],
};
