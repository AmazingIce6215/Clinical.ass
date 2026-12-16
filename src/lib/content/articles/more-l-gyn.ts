import type { Article, ArticleSection } from "../types";

const checked = { status: "author-checked", checkedAt: "2026-12-16", by: "Orizon editorial" } as const;

type Brief = Omit<Article, "calculators" | "review"> & { calculators?: string[] };
const a = (b: Brief): Article => ({ calculators: [], review: checked, ...b });
const s = (id: string, heading: string, body: string[]): ArticleSection => ({ id, heading, body });

/** Gynaecology, written in full. */
export const moreLGynArticles: Article[] = [
  a({
    slug: "subfertility",
    title: "Subfertility",
    subject: "obstetrics-gynaecology",
    aliases: ["infertility", "IVF", "ovulation induction", "semen analysis", "tubal factor infertility", "clomifene"],
    summary: "Failure to conceive after 1 year of regular unprotected intercourse; it affects about 1 in 7 couples. Causes are male factor, ovulatory disorders (often PCOS), tubal damage (infection, endometriosis), uterine factors and unexplained. Investigate both partners together, and offer treatment by cause: lifestyle change, ovulation induction, surgery, intrauterine insemination or IVF.",
    nutshell: [
      "Investigate after 1 year (earlier if woman 36 or over, or known risk factors such as amenorrhoea, PID, endometriosis, previous surgery).",
      "Basic tests: semen analysis; mid-luteal (day 21 of 28) progesterone for ovulation; rubella immunity, chlamydia screen; tubal patency (HSG or HyCoSy).",
      "Ovarian reserve: AMH and antral follicle count.",
      "Anovulation (PCOS): weight loss, letrozole or clomifene, gonadotropins, ovarian drilling.",
      "IVF for tubal disease, severe male factor (with ICSI), unexplained after 2 years.",
    ],
    redFlags: ["Ovarian hyperstimulation syndrome after treatment (abdominal pain, distension, breathlessness, oliguria).", "Ectopic pregnancy risk after tubal damage and IVF."],
    consultantAsks: ["How do you investigate a subfertile couple?", "What are the causes of female subfertility?", "What is ovarian hyperstimulation syndrome?"],
    sourceIds: ["nice-cg156", "pcos-2023"],
    sections: [
      s("causes", "Causes", ["- Male (about 30%): low sperm count or motility (varicocele, infection, undescended testes, smoking, heat, drugs such as anabolic steroids), obstruction, erectile or ejaculatory dysfunction, hypogonadism, Klinefelter syndrome.", "- Ovulatory (about 25%): PCOS (most), hypothalamic amenorrhoea (low weight, stress, exercise), hyperprolactinaemia, thyroid disease, premature ovarian insufficiency.", "- Tubal (about 20%): pelvic inflammatory disease (chlamydia, gonorrhoea, TB in South Asia), endometriosis, previous pelvic surgery or ectopic.", "- Uterine and cervical: fibroids (submucosal), polyps, adhesions (Asherman's syndrome), congenital anomalies.", "- Unexplained (about 25%).", "- Age is the biggest factor for women: fertility falls from the early 30s and steeply after 37."]),
      s("assessment", "Assessment", ["- Couple history: duration, frequency of intercourse, menstrual history, previous pregnancies, STIs and PID, surgery, medical conditions, drugs, smoking, alcohol, occupation, BMI.", "- Examination: BMI, hirsutism and acne, galactorrhoea, pelvic examination; male genital examination (testicular size, varicocele).", "- Female tests: mid-luteal progesterone (over 30 nmol/L confirms ovulation), FSH and LH (early follicular), prolactin and TFT if irregular cycles, AMH and antral follicle count, pelvic ultrasound, tubal patency (hysterosalpingography or HyCoSy if low risk; laparoscopy and dye if comorbidities), rubella immunity.", "- Male: semen analysis (repeat after 3 months if abnormal; WHO reference values), hormone profile and genetic tests if severe."]),
      s("management", "Management", ["- General: intercourse every 2 to 3 days, folic acid, stop smoking, limit alcohol, healthy BMI (19 to 30), manage stress.", "- Ovulation induction: letrozole (first line in PCOS) or clomifene with ultrasound monitoring (multiple pregnancy risk); metformin adjunct in PCOS; gonadotropins; laparoscopic ovarian drilling; dopamine agonists for hyperprolactinaemia; pulsatile GnRH for hypothalamic amenorrhoea.", "- Tubal: tubal surgery in selected mild disease; IVF; salpingectomy for hydrosalpinges before IVF.", "- Uterine: hysteroscopic resection of septum, polyps, submucosal fibroids, adhesions.", "- Male: treat causes; intrauterine insemination for mild male factor; IVF with intracytoplasmic sperm injection (ICSI) for severe; surgical sperm retrieval; donor sperm.", "- IVF: ovarian stimulation, egg collection, fertilisation, embryo transfer (single embryo transfer to reduce multiple pregnancy); success depends strongly on age.", "- Psychological support; adoption counselling."]),
      s("complications", "Complications of treatment", ["- Ovarian hyperstimulation syndrome: enlarged ovaries and fluid shifts (ascites, pleural effusion), haemoconcentration, VTE, AKI; management is supportive with fluids, analgesia, thromboprophylaxis, paracentesis; prevented by antagonist protocols, GnRH agonist trigger, freezing all embryos.", "- Multiple pregnancy, ectopic and heterotopic pregnancy, egg collection complications (bleeding, infection), emotional and financial strain."]),
      s("context", "Context in Sri Lanka", ["Subfertility carries significant social stigma, often unfairly placed on women. Male factor must be assessed early. IVF is available mainly in the private sector at high cost; government hospitals offer investigations, ovulation induction and IUI. Genital tuberculosis should be considered in tubal disease."]),
    ],
  }),

  a({
    slug: "menopause",
    title: "Menopause",
    subject: "obstetrics-gynaecology",
    aliases: ["perimenopause", "hormone replacement therapy", "HRT", "vasomotor symptoms", "premature ovarian insufficiency", "genitourinary syndrome of menopause"],
    summary: "The permanent end of menstruation from loss of ovarian follicular function, diagnosed after 12 months of amenorrhoea (average age about 50; slightly earlier in South Asia). Symptoms include hot flushes, night sweats, mood change, sleep disturbance and vaginal dryness. HRT is the most effective treatment for symptoms and prevents osteoporosis; individual risks and benefits guide choice.",
    nutshell: [
      "Diagnose clinically in women over 45 with typical symptoms; FSH testing is not needed (except under 45 or suspected POI).",
      "Premature ovarian insufficiency: menopause before 40; give HRT or combined pill until at least the average age of menopause.",
      "HRT: oestrogen alone after hysterectomy; oestrogen with progestogen if uterus present (prevents endometrial hyperplasia).",
      "Transdermal oestrogen does not increase VTE risk; combined HRT slightly increases breast cancer risk with duration.",
      "Vaginal oestrogen for genitourinary symptoms is safe and can be used long term.",
    ],
    redFlags: ["Postmenopausal bleeding: urgent assessment for endometrial cancer.", "Unscheduled bleeding on HRT after 6 months.", "Breast lump."],
    consultantAsks: ["How is menopause diagnosed?", "What are the risks and benefits of HRT?", "What is premature ovarian insufficiency?"],
    sourceIds: ["nice-ng23", "nogg-2022"],
    sections: [
      s("physiology", "Physiology and definitions", ["- Depletion of ovarian follicles leads to falling oestrogen and inhibin and rising FSH and LH.", "- Perimenopause: irregular cycles and symptoms in the years before the final period.", "- Menopause: last menstrual period, confirmed after 12 months of amenorrhoea.", "- Postmenopause: time after menopause.", "- Premature ovarian insufficiency (under 40): idiopathic, autoimmune, genetic (Turner, fragile X premutation), chemotherapy, radiotherapy, surgery; diagnosed with amenorrhoea and raised FSH on two occasions 4 to 6 weeks apart.", "- Surgical menopause after bilateral oophorectomy causes abrupt symptoms."]),
      s("clinical-features", "Clinical features", ["- Vasomotor: hot flushes, night sweats (up to 80% of women, can last years).", "- Psychological: low mood, anxiety, irritability, poor concentration, memory problems.", "- Sleep disturbance, fatigue, joint and muscle pain, reduced libido.", "- Genitourinary syndrome: vaginal dryness, dyspareunia, itching, urinary frequency and urgency, recurrent UTIs.", "- Long-term: osteoporosis and fractures, increased cardiovascular risk."]),
      s("hrt", "Hormone replacement therapy", ["- Indications: troublesome symptoms, premature ovarian insufficiency, prevention of osteoporosis in women under 60 at risk.", "- Regimens: oestrogen-only (no uterus); combined (uterus present): cyclical (sequential) if periods within the last 12 months, continuous combined if postmenopausal over 12 months; levonorgestrel IUS can provide the progestogen.", "- Routes: oral or transdermal (patch, gel, spray); transdermal preferred if VTE risk, migraine, obesity, liver disease.", "- Benefits: relief of vasomotor and mood symptoms, prevents bone loss and fractures, improves genitourinary symptoms, possible cardiovascular benefit if started under 60 (window of opportunity).", "- Risks: breast cancer (small increase with combined HRT, related to duration; little or no increase with oestrogen-only), VTE (oral only), stroke (oral, small), endometrial cancer if unopposed oestrogen with uterus, gallbladder disease.", "- Contraindications: current or past breast cancer, oestrogen-dependent cancer, undiagnosed vaginal bleeding, untreated endometrial hyperplasia, active VTE (relative for transdermal), active liver disease, pregnancy.", "- Review at 3 months then annually; no arbitrary limit on duration."]),
      s("non-hormonal", "Non-hormonal options", ["- Lifestyle: regular exercise, weight management, stop smoking, reduce caffeine and alcohol, layered clothing, cool environment.", "- CBT for vasomotor symptoms and mood.", "- Drugs for vasomotor symptoms when HRT unsuitable: SSRIs or SNRIs (venlafaxine, paroxetine, avoid paroxetine with tamoxifen), gabapentin, clonidine, fezolinetant (neurokinin-3 receptor antagonist).", "- Vaginal moisturisers and lubricants; low-dose vaginal oestrogen.", "- Bone health: calcium, vitamin D, weight-bearing exercise; bisphosphonates if high fracture risk."]),
      s("contraception", "Contraception around the menopause", ["Contraception is needed until 2 years after the last period if under 50, or 1 year if over 50. Women can stop all contraception at 55. HRT is not contraceptive. Progestogen-only methods and IUDs are suitable; the combined pill can be used until 50 if no risk factors."]),
    ],
  }),

  a({
    slug: "amenorrhoea",
    title: "Amenorrhoea",
    subject: "obstetrics-gynaecology",
    aliases: ["primary amenorrhoea", "secondary amenorrhoea", "absent periods", "hypothalamic amenorrhoea", "hyperprolactinaemia", "Asherman's syndrome"],
    summary: "Absence of menstruation. Primary amenorrhoea is no periods by 15 with normal secondary sexual characteristics (or by 13 with none). Secondary amenorrhoea is no periods for 3 months after previously regular cycles (6 months if irregular). Pregnancy is the commonest cause of secondary amenorrhoea; then PCOS, hypothalamic causes, hyperprolactinaemia, premature ovarian insufficiency and thyroid disease.",
    nutshell: [
      "Always do a pregnancy test first.",
      "Classify by level: hypothalamus (weight loss, exercise, stress), pituitary (prolactinoma, Sheehan's), ovary (PCOS, POI, Turner), uterus and outflow tract (Asherman's, imperforate hymen, Müllerian agenesis).",
      "Tests: hCG, FSH, LH, oestradiol, prolactin, TSH, testosterone; pelvic ultrasound.",
      "High FSH: ovarian failure; low or normal FSH with low oestrogen: hypothalamic or pituitary.",
      "Primary amenorrhoea with normal breasts but absent uterus: Müllerian agenesis (MRKH) or androgen insensitivity (karyotype).",
    ],
    redFlags: ["Headache and visual field defects (pituitary tumour).", "Galactorrhoea.", "Very low BMI or eating disorder.", "Cyclical pain with primary amenorrhoea (outflow obstruction: haematocolpos)."],
    consultantAsks: ["How do you investigate secondary amenorrhoea?", "What are the causes of primary amenorrhoea?", "How do you distinguish hypothalamic from ovarian causes?"],
    sourceIds: ["nice-cks-amenorrhoea", "pcos-2023", "es-pituitary-2011"],
    sections: [
      s("primary", "Primary amenorrhoea", ["- Constitutional delay (most common with delayed puberty).", "- Gonadal dysgenesis: Turner syndrome (short stature, high FSH), Swyer syndrome (46,XY).", "- Hypothalamic-pituitary: Kallmann syndrome (anosmia), low weight, excessive exercise, chronic illness, tumours (craniopharyngioma).", "- Anatomical: imperforate hymen or transverse vaginal septum (cyclical pain, haematocolpos, blue bulging membrane), Müllerian agenesis (MRKH: normal breasts and hair, absent uterus and upper vagina, 46,XX).", "- Complete androgen insensitivity syndrome: 46,XY, female phenotype, breasts but scant pubic hair, absent uterus, intra-abdominal testes (gonadectomy after puberty for cancer risk).", "- Congenital adrenal hyperplasia (virilisation)."]),
      s("secondary", "Secondary amenorrhoea", ["- Physiological: pregnancy, breastfeeding, menopause.", "- Hypothalamic: weight loss, anorexia nervosa, excessive exercise, stress, chronic illness.", "- Pituitary: hyperprolactinaemia (prolactinoma, drugs such as antipsychotics and metoclopramide, hypothyroidism), Sheehan's syndrome (pituitary infarction after PPH: failure of lactation), tumours.", "- Ovarian: PCOS, premature ovarian insufficiency.", "- Uterine: Asherman's syndrome (intrauterine adhesions after curettage or infection, including genital TB).", "- Endocrine: thyroid disease, Cushing's syndrome, androgen-secreting tumours.", "- Drugs: progestogen contraceptives (DMPA), antipsychotics, chemotherapy."]),
      s("assessment", "Assessment", ["- History: sexual activity and contraception, weight change, diet and exercise, stress, hot flushes, galactorrhoea, headaches and visual symptoms, hirsutism and acne, drugs, previous uterine surgery or PPH, chronic illness.", "- Examination: BMI, Tanner staging, hirsutism, acanthosis nigricans, thyroid, visual fields, galactorrhoea, external genitalia.", "- Investigations: urine or serum hCG; FSH, LH, oestradiol, prolactin, TSH, total testosterone and SHBG; pelvic ultrasound; karyotype for primary amenorrhoea or POI; MRI pituitary if raised prolactin or hypogonadotropic picture; bone density if prolonged hypo-oestrogenism.", "- Progestogen challenge (withdrawal bleed indicates oestrogenised endometrium and patent outflow) is less used now."]),
      s("management", "Management", ["- Treat cause: weight restoration and reduced exercise for hypothalamic amenorrhoea; dopamine agonist (cabergoline) for prolactinoma; thyroid replacement; PCOS management.", "- Hormone replacement (HRT or combined pill) for hypo-oestrogenic states (POI, hypothalamic) to protect bone.", "- Surgical: hymenotomy for imperforate hymen; hysteroscopic adhesiolysis for Asherman's; vaginal dilators or vaginoplasty in MRKH.", "- Fertility: ovulation induction or assisted reproduction (egg donation for POI, surrogacy for absent uterus).", "- Psychological support, especially for diagnoses such as MRKH, androgen insensitivity and POI."]),
      s("complications", "Consequences of untreated amenorrhoea", ["- Osteoporosis from low oestrogen.", "- Endometrial hyperplasia and cancer with unopposed oestrogen in PCOS (induce withdrawal bleeds at least every 3 to 4 months).", "- Subfertility.", "- Cardiovascular risk in prolonged oestrogen deficiency."]),
    ],
  }),

  a({
    slug: "ovarian-cancer",
    title: "Ovarian cancer",
    subject: "obstetrics-gynaecology",
    aliases: ["epithelial ovarian cancer", "CA-125", "RMI", "ovarian mass", "BRCA ovarian cancer", "germ cell tumour"],
    summary: "Ovarian cancer usually presents late with vague, persistent symptoms: bloating, early satiety, pelvic or abdominal pain and urinary frequency. Most are epithelial (high-grade serous), linked to BRCA mutations in some. Investigate persistent symptoms in women over 50 with CA-125 and ultrasound. Treatment is cytoreductive surgery and platinum chemotherapy, with PARP inhibitors as maintenance.",
    nutshell: [
      "Persistent bloating, early satiety, pelvic or abdominal pain, urinary urgency, especially over 50: check CA-125 (35 IU/mL or more) then ultrasound.",
      "Risk of Malignancy Index (RMI) = ultrasound score × menopausal status × CA-125; over 250 refer to gynaecological oncology.",
      "Risk factors: age, BRCA1 or BRCA2, Lynch syndrome, nulliparity, early menarche or late menopause, endometriosis, HRT; protective: combined pill, pregnancy, breastfeeding, tubal ligation, salpingectomy.",
      "Germ cell tumours in young women: AFP, hCG, LDH.",
      "Treatment: staging laparotomy and maximal debulking, carboplatin and paclitaxel, PARP inhibitors (BRCA or HRD positive).",
    ],
    redFlags: ["Ascites or pelvic mass in an older woman.", "Bowel obstruction in advanced disease.", "Ovarian mass with torsion symptoms."],
    consultantAsks: ["How does ovarian cancer present?", "What is the RMI?", "Who should have risk-reducing surgery?"],
    sourceIds: ["nice-cg122", "nice-ng12"],
    sections: [
      s("pathology", "Pathology", ["- Epithelial (about 90%): high-grade serous (most, many arise from the fallopian tube fimbriae, TP53 mutation, BRCA-associated), low-grade serous, endometrioid and clear cell (associated with endometriosis), mucinous.", "- Germ cell tumours (young women): dysgerminoma (LDH), yolk sac tumour (AFP), choriocarcinoma (hCG), immature teratoma; mature cystic teratoma (dermoid) is benign.", "- Sex cord-stromal: granulosa cell tumour (oestrogen, inhibin; endometrial hyperplasia), Sertoli-Leydig (androgens), fibroma (Meigs' syndrome: ascites and pleural effusion).", "- Metastatic to ovary: Krukenberg tumours (stomach, colon, breast)."]),
      s("clinical-features", "Clinical features", ["- Persistent symptoms more than 12 times a month: abdominal distension or bloating, early satiety or loss of appetite, pelvic or abdominal pain, urinary urgency or frequency.", "- Change in bowel habit, weight loss, fatigue, new IBS symptoms over 50 (rarely IBS).", "- Signs: pelvic or abdominal mass, ascites, pleural effusion, omental cake.", "- Spread: transcoelomic across the peritoneum (most), lymphatic, haematogenous (late)."]),
      s("investigations", "Investigations", ["- CA-125 (can be raised in endometriosis, fibroids, pregnancy, PID, liver disease, any peritoneal irritation).", "- Pelvic and abdominal ultrasound (multilocular, solid areas, bilateral, ascites, metastases score points).", "- RMI calculation; IOTA simple rules or ADNEX model.", "- CT chest, abdomen and pelvis for staging; ascitic or pleural cytology; image-guided biopsy if not suitable for primary surgery.", "- Under 40 with complex mass: AFP, beta-hCG, LDH.", "- FIGO staging (I confined to ovaries; II pelvis; III peritoneum beyond pelvis or nodes; IV distant).", "- Germline genetic testing (BRCA) for all with non-mucinous epithelial cancer."]),
      s("management", "Management", ["- Multidisciplinary gynaecological oncology team.", "- Primary cytoreductive surgery: total abdominal hysterectomy, bilateral salpingo-oophorectomy, omentectomy, peritoneal biopsies, and removal of all visible disease; or neoadjuvant chemotherapy then interval debulking for extensive disease or poor fitness.", "- Chemotherapy: carboplatin and paclitaxel (6 cycles); bevacizumab in some.", "- Maintenance: PARP inhibitors (olaparib, niraparib) for BRCA-mutated or homologous recombination deficient tumours.", "- Fertility-sparing surgery (unilateral salpingo-oophorectomy) for early stage germ cell or borderline tumours in young women.", "- Recurrence: platinum-sensitive versus resistant guides further treatment; palliative care for ascites (paracentesis, indwelling drain) and bowel obstruction."]),
      s("prevention", "Prevention and screening", ["- Population screening with CA-125 and ultrasound does not reduce mortality and is not recommended.", "- BRCA carriers: risk-reducing bilateral salpingo-oophorectomy after childbearing (BRCA1 by 35 to 40; BRCA2 by 40 to 45), which also reduces breast cancer risk in premenopausal women.", "- Opportunistic salpingectomy at hysterectomy or sterilisation may reduce risk.", "- 5-year survival is over 90% for stage I but about 30% for stage III to IV."]),
    ],
  }),

  a({
    slug: "endometrial-cancer",
    title: "Endometrial cancer",
    subject: "obstetrics-gynaecology",
    aliases: ["uterine cancer", "endometrial carcinoma", "postmenopausal bleeding", "endometrial hyperplasia", "Lynch syndrome"],
    summary: "The most common gynaecological cancer in high-income countries and increasing elsewhere, linked to obesity. Most present early with postmenopausal bleeding, so cure rates are high. Risk factors relate to unopposed oestrogen. Investigate postmenopausal bleeding with transvaginal ultrasound (endometrial thickness 4 mm or more) and endometrial biopsy. Treatment is hysterectomy with bilateral salpingo-oophorectomy.",
    nutshell: [
      "Postmenopausal bleeding is endometrial cancer until proven otherwise: urgent referral.",
      "Risk factors: obesity, unopposed oestrogen (HRT without progestogen, PCOS, granulosa cell tumour), nulliparity, early menarche or late menopause, diabetes, tamoxifen, Lynch syndrome.",
      "Protective: combined pill, progestogen IUS, parity, smoking (paradoxically), physical activity.",
      "Transvaginal ultrasound: endometrial thickness 4 mm or more after menopause needs biopsy (pipelle or hysteroscopy).",
      "Treatment: total hysterectomy and bilateral salpingo-oophorectomy (laparoscopic), with adjuvant therapy guided by stage and molecular class.",
    ],
    redFlags: ["Postmenopausal bleeding.", "Intermenstrual or heavy bleeding over 45 not responding to treatment.", "Bleeding on tamoxifen."],
    consultantAsks: ["What are the risk factors for endometrial cancer?", "How do you investigate postmenopausal bleeding?", "What is endometrial hyperplasia?"],
    sourceIds: ["esgo-endometrial-2021", "nice-ng12"],
    sections: [
      s("pathology", "Pathology", ["- Type I (endometrioid, about 80%): oestrogen-dependent, low grade, preceded by atypical hyperplasia, good prognosis.", "- Type II (serous, clear cell, carcinosarcoma): older women, not oestrogen-related, aggressive.", "- Molecular classification (ESGO 2021): POLE-ultramutated (excellent prognosis), mismatch repair deficient (Lynch screening, immunotherapy-responsive), p53-abnormal (poor prognosis), no specific molecular profile.", "- Endometrial hyperplasia without atypia (low risk; progestogen IUS) versus atypical hyperplasia (high risk; hysterectomy usually)."]),
      s("clinical-features", "Clinical features", ["- Postmenopausal bleeding (90%).", "- Premenopausal: intermenstrual, heavy or irregular bleeding, especially with risk factors.", "- Abnormal vaginal discharge, pyometra in elderly women.", "- Advanced: pelvic pain, mass, bowel or bladder symptoms.", "- Incidental finding of abnormal glandular cells on cervical cytology."]),
      s("investigations", "Investigations", ["- Transvaginal ultrasound: endometrial thickness (4 mm or more abnormal after menopause).", "- Endometrial sampling (pipelle in clinic); hysteroscopy with biopsy if sampling inadequate or symptoms persist.", "- MRI pelvis for myometrial invasion and cervical involvement; CT chest, abdomen and pelvis for high-risk histology.", "- Mismatch repair immunohistochemistry for Lynch syndrome screening.", "- FIGO staging (I uterus, II cervical stroma, III adnexa, vagina or nodes, IV bladder, bowel or distant)."]),
      s("management", "Management", ["- Stage I to II: total hysterectomy with bilateral salpingo-oophorectomy (minimally invasive preferred), sentinel lymph node biopsy for staging.", "- Adjuvant therapy by risk: vaginal brachytherapy, external beam radiotherapy, chemotherapy (carboplatin and paclitaxel), immunotherapy (dostarlimab, pembrolizumab) for mismatch repair deficient advanced disease.", "- Fertility-sparing: high-dose progestogens (oral or levonorgestrel IUS) for young women with grade 1 stage IA disease, with close surveillance.", "- Advanced or recurrent: chemotherapy, hormonal therapy (progestogens), immunotherapy, palliative radiotherapy.", "- Unfit for surgery: radiotherapy or progestogens."]),
      s("prognosis", "Prognosis and prevention", ["- 5-year survival about 80% overall, over 90% for stage I.", "- Prevention: weight loss, progestogen protection when using oestrogen, combined pill, levonorgestrel IUS for women with PCOS or hyperplasia.", "- Lynch syndrome carriers: consider risk-reducing hysterectomy and BSO after childbearing; colonoscopy surveillance."]),
    ],
  }),

  a({
    slug: "cervical-cancer",
    title: "Cervical cancer",
    subject: "obstetrics-gynaecology",
    aliases: ["carcinoma of the cervix", "CIN", "cervical screening", "HPV vaccination", "Pap smear", "colposcopy"],
    summary: "Caused by persistent infection with high-risk human papillomavirus (HPV 16 and 18 most often). It is largely preventable by HPV vaccination and screening with treatment of precancerous lesions (CIN). It presents with postcoital or intermenstrual bleeding and discharge. Early disease is treated surgically, locally advanced disease with chemoradiotherapy. WHO aims to eliminate cervical cancer through the 90-70-90 targets.",
    nutshell: [
      "Persistent high-risk HPV causes CIN (cervical intraepithelial neoplasia) which can progress to cancer over 10 to 20 years.",
      "Prevention: HPV vaccine (Sri Lanka vaccinates girls in school at about 10 to 11 years), HPV-based screening, treat CIN 2 to 3 (LLETZ).",
      "Symptoms: postcoital, intermenstrual or postmenopausal bleeding, offensive discharge, pelvic pain.",
      "Stage clinically and with MRI (FIGO 2018).",
      "Early (IA to IB2): radical hysterectomy or fertility-sparing trachelectomy; locally advanced: cisplatin chemoradiotherapy with brachytherapy.",
    ],
    redFlags: ["Postcoital bleeding.", "Visible cervical lesion (refer urgently regardless of smear result).", "Leg swelling, flank pain or fistula in advanced disease."],
    consultantAsks: ["What is the role of HPV in cervical cancer?", "How is cervical cancer staged?", "What are the WHO elimination targets?"],
    sourceIds: ["who-cervical-2021", "esgo-cervical-2023", "nice-ng12"],
    sections: [
      s("pathogenesis", "Pathogenesis and risk factors", ["- High-risk HPV types (16, 18, 31, 33, 45, 52, 58) produce E6 and E7 proteins that inactivate p53 and Rb tumour suppressors.", "- Transformation zone is the site of most lesions.", "- Risk factors: early sexual activity, multiple partners, smoking, immunosuppression (HIV: 6 times higher risk), long-term combined pill use, high parity, lack of screening.", "- Histology: squamous cell carcinoma (about 80%), adenocarcinoma (about 15 to 20%, harder to detect on cytology)."]),
      s("screening", "Screening", ["- WHO recommends primary HPV DNA testing from age 30 every 5 to 10 years (25 for women with HIV, every 3 to 5 years).", "- Cytology (Pap smear) with reflex HPV testing is used in many programmes; Sri Lanka offers screening through Well Woman Clinics, moving towards HPV testing.", "- Positive results lead to triage with cytology, visual inspection with acetic acid (VIA), or colposcopy.", "- 'Screen and treat' approach with VIA and thermal ablation in low-resource settings.", "- CIN 1 usually regresses (observe); CIN 2 to 3 treated with large loop excision of the transformation zone (LLETZ), cold coagulation or ablation; slightly increases preterm birth risk."]),
      s("clinical-features", "Clinical features and staging", ["- Early: often asymptomatic (detected by screening).", "- Abnormal bleeding (postcoital, intermenstrual, postmenopausal), watery or blood-stained offensive discharge, dyspareunia.", "- Advanced: pelvic pain, back and leg pain (nerve involvement), leg oedema, haematuria, rectal bleeding, fistulae, hydronephrosis and kidney failure (stage IIIB).", "- FIGO 2018: I confined to cervix; II beyond uterus but not pelvic wall or lower third of vagina; III pelvic wall, lower third of vagina, hydronephrosis, or nodes; IV bladder, rectum or distant.", "- Investigations: biopsy, examination under anaesthesia, MRI pelvis, CT or PET-CT for nodes and distant spread."]),
      s("management", "Management", ["- IA1: cone biopsy (fertility-sparing) or simple hysterectomy.", "- IA2 to IB2: radical hysterectomy with pelvic lymphadenectomy (open approach favoured after LACC trial), or radical trachelectomy for young women wanting fertility with small tumours.", "- IB3 to IVA: concurrent chemoradiotherapy (weekly cisplatin with external beam radiotherapy) plus brachytherapy; immunotherapy added in some high-risk cases.", "- IVB and recurrence: platinum chemotherapy with bevacizumab and pembrolizumab, palliative radiotherapy.", "- Complications of treatment: bladder dysfunction (radical hysterectomy), radiation proctitis and cystitis, vaginal stenosis, lymphoedema, premature menopause.", "- Palliative care: pain, bleeding, fistulae, kidney failure (nephrostomy decisions)."]),
      s("elimination", "Elimination strategy", ["- WHO 90-70-90 targets by 2030: 90% of girls fully vaccinated with HPV vaccine by 15; 70% of women screened with a high-performance test by 35 and again by 45; 90% of women with precancer treated and 90% with invasive cancer managed.", "- Single-dose HPV vaccination is now recommended by WHO for girls 9 to 14 years.", "- Elimination threshold: fewer than 4 cases per 100,000 women per year."]),
    ],
  }),

  a({
    slug: "pelvic-organ-prolapse",
    title: "Pelvic organ prolapse",
    subject: "obstetrics-gynaecology",
    aliases: ["uterine prolapse", "uterovaginal prolapse", "cystocele", "rectocele", "procidentia", "POP-Q", "vault prolapse"],
    summary: "Descent of pelvic organs (bladder, uterus, vaginal vault, bowel) into or beyond the vagina due to weakness of pelvic floor support, most often after vaginal childbirth and with ageing. Symptoms include a vaginal bulge or 'something coming down', urinary and bowel symptoms and discomfort. Treatment ranges from pelvic floor muscle training and pessaries to surgery.",
    nutshell: [
      "Types: anterior wall (cystocele), posterior wall (rectocele, enterocele), apical (uterine or vault).",
      "Risk factors: vaginal births (especially large babies, prolonged second stage, instrumental), age, menopause, obesity, chronic cough, constipation, heavy lifting, connective tissue disorders.",
      "Grade with POP-Q or Baden-Walker (procidentia = complete prolapse outside the vagina).",
      "First line: pelvic floor muscle training for 16 weeks, lifestyle changes; vaginal pessary (ring, shelf, Gellhorn).",
      "Surgery: anterior or posterior repair, vaginal hysterectomy, sacrospinous fixation, sacrocolpopexy for vault prolapse; avoid transvaginal mesh for prolapse.",
    ],
    redFlags: ["Ulceration or bleeding of a prolapse (exclude malignancy).", "Urinary retention or hydronephrosis with procidentia.", "Pessary complications: discharge, bleeding, fistula."],
    consultantAsks: ["What are the types of prolapse?", "What are the risk factors?", "What are the options for managing prolapse?"],
    sourceIds: ["nice-ng123"],
    sections: [
      s("anatomy", "Anatomy and pathophysiology", ["- Support depends on the levator ani muscles (pelvic floor), endopelvic fascia and ligaments (uterosacral and cardinal ligaments: level I apical support; paravaginal attachments: level II; perineal body: level III).", "- Childbirth stretches and tears muscles and nerves (pudendal); oestrogen deficiency and ageing weaken connective tissue; raised intra-abdominal pressure adds strain."]),
      s("clinical-features", "Clinical features", ["- Sensation of a lump, bulge or dragging in the vagina, worse at the end of the day or after standing.", "- Urinary: frequency, urgency, incomplete emptying, slow stream, need to reduce prolapse to void, stress incontinence (may be masked).", "- Bowel: incomplete evacuation, need to splint the posterior vaginal wall, constipation.", "- Sexual dysfunction, back pain.", "- Examination: Sims' speculum in left lateral position, ask the patient to strain; POP-Q measurements; assess pelvic floor contraction, atrophy, ulceration; bimanual examination for masses."]),
      s("investigations", "Investigations", ["- Urinalysis and culture; post-void residual volume by bladder scan.", "- Urodynamic studies if surgery planned and urinary symptoms present.", "- Renal ultrasound if procidentia (hydronephrosis).", "- Pelvic ultrasound if masses suspected."]),
      s("management", "Management (NICE NG123)", ["- Conservative: watchful waiting for asymptomatic prolapse; weight loss, treat constipation and chronic cough, avoid heavy lifting; supervised pelvic floor muscle training for at least 16 weeks; vaginal oestrogen for atrophy.", "- Pessaries: ring (first choice), shelf, Gellhorn, cube; fitted and changed every 6 months or self-managed; complications include discharge, ulceration, bleeding, rarely fistula.", "- Surgery: anterior colporrhaphy (cystocele), posterior colporrhaphy (rectocele), vaginal hysterectomy with vault suspension (uterine prolapse), uterus-preserving options (sacrohysteropexy, Manchester repair), sacrospinous fixation or sacrocolpopexy (vault prolapse), colpocleisis (vaginal closure for frail women not wanting intercourse).", "- Transvaginal mesh for prolapse is restricted because of serious complications (erosion, pain)."]),
      s("prevention", "Prevention", ["- Good intrapartum care (avoiding prolonged second stage and unnecessary instrumental births), pelvic floor exercises in pregnancy and after birth, managing weight and constipation, smaller families and adequate birth spacing."]),
    ],
  }),

  a({
    slug: "urinary-incontinence",
    title: "Urinary incontinence",
    subject: "obstetrics-gynaecology",
    aliases: ["stress incontinence", "urge incontinence", "overactive bladder", "mixed incontinence", "vesicovaginal fistula", "pelvic floor exercises"],
    summary: "Involuntary leakage of urine, common in women and often under-reported. Stress incontinence (with coughing, sneezing, exercise) results from pelvic floor and urethral sphincter weakness; urge incontinence (with urgency) from detrusor overactivity. Conservative measures (pelvic floor training, bladder training, lifestyle change) help most; drugs and surgery are later options. Obstetric fistula causes continuous leakage.",
    nutshell: [
      "Stress: leakage with raised intra-abdominal pressure; first line supervised pelvic floor muscle training for at least 3 months.",
      "Urge (overactive bladder): urgency, frequency, nocturia; first line bladder training for 6 weeks, then antimuscarinics or mirabegron.",
      "Mixed: treat the predominant component first.",
      "Assess with bladder diary for 3 days, urinalysis, post-void residual, and look for prolapse and atrophy.",
      "Continuous leakage after prolonged obstructed labour or pelvic surgery: vesicovaginal fistula.",
    ],
    redFlags: ["Haematuria, recurrent UTIs, pelvic mass.", "Voiding difficulty or retention with overflow.", "Neurological symptoms (cauda equina, MS, spinal disease).", "Continuous leakage (fistula)."],
    consultantAsks: ["How do you differentiate stress and urge incontinence?", "What is the first-line treatment for each?", "What are the side effects of antimuscarinics?"],
    sourceIds: ["nice-ng123"],
    sections: [
      s("types", "Types and causes", ["- Stress urinary incontinence: urethral hypermobility and intrinsic sphincter deficiency from childbirth, ageing, menopause, obesity, chronic cough, pelvic surgery.", "- Urge incontinence and overactive bladder: idiopathic detrusor overactivity, neurological disease (stroke, Parkinson's, MS, spinal injury), bladder irritants (caffeine, alcohol), UTI, bladder stones or tumour.", "- Mixed incontinence.", "- Overflow incontinence: retention from obstruction (prolapse, pelvic mass) or detrusor underactivity (diabetes, neuropathy, drugs).", "- Functional: mobility or cognitive impairment.", "- Fistula: vesicovaginal or ureterovaginal after obstructed labour (pressure necrosis), hysterectomy, radiotherapy or cancer; continuous leakage."]),
      s("assessment", "Assessment", ["- History: type and severity of leakage, triggers, frequency, nocturia, pad use, fluid intake, caffeine, obstetric history, drugs (diuretics, alpha-blockers), neurological symptoms, bowel function, impact on quality of life.", "- Examination: BMI, abdominal (palpable bladder), pelvic (atrophy, prolapse, pelvic floor contraction strength, cough test), neurological (S2 to S4 sensation if indicated).", "- Bladder diary for at least 3 days.", "- Urinalysis for infection, blood, glucose; post-void residual volume.", "- Urodynamic studies before surgery if mixed, unclear, or previous surgery; not needed before conservative treatment."]),
      s("conservative", "Conservative and drug treatment", ["- Lifestyle: weight loss, reduce caffeine and fizzy drinks, adjust fluid intake (about 1.5 to 2 L/day), stop smoking, treat constipation.", "- Pelvic floor muscle training: at least 8 contractions 3 times a day for at least 3 months, ideally supervised by a physiotherapist.", "- Bladder training for urge: scheduled voiding with gradually increasing intervals over at least 6 weeks.", "- Vaginal oestrogen for atrophy.", "- Overactive bladder drugs: antimuscarinics (oxybutynin, tolterodine, solifenacin; avoid oxybutynin in frail older women due to cognitive effects; side effects dry mouth, constipation, blurred vision, confusion); mirabegron (beta-3 agonist, check BP); review at 4 weeks.", "- Duloxetine for stress incontinence when surgery is not wanted (side effects nausea)."]),
      s("surgery", "Procedures", ["- Stress incontinence: colposuspension (Burch), autologous rectus fascial sling, urethral bulking agents; synthetic midurethral mesh tapes are restricted in some countries because of complications.", "- Refractory overactive bladder: intravesical botulinum toxin A (may need self-catheterisation), percutaneous tibial nerve stimulation, sacral nerve stimulation, augmentation cystoplasty (rarely).", "- Fistula: surgical repair at a specialised centre (vaginal or abdominal approach); prevention through skilled birth attendance and timely caesarean for obstructed labour."]),
      s("impact", "Impact", ["Incontinence causes embarrassment, social isolation, skin problems, falls (rushing to the toilet at night) and depression. Many women consider it a normal part of ageing and do not seek help, so ask directly. Continence products should be provided while treatment takes effect."]),
    ],
  }),

  a({
    slug: "gestational-trophoblastic-disease",
    title: "Gestational trophoblastic disease",
    subject: "obstetrics-gynaecology",
    aliases: ["molar pregnancy", "hydatidiform mole", "complete mole", "partial mole", "choriocarcinoma", "GTN"],
    summary: "Abnormal proliferation of placental trophoblast. Hydatidiform moles (complete and partial) are premalignant; gestational trophoblastic neoplasia (invasive mole, choriocarcinoma, placental site trophoblastic tumour) is malignant but highly curable with chemotherapy. Moles present with bleeding in early pregnancy, a large-for-dates uterus and very high hCG. Evacuate and follow hCG to normal.",
    nutshell: [
      "Complete mole: diploid, all paternal DNA (empty egg fertilised), no fetus, 'snowstorm' on ultrasound, very high hCG.",
      "Partial mole: triploid (two sperm and one egg), some fetal tissue, less hCG rise.",
      "Features: vaginal bleeding, hyperemesis, large uterus, early pre-eclampsia, hyperthyroidism, theca lutein cysts.",
      "Treatment: suction evacuation, histology, then serial hCG until normal (register with a follow-up centre).",
      "Persistent or rising hCG: GTN, treated with methotrexate (low risk) or EMA-CO (high risk); cure rates near 100% for low risk.",
    ],
    redFlags: ["Rising or plateauing hCG after evacuation.", "Haemoptysis or neurological symptoms (lung or brain metastases of choriocarcinoma).", "Persistent bleeding after any pregnancy event (check hCG)."],
    consultantAsks: ["How do complete and partial moles differ?", "How is a molar pregnancy managed?", "What is the role of hCG follow-up?"],
    sourceIds: ["rcog-gtg38"],
    sections: [
      s("types", "Types", ["- Complete hydatidiform mole: 46,XX (or XY), entirely paternal; no fetal tissue; diffuse villous swelling and trophoblastic hyperplasia; progression to GTN in about 15%.", "- Partial mole: 69,XXY or XXX; fetal parts may be present; focal changes; GTN in about 0.5 to 1%.", "- Invasive mole: myometrial invasion.", "- Choriocarcinoma: malignant trophoblast without villi; follows any pregnancy (molar, miscarriage, term); early haematogenous spread to lungs, vagina, liver, brain.", "- Placental site trophoblastic tumour and epithelioid trophoblastic tumour: rare, lower hCG, chemoresistant (hysterectomy).", "- Risk factors: extremes of maternal age, previous molar pregnancy, Asian ethnicity."]),
      s("clinical-features", "Clinical features", ["- Irregular vaginal bleeding in the first trimester (most common), passage of grape-like vesicles.", "- Uterus larger than dates, absent fetal heart.", "- Excessive nausea and vomiting (high hCG).", "- Early-onset pre-eclampsia (before 20 weeks).", "- Hyperthyroidism (hCG cross-reacts with TSH receptor).", "- Theca lutein ovarian cysts.", "- Many are now detected early on routine ultrasound before classic features."]),
      s("investigations", "Investigations", ["- Serum hCG (often very high, over 100,000 IU/L in complete moles).", "- Ultrasound: 'snowstorm' or 'cluster of grapes' appearance in complete mole; partial mole may show fetal tissue and cystic placenta.", "- Histology of evacuated tissue confirms diagnosis (and ploidy studies).", "- FBC, TFT, kidney and liver function, blood group; chest X-ray if GTN suspected."]),
      s("management", "Management", ["- Suction evacuation (avoid medical evacuation for complete moles; oxytocics only after evacuation started, due to risk of trophoblastic embolisation); anti-D for RhD-negative women.", "- Registration with a trophoblastic follow-up centre; serial hCG (blood or urine) every 2 weeks until normal, then monthly for a period depending on the type and speed of normalisation.", "- Avoid pregnancy until hCG follow-up is complete; contraception (combined pill can be used once hCG normal; avoid IUD until hCG normal).", "- GTN diagnosed by plateaued or rising hCG, persistent hCG 6 months after evacuation, histological choriocarcinoma, or metastases.", "- FIGO prognostic scoring: low risk (0 to 6) single-agent methotrexate or actinomycin D; high risk (7 or more) multi-agent EMA-CO.", "- Future pregnancies: 1 in 80 risk of another molar pregnancy; early ultrasound in next pregnancy and hCG 6 to 8 weeks after any future pregnancy ends."]),
      s("prognosis", "Prognosis", ["Cure rates approach 100% for low-risk GTN and over 90% for high-risk disease, making it one of the most curable gynaecological cancers. Fertility is usually preserved."]),
    ],
  }),

  a({
    slug: "vaginal-discharge",
    title: "Vaginal discharge",
    subject: "obstetrics-gynaecology",
    aliases: ["bacterial vaginosis", "vaginal candidiasis", "thrush", "trichomoniasis", "vaginitis", "cervicitis"],
    summary: "Vaginal discharge can be physiological or due to infection (bacterial vaginosis, candidiasis, trichomoniasis, chlamydia, gonorrhoea), foreign bodies, or rarely malignancy. Characteristic features, pH testing and microscopy guide diagnosis. Treat the cause, treat partners for sexually transmitted infections, and consider the WHO syndromic approach where testing is limited.",
    nutshell: [
      "Bacterial vaginosis: thin grey-white fishy discharge, pH over 4.5, clue cells; metronidazole.",
      "Candidiasis: thick white cottage cheese discharge, itch, soreness, pH normal (4.5 or below); clotrimazole pessary or oral fluconazole.",
      "Trichomoniasis: frothy yellow-green discharge, strawberry cervix, pH over 4.5; metronidazole for patient and partner.",
      "Chlamydia and gonorrhoea: cervicitis, postcoital bleeding, pelvic pain; NAAT testing; treat and trace contacts.",
      "Recurrent candidiasis: check glucose and HIV; consider suppressive therapy.",
    ],
    redFlags: ["Fever, pelvic pain and cervical motion tenderness: pelvic inflammatory disease.", "Blood-stained or offensive discharge with postcoital bleeding: exclude cervical cancer.", "Discharge in a child: consider foreign body and sexual abuse."],
    consultantAsks: ["How do you differentiate the common causes of vaginal discharge?", "How is bacterial vaginosis treated?", "What is the syndromic approach?"],
    sourceIds: ["nice-cks-vaginal-discharge", "who-sti-2021", "bashh-pid-2019"],
    sections: [
      s("physiological", "Physiological discharge", ["- Normal vaginal flora is dominated by Lactobacillus species, keeping pH at 3.8 to 4.5.", "- Discharge varies with the cycle (clear and stretchy at ovulation), pregnancy, combined pill use and sexual arousal; it is non-offensive and not associated with itch or pain."]),
      s("causes", "Infective causes", ["- Bacterial vaginosis (most common cause of abnormal discharge): overgrowth of anaerobes (Gardnerella, Atopobium) replacing lactobacilli; not sexually transmitted per se but associated with sexual activity, douching, IUD; thin grey homogeneous fishy-smelling discharge, worse after sex and menses; Amsel criteria (3 of 4: discharge, pH over 4.5, positive whiff test with KOH, clue cells) or Gram stain (Nugent score); associated with preterm birth and PID.", "- Vulvovaginal candidiasis: Candida albicans; risk factors pregnancy, diabetes, antibiotics, immunosuppression; itch, soreness, superficial dyspareunia, thick white discharge, vulval erythema and fissures; pH normal.", "- Trichomonas vaginalis: sexually transmitted protozoan; frothy yellow-green offensive discharge, vulvitis, strawberry cervix (colpitis macularis); NAAT or wet mount; men usually asymptomatic.", "- Chlamydia trachomatis and Neisseria gonorrhoeae: often asymptomatic; mucopurulent cervicitis, contact bleeding, dysuria, PID; NAAT on vulvovaginal swab.", "- Non-infective: retained tampon or condom (very offensive), cervical ectropion or polyps, malignancy (cervical, endometrial), atrophic vaginitis, allergic or chemical irritation, fistula."]),
      s("assessment", "Assessment", ["- History: character, colour, odour, itch, pain, bleeding, dysuria, sexual history (new or multiple partners, condom use), contraception, pregnancy, recent antibiotics, diabetes.", "- Examination: vulva, speculum (discharge, cervix), bimanual if pelvic pain.", "- Investigations: vaginal pH, high vaginal swab for microscopy and culture (BV, candida, trichomonas), endocervical or vulvovaginal NAAT for chlamydia and gonorrhoea, offer HIV and syphilis tests, pregnancy test."]),
      s("management", "Management", ["- Bacterial vaginosis: metronidazole 400 to 500 mg twice daily for 5 to 7 days (or 2 g single dose; avoid alcohol), or vaginal metronidazole gel or clindamycin cream; treat in pregnancy if symptomatic; recurrent: suppressive therapy, consider stopping douching.", "- Candidiasis: clotrimazole 500 mg pessary single dose or oral fluconazole 150 mg (avoid oral in pregnancy, use 7-day clotrimazole pessaries); recurrent (4 or more episodes a year): induction then weekly fluconazole for 6 months.", "- Trichomoniasis: metronidazole 400 to 500 mg twice daily for 7 days; treat partners; abstain until both treated.", "- Chlamydia: doxycycline 100 mg twice daily for 7 days (azithromycin in pregnancy); gonorrhoea: ceftriaxone 1 g IM single dose (per local resistance); partner notification and test of cure where indicated.", "- WHO syndromic management where lab tests are not available: treat vaginitis (BV and trichomonas) for all with abnormal discharge, and cervicitis (chlamydia and gonorrhoea) if risk assessment is positive or speculum shows cervicitis.", "- Sri Lanka's National STD/AIDS Control Programme runs free confidential STD clinics throughout the country."]),
      s("prevention", "Prevention", ["- Condom use, partner notification and treatment, avoid douching and perfumed products, good diabetic control.", "- Screening of sexually active young people for chlamydia where programmes exist."]),
    ],
  }),
];

export const moreLGynDeep: Record<string, ArticleSection[]> = Object.fromEntries(moreLGynArticles.map((x) => [x.slug, x.sections]));
