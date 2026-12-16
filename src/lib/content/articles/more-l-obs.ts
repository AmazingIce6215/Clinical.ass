import type { Article, ArticleSection } from "../types";

const checked = { status: "author-checked", checkedAt: "2026-12-16", by: "Orizon editorial" } as const;

type Brief = Omit<Article, "calculators" | "review"> & { calculators?: string[] };
const a = (b: Brief): Article => ({ calculators: [], review: checked, ...b });
const s = (id: string, heading: string, body: string[]): ArticleSection => ({ id, heading, body });

/** Obstetrics, written in full. */
export const moreLObsArticles: Article[] = [
  a({
    slug: "multiple-pregnancy",
    title: "Multiple pregnancy",
    subject: "obstetrics-gynaecology",
    aliases: ["twins", "twin pregnancy", "monochorionic twins", "twin-to-twin transfusion syndrome", "chorionicity", "triplets"],
    summary: "Twin and higher-order pregnancies carry higher risks for mother and babies: preterm birth, pre-eclampsia, anaemia, fetal growth restriction and postpartum haemorrhage. Chorionicity, determined by ultrasound in the first trimester, drives risk and monitoring: monochorionic twins share a placenta and can develop twin-to-twin transfusion syndrome.",
    nutshell: [
      "Determine chorionicity at 11 to 14 weeks: lambda (twin peak) sign = dichorionic; T sign = monochorionic.",
      "Monochorionic diamniotic twins: scans every 2 weeks from 16 weeks for TTTS; monoamniotic: risk of cord entanglement.",
      "Extra care: iron and folic acid, low-dose aspirin if additional pre-eclampsia risk factors, serial growth scans.",
      "Timing of birth (NICE): dichorionic 37 weeks, monochorionic diamniotic 36 weeks, monoamniotic 32 to 33+6 weeks by caesarean.",
      "Vaginal birth is reasonable if the first twin is cephalic in uncomplicated dichorionic or MCDA twins.",
    ],
    redFlags: ["Rapid increase in abdominal size or polyhydramnios in monochorionic twins: TTTS.", "Pre-eclampsia features.", "Preterm labour."],
    consultantAsks: ["How do you determine chorionicity?", "What is twin-to-twin transfusion syndrome?", "What are the risks of multiple pregnancy?"],
    sourceIds: ["nice-ng137", "who-anc-2016"],
    sections: [
      s("types", "Types and epidemiology", ["- Dizygotic (non-identical, about two thirds): two eggs fertilised; always dichorionic diamniotic; more common with family history, older maternal age, higher parity, African ancestry, assisted reproduction.", "- Monozygotic (identical): one egg splits; timing determines placentation: within 3 days dichorionic diamniotic, days 4 to 8 monochorionic diamniotic (most), days 8 to 13 monochorionic monoamniotic, after day 13 conjoined.", "- Rate rising with IVF and older mothers."]),
      s("risks", "Maternal and fetal risks", ["- Maternal: hyperemesis, anaemia, pre-eclampsia, gestational diabetes, polyhydramnios, antepartum haemorrhage, preterm labour, caesarean birth, postpartum haemorrhage (overdistended uterus), VTE, postnatal depression.", "- Fetal: preterm birth (most important cause of morbidity), growth restriction (selective FGR), congenital anomalies, stillbirth, malpresentation, cord prolapse.", "- Monochorionic-specific: twin-to-twin transfusion syndrome (10 to 15%), twin anaemia-polycythaemia sequence, twin reversed arterial perfusion (acardiac twin), death of one twin causing injury to the survivor.", "- Monoamniotic: cord entanglement."]),
      s("antenatal", "Antenatal care", ["- Specialist multiple pregnancy clinic; dating by the larger twin's crown-rump length.", "- Label twins and record chorionicity; combined screening for aneuploidy.", "- Scans: dichorionic every 4 weeks from 20 weeks; monochorionic every 2 weeks from 16 weeks (TTTS signs: amniotic fluid discordance, bladder discrepancy) and middle cerebral artery Dopplers for TAPS.", "- Supplements: iron (check FBC at 20 to 24 weeks), folic acid, calcium in low-intake settings.", "- Aspirin 75 to 150 mg from 12 weeks if one more pre-eclampsia risk factor.", "- No benefit from routine cervical cerclage, bed rest or progesterone for prevention of preterm birth in twins."]),
      s("tttts", "Twin-to-twin transfusion syndrome", ["- Unbalanced vascular anastomoses in a shared placenta: donor twin becomes hypovolaemic with oligohydramnios ('stuck twin') and growth restriction; recipient twin becomes hypervolaemic with polyhydramnios and heart failure (hydrops).", "- Quintero staging I to V.", "- Treatment: fetoscopic laser ablation of anastomoses at a fetal medicine centre (16 to 26 weeks); amnioreduction as alternative.", "- Untreated mortality is very high."]),
      s("birth", "Timing and mode of birth", ["- Uncomplicated dichorionic diamniotic: from 37+0 weeks; monochorionic diamniotic: from 36+0 weeks (after steroids); monochorionic monoamniotic: caesarean at 32+0 to 33+6 weeks; triplets: 35 weeks.", "- Vaginal birth if the first twin is cephalic and no other indication; continuous fetal monitoring of both twins, IV access, epidural recommended, obstetrician and neonatologist present.", "- Second twin: stabilise lie after first birth (external cephalic version or internal podalic version with breech extraction), delivery interval ideally under 30 minutes; risk of emergency caesarean for the second twin.", "- Active management of the third stage and oxytocin infusion to prevent PPH."]),
    ],
  }),

  a({
    slug: "induction-of-labour",
    title: "Induction of labour",
    subject: "obstetrics-gynaecology",
    aliases: ["IOL", "Bishop score", "prostaglandin induction", "membrane sweep", "artificial rupture of membranes", "post-term pregnancy"],
    summary: "Starting labour artificially when continuing the pregnancy is riskier than birth. Common indications are prolonged pregnancy (41 weeks or more), prelabour rupture of membranes, pre-eclampsia, diabetes and fetal growth restriction. Methods include membrane sweep, prostaglandins, balloon catheter, artificial rupture of membranes and oxytocin. The Bishop score assesses the cervix. Uterine hyperstimulation is the main risk.",
    nutshell: [
      "Offer induction from 41+0 weeks for uncomplicated pregnancy (WHO and NICE) to reduce stillbirth.",
      "Bishop score (dilatation, length or effacement, station, consistency, position): 8 or more favourable; 6 or less needs cervical ripening.",
      "Methods: membrane sweep (from 40 weeks in nulliparous), vaginal dinoprostone or oral misoprostol, mechanical balloon, then amniotomy and oxytocin.",
      "Contraindications to vaginal birth (placenta praevia, transverse lie, previous classical caesarean) contraindicate induction.",
      "Monitor for uterine hyperstimulation: tocolysis with terbutaline if fetal heart abnormal.",
    ],
    redFlags: ["Uterine hyperstimulation with abnormal CTG.", "Previous caesarean: higher risk of uterine rupture with prostaglandins.", "Cord prolapse after amniotomy with high presenting part."],
    consultantAsks: ["What are the indications for induction?", "What is the Bishop score?", "What are the complications of induction?"],
    sourceIds: ["nice-ng207", "who-intrapartum-2018", "figo-ctg-2015"],
    sections: [
      s("indications", "Indications", ["- Prolonged pregnancy (41 weeks or more).", "- Prelabour rupture of membranes at term (if labour does not start within 24 hours, or immediately if GBS positive or infection risk).", "- Maternal: pre-eclampsia and hypertension, diabetes (pre-existing or gestational, by 39 to 40 weeks), cholestasis of pregnancy, maternal age 40 or more (offer at 39 weeks), maternal request in selected circumstances.", "- Fetal: growth restriction, reduced fetal movements with concerns, oligohydramnios, intrauterine fetal death, multiple pregnancy.", "- Shared decision-making with discussion of benefits, risks and alternatives (expectant management with monitoring)."]),
      s("contraindications", "Contraindications", ["- Absolute: placenta praevia or vasa praevia, transverse lie, cord presentation, active genital herpes, previous classical caesarean or uterine rupture, severe fetal compromise needing immediate birth.", "- Relative (more caution): previous lower segment caesarean section (avoid prostaglandins or use with caution; balloon preferred), breech, high parity."]),
      s("methods", "Methods", ["- Membrane sweep: separates membranes from the cervix releasing prostaglandins; offered at 40 and 41 weeks.", "- Cervical ripening if Bishop score 6 or less: vaginal dinoprostone (PGE2) gel, tablet or pessary; oral misoprostol (PGE1, low dose 25 micrograms 2-hourly, widely used in low-resource settings, cheap and heat-stable); mechanical methods (Foley or double balloon catheter; fewer hyperstimulation episodes, suitable after previous caesarean).", "- Amniotomy (artificial rupture of membranes) once cervix favourable, then oxytocin infusion titrated to 4 to 5 contractions in 10 minutes if labour does not establish.", "- Outpatient induction possible for low-risk women in some settings."]),
      s("monitoring", "Monitoring and complications", ["- CTG before induction and after prostaglandin administration; continuous monitoring with oxytocin.", "- Uterine hyperstimulation (tachysystole: more than 5 contractions in 10 minutes) with fetal heart changes: remove pessary, stop oxytocin, consider subcutaneous terbutaline 250 micrograms.", "- Failed induction: offer further prostaglandin, rest, or caesarean section.", "- Other risks: increased need for instrumental birth and epidural, cord prolapse with amniotomy, infection with prolonged rupture, uterine rupture (especially with a scarred uterus), postpartum haemorrhage, water intoxication with prolonged high-dose oxytocin.", "- Overall, induction at 41 weeks does not increase caesarean rates compared with expectant management."]),
      s("bishop", "Bishop score", ["- Dilatation (0 cm = 0, 1 to 2 = 1, 3 to 4 = 2, 5 or more = 3).", "- Effacement or length (over 3 cm = 0, 2 cm = 1, 1 cm = 2, under 1 cm = 3).", "- Station (-3 = 0, -2 = 1, -1 or 0 = 2, +1 or +2 = 3).", "- Consistency (firm 0, medium 1, soft 2); position (posterior 0, mid 1, anterior 2).", "- Score 8 or more predicts successful induction similar to spontaneous labour."]),
    ],
  }),

  a({
    slug: "caesarean-section",
    title: "Caesarean section",
    subject: "obstetrics-gynaecology",
    aliases: ["caesarean birth", "LSCS", "lower segment caesarean section", "VBAC", "vaginal birth after caesarean", "classical caesarean"],
    summary: "Birth of the baby through an abdominal and uterine incision. It can be lifesaving but carries surgical risks and consequences for future pregnancies (placenta accreta, uterine rupture). Caesarean rates are high in Sri Lanka and globally; WHO recommends caesarean only when medically indicated. Urgency is classified into four categories.",
    nutshell: [
      "Categories (NICE): 1 immediate threat to life of woman or fetus (decision-to-birth within 30 minutes); 2 compromise not immediately life-threatening (within 75 minutes); 3 needs early birth; 4 elective.",
      "Common indications: previous caesarean, failure to progress, suspected fetal compromise, breech, placenta praevia, maternal request.",
      "Prophylactic antibiotics before skin incision, VTE prophylaxis, tranexamic acid in high-bleeding risk.",
      "Lower segment transverse incision preferred; classical incision rarely needed.",
      "VBAC: about 72 to 75% success after one previous lower segment caesarean; uterine rupture risk about 0.5%.",
    ],
    redFlags: ["Placenta accreta spectrum with previous caesarean and anterior low-lying placenta.", "Post-operative haemorrhage, sepsis, VTE.", "Scar pain or fetal heart abnormality during VBAC: uterine rupture."],
    consultantAsks: ["What are the categories of caesarean section?", "What are the complications?", "Who is suitable for VBAC?"],
    sourceIds: ["nice-ng192", "who-intrapartum-2018"],
    sections: [
      s("indications", "Indications", ["- Maternal: previous caesarean (2 or more, or classical), obstructed labour, placenta praevia, active genital herpes in third trimester, untreated HIV with high viral load, maternal request after counselling, some maternal medical conditions.", "- Fetal: suspected fetal compromise, breech (after declined or failed external cephalic version), transverse lie, multiple pregnancy with non-cephalic first twin, monoamniotic twins, cord prolapse.", "- Labour-related: failure to progress, failed induction, failed instrumental birth."]),
      s("procedure", "Procedure", ["- Consent (including risks), regional anaesthesia (spinal or epidural) preferred over general anaesthesia.", "- Left lateral tilt to avoid aortocaval compression; urinary catheter.", "- Antibiotic prophylaxis (cefazolin) before incision; antacid prophylaxis.", "- Pfannenstiel or Joel-Cohen transverse abdominal incision; lower uterine segment transverse incision; deliver baby; delayed cord clamping; oxytocin or carbetocin; deliver placenta by controlled cord traction; close uterus in two layers.", "- Classical (vertical upper segment) incision: very preterm with poorly formed lower segment, anterior placenta praevia or accreta, transverse lie with back down, lower segment fibroids."]),
      s("complications", "Complications", ["- Maternal: haemorrhage, infection (wound, endometritis, UTI), VTE, injury to bladder, bowel or ureter, anaesthetic complications, longer recovery, readmission, hysterectomy in rare cases, death (rare).", "- Future pregnancies: placenta praevia and placenta accreta spectrum, uterine rupture, adhesions, ectopic scar pregnancy, stillbirth risk slightly higher.", "- Baby: transient tachypnoea of the newborn (especially before 39 weeks), lacerations; reduced microbiome exposure."]),
      s("vbac", "Vaginal birth after caesarean", ["- Offer planned VBAC to women with one previous lower segment caesarean and no contraindications.", "- Success about 72 to 75% (higher with previous vaginal birth; lower with induction, BMI over 30, previous caesarean for dystocia).", "- Uterine rupture risk about 1 in 200 (higher with induction, especially with prostaglandins).", "- Contraindications: previous uterine rupture, classical caesarean, placenta praevia, 3 or more previous caesareans (relative).", "- Labour in a hospital with continuous fetal monitoring and immediate caesarean facility."]),
      s("rates", "Caesarean rates and quality", ["- WHO considers population rates above about 10 to 15% are not associated with lower maternal or neonatal mortality.", "- Robson Ten Group Classification is used to audit and compare rates.", "- Reducing unnecessary caesareans: labour support, external cephalic version for breech, VBAC, appropriate interpretation of CTG, second opinion before non-urgent caesareans."]),
    ],
  }),

  a({
    slug: "instrumental-delivery",
    title: "Instrumental delivery",
    subject: "obstetrics-gynaecology",
    aliases: ["assisted vaginal birth", "forceps delivery", "ventouse", "vacuum extraction", "operative vaginal delivery"],
    summary: "Assisted vaginal birth with a vacuum cup (ventouse) or forceps to shorten the second stage of labour for fetal compromise, prolonged second stage or maternal reasons. Strict prerequisites must be met (fully dilated, head engaged, position known, adequate analgesia, consent, empty bladder). Ventouse causes less maternal trauma; forceps more often succeed.",
    nutshell: [
      "Indications: prolonged second stage, suspected fetal compromise, maternal exhaustion, medical reasons to avoid pushing (cardiac disease, proliferative retinopathy).",
      "Prerequisites: fully dilated cervix, ruptured membranes, head 1/5 or less palpable abdominally, position known, adequate analgesia, empty bladder, consent, experienced operator, backup plan.",
      "Ventouse: less perineal trauma, more cephalohaematoma and failure; avoid under 32 weeks (caution 32 to 36).",
      "Forceps: higher success, more third and fourth degree tears.",
      "Abandon if no progress with 3 pulls or after 3 detachments: proceed to caesarean.",
    ],
    redFlags: ["Head not engaged: do not attempt.", "Shoulder dystocia after instrumental birth.", "Subgaleal haemorrhage in the newborn after ventouse (boggy scalp swelling, shock)."],
    consultantAsks: ["What are the prerequisites for instrumental delivery?", "What are the differences between forceps and ventouse?", "What are the complications?"],
    sourceIds: ["rcog-gtg26", "who-intrapartum-2018"],
    sections: [
      s("indications", "Indications", ["- Fetal: suspected fetal compromise in the second stage.", "- Labour: prolonged second stage (nulliparous: no birth after 3 hours with regional or 2 hours without; multiparous: 2 hours with or 1 hour without, as per guidance).", "- Maternal: exhaustion, conditions where pushing is undesirable (cardiac disease, cerebral aneurysm, severe hypertension, myasthenia gravis)."]),
      s("prerequisites", "Prerequisites (FORCEPS mnemonic)", ["- Fully dilated cervix, membranes ruptured.", "- Abdominal palpation: head no more than 1/5 palpable; vaginal exam: station at or below ischial spines.", "- Position of the head determined (occipito-anterior, posterior or transverse); assess moulding and caput.", "- Adequate analgesia (regional block, pudendal block or perineal infiltration).", "- Bladder emptied (in-out catheter or remove the catheter balloon).", "- Informed consent; experienced operator; neonatal team; ability to proceed to caesarean ('trial of instrumental' in theatre if likely to fail)."]),
      s("techniques", "Instruments", ["- Ventouse (vacuum): soft or rigid (Kiwi Omnicup) cups applied on the flexion point (3 cm in front of the posterior fontanelle on the sagittal suture); traction with contractions along the pelvic axis; rotational ability for malposition.", "- Forceps: low-cavity non-rotational (Neville-Barnes, Simpson) or rotational (Kielland's, by trained operators); higher success rate; need for episiotomy more often.", "- Sequential use of instruments increases trauma; avoid unless clear benefit.", "- Mediolateral episiotomy reduces obstetric anal sphincter injury in forceps births."]),
      s("complications", "Complications", ["- Maternal: perineal tears including obstetric anal sphincter injury (forceps more), postpartum haemorrhage, urinary retention, incontinence, VTE, psychological trauma.", "- Neonatal (ventouse): chignon, cephalohaematoma, retinal haemorrhage, subgaleal haemorrhage (life-threatening), jaundice; (forceps): facial bruising and lacerations, facial nerve palsy, skull fracture, intracranial haemorrhage (rare).", "- Shoulder dystocia more likely."]),
      s("aftercare", "Aftercare", ["- Thromboprophylaxis assessment, analgesia, bladder care (void within 6 hours or catheter).", "- Single dose of prophylactic IV antibiotic (amoxicillin-clavulanate) after assisted vaginal birth reduces infection (ANODE trial).", "- Examine the baby for injuries; neonatal observations after ventouse for subgaleal haemorrhage.", "- Debrief the woman; document clearly."]),
    ],
  }),

  a({
    slug: "rh-isoimmunisation",
    title: "Rh isoimmunisation",
    subject: "obstetrics-gynaecology",
    aliases: ["rhesus disease", "haemolytic disease of the fetus and newborn", "HDFN", "anti-D", "red cell alloimmunisation", "Kleihauer test"],
    summary: "When an RhD-negative woman is exposed to RhD-positive fetal red cells, she can make anti-D antibodies that cross the placenta in later pregnancies and destroy fetal red cells, causing haemolytic disease of the fetus and newborn (anaemia, hydrops, jaundice, kernicterus). Prophylactic anti-D immunoglobulin prevents sensitisation.",
    nutshell: [
      "Check blood group and antibody screen at booking and at 28 weeks.",
      "Routine antenatal anti-D prophylaxis at 28 weeks (single 1500 IU or two doses at 28 and 34 weeks) for RhD-negative non-sensitised women.",
      "Give anti-D within 72 hours of sensitising events: bleeding, miscarriage after 12 weeks, ectopic, abdominal trauma, ECV, amniocentesis, birth of RhD-positive baby.",
      "Kleihauer test after 20 weeks to quantify fetomaternal haemorrhage and adjust dose.",
      "Sensitised women: monitor antibody titres and fetal middle cerebral artery peak systolic velocity Doppler; intrauterine transfusion for fetal anaemia.",
    ],
    redFlags: ["Rising anti-D titre (over 4 IU/mL) or MCA Doppler over 1.5 MoM: fetal anaemia.", "Fetal hydrops.", "Jaundice within 24 hours of birth."],
    consultantAsks: ["When should anti-D be given?", "How is fetal anaemia detected?", "What is the Kleihauer test?"],
    sourceIds: ["rcog-gtg65", "bsh-anti-d-2014"],
    sections: [
      s("pathophysiology", "Pathophysiology", ["- About 15% of Caucasian women are RhD-negative; much lower in South Asians (about 5% or less in Sri Lanka), but disease still occurs.", "- First exposure (usually at delivery) produces IgM then IgG antibodies (sensitisation); the first baby is usually unaffected.", "- In later pregnancies, IgG anti-D crosses the placenta and coats fetal RhD-positive red cells, which are destroyed in the fetal spleen.", "- Consequences: fetal anaemia, extramedullary haematopoiesis (hepatosplenomegaly), heart failure and hydrops fetalis, stillbirth; after birth, severe jaundice and kernicterus.", "- Other antibodies causing HDFN: anti-c, anti-Kell (suppresses erythropoiesis), anti-E; ABO incompatibility causes mild neonatal jaundice."]),
      s("prevention", "Prevention", ["- Blood group and antibody screen at booking and 28 weeks.", "- Non-invasive cell-free fetal DNA testing for fetal RhD status allows targeted anti-D (where available).", "- Routine antenatal anti-D prophylaxis at 28 weeks.", "- Potentially sensitising events: give anti-D within 72 hours (some benefit up to 10 days): 250 IU before 20 weeks; 500 IU after 20 weeks plus Kleihauer test.", "- Events: miscarriage after 12 weeks (or with surgical evacuation), ectopic pregnancy, termination, antepartum haemorrhage, abdominal trauma, external cephalic version, invasive procedures (amniocentesis, CVS), intrauterine death, delivery of RhD-positive baby (cord blood group).", "- Anti-D after birth: at least 500 IU within 72 hours if baby RhD-positive, more if Kleihauer shows large bleed."]),
      s("sensitised", "Management of sensitised pregnancies", ["- Refer to fetal medicine; partner blood group and genotype; fetal RhD by cell-free DNA.", "- Serial antibody quantification (anti-D levels: under 4 IU/mL low risk; 4 to 15 moderate; over 15 high risk of HDFN).", "- Middle cerebral artery peak systolic velocity Doppler every 1 to 2 weeks from about 16 to 18 weeks: values over 1.5 MoM indicate moderate to severe anaemia.", "- Fetal blood sampling and intrauterine transfusion of O-negative, CMV-negative, irradiated blood into the umbilical vein.", "- Delivery planned at 36 to 37 weeks (earlier if needed)."]),
      s("neonatal", "Neonatal management", ["- Cord blood for haemoglobin, bilirubin, blood group and direct antiglobulin (Coombs) test.", "- Early phototherapy, exchange transfusion for severe hyperbilirubinaemia or anaemia, IVIG in some cases.", "- Late anaemia in the following weeks: monitor FBC; top-up transfusions; folic acid."]),
      s("kleihauer", "Kleihauer-Betke test", ["Acid elution test: adult haemoglobin is eluted from maternal red cells while fetal haemoglobin (HbF) resists acid, so fetal cells stain pink and can be counted to estimate the volume of fetomaternal haemorrhage. 500 IU of anti-D covers 4 mL of fetal red cells. Flow cytometry is more accurate."]),
    ],
  }),

  a({
    slug: "fetal-growth-restriction",
    title: "Fetal growth restriction",
    subject: "obstetrics-gynaecology",
    aliases: ["FGR", "IUGR", "small for gestational age", "SGA", "umbilical artery Doppler", "placental insufficiency"],
    summary: "Failure of a fetus to reach its growth potential, usually due to placental insufficiency. It is a major cause of stillbirth, neonatal morbidity and later disease. Identify risk factors, measure symphysis-fundal height serially, use ultrasound biometry and Dopplers in at-risk pregnancies, give aspirin to high-risk women, and time delivery by Doppler findings.",
    nutshell: [
      "SGA: estimated fetal weight or abdominal circumference below the 10th centile; severe below the 3rd.",
      "Risk factors: previous SGA baby or stillbirth, smoking, hypertension, pre-eclampsia, renal disease, maternal age over 40, low BMI, drug use, heavy bleeding, low PAPP-A.",
      "Asymmetric (head-sparing, placental) versus symmetric (early, intrinsic: infection, chromosomal) growth restriction.",
      "Umbilical artery Doppler is the main surveillance tool: absent or reversed end-diastolic flow means delivery soon.",
      "Antenatal steroids before 35 weeks and magnesium sulfate before 32 weeks if delivering preterm.",
    ],
    redFlags: ["Reduced fetal movements.", "Absent or reversed end-diastolic flow in the umbilical artery.", "Abnormal ductus venosus waveform or abnormal CTG short-term variability."],
    consultantAsks: ["How do you define FGR?", "How is a small fetus monitored?", "When would you deliver?"],
    sourceIds: ["rcog-gtg31", "who-anc-2016"],
    sections: [
      s("aetiology", "Causes", ["- Placental (most): pre-eclampsia, chronic hypertension, smoking, thrombophilia, abruption, poor placentation.", "- Maternal: undernutrition, anaemia, chronic disease (renal, cardiac, autoimmune), substance use (tobacco, alcohol), high altitude.", "- Fetal: chromosomal abnormalities (trisomy 13, 18, triploidy), congenital infections (CMV, toxoplasmosis, rubella, malaria in endemic areas), structural anomalies, multiple pregnancy.", "- Constitutionally small but healthy fetuses (normal Dopplers) are common: distinguish from pathological growth restriction."]),
      s("detection", "Detection", ["- Risk assessment at booking: major risk factors trigger serial ultrasound from 26 to 28 weeks; low-dose aspirin (150 mg at night from 12 weeks) for women at high risk of pre-eclampsia.", "- Symphysis-fundal height measured from 24 weeks and plotted on customised charts; single measurement below 10th centile or static growth triggers ultrasound.", "- Ultrasound: head circumference, abdominal circumference, femur length, estimated fetal weight, amniotic fluid, umbilical artery Doppler; middle cerebral artery and ductus venosus Dopplers in severe or early cases.", "- Early-onset FGR (before 32 weeks) is more often associated with pre-eclampsia and severe Doppler changes; late-onset is more subtle (MCA vasodilation, cerebroplacental ratio)."]),
      s("management", "Management", ["- Investigate: detailed anatomy scan, karyotype if severe early FGR or anomalies, infection screen (CMV, toxoplasmosis, syphilis), uterine artery Doppler, BP and urine for pre-eclampsia.", "- Stop smoking; treat underlying conditions; no proven role for bed rest or nutrient supplements beyond correcting deficiency.", "- Surveillance frequency depends on Dopplers: normal umbilical artery Doppler every 2 weeks; raised resistance more often.", "- Delivery timing: SGA with normal Dopplers by 37 weeks (RCOG); raised umbilical artery resistance by 37 weeks; absent end-diastolic flow by 32 to 34 weeks; reversed EDF by 30 to 32 weeks; earlier for abnormal ductus venosus or computerised CTG.", "- Corticosteroids and magnesium sulfate as appropriate; caesarean often needed for severe FGR with abnormal Dopplers.", "- Continuous fetal monitoring in labour."]),
      s("outcomes", "Neonatal and long-term outcomes", ["- Neonatal: hypoglycaemia, hypothermia, polycythaemia, necrotising enterocolitis, respiratory problems, infection, death.", "- Long-term: neurodevelopmental impairment, and adult hypertension, type 2 diabetes and cardiovascular disease (developmental origins of health and disease, Barker hypothesis)."]),
      s("public-health", "Public health", ["Low birth weight remains common in South Asia. Improving maternal nutrition, treating anaemia and malaria, stopping smoking and indoor air pollution, and good antenatal care reduce growth restriction. Sri Lanka's public health midwives provide supplementation (folic acid, iron, calcium, Thriposha) and growth monitoring in pregnancy."]),
    ],
  }),

  a({
    slug: "heart-disease-in-pregnancy",
    title: "Heart disease in pregnancy",
    subject: "obstetrics-gynaecology",
    aliases: ["cardiac disease in pregnancy", "peripartum cardiomyopathy", "rheumatic mitral stenosis in pregnancy", "modified WHO classification", "mWHO"],
    summary: "Heart disease is a leading indirect cause of maternal death. Pregnancy increases blood volume and cardiac output by up to 50%, unmasking or worsening conditions such as rheumatic mitral stenosis (common in Sri Lanka), congenital heart disease, cardiomyopathy and pulmonary hypertension. Pre-pregnancy counselling, risk classification (modified WHO), joint cardio-obstetric care and careful planning of birth save lives.",
    nutshell: [
      "Physiology: cardiac output rises 30 to 50%, peaking at 24 weeks and after delivery (autotransfusion); risk of decompensation peaks in late second trimester, labour and the first days postpartum.",
      "Classify risk with modified WHO (mWHO I to IV); class IV (for example pulmonary arterial hypertension, severe LV dysfunction, severe mitral stenosis) means pregnancy is contraindicated.",
      "Mitral stenosis: beta-blockers, diuretics, balloon valvotomy if severe and symptomatic.",
      "Mechanical valves: anticoagulation is challenging (warfarin embryopathy vs LMWH valve thrombosis risk).",
      "Peripartum cardiomyopathy: heart failure in the last month or months after delivery; consider bromocriptine.",
    ],
    redFlags: ["Breathlessness at rest, orthopnoea, PND, chest pain, palpitations, syncope.", "New murmur or arrhythmia.", "Pulmonary oedema around delivery."],
    consultantAsks: ["How does pregnancy affect the heart?", "Which conditions carry the highest risk?", "How do you manage labour in a woman with heart disease?"],
    sourceIds: ["esc-pregnancy-2018", "who-rhd"],
    sections: [
      s("physiology", "Physiological changes", ["- Plasma volume rises about 50%, red cell mass about 25% (dilutional anaemia).", "- Heart rate up by 10 to 20 beats per minute; stroke volume increases; systemic vascular resistance falls (BP lowest in second trimester).", "- Hypercoagulable state.", "- Normal findings: ejection systolic flow murmur, third heart sound, mild peripheral oedema, displaced apex.", "- Labour: each contraction adds 300 to 500 mL to circulation; pain and pushing increase demand; after delivery, relief of caval compression and uterine involution cause a large preload increase."]),
      s("conditions", "Important conditions", ["- Rheumatic heart disease (mitral stenosis most dangerous): pulmonary oedema and AF; beta-blockers to slow heart rate, diuretics, anticoagulation if AF; percutaneous balloon mitral valvotomy in pregnancy for severe symptomatic stenosis.", "- Congenital heart disease: repaired lesions often well tolerated; Eisenmenger syndrome and severe pulmonary arterial hypertension carry 25 to 50% maternal mortality (pregnancy contraindicated, offer termination).", "- Mechanical heart valves: high risk of valve thrombosis; warfarin is most effective but causes embryopathy at 6 to 12 weeks (lower if dose 5 mg or less); options include LMWH in first trimester with anti-Xa monitoring then warfarin, switch to LMWH or heparin before delivery.", "- Peripartum cardiomyopathy: heart failure with LVEF under 45% in late pregnancy or up to 5 months postpartum; treat as heart failure (avoid ACE inhibitors before delivery), bromocriptine to suppress prolactin, anticoagulation; recurrence risk in future pregnancies.", "- Ischaemic heart disease and spontaneous coronary artery dissection; aortic dissection in Marfan syndrome; arrhythmias."]),
      s("antenatal", "Pre-pregnancy and antenatal care", ["- Pre-pregnancy counselling: risk assessment with mWHO, echocardiography, exercise testing, contraception advice, review of teratogenic drugs (ACE inhibitors, ARBs, amiodarone, statins, warfarin).", "- Care by a joint cardio-obstetric team in a specialist centre for mWHO II to III and above.", "- Regular review, echo each trimester as needed, fetal echocardiography if congenital heart disease (recurrence 3 to 5%).", "- Treat anaemia, infection and arrhythmias promptly; endocarditis prevention through dental hygiene."]),
      s("labour", "Labour and delivery", ["- Plan the timing and mode of birth; vaginal birth is preferred for most (less blood loss, infection and VTE); caesarean for obstetric reasons, aortic dilatation, severe heart failure, or warfarin at labour onset.", "- Labour in left lateral position, early epidural to reduce sympathetic surge (careful in fixed-output lesions such as severe aortic stenosis), fluid balance, continuous monitoring.", "- Shorten the second stage with assisted vaginal birth if needed.", "- Third stage: oxytocin by slow infusion; avoid ergometrine (vasoconstriction, hypertension) in most heart disease; carboprost cautiously.", "- Monitor closely for 24 to 72 hours after birth (pulmonary oedema risk)."]),
      s("postnatal", "Postnatal care and contraception", ["- Restart anticoagulation, heart failure medicines (some ACE inhibitors are compatible with breastfeeding, such as enalapril).", "- Contraception: progestogen-only methods and IUDs are safe for most; avoid combined hormonal contraception in high-risk conditions (thrombosis risk).", "- Long-term cardiology follow-up."]),
    ],
  }),

  a({
    slug: "thyroid-disease-in-pregnancy",
    title: "Thyroid disease in pregnancy",
    subject: "obstetrics-gynaecology",
    aliases: ["hypothyroidism in pregnancy", "hyperthyroidism in pregnancy", "Graves disease in pregnancy", "gestational thyrotoxicosis", "postpartum thyroiditis"],
    summary: "Thyroid disorders are common in pregnancy. Untreated hypothyroidism is linked to miscarriage, pre-eclampsia and impaired fetal neurodevelopment. Hyperthyroidism is usually Graves' disease or transient hCG-mediated gestational thyrotoxicosis. Use trimester-specific ranges, increase levothyroxine dose early in pregnancy, and use propylthiouracil in the first trimester and carbimazole afterwards for Graves'.",
    nutshell: [
      "hCG stimulates the TSH receptor, so TSH falls in the first trimester; use trimester-specific reference ranges.",
      "Hypothyroid women on levothyroxine: increase dose by about 25 to 30% (2 extra doses a week) as soon as pregnancy is confirmed; aim TSH under 2.5 mU/L.",
      "Graves' disease: propylthiouracil in first trimester (carbimazole embryopathy), switch to carbimazole after (PTU liver toxicity); lowest effective dose.",
      "TSH receptor antibodies cross the placenta: fetal and neonatal thyrotoxicosis risk.",
      "Postpartum thyroiditis: transient hyperthyroid then hypothyroid phase within the first year.",
    ],
    redFlags: ["Thyroid storm (fever, tachycardia, confusion) in labour or with infection.", "Fetal tachycardia, goitre or growth restriction in Graves' disease.", "Rash, sore throat or fever on antithyroid drugs (agranulocytosis)."],
    consultantAsks: ["How does pregnancy affect thyroid function tests?", "How do you adjust levothyroxine in pregnancy?", "Which antithyroid drug is used in which trimester?"],
    sourceIds: ["ata-pregnancy-2017", "nice-ng145"],
    sections: [
      s("physiology", "Physiology", ["- hCG (similar structure to TSH) stimulates the thyroid in the first trimester: free T4 rises slightly and TSH falls.", "- Oestrogen increases thyroxine-binding globulin, raising total T4 and T3.", "- Iodine requirements increase (250 micrograms per day); iodine deficiency is a preventable cause of fetal brain damage (Sri Lanka uses iodised salt).", "- The fetal thyroid functions from about 12 weeks; before this the fetus depends on maternal thyroxine for brain development."]),
      s("hypothyroidism", "Hypothyroidism", ["- Causes: Hashimoto's thyroiditis (most), iodine deficiency, previous treatment for hyperthyroidism or thyroidectomy.", "- Risks if untreated: miscarriage, anaemia, pre-eclampsia, placental abruption, postpartum haemorrhage, preterm birth, low birth weight, stillbirth, impaired neurocognitive development.", "- Management: increase levothyroxine dose by about 25 to 30% at confirmation of pregnancy; check TSH every 4 to 6 weeks in the first half of pregnancy; target TSH in the lower half of the trimester-specific range (under 2.5 mU/L); return to pre-pregnancy dose after birth.", "- Separate levothyroxine from iron and calcium supplements by 4 hours.", "- Subclinical hypothyroidism with positive TPO antibodies: treatment is often recommended."]),
      s("hyperthyroidism", "Hyperthyroidism", ["- Gestational transient thyrotoxicosis: hCG-mediated, first trimester, often with hyperemesis gravidarum, no goitre or eye signs, TRAb negative; resolves by 18 to 20 weeks; supportive care, beta-blocker if symptomatic.", "- Graves' disease: risks include miscarriage, pre-eclampsia, preterm birth, heart failure, thyroid storm, fetal growth restriction, and fetal or neonatal thyrotoxicosis from TRAb.", "- Treatment: PTU in the first trimester (lower teratogenicity), then carbimazole or methimazole from the second trimester (PTU hepatotoxicity); aim free T4 at upper limit of normal using the lowest dose (antithyroid drugs cross the placenta); beta-blockers short-term; thyroidectomy in second trimester if drugs fail; radioiodine is contraindicated.", "- Check TRAb in early pregnancy and at 18 to 22 weeks; fetal surveillance for tachycardia, goitre and growth if high."]),
      s("postpartum", "Postpartum issues", ["- Postpartum thyroiditis (5 to 10% of women, more with TPO antibodies or type 1 diabetes): painless thyroiditis with hyperthyroid phase (1 to 4 months, treat symptoms with propranolol) then hypothyroid phase (4 to 8 months, may need levothyroxine); about a quarter develop permanent hypothyroidism.", "- Distinguish from Graves' (TRAb positive, raised uptake).", "- Breastfeeding is compatible with levothyroxine and low-dose antithyroid drugs.", "- Neonatal screening for congenital hypothyroidism (heel prick TSH) and assessment of babies of mothers with Graves'."]),
      s("screening", "Screening", ["Universal screening is not recommended everywhere, but test TSH in women with symptoms, personal or family history of thyroid disease, goitre, type 1 diabetes or other autoimmune disease, TPO antibodies, previous thyroid surgery or radiation, recurrent miscarriage or infertility, or living in iodine-deficient areas."]),
    ],
  }),

  a({
    slug: "postnatal-care",
    title: "Postnatal care",
    subject: "obstetrics-gynaecology",
    aliases: ["puerperium", "postpartum care", "postnatal check", "lochia", "postpartum contraception", "six-week check"],
    summary: "The puerperium is the 6 weeks after birth, when the body returns to its non-pregnant state. Good postnatal care checks the mother's physical and mental health, supports infant feeding and bonding, detects complications (haemorrhage, infection, VTE, pre-eclampsia, depression), and provides contraception. In Sri Lanka public health midwives make home visits in the first 10 days and beyond.",
    nutshell: [
      "Normal changes: uterus involutes (not palpable abdominally by 10 to 14 days), lochia changes from red to pale over 4 to 6 weeks.",
      "Check BP, temperature, pulse, bleeding, perineum or wound, bladder and bowels, legs, breasts, mood, and feeding.",
      "Danger signs: heavy bleeding, fever, foul lochia, severe headache or visual disturbance, chest pain or breathlessness, calf pain, thoughts of self-harm.",
      "Contraception: discuss before discharge; ovulation can return from 3 weeks if not exclusively breastfeeding.",
      "Screen for depression with simple questions (Whooley) and EPDS.",
    ],
    redFlags: ["Secondary postpartum haemorrhage with fever (endometritis or retained products).", "Severe headache or hypertension (postpartum pre-eclampsia).", "Unilateral leg swelling, chest pain, breathlessness (VTE).", "Confusion, rapidly changing mood, psychosis in the first weeks."],
    consultantAsks: ["What happens during the normal puerperium?", "What are the components of a postnatal check?", "What contraception would you recommend after birth?"],
    sourceIds: ["nice-ng194", "who-mec-2015", "rcog-gtg37a"],
    sections: [
      s("physiology", "Physiology of the puerperium", ["- Uterus: involution from 1 kg to about 60 g by 6 weeks; fundus at umbilicus after birth, descends about 1 cm per day.", "- Lochia: rubra (red, days 1 to 4), serosa (pink-brown, days 4 to 10), alba (yellow-white, up to 6 weeks).", "- Cervix closes; vaginal walls regain tone; perineum heals within 2 to 3 weeks.", "- Cardiovascular: diuresis in the first days; blood volume normalises by 6 weeks; hypercoagulability persists for 6 weeks.", "- Hormonal: fall in oestrogen and progesterone; prolactin rises with breastfeeding; menses return after about 6 to 8 weeks if not breastfeeding."]),
      s("check", "The postnatal check", ["- Mother: general wellbeing, vital signs, BP (pre-eclampsia can present postpartum), uterine involution and bleeding, perineal or caesarean wound healing, voiding and bowel function (retention, incontinence, constipation, haemorrhoids), breasts and feeding, calf tenderness, pain, sleep, mood and anxiety, domestic violence enquiry.", "- Baby: feeding, weight, jaundice, cord, eyes, newborn examination, immunisations, safe sleep.", "- Health education: hygiene, nutrition, iron and folic acid continuation, rest, pelvic floor exercises, danger signs.", "- Six to eight-week check: recovery, contraception, cervical screening if due, BP and glucose follow-up after pre-eclampsia or gestational diabetes (HbA1c or OGTT), mental health."]),
      s("complications", "Complications", ["- Haemorrhage: primary (within 24 hours: atony, trauma, retained placenta, coagulopathy) and secondary (24 hours to 12 weeks: infection or retained products).", "- Puerperal sepsis: endometritis, wound infection, mastitis, UTI, VTE; group A streptococcal infection can be rapidly fatal.", "- Venous thromboembolism: risk assessment and LMWH for at-risk women (caesarean, obesity, age over 35, immobility).", "- Hypertension: postpartum pre-eclampsia and eclampsia (most within 7 days).", "- Urinary retention after epidural or instrumental birth; incontinence; perineal pain; obstetric anal sphincter injury follow-up.", "- Mental health: baby blues (days 3 to 10, transient), postnatal depression, anxiety, postpartum psychosis (emergency)."]),
      s("contraception", "Postpartum contraception", ["- Discuss in pregnancy and before discharge; birth spacing of at least 18 to 24 months improves outcomes.", "- Lactational amenorrhoea method: over 98% effective if exclusively breastfeeding, amenorrhoeic, and under 6 months postpartum.", "- Progestogen-only pill and implant: any time after birth.", "- Copper IUD or levonorgestrel IUS: within 48 hours or after 4 weeks.", "- Injectable (DMPA): commonly used in Sri Lanka; can start immediately (some guidelines suggest after 6 weeks if breastfeeding).", "- Combined hormonal contraception: avoid before 6 weeks if breastfeeding (UKMEC 4 under 6 weeks if breastfeeding; VTE risk in first 3 weeks for all).", "- Female sterilisation (postpartum tubal ligation) or vasectomy for partners who have completed their families."]),
      s("services", "Services in Sri Lanka", ["- Public health midwives visit at home at least twice in the first 10 days and again by day 42, checking mother and baby, promoting breastfeeding and family planning.", "- Postnatal clinics at MOH offices; vitamin A supplementation for mothers in some programmes.", "- Maternal deaths are reviewed nationally (maternal death surveillance), driving improvements in postnatal care."]),
    ],
  }),

  a({
    slug: "perinatal-mental-health",
    title: "Perinatal mental health",
    subject: "psychiatry",
    aliases: ["postnatal depression", "postpartum psychosis", "baby blues", "antenatal depression", "Edinburgh Postnatal Depression Scale", "puerperal psychosis"],
    summary: "Mental illness in pregnancy and the first year after birth is common and a leading cause of maternal death through suicide. It ranges from the 'baby blues' (transient, very common) to postnatal depression (10 to 15%) and postpartum psychosis (1 to 2 per 1000), which is a psychiatric emergency. Ask every woman about mood, screen, and treat promptly, balancing medication risks during pregnancy and breastfeeding.",
    nutshell: [
      "Baby blues: days 3 to 10, tearful and labile, resolves within 2 weeks; reassurance.",
      "Postnatal depression: low mood, anhedonia, guilt, anxiety about the baby, sleep problems beyond what a newborn causes; screen with Whooley questions and EPDS.",
      "Postpartum psychosis: sudden onset in the first 2 weeks, confusion, mania, delusions, hallucinations; urgent admission to a mother and baby unit.",
      "Risk factors: previous mental illness (especially bipolar disorder), family history of postpartum psychosis, lack of support, domestic violence, stressful events.",
      "Sertraline is a preferred antidepressant in breastfeeding; avoid valproate in women of childbearing potential.",
    ],
    redFlags: ["Thoughts of suicide or harming the baby.", "Rapidly changing mental state, confusion, psychotic symptoms after birth.", "New feelings of incompetence or estrangement from the baby."],
    consultantAsks: ["How do you distinguish baby blues from postnatal depression?", "How does postpartum psychosis present?", "How do you manage bipolar disorder in pregnancy?"],
    sourceIds: ["nice-cg192", "who-mhgap-2016"],
    sections: [
      s("spectrum", "Spectrum of disorders", ["- Baby blues: affects up to 80%; tearfulness, irritability, anxiety, mood swings, starting day 3 to 5; self-limiting.", "- Depression (antenatal and postnatal): about 10 to 15%; peaks in the first 3 months; same criteria as other depression; affects bonding and child development.", "- Anxiety disorders, obsessive-compulsive disorder (intrusive thoughts of harm to the baby, with distress and avoidance, not intention), PTSD after traumatic birth, eating disorders, substance misuse.", "- Postpartum psychosis: 1 to 2 per 1000 births; onset usually within 2 weeks; mood (mania or mixed) and psychotic symptoms, confusion; strongly linked to bipolar disorder (risk about 1 in 4 after birth in women with bipolar disorder)."]),
      s("screening", "Identification", ["- Ask about past and present mental illness, treatment, and family history at booking.", "- Whooley questions: in the past month, have you often been bothered by feeling down, depressed or hopeless? By having little interest or pleasure in doing things? Plus an anxiety question (GAD-2).", "- Edinburgh Postnatal Depression Scale (score 13 or more suggests depression; any self-harm item response needs assessment).", "- Assess risk to mother and baby at every contact."]),
      s("management", "Management", ["- Mild to moderate depression: psychological therapies (CBT, interpersonal therapy), guided self-help, social support, practical help with the baby, involve family.", "- Moderate to severe: antidepressants (sertraline commonly used in pregnancy and breastfeeding; paroxetine avoided in first trimester due to cardiac defect risk; small risks of neonatal adaptation syndrome and persistent pulmonary hypertension), plus psychological therapy.", "- Postpartum psychosis: emergency psychiatric assessment, admission to a mother and baby unit where possible, antipsychotics, mood stabilisers (lithium with careful monitoring; avoid valproate), ECT for severe or treatment-resistant cases; most recover fully.", "- Bipolar disorder: pre-conception planning; switch from valproate; consider lithium (Ebstein's anomaly risk small, monitor levels, neonatal toxicity) or antipsychotics; plan for the postnatal period with close monitoring and prophylaxis.", "- Breastfeeding: most antidepressants and antipsychotics are compatible; avoid lithium unless closely monitored."]),
      s("risk", "Risk and suicide", ["- Suicide is a leading cause of maternal death in the year after birth in many countries, including Sri Lanka.", "- Warning signs: recent significant change in mental state, new thoughts or acts of violent self-harm, persistent feelings of incompetence or estrangement from the infant.", "- Urgent referral to specialist perinatal mental health services; safeguarding for the baby when needed."]),
      s("services", "Services", ["- Integrated care between obstetric, psychiatric, primary care and public health teams; Sri Lanka has developed perinatal mental health training for public health midwives and screening using EPDS at clinics.", "- Involve partners and family; reduce stigma; follow up for the whole first year."]),
    ],
  }),
];

export const moreLObsDeep: Record<string, ArticleSection[]> = Object.fromEntries(moreLObsArticles.map((x) => [x.slug, x.sections]));
