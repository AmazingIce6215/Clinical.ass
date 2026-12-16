import type { Article, ArticleSection } from "../types";

const checked = { status: "author-checked", checkedAt: "2026-12-16", by: "Orizon editorial" } as const;

type Brief = Omit<Article, "calculators" | "review"> & { calculators?: string[] };
const a = (b: Brief): Article => ({ calculators: [], review: checked, ...b });
const s = (id: string, heading: string, body: string[]): ArticleSection => ({ id, heading, body });

/** Acute care and care of older people beyond the ERPM core, written in full. */
export const moreLAcuteArticles: Article[] = [
  a({
    slug: "fluid-therapy",
    title: "Fluid therapy",
    subject: "medicine",
    aliases: ["IV fluids", "maintenance fluids", "resuscitation fluids", "Hartmann's", "normal saline", "fluid balance"],
    summary: "Prescribe IV fluids for one of four reasons: resuscitation, routine maintenance, replacement of ongoing losses, or redistribution. Use balanced crystalloids for resuscitation, calculate maintenance by weight, and reassess often. Dengue and DKA follow their own protocols.",
    nutshell: [
      "The 5 Rs: Resuscitation, Routine maintenance, Replacement, Redistribution, Reassessment.",
      "Resuscitation: 500 mL crystalloid bolus over under 15 minutes, reassess, repeat up to 2 L before senior review.",
      "Maintenance (adults): 25 to 30 mL/kg/day water, about 1 mmol/kg/day each of sodium, potassium and chloride, and 50 to 100 g/day glucose.",
      "Use lower volumes (20 to 25 mL/kg/day) in elderly, frail, heart failure and kidney impairment.",
      "Monitor fluid balance, weight and electrolytes daily; stop IV fluids once oral intake is adequate.",
    ],
    redFlags: ["Hyponatraemia from hypotonic fluids, especially in children and post-operative patients.", "Pulmonary oedema from over-infusion.", "Dengue critical phase: follow the national fluid protocol, not generic rules."],
    consultantAsks: ["How do you calculate maintenance fluids?", "Which fluid do you use for resuscitation?", "What are the risks of 0.9% saline in large volumes?"],
    sourceIds: ["nice-cg174", "slmoh-dengue-adult"],
    sections: [
      s("physiology", "Body fluid physiology", ["Total body water is about 60% of body weight in men (50% in women): two-thirds intracellular, one-third extracellular (of which a quarter is intravascular). Crystalloids distribute across the extracellular space, so only about a quarter of an isotonic bolus stays in vessels. Glucose 5% distributes through total body water (free water). Colloids stay intravascular longer but offer no survival benefit and some (starches) cause harm."]),
      s("fluids", "Common fluids", ["- 0.9% sodium chloride: Na 154, Cl 154 mmol/L; large volumes cause hyperchloraemic acidosis.", "- Hartmann's or Ringer's lactate (balanced crystalloid): Na 131, K 5, Ca 2, Cl 111, lactate 29 mmol/L; preferred for resuscitation in most.", "- 5% glucose: free water; for maintenance with added electrolytes or hypernatraemia, never for resuscitation.", "- 0.18% NaCl with 4% glucose (with KCl): maintenance in adults; avoid in children (hyponatraemia).", "- Albumin: specific uses (paracentesis, SBP, hepatorenal syndrome).", "- Blood products for haemorrhage."]),
      s("assessment", "Assessment", ["- Clinical: heart rate, BP, capillary refill, JVP, skin turgor, mucous membranes, urine output (target over 0.5 mL/kg/hour), mental state, passive leg raise response.", "- Fluid balance charts, daily weights, lactate, urea and electrolytes.", "- Identify ongoing losses: vomiting, NG aspirates, diarrhoea, drains, fistulas, fever, burns, third spacing."]),
      s("management", "Prescribing (NICE CG174)", ["- Resuscitation: 500 mL crystalloid over under 15 minutes (250 mL in heart failure), reassess, repeat; seek help after 2 L; in sepsis 30 mL/kg in the first 3 hours guided by response.", "- Maintenance: about 25 to 30 mL/kg/day water with sodium, potassium and chloride 1 mmol/kg/day each and glucose 50 to 100 g/day. Example 70 kg adult: about 2 L/day, such as 1 L of 0.18% NaCl/4% glucose with 20 mmol KCl, given twice.", "- Replacement: match losses in type and volume (for example GI losses with Hartmann's plus potassium).", "- Redistribution: oedema with low intravascular volume (sepsis, cirrhosis, nephrotic) needs careful assessment and senior input.", "- Potassium: no faster than 10 mmol/hour peripherally (up to 20 mmol/hour with monitoring); never as a bolus.", "- Reassess at least daily and stop when no longer needed."]),
      s("special", "Special situations", ["- Children: isotonic fluids (0.9% saline with 5% glucose or Plasma-Lyte with glucose) for maintenance, Holliday-Segar volumes reduced in illness; see fluid therapy in children.", "- Dengue: national guideline fluid quota and phased regimens in the critical phase.", "- DKA and HHS: specific protocols.", "- Burns: Parkland formula.", "- Heart failure, CKD, liver failure, elderly: smaller volumes and closer monitoring."]),
    ],
  }),

  a({
    slug: "arterial-blood-gases",
    title: "Arterial blood gases",
    subject: "medicine",
    aliases: ["ABG", "blood gas interpretation", "pH", "PaO2", "PaCO2", "base excess", "A-a gradient"],
    summary: "A blood gas tells you about oxygenation, ventilation and acid-base status. Read it in steps: oxygenation (PaO₂ against FiO₂), pH, primary disturbance, compensation, anion gap, then put it with the clinical picture.",
    nutshell: [
      "Normal: pH 7.35 to 7.45, PaCO₂ 4.7 to 6.0 kPa, PaO₂ 10 to 13 kPa on air, HCO₃ 22 to 26 mmol/L, base excess -2 to +2, lactate under 2.",
      "Oxygenation: expected PaO₂ is roughly FiO₂ (%) minus 10 in kPa; a big gap means V/Q mismatch.",
      "Respiratory failure: type 1 PaO₂ under 8 kPa with normal or low CO₂; type 2 with PaCO₂ over 6 kPa.",
      "Acidosis with high CO₂ = respiratory; with low HCO₃ = metabolic; check compensation and anion gap.",
      "Venous gas is fine for pH, bicarbonate, lactate, glucose and electrolytes, not for oxygen.",
    ],
    redFlags: ["pH under 7.2.", "Rising PaCO₂ with drowsiness: impending respiratory arrest.", "Lactate over 4 mmol/L: shock."],
    consultantAsks: ["Talk me through this gas.", "What is the A-a gradient?", "When is a venous gas enough?"],
    sourceIds: ["berend-acidbase-2014", "bts-oxygen-2017"],
    sections: [
      s("sampling", "Sampling", ["- Radial artery after a modified Allen's test; heparinised syringe; expel air; analyse within 10 to 15 minutes (or on ice).", "- Record the FiO₂ and oxygen device at sampling.", "- Complications: pain, haematoma, arterial spasm, rarely ischaemia.", "- A venous blood gas is a useful, less painful alternative for pH, bicarbonate, lactate, potassium and glucose."]),
      s("oxygenation", "Step 1: Oxygenation", ["- Hypoxaemia: PaO₂ under 10 kPa on air; respiratory failure under 8 kPa.", "- Interpret against FiO₂: on 40% oxygen, expected PaO₂ is about 30 kPa; 12 kPa on 40% means a significant oxygenation defect.", "- A-a gradient = PAO₂ - PaO₂, where PAO₂ = FiO₂ × (101.3 - 6.3) - PaCO₂/0.8 (in kPa). Normal under 2 to 3 kPa in young adults; raised in V/Q mismatch, shunt and diffusion problems; normal in pure hypoventilation (opioids, neuromuscular).", "- P/F ratio (PaO₂/FiO₂) grades ARDS: under 40 kPa (300 mmHg) mild, under 26.7 (200) moderate, under 13.3 (100) severe."]),
      s("acid-base", "Steps 2 to 5: Acid-base", ["- pH: acidaemia under 7.35, alkalaemia over 7.45.", "- Primary process: PaCO₂ high with acidaemia = respiratory acidosis; HCO₃ low with acidaemia = metabolic acidosis; PaCO₂ low with alkalaemia = respiratory alkalosis; HCO₃ high with alkalaemia = metabolic alkalosis.", "- Compensation: never overcorrects the pH; if the 'compensating' value moves in the wrong direction or beyond the expected range, there is a mixed disorder.", "- Anion gap in metabolic acidosis (Na - (Cl + HCO₃), normal 8 to 12).", "- Lactate, glucose, ketones, electrolytes complete the picture. See acid-base disorders for causes."]),
      s("examples", "Worked examples", ["- pH 7.25, PaCO₂ 8.5, HCO₃ 27, PaO₂ 7.2 on air: acute type 2 respiratory failure with respiratory acidosis (COPD exacerbation, opioids) → controlled oxygen, consider NIV.", "- pH 7.10, PaCO₂ 2.8, HCO₃ 8, anion gap 28, glucose 32, ketones 5: DKA with appropriate respiratory compensation.", "- pH 7.52, PaCO₂ 3.1, HCO₃ 22, PaO₂ 8.2: acute respiratory alkalosis with hypoxia (PE, pneumonia, asthma early).", "- pH 7.55, PaCO₂ 6.5, HCO₃ 38, K 2.8: metabolic alkalosis with compensation (vomiting, diuretics)."]),
      s("pitfalls", "Pitfalls", ["- A normal PaO₂ on high oxygen can hide severe lung disease.", "- A 'normal' PaCO₂ in a tiring asthmatic is a danger sign.", "- Air bubbles raise PaO₂; delayed analysis lowers PaO₂ and raises CO₂.", "- Pulse oximetry misses carbon monoxide poisoning and methaemoglobinaemia; co-oximetry on the gas analyser detects them."]),
    ],
  }),

  a({
    slug: "mechanical-ventilation-basics",
    title: "Mechanical ventilation basics",
    subject: "medicine",
    aliases: ["ventilator", "intubation", "PEEP", "tidal volume", "ARDS ventilation", "NIV", "ventilator settings"],
    summary: "Key ideas for juniors caring for ventilated patients: indications, common modes, safe initial settings (lung-protective tidal volume 6 mL/kg ideal body weight, PEEP), troubleshooting with DOPES, and preventing ventilator-associated complications.",
    nutshell: [
      "Indications: failure to protect the airway, hypoxaemic or hypercapnic respiratory failure not managed by NIV, shock, controlled ventilation for surgery or head injury.",
      "Lung-protective ventilation: tidal volume 6 mL/kg ideal body weight, plateau pressure under 30 cmH₂O, adequate PEEP.",
      "Initial settings example: volume control, Vt 6 to 8 mL/kg IBW, rate 14 to 18, PEEP 5, FiO₂ to SpO₂ 92 to 96%.",
      "Sudden deterioration: DOPES (Displacement, Obstruction, Pneumothorax, Equipment, Stacked breaths).",
      "VAP bundle: head up 30 to 45°, daily sedation hold, mouth care, early weaning.",
    ],
    redFlags: ["Sudden rise in airway pressure with hypotension: tension pneumothorax.", "Loss of end-tidal CO₂ trace: tube displacement or arrest."],
    consultantAsks: ["What is lung-protective ventilation?", "What does PEEP do?", "How do you troubleshoot a desaturating ventilated patient?"],
    sourceIds: ["ardsnet-2000", "bts-niv-2016"],
    sections: [
      s("indications", "Indications", ["- Airway: GCS 8 or less, airway burns, angioedema, failure to protect from aspiration.", "- Breathing: hypoxaemia despite high oxygen or CPAP, hypercapnic failure failing NIV, exhaustion, neuromuscular weakness (FVC under 15 to 20 mL/kg in GBS, myasthenia).", "- Circulation: refractory shock, cardiac arrest.", "- Other: raised ICP control, organophosphate poisoning with respiratory failure, surgery, transfer of critically ill patients."]),
      s("modes", "Common modes", ["- Volume control (assist-control): set tidal volume and rate; pressure varies with compliance.", "- Pressure control: set inspiratory pressure and time; volume varies.", "- SIMV and pressure support: patient-triggered breaths supported by set pressure; used in weaning.", "- CPAP or pressure support with PEEP on the ventilator for spontaneous breathing trials.", "- Non-invasive ventilation (BiPAP) by mask: COPD exacerbation, obesity hypoventilation, cardiogenic pulmonary oedema (CPAP)."]),
      s("settings", "Settings and lung protection", ["- Tidal volume 6 mL/kg ideal body weight (ARDSNet), up to 8 mL/kg in normal lungs; ideal body weight from height and sex, not actual weight.", "- Plateau pressure under 30 cmH₂O; driving pressure (plateau - PEEP) under 15.", "- PEEP 5 cmH₂O baseline; higher in ARDS (PEEP/FiO₂ tables) to recruit alveoli and improve oxygenation.", "- FiO₂ titrated to SpO₂ 92 to 96% (88 to 92% in COPD).", "- Rate adjusted to pH and PaCO₂; permissive hypercapnia acceptable in ARDS (pH over 7.2), avoid in raised ICP.", "- Severe ARDS: prone positioning for at least 12 to 16 hours a day, neuromuscular blockade early, conservative fluids, ECMO in selected centres."]),
      s("troubleshooting", "Troubleshooting: DOPES", ["- Displacement: tube moved (check capnography, tube length at the teeth, chest movement).", "- Obstruction: secretions, kinking, biting; suction, bite block.", "- Pneumothorax: high pressures, unilateral breath sounds, hypotension; needle decompression or drain.", "- Equipment failure: disconnect and hand-ventilate with bag and 100% oxygen.", "- Stacked breaths (auto-PEEP) in asthma or COPD: disconnect briefly, lower rate, longer expiratory time."]),
      s("care", "Care bundle and complications", ["- VAP prevention: head up 30 to 45°, chlorhexidine mouth care, subglottic suction tubes, daily sedation interruption and spontaneous breathing trials.", "- VTE prophylaxis, stress ulcer prophylaxis in high-risk patients, early enteral feeding, glucose control, pressure area care, eye care, early mobilisation.", "- Complications: ventilator-induced lung injury, barotrauma, VAP, haemodynamic compromise from high intrathoracic pressure, ICU-acquired weakness, delirium.", "- Weaning: daily assessment of readiness (improving cause, FiO₂ 40% or less, PEEP 5 to 8, stable haemodynamics, awake), spontaneous breathing trial, then extubation; tracheostomy for prolonged ventilation."]),
    ],
  }),

  a({
    slug: "drowning",
    title: "Drowning",
    subject: "medicine",
    aliases: ["near drowning", "submersion injury", "immersion", "water rescue"],
    summary: "Respiratory impairment from submersion or immersion in liquid. Hypoxia is the main problem, so resuscitation starts with five rescue breaths. Drowning kills many Sri Lankans each year, especially children and fishermen, and most deaths are preventable.",
    nutshell: [
      "Hypoxia drives everything: open the airway and give 5 rescue breaths before compressions.",
      "Do not try to drain water from the lungs (no Heimlich manoeuvre).",
      "Spinal injury is uncommon: immobilise only if diving, trauma or alcohol suggest it.",
      "Observe even if well initially: lung injury and pulmonary oedema can develop over 4 to 8 hours.",
      "Treat hypothermia; prolonged resuscitation is justified in cold-water drowning.",
    ],
    redFlags: ["Persistent cough, crackles, hypoxia or reduced consciousness after rescue.", "Submersion over 10 minutes, delayed CPR, or asystole on arrival: poor prognosis."],
    consultantAsks: ["How does drowning resuscitation differ?", "Who needs admission?", "How can drowning be prevented?"],
    sourceIds: ["erc-special-2021", "who-drowning"],
    sections: [
      s("definition", "Definition and epidemiology", ["WHO defines drowning as the process of experiencing respiratory impairment from submersion or immersion in liquid; outcomes are death, morbidity or no morbidity. Terms such as 'near drowning' or 'dry drowning' are no longer used. Sri Lanka has one of the higher drowning death rates in South Asia: children in wells, tanks and rivers, fishermen at sea, and tourists on beaches."]),
      s("pathophysiology", "Pathophysiology", ["Breath-holding and laryngospasm are followed by aspiration of water, which washes out surfactant, causing atelectasis, V/Q mismatch, non-cardiogenic pulmonary oedema and ARDS. Hypoxia leads to bradycardia, arrhythmia and cardiac arrest, and hypoxic brain injury. Fresh and salt water behave similarly in practice; electrolyte disturbances are rarely significant. Hypothermia may protect the brain in cold water but is rarely relevant in Sri Lanka's warm waters."]),
      s("management", "Management", ["- Rescue safely (reach, throw, do not go in unless trained).", "- Airway and breathing first: 5 initial rescue breaths, then CPR 30:2 (ERC); high-flow oxygen; early intubation if needed.", "- Do not use abdominal thrusts to remove water; suction and vomiting management, recovery position.", "- Defibrillate shockable rhythms after drying the chest.", "- Spinal precautions only if mechanism suggests injury.", "- Hospital: oxygen to SpO₂ 94 to 98%, CPAP or ventilation with PEEP for pulmonary oedema or ARDS, chest X-ray, blood gas, glucose, electrolytes, ECG; treat hypothermia; antibiotics only if signs of infection or grossly contaminated water.", "- Look for causes: seizure, alcohol, arrhythmia (long QT), trauma, child neglect."]),
      s("disposition", "Who to admit", ["- Asymptomatic with normal examination and saturation: observe at least 4 to 6 hours before discharge.", "- Any symptoms (cough, breathlessness, abnormal chest signs, low SpO₂, altered consciousness): admit; deterioration can be delayed.", "- After resuscitation: ICU care with neuroprotection (avoid hyperthermia, maintain normoglycaemia and normocapnia)."]),
      s("prevention", "Prevention", ["Supervise children near water, cover wells and water tanks, fence ponds, teach swimming and water safety, lifejackets for fishermen and boat passengers, lifeguards and flags at beaches, avoid alcohol around water, and teach bystander CPR."]),
    ],
  }),

  a({
    slug: "heat-stroke",
    title: "Heat stroke",
    subject: "medicine",
    aliases: ["heat illness", "heat exhaustion", "hyperthermia", "exertional heat stroke", "cooling"],
    summary: "Core temperature over 40 °C with CNS dysfunction (confusion, seizures, coma) after heat exposure or exertion. It is a medical emergency causing multiorgan failure. Cool immediately and aggressively: 'cool first, transport second'. Rising temperatures make it increasingly relevant in Sri Lanka.",
    nutshell: [
      "Heat exhaustion: weakness, dizziness, headache, nausea, sweating, temperature under 40 °C, normal mental state. Rest, cool, oral fluids.",
      "Heat stroke: temperature over 40 °C with altered mental state; sweating may persist in exertional cases.",
      "Rapid cooling within 30 minutes: cold water immersion is best; otherwise evaporative cooling with water spray and fans, ice packs to groin and axillae.",
      "Stop active cooling at about 38.5 to 39 °C to avoid overshoot.",
      "Antipyretics (paracetamol) do not work; watch for rhabdomyolysis, AKI, DIC and liver failure.",
    ],
    redFlags: ["Confusion, seizures or coma in the heat.", "Rising creatinine or CK, bleeding (DIC).", "Hyperthermia with rigidity after drugs: think neuroleptic malignant syndrome or serotonin syndrome."],
    consultantAsks: ["How do you distinguish heat exhaustion from heat stroke?", "What is the best cooling method?", "Why don't antipyretics work?"],
    sourceIds: ["epstein-heatstroke-2019"],
    sections: [
      s("definition", "Definition", ["Heat stroke is a life-threatening condition with core temperature usually over 40 °C and CNS dysfunction. Classic (non-exertional) heat stroke affects the elderly, infants and chronically ill during heat waves; exertional heat stroke affects young, healthy people such as soldiers, labourers and athletes exercising in hot, humid conditions."]),
      s("aetiology", "Risk factors", ["- Environmental: high heat and humidity, poor ventilation, lack of acclimatisation.", "- Individual: extremes of age, obesity, dehydration, cardiovascular disease, previous heat illness, alcohol, fever, sleep deprivation.", "- Drugs: diuretics, anticholinergics, antihistamines, antipsychotics, beta-blockers, stimulants (amphetamines, cocaine)."]),
      s("clinical-features", "Clinical features", ["- CNS: confusion, agitation, ataxia, seizures, coma.", "- Hot skin (dry in classic, often sweaty in exertional), tachycardia, hypotension, tachypnoea.", "- Complications: rhabdomyolysis, AKI, hepatic injury (peaks at 24 to 72 hours), DIC, ARDS, hypoglycaemia, electrolyte disturbances, myocardial injury.", "- Differentials: sepsis, meningitis or encephalitis, cerebral malaria, thyroid storm, neuroleptic malignant syndrome, serotonin syndrome, malignant hyperthermia, anticholinergic toxicity."]),
      s("investigations", "Investigations", ["- Core (rectal) temperature.", "- Glucose, blood gas, electrolytes, kidney and liver function, CK, coagulation, FBC, urine myoglobin; repeat over 72 hours.", "- ECG; blood cultures and malaria tests if infection possible; CT head and LP if diagnosis uncertain."]),
      s("management", "Management", ["- Cool immediately: cold water immersion is most effective for exertional heat stroke; otherwise remove clothing, spray lukewarm or cool water and use fans (evaporative cooling), ice packs to neck, axillae and groin, cooled IV fluids; aim to reduce temperature to about 39 °C within 30 minutes and stop at 38.5 to 39 °C.", "- ABCDE, oxygen, airway protection if comatose.", "- IV fluids guided by haemodynamics (avoid overload); treat hypoglycaemia.", "- Seizures and shivering: benzodiazepines.", "- Avoid antipyretics (not effective because the hypothalamic set point is normal) and dantrolene (no proven benefit).", "- Treat rhabdomyolysis (fluids, urine output), AKI (dialysis if needed), DIC and liver failure.", "- Heat exhaustion: rest in shade, loosen clothing, oral rehydration, cool."]),
      s("prevention", "Prevention", ["Hydration, rest breaks in shade, acclimatisation, work scheduling in cooler hours, light clothing, checking on elderly neighbours in heat waves, and occupational heat-safety rules."]),
    ],
  }),

  a({
    slug: "electrical-and-lightning-injury",
    title: "Electrical and lightning injury",
    subject: "medicine",
    aliases: ["electrocution", "electric shock", "lightning strike", "electrical burns"],
    summary: "Electrical injuries range from minor shocks to cardiac arrest, deep tissue burns and rhabdomyolysis. Low-voltage AC shocks commonly cause VF; high voltage and lightning cause asystole, deep burns and multiorgan injury. Lightning kills dozens in Sri Lanka each year, mainly during the inter-monsoon thunderstorm seasons.",
    nutshell: [
      "Make the scene safe: switch off the power before touching the casualty.",
      "Low-voltage AC: VF arrest is common; high voltage and lightning: asystole and respiratory arrest.",
      "Lightning: reverse triage (resuscitate those who look dead first, as they may survive with prompt CPR).",
      "Skin burns underestimate deep tissue damage: watch for compartment syndrome and rhabdomyolysis.",
      "ECG for all; cardiac monitoring if abnormal ECG, loss of consciousness, high voltage or arrhythmia.",
    ],
    redFlags: ["Cardiac arrest or arrhythmia.", "Dark urine and swollen tense limbs: rhabdomyolysis and compartment syndrome.", "Pregnancy: fetal risk even with minor shock."],
    consultantAsks: ["Why is lightning triage 'reversed'?", "Which patients need cardiac monitoring?", "Why are electrical burns deceptive?"],
    sourceIds: ["erc-special-2021", "atls"],
    sections: [
      s("pathophysiology", "Pathophysiology", ["Damage depends on voltage, current type (AC is more dangerous than DC at the same voltage; it causes tetanic muscle contraction and VF), current path, resistance and duration. Current follows nerves, vessels and muscle, causing deep necrosis with small skin entry and exit wounds. Lightning is a massive, very brief DC discharge that causes asystole and respiratory arrest, often with surprisingly superficial burns (Lichtenberg figures) and blast injuries."]),
      s("clinical-features", "Clinical features", ["- Cardiac: VF, asystole, arrhythmias, myocardial injury.", "- Respiratory arrest from brainstem or respiratory muscle paralysis.", "- Skin: entry and exit burns, arc and flash burns, Lichtenberg figures (lightning, fern-like, transient).", "- Musculoskeletal: deep muscle necrosis, compartment syndrome, fractures and dislocations (posterior shoulder) from tetanic contraction or falls.", "- Neurological: loss of consciousness, seizures, peripheral nerve injury, keraunoparalysis (transient limb paralysis after lightning), spinal cord injury, late neuropathy.", "- Eyes and ears: cataracts (late), ruptured tympanic membranes (lightning).", "- Kidney: myoglobinuric AKI."]),
      s("investigations", "Investigations", ["- 12-lead ECG for all.", "- Cardiac monitoring for 24 hours if: loss of consciousness, abnormal ECG or arrhythmia, high-voltage injury (over 1000 V), lightning, significant burns, chest pain.", "- CK, kidney function, electrolytes, urine myoglobin, troponin.", "- Imaging for trauma (fall, blast)."]),
      s("management", "Management", ["- Scene safety, then ABCDE; standard ALS with early defibrillation; prolonged resuscitation is reasonable.", "- Lightning mass casualties: prioritise those in cardiac or respiratory arrest (reverse triage).", "- Spinal precautions if fall or blast.", "- Burns: estimate burn size but give more fluid than burn formulas suggest with deep tissue injury; target urine output 1 to 1.5 mL/kg/hour if myoglobinuria.", "- Fasciotomy for compartment syndrome; surgical debridement; early burns unit referral.", "- Tetanus prophylaxis.", "- Asymptomatic low-voltage domestic shocks with normal ECG may be discharged with advice."]),
      s("prevention", "Prevention", ["- Electrical safety: earthing, residual current circuit breakers (trip switches), avoiding illegal power connections and electric fences for animals (a known cause of deaths in rural Sri Lanka), safe work practices.", "- Lightning: shelter indoors or in a vehicle during thunderstorms, avoid open fields, trees, water and metal; '30-30 rule' (shelter if thunder follows lightning within 30 seconds; wait 30 minutes after the last thunder)."]),
    ],
  }),

  a({
    slug: "hypothermia",
    title: "Hypothermia",
    subject: "medicine",
    aliases: ["cold exposure", "accidental hypothermia", "J waves", "rewarming", "Osborn wave"],
    summary: "Core temperature under 35 °C. In Sri Lanka it is uncommon but occurs in the elderly, after immersion, in alcohol or drug intoxication, sepsis, hypothyroidism and in the hill country. Rewarm according to severity; resuscitate for longer because 'nobody is dead until warm and dead'.",
    nutshell: [
      "Mild 32 to 35 °C: shivering, confusion. Moderate 28 to 32 °C: shivering stops, drowsiness, bradycardia, J waves. Severe under 28 °C: coma, arrhythmias, VF.",
      "Use a low-reading thermometer (rectal, oesophageal).",
      "Handle gently (rough movement can trigger VF); remove wet clothes.",
      "Passive rewarming for mild; active external (forced warm air, warm IV fluids) for moderate; active internal (ECMO, bypass) for severe with arrest.",
      "In arrest below 30 °C: up to 3 shocks, withhold adrenaline; prolong CPR until rewarmed.",
    ],
    redFlags: ["Temperature under 32 °C or arrhythmias.", "Hypothermia in a frail elderly person: look for sepsis, hypothyroidism, hypoglycaemia, stroke."],
    consultantAsks: ["How is hypothermia graded?", "What ECG changes occur?", "How does ALS change in hypothermia?"],
    sourceIds: ["erc-special-2021"],
    sections: [
      s("aetiology", "Causes", ["- Environmental exposure: immersion, wet clothing, cold nights in the hill country, homelessness.", "- Impaired thermoregulation: elderly, neonates, alcohol and sedatives, hypoglycaemia, hypothyroidism, hypopituitarism, adrenal insufficiency, stroke, spinal cord injury, sepsis, burns, malnutrition.", "- Iatrogenic: cold IV fluids, prolonged surgery, massive transfusion."]),
      s("clinical-features", "Clinical features", ["- Mild (32 to 35 °C): shivering, cold pale skin, tachycardia, tachypnoea, clumsiness, confusion, cold diuresis.", "- Moderate (28 to 32 °C): shivering stops, drowsiness, bradycardia, hypotension, hypoventilation, dilated pupils, hyporeflexia, AF.", "- Severe (under 28 °C): coma, fixed pupils, very slow pulse and breathing, VF or asystole; patients may appear dead."]),
      s("investigations", "Investigations", ["- Core temperature with a low-reading thermometer.", "- ECG: bradycardia, J (Osborn) waves, prolonged intervals, AF, VF.", "- Glucose, electrolytes (potassium; very high potassium over 12 mmol/L suggests death before cooling), kidney function, blood gas (interpret uncorrected), coagulation (coagulopathy despite normal lab values), amylase, CK, TFTs, cortisol, cultures, toxicology."]),
      s("management", "Management (ERC 2021)", ["- Gentle handling, horizontal position, remove wet clothes, insulate.", "- Mild: passive rewarming (blankets, warm room, warm drinks if alert).", "- Moderate: active external rewarming (forced warm air blankets, heat packs to trunk), warmed IV fluids (38 to 42 °C), warmed humidified oxygen; monitor for arrhythmias and 'afterdrop'.", "- Severe or arrest: active internal rewarming (ECMO or cardiopulmonary bypass ideal; peritoneal, bladder or pleural lavage with warm fluids where unavailable).", "- Cardiac arrest: check pulse for up to 1 minute; CPR; below 30 °C give up to 3 shocks and withhold adrenaline; at 30 to 35 °C double the interval between adrenaline doses; continue resuscitation until rewarmed to over 32 °C (or decision based on hyperkalaemia and context).", "- Treat underlying causes (sepsis, hypoglycaemia, hypothyroidism with care)."]),
      s("prognosis", "Prognosis", ["Excellent neurological recovery is possible even after prolonged arrest in accidental hypothermia, because cold protects the brain. Outcome is worse when hypothermia follows asphyxia, trauma or prolonged illness."]),
    ],
  }),

  a({
    slug: "pain-management",
    title: "Pain management",
    subject: "medicine",
    aliases: ["analgesia", "WHO analgesic ladder", "opioids", "morphine", "neuropathic pain", "acute pain"],
    summary: "Assess pain regularly, treat it by type (nociceptive or neuropathic) and severity, use multimodal analgesia, and prescribe opioids safely with laxatives and antiemetics. Oral morphine is essential, affordable and available in Sri Lanka for moderate to severe pain, especially cancer pain.",
    nutshell: [
      "Assess: site, character, severity score (0 to 10, faces scale in children), impact, and type (nociceptive, neuropathic, mixed).",
      "Multimodal: paracetamol plus NSAID (if safe) plus opioid as needed; regional anaesthesia for surgery and fractures.",
      "WHO approach for cancer pain: by mouth, by the clock, individualised, with attention to detail.",
      "Start oral immediate-release morphine 2.5 to 5 mg 4-hourly with breakthrough doses; always prescribe a laxative and consider an antiemetic.",
      "Neuropathic pain: amitriptyline, duloxetine, gabapentin or pregabalin.",
    ],
    redFlags: ["Opioid toxicity: drowsiness, pinpoint pupils, slow breathing, myoclonus (especially in kidney impairment).", "Pain out of proportion: compartment syndrome, ischaemia, necrotising fasciitis."],
    consultantAsks: ["Describe the WHO analgesic approach.", "How do you start morphine?", "What side effects of opioids must you prevent?"],
    sourceIds: ["who-cancer-pain-2018", "nice-cg173"],
    sections: [
      s("assessment", "Assessment", ["- Use SOCRATES (site, onset, character, radiation, associations, timing, exacerbating and relieving factors, severity).", "- Pain scores: numerical rating scale, visual analogue, Wong-Baker faces (children), Abbey or PAINAD (dementia).", "- Classify: nociceptive (somatic, visceral), neuropathic (burning, shooting, allodynia), nociplastic; acute or chronic.", "- Total pain: physical, psychological, social and spiritual components, especially in palliative care."]),
      s("non-opioid", "Non-opioid analgesics", ["- Paracetamol 1 g 6-hourly (max 4 g/day; reduce to 15 mg/kg or 3 g/day if under 50 kg, liver disease or malnutrition).", "- NSAIDs (ibuprofen, diclofenac, naproxen): effective for musculoskeletal, dental, renal colic and bone pain; avoid in dengue, kidney impairment, GI bleeding risk, heart failure, late pregnancy; give with PPI if risk.", "- Adjuvants: steroids (nerve compression, liver capsule pain, raised ICP), antispasmodics (colic), bisphosphonates and radiotherapy (bone metastases), local anaesthetic techniques."]),
      s("opioids", "Opioids", ["- Weak: codeine (variable metabolism, avoid in children under 12 and breastfeeding), tramadol (seizures, serotonin syndrome, dependence).", "- Strong: morphine (oral first choice), oxycodone, fentanyl patches (stable pain only; not opioid-naive), methadone (specialist). Use oxycodone or fentanyl, or reduced morphine doses, in kidney impairment.", "- Starting: oral morphine immediate-release 2.5 to 5 mg every 4 hours regularly with the same dose as needed for breakthrough; review after 24 to 48 hours and convert to modified-release twice daily once stable. Breakthrough dose is one-sixth of the 24-hour total.", "- Conversions: oral to SC morphine divide by 2; morphine to oxycodone oral divide by 1.5 to 2.", "- Side effects: constipation (always prescribe a stimulant laxative plus softener), nausea (antiemetic for the first week), drowsiness, confusion, itch, respiratory depression (rare when titrated properly), toxicity in kidney failure.", "- Safety: clear documentation, avoid co-prescribing sedatives, naloxone available; misuse is uncommon in cancer pain and should not stop appropriate prescribing."]),
      s("acute", "Acute and post-operative pain", ["- Multimodal analgesia, regional blocks (femoral or fascia iliaca block for hip fracture), wound infiltration, epidural or patient-controlled analgesia after major surgery.", "- Step down from strong opioids as pain improves; plan for discharge with a short supply."]),
      s("chronic", "Chronic non-cancer pain", ["- Focus on function and quality of life, not elimination of pain.", "- Exercise, physiotherapy, psychological therapies (CBT, acceptance and commitment therapy), sleep, mood treatment.", "- Antidepressants (amitriptyline, duloxetine) for neuropathic and some chronic primary pain; avoid long-term opioids, gabapentinoids and benzodiazepines where possible (NICE NG193)."]),
    ],
  }),
];

export const moreLAcuteDeep: Record<string, ArticleSection[]> = Object.fromEntries(moreLAcuteArticles.map((x) => [x.slug, x.sections]));
