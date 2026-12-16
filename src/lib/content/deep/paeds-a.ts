import type { ArticleSection } from "../types";

/** Core neonatology and paediatrics topics in full. */
export const paedsA: Record<string, ArticleSection[]> = {
  "neonatal-jaundice": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Yellow discolouration of the skin and sclera from raised bilirubin, visible above about 85 µmol/L (5 mg/dL). It affects about 60% of term and 80% of preterm babies in the first week."],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: [
        "Newborns have a high red cell mass with a short red cell lifespan, immature liver conjugation (low UGT1A1 activity) and increased enterohepatic circulation. Unconjugated bilirubin is fat-soluble and can cross the blood-brain barrier, causing acute bilirubin encephalopathy and kernicterus.",
      ],
    },
    {
      id: "aetiology",
      heading: "Causes by timing",
      body: [
        "Within 24 hours (always pathological):",
        "- Haemolysis: ABO or Rh incompatibility, G6PD deficiency (common in Sri Lanka), spherocytosis.",
        "- Congenital infection, sepsis.",
        "24 hours to 2 weeks:",
        "- Physiological jaundice (peaks day 3 to 5), breastfeeding jaundice (poor intake), sepsis, haemolysis, cephalohaematoma, polycythaemia.",
        "Prolonged (over 14 days in term, over 21 days in preterm):",
        "- Unconjugated: breast milk jaundice, hypothyroidism, infection (UTI), haemolysis.",
        "- Conjugated (pale stools, dark urine): biliary atresia (an emergency: surgery before 6 to 8 weeks), neonatal hepatitis, choledochal cyst.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Measure bilirubin in every visibly jaundiced baby: transcutaneous if over 35 weeks and over 24 hours old, serum otherwise or if high.",
        "- Plot on a gestation-specific treatment chart (NICE).",
        "- Jaundice under 24 hours or rapidly rising: blood group and direct antiglobulin (Coombs) test, full blood count and film, G6PD, sepsis screen.",
        "- Prolonged jaundice: split (conjugated) bilirubin, stool colour, thyroid function, urine culture.",
      ],
    },
    {
      id: "management",
      heading: "Management (NICE CG98)",
      body: [
        "- Support feeding; do not give water or dextrose instead of milk.",
        "- Phototherapy when bilirubin crosses the phototherapy line for age and gestation: blue light converts bilirubin to water-soluble isomers. Cover eyes, keep feeding, check bilirubin 4 to 6 hourly initially.",
        "- Exchange transfusion when above the exchange line or with signs of encephalopathy (lethargy, hypertonia, arching, high-pitched cry).",
        "- IV immunoglobulin as an adjunct in Rh or ABO haemolytic disease with rising bilirubin.",
        "- Conjugated hyperbilirubinaemia or pale stools: urgent referral to exclude biliary atresia.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Kernicterus: athetoid cerebral palsy, sensorineural hearing loss, upward gaze palsy, dental enamel dysplasia, intellectual disability."],
    },
  ],

  "neonatal-resuscitation": [
    {
      id: "overview",
      heading: "Overview",
      body: ["Most newborns breathe on their own; about 5 to 10% need help to start breathing and under 1% need extensive resuscitation. Lung aeration is the key intervention: most newborns who need help respond to effective ventilation alone."],
    },
    {
      id: "preparation",
      heading: "Preparation",
      body: ["- Anticipate risk (preterm, meconium, fetal distress, caesarean under general anaesthesia).", "- Check the warmer, towels, suction, bag-valve-mask with term and preterm masks, oxygen and air, pulse oximeter, laryngoscope and tubes, umbilical catheter kit.", "- Start the clock at birth."],
    },
    {
      id: "algorithm",
      heading: "Algorithm (Resuscitation Council UK 2021 and Helping Babies Breathe)",
      body: [
        "- Delay cord clamping for at least 60 seconds in babies who do not need immediate resuscitation.",
        "- Dry and wrap, keep warm (plastic bag without drying for babies under 32 weeks). Assess tone, breathing and heart rate.",
        "- Open the airway (neutral head position, jaw thrust).",
        "- Not breathing or gasping: give 5 inflation breaths (2 to 3 seconds each at 30 cmH₂O in term, 25 in preterm), in air for term babies (21 to 30% oxygen in preterm).",
        "- Reassess heart rate. If not improving, check chest movement and fix the airway (reposition, two-person jaw thrust, suction under direct vision, laryngeal mask or intubation), then repeat inflation breaths.",
        "- Once the chest moves, give ventilation breaths at 30 per minute.",
        "- If heart rate stays under 60 per minute after 30 seconds of effective ventilation: chest compressions at 3:1 with ventilation (90 compressions and 30 breaths per minute), increase oxygen to 100%.",
        "- Reassess every 30 seconds. If still under 60: drugs via an umbilical venous catheter: adrenaline 20 micrograms/kg (0.2 mL/kg of 1:10,000), glucose 10% 2.5 mL/kg, volume 10 mL/kg if blood loss is suspected.",
        "- Target pre-ductal (right hand) SpO₂ rises from about 60% at 2 minutes to 85% or more at 10 minutes.",
      ],
    },
    {
      id: "meconium",
      heading: "Meconium-stained liquor",
      body: ["Routine suctioning of a vigorous or non-vigorous baby is not recommended. Start ventilation promptly; inspect and suction the airway only if ventilation fails because of obstruction."],
    },
    {
      id: "post-resuscitation",
      heading: "After resuscitation",
      body: ["Keep normothermia (36.5 to 37.5 °C), monitor glucose, and assess for hypoxic-ischaemic encephalopathy: therapeutic hypothermia (33 to 34 °C for 72 hours) within 6 hours of birth for moderate to severe HIE in babies 36 weeks or more where available."],
    },
  ],

  "neonatal-sepsis": [
    {
      id: "definition",
      heading: "Definition",
      body: ["A systemic infection in the first 28 days of life. Early-onset (within 72 hours) is usually acquired from the mother; late-onset (after 72 hours) is acquired from the environment or hospital."],
    },
    {
      id: "aetiology",
      heading: "Causes and risk factors",
      body: [
        "- Early-onset: group B streptococcus, E. coli, Listeria; in South Asia, Klebsiella and other gram-negatives are major causes.",
        "- Late-onset: coagulase-negative staphylococci (lines), S. aureus, Klebsiella, Pseudomonas, Candida.",
        "- Risk factors: maternal GBS colonisation, prolonged rupture of membranes (over 18 hours), maternal fever or chorioamnionitis, preterm birth, invasive procedures.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "Signs are non-specific; any unwell baby should be treated as possibly septic:",
        "- Poor feeding, lethargy, irritability, temperature instability (fever or hypothermia).",
        "- Respiratory distress, apnoea, tachycardia, poor perfusion, jaundice, hypoglycaemia, seizures, bulging fontanelle.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Blood culture before antibiotics, full blood count, CRP (repeat at 18 to 24 hours), glucose, blood gas.", "- Lumbar puncture if the blood culture is positive, CRP is high, or there are neurological signs.", "- Urine culture in late-onset sepsis; chest X-ray if respiratory signs."],
    },
    {
      id: "management",
      heading: "Management (NICE NG195, WHO)",
      body: [
        "- Antibiotics within 1 hour of the decision to treat.",
        "- Early-onset: IV benzylpenicillin plus gentamicin (WHO: ampicillin plus gentamicin), with gentamicin level monitoring.",
        "- Late-onset (community): cefotaxime plus amoxicillin or ampicillin; in hospital, follow local resistance patterns (a carbapenem may be needed for ESBL organisms).",
        "- Stop antibiotics at 36 to 48 hours if cultures are negative and the baby is well with normal CRP.",
        "- Supportive care: warmth, fluids, glucose, ventilation, inotropes.",
        "- Prevention: intrapartum antibiotics for GBS-positive mothers, hand hygiene, exclusive breastfeeding, clean cord care.",
      ],
    },
  ],

  "preterm-and-low-birthweight-babies": [
    {
      id: "definition",
      heading: "Definition",
      body: [
        "- Preterm: born before 37 completed weeks (extremely preterm under 28, very preterm 28 to 32, moderate to late 32 to 37).",
        "- Low birthweight: under 2,500 g (very low under 1,500 g, extremely low under 1,000 g), from preterm birth, fetal growth restriction or both.",
      ],
    },
    {
      id: "epidemiology",
      heading: "Epidemiology",
      body: ["About 1 in 10 babies worldwide are born preterm, and preterm birth complications are the leading cause of death in children under 5. Low birthweight in Sri Lanka affects around 1 in 6 births, often from growth restriction."],
    },
    {
      id: "complications",
      heading: "Problems of prematurity",
      body: [
        "- Respiratory distress syndrome (surfactant deficiency), apnoea of prematurity, bronchopulmonary dysplasia.",
        "- Hypothermia, hypoglycaemia, jaundice, feeding difficulty.",
        "- Infection, necrotising enterocolitis, patent ductus arteriosus.",
        "- Intraventricular haemorrhage and periventricular leukomalacia (cerebral palsy).",
        "- Retinopathy of prematurity (screen babies under 32 weeks or under 1,500 g).",
        "- Long-term: neurodevelopmental delay, learning difficulties.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "Before birth:",
        "- Antenatal corticosteroids (dexamethasone or betamethasone) for threatened preterm birth at 24 to 34 weeks; magnesium sulfate for neuroprotection under 30 to 32 weeks; transfer the mother in utero to a unit with a neonatal ICU.",
        "After birth:",
        "- Delayed cord clamping, thermal care (plastic wrap, warmed room, kangaroo mother care for stable babies under 2,000 g: skin-to-skin contact reduces mortality).",
        "- Respiratory support: CPAP, surfactant (less invasive methods), caffeine for apnoea.",
        "- Feeding: early expressed breast milk, cup or tube feeding, human milk fortifier; parenteral nutrition for the smallest.",
        "- Prevent infection: hand hygiene, careful line care.",
        "- Follow-up: growth, neurodevelopment, eyes, hearing and immunisation by chronological age.",
      ],
    },
    {
      id: "prevention",
      heading: "Prevention",
      body: ["Antenatal care, treating maternal infection and anaemia, cervical cerclage or progesterone for women at risk, smoking cessation, birth spacing."],
    },
  ],

  "diarrhoea-dehydration-children": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Acute diarrhoea is three or more loose or watery stools in 24 hours, lasting under 14 days. Dehydration from diarrhoea remains a leading cause of death in children under 5 worldwide."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: ["- Viral (most): rotavirus (reduced by vaccination), norovirus, adenovirus.", "- Bacterial: E. coli, Shigella (bloody diarrhoea), Salmonella, Campylobacter, Vibrio cholerae.", "- Parasites: Giardia, Cryptosporidium, Entamoeba.", "- Other: antibiotics, food intolerance; consider UTI, sepsis, intussusception and DKA in an unwell child with vomiting."],
    },
    {
      id: "clinical-features",
      heading: "Assessing dehydration (WHO IMCI)",
      body: [
        "- Severe dehydration (two or more): lethargic or unconscious, sunken eyes, not able to drink or drinking poorly, skin pinch goes back very slowly (over 2 seconds).",
        "- Some dehydration (two or more): restless or irritable, sunken eyes, drinks eagerly or thirsty, skin pinch goes back slowly.",
        "- No dehydration: not enough signs for the above.",
        "Also look for blood in stool (dysentery), persistent diarrhoea (14 days or more), and severe malnutrition.",
      ],
    },
    {
      id: "management",
      heading: "Management (WHO plans A, B and C)",
      body: [
        "Plan A, no dehydration (at home):",
        "- Extra fluids, including low-osmolarity ORS after each loose stool (50 to 100 mL under 2 years, 100 to 200 mL for 2 to 10 years).",
        "- Zinc for 10 to 14 days (10 mg/day under 6 months, 20 mg/day over 6 months).",
        "- Continue breastfeeding and feeding; return if danger signs appear.",
        "Plan B, some dehydration:",
        "- ORS 75 mL/kg over 4 hours under supervision, then reassess.",
        "Plan C, severe dehydration:",
        "- IV Ringer's lactate (or normal saline) 100 mL/kg: under 12 months, 30 mL/kg in 1 hour then 70 mL/kg in 5 hours; 12 months or older, 30 mL/kg in 30 minutes then 70 mL/kg in 2.5 hours. Repeat the first part if the pulse is still weak.",
        "- Give ORS (5 mL/kg/h) as soon as the child can drink; nasogastric ORS if IV is impossible.",
        "- Severe acute malnutrition needs a different, slower regimen (ReSoMal).",
        "Antibiotics only for dysentery (ciprofloxacin or azithromycin per local guidance), suspected cholera, or other specific infections. Antidiarrhoeal drugs are not recommended in children.",
      ],
    },
    {
      id: "prevention",
      heading: "Prevention",
      body: ["Exclusive breastfeeding for 6 months, rotavirus and measles vaccination, safe water, hand washing, sanitation, vitamin A supplementation where indicated."],
    },
  ],

  "febrile-seizure": [
    {
      id: "definition",
      heading: "Definition",
      body: [
        "A seizure with fever (38 °C or more) in a child aged 6 months to 5 years, without CNS infection, metabolic cause or previous afebrile seizures. Affects about 2 to 5% of children.",
        "- Simple: generalised, under 15 minutes, once in 24 hours, full recovery within an hour.",
        "- Complex: focal, 15 minutes or longer, recurrent within the same illness, or incomplete recovery.",
      ],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: ["Common viral infections (upper respiratory, roseola from HHV-6, influenza, dengue), otitis media, UTI, and occasionally after vaccines. Family history increases risk."],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Find the source of fever: examination, urine dipstick and culture; others as indicated.",
        "- Lumbar puncture if meningitis is suspected (neck stiffness, bulging fontanelle, persistent drowsiness), particularly under 12 months or after antibiotics.",
        "- EEG and neuroimaging are not needed after a simple febrile seizure.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- If fitting for 5 minutes or more: buccal midazolam (0.3 mg/kg, about 2.5 to 10 mg by age) or rectal diazepam (0.5 mg/kg), or IV lorazepam in hospital; follow the status epilepticus algorithm if it continues.",
        "- Recovery position, oxygen, check glucose.",
        "- Treat the cause of fever. Antipyretics improve comfort but do not prevent febrile seizures.",
        "- Admit first seizures, complex seizures, under 18 months, or if the cause is unclear.",
        "- Reassure parents: no brain damage from simple febrile seizures; teach first aid and when to call for help.",
      ],
    },
    {
      id: "prognosis",
      heading: "Prognosis",
      body: ["About 30% recur, more likely if the first is under 18 months, with a family history, low fever at the time, or short duration of fever. Epilepsy develops in about 1 to 2% after a simple febrile seizure (slightly above the general population), higher after complex seizures."],
    },
  ],

  bronchiolitis: [
    {
      id: "definition",
      heading: "Definition",
      body: ["A viral lower respiratory tract infection in infants under 2 years (peak 3 to 6 months), with coryza followed by cough, breathing difficulty, and crackles and/or wheeze. Respiratory syncytial virus (RSV) causes most cases."],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: ["The virus infects the bronchiolar epithelium, causing necrosis, mucus and oedema that block small airways, leading to air trapping, atelectasis and ventilation-perfusion mismatch."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- 1 to 3 days of coryza, then persistent cough, tachypnoea, recession, fine inspiratory crackles and/or wheeze; poor feeding.",
        "- Symptoms peak at days 3 to 5; cough may last up to 3 weeks.",
        "- Young infants may present with apnoea.",
        "- Higher risk of severe disease: under 3 months, preterm birth, chronic lung disease, congenital heart disease, immunodeficiency.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Diagnosis is clinical. Pulse oximetry in every child.", "- Blood gas if severe; chest X-ray and bloods are not routinely needed."],
    },
    {
      id: "management",
      heading: "Management (NICE NG9)",
      body: [
        "- Supportive care only.",
        "- Admit if: apnoea, persistent SpO₂ under 92% in air, inadequate oral intake (under 50 to 75% of usual), severe respiratory distress (grunting, marked recession, rate over 70).",
        "- Oxygen to keep SpO₂ 92% or more; nasal suction for secretions causing distress.",
        "- Nasogastric or IV fluids if not feeding.",
        "- High-flow nasal cannula or CPAP for impending respiratory failure.",
        "- Do not use salbutamol, adrenaline, steroids, hypertonic saline or antibiotics routinely.",
        "- Prevention for high-risk infants: RSV monoclonal antibody (palivizumab, nirsevimab) where available.",
      ],
    },
  ],

  "bacterial-meningitis": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Bacterial infection of the meninges in children, a medical emergency with significant mortality and long-term complications. Vaccination against Hib and pneumococcus has reduced it greatly."],
    },
    {
      id: "aetiology",
      heading: "Causes by age",
      body: ["- Neonates: group B streptococcus, E. coli, Listeria.", "- Older infants and children: Streptococcus pneumoniae, Neisseria meningitidis, Haemophilus influenzae type b (unvaccinated).", "- TB meningitis in endemic areas (subacute onset)."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Infants: fever or hypothermia, irritability, poor feeding, vomiting, lethargy, high-pitched cry, bulging fontanelle, seizures.",
        "- Older children: headache, neck stiffness, photophobia, vomiting, altered consciousness.",
        "- Meningococcal: non-blanching petechial or purpuric rash, shock.",
        "- Signs of raised intracranial pressure: falling GCS, bradycardia with hypertension, pupillary changes, abnormal posturing.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Blood culture, full blood count, CRP, glucose, blood gas, coagulation, meningococcal PCR.",
        "- Lumbar puncture unless contraindicated: signs of raised ICP, shock, coagulopathy, focal seizures, rash suggesting meningococcal sepsis, respiratory compromise. Do not delay antibiotics.",
      ],
    },
    {
      id: "management",
      heading: "Management (NICE CG102 and NG240)",
      body: [
        "- Over 3 months: IV ceftriaxone 80 mg/kg (max 4 g) once daily.",
        "- Under 3 months: IV cefotaxime plus amoxicillin or ampicillin (Listeria).",
        "- Dexamethasone 0.15 mg/kg four times daily for 4 days if bacterial meningitis is suspected in children over 3 months, given with or within 4 hours of the first antibiotic (not in meningococcal septicaemia alone).",
        "- Treat shock with fluid boluses (10 mL/kg) and inotropes; treat raised ICP; control seizures; monitor glucose and sodium.",
        "- Notify; prophylaxis for close contacts of meningococcal and Hib disease.",
        "- Hearing test for all survivors within 4 weeks.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Sensorineural hearing loss, seizures, hydrocephalus, subdural effusion, cerebral palsy, learning difficulties, limb amputation (meningococcal), death."],
    },
  ],

  "kawasaki-disease": [
    {
      id: "definition",
      heading: "Definition",
      body: ["An acute medium-vessel vasculitis of young children (mostly under 5) that can cause coronary artery aneurysms. It is the leading cause of acquired heart disease in children in many countries."],
    },
    {
      id: "clinical-features",
      heading: "Diagnostic criteria (AHA 2017)",
      body: [
        "Fever for 5 days or more plus 4 of 5 principal features:",
        "- Bilateral non-purulent conjunctival injection.",
        "- Oral changes: red cracked lips, strawberry tongue, red mouth and throat.",
        "- Polymorphous rash.",
        "- Extremity changes: red, swollen hands and feet, later peeling of fingers and toes (weeks 2 to 3).",
        "- Cervical lymphadenopathy (1.5 cm or more, usually unilateral).",
        "Incomplete Kawasaki disease (fewer criteria) is common in infants, who have the highest aneurysm risk. Redness at a BCG scar is a useful clue in vaccinated children.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Raised CRP and ESR, neutrophilia, anaemia, low albumin, raised ALT, sterile pyuria; platelets rise in the second week.", "- Echocardiogram at diagnosis, at 1 to 2 weeks and at 4 to 6 weeks for coronary aneurysms.", "- ECG."],
    },
    {
      id: "differentials",
      heading: "Differential diagnosis",
      body: ["Scarlet fever, measles, adenovirus, toxic shock syndrome, drug reactions (SJS), dengue, rickettsial infection, PIMS-TS (MIS-C after COVID-19)."],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- IV immunoglobulin 2 g/kg as a single infusion, ideally within 10 days of fever onset (reduces aneurysm risk from about 25% to under 5%).",
        "- Aspirin: higher dose while febrile, then low dose (3 to 5 mg/kg/day) for 6 to 8 weeks, continued if aneurysms persist. (A rare exception to avoiding aspirin in children; watch for Reye syndrome with influenza or varicella.)",
        "- Add corticosteroids for high-risk patients or IVIG resistance; infliximab as rescue.",
        "- Delay live vaccines for 11 months after IVIG.",
        "- Long-term cardiology follow-up for children with aneurysms (anticoagulation for giant aneurysms).",
      ],
    },
  ],

  "nephrotic-syndrome-children": [
    {
      id: "definition",
      heading: "Definition",
      body: ["The triad of heavy proteinuria (urine protein-creatinine ratio 200 mg/mmol or more, or 3+ on dipstick), hypoalbuminaemia (under 25 g/L) and oedema. Hyperlipidaemia is usual."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: ["- Minimal change disease in about 80 to 90% of children aged 1 to 10, usually steroid-sensitive.", "- Focal segmental glomerulosclerosis, membranoproliferative GN, secondary causes (infection, SLE, HSP), and congenital nephrotic syndrome under 1 year."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: ["- Periorbital oedema (often mistaken for allergy), spreading to legs, scrotum or labia, ascites, pleural effusions.", "- Frothy urine, reduced urine output, weight gain.", "- Atypical features (needing biopsy): age under 1 or over 12, macroscopic haematuria, hypertension, low complement, renal impairment, steroid resistance."],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Urine dipstick and protein-creatinine ratio, urine microscopy.", "- Serum albumin, urea, creatinine, electrolytes, cholesterol, full blood count, complement C3 and C4.", "- Hepatitis B and C, varicella immunity; ANA if atypical."],
    },
    {
      id: "management",
      heading: "Management (IPNA 2022 and KDIGO 2021)",
      body: [
        "- Prednisolone 60 mg/m²/day (max 60 mg) for 4 weeks, then 40 mg/m² on alternate days for 4 weeks.",
        "- Most remit within 2 weeks (steroid-sensitive). No remission after 4 weeks is steroid resistance: refer for biopsy.",
        "- Fluid and salt restriction while oedematous; diuretics with caution (risk of hypovolaemia); albumin infusion for symptomatic hypovolaemia or severe oedema.",
        "- Penicillin V prophylaxis while oedematous in many units; pneumococcal vaccination.",
        "- Parents test urine at home: relapse is 3+ protein for 3 consecutive days. Frequent relapses or steroid dependence: levamisole, cyclophosphamide, mycophenolate, calcineurin inhibitors or rituximab.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Hypovolaemia (abdominal pain, cold peripheries, high haematocrit), thrombosis, infection (spontaneous bacterial peritonitis, cellulitis, pneumococcal sepsis), AKI, steroid side effects (growth, behaviour, hypertension)."],
    },
  ],

  "childhood-pneumonia": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Infection of the lung parenchyma in children, one of the leading infectious causes of death in children under 5 worldwide."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: ["- Viruses (most common in young children): RSV, influenza, parainfluenza, human metapneumovirus.", "- Bacteria: Streptococcus pneumoniae (most common bacterial cause), Haemophilus influenzae, Staphylococcus aureus (post-influenza, empyema), Mycoplasma pneumoniae (school-age).", "- Consider TB with chronic cough and weight loss, and HIV-related causes."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features (WHO IMCI)",
      body: [
        "- Cough or difficult breathing with fast breathing: 50 or more per minute at 2 to 12 months, 40 or more per minute at 1 to 5 years.",
        "- Chest indrawing.",
        "- Danger signs (severe pneumonia): unable to drink, persistent vomiting, convulsions, lethargy, stridor at rest, central cyanosis, SpO₂ under 90%, severe malnutrition.",
        "- Fever, crackles, bronchial breathing, reduced air entry; dullness suggests effusion or empyema.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Pulse oximetry.", "- Chest X-ray only if severe, complicated or not responding; not needed for mild community cases.", "- Blood culture, full blood count and CRP in hospitalised children; ultrasound for effusion."],
    },
    {
      id: "management",
      heading: "Management (WHO 2014, BTS 2011)",
      body: [
        "- Fast breathing or chest indrawing without danger signs: oral amoxicillin (WHO: 40 mg/kg twice daily for 5 days; 3 days for fast breathing alone), at home with follow-up in 2 to 3 days.",
        "- Severe pneumonia: admit; IV ampicillin or benzylpenicillin plus gentamicin (WHO) or IV co-amoxiclav or ceftriaxone, then oral; oxygen to keep SpO₂ 90 to 92% or more.",
        "- Add a macrolide if Mycoplasma is suspected; flucloxacillin or clindamycin for suspected staphylococcal pneumonia.",
        "- Fluids (avoid overload), antipyretics, nutrition.",
        "- Drain empyema with a chest drain and fibrinolytics.",
      ],
    },
    {
      id: "prevention",
      heading: "Prevention",
      body: ["Pneumococcal conjugate, Hib, measles and pertussis vaccines; exclusive breastfeeding; good nutrition; reducing household air pollution."],
    },
  ],

  "acute-asthma-in-children": [
    {
      id: "definition",
      heading: "Definition",
      body: ["An acute worsening of asthma symptoms (cough, wheeze, breathlessness) needing more than usual treatment. Severity guides management."],
    },
    {
      id: "clinical-features",
      heading: "Severity assessment (BTS/SIGN 2019)",
      body: [
        "Moderate: SpO₂ 92% or more, able to talk, peak flow over 50% of best or predicted, no clinical features of severe asthma.",
        "Acute severe:",
        "- SpO₂ under 92%, PEF 33 to 50%, cannot complete sentences or too breathless to feed.",
        "- Heart rate over 140 (2 to 5 years) or over 125 (over 5); respiratory rate over 40 (2 to 5 years) or over 30 (over 5); use of accessory muscles.",
        "Life-threatening:",
        "- SpO₂ under 92% with any of: PEF under 33%, silent chest, poor respiratory effort, cyanosis, hypotension, exhaustion, confusion.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Pulse oximetry and peak flow (if 5 years or older and able) before and after bronchodilator.", "- Blood gas only in life-threatening asthma (a normal or high CO₂ is a danger sign).", "- Chest X-ray only for suspected pneumothorax, consolidation or failure to respond."],
    },
    {
      id: "differentials",
      heading: "Differentials",
      body: ["Viral-induced wheeze (common under 5), bronchiolitis (under 2), foreign body aspiration (sudden onset, unilateral signs), pneumonia, anaphylaxis, croup (stridor)."],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Oxygen to keep SpO₂ 94 to 98%.",
        "- Salbutamol by spacer: 2 to 10 puffs (one puff at a time, each inhaled with 5 breaths), repeated every 20 to 30 minutes; or nebulised salbutamol 2.5 mg (under 5) or 5 mg with oxygen for severe attacks.",
        "- Add ipratropium bromide nebulised (250 micrograms) every 20 to 30 minutes in the first 2 hours if poor response.",
        "- Oral prednisolone for 3 days: 10 mg (under 2), 20 mg (2 to 5 years), 30 to 40 mg (over 5).",
        "- Severe or life-threatening, not responding: IV magnesium sulfate 40 mg/kg (max 2 g) over 20 minutes, IV salbutamol or aminophylline in high dependency, PICU referral.",
        "- Chest X-ray only if pneumothorax, consolidation or life-threatening features are suspected.",
        "- Before discharge: check inhaler technique, give a written asthma action plan, review preventer treatment, follow up within 2 working days.",
      ],
    },
  ],

  "growth-and-development": [
    {
      id: "overview",
      heading: "Overview",
      body: ["Monitoring growth and development is central to child health. In Sri Lanka the Child Health Development Record (CHDR) records weight, length or height, head circumference and milestones from birth, using WHO growth standards."],
    },
    {
      id: "growth",
      heading: "Growth",
      body: [
        "- Birthweight roughly doubles by 5 months and triples by 1 year. Length increases by about 50% in the first year.",
        "- Head circumference grows about 2 cm a month in the first 3 months.",
        "- Plot on WHO charts: weight-for-age (underweight), length or height-for-age (stunting), weight-for-height (wasting), BMI-for-age.",
        "- Faltering growth: a fall across two or more centile lines, or below the 2nd centile. Causes: inadequate intake, malabsorption (coeliac), chronic illness, neglect, endocrine causes.",
        "- Short stature: familial, constitutional delay, growth hormone deficiency, hypothyroidism, Turner syndrome, chronic disease, malnutrition.",
      ],
    },
    {
      id: "milestones",
      heading: "Key developmental milestones",
      body: [
        "Gross motor:",
        "- Head control 3 months; sits without support 6 to 8 months; crawls 9 months; walks alone 12 to 15 months (refer if not walking by 18 months); runs 2 years; hops 4 years.",
        "Fine motor and vision:",
        "- Follows objects 6 weeks to 3 months; palmar grasp 6 months; transfers hand to hand 7 months; pincer grip 10 months; tower of 3 cubes 18 months; copies a circle 3 years, a cross 4 years, a square 4.5 years, a triangle 5 years.",
        "Speech and hearing:",
        "- Turns to sound 6 to 7 months; babbles 6 to 9 months; 'mama' and 'dada' meaningfully 12 months; two-word phrases 2 years; three-word sentences 3 years.",
        "Social:",
        "- Social smile 6 weeks (refer if not by 8 weeks); stranger anxiety 8 to 9 months; waves bye-bye 10 to 12 months; plays alongside others 2 years; plays with others 3 years.",
      ],
    },
    {
      id: "assessment",
      heading: "How to assess development",
      body: [
        "- Take a developmental history across the four domains, plus pregnancy, birth, neonatal problems, family history and social circumstances.",
        "- Observe the child playing; use age-appropriate toys (cubes, pencil, picture book).",
        "- Correct for prematurity until 2 years of age.",
        "- Use structured tools where available (Ages and Stages Questionnaire, Denver II).",
        "- Examine growth, head size, dysmorphic features, skin (neurocutaneous signs), tone, reflexes, vision and hearing.",
      ],
    },
    {
      id: "red-flags",
      heading: "Red flags for developmental delay",
      body: [
        "- Loss of previously acquired skills at any age.",
        "- No social smile by 8 weeks, no babbling by 12 months, no words by 18 months.",
        "- Not sitting by 9 months or walking by 18 months.",
        "- Hand preference before 18 months (suggests weakness of the other side).",
        "- Parental or professional concern about vision or hearing.",
        "Refer for formal assessment; screen hearing and vision, and consider autism (M-CHAT), cerebral palsy, genetic syndromes, hypothyroidism and neglect.",
      ],
    },
  ],

  "immunisation-in-children": [
    {
      id: "overview",
      heading: "Overview",
      body: ["Sri Lanka's Expanded Programme on Immunization (EPI), run by the Epidemiology Unit, provides free vaccines with coverage above 95%, which has eliminated or nearly eliminated polio, diphtheria, neonatal tetanus and measles."],
    },
    {
      id: "schedule",
      heading: "National schedule (check the current Epidemiology Unit circular)",
      body: [
        "- At birth (before discharge): BCG.",
        "- 2 months: pentavalent (DTP-HepB-Hib), OPV, fIPV.",
        "- 4 months: pentavalent, OPV, fIPV.",
        "- 6 months: pentavalent, OPV.",
        "- 9 months: MMR.",
        "- 12 months: live Japanese encephalitis vaccine.",
        "- 18 months: DTP, OPV.",
        "- 3 years: MMR second dose.",
        "- 5 years: DT, OPV.",
        "- Grade 6 (around 10 to 11 years): HPV for girls (and boys in newer schedules).",
        "- 11 years: aTd.",
        "- Pregnant women: tetanus-diphtheria according to previous doses.",
        "Pneumococcal conjugate vaccine and other additions have been introduced in recent years; always follow the latest schedule.",
      ],
    },
    {
      id: "contraindications",
      heading: "Contraindications and precautions",
      body: [
        "- True contraindications: anaphylaxis to a previous dose or component.",
        "- Live vaccines (BCG, MMR, OPV, JE live): avoid in significant immunosuppression and pregnancy.",
        "- Not contraindications: mild illness, low-grade fever, antibiotics, prematurity (vaccinate by chronological age), family history of reactions, stable neurological conditions.",
        "- Postpone during acute moderate or severe illness.",
      ],
    },
    {
      id: "aefi",
      heading: "Adverse events following immunisation (AEFI)",
      body: ["- Common: local pain, swelling, fever, irritability; BCG ulcer and scar.", "- Rare: anaphylaxis (all clinics must have adrenaline), febrile seizures, hypotonic-hyporesponsive episodes.", "- Report AEFIs through the national surveillance system."],
    },
    {
      id: "cold-chain",
      heading: "Cold chain",
      body: ["Most vaccines are stored at 2 to 8 °C; vaccine vial monitors show heat exposure. Never freeze DTP, Hep B, Hib, IPV or HPV vaccines (shake test if freezing is suspected)."],
    },
  ],

  "severe-acute-malnutrition": [
    {
      id: "definition",
      heading: "Definition (WHO)",
      body: ["In children 6 to 59 months, any of: weight-for-height under −3 SD (Z-score), mid-upper arm circumference (MUAC) under 115 mm, or bilateral pitting oedema (kwashiorkor)."],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: ["Reductive adaptation: metabolism, organ function and the sodium pump slow down. Children have low potassium and magnesium, excess sodium, impaired immunity and limited cardiac reserve, which explains why they are prone to hypothermia, hypoglycaemia, silent infection and heart failure if given fluids or feeds too quickly."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: ["- Marasmus: severe wasting, 'old man' face, loose skin folds.", "- Kwashiorkor: oedema, flaky paint skin, sparse depigmented hair, fatty liver, apathy.", "- Complications: hypothermia, hypoglycaemia, dehydration, shock, infection, anaemia, vitamin A deficiency (xerophthalmia)."],
    },
    {
      id: "management",
      heading: "Management (WHO 10 steps)",
      body: [
        "Complicated SAM (poor appetite, oedema, medical complications) needs inpatient care:",
        "- 1. Treat or prevent hypoglycaemia (feeds every 2 hours, 10% glucose if low).",
        "- 2. Treat or prevent hypothermia (kangaroo care, warm environment).",
        "- 3. Treat dehydration with ReSoMal orally (low sodium, high potassium), slowly; IV only for shock (15 mL/kg over 1 hour).",
        "- 4. Correct electrolytes (extra potassium and magnesium).",
        "- 5. Treat infection: assume all are infected; amoxicillin, or IV ampicillin plus gentamicin if complicated.",
        "- 6. Correct micronutrient deficiencies (vitamin A, folic acid, zinc; iron only after the child starts gaining weight).",
        "- 7. Start cautious feeding with F-75.",
        "- 8. Rebuild with F-100 or ready-to-use therapeutic food (RUTF) for catch-up growth.",
        "- 9. Sensory stimulation and emotional support.",
        "- 10. Prepare for follow-up after recovery.",
        "Uncomplicated SAM with good appetite: outpatient RUTF with amoxicillin.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Refeeding syndrome (hypophosphataemia), heart failure from fluids or transfusion, sepsis, death. Long-term stunting and impaired cognitive development."],
    },
  ],

  "congenital-heart-disease": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Structural heart defects present at birth, affecting about 8 in 1,000 live births. They are classified as acyanotic (left-to-right shunts and obstructive lesions) or cyanotic (right-to-left shunts or mixing)."],
    },
    {
      id: "classification",
      heading: "Main lesions",
      body: [
        "Acyanotic:",
        "- Ventricular septal defect (most common): pansystolic murmur at the lower left sternal edge; large VSDs cause heart failure at 4 to 6 weeks as pulmonary resistance falls.",
        "- Atrial septal defect: ejection systolic murmur at the upper left sternal edge, fixed split second heart sound.",
        "- Patent ductus arteriosus: continuous machinery murmur below the left clavicle, collapsing pulse; common in preterm infants.",
        "- Coarctation of the aorta: weak or delayed femoral pulses, upper limb hypertension; severe forms present with shock when the duct closes.",
        "- Pulmonary and aortic stenosis.",
        "Cyanotic:",
        "- Tetralogy of Fallot (VSD, overriding aorta, pulmonary stenosis, right ventricular hypertrophy): cyanosis and hypercyanotic 'tet' spells; boot-shaped heart on X-ray.",
        "- Transposition of the great arteries: severe cyanosis in the first days, when the duct closes.",
        "- Others: tricuspid atresia, total anomalous pulmonary venous drainage, hypoplastic left heart.",
      ],
    },
    {
      id: "aetiology",
      heading: "Associations",
      body: ["- Down syndrome (AVSD), Turner syndrome (coarctation, bicuspid aortic valve), DiGeorge (22q11 deletion: tetralogy, interrupted arch), Noonan (pulmonary stenosis), Marfan.", "- Maternal diabetes, rubella, alcohol, drugs (valproate, lithium)."],
    },
    {
      id: "clinical-features",
      heading: "Presentations",
      body: ["- Antenatal detection on anomaly scan.", "- Cyanosis in the newborn (pulse oximetry screening: pre- and post-ductal).", "- Shock in the first weeks (duct-dependent systemic circulation).", "- Heart failure in infancy: breathlessness and sweating with feeds, poor weight gain, hepatomegaly.", "- An asymptomatic murmur."],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Pulse oximetry, four-limb blood pressure, ECG, chest X-ray.", "- Echocardiography (diagnostic).", "- Hyperoxia test in cyanosed neonates (PaO₂ stays low in cyanotic heart disease)."],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Duct-dependent lesions: prostaglandin E1 (alprostadil) infusion to keep the duct open; watch for apnoea. Transfer to a cardiac centre.",
        "- Heart failure: diuretics (furosemide, spironolactone), high-calorie feeds, then surgical or catheter repair.",
        "- Tet spell: knee-to-chest position, oxygen, morphine, fluid bolus, propranolol or phenylephrine.",
        "- Preterm PDA: ibuprofen or paracetamol, or surgical ligation.",
        "- Infective endocarditis prophylaxis for high-risk lesions per current guidance, plus good dental hygiene.",
        "- Lifelong follow-up of repaired lesions (adult congenital heart disease clinics).",
      ],
    },
  ],
};
