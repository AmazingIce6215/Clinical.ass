import type { ArticleSection } from "../types";

/** Full-length versions of the third set of additional topics (gynaecology, psychiatry, community, forensic, ENT and eye). */
export const moreJDeep: Record<string, ArticleSection[]> = {
  "pelvic-inflammatory-disease": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Infection of the upper female genital tract (endometrium, fallopian tubes, ovaries, pelvic peritoneum), usually ascending from the cervix. A leading cause of tubal infertility and ectopic pregnancy."],
    },
    {
      id: "aetiology",
      heading: "Causes and risk factors",
      body: ["- Chlamydia trachomatis and Neisseria gonorrhoeae; Mycoplasma genitalium; anaerobes and bacterial vaginosis organisms; often polymicrobial.", "- Risk factors: young age, new or multiple partners, previous STI or PID, no barrier contraception, recent uterine instrumentation (IUD insertion within 3 weeks, termination)."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Bilateral lower abdominal pain, deep dyspareunia, abnormal vaginal discharge, intermenstrual or postcoital bleeding, fever.",
        "- Cervical motion tenderness and adnexal tenderness on bimanual examination.",
        "- Fitz-Hugh-Curtis syndrome: right upper quadrant pain from perihepatitis.",
        "- Tubo-ovarian abscess: severe pain, high fever, adnexal mass.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Pregnancy test (exclude ectopic).", "- Endocervical swabs (NAAT) for chlamydia, gonorrhoea, M. genitalium; HIV and syphilis testing.", "- Full blood count, CRP; ultrasound for abscess.", "- Diagnosis is clinical: a low threshold for treatment is justified because of long-term harm. Laparoscopy if uncertain."],
    },
    {
      id: "management",
      heading: "Management (BASHH 2019, WHO)",
      body: [
        "- Outpatient: IM ceftriaxone 1 g single dose plus oral doxycycline 100 mg twice daily and metronidazole 400 mg twice daily for 14 days (or ofloxacin plus metronidazole).",
        "- Admit for severe illness, tubo-ovarian abscess, pregnancy, failure of oral therapy, or uncertain diagnosis: IV ceftriaxone plus doxycycline and metronidazole; drainage of abscess.",
        "- An IUD can usually stay in; remove if no improvement in 72 hours.",
        "- Partner notification and treatment; abstain from sex until both have completed treatment.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Infertility (risk rises with each episode), ectopic pregnancy, chronic pelvic pain, tubo-ovarian abscess, recurrence."],
    },
  ],

  fibroids: [
    {
      id: "definition",
      heading: "Definition",
      body: ["Uterine fibroids (leiomyomas) are benign smooth muscle tumours of the myometrium, present in up to 70% of women by age 50. Classified by location: submucosal, intramural, subserosal, pedunculated (FIGO types 0 to 8)."],
    },
    {
      id: "aetiology",
      heading: "Risk factors",
      body: ["Oestrogen and progesterone dependent: grow in reproductive years and shrink after menopause. Risk factors: African ancestry, nulliparity, early menarche, obesity, family history. Pregnancy and the combined pill reduce risk."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Often asymptomatic.",
        "- Heavy menstrual bleeding (especially submucosal), iron deficiency anaemia.",
        "- Pressure: urinary frequency, constipation, abdominal swelling.",
        "- Subfertility and miscarriage (submucosal).",
        "- Pain from red degeneration (pregnancy), torsion of a pedunculated fibroid.",
        "- Enlarged, irregular, firm uterus on examination.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Full blood count.", "- Pelvic ultrasound (transvaginal and abdominal); MRI for surgical planning.", "- Hysteroscopy for submucosal fibroids.", "- Rapid growth after menopause raises concern for leiomyosarcoma (rare)."],
    },
    {
      id: "management",
      heading: "Management (NICE NG88)",
      body: [
        "- Asymptomatic: no treatment.",
        "- Heavy bleeding with fibroids under 3 cm not distorting the cavity: levonorgestrel IUS, tranexamic acid, NSAIDs, hormonal contraception.",
        "- Larger fibroids: GnRH agonists (shrink fibroids before surgery, short-term), relugolix combination therapy.",
        "- Surgery: hysteroscopic resection (submucosal), myomectomy (to preserve fertility), hysterectomy.",
        "- Uterine artery embolisation as an alternative to surgery.",
        "- Red degeneration in pregnancy: rest and analgesia (avoid NSAIDs in the third trimester).",
      ],
    },
  ],

  endometriosis: [
    {
      id: "definition",
      heading: "Definition",
      body: ["A chronic oestrogen-dependent inflammatory condition in which endometrial-like tissue grows outside the uterus (ovaries, pelvic peritoneum, uterosacral ligaments, pouch of Douglas, bowel, bladder). Affects about 1 in 10 women of reproductive age. Adenomyosis is endometrial tissue within the myometrium."],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: ["Retrograde menstruation (Sampson's theory), coelomic metaplasia, and lymphatic or vascular spread, with immune and genetic factors. Cyclical bleeding of ectopic tissue causes inflammation, adhesions and endometriomas."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Cyclical pelvic pain and severe dysmenorrhoea, deep dyspareunia, chronic pelvic pain, dyschezia (painful defecation), dysuria.",
        "- Subfertility.",
        "- Tender uterosacral nodules, fixed retroverted uterus, adnexal mass (endometrioma).",
        "- Average diagnostic delay of 7 to 10 years: take symptoms seriously.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations (NICE NG73, ESHRE 2022)",
      body: ["- Transvaginal ultrasound (endometriomas, deep disease); MRI for deep endometriosis.", "- Laparoscopy with biopsy is the definitive test but is no longer required before starting empirical treatment.", "- CA-125 is not useful for diagnosis."],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Analgesia: NSAIDs and paracetamol.",
        "- Hormonal treatment: combined hormonal contraception (continuous), progestogens (desogestrel, dienogest, levonorgestrel IUS); GnRH agonists or antagonists with add-back therapy as second line.",
        "- Surgery: laparoscopic excision or ablation of lesions, cystectomy for endometriomas over 3 cm, adhesiolysis; complex deep disease in specialist centres; hysterectomy with excision in those who have completed their family.",
        "- Fertility: surgery or assisted reproduction (IVF); hormonal treatment does not improve fertility.",
        "- Multidisciplinary pain management and psychological support.",
      ],
    },
  ],

  "obsessive-compulsive-disorder": [
    {
      id: "definition",
      heading: "Definition",
      body: ["A disorder with obsessions (intrusive, unwanted, recurrent thoughts, images or urges causing anxiety) and/or compulsions (repetitive behaviours or mental acts performed to reduce anxiety), taking over an hour a day or causing significant distress or impairment. Lifetime prevalence about 2%."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Common themes: contamination with washing; doubt with checking; symmetry and order; intrusive aggressive, sexual or religious thoughts with mental rituals or reassurance seeking.",
        "- Insight is usually present (thoughts recognised as the person's own and excessive), but varies.",
        "- Related disorders: body dysmorphic disorder, hoarding disorder, trichotillomania, skin picking.",
        "- Common comorbidities: depression, anxiety, tic disorders, eating disorders.",
      ],
    },
    {
      id: "aetiology",
      heading: "Aetiology",
      body: ["Genetic factors, cortico-striato-thalamo-cortical circuit dysfunction, serotonin involvement, and learned avoidance and neutralising that reinforce the cycle. Rarely, sudden onset in children after streptococcal infection (PANDAS)."],
    },
    {
      id: "investigations",
      heading: "Assessment",
      body: ["- Yale-Brown Obsessive Compulsive Scale (Y-BOCS) for severity.", "- Distinguish from psychotic delusions, generalised anxiety (worries about real-life issues), and obsessive-compulsive personality disorder (traits valued by the person)."],
    },
    {
      id: "management",
      heading: "Management (NICE CG31)",
      body: [
        "- Mild: low-intensity CBT including exposure and response prevention (ERP).",
        "- Moderate: high-intensity CBT with ERP, or an SSRI.",
        "- Severe: combined SSRI and CBT with ERP.",
        "- SSRIs often need higher doses and longer trials (12 weeks) than for depression; clomipramine as an alternative.",
        "- Antipsychotic augmentation (aripiprazole, risperidone) for partial response; specialist services for refractory OCD.",
        "- Family education: avoid accommodating rituals or giving repeated reassurance.",
      ],
    },
  ],

  ptsd: [
    {
      id: "definition",
      heading: "Definition",
      body: ["Post-traumatic stress disorder develops after exposure to an extremely threatening or horrific event (war, assault, sexual violence, disaster such as the 2004 tsunami, serious accidents). Symptoms last at least several weeks and cause significant impairment. Complex PTSD (ICD-11) adds problems with emotion regulation, self-worth and relationships after prolonged trauma."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Re-experiencing: intrusive memories, flashbacks, nightmares.",
        "- Avoidance of reminders, thoughts and feelings related to the trauma.",
        "- Persistent sense of current threat: hypervigilance, exaggerated startle, irritability, poor sleep and concentration.",
        "- Common comorbidity: depression, substance misuse, suicidal thoughts.",
      ],
    },
    {
      id: "aetiology",
      heading: "Risk factors",
      body: ["Severity and type of trauma (interpersonal violence is highest risk), previous trauma, pre-existing mental illness, lack of social support after the event, ongoing stress. Conflict and displacement history in parts of Sri Lanka make PTSD an important clinical problem."],
    },
    {
      id: "investigations",
      heading: "Assessment",
      body: ["- Screening tools (PCL-5, Trauma Screening Questionnaire).", "- Ask about suicide risk, substance use, and current safety (ongoing domestic violence)."],
    },
    {
      id: "management",
      heading: "Management (NICE NG116)",
      body: [
        "- Psychological first aid after trauma; avoid single-session debriefing (not helpful).",
        "- First line: trauma-focused CBT or EMDR (eye movement desensitisation and reprocessing).",
        "- Drugs if psychological therapy is declined or ineffective: SSRIs (sertraline) or venlafaxine; prazosin may help nightmares; antipsychotics for severe symptoms not responding.",
        "- Avoid benzodiazepines.",
        "- Address safety, social needs, and comorbid depression and substance use.",
      ],
    },
  ],

  "eating-disorders": [
    {
      id: "definition",
      heading: "Definition",
      body: [
        "- Anorexia nervosa: restriction of intake leading to significantly low body weight (BMI under 18.5 in adults), intense fear of gaining weight, and disturbed body image.",
        "- Bulimia nervosa: recurrent binge eating with compensatory behaviours (vomiting, laxatives, fasting, excessive exercise) at least weekly, with normal or high weight.",
        "- Binge eating disorder: recurrent binges without compensatory behaviours.",
        "- ARFID: avoidant restrictive food intake not driven by body image.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Anorexia: weight loss, amenorrhoea, cold intolerance, dizziness, lanugo hair, bradycardia, hypotension, hypothermia, peripheral oedema.",
        "- Bulimia: swollen parotid glands, dental erosion, Russell's sign (calluses on knuckles), fluctuating weight.",
        "- Psychological: preoccupation with food and weight, depression, anxiety, obsessionality, self-harm.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations and risk assessment",
      body: [
        "- Weight, height, BMI (centile in children), temperature, pulse, lying and standing BP, SUSS test (sit up, squat, stand) for muscle weakness.",
        "- Full blood count, electrolytes (hypokalaemia, hypophosphataemia), magnesium, glucose, kidney and liver function, ECG (bradycardia, QTc).",
        "- Use MEED (Medical Emergencies in Eating Disorders) guidance to judge the need for admission.",
      ],
    },
    {
      id: "management",
      heading: "Management (NICE NG69)",
      body: [
        "- Anorexia in adults: eating disorder-focused CBT, MANTRA or SSCM; in young people, family-based therapy.",
        "- Bulimia: guided self-help then CBT-ED; family therapy for young people.",
        "- Binge eating disorder: guided self-help or group CBT-ED.",
        "- Medical stabilisation in hospital when at high risk; nutritional rehabilitation starting cautiously with phosphate, potassium and magnesium monitoring to prevent refeeding syndrome.",
        "- Treat comorbid depression; manage compulsory treatment if life-threatening and lacking capacity.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Arrhythmias and sudden death, refeeding syndrome, osteoporosis, infertility, hypoglycaemia, electrolyte disturbances, suicide. Anorexia has the highest mortality of any psychiatric disorder."],
    },
  ],

  "substance-use-disorders": [
    {
      id: "definition",
      heading: "Definition",
      body: ["A pattern of substance use causing harm or dependence. Dependence (ICD-11) involves impaired control, increasing priority over other activities, and physiological features (tolerance, withdrawal). In Sri Lanka, alcohol (including illicit 'kasippu'), tobacco, cannabis and heroin are the main substances, with rising use of crystal methamphetamine ('ice')."],
    },
    {
      id: "clinical-features",
      heading: "Assessment",
      body: [
        "- Screening: AUDIT or AUDIT-C for alcohol; ASSIST for other substances.",
        "- History: substances, amount, route, pattern, last use, withdrawal symptoms, injecting and sharing, overdoses, legal and social consequences, readiness to change.",
        "- Examination: intoxication or withdrawal, injection sites, liver disease, nutrition, mental state.",
        "- Tests: urine drug screen, liver tests, full blood count, HIV, hepatitis B and C.",
      ],
    },
    {
      id: "pathophysiology",
      heading: "Key intoxication and withdrawal syndromes",
      body: [
        "- Opioids (heroin): intoxication with pinpoint pupils, respiratory depression, coma (naloxone); withdrawal with yawning, dilated pupils, rhinorrhoea, diarrhoea, piloerection (unpleasant but rarely dangerous).",
        "- Stimulants (methamphetamine, cocaine): agitation, psychosis, hyperthermia, tachycardia, stroke, MI; withdrawal with low mood and fatigue.",
        "- Cannabis: anxiety, psychosis, cannabinoid hyperemesis syndrome.",
        "- Alcohol and benzodiazepines: withdrawal can be life-threatening (seizures, delirium).",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Brief interventions and motivational interviewing.",
        "- Alcohol: managed withdrawal, thiamine, relapse prevention (acamprosate, naltrexone, disulfiram), mutual help.",
        "- Opioids: opioid substitution therapy (methadone or buprenorphine) where available, naloxone for overdose prevention, harm reduction (needle and syringe programmes).",
        "- Tobacco: brief advice, nicotine replacement, varenicline.",
        "- Psychosocial interventions, treatment of comorbid mental illness, family support, housing and employment.",
        "- In Sri Lanka, the National Dangerous Drugs Control Board (NDDCB) runs treatment and rehabilitation centres.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Overdose, blood-borne viruses, endocarditis, liver disease, psychosis, depression and suicide, accidents, violence, family and financial harm."],
    },
  ],

  "nutrition-in-public-health": [
    {
      id: "overview",
      heading: "Overview",
      body: ["Sri Lanka faces a double burden of malnutrition: undernutrition (stunting, wasting, low birthweight, micronutrient deficiencies) alongside rising overweight, obesity and diet-related NCDs. Wasting in under-5s remains high for the country's income level."],
    },
    {
      id: "measures",
      heading: "Measuring nutritional status",
      body: [
        "- Children (WHO standards): stunting (height-for-age under −2 SD, chronic), wasting (weight-for-height under −2 SD, acute), underweight (weight-for-age), overweight; MUAC.",
        "- Adults: BMI (Asian cut-offs: overweight 23 and above, obese 25 and above), waist circumference (over 90 cm in men, 80 cm in women for South Asians).",
        "- Micronutrients: haemoglobin (anaemia), urinary iodine, serum retinol, vitamin D.",
      ],
    },
    {
      id: "causes",
      heading: "Causes (UNICEF conceptual framework)",
      body: ["- Immediate: inadequate dietary intake and disease.", "- Underlying: household food insecurity, poor caring and feeding practices, unhealthy environment (water, sanitation), inadequate health services.", "- Basic: poverty, education, gender, economic crises (food price inflation in 2022 worsened food insecurity)."],
    },
    {
      id: "interventions",
      heading: "Interventions",
      body: [
        "- First 1,000 days: maternal nutrition and supplementation (iron, folic acid, calcium), exclusive breastfeeding for 6 months, appropriate complementary feeding from 6 months, Thriposha supplementary food for pregnant women and children.",
        "- Micronutrients: salt iodisation, vitamin A supplementation, iron and folic acid for adolescent girls, deworming, multiple micronutrient powders.",
        "- Growth monitoring and promotion through the CHDR.",
        "- School meals, nutrition education, water and sanitation.",
        "- Obesity and NCD prevention: food labelling (traffic light labelling of sugar in drinks), taxes on sugar-sweetened beverages, salt reduction, physical activity.",
      ],
    },
    {
      id: "deficiencies",
      heading: "Key deficiency diseases",
      body: ["- Iron deficiency anaemia; vitamin A deficiency (night blindness, xerophthalmia, Bitot's spots); iodine deficiency (goitre, cretinism); vitamin D deficiency (rickets); thiamine deficiency (beriberi, Wernicke's); zinc deficiency (growth faltering, diarrhoea)."],
    },
  ],

  "occupational-health": [
    {
      id: "overview",
      heading: "Overview",
      body: ["Occupational health protects and promotes the health of workers by preventing work-related disease and injury and fitting work to the person. In Sri Lanka, important groups include agricultural workers, estate workers, garment factory workers, construction workers, fishermen and migrant workers."],
    },
    {
      id: "hazards",
      heading: "Occupational hazards",
      body: [
        "- Physical: heat (heat stress and possibly CKDu in farmers), noise (hearing loss), vibration, radiation, ergonomics (back pain, repetitive strain).",
        "- Chemical: pesticides (organophosphate poisoning), dusts (silicosis in quarry workers, byssinosis in textiles), solvents, heavy metals (lead).",
        "- Biological: leptospirosis (paddy farmers), TB and blood-borne infections (health workers), zoonoses.",
        "- Psychosocial: stress, shift work, harassment.",
        "- Mechanical: falls, machinery injuries, road traffic crashes.",
      ],
    },
    {
      id: "prevention",
      heading: "Hierarchy of control",
      body: ["From most to least effective: elimination, substitution (safer chemicals), engineering controls (ventilation, guards), administrative controls (training, rotation, rest breaks), personal protective equipment (masks, gloves, boots, ear protection)."],
    },
    {
      id: "services",
      heading: "Occupational health services",
      body: [
        "- Pre-employment and periodic medical examinations; biological monitoring (cholinesterase in pesticide workers, blood lead).",
        "- Workplace inspections and hazard assessment.",
        "- Return-to-work and fitness assessments.",
        "- Legal framework in Sri Lanka: Factories Ordinance, Workmen's Compensation Ordinance; the Occupational Health Unit of the Ministry of Health and the National Institute of Occupational Safety and Health (NIOSH).",
      ],
    },
    {
      id: "clinical",
      heading: "The clinician's role",
      body: ["Always take an occupational history ('What work do you do? Are you exposed to anything? Do symptoms improve on days off?'). Recognise, document and notify occupational diseases, and advise on prevention and compensation."],
    },
  ],

  asphyxia: [
    {
      id: "definition",
      heading: "Definition",
      body: ["In forensic medicine, asphyxia describes deaths from interference with oxygen intake or use. The term is used broadly; the classic signs (petechiae, congestion, cyanosis) are non-specific, so diagnosis rests on the circumstances and specific injuries."],
    },
    {
      id: "classification",
      heading: "Types",
      body: [
        "- Suffocation: smothering (nose and mouth occluded), choking (airway obstruction by a foreign body), entrapment, low-oxygen environments.",
        "- Neck compression: hanging (by body weight; usually suicidal), ligature strangulation (usually homicidal), manual strangulation (throttling; homicidal), arm locks.",
        "- Traumatic (crush) asphyxia: chest compression preventing breathing (crowds, collapsed structures).",
        "- Drowning.",
        "- Sexual asphyxia (autoerotic).",
      ],
    },
    {
      id: "findings",
      heading: "Postmortem findings",
      body: [
        "- Hanging: oblique ligature mark rising towards the knot, not encircling the neck completely, with a gap at the knot; salivary dribble from the angle of the mouth; fractures of the hyoid or thyroid cartilage are uncommon in young people.",
        "- Ligature strangulation: horizontal, complete, encircling mark, usually below the thyroid cartilage; marked congestion and petechiae above the ligature.",
        "- Manual strangulation: fingertip bruises and fingernail abrasions on the neck, deep bruising of neck muscles, fractures of the hyoid and larynx; defence injuries.",
        "- Smothering: abrasions or bruises around the nose and mouth and on the inner lips.",
        "- Drowning: froth at the mouth and nostrils, overinflated waterlogged lungs, water in the stomach; diatoms in bone marrow may support the diagnosis.",
      ],
    },
    {
      id: "interpretation",
      heading: "Interpretation",
      body: ["Distinguish suicide, homicide and accident by the scene, the ligature, injuries, defence wounds, toxicology and history. Hanging is a common method of suicide in Sri Lanka; homicidal hanging is rare and suggested by signs of struggle, other injuries, or intoxication."],
    },
    {
      id: "clinical",
      heading: "Survivors",
      body: ["Survivors of attempted strangulation or hanging need assessment for airway oedema, laryngeal fracture, carotid dissection and hypoxic brain injury, plus documentation of injuries for legal purposes and safeguarding (strangulation in domestic violence predicts later homicide)."],
    },
  ],

  "road-traffic-injuries": [
    {
      id: "overview",
      heading: "Overview",
      body: ["Road traffic injuries are a leading cause of death and disability in young people worldwide. In Sri Lanka, motorcyclists and pedestrians make up most deaths, with three-wheelers, buses and lorries also involved; around 2,500 to 3,000 people die each year."],
    },
    {
      id: "risk-factors",
      heading: "Risk factors (Haddon matrix: human, vehicle, environment)",
      body: [
        "- Human: speeding, drink driving, drug use, fatigue, mobile phone use, inexperience, not wearing helmets or seat belts, child restraints not used.",
        "- Vehicle: poor maintenance, lack of safety features, overloading.",
        "- Environment: poor road design, lighting and crossings, mixed traffic, weak enforcement, delayed emergency care.",
      ],
    },
    {
      id: "patterns",
      heading: "Injury patterns",
      body: [
        "- Pedestrians: bumper fractures of the legs, then head injury from the bonnet or windscreen, then secondary injuries from hitting the ground; run-over injuries.",
        "- Motorcyclists: head injuries (severity reduced by helmets), limb fractures, abrasions (road rash).",
        "- Vehicle occupants: seat belt bruises with abdominal and lumbar injuries, steering wheel and dashboard injuries, whiplash, ejection.",
        "- Forensic examination may help determine who was driving and reconstruct the collision.",
      ],
    },
    {
      id: "prevention",
      heading: "Prevention (WHO Safe System approach)",
      body: ["- Speed management, drink-driving enforcement, mandatory helmets and seat belts, child restraints.", "- Safer roads (footpaths, pedestrian crossings, separation of traffic), safer vehicles, driver training.", "- Post-crash care: emergency number 1990 (Suwa Seriya ambulance service), trauma systems, rehabilitation."],
    },
    {
      id: "medico-legal",
      heading: "Medico-legal aspects",
      body: ["Victims need a medico-legal examination and report; drivers may be examined for alcohol. Deaths are subject to inquest. Accurate documentation of injuries supports both justice and compensation claims."],
    },
  ],

  "red-eye": [
    {
      id: "overview",
      heading: "Overview",
      body: ["Most red eyes are benign (conjunctivitis, subconjunctival haemorrhage), but some threaten sight. Red flags: reduced vision, severe pain, photophobia, abnormal pupil, corneal opacity or ulcer, contact lens wear, trauma or chemical injury, and very high intraocular pressure."],
    },
    {
      id: "differentials",
      heading: "Causes",
      body: [
        "- Conjunctivitis: viral (watery, follicles, preauricular node, highly contagious; adenovirus outbreaks common), bacterial (purulent, sticky), allergic (itchy, bilateral), neonatal (gonococcal or chlamydial: urgent).",
        "- Subconjunctival haemorrhage: painless bright red patch; check BP and anticoagulation.",
        "- Episcleritis (mild, sectoral) and scleritis (severe deep pain, systemic disease such as RA: urgent).",
        "- Keratitis: pain, photophobia, reduced vision; bacterial (contact lenses), herpes simplex (dendritic ulcer on fluorescein), fungal (vegetable matter trauma: common in rural Sri Lanka).",
        "- Anterior uveitis (iritis): pain, photophobia, ciliary flush, small irregular pupil, hypopyon; associations with ankylosing spondylitis, IBD, sarcoidosis.",
        "- Acute angle-closure glaucoma: severe pain, headache, vomiting, haloes, hazy cornea, fixed mid-dilated pupil, rock-hard eye.",
        "- Trauma, foreign body, chemical injury.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Examination",
      body: ["- Visual acuity in every patient (Snellen chart).", "- Pupils, conjunctiva (diffuse vs ciliary injection), cornea with fluorescein, anterior chamber, eye movements.", "- Intraocular pressure if available."],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Viral conjunctivitis: hygiene, cool compresses, lubricants; avoid sharing towels.",
        "- Bacterial: chloramphenicol drops if not settling; neonatal conjunctivitis needs systemic antibiotics.",
        "- Allergic: antihistamine or mast cell stabiliser drops.",
        "- Chemical injury: immediate copious irrigation (at least 20 minutes) before anything else; check pH.",
        "- Same-day ophthalmology for: keratitis, uveitis, scleritis, acute glaucoma (IV acetazolamide, topical pilocarpine and timolol while arranging laser iridotomy), penetrating trauma.",
        "- Do not give topical steroids without slit-lamp examination (they worsen herpetic and fungal keratitis).",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Corneal scarring and perforation (keratitis), secondary glaucoma and cataract (uveitis), permanent visual loss within hours in acute angle closure, endophthalmitis after penetrating injury, and spread of viral conjunctivitis outbreaks."],
    },
  ],

  epistaxis: [
    {
      id: "definition",
      heading: "Definition",
      body: ["Bleeding from the nose. About 90% is anterior, from Kiesselbach's plexus (Little's area) on the anterior septum; posterior bleeds (sphenopalatine artery) are less common but heavier, usually in older adults."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: ["- Local: nose picking, dry air, trauma, upper respiratory infection, foreign body (children), tumours (juvenile angiofibroma in adolescent boys, nasopharyngeal carcinoma).", "- Systemic: anticoagulants and antiplatelets, coagulopathy, thrombocytopenia (dengue, ITP), liver disease, hereditary haemorrhagic telangiectasia, hypertension (associated with persistence rather than a cause)."],
    },
    {
      id: "clinical-features",
      heading: "Assessment",
      body: ["- ABC and haemodynamic status; amount and duration; which side; anticoagulants.", "- Look for the bleeding point with a headlight and nasal speculum after clearing clots."],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- First aid: sit forward, mouth open, pinch the soft part of the nose firmly for 10 to 15 minutes without releasing; ice to the mouth.",
        "- If continuing: topical vasoconstrictor and local anaesthetic, then silver nitrate cautery of a visible anterior bleeding point (one side of the septum only).",
        "- Anterior nasal packing (nasal tampon or ribbon gauze) if cautery fails; admit.",
        "- Posterior bleeding: posterior packing or balloon catheter, ENT admission; endoscopic sphenopalatine artery ligation or embolisation for refractory cases.",
        "- Bloods (full blood count, clotting, group and save) for significant bleeds; review anticoagulants; tranexamic acid may help.",
        "- After: Naseptin cream (chlorhexidine and neomycin; avoid in peanut allergy) to reduce recurrence; avoid nose blowing, heavy lifting and hot drinks for a few days.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Hypovolaemia (elderly), aspiration, pack-related problems (sinusitis, toxic shock syndrome, septal perforation after repeated cautery)."],
    },
  ],

  "otitis-media": [
    {
      id: "definition",
      heading: "Definition",
      body: [
        "- Acute otitis media (AOM): acute infection of the middle ear, very common in children aged 6 to 18 months.",
        "- Otitis media with effusion (glue ear): fluid in the middle ear without acute infection, the commonest cause of hearing loss in children.",
        "- Chronic suppurative otitis media (CSOM): persistent ear discharge through a perforated drum for over 2 weeks; common in low-resource settings.",
      ],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: ["- Viral upper respiratory infection followed by Streptococcus pneumoniae, Haemophilus influenzae or Moraxella catarrhalis.", "- Risk factors: young age, daycare, bottle feeding, passive smoking, cleft palate, Down syndrome, adenoid hypertrophy."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- AOM: ear pain (ear pulling in infants), fever, irritability, reduced hearing; bulging red tympanic membrane; discharge if perforated (pain often eases).",
        "- Glue ear: hearing loss, speech delay, behavioural problems; dull retracted drum with fluid level or bubbles.",
        "- CSOM: painless chronic discharge, hearing loss; cholesteatoma suggested by foul discharge and attic retraction or crust.",
      ],
    },
    {
      id: "management",
      heading: "Management (NICE NG91)",
      body: [
        "- AOM: analgesia (paracetamol or ibuprofen); most resolve in 3 days. No antibiotic or a delayed prescription for most.",
        "- Immediate antibiotics (amoxicillin for 5 to 7 days; clarithromycin if allergic) for: systemically unwell, under 2 with bilateral AOM, otorrhoea, or high risk of complications.",
        "- Glue ear: watchful waiting for 3 months; hearing aids or grommets (ventilation tubes) if persistent with hearing loss.",
        "- CSOM: dry mopping (aural toilet) and topical quinolone drops (ciprofloxacin); ENT for cholesteatoma or persistent perforation (tympanoplasty).",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Perforation, hearing loss, mastoiditis (postauricular swelling, ear pushed forward), facial nerve palsy, labyrinthitis, meningitis, brain abscess, lateral sinus thrombosis. Urgent referral for any intracranial or mastoid signs."],
    },
  ],
};
