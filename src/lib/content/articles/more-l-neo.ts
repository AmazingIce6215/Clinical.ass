import type { Article, ArticleSection } from "../types";

const checked = { status: "author-checked", checkedAt: "2026-12-16", by: "Orizon editorial" } as const;

type Brief = Omit<Article, "calculators" | "review"> & { calculators?: string[] };
const a = (b: Brief): Article => ({ calculators: [], review: checked, ...b });
const s = (id: string, heading: string, body: string[]): ArticleSection => ({ id, heading, body });

/** Neonatology and early childhood, written in full. */
export const moreLNeoArticles: Article[] = [
  a({
    slug: "respiratory-distress-in-the-newborn",
    title: "Respiratory distress in the newborn",
    subject: "paediatrics",
    aliases: ["RDS", "hyaline membrane disease", "transient tachypnoea of the newborn", "TTN", "meconium aspiration", "surfactant deficiency"],
    summary: "Tachypnoea, grunting, recession, nasal flaring or cyanosis in a newborn. The common causes are transient tachypnoea (term, caesarean), surfactant-deficient respiratory distress syndrome (preterm), meconium aspiration, pneumonia or sepsis, and pneumothorax. Support breathing (CPAP, surfactant), treat infection, and look for cardiac and surgical causes.",
    nutshell: [
      "Signs: rate over 60/min, grunting, intercostal and subcostal recession, nasal flaring, cyanosis.",
      "Preterm baby: think RDS; term after caesarean: think TTN; meconium-stained liquor: meconium aspiration.",
      "Always consider sepsis (group B streptococcus) and start antibiotics if in doubt.",
      "RDS: antenatal steroids prevent it; treat with CPAP and early surfactant.",
      "Do not forget pneumothorax, congenital heart disease, diaphragmatic hernia and oesophageal atresia.",
    ],
    redFlags: ["Apnoea or bradycardia.", "Cyanosis not improving with oxygen: congenital heart disease (do a hyperoxia test or echo).", "Scaphoid abdomen with bowel sounds in the chest: diaphragmatic hernia."],
    consultantAsks: ["What is the differential of respiratory distress in a newborn?", "How does RDS differ from TTN?", "Why give antenatal steroids?"],
    sourceIds: ["sweet-rds-2022", "who-preterm-2022", "nice-ng195"],
    sections: [
      s("causes", "Causes", ["- Pulmonary: transient tachypnoea of the newborn (delayed clearance of lung fluid), respiratory distress syndrome (surfactant deficiency), meconium aspiration syndrome, congenital pneumonia, pneumothorax, persistent pulmonary hypertension of the newborn (PPHN), pulmonary hypoplasia.", "- Infection: early-onset sepsis (GBS, E. coli).", "- Cardiac: cyanotic congenital heart disease, heart failure from left-sided obstructive lesions.", "- Surgical: congenital diaphragmatic hernia, tracheo-oesophageal fistula, choanal atresia.", "- Other: hypothermia, hypoglycaemia, anaemia or polycythaemia, metabolic acidosis, neonatal abstinence, birth asphyxia."]),
      s("rds", "Respiratory distress syndrome", ["- Pathophysiology: insufficient surfactant (made by type II pneumocytes from about 24 weeks, adequate by about 35 weeks) means alveoli collapse at end-expiration, causing atelectasis, V/Q mismatch and hypoxia.", "- Risk factors: prematurity (inversely related to gestation), maternal diabetes, male sex, caesarean section without labour, second twin, perinatal asphyxia.", "- Clinical: distress within the first 4 hours, worsening over 48 to 72 hours, then improving as surfactant production increases.", "- Chest X-ray: diffuse ground-glass ('reticulogranular') appearance with air bronchograms, low volumes; severe cases 'white-out'."]),
      s("other-conditions", "Other key conditions", ["- Transient tachypnoea: term or near-term, often after elective caesarean; mild tachypnoea resolving within 24 to 72 hours; X-ray shows fluid in the fissures and hyperinflation.", "- Meconium aspiration: term or post-term babies with fetal distress; meconium causes airway obstruction, chemical pneumonitis and surfactant inactivation; X-ray shows patchy infiltrates and hyperinflation; risk of PPHN and pneumothorax.", "- Congenital pneumonia: maternal fever, prolonged rupture of membranes, chorioamnionitis; X-ray may resemble RDS.", "- Pneumothorax: sudden deterioration, asymmetric chest movement; transillumination; needle decompression if tension."]),
      s("assessment", "Assessment and investigations", ["- History: gestation, antenatal steroids, maternal infection risk (GBS, fever, prolonged rupture), meconium, mode of delivery, maternal diabetes.", "- Examination: respiratory effort (Silverman-Andersen score), colour, heart sounds and femoral pulses, abdomen, temperature.", "- Pre- and post-ductal oxygen saturations (right hand and foot).", "- Blood gas, glucose, FBC, CRP, blood culture.", "- Chest X-ray; echocardiography if cardiac disease or PPHN suspected."]),
      s("management", "Management", ["- Prevention: antenatal corticosteroids (betamethasone or dexamethasone) for threatened preterm birth before 34 to 35 weeks; magnesium sulfate for neuroprotection before 32 weeks.", "- Stabilisation: thermal care, gentle airway support, start CPAP from birth in preterm babies with distress.", "- Surfactant: for RDS with rising oxygen needs (for example FiO2 above 0.30 on CPAP), preferably by less-invasive technique (LISA) through a thin catheter.", "- Oxygen titrated to saturations of 90 to 94% in preterm babies (avoid hyperoxia: retinopathy of prematurity).", "- Mechanical ventilation if CPAP fails (apnoea, acidosis, rising oxygen).", "- Antibiotics (benzylpenicillin and gentamicin) until infection excluded.", "- Fluids, nutrition, glucose monitoring, caffeine for apnoea of prematurity."]),
      s("complications", "Complications", ["- Pneumothorax and air leak, bronchopulmonary dysplasia (oxygen need at 36 weeks corrected), patent ductus arteriosus, intraventricular haemorrhage, retinopathy of prematurity, necrotising enterocolitis, nosocomial infection."]),
    ],
  }),

  a({
    slug: "hypoxic-ischaemic-encephalopathy",
    title: "Hypoxic-ischaemic encephalopathy",
    subject: "paediatrics",
    aliases: ["HIE", "birth asphyxia", "neonatal encephalopathy", "therapeutic hypothermia", "Sarnat staging", "cooling"],
    summary: "Brain injury in a term or near-term baby from reduced oxygen and blood flow around birth. Babies have low Apgars, acidosis and encephalopathy (altered tone, consciousness, seizures). Therapeutic hypothermia started within 6 hours for moderate to severe HIE reduces death and disability.",
    nutshell: [
      "Suspect after a sentinel event (abruption, cord prolapse, uterine rupture, shoulder dystocia) with a depressed baby.",
      "Evidence: low Apgar, need for resuscitation at 10 minutes, cord or early pH below 7.0 or base deficit 16 or more.",
      "Grade with Sarnat stages: mild, moderate, severe.",
      "Cool to 33.5°C for 72 hours if moderate or severe, starting within 6 hours.",
      "Supportive care: ventilation, avoid hypoglycaemia and hyperthermia, treat seizures, monitor multi-organ dysfunction.",
    ],
    redFlags: ["Seizures in the first 24 hours.", "Hypotension, oliguria and raised liver enzymes (multi-organ failure).", "Apnoea and absent reflexes (severe HIE)."],
    consultantAsks: ["What are the criteria for therapeutic hypothermia?", "Describe Sarnat staging.", "What is the prognosis of HIE?"],
    sourceIds: ["bapm-tc-2020", "who-newborn-resus-2012"],
    sections: [
      s("pathophysiology", "Pathophysiology", ["- Primary energy failure during the insult (loss of ATP, cytotoxic oedema).", "- A latent period of about 6 hours follows, then secondary energy failure over 6 to 72 hours from excitotoxicity, free radicals, inflammation and apoptosis.", "- Cooling during the latent phase reduces secondary injury.", "- Injury patterns: basal ganglia and thalamus (acute profound insult) or watershed cortex and white matter (prolonged partial insult)."]),
      s("aetiology", "Causes", ["- Maternal: hypotension, cardiac arrest, severe pre-eclampsia, eclampsia.", "- Placental: abruption, placental insufficiency.", "- Cord: prolapse, true knot, tight nuchal cord.", "- Uterine rupture, prolonged or obstructed labour, shoulder dystocia.", "- Fetal: anaemia (fetomaternal haemorrhage), infection.", "- Inadequate neonatal resuscitation."]),
      s("clinical-features", "Clinical features and staging", ["- Sarnat stage 1 (mild): hyperalert, irritable, normal or increased tone, dilated pupils, no seizures, lasts under 24 hours, good prognosis.", "- Stage 2 (moderate): lethargy, hypotonia, weak suck, constricted pupils, bradycardia, seizures common.", "- Stage 3 (severe): stupor or coma, flaccid, absent reflexes, apnoea, prolonged seizures, high mortality.", "- Multi-organ involvement: kidneys (AKI), heart (myocardial dysfunction), liver, gut (NEC), coagulopathy, SIADH, hypoglycaemia, PPHN."]),
      s("investigations", "Investigations", ["- Cord and early blood gases, lactate.", "- Glucose, electrolytes, calcium, magnesium, kidney and liver tests, coagulation, FBC, blood culture.", "- Amplitude-integrated EEG (aEEG) for background and seizures; full EEG.", "- Cranial ultrasound; MRI with diffusion between days 4 and 14 gives the best prognostic information."]),
      s("management", "Management", ["- Resuscitate per newborn life support; avoid hyperoxia and hyperthermia.", "- Therapeutic hypothermia criteria (BAPM): 36 weeks or more, and evidence of asphyxia (Apgar 5 or less at 10 minutes, ongoing resuscitation at 10 minutes, or pH under 7.0 or base deficit 16 or more within 60 minutes), and moderate or severe encephalopathy, started within 6 hours.", "- Whole-body cooling to 33 to 34°C for 72 hours, then slow rewarming 0.5°C per hour; passive cooling while arranging transfer.", "- Supportive: ventilation, fluid restriction initially, inotropes, glucose 2.6 mmol/L or more, treat seizures (phenobarbital first line), correct coagulopathy.", "- Where cooling is not available (many low-resource settings), focus on good supportive care; cooling without intensive care facilities is not recommended.", "- Communicate honestly with parents."]),
      s("prognosis", "Prognosis", ["Mild HIE usually has a good outcome. Moderate HIE: cooling reduces death or disability (number needed to treat about 7). Severe HIE carries high mortality, and survivors often have cerebral palsy (dyskinetic or spastic quadriplegic), epilepsy, cognitive and visual impairment. Follow up development to at least 2 years."]),
    ],
  }),

  a({
    slug: "neonatal-hypoglycaemia",
    title: "Neonatal hypoglycaemia",
    subject: "paediatrics",
    aliases: ["low blood sugar newborn", "infant of diabetic mother", "hyperinsulinism"],
    summary: "Low blood glucose in a newborn that can cause brain injury. At-risk babies (preterm, small, infants of diabetic mothers, cold or septic babies) need early feeding and glucose monitoring. Treat with feeding, buccal dextrose gel, or IV dextrose, and investigate persistent or severe cases.",
    nutshell: [
      "Operational threshold: glucose below 2.6 mmol/L in at-risk babies (treat lower values urgently, below 1.0 mmol/L is an emergency).",
      "At risk: preterm, small for gestational age, infant of diabetic mother, maternal beta-blockers, hypothermia, sepsis, asphyxia.",
      "Symptoms: jitteriness, poor feeding, lethargy, hypotonia, apnoea, seizures; many babies are asymptomatic.",
      "Treat: feed early (breast), dextrose gel 40% 200 mg/kg, IV 10% dextrose 2 mL/kg bolus then infusion if severe or persistent.",
      "Persistent need above 8 mg/kg/min suggests hyperinsulinism: send a 'hypoglycaemia screen' while low.",
    ],
    redFlags: ["Seizures or reduced consciousness.", "Hypoglycaemia beyond 48 hours or recurring.", "Glucose need above 8 mg/kg/min."],
    consultantAsks: ["Which babies need glucose monitoring?", "How do you manage a glucose of 1.8 mmol/L?", "Why are infants of diabetic mothers hypoglycaemic?"],
    sourceIds: ["bapm-hypoglycaemia-2017"],
    sections: [
      s("physiology", "Physiology", ["After the cord is cut, glucose falls over the first 1 to 2 hours, then rises as glycogenolysis, gluconeogenesis and feeding take over. Healthy term babies tolerate low values with ketone use (transitional hypoglycaemia). Babies with hyperinsulinism cannot make ketones, so they are at greater risk of brain injury."]),
      s("aetiology", "Causes", ["- Reduced stores: prematurity, intrauterine growth restriction, small for gestational age.", "- Increased use: hypothermia, sepsis, asphyxia, respiratory distress, polycythaemia.", "- Hyperinsulinism: infant of diabetic mother (fetal hyperinsulinaemia from maternal hyperglycaemia), Beckwith-Wiedemann syndrome, congenital hyperinsulinism, maternal beta-blockers (labetalol).", "- Endocrine: hypopituitarism (with micropenis, midline defects, prolonged jaundice), adrenal insufficiency (CAH).", "- Inborn errors of metabolism: glycogen storage disease, fatty acid oxidation defects, galactosaemia."]),
      s("clinical-features", "Clinical features", ["- Often none.", "- Jitteriness, irritability, high-pitched cry, poor feeding, hypothermia, sweating, tachypnoea.", "- Hypotonia, lethargy, apnoea, cyanosis, seizures and coma in severe cases.", "- Always check glucose in an unwell neonate."]),
      s("management", "Management (BAPM framework)", ["- Prevention in at-risk babies: skin-to-skin, keep warm, feed within the first hour and every 3 hours; check pre-feed glucose before the second feed (2 to 4 hours of age).", "- Glucose 1.0 to 1.9 mmol/L without symptoms: buccal dextrose gel 40% (200 mg/kg), feed, recheck; escalate if persistent.", "- Glucose 2.0 to 2.5 mmol/L: support feeding, recheck before the next feed.", "- Glucose below 1.0 mmol/L at any time, or symptoms (seizures, reduced consciousness): IV 10% dextrose 2 mL/kg bolus then infusion 60 to 90 mL/kg/day (4 to 6 mg/kg/min), increasing as needed; admit to neonatal unit.", "- Glucagon or diazoxide for hyperinsulinism; hydrocortisone if adrenal insufficiency.", "- Use laboratory-validated or blood-gas glucose measurement; handheld strips are less accurate at low values."]),
      s("investigations", "Investigating persistent hypoglycaemia", ["- Critical sample taken while glucose is below 2.6 mmol/L: glucose, insulin, C-peptide, beta-hydroxybutyrate, free fatty acids, cortisol, growth hormone, lactate, ammonia, acylcarnitine profile, urine organic acids.", "- Low ketones with detectable insulin indicates hyperinsulinism."]),
    ],
  }),

  a({
    slug: "breastfeeding",
    title: "Breastfeeding",
    subject: "paediatrics",
    aliases: ["lactation", "exclusive breastfeeding", "latch", "mastitis", "breast milk", "Baby-Friendly Hospital Initiative"],
    summary: "Exclusive breastfeeding for 6 months and continued breastfeeding to 2 years or beyond is recommended by WHO. It protects babies against infection, malnutrition and sudden infant death, and protects mothers against breast and ovarian cancer. Good positioning and attachment solve most problems.",
    nutshell: [
      "Start within the first hour, with skin-to-skin contact; feed on demand (8 to 12 times a day).",
      "Good attachment: mouth wide open, chin touching the breast, more areola visible above than below, slow deep sucks.",
      "Signs of adequate intake: 6 or more wet nappies a day after day 5, weight regained by 2 weeks, contented baby.",
      "Common problems: sore nipples, engorgement, blocked duct, mastitis, perceived low supply.",
      "Few true contraindications: galactosaemia, some drugs (cytotoxics, radioactive iodine), and HIV where safe alternatives exist.",
    ],
    redFlags: ["Weight loss over 10% of birth weight, jaundice, or few wet nappies (poor intake).", "Breast abscess.", "Lethargic baby who does not wake to feed."],
    consultantAsks: ["What are the benefits of breastfeeding?", "How do you assess attachment?", "How do you manage mastitis?"],
    sourceIds: ["who-breastfeeding-2017", "who-iycf-2023", "nice-ng194"],
    sections: [
      s("physiology", "Physiology", ["- Prolactin (anterior pituitary) drives milk production; production depends on frequent, effective removal of milk.", "- Oxytocin (posterior pituitary) causes the let-down reflex; stress and pain inhibit it.", "- Colostrum (first days) is rich in IgA, white cells and protein; mature milk from about 2 weeks.", "- Foremilk is watery; hindmilk is fat-rich, so let the baby finish one breast first."]),
      s("benefits", "Benefits", ["- Baby: fewer gastrointestinal and respiratory infections, otitis media, necrotising enterocolitis in preterm babies, lower sudden infant death risk, lower later obesity and type 2 diabetes risk, better cognitive outcomes.", "- Mother: lactational amenorrhoea, faster uterine involution, less breast and ovarian cancer, less type 2 diabetes.", "- Economy and bonding: free, safe, always available; important where clean water is limited."]),
      s("technique", "Positioning and attachment", ["- Positioning: baby's head and body in line, close, facing the breast, nose opposite nipple, whole body supported.", "- Attachment: mouth wide, lower lip turned out, chin touching breast, more areola above the mouth.", "- Effective suckling: slow deep sucks with pauses, audible swallowing, no pain.", "- Cradle, cross-cradle, football (rugby) hold and lying down positions; useful after caesarean."]),
      s("problems", "Common problems", ["- Sore or cracked nipples: almost always poor attachment; correct technique, apply expressed milk.", "- Engorgement: frequent feeding, hand express before latch, cold compresses.", "- Blocked duct: tender lump; continue feeding, massage.", "- Mastitis: painful red wedge-shaped area with fever; continue breastfeeding or expressing, analgesia; flucloxacillin (or erythromycin) if symptoms persist beyond 12 to 24 hours or the woman is unwell.", "- Breast abscess: ultrasound, aspiration or drainage; feed from the other side.", "- Perceived insufficient milk: assess weight and output; increase frequency; avoid unnecessary formula top-ups.", "- Tongue-tie: frenotomy if causing feeding difficulty."]),
      s("contraindications", "Contraindications and special situations", ["- Baby: classic galactosaemia; PKU allows partial breastfeeding with special formula.", "- Mother: HIV (WHO recommends breastfeeding with antiretroviral therapy where formula is unsafe; follow national policy), untreated active TB until 2 weeks of treatment (express milk), HTLV-1, some drugs (chemotherapy, radioisotopes, amiodarone), herpes lesions on the breast.", "- Most medicines are compatible; check a lactation database.", "- Hepatitis B is not a contraindication if the baby is immunised.", "- Expressed milk can be stored in a fridge for up to 5 days and frozen for up to 6 months."]),
      s("support", "Support and policy", ["- Baby-Friendly Hospital Initiative 'Ten Steps' (WHO and UNICEF).", "- International Code of Marketing of Breast-milk Substitutes.", "- Sri Lanka has high exclusive breastfeeding rates supported by public health midwives and maternity leave policies.", "- Complementary foods are introduced at 6 months while breastfeeding continues."]),
    ],
  }),

  a({
    slug: "newborn-examination",
    title: "Newborn examination",
    subject: "paediatrics",
    aliases: ["neonatal examination", "baby check", "NIPE", "developmental dysplasia of the hip", "red reflex", "Barlow and Ortolani"],
    summary: "A systematic head-to-toe examination within 72 hours of birth to detect congenital anomalies and problems needing early treatment: heart disease, hip dysplasia, eye abnormalities (cataract), undescended testes, and others. It is also a chance to reassure parents and give health advice.",
    nutshell: [
      "Review maternal, pregnancy, birth and family history first.",
      "Measure weight, length and head circumference and plot them.",
      "Four screening elements: eyes (red reflex), heart (murmurs, femoral pulses, saturations), hips (Barlow, Ortolani), testes.",
      "Look for dysmorphism, cleft palate (look and feel), spinal defects, anal patency, and jaundice.",
      "Give advice on feeding, safe sleep, cord care, jaundice and when to seek help.",
    ],
    redFlags: ["Absent red reflex (cataract, retinoblastoma).", "Weak or absent femoral pulses (coarctation).", "Bilious vomiting or no meconium by 24 to 48 hours."],
    consultantAsks: ["Walk me through the newborn examination.", "How do you test for developmental dysplasia of the hip?", "What does an absent red reflex mean?"],
    sourceIds: ["nice-ng194", "who-imci-2014"],
    sections: [
      s("preparation", "Preparation and history", ["- Introduce, get consent, warm room, wash hands, baby undressed in a warm environment.", "- Maternal history: age, illnesses (diabetes, thyroid, infections), drugs, blood group, serology (HIV, syphilis, hepatitis B).", "- Antenatal scans, gestation, mode of delivery, rupture of membranes, resuscitation, Apgars, birth weight.", "- Family history of hip dysplasia, deafness, cataract, heart disease; breech presentation (hip risk).", "- Feeding, passage of urine and meconium."]),
      s("general", "General inspection and measurements", ["- Colour (pallor, cyanosis, jaundice, plethora), posture and tone, activity, cry, breathing pattern, dysmorphic features.", "- Weight, length, head circumference on centile charts.", "- Skin: birthmarks (Mongolian blue spots common in Asian babies, haemangiomas, port wine stain), milia, erythema toxicum (benign)."]),
      s("head-to-toe", "Head-to-toe examination", ["- Head: fontanelles and sutures, caput succedaneum (crosses sutures) versus cephalohaematoma (limited by sutures).", "- Eyes: red reflex with ophthalmoscope, conjunctivitis.", "- Ears: position, tags, pits; mouth: look and feel palate for clefts; tongue-tie.", "- Neck and clavicles (fracture after shoulder dystocia).", "- Chest: respiratory rate, effort; heart rate and murmurs, apex.", "- Abdomen: masses, organomegaly, umbilical cord (2 arteries, 1 vein), hernias.", "- Genitalia: testes descended, hypospadias, ambiguous genitalia; female discharge or bleeding (normal withdrawal), anus patent and positioned.", "- Femoral pulses.", "- Limbs: digits, palmar creases, talipes (positional versus structural), brachial plexus injury (Erb's palsy).", "- Hips: Barlow (adduct and push posteriorly to dislocate) and Ortolani (abduct to relocate with a clunk).", "- Back: spine, sacral dimple or tuft (spina bifida occulta).", "- Neurology: tone, posture, reflexes (Moro, grasp, suck, rooting)."]),
      s("screening", "Screening and follow-up", ["- Pulse oximetry screening for critical congenital heart disease where available (right hand and foot, 95% or more and difference of 2% or less).", "- Hip ultrasound for abnormal examination or risk factors (breech, family history).", "- Hearing screening, newborn blood spot (where available: congenital hypothyroidism is screened in Sri Lanka).", "- Vitamin K given at birth, BCG and hepatitis B vaccine per schedule.", "- Child Health Development Record (Sri Lanka) completed; follow-up with the public health midwife."]),
      s("advice", "Advice to parents", ["- Feeding: exclusive breastfeeding, signs of adequate intake.", "- Safe sleep: on the back, own cot, smoke-free home.", "- Cord care: keep clean and dry.", "- Jaundice: seek review if within 24 hours, spreading or the baby is sleepy.", "- Danger signs (IMCI): not feeding, convulsions, fast breathing, chest indrawing, fever or low temperature, reduced movement."]),
    ],
  }),

  a({
    slug: "congenital-infections",
    title: "Congenital infections",
    subject: "paediatrics",
    aliases: ["TORCH", "congenital rubella", "congenital CMV", "congenital syphilis", "congenital toxoplasmosis", "congenital Zika"],
    summary: "Infections passed from mother to fetus during pregnancy (TORCH: toxoplasmosis, other such as syphilis, varicella, parvovirus, Zika and HIV, rubella, cytomegalovirus, herpes simplex). They cause growth restriction, microcephaly, hearing loss, eye disease, hepatosplenomegaly and rash. Antenatal screening and vaccination prevent many of them.",
    nutshell: [
      "Common features: IUGR, microcephaly, hepatosplenomegaly, jaundice, petechial or 'blueberry muffin' rash, thrombocytopenia.",
      "CMV is the commonest cause of congenital sensorineural hearing loss.",
      "Rubella: cataract, deafness, PDA or pulmonary stenosis; prevented by MR vaccination.",
      "Syphilis: snuffles, rash on palms and soles, hepatosplenomegaly, bone lesions; screen every mother and treat with penicillin.",
      "Toxoplasmosis: chorioretinitis, hydrocephalus, intracranial calcification.",
    ],
    redFlags: ["Neonatal herpes simplex: vesicles, seizures or sepsis-like illness, needs IV aciclovir.", "Failed hearing screen with microcephaly."],
    consultantAsks: ["What is congenital rubella syndrome?", "How is congenital syphilis prevented?", "Which congenital infection causes periventricular calcification?"],
    sourceIds: ["who-syphilis-2017", "who-anc-2016", "who-immunization-schedule"],
    sections: [
      s("principles", "General principles", ["- Transmission: transplacental (most), during delivery (HSV, HIV, hepatitis B, GBS) or breast milk (HIV, CMV).", "- Timing matters: first-trimester infection causes structural defects (rubella), later infection causes organ inflammation.", "- Many babies are asymptomatic at birth but develop late hearing loss or learning disability (CMV, toxoplasmosis).", "- Diagnosis: IgM in the baby, PCR of urine or saliva (CMV within 3 weeks), maternal serology, placental examination, imaging."]),
      s("cmv", "Cytomegalovirus", ["- Most common congenital infection worldwide; primary or recurrent maternal infection.", "- Features: IUGR, microcephaly, periventricular calcification, chorioretinitis, hepatosplenomegaly, petechiae, sensorineural hearing loss (may be progressive).", "- Diagnosis: urine or saliva PCR in the first 3 weeks of life.", "- Treatment: oral valganciclovir for 6 months in symptomatic babies started within the first month improves hearing and developmental outcomes; hearing follow-up."]),
      s("rubella", "Rubella", ["- Risk greatest in the first 12 weeks (up to 90% defects).", "- Classic triad: cataract, sensorineural deafness, congenital heart disease (PDA, pulmonary artery stenosis); also microcephaly, 'salt and pepper' retinopathy, blueberry muffin rash, hepatosplenomegaly.", "- Prevention: measles-rubella vaccine (Sri Lanka gives MMR in childhood and has eliminated rubella), check immunity before pregnancy; avoid vaccination during pregnancy."]),
      s("syphilis", "Syphilis", ["- Early congenital (under 2 years): rhinitis ('snuffles'), maculopapular rash including palms and soles, desquamation, hepatosplenomegaly, jaundice, osteochondritis (pseudoparalysis), lymphadenopathy, stillbirth.", "- Late congenital: Hutchinson's teeth, saddle nose, sabre shins, interstitial keratitis, deafness.", "- Prevention: screen all pregnant women at booking (Sri Lanka has validated elimination of mother-to-child transmission of syphilis and HIV); treat mother with benzathine penicillin.", "- Baby: assess with non-treponemal titres compared with the mother, examination, X-rays, CSF; treat with IV benzylpenicillin for 10 days if confirmed or probable."]),
      s("toxo-hsv-others", "Toxoplasmosis, HSV and others", ["- Toxoplasmosis: from cat faeces or undercooked meat; chorioretinitis, hydrocephalus, diffuse intracranial calcification, seizures; treat with pyrimethamine, sulfadiazine and folinic acid for 12 months.", "- Varicella: congenital varicella syndrome (limb hypoplasia, scarring, eye defects) if infected before 20 weeks; neonatal varicella if maternal rash 5 days before to 2 days after delivery (give VZIG and aciclovir).", "- Parvovirus B19: fetal anaemia and hydrops; intrauterine transfusion.", "- HSV: usually acquired at delivery; skin-eye-mouth, CNS or disseminated disease; IV aciclovir; caesarean if primary genital lesions near term.", "- Zika: severe microcephaly, brain anomalies, contractures.", "- HIV and hepatitis B: prevented by antenatal screening, maternal treatment, neonatal prophylaxis, and hepatitis B vaccine plus immunoglobulin."]),
    ],
  }),

  a({
    slug: "childhood-epilepsy",
    title: "Childhood epilepsy",
    subject: "paediatrics",
    aliases: ["epilepsy in children", "absence seizures", "infantile spasms", "West syndrome", "juvenile myoclonic epilepsy", "Rolandic epilepsy"],
    summary: "Epilepsy is a tendency to recurrent unprovoked seizures. Children have age-specific syndromes, from infantile spasms to childhood absence epilepsy and juvenile myoclonic epilepsy. Diagnosis rests on a good description (video helps), EEG supports it, and treatment choice depends on the syndrome. Many children grow out of their epilepsy.",
    nutshell: [
      "Distinguish from mimics: febrile seizures, reflex anoxic seizures, breath-holding, syncope, tics, night terrors.",
      "Classify by seizure type (focal, generalised, unknown), then epilepsy type and syndrome (ILAE 2017).",
      "Investigations: EEG after a second seizure; MRI for focal seizures, onset under 2 years, or developmental concerns.",
      "Drugs: sodium valproate for generalised epilepsies (avoid in girls who may become pregnant), lamotrigine or levetiracetam alternatives; ethosuximide for absences; carbamazepine or lamotrigine for focal.",
      "Give a rescue plan: buccal midazolam for seizures lasting 5 minutes or more.",
    ],
    redFlags: ["Infantile spasms with developmental regression: urgent EEG (hypsarrhythmia).", "Status epilepticus.", "New focal deficit or raised intracranial pressure signs."],
    consultantAsks: ["How do you distinguish absence epilepsy from daydreaming?", "What is West syndrome?", "Why avoid valproate in girls?"],
    sourceIds: ["nice-ng217", "erc-pls-2021"],
    sections: [
      s("epidemiology", "Definitions and epidemiology", ["- Epilepsy: at least two unprovoked seizures more than 24 hours apart, or one with a high recurrence risk, or an epilepsy syndrome.", "- Affects about 0.5 to 1% of children; highest incidence in the first year of life.", "- Causes (ILAE): structural (HIE, malformations, tuberous sclerosis), genetic, infectious (neurocysticercosis, post-encephalitis), metabolic, immune, unknown."]),
      s("syndromes", "Important syndromes", ["- Infantile spasms (West syndrome): onset 3 to 12 months, clusters of flexor or extensor spasms on waking, developmental regression, hypsarrhythmia on EEG; causes include tuberous sclerosis and HIE; treat urgently with prednisolone or ACTH, or vigabatrin (first line in tuberous sclerosis).", "- Childhood absence epilepsy: 4 to 10 years, many brief (seconds) staring spells with abrupt start and end, provoked by hyperventilation, 3 Hz spike-wave on EEG; ethosuximide first line; good prognosis.", "- Self-limited epilepsy with centrotemporal spikes (Rolandic): 3 to 13 years, nocturnal focal seizures with facial twitching and drooling, often no treatment needed, remits by adolescence.", "- Juvenile myoclonic epilepsy: teenagers, morning myoclonic jerks (dropping things), generalised tonic-clonic seizures, sleep deprivation and alcohol triggers, lifelong; valproate (boys), levetiracetam or lamotrigine.", "- Lennox-Gastaut syndrome: multiple seizure types including drop attacks, intellectual disability, slow spike-wave.", "- Dravet syndrome: prolonged febrile and afebrile seizures in infancy (SCN1A), avoid sodium channel blockers."]),
      s("mimics", "Differential diagnosis", ["- Febrile seizures (6 months to 5 years with fever).", "- Reflex anoxic seizures and breath-holding attacks (triggered by pain or crying).", "- Vasovagal syncope with brief jerks, cardiac arrhythmia (long QT).", "- Night terrors, tics, benign sleep myoclonus, self-gratification behaviour, daydreaming, gastro-oesophageal reflux (Sandifer syndrome), non-epileptic attack disorder."]),
      s("investigations", "Investigations", ["- Detailed witness history and smartphone video.", "- ECG in all with convulsive seizures (exclude long QT).", "- EEG (with sleep-deprivation if needed); a normal interictal EEG does not exclude epilepsy.", "- MRI brain: focal seizures, onset under 2 years, abnormal neurology, refractory epilepsy.", "- Glucose, electrolytes, calcium, metabolic and genetic tests in infants or developmental delay."]),
      s("management", "Management", ["- Start anti-seizure medication usually after a second seizure; choose by syndrome.", "- Valproate is highly effective for generalised epilepsies but is teratogenic and causes neurodevelopmental disorders; it must not be started in girls and women of childbearing potential unless other options fail and a pregnancy prevention programme is in place.", "- Monitor side effects; consider stopping after 2 seizure-free years.", "- Drug-resistant epilepsy (two failed appropriate drugs): refer for epilepsy surgery, ketogenic diet, vagus nerve stimulation.", "- Rescue: buccal midazolam or rectal diazepam for seizures of 5 minutes; status epilepticus pathway (benzodiazepine twice, then levetiracetam, phenytoin or phenobarbital).", "- Safety advice: supervision while swimming and bathing (showers preferred), heights, cycling; school care plan; address stigma, which is significant in many communities."]),
    ],
  }),
];

export const moreLNeoDeep: Record<string, ArticleSection[]> = Object.fromEntries(moreLNeoArticles.map((x) => [x.slug, x.sections]));
