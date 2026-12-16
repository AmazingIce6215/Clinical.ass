import type { Article, ArticleSection } from "../types";

const checked = { status: "author-checked", checkedAt: "2026-12-16", by: "Orizon editorial" } as const;

type Brief = Omit<Article, "calculators" | "review"> & { calculators?: string[] };
const a = (b: Brief): Article => ({ calculators: [], review: checked, ...b });
const s = (id: string, heading: string, body: string[]): ArticleSection => ({ id, heading, body });

/** Toxicology beyond the ERPM core, written in full. */
export const moreLToxArticles: Article[] = [
  a({
    slug: "general-approach-to-poisoning",
    title: "General approach to poisoning",
    subject: "medicine",
    aliases: ["overdose", "toxidrome", "activated charcoal", "decontamination", "antidote", "self-poisoning"],
    summary: "A structured approach to any poisoned patient: resuscitate (ABCDE), identify the poison and toxidrome, decontaminate where useful, give specific antidotes, provide supportive care, and assess suicide risk. In Sri Lanka pesticides, oleander, paracetamol and medicines are the common agents.",
    nutshell: [
      "ABCDE first: airway, breathing, circulation, glucose, seizures, temperature.",
      "History from patient, relatives and the container: what, how much, when, why, other substances.",
      "Recognise toxidromes: cholinergic, anticholinergic, opioid, sympathomimetic, sedative-hypnotic, serotonin.",
      "Single-dose activated charcoal 50 g within 1 hour if the airway is safe and the poison binds; not for alcohols, metals, corrosives or hydrocarbons.",
      "Every intentional overdose needs a psychosocial assessment before discharge.",
    ],
    redFlags: ["GCS 8 or less or loss of gag: protect the airway.", "Broad QRS, arrhythmias, seizures, hypotension.", "Delayed toxicity: paracetamol, paraquat, sustained-release drugs, mushrooms."],
    consultantAsks: ["Name the main toxidromes.", "When is activated charcoal indicated?", "Which poisons have specific antidotes?"],
    sourceIds: ["who-pocketbook-2013", "nice-ng225", "eddleston-op-2008"],
    sections: [
      s("epidemiology", "Epidemiology in Sri Lanka", ["Self-poisoning is a leading cause of hospital admission. Pesticide poisoning (organophosphates, carbamates, paraquat formerly) dominated deaths until bans on highly toxic pesticides cut suicides dramatically, a model studied worldwide. Yellow oleander seeds, paracetamol, other medicines, kerosene (children), and snake and wasp stings remain common."]),
      s("assessment", "Assessment", ["- Resuscitation (ABCDE) runs alongside assessment.", "- History: substance, dose, time, route, intent, co-ingestants (alcohol), comorbidities, pregnancy. Bring the bottle or plant.", "- Examination: consciousness (GCS), pupils, heart rate and rhythm, BP, respiratory rate, temperature, sweating or dry skin, bowel sounds, muscle tone and reflexes, fasciculations, smell (organophosphates, alcohol, kerosene).", "- Toxidromes:", "- Cholinergic (organophosphates, carbamates): miosis, salivation, lacrimation, bronchorrhoea, bradycardia, fasciculations.", "- Anticholinergic (antihistamines, tricyclics, datura): hot dry skin, dilated pupils, tachycardia, urinary retention, delirium.", "- Opioid: pinpoint pupils, coma, respiratory depression.", "- Sympathomimetic (amphetamines, cocaine): tachycardia, hypertension, sweating, dilated pupils, agitation.", "- Serotonin syndrome: clonus, hyperreflexia, agitation, hyperthermia."]),
      s("investigations", "Investigations", ["- Glucose, ECG (QRS, QTc, heart block in oleander), blood gas with lactate and anion gap, osmolar gap (toxic alcohols), kidney and liver function, electrolytes, CK.", "- Paracetamol level at 4 hours (or on arrival if staggered) and salicylate level in all intentional overdoses.", "- Specific levels: digoxin, lithium, iron, theophylline, carbamazepine, cholinesterase (organophosphates).", "- Pregnancy test; chest X-ray if aspiration."]),
      s("management", "Management principles", ["- Supportive care is the mainstay: airway protection, oxygen, fluids, correct glucose and electrolytes, treat seizures with benzodiazepines, manage temperature.", "- Decontamination: single-dose activated charcoal 50 g (1 g/kg in children) within 1 hour for poisons that bind, if the airway is protected; multiple-dose charcoal for some (carbamazepine, theophylline, dapsone, quinine; oleander is no longer routinely given multiple doses after trial evidence). Gastric lavage is rarely indicated. Whole bowel irrigation for iron, lithium, sustained-release preparations or packets.", "- Do not induce vomiting.", "- Enhanced elimination: urinary alkalinisation (salicylates), haemodialysis (lithium, methanol, ethylene glycol, salicylates, metformin with acidosis).", "- Specific antidotes (see table below).", "- Discuss with the National Poisons Information Centre (Colombo) for advice."]),
      s("antidotes", "Key antidotes", ["- Paracetamol: N-acetylcysteine.", "- Organophosphates: atropine (with oxygen, fluids; pralidoxime use is debated).", "- Opioids: naloxone.", "- Benzodiazepines: flumazenil (rarely; risk of seizures).", "- Digoxin and yellow oleander: digoxin-specific antibody fragments (Fab).", "- Tricyclics: sodium bicarbonate.", "- Methanol and ethylene glycol: fomepizole or ethanol, plus dialysis.", "- Iron: desferrioxamine. Cyanide: hydroxocobalamin. Carbon monoxide: high-flow oxygen.", "- Warfarin: vitamin K. Heparin: protamine. Beta-blockers: glucagon, high-dose insulin. Calcium channel blockers: calcium, high-dose insulin.", "- Snake envenoming: antivenom."]),
      s("psychosocial", "Psychosocial care and prevention", ["- Treat with compassion; self-harm often follows acute interpersonal conflict.", "- Psychosocial assessment of every intentional overdose before discharge (risk, mental illness, support), with safety planning and follow-up.", "- Means restriction: safe storage of pesticides and medicines, smaller pack sizes, and bans on highly hazardous pesticides save lives."]),
    ],
  }),

  a({
    slug: "scorpion-and-wasp-stings",
    title: "Scorpion, wasp and bee stings",
    subject: "medicine",
    aliases: ["scorpion sting", "wasp sting", "hornet", "bee sting", "envenomation", "prazosin"],
    summary: "Stings are common in rural Sri Lanka. Most scorpion stings cause only local pain, but the Indian red scorpion causes autonomic storm and pulmonary oedema, treated with prazosin. Mass attacks by wasps (hornets) and bees can cause anaphylaxis, rhabdomyolysis, haemolysis and acute kidney injury.",
    nutshell: [
      "Single stings: local pain and swelling; cold compress, analgesia, local anaesthetic infiltration for severe scorpion pain.",
      "Anaphylaxis after any sting: IM adrenaline 0.5 mg (adults) and the anaphylaxis algorithm.",
      "Indian red scorpion (Hottentotta tamulus): sweating, priapism, hypertension then hypotension, pulmonary oedema; give oral prazosin early.",
      "Multiple wasp or bee stings (dozens or more): watch for rhabdomyolysis, haemolysis, AKI, hepatitis and myocarditis for 24 to 72 hours.",
      "Remove bee stings by scraping; aggressive fluids and urine output monitoring after mass stings.",
    ],
    redFlags: ["Breathlessness, wheeze, facial swelling or collapse: anaphylaxis.", "Dark urine and low urine output after multiple stings: rhabdomyolysis and AKI.", "Cold extremities, pulmonary oedema after scorpion sting in a child."],
    consultantAsks: ["How do you treat severe scorpion envenoming?", "What are the systemic complications of multiple wasp stings?", "How should a bee sting be removed?"],
    sourceIds: ["isbister-scorpion-2014", "resus-anaphylaxis-2021"],
    sections: [
      s("epidemiology", "Epidemiology", ["Scorpion stings occur mainly in the dry zone, often while handling firewood, at night or barefoot. Wasp (including hornet, 'debara' and 'bambara' bees) attacks occur near nests in trees and buildings and can involve hundreds of stings. Children and the elderly suffer the most severe effects."]),
      s("pathophysiology", "Pathophysiology", ["- Scorpion venom (Indian red scorpion and related species) opens sodium channels, causing massive release of catecholamines and acetylcholine (autonomic storm): myocardial injury, pulmonary oedema, shock.", "- Hymenoptera venom contains phospholipases, melittin, histamine and peptides: allergic reactions (IgE-mediated anaphylaxis, possible with a single sting) and direct toxic effects with many stings (haemolysis, rhabdomyolysis, kidney injury)."]),
      s("clinical-features", "Clinical features", ["- Scorpion: severe burning pain at the site radiating up the limb, paraesthesia; systemic features within hours: vomiting, sweating, salivation, priapism, hypertension, tachycardia or bradycardia, then hypotension, cold extremities, pulmonary oedema and cardiogenic shock (especially children).", "- Wasp and bee, local: pain, redness, swelling; large local reactions over 10 cm may last days.", "- Anaphylaxis: urticaria, angioedema, wheeze, hypotension within minutes.", "- Multiple stings: vomiting, diarrhoea, haemolysis, rhabdomyolysis (dark urine, raised CK), AKI (often 24 to 72 hours later), hepatitis, myocardial injury, coagulopathy, rarely stroke."]),
      s("investigations", "Investigations", ["- Scorpion: ECG (arrhythmias, ischaemia), troponin, chest X-ray, echocardiogram in shock, glucose.", "- Multiple stings: full blood count, film (haemolysis), CK, kidney function, potassium, liver enzymes, urine for myoglobin and haemoglobin, coagulation; repeat over 2 to 3 days."]),
      s("management", "Management", ["- Anaphylaxis: IM adrenaline, oxygen, fluids, antihistamine and steroid as adjuncts; observe; refer for venom immunotherapy and adrenaline auto-injector if recurrent risk.", "- Local care: wash, cold compress, elevate, analgesia (paracetamol, NSAIDs), lidocaine infiltration for scorpion pain; tetanus prophylaxis.", "- Bee stings: scrape off the sting quickly with a blade or fingernail.", "- Severe scorpion envenoming: oral prazosin (an alpha-1 blocker) 30 micrograms/kg in children or 500 micrograms in adults, repeated every 3 to 6 hours according to response, given early in autonomic storm; dobutamine and ventilation for pulmonary oedema and cardiogenic shock; scorpion antivenom where available (used in India). Avoid atropine in scorpion envenoming.", "- Multiple wasp or bee stings: admit and observe for at least 24 hours; IV fluids to maintain urine output over 1 to 2 mL/kg/hour, monitor CK and creatinine, treat hyperkalaemia, dialysis for AKI; steroids and antihistamines for allergic features."]),
      s("prevention", "Prevention", ["Wear footwear and use a torch at night, shake out shoes and clothes, store firewood away from the house, avoid disturbing nests and have wasp nests removed by trained teams, cover food and drinks outdoors."]),
    ],
  }),

  a({
    slug: "kerosene-and-hydrocarbon-poisoning",
    title: "Kerosene and hydrocarbon poisoning",
    subject: "paediatrics",
    aliases: ["kerosene ingestion", "paraffin", "hydrocarbon pneumonitis", "petrol", "turpentine", "aspiration"],
    summary: "A classic childhood poisoning in Sri Lanka, often from kerosene stored in soft-drink bottles. The danger is aspiration into the lungs causing chemical pneumonitis, not absorption from the gut. Never induce vomiting or wash the stomach; give oxygen and supportive care.",
    nutshell: [
      "Toddlers drink kerosene stored in drink bottles; coughing or choking at the time suggests aspiration.",
      "Respiratory features may develop over 6 hours: cough, tachypnoea, grunting, hypoxia, fever.",
      "Do not induce vomiting, do not do gastric lavage, and do not give activated charcoal.",
      "Observe at least 6 hours; chest X-ray if symptomatic (changes can lag).",
      "Antibiotics and steroids are not routinely needed; give oxygen and supportive care.",
    ],
    redFlags: ["Hypoxia, grunting or increasing respiratory distress.", "Drowsiness or seizures.", "Ingestion of hydrocarbons containing toxic additives (pesticides, camphor, heavy metals)."],
    consultantAsks: ["Why is vomiting dangerous in kerosene poisoning?", "How long do you observe the child?", "How can it be prevented?"],
    sourceIds: ["who-pocketbook-2013"],
    sections: [
      s("definition", "Definition", ["Poisoning from swallowing or inhaling hydrocarbons such as kerosene (paraffin), petrol, diesel, turpentine, lamp oil, lighter fluid and solvents. Low-viscosity hydrocarbons such as kerosene spread easily into the airways, causing pneumonitis even with small volumes."]),
      s("pathophysiology", "Pathophysiology", ["Aspiration (during swallowing, choking or vomiting) damages surfactant and alveoli, causing chemical pneumonitis, oedema and haemorrhage, sometimes ARDS. Gut absorption of kerosene is poor and systemic toxicity is usually minor, but some hydrocarbons are toxic in their own right (halogenated solvents causing arrhythmias, benzene, camphor causing seizures). Inhalational solvent abuse ('sniffing') in adolescents can cause sudden cardiac death."]),
      s("clinical-features", "Clinical features", ["- Smell of kerosene on breath or clothes.", "- Immediate coughing, choking, gagging.", "- Respiratory: tachypnoea, cough, wheeze, crackles, grunting, cyanosis; can progress over 24 to 48 hours.", "- Fever is common from chemical pneumonitis and does not by itself mean bacterial infection.", "- CNS: drowsiness, irritability, seizures (with hypoxia or toxic additives).", "- GI: vomiting, abdominal pain."]),
      s("investigations", "Investigations", ["- Pulse oximetry and respiratory rate monitoring.", "- Chest X-ray at about 6 hours or earlier if symptomatic: basal infiltrates, pneumatoceles later.", "- Blood gas in respiratory distress; glucose."]),
      s("management", "Management", ["- Remove contaminated clothing and wash skin.", "- Do not induce vomiting, do not do gastric lavage, do not give activated charcoal (all increase aspiration risk and charcoal does not bind).", "- Asymptomatic children with normal saturation after 6 hours of observation may go home with advice.", "- Symptomatic: admit, oxygen to keep SpO₂ 94% or more, bronchodilators for wheeze, IV fluids if unable to drink; CPAP or ventilation for respiratory failure.", "- Antibiotics only if secondary bacterial pneumonia is suspected (persisting fever after 48 hours, new infiltrates); steroids are not beneficial.", "- Treat seizures and arrhythmias; specific treatment for toxic additives."]),
      s("prevention", "Prevention", ["- Store kerosene in clearly labelled original containers, out of children's reach; never in soft-drink bottles.", "- Child-resistant containers; supervision; community education through public health midwives and the child health development record."]),
    ],
  }),

  a({
    slug: "benzodiazepine-and-opioid-overdose",
    title: "Benzodiazepine and opioid overdose",
    subject: "medicine",
    aliases: ["opioid overdose", "heroin", "naloxone", "benzodiazepine overdose", "flumazenil", "respiratory depression"],
    summary: "Opioids cause coma, pinpoint pupils and respiratory depression, reversed by naloxone. Benzodiazepines alone rarely kill but are dangerous with opioids, alcohol or other sedatives. Supportive airway care is key; flumazenil is rarely appropriate.",
    nutshell: [
      "Opioid triad: reduced consciousness, pinpoint pupils, respiratory rate under 12.",
      "Naloxone 400 micrograms IV (or IM, intranasal), repeated as needed; small titrated doses in dependent users to avoid acute withdrawal.",
      "Naloxone wears off in 30 to 90 minutes, sooner than many opioids: observe and use an infusion if needed.",
      "Benzodiazepine overdose: supportive care; flumazenil can cause seizures in chronic users and mixed overdoses.",
      "Check paracetamol level (combination products) and blood glucose.",
    ],
    redFlags: ["Respiratory rate under 8 or apnoea.", "Recurrent sedation after naloxone (long-acting opioids such as methadone).", "Aspiration pneumonia, rhabdomyolysis or compartment syndrome after long lie."],
    consultantAsks: ["How do you give naloxone?", "Why is flumazenil rarely used?", "How long do you observe after naloxone?"],
    sourceIds: ["who-opioid-overdose-2014", "who-mhgap-2016"],
    sections: [
      s("definition", "Definition", ["Toxicity from opioids (heroin, morphine, tramadol, codeine, methadone, fentanyl) or benzodiazepines (diazepam, alprazolam, clonazepam), alone or together. In Sri Lanka, heroin ('kudu') use is a significant problem in urban areas, and prescription opioids and tramadol misuse are rising."]),
      s("clinical-features", "Clinical features", ["- Opioids: drowsiness to coma, pinpoint pupils (may be absent with tramadol, pethidine or co-ingestants), slow shallow breathing, hypoxia, hypotension, bradycardia, hypothermia; non-cardiogenic pulmonary oedema; seizures with tramadol.", "- Benzodiazepines: drowsiness, slurred speech, ataxia, coma with relatively preserved vital signs; respiratory depression mainly with co-ingestants or in the elderly and those with lung disease.", "- Signs of injecting (track marks), long lie (pressure areas, compartment syndrome)."]),
      s("investigations", "Investigations", ["- Glucose, blood gas (hypercapnia), oxygen saturation.", "- Paracetamol and salicylate levels (combination analgesics).", "- ECG (QT prolongation with methadone), CK, kidney function.", "- Urine drug screen has limited value acutely."]),
      s("management", "Management", ["- Airway, oxygen, bag-valve-mask ventilation before naloxone if apnoeic.", "- Naloxone: 400 micrograms IV, then 800 micrograms, up to 2 mg repeated; in opioid-dependent patients start with 40 to 100 microgram increments titrated to breathing, not full alertness (avoid precipitated withdrawal, agitation, vomiting and aspiration).", "- Infusion: two-thirds of the effective bolus dose per hour for long-acting opioids; observe for at least 6 hours after the last dose.", "- Benzodiazepines: supportive care; flumazenil only in selected cases (iatrogenic sedation in benzodiazepine-naive patients), never in mixed overdose with tricyclics or seizure history.", "- Treat complications: aspiration pneumonia, rhabdomyolysis, pulmonary oedema.", "- Psychosocial assessment if intentional; harm reduction and referral to drug treatment services (National Dangerous Drugs Control Board)."]),
      s("prevention", "Prevention", ["- Take-home naloxone for people who use opioids and their families (WHO).", "- Avoid co-prescribing opioids and benzodiazepines; limit quantities.", "- Opioid substitution therapy (methadone, buprenorphine) reduces overdose deaths; risk is very high after release from prison or detox when tolerance is lost."]),
    ],
  }),

  a({
    slug: "tricyclic-antidepressant-overdose",
    title: "Tricyclic antidepressant overdose",
    subject: "medicine",
    aliases: ["TCA overdose", "amitriptyline overdose", "sodium bicarbonate", "QRS widening", "imipramine"],
    summary: "Tricyclic antidepressants (amitriptyline, imipramine) are highly toxic in overdose and are widely prescribed in Sri Lanka for depression, pain and sleep. They cause anticholinergic signs, seizures, coma and cardiac sodium-channel blockade (broad QRS, ventricular arrhythmias). Sodium bicarbonate is the key treatment.",
    nutshell: [
      "Anticholinergic features: dilated pupils, dry skin, tachycardia, urinary retention, confusion.",
      "Rapid deterioration within hours: coma, seizures, hypotension, arrhythmias.",
      "ECG: QRS over 100 ms predicts seizures, over 160 ms predicts ventricular arrhythmias; R wave in aVR over 3 mm.",
      "Treat broad QRS, arrhythmias or hypotension with IV sodium bicarbonate 8.4% (1 to 2 mmol/kg), aiming for pH 7.45 to 7.55.",
      "Benzodiazepines for seizures; avoid flumazenil, physostigmine and class Ia/Ic antiarrhythmics.",
    ],
    redFlags: ["QRS 100 ms or more.", "Seizures or reduced consciousness.", "Ventricular arrhythmia or hypotension."],
    consultantAsks: ["What ECG changes do you see?", "How does sodium bicarbonate work?", "Which drugs should be avoided?"],
    sourceIds: ["kerr-tca-2001"],
    sections: [
      s("pathophysiology", "Pathophysiology", ["Tricyclics block fast sodium channels in the heart (QRS widening, arrhythmias, negative inotropy), muscarinic receptors (anticholinergic syndrome), alpha-1 receptors (vasodilation, hypotension), histamine receptors (sedation), and GABA-A receptors (seizures). Ingestion of over 10 to 20 mg/kg can be life-threatening; acidosis worsens cardiotoxicity."]),
      s("clinical-features", "Clinical features", ["- Early: drowsiness, dry mouth, blurred vision, dilated pupils, tachycardia, urinary retention, hyperthermia, agitation or delirium, myoclonus.", "- Severe: coma, seizures, hypotension, broad complex tachycardia, VT or VF, respiratory depression, metabolic acidosis.", "- Deterioration can be sudden, usually within 6 hours."]),
      s("investigations", "Investigations", ["- 12-lead ECG on arrival and repeatedly: sinus tachycardia, QRS widening, prolonged QT, terminal R wave in aVR over 3 mm (or R/S ratio over 0.7), right axis deviation of the terminal QRS.", "- Blood gas (acidosis), electrolytes, glucose, paracetamol level (co-ingestion).", "- Cardiac monitoring for at least 6 hours; longer if symptomatic."]),
      s("management", "Management", ["- ABCDE; intubate for coma or seizures (hyperventilation helps alkalinise).", "- Activated charcoal 50 g within 1 hour if airway is safe.", "- Sodium bicarbonate 8.4% 50 to 100 mL (1 to 2 mmol/kg) IV for QRS over 100 ms, arrhythmia, hypotension or acidosis; repeat to keep pH 7.45 to 7.55. It works by sodium loading and alkalinisation.", "- Hypotension: IV fluids, bicarbonate, then noradrenaline.", "- Seizures: benzodiazepines (avoid phenytoin).", "- Refractory arrhythmias: lidocaine, intravenous lipid emulsion in cardiac arrest; prolonged CPR is justified.", "- Avoid flumazenil, physostigmine, class Ia and Ic antiarrhythmics, and beta-blockers.", "- Psychiatric assessment after recovery; prescribe safer antidepressants (SSRIs) and limit quantities for people at risk."]),
      s("prognosis", "Prognosis", ["Most deaths occur within the first few hours, often before hospital. Patients who remain without ECG changes or symptoms 6 hours after ingestion are at low risk of later complications."]),
    ],
  }),

  a({
    slug: "carbon-monoxide-poisoning",
    title: "Carbon monoxide poisoning",
    subject: "medicine",
    aliases: ["CO poisoning", "carboxyhaemoglobin", "COHb", "smoke inhalation", "hyperbaric oxygen"],
    summary: "Carbon monoxide is an odourless gas from incomplete combustion (generators, charcoal or wood fires in closed rooms, vehicle exhaust, house fires). It binds haemoglobin, causing headache, confusion and collapse. Pulse oximetry is falsely normal. Treat with 100% oxygen.",
    nutshell: [
      "Suspect it when several people in one place have headache, nausea and dizziness, especially with a generator or fire indoors.",
      "Normal SpO₂ does not exclude it: measure carboxyhaemoglobin (COHb) on a co-oximetry blood gas.",
      "Give 100% oxygen by tight-fitting reservoir mask immediately; it shortens CO half-life from about 5 hours to about 1 hour.",
      "Hyperbaric oxygen for severe cases where available (coma, pregnancy, very high COHb).",
      "Delayed neuropsychiatric problems can appear weeks later.",
    ],
    redFlags: ["Loss of consciousness, seizures, chest pain or ECG ischaemia.", "Pregnancy (fetal haemoglobin binds CO more strongly).", "House fire: consider cyanide poisoning too."],
    consultantAsks: ["Why is pulse oximetry misleading?", "How does oxygen treat CO poisoning?", "What are delayed effects?"],
    sourceIds: ["rose-co-2017"],
    sections: [
      s("pathophysiology", "Pathophysiology", ["CO binds haemoglobin about 200 to 250 times more strongly than oxygen, forming carboxyhaemoglobin, which reduces oxygen carrying and shifts the dissociation curve to the left (less oxygen released to tissues). CO also binds myoglobin and cytochrome oxidase, causing cellular hypoxia, and triggers inflammation and lipid peroxidation in the brain."]),
      s("aetiology", "Sources", ["Indoor use of generators, charcoal or kerosene burners and wood stoves in poorly ventilated rooms, faulty gas water heaters, vehicle exhaust in garages, house fires (with cyanide), industrial exposure, and intentional self-poisoning."]),
      s("clinical-features", "Clinical features", ["- Mild: headache, nausea, dizziness, fatigue, flu-like illness (often misdiagnosed).", "- Moderate to severe: confusion, ataxia, chest pain, palpitations, breathlessness, syncope, seizures, coma, myocardial ischaemia, arrhythmias, lactic acidosis, rhabdomyolysis.", "- 'Cherry red' skin is rare and unreliable.", "- Delayed neurological sequelae (2 to 40 days later): memory loss, personality change, parkinsonism, incontinence."]),
      s("investigations", "Investigations", ["- Carboxyhaemoglobin by co-oximetry (venous sample is adequate): over 3% in non-smokers and over 10% in smokers is abnormal; levels correlate poorly with severity, especially after oxygen.", "- Standard pulse oximetry reads COHb as oxyhaemoglobin and is falsely normal.", "- ECG, troponin, lactate, CK, pregnancy test; CT head in coma."]),
      s("management", "Management", ["- Remove from the source (rescuers must protect themselves).", "- 100% oxygen via tight-fitting non-rebreather mask (15 L/min) or intubation; continue for at least 6 hours and until symptoms resolve and COHb under 3%.", "- Hyperbaric oxygen (where available; Sri Lanka has limited facilities, mainly navy units) for loss of consciousness, neurological deficits, myocardial ischaemia, pregnancy with high COHb, or very high COHb (over 25%).", "- Treat cyanide co-poisoning in fire victims with hydroxocobalamin.", "- Supportive care for seizures, arrhythmias and acidosis.", "- Psychiatric assessment if intentional; follow up for delayed neurological problems."]),
      s("prevention", "Prevention", ["Never run generators or burn charcoal indoors or in closed spaces; ventilate rooms with stoves; maintain gas appliances; CO alarms where affordable."]),
    ],
  }),

  a({
    slug: "alcohol-poisoning",
    title: "Alcohol poisoning",
    subject: "medicine",
    aliases: ["acute alcohol intoxication", "methanol poisoning", "kasippu", "toxic alcohols", "ethylene glycol", "fomepizole"],
    summary: "Acute ethanol intoxication causes sedation, vomiting, hypoglycaemia and aspiration risk. Toxic alcohols are more dangerous: methanol in illicit brews (kasippu) or adulterated spirits causes blindness and death, and ethylene glycol (antifreeze) causes kidney failure. Look for a high anion gap acidosis with an osmolar gap.",
    nutshell: [
      "Ethanol intoxication: supportive care, check glucose, protect the airway; give thiamine to those at risk.",
      "Do not assume coma is 'just alcohol': check glucose, look for head injury and other drugs.",
      "Methanol: symptoms after 12 to 24 hours; visual blurring ('snowfield'), abdominal pain, severe acidosis.",
      "Osmolar gap early, high anion gap metabolic acidosis later.",
      "Treat toxic alcohols with fomepizole or ethanol to block alcohol dehydrogenase, plus haemodialysis; folinic acid for methanol.",
    ],
    redFlags: ["Visual disturbance or severe acidosis after drinking illicit spirits: methanol.", "Cluster of patients from one source: alert public health.", "Coma with head injury in an intoxicated patient."],
    consultantAsks: ["How do you calculate the osmolar gap?", "Why does methanol cause blindness?", "How is methanol poisoning treated?"],
    sourceIds: ["kraut-toxic-alcohols-2008", "nice-cg100"],
    sections: [
      s("ethanol", "Acute ethanol intoxication", ["- Features: euphoria, disinhibition, slurred speech, ataxia, nystagmus, vomiting, then stupor and coma; respiratory depression, hypothermia, hypoglycaemia (especially children and malnourished adults), aspiration.", "- Investigations: glucose, blood alcohol level if available, blood gas, electrolytes; CT head if injury or not improving as expected.", "- Management: airway protection, recovery position, IV fluids and glucose if needed, IV thiamine before glucose in those at risk of Wernicke's; observe until sober; brief intervention for alcohol use.", "- Children who drink alcohol are at high risk of hypoglycaemia and seizures."]),
      s("toxic-alcohols", "Toxic alcohols: methanol and ethylene glycol", ["- Methanol sources: illicit or adulterated spirits (outbreaks with deaths have occurred in South Asia, including Sri Lanka), industrial solvents, windscreen washer fluid. Metabolised by alcohol dehydrogenase to formaldehyde and formic acid, which damage the optic nerve and basal ganglia.", "- Ethylene glycol: antifreeze, brake fluid; metabolised to glycolic and oxalic acid, causing acidosis and calcium oxalate kidney injury.", "- Isopropanol (rubbing alcohol): CNS depression and ketosis without acidosis."]),
      s("clinical-features", "Clinical features of toxic alcohols", ["- Early: intoxication similar to ethanol (or less), then a latent period (methanol 12 to 24 hours, longer if ethanol co-ingested).", "- Methanol: headache, abdominal pain, vomiting, blurred or 'snowfield' vision, dilated unreactive pupils, blindness, Kussmaul breathing, seizures, coma.", "- Ethylene glycol: CNS depression, then cardiopulmonary failure, then AKI with flank pain and hypocalcaemia."]),
      s("investigations", "Investigations", ["- Blood gas: high anion gap metabolic acidosis.", "- Osmolar gap = measured osmolality - calculated (2 × Na + urea + glucose); gap over 10 suggests unmeasured osmoles (falls as the alcohol is metabolised).", "- Methanol or ethylene glycol levels if available (rarely in Sri Lanka); diagnosis is often clinical and from the gaps.", "- Ethylene glycol: calcium oxalate crystals in urine, hypocalcaemia, rising creatinine.", "- Fundoscopy (optic disc oedema), CT head (putaminal necrosis)."]),
      s("management", "Management", ["- ABCDE; correct acidosis with sodium bicarbonate (pH under 7.3).", "- Block alcohol dehydrogenase: fomepizole (preferred) or ethanol (oral or IV) to a blood level of about 100 to 150 mg/dL, monitoring glucose; ethanol is the practical option where fomepizole is unavailable.", "- Haemodialysis removes the alcohol and toxic metabolites: indicated for severe acidosis, visual signs, kidney failure, high levels or deteriorating patients.", "- Cofactors: folinic acid (methanol), thiamine and pyridoxine (ethylene glycol).", "- Notify public health urgently in clusters to trace and remove the source."]),
      s("prevention", "Prevention", ["Regulation and testing of alcohol production, public warnings during outbreaks, safe labelling and storage of industrial alcohol and antifreeze, and reducing harmful drinking."]),
    ],
  }),
];

export const moreLToxDeep: Record<string, ArticleSection[]> = Object.fromEntries(moreLToxArticles.map((x) => [x.slug, x.sections]));
