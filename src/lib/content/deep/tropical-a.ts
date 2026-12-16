import type { ArticleSection } from "../types";

/** Dengue, leptospirosis, snakebite and organophosphate poisoning in full. */
export const tropicalA: Record<string, ArticleSection[]> = {
  dengue: [
    {
      id: "definition",
      heading: "Definition",
      body: [
        "Dengue is an acute febrile illness caused by the dengue virus, a flavivirus with four serotypes (DENV-1 to DENV-4), spread by Aedes mosquitoes.",
        "The WHO 2009 and Sri Lankan classifications separate dengue fever (DF) from dengue haemorrhagic fever (DHF). DHF is defined by plasma leakage, shown as a rise in haematocrit or fluid in the pleural or peritoneal cavity. When leakage causes circulatory failure it is dengue shock syndrome (DSS).",
      ],
    },
    {
      id: "epidemiology",
      heading: "Epidemiology",
      body: [
        "Dengue is endemic across South and South-East Asia, Latin America and Africa, and is the most common mosquito-borne viral infection worldwide.",
        "In Sri Lanka it is a notifiable disease with tens of thousands of cases a year and large outbreaks after the monsoon rains, especially in the Western Province and other urban areas.",
        "Infection with one serotype gives lifelong immunity to that serotype only. A second infection with a different serotype carries a higher risk of severe disease.",
      ],
    },
    {
      id: "aetiology",
      heading: "Aetiology and transmission",
      body: [
        "- Vector: Aedes aegypti (urban, bites by day, breeds in clean stored water) and Aedes albopictus.",
        "- Breeding sites: discarded containers, tyres, roof gutters, water tanks, plant pots.",
        "- Incubation period: 4 to 10 days after the infective bite.",
        "- Rarely: vertical transmission near term, blood transfusion and organ transplant.",
      ],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: [
        "The virus infects monocytes, macrophages and dendritic cells. The immune response, rather than direct viral damage, drives severe disease.",
        "In a secondary infection, non-neutralising antibodies from the first infection bind the new serotype and help it enter cells (antibody-dependent enhancement). This gives higher viral loads and a stronger cytokine release.",
        "Cytokines and the viral NS1 protein make the endothelium of the pleura and peritoneum leaky for about 24 to 48 hours. Plasma, not red cells, escapes, so the haematocrit rises while the circulating volume falls.",
        "Thrombocytopenia comes from marrow suppression and peripheral destruction. Bleeding comes from low platelets, platelet dysfunction, coagulopathy and, in prolonged shock, disseminated intravascular coagulation.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features: the three phases",
      body: [
        "Febrile phase (days 1 to 3, up to 7): abrupt high fever, headache, retro-orbital pain, myalgia and arthralgia ('breakbone fever'), facial flushing, a blanching erythematous rash, nausea and vomiting. The tourniquet test may be positive. Leucopenia is common.",
        "Critical phase (usually around defervescence, about day 3 to 7): selective plasma leakage for 24 to 48 hours. Not every patient leaks. Watch for the warning signs below. A falling platelet count is an early clue that leakage may begin.",
        "Recovery phase: leaked fluid returns to the circulation over 48 to 72 hours. The patient feels better, appetite returns, bradycardia and diuresis are typical, and a convalescent rash ('white islands in a sea of red') may appear. Continuing IV fluid now causes pulmonary oedema.",
        "Warning signs (WHO 2009):",
        "- Abdominal pain or tenderness",
        "- Persistent vomiting",
        "- Clinical fluid accumulation (effusion, ascites)",
        "- Mucosal bleeding",
        "- Lethargy or restlessness",
        "- Liver enlargement over 2 cm",
        "- Rising haematocrit with a rapid fall in platelet count",
        "Shock in dengue is first compensated: tachycardia, cold peripheries, capillary refill over 2 seconds and a narrowing pulse pressure (20 mmHg or less), with the systolic pressure still normal. Hypotension is a late sign.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "Confirming dengue:",
        "- NS1 antigen: positive from day 1, best in the first 3 to 5 days.",
        "- Dengue IgM: positive from about day 5. IgG rises early and high in secondary infection.",
        "- RT-PCR where available.",
        "Monitoring:",
        "- Full blood count daily in the febrile phase; platelet count and haematocrit more often once below 100,000/mm³ or leaking.",
        "- Haematocrit every 4 to 6 hours in the critical phase (more often when unstable), compared with the patient's own baseline from the early febrile phase.",
        "- Ultrasound of chest and abdomen to detect pleural effusion, ascites and gall bladder wall oedema: the most sensitive bedside proof of leakage.",
        "- Liver enzymes, creatinine, electrolytes, calcium, blood glucose and blood gas in severe cases; group and cross-match when bleeding is possible.",
      ],
    },
    {
      id: "differentials",
      heading: "Differential diagnosis",
      body: [
        "- Leptospirosis (myalgia, conjunctival suffusion, jaundice and renal failure; neutrophilia rather than leucopenia).",
        "- Chikungunya (prominent, persistent joint pain).",
        "- Rickettsial infection (look for an eschar).",
        "- Typhoid, malaria (in travellers), influenza and COVID-19.",
        "- Acute abdomen: abdominal pain in dengue is common and can mimic it; ultrasound helps.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "Febrile phase at home: paracetamol within safe limits, tepid sponging, plenty of oral fluids (fruit juice, king coconut water, oral rehydration solution), rest. Daily full blood count. Return immediately with any warning sign or when the fever settles.",
        "Admit when there are warning signs, the platelet count is at or below the national admission threshold, the patient cannot drink, or there are high-risk factors (pregnancy, infancy, old age, obesity, diabetes, heart or kidney disease, living alone).",
        "Critical phase fluids follow the Sri Lankan national guideline:",
        "- Total quota for the whole 48-hour critical phase: M + 5%, where M is the 24-hour maintenance from ideal body weight (maximum 50 kg). For 50 kg that is about 4,600 mL, oral and IV together.",
        "- Give the least fluid that keeps the patient perfused (urine output about 0.5 mL/kg/h), titrated to pulse, pulse pressure, capillary refill and haematocrit.",
        "- Shock: follow the national bolus algorithm with crystalloid, moving to colloid when it does not respond. Boluses come out of the same quota.",
        "- A falling haematocrit without clinical improvement means bleeding until proven otherwise: transfuse whole blood or packed cells.",
        "Avoid: NSAIDs and aspirin, intramuscular injections, steroids and prophylactic platelet transfusion.",
        "Stop IV fluid as the patient enters recovery, and watch for overload: breathlessness, crepitations and a falling haematocrit with stable vital signs.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: [
        "- Prolonged shock with multi-organ failure, metabolic acidosis and DIC.",
        "- Major bleeding (gastrointestinal, menorrhagia, intracranial).",
        "- Fluid overload in the recovery phase: pulmonary oedema, large effusions.",
        "- Expanded dengue syndrome: hepatitis and acute liver failure, myocarditis, encephalitis, acute kidney injury.",
        "- In pregnancy: haemorrhage near delivery and vertical infection of the newborn.",
      ],
    },
    {
      id: "prognosis",
      heading: "Prognosis and prevention",
      body: [
        "With careful monitoring and correct fluid use, case fatality is well under 1%. Deaths come from late recognition of shock, fluid overload and unrecognised bleeding.",
        "Prevention rests on vector control: removing breeding sites, community clean-ups, larvicides, protective clothing and repellents. Dengue vaccines exist, but their use depends on prior infection status and national policy.",
      ],
    },
  ],

  leptospirosis: [
    {
      id: "definition",
      heading: "Definition",
      body: [
        "Leptospirosis is a zoonotic infection caused by pathogenic spirochaetes of the genus Leptospira. It ranges from a self-limiting flu-like illness to Weil's disease: jaundice, acute kidney injury and bleeding.",
      ],
    },
    {
      id: "epidemiology",
      heading: "Epidemiology",
      body: [
        "It is common in the tropics, with peaks after floods and in the rice-farming seasons. In Sri Lanka it is a notifiable disease and a leading cause of fever with renal failure; locally it is called 'rat fever'.",
        "People at risk: paddy farmers, labourers, sewer and drain workers, people exposed to floodwater, and those who bathe in streams and ponds.",
      ],
    },
    {
      id: "aetiology",
      heading: "Aetiology and transmission",
      body: [
        "- Reservoirs: rodents above all, plus cattle, pigs and dogs, which shed leptospires in urine for months.",
        "- Entry: through cuts and abrasions, soaked skin and mucous membranes, from contaminated water or soil.",
        "- Incubation: usually 7 to 12 days (range 2 to 30).",
      ],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: [
        "Leptospires spread through the bloodstream to every organ, causing a systemic vasculitis with capillary damage. This explains the haemorrhage, jaundice without much hepatocellular necrosis, and the kidney injury.",
        "The kidney shows tubulointerstitial nephritis with tubular dysfunction, often causing a non-oliguric acute kidney injury with hypokalaemia. The lungs may develop pulmonary haemorrhage, the most lethal complication.",
        "The illness is biphasic: a leptospiraemic phase of about a week, then an immune phase as antibodies appear.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Abrupt fever, rigors, severe headache.",
        "- Intense myalgia, especially of the calves and lower back, with muscle tenderness.",
        "- Conjunctival suffusion: redness without discharge, a useful clue.",
        "- Nausea, vomiting, abdominal pain, diarrhoea.",
        "Severe disease (Weil's disease) adds jaundice, oliguria or polyuria, bleeding (haemoptysis, haematemesis, petechiae), myocarditis with arrhythmia, hypotension, and breathlessness from pulmonary haemorrhage.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Full blood count: neutrophil leucocytosis and thrombocytopenia (contrast with the leucopenia of dengue).",
        "- Creatinine and electrolytes (hypokalaemia, hyponatraemia), urine for protein and red cells.",
        "- Liver tests: raised bilirubin with only modestly raised transaminases; raised CK from myositis.",
        "- Chest X-ray if breathless; ECG for myocarditis.",
        "- Confirmation: PCR on blood in the first week; IgM ELISA after about day 5; the microscopic agglutination test (MAT) is the reference test. Do not wait for results to treat.",
      ],
    },
    {
      id: "differentials",
      heading: "Differential diagnosis",
      body: ["- Dengue, rickettsial infection, typhoid, viral hepatitis, malaria, hantavirus, sepsis from another source."],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "Start antibiotics as soon as leptospirosis is suspected, ideally in the first 5 days:",
        "- Mild disease: oral doxycycline 100 mg twice daily for 7 days (or amoxicillin, or azithromycin in pregnancy).",
        "- Severe disease: IV benzylpenicillin or a third-generation cephalosporin (ceftriaxone).",
        "Supportive care:",
        "- Careful fluids, with close watch of urine output and creatinine; potassium replacement as needed.",
        "- Early dialysis for oliguric kidney injury, hyperkalaemia or fluid overload.",
        "- ICU care for pulmonary haemorrhage (ventilation), shock and myocarditis.",
        "Prophylaxis: weekly doxycycline 200 mg for people with high-risk exposure, such as during flood relief or rice farming, as advised by local guidance.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Acute kidney injury, pulmonary haemorrhage with ARDS, myocarditis and arrhythmias, uveitis (weeks later), aseptic meningitis, bleeding and DIC."],
    },
    {
      id: "prognosis",
      heading: "Prognosis and prevention",
      body: [
        "Most patients recover fully, and the kidneys usually recover. Mortality rises with jaundice, oliguria, pulmonary haemorrhage and old age.",
        "Prevention: protective boots and gloves for farm work, covering cuts, rodent control, avoiding swimming in floodwater, and chemoprophylaxis for high-risk exposure.",
      ],
    },
  ],

  snakebite: [
    {
      id: "definition",
      heading: "Definition",
      body: [
        "Snakebite envenoming is poisoning by venom injected by a snake. Many bites are dry (no venom) or from non-venomous snakes, so the job is to spot and treat envenoming quickly while avoiding unnecessary antivenom.",
      ],
    },
    {
      id: "epidemiology",
      heading: "Epidemiology",
      body: [
        "South Asia carries the largest burden of snakebite deaths in the world. Sri Lanka has tens of thousands of bites each year, mostly among farmers in rural areas, at dusk and night, and during harvest.",
        "Medically important snakes in Sri Lanka: Russell's viper (the most common cause of serious envenoming), common krait and Ceylon krait, Indian cobra, saw-scaled viper, and the hump-nosed viper (the most common biter).",
      ],
    },
    {
      id: "pathophysiology",
      heading: "Venom effects",
      body: [
        "- Haemotoxic (vipers): procoagulant enzymes consume fibrinogen and clotting factors (venom-induced consumption coagulopathy), so blood does not clot.",
        "- Neurotoxic (kraits, cobras, Russell's viper in Sri Lanka): block the neuromuscular junction, causing ptosis, ophthalmoplegia, bulbar and respiratory paralysis. Krait toxins act presynaptically and respond poorly to antivenom once established.",
        "- Cytotoxic (cobra, vipers): local swelling, blistering and necrosis.",
        "- Nephrotoxic (Russell's viper, hump-nosed viper): acute kidney injury from direct toxicity, haemolysis, rhabdomyolysis and hypotension.",
        "- Myotoxic: rhabdomyolysis with dark urine and a raised CK.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "Local: pain, swelling spreading up the limb, bruising, blistering, tender regional lymph nodes, necrosis.",
        "Systemic:",
        "- Bleeding from the bite site, gums, venepuncture sites, haematuria; non-clotting blood.",
        "- Ptosis (often the first neurological sign), diplopia, difficulty swallowing and speaking, neck flexor weakness, breathlessness.",
        "- Dark or reduced urine, loin pain.",
        "- Hypotension, shock, vomiting, abdominal pain (krait bites cause severe abdominal pain).",
        "Kraits bite at night, often in sleeping people, with a painless bite and few local signs: consider krait envenoming in anyone who wakes with abdominal pain and progressive weakness.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- 20-minute whole blood clotting test (20WBCT): 2 mL of venous blood in a new, clean, dry glass tube, left undisturbed for 20 minutes then tipped. If it has not clotted, there is coagulopathy and antivenom is indicated for a viper bite. Repeat every 6 hours.",
        "- Full blood count, PT/INR and APTT, fibrinogen where available.",
        "- Creatinine, potassium, urine output and urine for blood; CK for myotoxicity.",
        "- ECG (hyperkalaemia, myocardial effects); peak flow or vital capacity for neurotoxicity.",
        "- Identify the snake if it was killed and brought (handle with care; even dead snakes can envenomate).",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "First aid: reassure, keep still, immobilise the limb with a splint, remove rings and tight items, and transport to hospital. Do not cut, suck, apply tourniquets or use herbal remedies.",
        "In hospital: airway, breathing and circulation first. Observe every bite for at least 24 hours, as signs may be delayed.",
        "Antivenom (polyvalent Indian antivenom in Sri Lanka) is given for systemic envenoming:",
        "- Non-clotting blood (abnormal 20WBCT) or spontaneous bleeding",
        "- Neurotoxic signs",
        "- Shock, acute kidney injury or rhabdomyolysis",
        "- Rapidly spreading local swelling (more than half the bitten limb) in a known venomous bite",
        "Antivenom reactions are common. Have adrenaline drawn up; some protocols give subcutaneous adrenaline beforehand. Treat anaphylaxis with IM adrenaline 0.5 mg and pause the infusion.",
        "Repeat antivenom if blood is still non-clotting 6 hours after the first dose, or if neurological signs worsen.",
        "Neurotoxicity: watch for respiratory failure and ventilate early. Neostigmine with atropine may help in cobra bites.",
        "Hump-nosed viper: no specific antivenom; supportive care, and watch for acute kidney injury.",
        "Other care: tetanus prophylaxis, analgesia, wound care, dialysis for kidney injury, surgical review only for confirmed compartment syndrome.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Respiratory paralysis, major haemorrhage (including intracranial), acute kidney injury, local necrosis needing surgery, antivenom anaphylaxis and late serum sickness, chronic kidney disease, and hypopituitarism after Russell's viper bites."],
    },
    {
      id: "prevention",
      heading: "Prevention",
      body: ["Wear boots and use a torch at night, sleep on a raised bed under a net, keep the house surroundings clear, and avoid handling snakes."],
    },
  ],

  "organophosphate-poisoning": [
    {
      id: "definition",
      heading: "Definition",
      body: [
        "Poisoning by organophosphorus (OP) or carbamate insecticides, which inhibit acetylcholinesterase and cause a cholinergic crisis. In Sri Lanka it is usually intentional self-poisoning.",
      ],
    },
    {
      id: "epidemiology",
      heading: "Epidemiology",
      body: [
        "Pesticide self-poisoning is one of the leading methods of suicide worldwide, concentrated in rural Asia. Sri Lanka's bans on the most toxic pesticides since the 1990s sharply reduced suicide deaths, a public health success.",
      ],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: [
        "OPs phosphorylate acetylcholinesterase, so acetylcholine builds up at muscarinic, nicotinic and central synapses.",
        "Over hours to days the bond can become permanent ('ageing'), after which oximes cannot reactivate the enzyme. Carbamates bind reversibly.",
        "Some OPs are fat-soluble and redistribute from fat, giving prolonged or recurrent toxicity.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "Muscarinic (the 'killer Bs'): bronchorrhoea, bronchospasm and bradycardia, plus miosis, salivation, lacrimation, urination, diarrhoea, vomiting and sweating.",
        "Nicotinic: muscle fasciculation, weakness and paralysis, tachycardia and hypertension.",
        "Central: agitation, confusion, seizures, coma, respiratory depression.",
        "Intermediate syndrome: 24 to 96 hours after poisoning, weakness of neck flexors, proximal limbs, cranial nerves and respiratory muscles. It can cause sudden respiratory arrest in a patient who looked well.",
        "Delayed polyneuropathy: weeks later, distal motor weakness.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "Diagnosis is clinical: the history, a kerosene or garlic smell, and cholinergic signs.",
        "- Plasma or red cell cholinesterase supports the diagnosis where available.",
        "- Blood gas, electrolytes, glucose, ECG (QT prolongation, arrhythmias), chest X-ray for aspiration.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "Resuscitation: airway, breathing, circulation. Lay the patient left side down with the head slightly lowered to reduce aspiration. Give oxygen. Intubate if breathing or consciousness fails.",
        "Atropine is the life-saving drug:",
        "- Give 1.8 to 3 mg IV rapidly, then double the dose every 5 minutes until atropinised.",
        "- Targets: clear chest on auscultation, heart rate over 80, systolic blood pressure over 80 mmHg, dry axillae, pupils no longer pinpoint.",
        "- Then an infusion of 10 to 20% of the total loading dose each hour, adjusted to the targets.",
        "- Watch for atropine toxicity: confusion, hyperthermia, absent bowel sounds, urinary retention. Pause and restart at a lower rate.",
        "Oximes (pralidoxime) are used in some settings, but trial evidence of benefit is weak.",
        "Decontamination: remove soiled clothing and wash the skin; staff should wear gloves. Gastric lavage only if the patient presents very early and the airway is protected; it is not routine.",
        "Benzodiazepines for seizures or agitation. Watch closely for the intermediate syndrome, using neck flexion strength and vital capacity, for at least 5 days.",
        "Assess suicide risk and arrange psychiatric review once medically stable.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Aspiration pneumonia, respiratory failure, intermediate syndrome, arrhythmias, atropine toxicity, delayed polyneuropathy, and repeated self-harm."],
    },
    {
      id: "prognosis",
      heading: "Prognosis and prevention",
      body: [
        "Outcome depends on the compound and amount ingested; dimethoate and fenthion carry high fatality. Prevention includes restricting highly hazardous pesticides, safe storage, and community mental health support.",
      ],
    },
  ],
};
