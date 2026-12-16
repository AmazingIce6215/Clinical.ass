import type { ArticleSection } from "../types";

/** Core trauma, vascular and urology topics in full. */
export const traumaA: Record<string, ArticleSection[]> = {
  "trauma-primary-survey": [
    {
      id: "overview",
      heading: "Overview",
      body: ["The primary survey (ATLS 10th edition) finds and treats immediate threats to life in order of how quickly they kill. In major haemorrhage, catastrophic bleeding is controlled first (<C>ABCDE)."],
    },
    {
      id: "primary-survey",
      heading: "The primary survey",
      body: [
        "<C> Catastrophic haemorrhage: direct pressure, tourniquet for limb bleeding, haemostatic dressings.",
        "A, Airway with cervical spine protection: talk to the patient; look for obstruction (blood, teeth, vomit, facial fractures, burns). Jaw thrust, suction, adjuncts, definitive airway (intubation) if GCS 8 or less or airway at risk. Manual in-line stabilisation; collar and blocks per protocol.",
        "B, Breathing: rate, saturation, expansion, tracheal position, percussion, breath sounds. Treat tension pneumothorax (decompression in the 4th or 5th intercostal space anterior to the mid-axillary line, then a chest drain), open pneumothorax (three-sided dressing, drain), massive haemothorax (drain, surgery), flail chest.",
        "C, Circulation: pulse, BP, capillary refill, skin, consciousness. Find the bleeding: 'on the floor and four more' (external, chest, abdomen, pelvis, long bones). Two large-bore cannulae, bloods including cross-match and lactate. Pelvic binder. Activate the major haemorrhage protocol: blood and plasma in a 1:1 ratio, tranexamic acid 1 g within 3 hours of injury, permissive hypotension (systolic around 80 to 90 mmHg) until bleeding is controlled, except in head injury.",
        "D, Disability: GCS, pupils, glucose, lateralising signs.",
        "E, Exposure: full examination with log-roll, then keep warm (hypothermia worsens coagulopathy).",
      ],
    },
    {
      id: "adjuncts",
      heading: "Adjuncts to the primary survey",
      body: ["- Monitoring, ECG, arterial gas, urinary catheter (after checking for urethral injury signs), nasogastric tube.", "- Chest and pelvic X-rays, eFAST ultrasound (pericardium, abdomen, pneumothorax).", "- CT 'trauma scan' when stable enough."],
    },
    {
      id: "secondary-survey",
      heading: "Secondary survey",
      body: ["Once stable: AMPLE history (Allergies, Medications, Past history and pregnancy, Last meal, Events and environment) and a head-to-toe examination, including back and perineum. Re-evaluate the primary survey after any deterioration."],
    },
    {
      id: "special-groups",
      heading: "Special groups",
      body: ["- Children: weight-based drug and fluid doses; signs of shock appear late.", "- Pregnancy: left lateral tilt or manual uterine displacement after 20 weeks; the mother's resuscitation saves the fetus; give anti-D if Rh-negative.", "- Elderly: low physiological reserve, anticoagulants, beta-blockers mask tachycardia."],
    },
  ],

  "head-injury": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Traumatic brain injury (TBI) graded by GCS: mild 13 to 15, moderate 9 to 12, severe 8 or less. Road traffic crashes and falls are the leading causes in Sri Lanka."],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: [
        "Primary injury occurs at impact (contusion, diffuse axonal injury, haematoma). Secondary injury follows from hypoxia, hypotension, raised intracranial pressure, hypercapnia, hypoglycaemia, seizures and fever, and is preventable.",
        "Cerebral perfusion pressure = mean arterial pressure minus intracranial pressure; aim for CPP 60 to 70 mmHg.",
        "Lesions: extradural haematoma (middle meningeal artery, lucid interval, lens-shaped on CT), subdural haematoma (bridging veins, crescent-shaped, elderly and alcohol), traumatic subarachnoid haemorrhage, contusions.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Reduced GCS, amnesia, vomiting, headache, seizures, focal deficits.",
        "- Skull base fracture: raccoon eyes, Battle's sign, CSF rhinorrhoea or otorrhoea, haemotympanum.",
        "- Raised ICP and herniation: falling GCS, dilated unreactive pupil (third nerve), Cushing's response (hypertension, bradycardia, irregular breathing).",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations (NICE NG232)",
      body: [
        "CT head within 1 hour if any: GCS under 13 on first assessment, GCS under 15 two hours after injury, suspected open or depressed skull fracture, basal skull fracture signs, post-traumatic seizure, focal deficit, more than one episode of vomiting.",
        "CT within 8 hours (or 1 hour if other criteria) if loss of consciousness or amnesia plus any of: age 65 or over, bleeding disorder or anticoagulant, dangerous mechanism, over 30 minutes of retrograde amnesia. Anyone on anticoagulants needs a CT within 8 hours.",
        "Also image the cervical spine as indicated.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- ABCDE with cervical spine protection. Intubate if GCS 8 or less, unable to protect the airway, or ventilation inadequate.",
        "- Prevent secondary injury: SpO₂ over 94%, PaCO₂ 4.5 to 5.0 kPa, systolic BP over 110 mmHg (adults), normoglycaemia, normothermia, treat seizures.",
        "- Raised ICP: head up 30°, avoid tight collars, sedation, hyperosmolar therapy (mannitol 0.5 to 1 g/kg or hypertonic saline), short-term hyperventilation as a bridge to surgery.",
        "- Neurosurgery: evacuation of significant extradural or subdural haematoma, decompressive craniectomy, ICP monitoring.",
        "- Reverse anticoagulation; tranexamic acid within 3 hours for mild to moderate TBI (CRASH-3).",
        "- Mild head injury: discharge with written advice and a responsible adult; return if vomiting, worsening headache, drowsiness, seizures.",
      ],
    },
  ],

  burns: [
    {
      id: "definition",
      heading: "Definition",
      body: ["Tissue injury from heat, electricity, chemicals, friction or radiation. In Sri Lanka, kitchen accidents (kerosene lamps, cooking), scalds in children and self-immolation are common causes."],
    },
    {
      id: "classification",
      heading: "Depth",
      body: [
        "- Superficial (epidermal): red, painful, no blisters; heals in days (sunburn). Not counted in TBSA.",
        "- Superficial partial thickness: pink, blisters, very painful, blanches; heals in 2 weeks.",
        "- Deep partial thickness: mottled red or white, reduced sensation, does not blanch; heals in 3 weeks or more, often needs grafting.",
        "- Full thickness: white, leathery or charred, painless; needs grafting.",
      ],
    },
    {
      id: "assessment",
      heading: "Assessment",
      body: [
        "- Total body surface area (TBSA): rule of nines in adults (head 9%, each arm 9%, front of trunk 18%, back 18%, each leg 18%, perineum 1%); Lund and Browder chart in children (larger head, smaller legs); the patient's palm with fingers is about 1%.",
        "- Inhalation injury: burns in an enclosed space, facial burns, singed nasal hairs, soot in the mouth, hoarse voice, stridor. Carbon monoxide and cyanide poisoning.",
        "- Circumferential burns of limbs or chest (compartment syndrome, restricted breathing).",
        "- Non-accidental injury in children (pattern, delay, inconsistent history).",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "First aid: stop the burning, remove clothing and jewellery, cool with running water for 20 minutes (within 3 hours), cover with cling film, keep the patient warm.",
        "Hospital:",
        "- ABCDE. Early intubation for airway burns before swelling. 100% oxygen for suspected carbon monoxide.",
        "- IV fluids for burns over 15% TBSA in adults (over 10% in children): Parkland formula 2 to 4 mL × weight (kg) × %TBSA of Hartmann's in 24 hours from the time of the burn, half in the first 8 hours. Children also need maintenance fluid with glucose. Titrate to urine output 0.5 mL/kg/h in adults (1 mL/kg/h in children).",
        "- Analgesia (IV morphine), tetanus prophylaxis, catheter, nasogastric tube in major burns.",
        "- Escharotomy for circumferential full-thickness burns.",
        "- Refer to a burns unit: over 10% TBSA in adults (5% in children), full thickness, face, hands, feet, genitalia, perineum or joints, electrical or chemical burns, inhalation injury, circumferential burns, suspected abuse.",
        "- Wound care: clean, dressings (silver sulfadiazine or modern dressings), early excision and grafting; nutrition and physiotherapy.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Hypovolaemic shock, infection and sepsis, AKI, rhabdomyolysis (electrical), stress ulcers (Curling's), hypothermia, contractures and hypertrophic scars, psychological trauma."],
    },
  ],

  "chest-trauma": [
    {
      id: "overview",
      heading: "Overview",
      body: ["Chest injuries cause about a quarter of trauma deaths, yet most can be managed with simple measures: oxygen, analgesia, a chest drain. Fewer than 10% of blunt and 15 to 30% of penetrating injuries need surgery."],
    },
    {
      id: "life-threatening",
      heading: "Immediately life-threatening injuries (find in the primary survey)",
      body: [
        "- Airway obstruction or tracheobronchial injury.",
        "- Tension pneumothorax: respiratory distress, absent breath sounds, hyperresonance, tracheal deviation away, distended neck veins, hypotension. Decompress immediately (clinical diagnosis), then chest drain.",
        "- Open pneumothorax (sucking chest wound): occlusive dressing, chest drain.",
        "- Massive haemothorax (over 1,500 mL or ongoing 200 mL/h): chest drain, blood, thoracotomy.",
        "- Flail chest (two or more ribs broken in two or more places): paradoxical movement; underlying pulmonary contusion; oxygen, analgesia, ventilation if needed.",
        "- Cardiac tamponade: Beck's triad (hypotension, muffled heart sounds, raised JVP); confirm with FAST; pericardiocentesis or thoracotomy.",
      ],
    },
    {
      id: "potentially-life-threatening",
      heading: "Potentially life-threatening injuries (secondary survey)",
      body: ["- Simple pneumothorax, haemothorax, pulmonary contusion, blunt cardiac injury (arrhythmias, troponin), traumatic aortic disruption (widened mediastinum on X-ray; CT angiogram), diaphragmatic rupture (bowel in the chest), oesophageal rupture.", "- Rib fractures: lower ribs may mean liver or spleen injury; first rib fracture means high energy."],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Chest X-ray, eFAST ultrasound (pneumothorax, haemothorax, pericardial fluid), arterial blood gas, ECG.", "- CT chest with contrast in stable patients with significant mechanisms."],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Oxygen, analgesia (multimodal; epidural or serratus anterior block for multiple rib fractures) to allow coughing and prevent pneumonia.",
        "- Chest drain: 5th intercostal space, anterior to the mid-axillary line (safe triangle), large-bore for haemothorax.",
        "- Indications for thoracotomy: massive haemothorax, ongoing bleeding, tamponade, great vessel injury, major air leak; resuscitative thoracotomy for penetrating trauma with recent loss of output.",
        "- Physiotherapy and incentive spirometry.",
      ],
    },
  ],

  "abdominal-trauma": [
    {
      id: "overview",
      heading: "Overview",
      body: ["Blunt abdominal trauma (road traffic crashes, falls, assault) commonly injures the spleen and liver; penetrating trauma (stab, gunshot) commonly injures the small bowel, liver and colon. Missed abdominal injury is a leading cause of preventable trauma death."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Abdominal pain, tenderness, distension, guarding, seat belt sign, shoulder tip pain (Kehr's sign: splenic injury or blood under the diaphragm).",
        "- Unexplained hypotension in a trauma patient: assume abdominal or pelvic bleeding.",
        "- Examination is unreliable with head injury, intoxication or distracting injuries.",
        "- Pelvis: do not spring the pelvis; apply a binder if a fracture is suspected.",
        "- Look for urethral injury: blood at the meatus, scrotal haematoma, high-riding prostate; do not catheterise before imaging.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- FAST ultrasound: free fluid in the hepatorenal pouch, splenorenal pouch, pelvis, and pericardium.",
        "- CT abdomen and pelvis with contrast in haemodynamically stable patients (grades solid organ injury, shows active bleeding).",
        "- Bloods: full blood count, cross-match, lactate, amylase, liver tests; urinalysis for haematuria.",
        "- Diagnostic peritoneal lavage where CT and ultrasound are unavailable.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- ABCDE, damage control resuscitation (blood products 1:1, tranexamic acid, permissive hypotension, avoid hypothermia).",
        "- Laparotomy for: haemodynamic instability with a positive FAST, peritonitis, evisceration, gunshot wounds to the abdomen, free gas, diaphragmatic injury.",
        "- Damage control surgery in the unstable patient: stop bleeding and contamination, pack, temporary closure, then ICU and planned re-look.",
        "- Non-operative management for stable patients with solid organ injuries on CT, with serial examination, angioembolisation where available.",
        "- Splenectomy: vaccinate (pneumococcal, Hib, meningococcal) and give antibiotic prophylaxis.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Missed hollow viscus injury and peritonitis, delayed splenic rupture, intra-abdominal abscess, abdominal compartment syndrome after massive resuscitation, overwhelming post-splenectomy infection, adhesions and incisional hernia."],
    },
  ],

  "fractures-principles": [
    {
      id: "definition",
      heading: "Definition",
      body: ["A fracture is a break in the continuity of bone. Most result from trauma; pathological fractures occur through weakened bone (osteoporosis, metastases, infection); stress fractures from repeated loading."],
    },
    {
      id: "description",
      heading: "Describing a fracture on X-ray",
      body: [
        "- Patient details, bone and side, location (diaphysis, metaphysis, epiphysis; proximal, middle, distal third), intra-articular or not.",
        "- Pattern: transverse, oblique, spiral, comminuted, segmental, avulsion, greenstick or buckle (children), Salter-Harris for growth plate injuries.",
        "- Displacement: translation, angulation, rotation, shortening.",
        "- Open or closed; associated dislocation.",
        "- Always obtain two views at right angles and image the joint above and below.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical assessment",
      body: ["- Pain, swelling, deformity, loss of function, crepitus.", "- Check skin (open fracture), neurovascular status distal to the injury (pulses, capillary refill, sensation, movement), and compartments.", "- Look for associated injuries and, in elderly falls, the cause of the fall."],
    },
    {
      id: "management",
      heading: "Management: reduce, hold, rehabilitate",
      body: [
        "- Analgesia, splint, elevate.",
        "- Reduce: closed manipulation or open reduction if displaced and unstable; urgent reduction if the skin is tented or the limb is pulseless.",
        "- Hold: plaster cast or splint, traction, internal fixation (plates, screws, intramedullary nails), external fixation.",
        "- Rehabilitate: early mobilisation and physiotherapy.",
        "- VTE prophylaxis for lower limb and pelvic fractures; bone protection after fragility fractures.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: [
        "- Early: neurovascular injury, compartment syndrome, infection (open fractures), fat embolism (long bones: hypoxia, confusion, petechial rash), VTE, blood loss.",
        "- Late: delayed union, non-union, malunion, avascular necrosis (femoral neck, scaphoid, talus), stiffness, complex regional pain syndrome, post-traumatic osteoarthritis, growth arrest in children.",
      ],
    },
  ],

  "open-fractures": [
    {
      id: "definition",
      heading: "Definition",
      body: ["A fracture with a break in the overlying skin so that the bone or fracture haematoma communicates with the outside, carrying a high risk of infection and non-union."],
    },
    {
      id: "classification",
      heading: "Gustilo-Anderson classification",
      body: [
        "- Type I: wound under 1 cm, clean, low energy.",
        "- Type II: wound 1 to 10 cm, moderate soft tissue damage.",
        "- Type III: wound over 10 cm or high energy, extensive soft tissue damage, or contamination. IIIA: adequate soft tissue cover. IIIB: periosteal stripping needing flap cover. IIIC: arterial injury needing repair.",
        "Final grading is made at surgical debridement.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Assessment",
      body: ["- ATLS primary survey first.", "- Document the wound with a photograph, then cover it (avoid repeated inspection).", "- Neurovascular status and compartments before and after any manipulation."],
    },
    {
      id: "management",
      heading: "Management (BOAST 2017, NICE NG37)",
      body: [
        "- IV antibiotics within 1 hour of injury (co-amoxiclav or cefuroxime; clindamycin if penicillin allergic), plus gentamicin and vancomycin or teicoplanin at debridement.",
        "- Tetanus prophylaxis.",
        "- Remove gross contamination, saline-soaked dressing, splint, realign the limb.",
        "- Surgical debridement in theatre: immediately for highly contaminated wounds (agricultural, marine, sewage), within 12 hours for high-energy injuries, within 24 hours for others.",
        "- Stabilisation (external or internal fixation) and definitive soft tissue cover within 72 hours by a combined orthoplastic team.",
        "- Vascular injury: urgent revascularisation (shunt) within 3 to 4 hours of ischaemia.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Deep infection and osteomyelitis, non-union, compartment syndrome, amputation in severe IIIC injuries."],
    },
  ],

  "compartment-syndrome": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Raised pressure within a closed fascial compartment that reduces capillary perfusion below what tissues need, causing muscle and nerve ischaemia. Acute compartment syndrome is a surgical emergency: irreversible damage starts after about 6 hours."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: ["- Fractures (especially tibial shaft and forearm), crush injuries, reperfusion after vascular repair, tight casts or dressings, burns (circumferential), prolonged limb compression (unconscious patient), snakebite (rarely true compartment syndrome; usually swelling within skin), IV extravasation."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Pain out of proportion to the injury, not relieved by analgesia (the earliest and most reliable sign).",
        "- Pain on passive stretching of the muscles in the compartment.",
        "- Tense, swollen compartment; paraesthesia.",
        "- Pallor, pulselessness and paralysis are late signs: a palpable pulse does not exclude it.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Clinical diagnosis.", "- Compartment pressure monitoring in unconscious or uncertain cases: a delta pressure (diastolic BP minus compartment pressure) under 30 mmHg indicates the need for fasciotomy.", "- CK and urine myoglobin (rhabdomyolysis), potassium, kidney function."],
    },
    {
      id: "management",
      heading: "Management (BOAST 10)",
      body: [
        "- Release all circumferential dressings and casts down to skin; keep the limb at heart level (not elevated).",
        "- Maintain blood pressure, give oxygen, and correct hypotension.",
        "- Urgent fasciotomy of all compartments (four-compartment fasciotomy for the leg through two incisions), within 1 hour of the decision.",
        "- Wounds left open, re-look at 48 hours, delayed closure or grafting.",
        "- Monitor for rhabdomyolysis and AKI (IV fluids).",
      ],
    },
  ],

  "acute-limb-ischaemia": [
    {
      id: "definition",
      heading: "Definition",
      body: ["A sudden decrease in limb perfusion threatening limb viability, presenting within 2 weeks of onset. Without treatment, muscle death occurs within about 6 hours."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: ["- Embolism (about 30 to 40%): AF, recent MI with mural thrombus, aneurysm; sudden onset, often with normal pulses in the other limb.", "- Thrombosis in situ: on atherosclerotic peripheral arterial disease (history of claudication) or a graft; less sudden.", "- Others: trauma, dissection, popliteal aneurysm thrombosis, iatrogenic."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features (the 6 Ps)",
      body: [
        "- Pain, Pallor, Pulselessness, Perishingly cold, Paraesthesia, Paralysis.",
        "- Sensory loss and paralysis indicate an immediately threatened limb.",
        "- Rutherford classification: I viable, IIa marginally threatened, IIb immediately threatened, III irreversible (fixed mottling, rigid muscles).",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Handheld Doppler (arterial and venous signals), ankle-brachial pressure index.", "- CT angiography if time allows (do not delay revascularisation for an immediately threatened limb).", "- ECG (AF), echocardiogram, full blood count, clotting, group and save, CK, kidney function, lactate."],
    },
    {
      id: "management",
      heading: "Management (ESVS 2020)",
      body: [
        "- Immediate IV unfractionated heparin bolus (5,000 units) unless contraindicated; analgesia; oxygen; urgent vascular referral.",
        "- Embolism: surgical embolectomy with a Fogarty balloon catheter.",
        "- Thrombosis: catheter-directed thrombolysis, endovascular thrombectomy or bypass surgery.",
        "- Fasciotomy for compartment syndrome after reperfusion.",
        "- Amputation for an irreversibly ischaemic limb.",
        "- Afterwards: find the embolic source, long-term anticoagulation for AF, antiplatelets and statins for atherosclerosis.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Reperfusion injury: hyperkalaemia, acidosis, myoglobinuria and AKI, compartment syndrome; amputation; mortality up to 15 to 20%."],
    },
  ],

  "renal-colic": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Severe pain from a stone (calculus) obstructing the ureter. Kidney stones are common in hot climates such as Sri Lanka, where dehydration is a major risk."],
    },
    {
      id: "aetiology",
      heading: "Stone types and risk factors",
      body: [
        "- Calcium oxalate (about 80%), calcium phosphate, uric acid (radiolucent; gout, tumour lysis), struvite (urease-producing infection, staghorn calculi), cystine.",
        "- Risk factors: low fluid intake, hot work environments, high salt and animal protein diet, obesity, hypercalciuria, hyperparathyroidism, gout, recurrent UTI, family history.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Sudden severe loin pain radiating to the groin or genitalia, coming in waves; the patient cannot lie still.",
        "- Nausea, vomiting, haematuria (visible or on dipstick).",
        "- Danger: fever or rigors (infected obstructed kidney), solitary kidney, bilateral obstruction, AKI.",
        "- In those over 60, exclude a leaking abdominal aortic aneurysm.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Urinalysis and culture, full blood count, CRP, creatinine, calcium, urate.", "- Non-contrast CT KUB within 24 hours (gold standard); ultrasound first in pregnancy and children.", "- Stone analysis after passage; metabolic workup for recurrent formers."],
    },
    {
      id: "management",
      heading: "Management (NICE NG118, EAU)",
      body: [
        "- Analgesia: NSAIDs (IM or rectal diclofenac or IV ibuprofen) first line; paracetamol or opioids if NSAIDs are contraindicated.",
        "- Stones under 5 mm usually pass; medical expulsive therapy with tamsulosin for distal ureteric stones 5 to 10 mm.",
        "- Infected obstructed kidney: emergency decompression (nephrostomy or ureteric stent) plus IV antibiotics.",
        "- Intervention for stones unlikely to pass or persistent pain: shockwave lithotripsy, ureteroscopy with laser, or percutaneous nephrolithotomy for large renal stones.",
        "- Prevention: drink enough to pass 2 to 2.5 L of urine a day, reduce salt and animal protein, maintain normal calcium intake; potassium citrate or thiazides for specific metabolic causes.",
      ],
    },
  ],

  "testicular-torsion": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Twisting of the spermatic cord, cutting off the blood supply to the testis. A surgical emergency: salvage is over 90% if detorsion is within 6 hours, falling sharply after 12 hours."],
    },
    {
      id: "epidemiology",
      heading: "Epidemiology",
      body: ["Peaks in neonates and adolescents (12 to 18 years). A bell-clapper deformity (high attachment of the tunica vaginalis, letting the testis hang horizontally) predisposes, often on both sides."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Sudden severe testicular pain, often waking from sleep, may radiate to the lower abdomen; nausea and vomiting.",
        "- High-riding, horizontal, very tender testis; absent cremasteric reflex.",
        "- Elevation does not relieve pain (Prehn's sign is unreliable).",
        "- Boys may present with abdominal pain only: always examine the scrotum.",
      ],
    },
    {
      id: "differentials",
      heading: "Differential diagnosis",
      body: ["Torsion of a testicular appendage (blue dot sign, tender pea-sized nodule at the upper pole), epididymo-orchitis (gradual onset, fever, urinary symptoms, sexual activity), mumps orchitis, trauma, incarcerated inguinal hernia, tumour, Henoch-Schönlein purpura."],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Clinical suspicion is enough: immediate surgical exploration. Do not delay for ultrasound (Doppler only if the diagnosis is genuinely in doubt and it causes no delay).",
        "- Analgesia; manual detorsion ('open the book', rotating outward) can be tried while theatre is arranged.",
        "- Surgery: detorsion and bilateral fixation (orchidopexy); orchidectomy if the testis is not viable.",
        "- Counsel about fertility and prosthesis options.",
      ],
    },
  ],

  "urinary-retention-and-bph": [
    {
      id: "definition",
      heading: "Definition",
      body: [
        "Benign prostatic hyperplasia (BPH) is non-cancerous enlargement of the prostate's transition zone, common with age (about half of men over 60), causing lower urinary tract symptoms (LUTS).",
        "Acute urinary retention: sudden painful inability to pass urine. Chronic retention: painless, with large residual volumes, sometimes with overflow incontinence and kidney impairment (high-pressure chronic retention).",
      ],
    },
    {
      id: "aetiology",
      heading: "Causes of retention",
      body: ["- BPH (most common in men), urethral stricture, prostate cancer, constipation, drugs (anticholinergics, opioids, alcohol), postoperative, spinal cord compression or cauda equina syndrome, UTI, clot retention, pelvic mass in women."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Voiding symptoms: hesitancy, weak stream, straining, terminal dribbling, incomplete emptying.",
        "- Storage symptoms: frequency, urgency, nocturia.",
        "- Acute retention: suprapubic pain, palpable tender bladder.",
        "- Digital rectal examination: smooth enlarged prostate in BPH; hard irregular in cancer. Check perianal sensation and anal tone.",
        "- International Prostate Symptom Score (IPSS) to grade severity.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Urinalysis, urea and electrolytes, PSA (after counselling; not during acute retention or infection).", "- Bladder scan for residual volume, frequency-volume chart, urine flow rate.", "- Ultrasound of kidneys (hydronephrosis in chronic retention)."],
    },
    {
      id: "management",
      heading: "Management (NICE CG97, EAU)",
      body: [
        "Acute retention:",
        "- Urethral catheterisation (suprapubic if urethral fails), record the residual volume.",
        "- Start an alpha-blocker (tamsulosin) and attempt trial without catheter after 2 to 3 days.",
        "- Watch for post-obstructive diuresis in chronic retention (replace fluids, monitor electrolytes).",
        "BPH:",
        "- Lifestyle: reduce evening fluids, caffeine and alcohol; bladder training.",
        "- Alpha-blockers (tamsulosin) for symptom relief.",
        "- 5-alpha-reductase inhibitors (finasteride) for large prostates (over 30 to 40 mL or PSA over 1.4), shrink the gland over 6 to 12 months; combination therapy for both.",
        "- Surgery for refractory symptoms, recurrent retention, stones, bleeding or kidney impairment: TURP, holmium laser enucleation, or newer minimally invasive options.",
      ],
    },
  ],
};
