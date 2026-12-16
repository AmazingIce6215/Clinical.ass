import type { Article, ArticleSection } from "../types";

const checked = { status: "author-checked", checkedAt: "2026-12-16", by: "Orizon editorial" } as const;

type Brief = Omit<Article, "calculators" | "review"> & { calculators?: string[] };
const a = (b: Brief): Article => ({ calculators: [], review: checked, ...b });
const s = (id: string, heading: string, body: string[]): ArticleSection => ({ id, heading, body });

/** Paediatrics part B, written in full. */
export const moreLPaedsBArticles: Article[] = [
  a({
    slug: "paediatric-life-support",
    title: "Paediatric life support",
    subject: "paediatrics",
    aliases: ["PLS", "paediatric CPR", "child resuscitation", "APLS", "paediatric cardiac arrest", "choking child"],
    summary: "Cardiac arrest in children is usually secondary to hypoxia or shock, so the rhythm is most often non-shockable (bradycardia, asystole, PEA). Recognise the seriously ill child early with ABCDE, and in arrest give 5 rescue breaths, then 15 compressions to 2 breaths, with adrenaline every 3 to 5 minutes and shocks of 4 J/kg for VF or pulseless VT.",
    nutshell: [
      "Unresponsive and not breathing normally: open the airway, 5 rescue breaths, then check signs of life.",
      "Compressions: lower half of the sternum, one third of chest depth (4 cm infant, 5 cm child), 100 to 120 per minute, ratio 15:2.",
      "Non-shockable: adrenaline 10 micrograms/kg IV or IO as soon as possible, then every 3 to 5 minutes.",
      "Shockable: 4 J/kg shock, CPR 2 minutes; adrenaline and amiodarone 5 mg/kg after the 3rd shock.",
      "Treat reversible causes: 4 Hs and 4 Ts (hypoxia first).",
    ],
    redFlags: ["Bradycardia under 60/min with poor perfusion despite oxygen: start compressions.", "Silent chest, exhaustion, falling consciousness: impending arrest."],
    consultantAsks: ["How does paediatric BLS differ from adult BLS?", "What is the adrenaline dose?", "How do you estimate a child's weight?"],
    sourceIds: ["erc-pls-2021"],
    sections: [
      s("recognition", "Recognising the seriously ill child", ["- ABCDE assessment: airway patency; breathing (rate, work of breathing, saturations, air entry); circulation (heart rate, capillary refill, BP, skin colour, urine output); disability (AVPU, pupils, glucose); exposure (rash, temperature).", "- Paediatric early warning scores trigger escalation.", "- Normal values vary with age: infant RR 30 to 40, HR 110 to 160; 2 to 5 years RR 25 to 30, HR 95 to 140; 5 to 12 years RR 20 to 25, HR 80 to 120.", "- Hypotension is a late, pre-terminal sign in children."]),
      s("bls", "Basic life support", ["- Safety, stimulate, shout for help.", "- Open the airway: neutral head position in infants, head tilt-chin lift in children; jaw thrust if trauma.", "- Look, listen and feel for normal breathing for up to 10 seconds.", "- 5 rescue breaths (mouth-to-mouth-and-nose in infants), watching chest rise.", "- Signs of life or pulse (brachial in infants, carotid or femoral in children) for up to 10 seconds: if none or HR under 60 with poor perfusion, start compressions.", "- 15 compressions : 2 breaths; infants two-thumb encircling technique; children one or two hands.", "- Lone rescuer without phone: 1 minute of CPR before going for help.", "- Choking: encourage coughing if effective; if ineffective and conscious, 5 back blows then 5 chest thrusts (infants) or abdominal thrusts (children over 1 year); if unconscious, start CPR."]),
      s("als", "Advanced life support", ["- Attach monitor or defibrillator; secure IV or intraosseous access (proximal tibia).", "- Ventilate with bag-mask and oxygen; advanced airway by skilled operators, then continuous compressions with 10 to 25 breaths per minute depending on age.", "- Non-shockable (asystole, PEA, bradycardia): adrenaline 10 micrograms/kg (0.1 mL/kg of 1:10,000) immediately, repeat every 3 to 5 minutes; CPR in 2-minute cycles.", "- Shockable (VF, pulseless VT): shock 4 J/kg, resume CPR immediately for 2 minutes, reassess; after 3rd shock adrenaline 10 micrograms/kg and amiodarone 5 mg/kg; amiodarone again after 5th shock.", "- Reversible causes: hypoxia, hypovolaemia, hyper- or hypokalaemia and metabolic, hypothermia; thrombosis, tension pneumothorax, tamponade, toxins.", "- Weight estimation: use length-based tapes or age formulas such as (age + 4) × 2 kg for 1 to 10 years."]),
      s("post-resuscitation", "Post-resuscitation care", ["- Target normal oxygenation (SpO2 94 to 98%) and normocapnia.", "- Maintain BP above the 5th centile for age; treat seizures, glucose and electrolyte abnormalities.", "- Avoid fever; targeted temperature management.", "- Transfer to PICU; support the family, who may wish to be present during resuscitation."]),
      s("special", "Special situations", ["- Anaphylaxis: IM adrenaline 10 micrograms/kg (0.15 mg under 6 years, 0.3 mg 6 to 12, 0.5 mg over 12).", "- Drowning: 5 initial breaths important; hypothermia may need prolonged resuscitation.", "- Trauma: control haemorrhage, chest decompression, volume.", "- Newborns: follow newborn life support (3:1 ratio) instead."]),
    ],
  }),

  a({
    slug: "child-development-red-flags",
    title: "Child development red flags",
    subject: "paediatrics",
    aliases: ["developmental delay", "developmental milestones red flags", "global developmental delay", "speech delay", "developmental regression"],
    summary: "Development is assessed in four domains: gross motor, fine motor and vision, speech, language and hearing, and social and self-care. Red flags are findings that need prompt referral because they suggest significant delay, neurological disease or sensory impairment. Loss of skills at any age is always a red flag.",
    nutshell: [
      "Use limit ages (the age by which most children achieve a skill), not median ages, to decide on referral.",
      "Loss of previously acquired skills at any age needs urgent assessment.",
      "Not smiling by 8 weeks, not sitting by 9 months, not walking by 18 months, no words by 18 months, no 2-word phrases by 2 years.",
      "Hand preference before 12 months suggests a contralateral weakness (hemiplegia).",
      "Always check hearing and vision when speech or social development is delayed.",
    ],
    redFlags: ["Regression: Rett syndrome, neurodegenerative or metabolic disorders, epileptic encephalopathy, autism.", "Abnormal head growth (microcephaly or macrocephaly).", "Persistent primitive reflexes or abnormal tone."],
    consultantAsks: ["What are the limit ages for walking and talking?", "What is global developmental delay?", "How would you assess a child who is not talking at 2?"],
    sourceIds: ["cdc-milestones-2022", "who-growth-standards"],
    sections: [
      s("domains", "Developmental domains and key milestones (median ages)", ["- Gross motor: head control 3 months, sits without support 6 to 8 months, pulls to stand 9 months, walks 12 months, runs 2 years, hops 4 years.", "- Fine motor and vision: fixes and follows 6 weeks, reaches 4 to 5 months, palmar grasp and transfers 6 months, pincer grip 9 to 10 months, tower of 2 bricks 15 months, draws circle 3 years, cross 4 years, triangle 5 years.", "- Speech, language and hearing: startles to sound at birth, coos 3 months, babbles 6 months, 'mama/dada' non-specifically 9 months, first words 12 months, 2-word phrases 2 years, short sentences 3 years.", "- Social: social smile 6 weeks, stranger anxiety 8 to 9 months, waves bye 10 to 12 months, uses spoon 15 to 18 months, plays alongside others 2 years, plays with others and dresses 3 to 4 years."]),
      s("red-flags-list", "Red flags by age (refer)", ["- Any age: loss of skills, parental concern, abnormal tone, asymmetry of movement, absent response to sound or visual stimuli.", "- 8 weeks: no social smile.", "- 6 months: persistent primitive reflexes, no head control, not reaching for objects.", "- 9 to 10 months: not sitting unsupported.", "- 12 months: no babble, no pointing or gestures, not responding to name, hand preference.", "- 18 months: not walking (check creatine kinase in boys for Duchenne muscular dystrophy), no single words.", "- 2 years: no 2-word phrases, not running.", "- 3 to 4 years: unintelligible speech, not interacting with other children."]),
      s("causes", "Causes of developmental delay", ["- Prenatal: genetic (Down, fragile X, chromosomal microdeletions), congenital infections, fetal alcohol syndrome, brain malformations.", "- Perinatal: prematurity, HIE, neonatal hypoglycaemia, kernicterus.", "- Postnatal: meningitis, encephalitis, head injury, non-accidental injury, hypothyroidism, severe malnutrition, iron deficiency, lead poisoning, psychosocial deprivation.", "- Sensory: hearing loss (speech delay), visual impairment.", "- Neuromuscular: Duchenne muscular dystrophy, spinal muscular atrophy.", "- Neurodevelopmental: autism, cerebral palsy."]),
      s("assessment", "Assessment", ["- Detailed history including pregnancy, birth, family history, consanguinity, social circumstances; milestones in each domain.", "- Examination: growth and head circumference, dysmorphic features, neurocutaneous stigmata (Wood's lamp), neurological examination, eyes, hearing.", "- Structured tools (for example Denver, Ages and Stages, Schedule of Growing Skills); Sri Lanka's CHDR records milestones.", "- Global developmental delay: significant delay in two or more domains under 5 years.", "- Investigations guided by findings: hearing test, vision test, TFT, CK, FBC and ferritin, lead, chromosomal microarray, fragile X, metabolic screen, MRI brain, EEG if seizures or regression."]),
      s("management", "Management", ["- Early intervention improves outcomes: physiotherapy, occupational and speech therapy, special education.", "- Treat underlying causes (thyroxine, hearing aids, glasses, nutrition).", "- Genetic counselling.", "- Support families, involve schools, and link with community services (child development centres)."]),
    ],
  }),

  a({
    slug: "autism-spectrum-disorder",
    title: "Autism spectrum disorder",
    subject: "paediatrics",
    aliases: ["autism", "ASD", "Asperger syndrome", "M-CHAT", "social communication disorder"],
    summary: "A lifelong neurodevelopmental condition with persistent difficulties in social communication and interaction, and restricted, repetitive behaviours, interests or sensory responses, present from early childhood. Diagnosis is clinical by a multidisciplinary team. Early, individualised support for communication, behaviour and education improves outcomes; there is no link with vaccines.",
    nutshell: [
      "Two core domains (DSM-5): social communication and interaction; restricted and repetitive behaviours (including sensory sensitivities).",
      "Early signs: not responding to name, little eye contact, no pointing or showing by 12 to 18 months, regression of words, lining up toys, unusual sensory interests.",
      "Screen with tools like M-CHAT-R at 18 to 24 months; check hearing.",
      "Common co-occurring: intellectual disability, ADHD, epilepsy, anxiety, sleep problems, constipation, feeding difficulties.",
      "Management: parent-mediated communication interventions, speech therapy, structured education, treat comorbidities; medicines only for specific problems.",
    ],
    redFlags: ["Loss of language or social skills.", "Seizures (epilepsy is more common).", "Self-injury or aggression causing harm."],
    consultantAsks: ["What are the core features of autism?", "How is autism diagnosed?", "What conditions co-occur with autism?"],
    sourceIds: ["nice-cg128", "nice-cg170", "who-mhgap-2016"],
    sections: [
      s("epidemiology", "Epidemiology and causes", ["- About 1 in 100 children worldwide; diagnosed more often in boys (girls are often missed).", "- Highly heritable; associated with fragile X syndrome, tuberous sclerosis, Rett syndrome, chromosomal copy number variants, prematurity, older parental age, maternal valproate exposure.", "- Vaccines do not cause autism."]),
      s("features", "Clinical features", ["- Social communication: limited eye contact, reduced social smiling, limited sharing of interests (pointing, showing), difficulty with back-and-forth conversation, delayed or unusual language (echolalia, pronoun reversal, scripted speech), difficulty understanding others' feelings and making friends, limited pretend play.", "- Restricted and repetitive: stereotyped movements (hand flapping, rocking), insistence on sameness, distress with change, intense narrow interests, lining up objects, sensory hyper- or hyposensitivity (covering ears, smelling objects, high pain threshold).", "- Abilities vary widely, from severe intellectual disability without speech to above-average intellect."]),
      s("diagnosis", "Diagnosis", ["- Developmental history, observation in different settings, information from school.", "- Standard tools: ADOS-2, ADI-R; DSM-5 or ICD-11 criteria with severity levels.", "- Differentials: hearing loss, language disorder, global developmental delay, ADHD, attachment disorder from neglect, anxiety, Rett syndrome (girls with regression and hand-wringing), Landau-Kleffner syndrome.", "- Investigations: hearing and vision tests, genetic testing (microarray, fragile X) particularly with intellectual disability or dysmorphism, EEG if seizures or regression."]),
      s("management", "Management", ["- Psychoeducation and support for families; written diagnostic report and plan.", "- Social communication interventions, often parent-mediated, play-based (for example JASPER, PACT-style approaches).", "- Speech and language therapy; augmentative communication (picture exchange, devices).", "- Occupational therapy for sensory and daily living skills.", "- Structured, predictable educational settings with individual education plans.", "- Behaviour that challenges: look for pain, constipation, sleep or sensory triggers; positive behaviour support; risperidone or aripiprazole short term for severe irritability when psychosocial measures fail.", "- Melatonin for sleep problems; treat ADHD, anxiety, epilepsy.", "- Avoid unproven treatments (chelation, restrictive diets, hyperbaric oxygen).", "- Sri Lanka has child guidance clinics and autism units in major children's hospitals; WHO caregiver skills training programmes support families in community settings."]),
      s("prognosis", "Prognosis", ["Autism is lifelong, but skills improve with support. Better outcomes are linked to functional language by age 5 and higher non-verbal ability. Adults may need support with employment, independent living and mental health."]),
    ],
  }),

  a({
    slug: "adhd",
    title: "ADHD",
    subject: "psychiatry",
    aliases: ["attention deficit hyperactivity disorder", "hyperkinetic disorder", "methylphenidate", "inattention", "hyperactivity"],
    summary: "A neurodevelopmental disorder with persistent inattention and/or hyperactivity-impulsivity, beginning before age 12, causing impairment in two or more settings. Diagnosis is clinical using DSM-5 or ICD-11 criteria with information from home and school. Management combines parent training, school support and, for moderate to severe impairment in children aged 5 and over, medication such as methylphenidate.",
    nutshell: [
      "Three presentations: predominantly inattentive, predominantly hyperactive-impulsive, combined.",
      "Symptoms present before 12 years, in two or more settings, for at least 6 months, with functional impairment.",
      "Common comorbidities: oppositional defiant and conduct disorder, learning disorders, autism, anxiety, tics, sleep problems.",
      "First line under 5: parent training; school age: parent training plus medication if impairment persists.",
      "Methylphenidate first line; monitor height, weight, heart rate and BP.",
    ],
    redFlags: ["Symptoms appearing suddenly in later childhood: consider other causes (abuse, depression, epilepsy, hearing loss).", "Family history of sudden cardiac death or cardiac symptoms before stimulants: cardiac assessment."],
    consultantAsks: ["What are the diagnostic criteria for ADHD?", "How do you monitor a child on methylphenidate?", "What conditions mimic ADHD?"],
    sourceIds: ["nice-ng87", "who-mhgap-2016"],
    sections: [
      s("epidemiology", "Epidemiology and causes", ["- About 5% of children; more often diagnosed in boys (girls often inattentive type, underdiagnosed); often persists into adulthood.", "- Highly heritable; associated with prematurity, low birth weight, prenatal alcohol and tobacco exposure, lead exposure, early deprivation.", "- Dopamine and noradrenaline dysregulation in frontostriatal circuits."]),
      s("features", "Clinical features", ["- Inattention: careless mistakes, difficulty sustaining attention, does not seem to listen, fails to finish tasks, disorganised, avoids effortful tasks, loses things, easily distracted, forgetful.", "- Hyperactivity: fidgets, leaves seat, runs or climbs inappropriately, cannot play quietly, 'on the go', talks excessively.", "- Impulsivity: blurts answers, cannot wait turn, interrupts.", "- Consequences: academic underachievement, peer rejection, injuries, family stress, later risky behaviour and substance use."]),
      s("diagnosis", "Assessment and diagnosis", ["- Diagnosis by a specialist (paediatrician or child psychiatrist) after full developmental, psychiatric and social history.", "- Rating scales from parents and teachers (Conners, Vanderbilt, SNAP-IV); observation.", "- Exclude or identify: hearing and vision problems, learning disability, autism, absence epilepsy, sleep disorders (obstructive sleep apnoea), thyroid disease, anxiety, depression, trauma or abuse, substance use.", "- Physical examination including cardiovascular, height, weight, BP."]),
      s("management", "Management (NICE NG87)", ["- Psychoeducation for child, family and teachers.", "- Parent training programmes (behaviour management) as first line, especially under 5 years.", "- School: classroom adjustments, seating near teacher, short tasks, breaks, extra exam time, structured routines.", "- Medication (age 5 and over, persistent significant impairment): methylphenidate first line (short- or long-acting); lisdexamfetamine second line; atomoxetine or guanfacine if stimulants are not tolerated.", "- Baseline and monitoring: height and weight every 6 months on centile charts, heart rate and BP, appetite, sleep, mood, tics; drug holidays if growth affected.", "- Side effects of stimulants: reduced appetite, weight loss, insomnia, headache, abdominal pain, raised heart rate and BP, rarely psychosis; potential for diversion.", "- Treat comorbidities; CBT for adolescents and adults."]),
      s("prognosis", "Prognosis", ["Hyperactivity tends to lessen with age while inattention persists. About two thirds have some symptoms into adulthood. Treatment reduces injuries, accidents, criminality and substance misuse."]),
    ],
  }),

  a({
    slug: "fluid-therapy-in-children",
    title: "Fluid therapy in children",
    subject: "paediatrics",
    aliases: ["paediatric IV fluids", "Holliday-Segar", "maintenance fluids children", "dehydration in children", "4-2-1 rule"],
    summary: "Children need fluids calculated by weight. Maintenance uses the Holliday-Segar formula (100/50/20 mL/kg/day), given as isotonic fluid with glucose, while deficits and ongoing losses are added separately. Shock needs 10 mL/kg boluses. Oral rehydration is preferred for most dehydration. Monitor weight, electrolytes and glucose to avoid hyponatraemia and overload.",
    nutshell: [
      "Maintenance: 100 mL/kg/day for the first 10 kg, 50 mL/kg/day for the next 10 kg, 20 mL/kg/day for each kg above 20 kg.",
      "Use isotonic fluids (0.9% saline with 5% glucose, or Hartmann's) for maintenance; hypotonic fluids cause hyponatraemia.",
      "Shock: 10 mL/kg crystalloid bolus over less than 10 minutes, reassess, repeat (consider 20 mL/kg in some settings; follow local protocols).",
      "Deficit (mL) = % dehydration × weight (kg) × 10, usually replaced over 24 to 48 hours.",
      "Restrict maintenance to about two thirds in conditions with raised ADH (meningitis, pneumonia, post-operative).",
    ],
    redFlags: ["Hyponatraemia with headache, vomiting, seizures: hyponatraemic encephalopathy.", "Hepatomegaly, crackles, rising respiratory rate: fluid overload.", "DKA: different, cautious protocol."],
    consultantAsks: ["Calculate maintenance fluids for a 25 kg child.", "Why use isotonic fluids?", "How do you assess dehydration?"],
    sourceIds: ["nice-ng29", "who-pocketbook-2013"],
    sections: [
      s("assessment", "Assessment", ["- Weigh the child (or use recent weight).", "- Clinical dehydration (NICE): appears unwell, altered responsiveness, sunken eyes, dry mucous membranes, tachycardia, tachypnoea, reduced skin turgor, reduced urine output.", "- Shock: pale or mottled skin, cold extremities, prolonged capillary refill, weak pulses, hypotension (late), decreased consciousness.", "- Percentage dehydration: under 5% no clinical signs; 5 to 10% clinical dehydration; over 10% shock (estimates are imprecise).", "- Measure sodium, potassium, urea, creatinine and glucose before starting IV fluids and at least daily."]),
      s("maintenance", "Maintenance fluids", ["- Holliday-Segar daily: 100 mL/kg (first 10 kg) + 50 mL/kg (next 10 kg) + 20 mL/kg (each kg over 20), up to about 2 to 2.5 L/day.", "- Hourly '4-2-1': 4 mL/kg/h + 2 mL/kg/h + 1 mL/kg/h for the same weight bands.", "- Example: 25 kg child: 1000 + 500 + 100 = 1600 mL/day, about 67 mL/hour.", "- Fluid: isotonic crystalloid with sodium 131 to 154 mmol/L (0.9% saline plus 5% glucose, or Plasma-Lyte or Hartmann's with glucose), plus potassium 10 to 20 mmol/L if kidney function normal.", "- Neonates: different regimens (start 60 to 90 mL/kg/day of 10% glucose and increase daily)."]),
      s("replacement", "Deficit and losses", ["- Shock: bolus 10 mL/kg 0.9% saline or balanced crystalloid over 10 minutes (NICE uses 10 mL/kg; WHO uses 20 mL/kg in some protocols, avoiding boluses in severe malnutrition and in febrile children without shock).", "- Deficit replacement: % dehydration × weight × 10 mL, added to maintenance over 24 hours (48 hours if hypernatraemic, to lower sodium by no more than 10 to 12 mmol/L per day).", "- Replace ongoing losses (diarrhoea, vomiting, drains) with isotonic fluids volume for volume.", "- Oral rehydration solution is first line for gastroenteritis without shock: WHO Plan A (home), Plan B 75 mL/kg over 4 hours for some dehydration, Plan C (IV or NG) for severe dehydration."]),
      s("special", "Special situations", ["- Severe acute malnutrition: avoid rapid IV fluids (heart failure); use ReSoMal orally; IV only for shock with slow, careful regimens.", "- DKA: deficit over 48 hours, no routine bolus unless shocked.", "- Dengue: national dengue fluid protocols.", "- Meningitis, bronchiolitis, pneumonia, head injury, post-operative: restrict to 50 to 80% maintenance (SIADH risk).", "- Burns: Parkland formula plus maintenance."]),
      s("monitoring", "Monitoring", ["- Daily weight, strict input-output chart, urine output (aim 1 mL/kg/h or more).", "- Electrolytes and glucose at least daily on IV fluids; more often if abnormal.", "- Switch to oral or enteral feeding as early as possible."]),
    ],
  }),

  a({
    slug: "infant-feeding-and-nutrition",
    title: "Infant feeding and nutrition",
    subject: "paediatrics",
    aliases: ["complementary feeding", "weaning", "formula feeding", "infant nutrition", "vitamin supplements in children", "cow's milk protein allergy"],
    summary: "Healthy infant feeding means exclusive breastfeeding for the first 6 months, then nutritious complementary foods alongside continued breastfeeding to 2 years or beyond. Formula is used when breastfeeding is not possible. Good feeding prevents stunting, wasting, micronutrient deficiency and later obesity.",
    nutshell: [
      "Exclusive breastfeeding to 6 months: no water, other fluids or foods.",
      "Start complementary foods at 6 months: soft, mashed, energy- and nutrient-dense; increase texture, frequency and variety with age.",
      "Include animal-source foods (eggs, fish, meat), legumes, vegetables and fruit daily; avoid sugary drinks and ultra-processed snacks.",
      "Introduce allergenic foods (egg, peanut) in the first year rather than delaying.",
      "Avoid cow's milk as the main drink before 12 months and honey before 12 months.",
    ],
    redFlags: ["Faltering growth (crossing weight centiles downward).", "Bloody stools, eczema and vomiting with formula: cow's milk protein allergy.", "Severe wasting or oedema: severe acute malnutrition."],
    consultantAsks: ["When should complementary feeding start?", "What are the principles of complementary feeding?", "How do you prepare formula safely?"],
    sourceIds: ["who-iycf-2023", "who-breastfeeding-2017", "who-growth-standards"],
    sections: [
      s("requirements", "Nutritional requirements", ["- Energy about 100 kcal/kg/day in early infancy; protein about 1.5 to 2 g/kg/day.", "- Babies need 150 mL/kg/day of milk in early months.", "- Breast milk alone meets needs until about 6 months; after this, iron, zinc and energy gaps must be filled by complementary foods.", "- Vitamin K at birth; vitamin D supplements may be needed with limited sun exposure; iron for preterm and low birth weight babies; vitamin A supplementation programmes in many countries (Sri Lanka gives megadose vitamin A at defined ages)."]),
      s("complementary", "Complementary feeding (WHO 2023)", ["- Start at 6 months while continuing breastfeeding.", "- Meal frequency: 2 to 3 meals at 6 to 8 months, 3 to 4 meals at 9 to 23 months, plus 1 to 2 snacks.", "- Texture: purees and mashed foods at 6 months, finger foods by 8 months, family foods by 12 months.", "- Diversity: aim for at least 5 of 8 food groups daily (breast milk; grains and roots; legumes and nuts; dairy; flesh foods; eggs; vitamin A-rich fruit and vegetables; other fruit and vegetables).", "- Responsive feeding: feed slowly and patiently, encourage but do not force.", "- Hygiene: clean hands, utensils and safe water; feed with a cup and spoon rather than a bottle.", "- Avoid added sugar and salt, sugar-sweetened beverages, and fruit juice under 12 months.", "- Sri Lankan example foods: rice with dhal and green leaves, mashed fish, egg, mashed banana or papaya, kola kenda (green porridge)."]),
      s("formula", "Formula feeding", ["- Indications: when breastfeeding is not possible or not chosen after informed counselling; specific medical conditions.", "- Safe preparation: wash hands, sterilise equipment, use boiled water cooled to no less than 70°C, follow the exact scoop ratio, discard unused feed within 2 hours.", "- Volumes: about 150 mL/kg/day divided into 6 to 8 feeds in early months.", "- Risks of over-concentrated or diluted feeds (hypernatraemia, malnutrition) and contamination (diarrhoea) in low-resource settings.", "- Follow-on and 'growing up' milks are unnecessary."]),
      s("problems", "Common feeding problems", ["- Possetting and reflux: common and self-limiting; see vomiting in infants.", "- Cow's milk protein allergy: IgE-mediated (urticaria, angioedema minutes after feeds) or non-IgE (reflux, colic, diarrhoea, blood in stools, eczema, faltering growth); treat with extensively hydrolysed formula or maternal dairy exclusion if breastfed; reintroduce via milk ladder after 6 to 12 months.", "- Lactose intolerance: secondary after gastroenteritis usually temporary.", "- Faltering growth: assess intake, feeding technique, illness, psychosocial factors.", "- Picky eating in toddlers: offer repeated exposures, avoid pressure.", "- Iron deficiency: excessive cow's milk in toddlers, late complementary feeding."]),
      s("public-health", "Public health context", ["- Undernutrition (stunting and wasting) and micronutrient deficiency remain problems in Sri Lanka alongside rising childhood overweight.", "- Thriposha (fortified supplementary food) is provided to infants and young children at risk.", "- Growth monitoring by public health midwives using the Child Health Development Record."]),
    ],
  }),

  a({
    slug: "vomiting-in-infants",
    title: "Vomiting in infants",
    subject: "paediatrics",
    aliases: ["infant vomiting", "gastro-oesophageal reflux in infants", "bilious vomiting", "malrotation", "possetting", "projectile vomiting"],
    summary: "Vomiting is common in infants and usually benign (possetting or reflux), but it can signal serious disease. Bilious (green) vomiting is a surgical emergency until proven otherwise (malrotation with volvulus). Projectile vomiting at 2 to 8 weeks suggests pyloric stenosis. Infection outside the gut (UTI, meningitis, sepsis) often presents with vomiting.",
    nutshell: [
      "Green vomit in an infant: urgent surgical review and contrast study for malrotation and volvulus.",
      "Projectile non-bilious vomiting at 2 to 8 weeks with a hungry baby: pyloric stenosis (hypochloraemic hypokalaemic alkalosis).",
      "Effortless regurgitation in a thriving baby: physiological reflux; reassure.",
      "Always look for infection (UTI, meningitis, sepsis), raised intracranial pressure, and metabolic causes.",
      "Avoid PPIs and thickeners unless there is distress or faltering growth.",
    ],
    redFlags: ["Bilious vomiting.", "Haematemesis or blood in stool.", "Bulging fontanelle, lethargy, fever, abdominal distension, faltering growth, vomiting starting after 6 months."],
    consultantAsks: ["What is the differential of vomiting in a 3-week-old?", "Why is bilious vomiting an emergency?", "How do you manage infant reflux?"],
    sourceIds: ["nice-ng1", "nice-cks-vomiting-children"],
    sections: [
      s("causes", "Causes by type", ["- Physiological reflux and possetting: most common, peaks at 4 months, resolves by 12 months.", "- Overfeeding (especially bottle-fed).", "- Infection: gastroenteritis, UTI, meningitis, pneumonia, otitis media, sepsis, pertussis (post-tussive).", "- Surgical: pyloric stenosis, malrotation with volvulus, intussusception (3 months to 2 years), incarcerated hernia, Hirschsprung disease, duodenal or intestinal atresia (newborn), necrotising enterocolitis (preterm).", "- Neurological: raised ICP (hydrocephalus, subdural haemorrhage including non-accidental injury).", "- Metabolic and endocrine: congenital adrenal hyperplasia (salt-wasting crisis at 1 to 3 weeks), inborn errors (urea cycle, galactosaemia), renal tubular acidosis.", "- Food allergy: cow's milk protein allergy.", "- Drug toxicity and poisoning."]),
      s("gord", "Gastro-oesophageal reflux", ["- Effortless regurgitation after feeds in a thriving baby is normal (GOR).", "- GORD: reflux causing complications (distress, faltering growth, oesophagitis, aspiration, apnoea, Sandifer posturing).", "- Management (NICE NG1): reassurance; review feeding (avoid overfeeding, smaller more frequent feeds); trial of thickened formula or alginate for 1 to 2 weeks; PPI or H2 blocker for 4 weeks only if unexplained feeding difficulty, distressed behaviour or faltering growth with suspected oesophagitis; consider cow's milk protein allergy; do not position prone to sleep."]),
      s("surgical", "Key surgical causes", ["- Malrotation with midgut volvulus: bilious vomiting, often in the first month; abdominal distension and bloody stools are late signs of ischaemia; upper GI contrast shows duodenojejunal flexure malposition or 'corkscrew'; emergency Ladd's procedure.", "- Pyloric stenosis: 2 to 8 weeks, boys, first-born, projectile vomiting after feeds, hungry baby, visible peristalsis, olive-shaped mass in the right upper quadrant during a test feed; ultrasound confirms; correct alkalosis and hypokalaemia with fluids before pyloromyotomy.", "- Intussusception: paroxysmal inconsolable crying with pallor and drawing up legs, vomiting (may become bilious), red currant jelly stool, sausage-shaped mass; ultrasound 'target sign'; air enema reduction or surgery.", "- Hirschsprung disease: delayed meconium beyond 48 hours, distension, bilious vomiting, enterocolitis."]),
      s("assessment", "Assessment", ["- History: onset, frequency, volume, colour (bilious, bloody), projectile, relation to feeds, stools, fever, feeding volume, weight gain, irritability, family history.", "- Examination: hydration, growth, fontanelle, abdominal distension or mass, hernial orifices, genitalia (CAH), signs of infection, bruising.", "- Investigations as indicated: urine microscopy and culture, blood gas with electrolytes and chloride, glucose, FBC, CRP, blood culture, LP, abdominal ultrasound, contrast study, cranial imaging."]),
      s("management", "Management", ["- Treat dehydration (oral rehydration if mild; IV if shocked or surgical).", "- Bilious vomiting: nil by mouth, NG tube on free drainage, IV fluids, urgent surgical referral.", "- Treat the cause (antibiotics for UTI or sepsis, surgery for obstruction, hydrocortisone and fluids for adrenal crisis).", "- Reassure parents about physiological reflux, with clear safety-netting advice."]),
    ],
  }),

  a({
    slug: "childhood-rashes",
    title: "Childhood rashes",
    subject: "paediatrics",
    aliases: ["viral exanthems", "measles", "chickenpox", "hand foot and mouth disease", "roseola", "scarlet fever", "slapped cheek", "rash with fever in children"],
    summary: "Rashes in children are mostly viral and self-limiting, but some indicate serious illness. A non-blanching rash with fever is meningococcal sepsis until proven otherwise. Recognising classic exanthems (measles, chickenpox, rubella, roseola, slapped cheek, hand-foot-and-mouth, scarlet fever) and Kawasaki disease guides isolation, treatment and public health action.",
    nutshell: [
      "Non-blanching petechial or purpuric rash with fever: give IM or IV benzylpenicillin or ceftriaxone immediately (meningococcal sepsis).",
      "Measles: prodrome of cough, coryza, conjunctivitis and Koplik spots, then a maculopapular rash spreading from head down; give vitamin A; notify.",
      "Chickenpox: crops of vesicles at different stages; aciclovir for at-risk children; avoid NSAIDs.",
      "Scarlet fever: sandpaper rash, strawberry tongue, circumoral pallor; treat with penicillin.",
      "Fever for 5 or more days with rash, conjunctivitis, red lips, swollen hands and lymph nodes: Kawasaki disease.",
    ],
    redFlags: ["Non-blanching rash with fever.", "Mucosal involvement and skin peeling (Stevens-Johnson syndrome, toxic epidermal necrolysis).", "Bruising pattern suggesting abuse."],
    consultantAsks: ["How do you differentiate common viral exanthems?", "How do you manage a child with fever and petechiae?", "What are the complications of measles?"],
    sourceIds: ["nice-ng143", "who-measles-2017", "nice-ng240"],
    sections: [
      s("approach", "Approach", ["- Morphology: macular, papular, vesicular, petechial or purpuric, urticarial; blanching or not (glass test).", "- Distribution and progression; mucosal involvement; associated fever, systemic illness.", "- Vaccination history, contacts, travel, drug exposure.", "- Assess for sepsis (NICE traffic light system for fever in under 5s)."]),
      s("viral", "Classic viral exanthems", ["- Measles (rubeola): 10 to 14 day incubation; fever, cough, coryza, conjunctivitis, Koplik spots on buccal mucosa, then maculopapular rash starting behind ears and spreading downward over 3 days; complications include otitis media, pneumonia, diarrhoea, encephalitis, SSPE years later, and death in malnourished children; vitamin A 2 doses; isolate 4 days after rash onset; notifiable; prevented by MMR.", "- Rubella: mild, pink maculopapular rash, postauricular and suboccipital lymphadenopathy, arthralgia in adolescents; danger in pregnancy.", "- Roseola infantum (HHV-6): 6 months to 2 years, 3 days high fever then rash appears as fever settles; febrile seizures.", "- Erythema infectiosum (parvovirus B19, 'slapped cheek'): bright red cheeks, then lacy reticular rash on limbs; aplastic crisis in haemolytic anaemias; fetal hydrops.", "- Chickenpox (varicella): itchy vesicles in crops on trunk, face and scalp, all stages together; infectious until all lesions crusted; complications include secondary bacterial infection (group A strep, necrotising fasciitis), pneumonia, cerebellar ataxia; aciclovir for neonates, immunocompromised, adolescents with severe disease.", "- Hand, foot and mouth disease (Coxsackie A16, enterovirus 71): oral ulcers, vesicles on palms and soles; EV71 may cause encephalitis.", "- Infectious mononucleosis: rash after amoxicillin."]),
      s("bacterial", "Bacterial and other rashes", ["- Meningococcal sepsis: petechiae progressing to purpura, fever, cold peripheries; pre-hospital benzylpenicillin, then ceftriaxone, fluids, PICU.", "- Scarlet fever (group A strep): sore throat, fever, fine sandpaper rash in skin folds (Pastia lines), strawberry tongue, flushed face with circumoral pallor, desquamation; penicillin V for 10 days; notifiable in some countries.", "- Staphylococcal scalded skin syndrome: tender erythema with flaccid blisters, Nikolsky sign positive, mucosa spared; IV flucloxacillin.", "- Impetigo: honey-crusted lesions; topical or oral antibiotics.", "- Kawasaki disease: see the dedicated article; IVIG and aspirin to prevent coronary aneurysm.", "- Dengue: flushing then convalescent rash.", "- Drug reactions: urticaria, morbilliform rash, Stevens-Johnson syndrome.", "- Henoch-Schönlein purpura: palpable purpura on buttocks and legs with normal platelets.", "- ITP: petechiae in a well child with low platelets; leukaemia if systemically unwell."]),
      s("compare", "Telling them apart", ["- Fever first, then rash as fever falls: roseola.", "- Rash with the 3 Cs and Koplik spots, child unwell: measles.", "- Vesicles in different stages, itchy, central: chickenpox; vesicles on palms, soles and mouth: hand, foot and mouth disease.", "- Red cheeks then lacy limb rash, child well: parvovirus B19.", "- Sandpaper rash with sore throat and strawberry tongue: scarlet fever.", "- Fever 5 days or more with red eyes, lips and hands, child miserable: Kawasaki disease.", "- Non-blanching spots in an unwell child: meningococcal sepsis; in a well child: ITP, HSP (legs and buttocks), or petechiae above the nipple line after coughing or vomiting."]),
      s("management", "Management and public health", ["- Most viral exanthems: supportive care, paracetamol, fluids, exclusion from school until no longer infectious.", "- Vaccination prevents measles, rubella, varicella (where used); Sri Lanka's schedule includes MMR at 9 months and 3 years.", "- Notify measles, rubella, chickenpox (in some contexts) and meningococcal disease to the MOH; contact tracing, prophylaxis (rifampicin or ciprofloxacin for meningococcal contacts).", "- Advise parents on danger signs: non-blanching rash, drowsiness, poor feeding, breathing difficulty."]),
    ],
  }),

  a({
    slug: "paediatric-poisoning",
    title: "Paediatric poisoning",
    subject: "paediatrics",
    aliases: ["accidental ingestion in children", "childhood poisoning", "kerosene ingestion children", "iron poisoning children", "button battery ingestion"],
    summary: "Accidental poisoning is common in children aged 1 to 5, usually household products, medicines, kerosene and plants, and usually small amounts. Adolescents more often take intentional overdoses. Some small ingestions can kill a toddler ('one pill can kill'). Prevention through safe storage is key.",
    nutshell: [
      "Assess ABCDE, glucose, and what, how much, when; assume the maximum possible dose.",
      "Do not induce vomiting; activated charcoal only within 1 hour for toxic, adsorbable substances in a child with a protected airway.",
      "Kerosene: risk is aspiration pneumonitis, not systemic toxicity; never induce vomiting.",
      "'One pill can kill': calcium channel blockers, beta-blockers, sulfonylureas, tricyclics, opioids, camphor, methyl salicylate, clonidine.",
      "Button batteries in the oesophagus need removal within 2 hours.",
    ],
    redFlags: ["Reduced consciousness, seizures, arrhythmias.", "Button battery or magnets ingested.", "Repeated poisoning or inconsistent history: consider neglect, abuse or fabricated illness."],
    consultantAsks: ["What substances are dangerous to toddlers in small doses?", "How do you manage kerosene ingestion?", "When is activated charcoal used?"],
    sourceIds: ["who-child-injury-2008", "who-pocketbook-2013"],
    sections: [
      s("epidemiology", "Epidemiology", ["- Peak at 1 to 5 years, exploring and putting things in the mouth; most exposures cause little harm.", "- Common agents in Sri Lanka: kerosene, paracetamol and other household medicines, organophosphate and other pesticides, cleaning products (bleach, corrosives), plants such as yellow oleander and Gloriosa superba, mothballs (naphthalene, which causes haemolysis in G6PD deficiency).", "- Adolescents: deliberate self-poisoning with paracetamol, pesticides, plant seeds; always do a psychosocial assessment."]),
      s("assessment", "Assessment", ["- History: substance (bring the container), amount (count tablets, measure the volume left), time, symptoms, co-ingestants, previous episodes, who was supervising.", "- Toxidromes: anticholinergic, cholinergic (organophosphate), sympathomimetic, opioid, sedative-hypnotic.", "- Examination: ABCDE, glucose, pupils, temperature, skin, smell (kerosene), burns in mouth (corrosives).", "- Investigations: glucose, electrolytes, blood gas, paracetamol and salicylate levels where relevant, ECG (QRS and QT), specific drug levels (iron, lithium), chest X-ray (kerosene, after 6 hours if symptomatic), X-ray for radiopaque objects (batteries, iron tablets)."]),
      s("management", "General management", ["- Resuscitation and supportive care.", "- Decontamination: no emesis induction; activated charcoal 1 g/kg within 1 hour for toxic, adsorbable ingestions if airway protected (not for iron, lithium, alcohols, hydrocarbons, corrosives); whole bowel irrigation for iron or sustained-release preparations in selected cases.", "- Antidotes: naloxone (opioids), N-acetylcysteine (paracetamol), atropine and oxime (organophosphates), desferrioxamine (iron), octreotide and glucose (sulfonylureas), sodium bicarbonate (tricyclics), digoxin Fab (oleander and digoxin, where available), flumazenil (rarely).", "- Observe for at least 4 to 6 hours (longer for sustained-release, sulfonylureas, calcium channel blockers).", "- Contact the National Poisons Information Centre (Colombo) for advice."]),
      s("specific", "Specific poisons", ["- Kerosene and hydrocarbons: cough, choking, tachypnoea, wheeze, fever; oxygen, supportive care, avoid emesis or gastric lavage; antibiotics not routine; observe at least 6 hours.", "- Iron: GI phase (vomiting, bloody diarrhoea), latent phase, then shock, metabolic acidosis and liver failure; more than 60 mg/kg elemental iron is serious; serum iron at 4 hours; desferrioxamine.", "- Paracetamol: N-acetylcysteine per treatment nomogram for single acute ingestion; staggered ingestion treated empirically.", "- Corrosives: no neutralisation or emesis; airway assessment; endoscopy within 12 to 24 hours.", "- Button batteries: chest X-ray (double-ring halo); urgent endoscopic removal if oesophageal; honey en route (over 1 year) can reduce injury.", "- Organophosphates: atropine titrated to dry chest, heart rate over 80, pupils no longer pinpoint."]),
      s("prevention", "Prevention", ["- Child-resistant packaging, storing medicines and chemicals locked and out of reach, original containers (never kerosene in soft drink bottles), safe disposal.", "- Supervision and education through public health midwives and schools.", "- Consider safeguarding when ingestions are repeated or suspicious."]),
    ],
  }),
];

export const moreLPaedsBDeep: Record<string, ArticleSection[]> = Object.fromEntries(moreLPaedsBArticles.map((x) => [x.slug, x.sections]));
