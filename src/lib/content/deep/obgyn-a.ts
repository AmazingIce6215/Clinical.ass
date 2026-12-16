import type { ArticleSection } from "../types";

/** Core obstetrics and gynaecology topics in full. */
export const obgynA: Record<string, ArticleSection[]> = {
  "postpartum-haemorrhage": [
    {
      id: "definition",
      heading: "Definition",
      body: [
        "Primary PPH: blood loss of 500 mL or more within 24 hours of birth (minor 500 to 1,000 mL; major over 1,000 mL). Secondary PPH: abnormal bleeding from 24 hours to 12 weeks after birth.",
        "PPH is a leading cause of maternal death worldwide and in Sri Lanka. Visual estimates underestimate loss; weigh swabs and measure.",
      ],
    },
    {
      id: "aetiology",
      heading: "Causes (the 4 Ts)",
      body: [
        "- Tone (about 70%): uterine atony from overdistension (twins, polyhydramnios, macrosomia), prolonged or rapid labour, grand multiparity, chorioamnionitis, fibroids.",
        "- Trauma: tears of perineum, vagina or cervix, uterine rupture, uterine inversion.",
        "- Tissue: retained placenta or membranes, placenta accreta spectrum.",
        "- Thrombin: coagulopathy (pre-eclampsia and HELLP, abruption, sepsis, amniotic fluid embolism, anticoagulants).",
        "Secondary PPH is usually from retained products or endometritis.",
      ],
    },
    {
      id: "prevention",
      heading: "Prevention",
      body: ["- Active management of the third stage for all women: oxytocin 10 IU IM after delivery of the baby, delayed cord clamping, controlled cord traction.", "- Treat antenatal anaemia; identify risk factors; deliver women with placenta accreta in a specialist centre."],
    },
    {
      id: "management",
      heading: "Management (RCOG Green-top 52, WHO 2023 bundle)",
      body: [
        "- Call for help (senior obstetrician, anaesthetist, midwives), ABC, oxygen, two large-bore cannulae, bloods (full blood count, clotting, fibrinogen, cross-match 4 units), warmed fluids, catheter.",
        "- Uterine massage (rub up a contraction) and bimanual compression.",
        "- Uterotonics in sequence: oxytocin 5 IU slow IV then an infusion (40 IU in 500 mL); ergometrine 500 micrograms IM or IV (avoid in hypertension); carboprost 250 micrograms IM every 15 minutes (max 8 doses; avoid in asthma); misoprostol 800 micrograms sublingually.",
        "- Tranexamic acid 1 g IV within 3 hours of birth (WHO), repeated after 30 minutes if bleeding continues.",
        "- Examine for and repair trauma; remove retained placenta under anaesthesia.",
        "- Blood: red cells early, then plasma, platelets and cryoprecipitate or fibrinogen guided by results (keep fibrinogen over 2 g/L).",
        "- If bleeding continues: intrauterine balloon tamponade (Bakri or a condom catheter), then surgery (B-Lynch compression suture, uterine artery ligation, interventional radiology embolisation, hysterectomy).",
        "- Non-pneumatic anti-shock garment during transfer in low-resource settings.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Hypovolaemic shock, DIC, AKI, ARDS, transfusion reactions, loss of fertility after hysterectomy, Sheehan syndrome (pituitary necrosis: failure of lactation, amenorrhoea), anaemia and fatigue, psychological trauma, maternal death."],
    },
  ],

  "pre-eclampsia": [
    {
      id: "definition",
      heading: "Definition",
      body: [
        "New hypertension (140/90 mmHg or more) after 20 weeks of pregnancy with one or more of: proteinuria (protein-creatinine ratio 30 mg/mmol or more), maternal organ dysfunction (kidney, liver, neurological, haematological), or uteroplacental dysfunction (fetal growth restriction).",
        "Severe hypertension: 160/110 mmHg or more. Eclampsia: seizures with pre-eclampsia. HELLP: haemolysis, elevated liver enzymes, low platelets.",
      ],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: ["Abnormal trophoblast invasion leaves spiral arteries narrow and high-resistance, causing placental ischaemia. The placenta releases anti-angiogenic factors (sFlt-1) that cause widespread endothelial dysfunction: vasoconstriction, capillary leak, glomerular damage (endotheliosis), platelet activation and organ injury."],
    },
    {
      id: "aetiology",
      heading: "Risk factors (NICE NG133)",
      body: [
        "- High risk: hypertensive disease in a previous pregnancy, chronic kidney disease, autoimmune disease (SLE, antiphospholipid syndrome), diabetes, chronic hypertension.",
        "- Moderate risk: first pregnancy, age 40 or over, interval over 10 years, BMI 35 or more, family history, multiple pregnancy.",
        "Aspirin 75 to 150 mg nightly from 12 weeks to birth for one high-risk or two moderate-risk factors.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: ["- Often none: detected at antenatal checks.", "- Headache, visual disturbance (flashing lights), epigastric or right upper quadrant pain, vomiting, sudden swelling of face, hands or feet.", "- Hyperreflexia and clonus, papilloedema, reduced urine output, breathlessness (pulmonary oedema)."],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Blood pressure, urine protein-creatinine ratio.", "- Full blood count (platelets), kidney function, liver enzymes, LDH, uric acid, clotting if platelets are low.", "- Placental growth factor (PlGF) testing to help rule pre-eclampsia in or out (20 to 35 weeks).", "- Fetal assessment: growth scan, liquor volume, umbilical artery Doppler, CTG."],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Admit if severe hypertension or any clinical or biochemical concern.",
        "- Antihypertensives to target 135/85 mmHg: oral labetalol first line; nifedipine or methyldopa as alternatives. Severe hypertension: IV labetalol or hydralazine, or oral nifedipine.",
        "- Magnesium sulfate for severe pre-eclampsia or eclampsia: 4 g IV over 5 to 15 minutes, then 1 g/h for 24 hours (Zuspan regimen; Pritchard IM regimen where IV infusion is unsafe). Monitor reflexes, respiratory rate and urine output; antidote is calcium gluconate 10 mL of 10%.",
        "- Fluid restriction (about 80 mL/h) to avoid pulmonary oedema.",
        "- Delivery is the cure: offer at 37 weeks; earlier for uncontrolled BP, worsening bloods, eclampsia, HELLP, abruption, fetal compromise. Steroids before 34 weeks (36 weeks in some guidance).",
        "- Postnatal: continue to monitor BP (peaks at day 3 to 5); enalapril is compatible with breastfeeding.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Maternal: eclampsia, stroke, HELLP, DIC, placental abruption, AKI, pulmonary oedema, liver rupture, death; later cardiovascular disease.", "- Fetal: growth restriction, preterm birth, stillbirth."],
    },
  ],

  "antepartum-haemorrhage": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Bleeding from or into the genital tract from 24 weeks of pregnancy until birth. It complicates 3 to 5% of pregnancies and is a cause of maternal and perinatal death."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: [
        "- Placenta praevia: the placenta lies in the lower segment, over or near the internal os. Painless, bright red, often recurrent bleeding; soft non-tender uterus; malpresentation or high head. Risk factors: previous caesarean, multiparity, IVF, smoking.",
        "- Placental abruption: separation before birth. Painful bleeding (may be concealed), tense 'woody' tender uterus, fetal distress, maternal shock out of proportion to visible loss. Risk factors: pre-eclampsia, trauma, smoking, cocaine, previous abruption, polyhydramnios.",
        "- Vasa praevia: fetal vessels over the os rupture with membranes; rapid fetal compromise.",
        "- Others: uterine rupture, cervical ectropion, polyp, cancer, infection, show.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Never do a digital vaginal examination until placenta praevia is excluded by ultrasound.",
        "- Speculum examination to assess bleeding and cervix.",
        "- Full blood count, clotting, fibrinogen, cross-match, Kleihauer test in Rh-negative women, kidney and liver function.",
        "- Ultrasound for placental site (transvaginal is safe); CTG.",
      ],
    },
    {
      id: "management",
      heading: "Management (RCOG Green-top 63 and 27a)",
      body: [
        "- ABC, left lateral tilt, large-bore access, resuscitate; involve senior obstetrician, anaesthetist and neonatologist.",
        "- Major bleeding or fetal compromise: deliver (usually caesarean section), regardless of gestation if the mother is unstable.",
        "- Minor bleeding in a stable woman: admit, steroids under 34 to 35 weeks, anti-D if Rh-negative.",
        "- Placenta praevia: planned caesarean at 36 to 37 weeks; anticipate accreta with previous caesarean scars.",
        "- Abruption with fetal death: vaginal delivery is usually preferred if the mother is stable; watch for DIC.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Maternal: haemorrhagic shock, DIC, AKI, PPH, Sheehan syndrome, hysterectomy.", "- Fetal: hypoxia, preterm birth, growth restriction, death."],
    },
  ],

  "gestational-diabetes": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Hyperglycaemia first detected in pregnancy that does not meet criteria for overt diabetes. It reflects insulin resistance from placental hormones that the pancreas cannot overcome."],
    },
    {
      id: "aetiology",
      heading: "Risk factors and screening",
      body: [
        "- BMI over 30, previous macrosomic baby (4.5 kg or more), previous gestational diabetes, first-degree relative with diabetes, South Asian ethnicity, PCOS.",
        "- Sri Lanka screens widely because of the high background risk; follow the national maternal care guidance.",
        "- Test: 75 g oral glucose tolerance test at 24 to 28 weeks (earlier, soon after booking, if previous gestational diabetes).",
      ],
    },
    {
      id: "investigations",
      heading: "Diagnosis",
      body: ["- WHO 2013 (IADPSG) criteria: fasting 5.1 to 6.9 mmol/L, or 1 hour 10.0 mmol/L or more, or 2 hours 8.5 to 11.0 mmol/L.", "- NICE uses fasting 5.6 mmol/L or more, or 2 hours 7.8 mmol/L or more."],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Diet and exercise; self-monitoring of glucose (fasting and 1 hour after meals).",
        "- Targets: fasting under 5.3 mmol/L, 1 hour after meals under 7.8, 2 hours under 6.4.",
        "- Metformin if targets are not met within 1 to 2 weeks; insulin if fasting glucose is 7.0 or more at diagnosis, if there are complications such as macrosomia, or if metformin is not enough.",
        "- Growth scans for fetal size and liquor volume.",
        "- Delivery by 40 + 6 weeks; earlier (37 to 38 + 6) if on insulin or with complications. Glucose monitoring in labour.",
        "- Stop treatment after birth; check the baby's glucose (risk of neonatal hypoglycaemia).",
        "- Fasting glucose or HbA1c at 6 to 13 weeks postpartum, then yearly: up to half develop type 2 diabetes within 10 years.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Maternal: pre-eclampsia, polyhydramnios, caesarean section, future type 2 diabetes.", "- Fetal and neonatal: macrosomia, shoulder dystocia, birth injury, neonatal hypoglycaemia, jaundice, respiratory distress, later obesity."],
    },
  ],

  "normal-labour": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Spontaneous onset of labour at term (37 to 42 weeks), with the baby presenting by the vertex, progressing without intervention to a vaginal birth with mother and baby in good condition."],
    },
    {
      id: "stages",
      heading: "Stages of labour",
      body: [
        "- Latent first stage: painful contractions with cervical change, effacement and dilatation up to 4 cm (5 cm in WHO 2018). Can last many hours.",
        "- Established (active) first stage: regular painful contractions and progressive dilatation from 4 to 10 cm, about 0.5 cm per hour or more in nulliparous women (WHO no longer uses a fixed 1 cm/h line).",
        "- Second stage: full dilatation to birth of the baby (passive then active pushing); up to 3 hours in nulliparous and 2 hours in multiparous women before concern.",
        "- Third stage: birth of the baby to delivery of the placenta (active management: up to 30 minutes).",
      ],
    },
    {
      id: "mechanism",
      heading: "Mechanism of labour",
      body: ["Engagement, descent, flexion, internal rotation (occiput to the front), extension (birth of the head), restitution, external rotation, then delivery of the anterior and posterior shoulders and body (lateral flexion)."],
    },
    {
      id: "monitoring",
      heading: "Monitoring",
      body: [
        "- Partograph (WHO Labour Care Guide): cervical dilatation, descent, contractions, fetal heart, liquor, moulding, maternal vitals and urine.",
        "- Fetal heart: intermittent auscultation every 15 minutes in the first stage and every 5 minutes in the second for low-risk women; continuous CTG for risk factors or concerns.",
        "- Vaginal examination every 4 hours in the first stage.",
        "- Delay in labour: consider the 3 Ps (power, passenger, passage); amniotomy and oxytocin augmentation, or instrumental or caesarean birth.",
      ],
    },
    {
      id: "management",
      heading: "Care in labour",
      body: [
        "- Continuous support and a companion of choice, mobility and upright positions, eating and drinking as wished.",
        "- Pain relief options: non-drug methods, Entonox, opioids (pethidine), epidural.",
        "- Episiotomy only when indicated, not routinely.",
        "- Active management of the third stage, delayed cord clamping, immediate skin-to-skin contact and breastfeeding within the first hour.",
        "- Examine the perineum and repair tears; check the placenta for completeness.",
      ],
    },
  ],

  "anaemia-in-pregnancy": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Haemoglobin under 110 g/L in the first trimester, under 105 g/L in the second and third trimesters, and under 100 g/L after birth (BSH 2019). WHO uses under 110 g/L throughout pregnancy."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: ["- Physiological haemodilution (plasma volume rises more than red cell mass).", "- Iron deficiency (most common): increased requirement, poor diet, short birth intervals, hookworm.", "- Folate deficiency, thalassaemia trait (common in Sri Lanka; do not give iron without proof of deficiency), haemoglobinopathies, chronic disease, malaria in endemic areas."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: ["- Often none; tiredness, breathlessness, palpitations, pallor.", "- Consequences: preterm birth, low birthweight, poor tolerance of PPH, maternal death, postnatal depression and fatigue."],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Full blood count at booking and 28 weeks.", "- Serum ferritin (under 30 µg/L confirms iron deficiency).", "- Haemoglobin electrophoresis (HPLC) where thalassaemia or other haemoglobinopathy is possible; partner testing if positive.", "- A 2-week trial of oral iron is both diagnostic and therapeutic in normocytic or microcytic anaemia."],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Routine supplementation: Sri Lanka provides iron, folic acid, calcium and vitamin C supplements in antenatal care; follow the national schedule. Folic acid 400 micrograms before conception and in the first trimester (5 mg for high-risk women).",
        "- Treat iron deficiency with oral elemental iron 40 to 80 mg daily (alternate days may improve absorption), with a repeat haemoglobin after 2 to 3 weeks.",
        "- IV iron after the first trimester for intolerance, non-response or late presentation (from 34 weeks).",
        "- Deworming (mebendazole) in the second trimester where hookworm is common.",
        "- Transfusion only for severe anaemia with symptoms or bleeding.",
        "- Plan delivery in hospital for haemoglobin under 100 g/L; active management of the third stage.",
      ],
    },
  ],

  "antenatal-care": [
    {
      id: "overview",
      heading: "Overview",
      body: ["Antenatal care aims to keep mother and baby healthy, detect problems early and prepare for birth and parenthood. Sri Lanka's free public health midwife (PHM) network and clinic system has produced one of the lowest maternal mortality ratios in South Asia."],
    },
    {
      id: "booking",
      heading: "Booking visit (ideally before 10 to 12 weeks)",
      body: [
        "- History: dates, previous pregnancies, medical and family history, medicines, mental health, social circumstances and domestic violence.",
        "- Examination: weight, height and BMI, blood pressure, heart, breasts, thyroid.",
        "- Tests: full blood count, blood group and antibodies, syphilis (VDRL), HIV, hepatitis B, urine for protein and asymptomatic bacteriuria, glucose screening, haemoglobinopathy screening where relevant.",
        "- Dating ultrasound (11 to 14 weeks) with nuchal translucency for aneuploidy screening where offered.",
        "- Advice: folic acid, iron, diet, no alcohol or smoking, food hygiene, tetanus-diphtheria vaccination, influenza and pertussis vaccination where available, dental care.",
        "- Risk assessment: aspirin for pre-eclampsia risk; thromboprophylaxis assessment; plan for gestational diabetes screening.",
      ],
    },
    {
      id: "schedule",
      heading: "Visits and checks",
      body: [
        "- WHO recommends at least 8 contacts; Sri Lankan practice combines PHM home visits and clinic visits.",
        "- Each visit: blood pressure, urine protein, symphysis-fundal height from 24 weeks (plotted on a chart), fetal heart, presentation from 36 weeks, fetal movements, mental wellbeing.",
        "- Anomaly scan at 18 to 22 weeks.",
        "- Repeat full blood count and antibodies at 28 weeks; anti-D prophylaxis for Rh-negative women.",
        "- External cephalic version at 36 to 37 weeks for breech; discuss birth plans and induction for prolonged pregnancy (41 weeks).",
      ],
    },
    {
      id: "postnatal",
      heading: "Postnatal care",
      body: ["- Home visits by the public health midwife in the first 10 days and at 42 days: check bleeding, uterine involution, perineum, breasts and feeding, blood pressure, mood (screen for postnatal depression with the Edinburgh scale), and the baby.", "- Contraception and birth spacing advice, continued iron and vitamin supplements, and a postnatal check at 6 weeks."],
    },
    {
      id: "red-flags",
      heading: "Warning signs to teach every woman",
      body: ["Vaginal bleeding, severe headache or visual disturbance, swelling of face and hands, convulsions, severe abdominal pain, reduced fetal movements, leaking fluid, fever, breathlessness: seek care immediately."],
    },
  ],

  "preterm-labour": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Regular contractions with cervical change before 37 completed weeks. Preterm birth is the leading cause of neonatal death and long-term disability."],
    },
    {
      id: "aetiology",
      heading: "Risk factors",
      body: ["- Previous preterm birth or mid-trimester loss, short cervix, cervical surgery (cone biopsy, LLETZ), multiple pregnancy, polyhydramnios, uterine anomalies.", "- Infection (bacterial vaginosis, UTI, chorioamnionitis), antepartum haemorrhage, pre-eclampsia (iatrogenic delivery), smoking, low BMI, young or older age, short interpregnancy interval."],
    },
    {
      id: "investigations",
      heading: "Diagnosis",
      body: ["- Speculum examination (exclude ruptured membranes, assess the cervix).", "- Transvaginal cervical length (under 15 mm suggests preterm labour) and/or fetal fibronectin from 30 weeks to help decide treatment.", "- Urine and vaginal swabs, CTG, full blood count and CRP."],
    },
    {
      id: "management",
      heading: "Management (NICE NG25)",
      body: [
        "- Antenatal corticosteroids from 24 to 34 weeks (consider from 22 and up to 35 + 6): betamethasone 12 mg IM two doses 24 hours apart, or dexamethasone four doses of 6 mg 12-hourly (WHO).",
        "- Tocolysis to allow steroids and transfer (not beyond 48 hours): nifedipine first line, or atosiban; between 24 and 34 weeks.",
        "- Magnesium sulfate for fetal neuroprotection from 24 to 30 weeks (consider up to 34) if birth is expected within 24 hours.",
        "- In utero transfer to a unit with appropriate neonatal care.",
        "- Intrapartum antibiotics for GBS prophylaxis.",
        "- Delayed cord clamping and neonatal team at birth.",
      ],
    },
    {
      id: "prevention",
      heading: "Prevention",
      body: ["- Women with a previous preterm birth or short cervix: vaginal progesterone or cervical cerclage.", "- Treat asymptomatic bacteriuria, stop smoking, adequate birth spacing."],
    },
  ],

  "prelabour-rupture-of-membranes": [
    {
      id: "definition",
      heading: "Definition",
      body: [
        "- Prelabour rupture of membranes (PROM): rupture of the fetal membranes before labour at term (37 weeks or more). About 60% labour within 24 hours.",
        "- Preterm prelabour rupture of membranes (PPROM): before 37 weeks; complicates 2 to 3% of pregnancies and causes about a third of preterm births.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: ["- Sudden gush or steady trickle of clear fluid from the vagina.", "- Signs of chorioamnionitis: fever, maternal or fetal tachycardia, uterine tenderness, offensive discharge."],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Sterile speculum examination: pooling of liquor in the posterior fornix (avoid digital examination in PPROM, which increases infection).", "- If uncertain: test vaginal fluid for IGFBP-1 or PAMG-1.", "- High vaginal swab, CRP and full blood count, CTG; ultrasound for liquor volume and presentation."],
    },
    {
      id: "management",
      heading: "Management (NICE NG25, RCOG Green-top 73)",
      body: [
        "Term PROM:",
        "- Offer induction of labour immediately or within 24 hours; antibiotics if GBS-positive or signs of infection.",
        "PPROM:",
        "- Erythromycin 250 mg four times a day for 10 days (or until labour) to prolong pregnancy and reduce infection. Avoid co-amoxiclav (necrotising enterocolitis).",
        "- Antenatal corticosteroids; magnesium sulfate if birth is imminent under 30 weeks.",
        "- Monitor for chorioamnionitis (temperature, pulse, CTG, CRP).",
        "- Plan delivery at 37 weeks if there are no complications (34 weeks in some protocols or if GBS-positive).",
        "- Chorioamnionitis: IV broad-spectrum antibiotics and expedite delivery.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Chorioamnionitis and maternal sepsis, cord prolapse, placental abruption, preterm birth, pulmonary hypoplasia and limb contractures with early PPROM, neonatal sepsis."],
    },
  ],

  "abnormal-ctg": [
    {
      id: "overview",
      heading: "Overview",
      body: ["The cardiotocograph (CTG) records fetal heart rate and uterine contractions. It has high sensitivity but poor specificity for fetal hypoxia, so interpretation is in the context of the whole clinical picture."],
    },
    {
      id: "features",
      heading: "Features to assess (DR C BRAVADO)",
      body: [
        "- Define Risk; Contractions (number in 10 minutes; over 5 is tachysystole).",
        "- Baseline Rate: normal 110 to 160 bpm.",
        "- Variability: normal 5 to 25 bpm; reduced under 5 bpm for over 50 minutes is abnormal; saltatory over 25 bpm.",
        "- Accelerations: reassuring.",
        "- Decelerations: early (mirror contractions, head compression), variable (cord compression; concerning if lasting over 60 seconds, with loss of variability or slow recovery), late (start after the peak of contraction; placental insufficiency), prolonged (over 3 minutes).",
        "- Overall assessment.",
      ],
    },
    {
      id: "classification",
      heading: "Classification (NICE NG229 and FIGO)",
      body: [
        "- Normal: all features reassuring.",
        "- Suspicious (FIGO) or non-reassuring: one feature abnormal without signs of hypoxia.",
        "- Pathological: rising baseline, reduced variability, repetitive late or prolonged decelerations, or a sinusoidal pattern.",
        "Look for intrapartum causes: maternal hypotension, tachysystole (oxytocin), cord prolapse, abruption, uterine rupture, infection (fetal tachycardia).",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Treat the cause: left lateral position, IV fluids for hypotension, reduce or stop oxytocin, tocolysis (terbutaline) for tachysystole, treat fever.",
        "- Pathological CTG: senior review; fetal blood sampling where used, or expedite birth.",
        "- Prolonged bradycardia (under 100 bpm for over 3 minutes): call for help; if not recovering by 9 minutes, deliver urgently (category 1 caesarean or instrumental birth).",
        "- Document interpretation hourly with a clear plan.",
      ],
    },
    {
      id: "complications",
      heading: "Consequences of missed fetal hypoxia",
      body: ["- Metabolic acidosis at birth (cord pH under 7.05 with base deficit over 12), hypoxic-ischaemic encephalopathy, cerebral palsy, stillbirth or neonatal death. Over-interpretation also has costs: unnecessary caesarean and instrumental births."],
    },
  ],

  "ectopic-pregnancy": [
    {
      id: "definition",
      heading: "Definition",
      body: ["A pregnancy implanted outside the uterine cavity, over 95% in the fallopian tube (usually the ampulla). Ruptured ectopic pregnancy is a leading cause of first-trimester maternal death."],
    },
    {
      id: "aetiology",
      heading: "Risk factors",
      body: ["- Previous ectopic, tubal surgery or sterilisation, pelvic inflammatory disease (chlamydia), IVF, smoking, intrauterine device in place (pregnancies are rare, but a higher proportion are ectopic), progestogen-only contraception, endometriosis. Many have no risk factors."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Typically 6 to 8 weeks of amenorrhoea, lower abdominal pain (often one-sided), then vaginal bleeding or brown discharge.",
        "- Shoulder tip pain, dizziness, diarrhoea or pain on defecation (blood in the pouch of Douglas).",
        "- Rupture: collapse, shock, peritonism.",
        "- Cervical motion tenderness, adnexal tenderness or mass.",
        "Consider ectopic pregnancy in any woman of reproductive age with abdominal pain or collapse: do a pregnancy test.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Urine pregnancy test.",
        "- Transvaginal ultrasound: an empty uterus with an adnexal mass (inhomogeneous mass or gestational sac), free fluid.",
        "- Serum hCG: in a pregnancy of unknown location, repeat at 48 hours. A rise of over 63% suggests intrauterine pregnancy; a fall of over 50% suggests failing pregnancy; anything between suggests ectopic.",
        "- Full blood count, group and save, Rh status.",
      ],
    },
    {
      id: "management",
      heading: "Management (NICE NG126)",
      body: [
        "- Ruptured or unstable: resuscitate and emergency laparoscopy (or laparotomy) with salpingectomy.",
        "- Surgical (laparoscopic salpingectomy, or salpingotomy if the other tube is damaged): for significant pain, a mass 35 mm or more, fetal heartbeat, or hCG 5,000 IU/L or more.",
        "- Medical (methotrexate 50 mg/m² IM): for stable women with no significant pain, an unruptured mass under 35 mm, no heartbeat, hCG under 1,500 IU/L (up to 5,000 with discussion), and able to attend follow-up. Monitor hCG on days 4 and 7. Avoid pregnancy for 3 months after methotrexate.",
        "- Expectant management for selected women with low and falling hCG.",
        "- Anti-D for Rh-negative women having surgery.",
      ],
    },
  ],

  miscarriage: [
    {
      id: "definition",
      heading: "Definition",
      body: ["Spontaneous loss of a pregnancy before 24 weeks (WHO uses 22 weeks or 500 g). It affects about 1 in 5 confirmed pregnancies, mostly in the first trimester. Recurrent miscarriage: three or more consecutive losses (two in some guidelines)."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: ["- Chromosomal abnormalities (about half of first-trimester losses).", "- Increasing maternal age, previous miscarriage, smoking, alcohol, obesity, uncontrolled diabetes or thyroid disease, antiphospholipid syndrome, uterine anomalies, cervical weakness (second trimester), infection."],
    },
    {
      id: "classification",
      heading: "Types",
      body: [
        "- Threatened: bleeding with a closed os and a viable pregnancy.",
        "- Inevitable: bleeding with an open os.",
        "- Incomplete: some tissue passed, some retained.",
        "- Complete: all tissue passed, os closed, empty uterus.",
        "- Missed (silent): non-viable pregnancy on ultrasound without symptoms.",
        "- Septic: infected retained products (fever, offensive discharge, tenderness).",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Transvaginal ultrasound. Diagnose miscarriage when the crown-rump length is 7 mm or more without a heartbeat, or the mean sac diameter is 25 mm or more without a fetal pole; otherwise repeat in 7 to 14 days.",
        "- Serum hCG if the location is unknown; full blood count, group and Rh.",
      ],
    },
    {
      id: "management",
      heading: "Management (NICE NG126)",
      body: [
        "- Threatened: reassure; vaginal progesterone (400 mg twice daily until 16 weeks) for women with bleeding and a previous miscarriage.",
        "- Expectant management for 7 to 14 days first line; return for heavy bleeding, pain or fever.",
        "- Medical: mifepristone 200 mg then misoprostol 800 micrograms 48 hours later for missed miscarriage; misoprostol alone for incomplete miscarriage.",
        "- Surgical: manual vacuum aspiration under local anaesthetic, or surgical management under general anaesthetic, especially for heavy bleeding, infection or patient preference.",
        "- Septic miscarriage: IV antibiotics and evacuation.",
        "- Anti-D for Rh-negative women having surgical management or after 12 weeks.",
        "- Emotional support; recurrent miscarriage needs investigation (antiphospholipid antibodies, karyotype, uterine imaging).",
      ],
    },
  ],

  contraception: [
    {
      id: "overview",
      heading: "Overview",
      body: ["Effective contraception prevents unintended pregnancy and supports birth spacing, reducing maternal and infant deaths. Sri Lanka's Family Health Bureau provides free methods through public health midwives and clinics. Eligibility is guided by the UK Medical Eligibility Criteria (UKMEC) or WHO MEC (categories 1 to 4)."],
    },
    {
      id: "methods",
      heading: "Methods by effectiveness (typical use)",
      body: [
        "Long-acting reversible contraception (LARC), over 99%:",
        "- Copper IUD (up to 10 years; also emergency contraception within 5 days).",
        "- Levonorgestrel IUS (3 to 8 years; reduces heavy bleeding).",
        "- Etonogestrel implant (3 years).",
        "Hormonal short-acting:",
        "- Injectable DMPA every 13 weeks (popular in Sri Lanka; delayed return of fertility, reduced bone density).",
        "- Combined oral contraceptive pill, patch and ring (about 91%).",
        "- Progestogen-only pill (desogestrel; 12-hour window).",
        "Barrier and others:",
        "- Male condom (about 82%; protects against STIs), female condom, fertility awareness, lactational amenorrhoea (98% in the first 6 months if fully breastfeeding and amenorrhoeic).",
        "Permanent:",
        "- Female sterilisation (laparoscopic tubal occlusion, mini-laparotomy postpartum) and vasectomy (azoospermia confirmed after about 12 weeks).",
      ],
    },
    {
      id: "contraindications",
      heading: "Key contraindications to combined hormonal contraception (UKMEC 4)",
      body: ["- Migraine with aura, history of VTE, known thrombogenic mutation, under 6 weeks postpartum if breastfeeding, smoking 15 or more cigarettes a day at age 35 or over, BP 160/95 or more, ischaemic heart disease or stroke, current breast cancer, severe liver disease, antiphospholipid antibodies, major surgery with prolonged immobilisation."],
    },
    {
      id: "emergency",
      heading: "Emergency contraception",
      body: ["- Copper IUD within 5 days of unprotected sex (or of earliest likely ovulation): the most effective.", "- Ulipristal acetate 30 mg within 120 hours.", "- Levonorgestrel 1.5 mg within 72 hours (3 mg if BMI over 26 or weight over 70 kg, or with enzyme inducers)."],
    },
    {
      id: "counselling",
      heading: "Counselling",
      body: ["- Discuss effectiveness, side effects, return to fertility, STI protection, the woman's preferences and medical eligibility.", "- Postpartum: progestogen-only methods and IUDs (within 48 hours or after 4 weeks) are suitable; avoid combined methods for 6 weeks if breastfeeding.", "- Drug interactions: enzyme inducers (rifampicin, carbamazepine) reduce the effect of hormonal methods."],
    },
  ],

  "cervical-screening": [
    {
      id: "overview",
      heading: "Overview",
      body: ["Cervical cancer is caused by persistent infection with high-risk human papillomavirus (HPV, mainly types 16 and 18). Screening finds and treats pre-cancerous changes (cervical intraepithelial neoplasia, CIN) before cancer develops; HPV vaccination prevents infection."],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: ["HPV infects the transformation zone. Viral proteins E6 and E7 inactivate p53 and Rb, allowing abnormal cell growth. Most infections clear within 2 years; persistent infection can progress through CIN 1 to CIN 3 and then invasive cancer over 10 to 20 years."],
    },
    {
      id: "screening",
      heading: "Screening approach",
      body: [
        "- WHO recommends HPV DNA testing as the primary screen from age 30, every 5 to 10 years (from 25 in women with HIV, every 3 to 5 years).",
        "- Sri Lanka's Well Woman Clinics offer screening at 35 and 45 years, with a move from Pap smears to HPV testing; follow current national guidance.",
        "- HPV-positive: reflex cytology (or visual inspection with acetic acid, VIA, in low-resource settings); abnormal results lead to colposcopy.",
      ],
    },
    {
      id: "management",
      heading: "Management of abnormal results",
      body: [
        "- Colposcopy with biopsy: acetowhite areas and abnormal vessels identified with acetic acid and iodine.",
        "- CIN 1: usually watchful waiting with repeat testing.",
        "- CIN 2 to 3: treatment by large loop excision of the transformation zone (LLETZ) or ablation (cryotherapy, thermal ablation in screen-and-treat programmes).",
        "- Test of cure with HPV testing 6 months after treatment.",
        "- LLETZ slightly increases the risk of preterm birth in later pregnancies.",
      ],
    },
    {
      id: "prevention",
      heading: "Prevention",
      body: ["- HPV vaccination (Sri Lanka's EPI gives it in Grade 6), ideally before sexual debut.", "- Condoms, stopping smoking, and screening even after vaccination."],
    },
  ],

  "abnormal-uterine-bleeding": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Bleeding from the uterus that is abnormal in regularity, volume, frequency or duration, outside pregnancy. Heavy menstrual bleeding is excessive loss that interferes with physical, social, emotional or material quality of life."],
    },
    {
      id: "aetiology",
      heading: "Causes (FIGO PALM-COEIN)",
      body: [
        "Structural (PALM):",
        "- Polyp, Adenomyosis, Leiomyoma (fibroids), Malignancy and hyperplasia.",
        "Non-structural (COEIN):",
        "- Coagulopathy (von Willebrand disease, anticoagulants), Ovulatory dysfunction (PCOS, thyroid disease, adolescence, perimenopause), Endometrial, Iatrogenic (IUD, hormones), Not yet classified.",
        "Always exclude pregnancy-related bleeding.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Assessment",
      body: [
        "- Menstrual history, flooding, clots, intermenstrual or postcoital bleeding (consider cervical pathology), pain, pressure symptoms, symptoms of anaemia.",
        "- Contraceptive and fertility wishes; drugs; bleeding history (easy bruising) in adolescents.",
        "- Examination: abdominal, speculum (cervix), bimanual (uterine size, masses).",
        "- Postmenopausal bleeding is endometrial cancer until proven otherwise.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Full blood count (anaemia), ferritin; pregnancy test; thyroid function and coagulation screen if indicated.",
        "- Pelvic ultrasound (transvaginal) for structural causes.",
        "- Endometrial biopsy (pipelle) or hysteroscopy for women over 45, persistent intermenstrual bleeding, treatment failure, or risk factors for hyperplasia (obesity, PCOS, tamoxifen). Postmenopausal bleeding: ultrasound for endometrial thickness (over 4 mm needs biopsy).",
        "- Cervical screening if due.",
      ],
    },
    {
      id: "management",
      heading: "Management (NICE NG88)",
      body: [
        "- Treat anaemia (iron).",
        "- First line for heavy menstrual bleeding without major structural cause: levonorgestrel IUS.",
        "- Alternatives: tranexamic acid (during menstruation), NSAIDs (mefenamic acid), combined hormonal contraception, cyclical oral progestogens.",
        "- Fibroids: the above, GnRH analogues before surgery, ulipristal is restricted; uterine artery embolisation, myomectomy or hysterectomy.",
        "- Surgical: endometrial ablation for those who have completed their family; hysterectomy when other treatments fail.",
        "- Acute heavy bleeding: resuscitate; high-dose progestogens or tranexamic acid; consider hysteroscopy or dilatation and curettage.",
      ],
    },
  ],

  "ovarian-cysts-and-torsion": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Ovarian cysts are fluid-filled sacs in or on the ovary. Most in premenopausal women are functional and benign. Ovarian torsion is twisting of the ovary on its ligaments, cutting off the blood supply: a gynaecological emergency."],
    },
    {
      id: "classification",
      heading: "Types",
      body: [
        "- Functional: follicular cysts, corpus luteum cysts (can bleed).",
        "- Benign neoplasms: mature cystic teratoma (dermoid: the commonest in young women, most likely to tort), serous and mucinous cystadenomas.",
        "- Endometrioma ('chocolate cyst').",
        "- Polycystic ovaries (multiple small follicles).",
        "- Malignant: epithelial ovarian cancer (mostly over 50), germ cell tumours (young women), borderline tumours.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Often found incidentally; pelvic pain or pressure, bloating, urinary frequency.",
        "- Rupture or haemorrhage: sudden pain, peritonism, sometimes shock.",
        "- Torsion: sudden severe unilateral lower abdominal pain with nausea and vomiting, often intermittent; an adnexal mass and tenderness. Usually with a cyst 5 cm or larger.",
        "- Ovarian cancer: persistent bloating, early satiety, pelvic pain, urinary symptoms, ascites, weight loss.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Pregnancy test (exclude ectopic pregnancy).",
        "- Transvaginal ultrasound: size, appearance (simple or complex), IOTA simple rules; Doppler flow (normal flow does not exclude torsion).",
        "- CA-125 in postmenopausal women and when malignancy is suspected; AFP, hCG and LDH in women under 40 with complex masses (germ cell tumours).",
        "- Risk of Malignancy Index (RMI) = ultrasound score × menopausal score × CA-125; over 200 means refer to gynae-oncology.",
      ],
    },
    {
      id: "management",
      heading: "Management (RCOG Green-top 62 and 34)",
      body: [
        "- Premenopausal simple cysts under 5 cm: no follow-up; 5 to 7 cm: yearly ultrasound; over 7 cm: MRI or surgery.",
        "- Postmenopausal: management based on RMI; simple cysts under 5 cm with normal CA-125 can be monitored.",
        "- Persistent or symptomatic benign cysts: laparoscopic cystectomy, preserving ovarian tissue.",
        "- Suspected torsion: urgent laparoscopy and detorsion, preserving the ovary whenever possible even if it looks dark (ovaries often recover); cystectomy.",
        "- Suspected malignancy: refer to a gynaecological oncology team.",
      ],
    },
  ],
};
