import type { Article, ArticleSection } from "../types";

const checked = { status: "author-checked", checkedAt: "2026-12-16", by: "Orizon editorial" } as const;

type Brief = Omit<Article, "calculators" | "review"> & { calculators?: string[] };
const a = (b: Brief): Article => ({ calculators: [], review: checked, ...b });
const s = (id: string, heading: string, body: string[]): ArticleSection => ({ id, heading, body });

/** Paediatrics part A, written in full. */
export const moreLPaedsAArticles: Article[] = [
  a({
    slug: "cerebral-palsy",
    title: "Cerebral palsy",
    subject: "paediatrics",
    aliases: ["CP", "spastic diplegia", "spastic quadriplegia", "dyskinetic cerebral palsy", "GMFCS"],
    summary: "A group of permanent disorders of movement and posture caused by a non-progressive injury to the developing brain. It is the commonest cause of physical disability in childhood. Care is multidisciplinary: physiotherapy, management of spasticity, nutrition, epilepsy, communication, education and family support.",
    nutshell: [
      "Causes: prematurity (periventricular leukomalacia), HIE, kernicterus, infections (meningitis, congenital), stroke, malformations.",
      "Types: spastic (most common; hemiplegia, diplegia, quadriplegia), dyskinetic, ataxic, mixed.",
      "Early signs: delayed motor milestones, abnormal tone, early hand preference before 12 months, persistent primitive reflexes.",
      "Function graded with the Gross Motor Function Classification System (levels I to V).",
      "Associated problems: epilepsy, learning disability, vision and hearing loss, feeding difficulty, reflux, constipation, hip dislocation, scoliosis.",
    ],
    redFlags: ["Loss of skills: cerebral palsy does not regress, so look for a progressive disorder.", "Hip pain or reduced abduction (hip migration).", "Aspiration and recurrent chest infections."],
    consultantAsks: ["What are the types of cerebral palsy?", "What are the early signs?", "How is spasticity managed?"],
    sourceIds: ["nice-ng62"],
    sections: [
      s("aetiology", "Aetiology", ["- Antenatal (most): congenital infections, brain malformations, vascular events, genetic factors, maternal thyroid disease.", "- Perinatal: prematurity with periventricular leukomalacia or intraventricular haemorrhage (strongest risk factor), HIE (about 10%), neonatal hypoglycaemia, kernicterus.", "- Postnatal (before 2 years): meningitis, encephalitis, head injury including abusive head trauma, near-drowning, stroke.", "- Sri Lankan risk factors include preterm birth, neonatal jaundice and CNS infections."]),
      s("classification", "Classification", ["- Spastic (about 80%): upper motor neuron signs (increased tone, brisk reflexes, clasp-knife). Hemiplegia: one side, arm more than leg, often from stroke. Diplegia: legs more than arms, linked to prematurity (scissoring gait, toe walking). Quadriplegia: all limbs, often with severe learning disability and epilepsy.", "- Dyskinetic (dystonic or choreoathetoid): basal ganglia injury from HIE or kernicterus; involuntary movements, variable tone, intellect often preserved.", "- Ataxic: cerebellar; poor balance, intention tremor.", "- Mixed forms.", "- GMFCS levels: I walks without limits; II walks with limits; III walks with handheld aids; IV self-mobility limited, powered mobility; V transported in a wheelchair."]),
      s("diagnosis", "Clinical features and diagnosis", ["- Motor delay (not sitting by 8 months, not walking by 18 months), abnormal tone (early hypotonia then spasticity), persistent primitive reflexes, early hand preference, feeding difficulties, irritability.", "- Diagnosis is clinical; MRI brain shows the lesion in most children.", "- Exclude progressive (neurodegenerative, metabolic) and spinal conditions.", "- Assess hearing, vision, cognition, growth, and screen for associated conditions."]),
      s("management", "Management", ["- Multidisciplinary team: paediatrician, physiotherapist, occupational and speech therapists, dietitian, orthopaedic surgeon, psychologist, social worker, teachers.", "- Physiotherapy, stretching, orthoses (ankle-foot orthoses), mobility aids.", "- Spasticity: oral baclofen, diazepam for short-term, botulinum toxin injections for focal spasticity, intrathecal baclofen, selective dorsal rhizotomy for selected diplegia.", "- Dystonia: trihexyphenidyl, baclofen, gabapentin.", "- Orthopaedic: hip surveillance X-rays, tendon lengthening, scoliosis surgery.", "- Nutrition: high-calorie feeds, treat reflux and constipation, gastrostomy if unsafe swallow or poor growth.", "- Drooling: glycopyrronium, botulinum toxin to salivary glands.", "- Treat epilepsy, pain, sleep problems; communication aids.", "- Inclusive education, disability benefits, respite and carer support."]),
      s("prognosis", "Prognosis", ["Life expectancy is near normal for mildly affected children but reduced with severe quadriplegia, mostly from respiratory complications. Walking ability can be predicted early: children who sit by 2 years usually walk. Function in adulthood depends on mobility, cognition and social support."]),
    ],
  }),

  a({
    slug: "down-syndrome",
    title: "Down syndrome",
    subject: "paediatrics",
    aliases: ["trisomy 21", "Down's syndrome", "Robertsonian translocation"],
    summary: "The commonest chromosomal cause of learning disability, from an extra chromosome 21. Children have characteristic features and need structured health surveillance for heart disease, thyroid disease, hearing and vision problems, coeliac disease, leukaemia and sleep apnoea, plus developmental and educational support.",
    nutshell: [
      "About 1 in 700 to 1000 births; risk rises with maternal age.",
      "94% non-disjunction, about 4% Robertsonian translocation (check parents' karyotypes), 2% mosaic.",
      "Features: hypotonia, flat face, upslanting palpebral fissures, epicanthic folds, small ears, single palmar crease, sandal gap.",
      "Heart defects in about 40 to 50% (atrioventricular septal defect most typical): echo every newborn.",
      "Lifelong surveillance: thyroid, hearing, eyes, growth, coeliac, sleep apnoea, atlantoaxial instability symptoms, leukaemia, early Alzheimer's.",
    ],
    redFlags: ["Bilious vomiting in a newborn (duodenal atresia, Hirschsprung disease).", "Neck pain, weakness or gait change (atlantoaxial instability).", "Pallor, bruising (leukaemia)."],
    consultantAsks: ["What are the features of Down syndrome?", "Which heart lesion is typical?", "What surveillance do these children need?"],
    sourceIds: ["aap-down-2022"],
    sections: [
      s("genetics", "Genetics and screening", ["- Non-disjunction during meiosis (usually maternal), strongly linked to maternal age (about 1 in 1500 at 20 years, 1 in 100 at 40).", "- Robertsonian translocation (often 14;21): recurrence risk high if a parent is a carrier.", "- Mosaicism: milder phenotype.", "- Antenatal screening: combined test at 11 to 14 weeks (nuchal translucency, beta-hCG raised, PAPP-A low), quadruple test, or cell-free DNA; diagnosis by CVS or amniocentesis.", "- Postnatal diagnosis: rapid FISH or QF-PCR, then karyotype."]),
      s("features", "Clinical features", ["- Newborn: hypotonia, brachycephaly, flat occiput and face, upslanting palpebral fissures, epicanthic folds, Brushfield spots, small low-set ears, protruding tongue, short neck with excess nuchal skin, single palmar crease, clinodactyly, sandal gap.", "- Learning disability (usually mild to moderate), delayed milestones, short stature."]),
      s("associations", "Associated conditions", ["- Cardiac: atrioventricular septal defect, VSD, ASD, PDA, tetralogy of Fallot.", "- GI: duodenal atresia (double bubble), Hirschsprung disease, coeliac disease, constipation, imperforate anus.", "- Endocrine: hypothyroidism (congenital and acquired), diabetes, obesity.", "- Haematology: transient abnormal myelopoiesis in newborns, acute leukaemia (both ALL and AML, especially acute megakaryoblastic) about 10 to 20 times more common.", "- ENT and eyes: glue ear and hearing loss, cataract, refractive errors, keratoconus, strabismus.", "- Respiratory: obstructive sleep apnoea, recurrent infections.", "- Musculoskeletal: atlantoaxial instability, joint laxity.", "- Neurological: epilepsy, early-onset Alzheimer's disease (from the 40s)."]),
      s("surveillance", "Health surveillance", ["- Newborn: echocardiography, FBC, thyroid function, hearing screen, red reflex.", "- Thyroid function at least yearly.", "- Hearing assessment every year to 2 years in early childhood; eye checks regularly.", "- Growth on Down syndrome-specific charts.", "- Coeliac screening if symptoms.", "- Sleep study or screening for obstructive sleep apnoea.", "- Educate families on signs of atlantoaxial instability and leukaemia.", "- Vaccinations including influenza and pneumococcal."]),
      s("support", "Development and support", ["- Early intervention: physiotherapy, speech and language therapy, occupational therapy.", "- Inclusive education with support.", "- Counsel parents sensitively at diagnosis with balanced, up-to-date information; offer genetic counselling for future pregnancies.", "- Transition to adult services; life expectancy now about 60 years in high-income settings."]),
    ],
  }),

  a({
    slug: "type-1-diabetes-in-children",
    title: "Type 1 diabetes in children",
    subject: "paediatrics",
    aliases: ["childhood diabetes", "paediatric diabetes", "insulin in children", "ISPAD", "paediatric DKA"],
    summary: "Autoimmune destruction of pancreatic beta cells causing insulin deficiency. Children present with polyuria, polydipsia, weight loss and tiredness, and about a third present in diabetic ketoacidosis. Management is lifelong insulin with education, glucose monitoring, healthy eating and psychosocial support, aiming for HbA1c of 6.5 to 7% (48 to 53 mmol/mol) without severe hypoglycaemia.",
    nutshell: [
      "Same-day referral if a child has symptoms and a raised glucose: do not wait for a fasting test.",
      "Paediatric DKA: cautious fluids (cerebral oedema risk), insulin infusion 0.05 to 0.1 units/kg/hour after 1 hour of fluids.",
      "Basal-bolus regimen (multiple daily injections) or insulin pump; carbohydrate counting.",
      "Hypoglycaemia: 15 g fast-acting glucose (0.3 g/kg), recheck in 15 minutes; glucagon if unconscious.",
      "Sick day rules: never stop insulin, check ketones, extra fluids.",
    ],
    redFlags: ["Headache, falling heart rate, rising BP or reduced consciousness during DKA treatment: cerebral oedema (mannitol or hypertonic saline).", "Vomiting with ketones: DKA until proven otherwise."],
    consultantAsks: ["How does diabetes present in children?", "How is paediatric DKA different from adult DKA?", "What are sick day rules?"],
    sourceIds: ["ispad-2022", "nice-ng18"],
    sections: [
      s("epidemiology", "Epidemiology and pathogenesis", ["- Most common form of diabetes in children; peaks at 4 to 6 and 10 to 14 years.", "- T-cell mediated autoimmune destruction of beta cells in genetically susceptible children (HLA DR3, DR4) with environmental triggers.", "- Autoantibodies: GAD, IA-2, insulin, ZnT8.", "- Other causes to consider: type 2 diabetes (obese adolescents, acanthosis nigricans), monogenic diabetes (MODY, neonatal diabetes under 6 months), cystic fibrosis-related diabetes."]),
      s("presentation", "Presentation", ["- Classic: polyuria, nocturia or new bedwetting, polydipsia, weight loss, tiredness, candidiasis.", "- DKA: vomiting, abdominal pain, Kussmaul breathing, dehydration, drowsiness; may be mistaken for gastroenteritis, pneumonia or acute abdomen.", "- Young children present more often in DKA."]),
      s("dka", "Diabetic ketoacidosis in children", ["- Diagnosis: glucose over 11 mmol/L, venous pH under 7.3 or bicarbonate under 18 mmol/L, ketonaemia.", "- Shock: 10 mL/kg 0.9% saline bolus (repeat carefully); otherwise avoid boluses.", "- Fluids: deficit (5 to 10% depending on severity) replaced over 48 hours plus maintenance, with 0.9% saline containing potassium 40 mmol/L.", "- Insulin infusion 0.05 to 0.1 units/kg/hour started 1 to 2 hours after fluids; no insulin bolus.", "- Add glucose when blood glucose falls below 14 mmol/L.", "- Hourly neurological observations, glucose, and fluid balance; 2 to 4-hourly gases and electrolytes.", "- Cerebral oedema (about 1%): mannitol 0.5 to 1 g/kg or 3% saline, reduce fluids, PICU."]),
      s("management", "Long-term management", ["- Insulin: multiple daily injections (long-acting basal such as glargine or detemir, plus rapid-acting before meals) or continuous subcutaneous insulin pump; total daily dose about 0.7 to 1 unit/kg/day after the honeymoon phase.", "- Glucose monitoring: capillary checks at least 4 to 6 times daily or continuous glucose monitoring; time-in-range targets.", "- Education for child, family and school: injection technique, sites, carbohydrate counting, exercise adjustments, hypoglycaemia, sick days.", "- Diet: normal healthy diet, matched to insulin; avoid sugary drinks.", "- Targets (ISPAD 2022): HbA1c 6.5 to 7% (48 to 53 mmol/mol).", "- Screening: thyroid disease and coeliac disease at diagnosis and periodically; from age 10 or after 2 to 5 years of diabetes, yearly retinopathy, urine albumin, BP and lipids.", "- Psychosocial support; adolescence brings poorer control from hormones and adherence issues.", "- In Sri Lanka insulin is free in government hospitals; families need a fridge or cool storage plan (clay pots work)."]),
      s("hypoglycaemia", "Hypoglycaemia and sick days", ["- Hypoglycaemia (under 3.9 mmol/L; severe if needing help): shaky, sweaty, hungry, irritable, then confusion, seizures.", "- Treat: fast-acting glucose 0.3 g/kg (for example 3 to 4 glucose tablets or 100 mL juice), recheck in 15 minutes, then long-acting carbohydrate; if unconscious, glucagon IM 0.5 mg (under 25 kg) or 1 mg, or IV 10% dextrose 2 mL/kg.", "- Sick days: continue insulin (often more is needed), check glucose 2 to 3-hourly and blood ketones; extra rapid-acting insulin if ketones raised; sugar-free fluids if glucose high; seek help if vomiting, ketones over 1.5 mmol/L, or drowsy."]),
    ],
  }),

  a({
    slug: "short-stature",
    title: "Short stature",
    subject: "paediatrics",
    aliases: ["growth failure", "growth hormone deficiency", "constitutional delay", "familial short stature", "Turner syndrome", "faltering growth"],
    summary: "Height below the 2nd centile (or below -2 SD), or height well below the parents' target range, or crossing centiles downward. Most short children are healthy with familial short stature or constitutional delay. Pathological causes include chronic disease, malnutrition, hypothyroidism, growth hormone deficiency, Turner syndrome and psychosocial deprivation.",
    nutshell: [
      "Measure accurately and plot height, weight and head circumference; calculate mid-parental height.",
      "Growth velocity is more informative than one height measurement.",
      "Normal variants: familial short stature (normal velocity, normal bone age, short parents) and constitutional delay (delayed bone age, late puberty, family history of late puberty).",
      "In girls with unexplained short stature, check karyotype for Turner syndrome.",
      "Bone age (left hand and wrist X-ray) helps separate causes.",
    ],
    redFlags: ["Falling across height centiles.", "Short stature with headaches or visual field loss (craniopharyngioma).", "Disproportionate short stature (skeletal dysplasia)."],
    consultantAsks: ["How do you approach a short child?", "How do you distinguish constitutional delay from familial short stature?", "What are the features of Turner syndrome?"],
    sourceIds: ["who-growth-standards", "pes-gh-2016"],
    sections: [
      s("assessment", "Assessment", ["- Accurate measurement with a stadiometer; plot on WHO growth charts (Sri Lankan Child Health Development Record).", "- Mid-parental height: (father's height + mother's height ± 13 cm) / 2 (+ for boys, - for girls); target range ± 8.5 to 10 cm.", "- Growth velocity over 6 to 12 months.", "- History: birth weight and gestation, diet, chronic symptoms (diarrhoea, breathlessness), medicines (steroids), puberty timing in parents, psychosocial history, development.", "- Examination: proportions (sitting height, arm span), dysmorphism, puberty staging, thyroid, signs of chronic disease, BP."]),
      s("causes", "Causes", ["- Normal variants: familial short stature, constitutional delay of growth and puberty, small for gestational age without catch-up.", "- Nutritional: undernutrition (stunting is common in South Asia), coeliac disease.", "- Chronic disease: inflammatory bowel disease, CKD and renal tubular acidosis, congenital heart disease, cystic fibrosis, thalassaemia, chronic infection.", "- Endocrine: hypothyroidism, growth hormone deficiency, Cushing's syndrome (including steroid use), poorly controlled diabetes, precocious puberty (tall then short adult).", "- Genetic syndromes: Turner (45,X), Noonan, Prader-Willi, Down syndrome, Silver-Russell.", "- Skeletal dysplasias: achondroplasia (disproportionate).", "- Psychosocial deprivation."]),
      s("investigations", "Investigations", ["- First line: FBC, ESR or CRP, kidney and liver function, calcium, phosphate, ALP, thyroid function, coeliac serology, karyotype in girls, bone age, urinalysis, venous gas (RTA).", "- IGF-1 and growth hormone stimulation tests (clonidine, glucagon, insulin tolerance) if GH deficiency suspected; MRI pituitary if confirmed.", "- Bone age: delayed in constitutional delay, hypothyroidism and GH deficiency; normal in familial short stature."]),
      s("management", "Management", ["- Treat the cause: nutrition, gluten-free diet, thyroxine, control chronic disease.", "- Constitutional delay: reassurance; short course of low-dose testosterone (boys) or oestrogen (girls) for psychosocial distress.", "- Recombinant growth hormone: GH deficiency, Turner syndrome, Prader-Willi, CKD, SGA without catch-up, SHOX deficiency (costly, limited availability in public services).", "- Turner syndrome: GH, oestrogen replacement at puberty, cardiac (coarctation, bicuspid aortic valve) and renal screening.", "- Psychological support for teasing and self-esteem."]),
      s("turner", "Turner syndrome at a glance", ["- 45,X or mosaic; 1 in 2500 girls.", "- Short stature, webbed neck, low hairline, wide-spaced nipples, cubitus valgus, lymphoedema of hands and feet at birth, primary ovarian insufficiency (delayed puberty, infertility).", "- Associations: coarctation, bicuspid aortic valve, horseshoe kidney, hypothyroidism, hearing loss, normal intelligence with specific learning difficulties."]),
    ],
  }),

  a({
    slug: "puberty-disorders",
    title: "Puberty disorders",
    subject: "paediatrics",
    aliases: ["precocious puberty", "delayed puberty", "Tanner staging", "central precocious puberty", "Kallmann syndrome"],
    summary: "Precocious puberty is puberty before 8 years in girls or 9 years in boys; delayed puberty is no signs by 13 years in girls or 14 years in boys. Most precocious puberty in girls is idiopathic central; in boys a cause is more often found. Most delayed puberty is constitutional.",
    nutshell: [
      "Normal sequence: girls start with breast buds (thelarche) about 10 to 11 years; boys start with testicular enlargement (4 mL) about 11 to 12 years.",
      "Central (gonadotropin-dependent) versus peripheral (gonadotropin-independent) precocious puberty.",
      "Testicular volume helps: enlarged in central causes, small in adrenal causes, unilateral in testicular tumours.",
      "Treat central precocious puberty with GnRH agonists to protect height and emotional wellbeing.",
      "Delayed puberty: constitutional delay most common; exclude chronic disease, hypogonadism and Turner or Klinefelter syndrome.",
    ],
    redFlags: ["Precocious puberty in a boy or with neurological signs: MRI brain.", "Rapid virilisation: adrenal or gonadal tumour.", "Delayed puberty with anosmia (Kallmann syndrome)."],
    consultantAsks: ["Define precocious and delayed puberty.", "What is the difference between central and peripheral precocious puberty?", "How do you investigate delayed puberty?"],
    sourceIds: ["nice-cks-puberty", "pes-gh-2016"],
    sections: [
      s("normal", "Normal puberty", ["- Activation of the hypothalamic-pituitary-gonadal axis: pulsatile GnRH, LH and FSH rise, sex steroids increase.", "- Girls: thelarche, pubarche, growth spurt (early in puberty), menarche about 2 to 2.5 years after thelarche (Tanner 4).", "- Boys: testicular enlargement, pubic hair, penile growth, growth spurt (late in puberty), voice change.", "- Tanner stages 1 to 5 for breasts, genitalia and pubic hair."]),
      s("precocious", "Precocious puberty", ["- Central causes: idiopathic (most girls), CNS lesions (hypothalamic hamartoma, tumours, hydrocephalus, post-irradiation, meningitis, CP), long-standing primary hypothyroidism (Van Wyk-Grumbach).", "- Peripheral causes: congenital adrenal hyperplasia, adrenal tumours, ovarian cysts or tumours, testicular Leydig cell tumours, hCG-secreting tumours, McCune-Albright syndrome (café-au-lait spots, polyostotic fibrous dysplasia), exogenous sex steroids.", "- Benign variants: premature thelarche (isolated breast development in toddlers) and premature adrenarche (early pubic hair or body odour, mild DHEAS rise) without growth acceleration."]),
      s("investigations", "Investigations", ["- Growth chart (acceleration), bone age (advanced).", "- LH, FSH, oestradiol or testosterone; GnRH (or GnRH agonist) stimulation test: LH-predominant rise means central.", "- 17-hydroxyprogesterone, DHEAS, androstenedione for adrenal causes; beta-hCG, AFP.", "- Pelvic ultrasound (uterine and ovarian size), testicular ultrasound.", "- MRI brain for central puberty in boys and girls under 6, or any neurological sign."]),
      s("delayed", "Delayed puberty", ["- Constitutional delay (most, especially boys): short, delayed bone age, family history; spontaneous puberty eventually.", "- Hypogonadotropic hypogonadism (low LH and FSH): chronic illness, malnutrition, anorexia, excessive exercise, hypothyroidism, hyperprolactinaemia, Kallmann syndrome, pituitary tumours (craniopharyngioma).", "- Hypergonadotropic hypogonadism (high LH and FSH): Turner syndrome, Klinefelter syndrome (47,XXY: tall, small firm testes, gynaecomastia), gonadal damage (chemotherapy, radiation, mumps orchitis, torsion).", "- Investigations: LH, FSH, sex steroids, prolactin, TFTs, FBC and inflammatory markers, coeliac screen, karyotype, bone age, MRI if indicated."]),
      s("management", "Management", ["- Central precocious puberty: GnRH agonist (leuprorelin or triptorelin depot) until normal pubertal age; treat any underlying lesion.", "- Peripheral causes: treat cause (glucocorticoids for CAH, surgery for tumours, aromatase inhibitors in McCune-Albright).", "- Delayed puberty: reassurance; short low-dose testosterone or oestrogen for constitutional delay; long-term sex steroid replacement for permanent hypogonadism; fertility counselling.", "- Psychological support throughout."]),
    ],
  }),

  a({
    slug: "childhood-leukaemia",
    title: "Childhood leukaemia",
    subject: "paediatrics",
    aliases: ["acute lymphoblastic leukaemia in children", "ALL", "paediatric leukaemia", "childhood cancer"],
    summary: "Leukaemia is the commonest childhood cancer, and acute lymphoblastic leukaemia (ALL) makes up about 80% of cases, peaking at 2 to 5 years. Children present with bone marrow failure (pallor, bruising, infections), bone pain and organ infiltration. With modern risk-adapted chemotherapy, about 90% of children with ALL in high-income settings are cured; outcomes are improving in Sri Lanka.",
    nutshell: [
      "Symptoms: pallor, tiredness, bruising and petechiae, recurrent fever or infection, bone or joint pain (limping), lymphadenopathy, hepatosplenomegaly.",
      "FBC with blood film urgently if any child has unexplained petechiae or hepatosplenomegaly.",
      "Diagnosis: bone marrow aspirate with immunophenotyping and cytogenetics; CSF for CNS disease.",
      "Treatment: induction, consolidation, CNS-directed therapy, maintenance (about 2 to 3 years).",
      "Watch for tumour lysis, febrile neutropenia and mediastinal mass on starting treatment.",
    ],
    redFlags: ["Febrile neutropenia: antibiotics within 1 hour.", "Mediastinal mass with stridor or SVC obstruction (T-cell ALL): avoid sedation.", "Very high white count: leukostasis, tumour lysis."],
    consultantAsks: ["How does childhood ALL present?", "What are prognostic factors?", "What are the phases of treatment?"],
    sourceIds: ["nice-ng12", "nice-ng47", "nice-ng151"],
    sections: [
      s("epidemiology", "Epidemiology and risk factors", ["- About a third of childhood cancers; ALL peaks at 2 to 5 years, more common in boys; AML is about 15%; CML and JMML rare.", "- Risk factors: Down syndrome, ionising radiation, genetic syndromes (Li-Fraumeni, neurofibromatosis, Fanconi anaemia, ataxia telangiectasia), previous chemotherapy.", "- Most cases have no identifiable cause."]),
      s("clinical-features", "Clinical features", ["- Bone marrow failure: anaemia (pallor, lethargy), thrombocytopenia (bruising, petechiae, epistaxis), neutropenia (infections, fever).", "- Infiltration: bone pain and limp, lymphadenopathy, hepatosplenomegaly, testicular enlargement, gum hypertrophy (AML), CNS (headache, cranial nerve palsy), mediastinal mass (T-ALL).", "- Differentials: aplastic anaemia, ITP, infectious mononucleosis, juvenile idiopathic arthritis, neuroblastoma infiltrating marrow."]),
      s("investigations", "Investigations", ["- FBC: anaemia, thrombocytopenia, white count low, normal or high; blasts on film.", "- Bone marrow aspirate and trephine: over 20% blasts (often over 80%); flow cytometry (B or T lineage), cytogenetics and molecular tests (ETV6-RUNX1 and hyperdiploidy favourable; BCR-ABL1, KMT2A rearrangement and hypodiploidy unfavourable).", "- Lumbar puncture for CNS involvement (with intrathecal chemotherapy).", "- Chest X-ray (mediastinal mass), uric acid, potassium, phosphate, calcium, LDH, kidney function, coagulation, viral serology, echocardiography before anthracyclines."]),
      s("management", "Management", ["- Treat in a paediatric oncology unit (in Sri Lanka, the national cancer institute and major children's hospitals).", "- Supportive: hydration, allopurinol or rasburicase (check G6PD), transfusions, infection prophylaxis (co-trimoxazole for Pneumocystis), central line, nutrition.", "- Chemotherapy phases: induction (steroid, vincristine, asparaginase, with or without anthracycline) aiming for remission; consolidation; interim maintenance and delayed intensification; maintenance with oral mercaptopurine and methotrexate to about 2 years (girls) or 3 years (boys); CNS-directed intrathecal methotrexate.", "- Response-adapted therapy using minimal residual disease after induction.", "- Tyrosine kinase inhibitors for Philadelphia-positive ALL; CAR-T cells, blinatumomab and stem cell transplant for relapsed or high-risk disease.", "- Avoid live vaccines during treatment."]),
      s("prognosis", "Prognosis and late effects", ["- Good prognostic factors: age 1 to 10 years, white count under 50 × 10⁹/L, B-cell lineage, favourable cytogenetics, rapid MRD clearance.", "- Poor: infants under 1, adolescents, very high white count, T-cell, CNS disease, unfavourable cytogenetics, poor early response.", "- Late effects: cardiotoxicity (anthracyclines), neurocognitive effects, short stature, infertility, osteonecrosis, second cancers; long-term follow-up clinics.", "- Abandonment of treatment is a major cause of failure in low- and middle-income countries: support families with travel, cost and education."]),
    ],
  }),

  a({
    slug: "thalassaemia-in-children",
    title: "Thalassaemia in children",
    subject: "paediatrics",
    aliases: ["beta thalassaemia major", "HbE beta thalassaemia", "transfusion-dependent thalassaemia", "chelation", "paediatric thalassaemia"],
    summary: "Inherited reduction in globin chain synthesis. Beta thalassaemia major and HbE beta thalassaemia are common in Sri Lanka (especially Kurunegala and the North Central Province). Infants present at 6 to 24 months with pallor, poor growth and hepatosplenomegaly. Lifelong regular transfusions, iron chelation and monitoring allow children to grow and attend school; stem cell transplant can cure.",
    nutshell: [
      "Presents after 6 months as fetal haemoglobin falls: pallor, failure to thrive, jaundice, hepatosplenomegaly.",
      "Diagnosis: microcytic hypochromic anaemia, target cells, nucleated red cells; HPLC shows high HbF, absent or low HbA.",
      "Transfuse every 2 to 5 weeks to keep pre-transfusion Hb 9.5 to 10.5 g/dL.",
      "Start chelation after about 10 to 20 transfusions or ferritin above 1000 µg/L (desferrioxamine, deferasirox, deferiprone).",
      "Prevention: carrier screening (Sri Lanka's national thalassaemia programme), counselling and prenatal diagnosis.",
    ],
    redFlags: ["Fever in a splenectomised child: sepsis.", "Heart failure or arrhythmia from iron overload.", "Agranulocytosis on deferiprone (sore throat, fever)."],
    consultantAsks: ["How does beta thalassaemia major present?", "What are the goals of transfusion?", "Which chelators are used and what are their side effects?"],
    sourceIds: ["tif-tdt-2021"],
    sections: [
      s("genetics", "Genetics and pathophysiology", ["- Autosomal recessive; mutations in the beta-globin gene (beta⁰ no production, beta⁺ reduced).", "- Excess alpha chains precipitate in red cell precursors: ineffective erythropoiesis and haemolysis.", "- Marrow expansion (frontal bossing, maxillary hypertrophy), extramedullary haematopoiesis (hepatosplenomegaly), increased iron absorption.", "- Sri Lanka carrier rate about 2 to 3% for beta thalassaemia, with HbE common; HbE beta thalassaemia has variable severity.", "- Alpha thalassaemia: Hb Bart's hydrops fetalis (4 genes deleted) and HbH disease (3 genes deleted)."]),
      s("clinical-features", "Clinical features", ["- Thalassaemia major: severe anaemia from 6 to 24 months, poor feeding, failure to thrive, jaundice, hepatosplenomegaly, 'thalassaemic facies' if undertransfused.", "- Thalassaemia intermedia or non-transfusion-dependent: later, milder; may need occasional transfusion.", "- Trait: asymptomatic mild microcytosis (often mistaken for iron deficiency; Mentzer index MCV/RBC under 13)."]),
      s("investigations", "Investigations", ["- FBC: low Hb, very low MCV and MCH, high RBC count in trait.", "- Blood film: target cells, microcytes, nucleated red cells, basophilic stippling.", "- HPLC or Hb electrophoresis: HbF raised, HbA2 raised in trait (over 3.5%), HbE peak in HbE beta thalassaemia.", "- Parental screening, DNA analysis.", "- Before first transfusion: extended red cell phenotyping, hepatitis B vaccination, viral serology."]),
      s("management", "Management (TIF 2021)", ["- Transfusion: leucodepleted packed cells every 2 to 5 weeks to keep pre-transfusion Hb 9.5 to 10.5 g/dL, allowing normal growth and suppressing marrow expansion.", "- Iron chelation: desferrioxamine subcutaneous infusion 8 to 12 hours on 5 to 7 nights (side effects: local reactions, hearing and visual toxicity, Yersinia infection); deferasirox oral daily (kidney and liver toxicity, GI upset); deferiprone oral three times daily (agranulocytosis: weekly FBC, arthropathy).", "- Monitor iron: ferritin every 3 months, cardiac T2* MRI and liver iron concentration where available.", "- Splenectomy for hypersplenism increasing transfusion needs (vaccinate first, lifelong penicillin prophylaxis); now done less often.", "- Endocrine surveillance: growth, puberty, thyroid, parathyroid, diabetes, bone density.", "- Folic acid in non-transfusion-dependent patients; avoid iron supplements.", "- Curative: allogeneic haematopoietic stem cell transplant from a matched sibling, ideally early; gene therapy emerging.", "- Psychosocial support, school attendance, adherence counselling."]),
      s("complications", "Complications", ["- Iron overload: cardiomyopathy and arrhythmias (leading cause of death), liver fibrosis, diabetes, hypogonadism, hypothyroidism, hypoparathyroidism, short stature, skin pigmentation.", "- Transfusion-related: alloimmunisation, reactions, infection (hepatitis B and C, HIV).", "- Osteoporosis, gallstones, leg ulcers, thrombosis (especially after splenectomy), pulmonary hypertension."]),
      s("prevention", "Prevention", ["- Sri Lanka's national thalassaemia prevention programme offers carrier screening in schools and before marriage, counselling, and support for informed choices.", "- Prenatal diagnosis by CVS where couples are both carriers."]),
    ],
  }),

  a({
    slug: "paediatric-dengue",
    title: "Paediatric dengue",
    subject: "paediatrics",
    aliases: ["dengue in children", "dengue haemorrhagic fever in children", "DHF", "dengue shock syndrome in children", "critical phase dengue children"],
    summary: "Dengue is a major cause of childhood admission in Sri Lanka. Children are more prone to plasma leakage and shock. Management depends on recognising the critical phase early (falling platelets and rising haematocrit, often days 3 to 6), careful weight-based fluids according to the national paediatric guideline, close monitoring, and avoiding fluid overload.",
    nutshell: [
      "Phases: febrile (2 to 7 days), critical (24 to 48 hours of plasma leakage, often as fever settles), recovery.",
      "Warning signs: abdominal pain, persistent vomiting, lethargy or restlessness, mucosal bleeding, liver enlargement, fluid accumulation, rising HCT with rapid platelet fall.",
      "Monitor pulse, BP, pulse pressure, capillary refill, urine output and HCT closely in the critical phase.",
      "Fluids by ideal body weight; total for the critical phase guided by 'maintenance plus 5% deficit' as in national guidelines.",
      "Avoid NSAIDs and IM injections; give paracetamol for fever.",
    ],
    redFlags: ["Narrow pulse pressure (20 mmHg or less), cold peripheries, prolonged capillary refill: shock.", "Unexplained deterioration with dropping HCT: concealed bleeding (give blood).", "Breathlessness and rising BP in recovery: fluid overload."],
    consultantAsks: ["How do you recognise the critical phase in a child?", "How do you calculate fluids?", "How do you manage dengue shock?"],
    sourceIds: ["slmoh-dengue-paed", "who-dengue-2012"],
    sections: [
      s("pathophysiology", "Pathophysiology", ["- Dengue virus (DENV 1 to 4), spread by Aedes aegypti and albopictus; secondary infection with a different serotype increases the risk of severe disease (antibody-dependent enhancement).", "- Plasma leakage from increased capillary permeability, mainly into pleural and peritoneal cavities, lasting 24 to 48 hours.", "- Thrombocytopenia and coagulopathy cause bleeding; prolonged shock causes multi-organ failure and DIC.", "- Children have more permeable capillaries, so leak and shock develop faster."]),
      s("clinical-features", "Clinical features", ["- Febrile phase: high fever, flushing, headache, retro-orbital pain, myalgia, vomiting, abdominal pain, petechiae, positive tourniquet test.", "- Critical phase: defervescence with leakage; signs include tender hepatomegaly, pleural effusion (right side) and ascites, rising HCT, falling platelets below 100 × 10⁹/L.", "- Compensated shock: tachycardia, cold peripheries, CRT over 2 seconds, narrowing pulse pressure, oliguria, BP maintained.", "- Hypotensive shock: low or unrecordable BP, very late sign in children.", "- Expanded dengue syndrome: hepatitis, encephalopathy, myocarditis, AKI.", "- Recovery phase: bradycardia, convalescent rash ('isles of white in a sea of red'), diuresis, itching."]),
      s("investigations", "Investigations", ["- FBC daily in the febrile phase, more often in the critical phase; leucopenia early, then thrombocytopenia.", "- Baseline HCT (from day 2 to 3 or population norms), HCT 4 to 6-hourly in the critical phase.", "- NS1 antigen (days 1 to 5), dengue IgM (after day 5).", "- Ultrasound to detect early leakage (gallbladder wall oedema, free fluid, pleural effusion): a key tool in Sri Lankan practice to confirm the critical phase.", "- Liver enzymes, electrolytes, calcium, glucose, blood gas, coagulation, blood group and cross-match in severe cases."]),
      s("management", "Management (Sri Lankan national paediatric guideline)", ["- Febrile phase: rest, oral fluids, paracetamol 15 mg/kg 6-hourly (maximum 60 mg/kg/day); avoid NSAIDs, aspirin, steroids and IM injections; daily review; admit if warning signs, platelets under 100 × 10⁹/L, or high-risk groups (infants, obese, comorbid).", "- Critical phase: total fluid quota for 48 hours of maintenance plus 5% deficit (by ideal body weight), oral plus IV; IV 0.9% saline or Hartmann's at rates adjusted hourly to keep urine output 0.5 to 1 mL/kg/hour.", "- Monitoring chart: hourly pulse, BP, pulse pressure, CRT, respiratory rate, urine output; HCT 4 to 6-hourly.", "- Compensated shock: crystalloid 10 mL/kg over 1 hour, reassess, repeat or move to colloid (dextran 40) if HCT is rising; check HCT before and after each bolus.", "- Shock with falling HCT or no improvement: suspect bleeding and give fresh whole blood 10 mL/kg or packed cells 5 mL/kg.", "- Correct the 'ABCS': acidosis, bleeding, calcium, sugar.", "- Platelet transfusion is not given prophylactically.", "- Recovery: stop IV fluids, watch for overload (give furosemide if overloaded and stable)."]),
      s("discharge", "Discharge criteria and prevention", ["- Afebrile 24 hours without antipyretics, good appetite, stable HCT, platelets rising above 50 × 10⁹/L, no respiratory distress, adequate urine output.", "- Prevention: remove breeding sites (the '5S' approach), repellents, nets, community clean-ups; dengue vaccines are used in some countries per age and serostatus criteria."]),
    ],
  }),

  a({
    slug: "henoch-sch-nlein-purpura-iga-vasculitis",
    title: "Henoch-Schönlein purpura (IgA vasculitis)",
    subject: "paediatrics",
    aliases: ["HSP", "IgA vasculitis", "anaphylactoid purpura", "Henoch-Schonlein purpura"],
    summary: "The most common childhood vasculitis: IgA immune complex deposition in small vessels causing palpable purpura on the legs and buttocks, arthralgia, abdominal pain and kidney involvement. It usually follows an upper respiratory infection and settles within weeks. Kidney involvement needs urine and BP monitoring for 6 to 12 months.",
    nutshell: [
      "Typical child 3 to 10 years after a sore throat or cold.",
      "Palpable purpura on buttocks and extensor legs with normal platelet count.",
      "Arthritis of ankles and knees; colicky abdominal pain; risk of intussusception.",
      "Nephritis (haematuria, proteinuria) in up to half; monitor urine and BP for at least 6 months.",
      "Treatment mostly supportive; steroids for severe abdominal pain; nephrology referral for significant proteinuria or impaired kidney function.",
    ],
    redFlags: ["Severe abdominal pain, blood in stool or red currant jelly stool: intussusception.", "Nephrotic-range proteinuria, hypertension or rising creatinine.", "Scrotal pain and swelling (orchitis versus torsion)."],
    consultantAsks: ["What are the features of HSP?", "Why do you monitor urine?", "What GI complications occur?"],
    sourceIds: ["share-igav-2019"],
    sections: [
      s("pathophysiology", "Pathophysiology", ["Small-vessel vasculitis with IgA1-dominant immune deposits in skin, gut and glomeruli (histologically similar to IgA nephropathy). Triggers include streptococcal and viral upper respiratory infections, drugs and vaccines. More common in autumn and winter, in boys, and in children of Asian ancestry."]),
      s("clinical-features", "Clinical features", ["- Rash (all): palpable purpura and petechiae, symmetric, on buttocks, lower legs and extensor arms; may start as urticarial lesions; oedema of hands, feet, scalp in young children.", "- Joints (about 75%): painful swelling of knees and ankles, transient, non-deforming.", "- GI (about 50 to 75%): colicky abdominal pain, vomiting, GI bleeding; intussusception (often ileo-ileal), bowel perforation, pancreatitis.", "- Kidneys (20 to 55%): microscopic or macroscopic haematuria, proteinuria, nephritic or nephrotic syndrome, usually within 4 weeks of onset.", "- Others: orchitis, CNS vasculitis (rare)."]),
      s("diagnosis", "Diagnosis", ["- EULAR/PRINTO/PRES criteria: purpura or petechiae with lower limb predominance plus one of abdominal pain, histology with IgA deposition, arthritis or arthralgia, renal involvement.", "- Platelet count and coagulation normal (distinguishes from ITP and meningococcal sepsis).", "- Urinalysis and urine protein:creatinine ratio, BP, creatinine, albumin.", "- Ultrasound for intussusception if severe abdominal pain.", "- Skin or kidney biopsy if atypical or severe nephritis.", "- Always consider meningococcal sepsis in an unwell child with purpura."]),
      s("management", "Management", ["- Supportive: rest, analgesia (paracetamol; NSAIDs acceptable if kidney function normal and no GI bleeding), hydration.", "- Oral prednisolone 1 to 2 mg/kg/day for severe abdominal pain, orchitis or severe oedema; does not prevent nephritis.", "- Renal involvement: nephrology referral for persistent proteinuria (UPCR above 100 mg/mmol for 4 weeks or nephrotic range), impaired kidney function or hypertension; kidney biopsy; treatment with ACE inhibitors, steroids and immunosuppressants per severity.", "- Urine dipstick and BP checks at presentation, then weekly for a month, then at 3, 6 and 12 months (SHARE)."]),
      s("prognosis", "Prognosis", ["Most children recover fully within 4 weeks; about a third have recurrences in the first months. Long-term outcome depends on kidney involvement: a small proportion develop chronic kidney disease, especially with nephrotic or nephritic presentation. Women with previous HSP nephritis need BP and urine monitoring in pregnancy."]),
    ],
  }),

  a({
    slug: "rheumatic-fever-in-children",
    title: "Rheumatic fever in children",
    subject: "paediatrics",
    aliases: ["acute rheumatic fever in children", "Sydenham chorea", "Jones criteria in children", "secondary prophylaxis"],
    summary: "An autoimmune reaction 2 to 4 weeks after group A streptococcal pharyngitis, mainly in children aged 5 to 15 in low-resource settings. It causes migratory arthritis, carditis, chorea, rash and nodules. The main danger is rheumatic heart disease. Diagnosis uses the revised Jones criteria; treatment eradicates streptococci, controls inflammation and starts long-term penicillin prophylaxis.",
    nutshell: [
      "Revised Jones (2015): evidence of preceding strep infection plus 2 major, or 1 major and 2 minor criteria.",
      "Major: carditis (including subclinical on echo), arthritis, chorea, erythema marginatum, subcutaneous nodules.",
      "Minor: fever, arthralgia, raised ESR or CRP, prolonged PR interval.",
      "Treat: penicillin to eradicate strep, aspirin or NSAIDs for arthritis, steroids for severe carditis, haloperidol or valproate for disabling chorea.",
      "Secondary prophylaxis: benzathine penicillin every 3 to 4 weeks for at least 10 years or until age 21 (longer with carditis).",
    ],
    redFlags: ["Heart failure from carditis.", "New murmur (mitral regurgitation is the commonest).", "Non-adherence to prophylaxis: recurrences worsen valve disease."],
    consultantAsks: ["What are the Jones criteria?", "How does carditis present?", "How long is secondary prophylaxis?"],
    sourceIds: ["aha-jones-2015", "who-rhd"],
    sections: [
      s("pathogenesis", "Pathogenesis", ["Molecular mimicry: antibodies and T cells against streptococcal M protein cross-react with cardiac myosin, valves, joints, brain (basal ganglia) and skin. Only pharyngeal (not skin) infection in most settings. Risk factors: overcrowding, poverty, poor access to treatment of sore throat, genetic susceptibility. Aschoff bodies are the characteristic lesion."]),
      s("clinical-features", "Clinical features", ["- Arthritis (most common): migratory, large joints, very painful, responds dramatically to aspirin within 48 hours.", "- Carditis (about 50 to 70%): pancarditis; murmurs (mitral regurgitation, Carey Coombs mid-diastolic murmur, aortic regurgitation), pericardial rub, heart failure, cardiomegaly.", "- Sydenham chorea: weeks to months after infection, more in girls; involuntary jerky movements, emotional lability, 'milkmaid's grip', may be the only feature.", "- Erythema marginatum: pink rings with clear centres on trunk, non-itchy, evanescent.", "- Subcutaneous nodules: painless, over bony prominences and tendons; associated with carditis.", "- Fever, malaise, abdominal pain, epistaxis."]),
      s("investigations", "Investigations", ["- Evidence of strep infection: raised or rising ASO titre or anti-DNase B, positive throat culture or rapid antigen test.", "- ESR and CRP; FBC.", "- ECG: prolonged PR interval, heart block.", "- Echocardiography in all (subclinical carditis counts as major criterion).", "- Chest X-ray if heart failure suspected.", "- Exclude septic arthritis, JIA, SLE, reactive arthritis, leukaemia."]),
      s("management", "Management", ["- Bed rest guided by symptoms; admit for confirmation and echo.", "- Eradicate strep: single IM benzathine penicillin G (600,000 units under 30 kg; 1.2 million units 30 kg or more) or oral penicillin V for 10 days.", "- Arthritis: aspirin 50 to 100 mg/kg/day in divided doses or naproxen; avoid treating before diagnosis is clear (it masks migratory pattern).", "- Carditis with heart failure: diuretics, ACE inhibitors, prednisolone 1 to 2 mg/kg/day for severe carditis; valve surgery for severe refractory disease.", "- Chorea: supportive, quiet environment; carbamazepine, valproate or haloperidol if disabling.", "- Secondary prophylaxis: benzathine penicillin every 3 to 4 weeks (or oral penicillin V twice daily, or erythromycin if allergic). Duration: no carditis 5 years or until 21 (whichever longer); mild carditis 10 years or until 21; moderate to severe RHD 10 years or until 40, sometimes lifelong.", "- Dental hygiene and endocarditis awareness."]),
      s("prevention", "Prevention", ["- Primary prevention: treat streptococcal sore throat with penicillin promptly.", "- Improve housing and access to care.", "- Registers and recall systems for secondary prophylaxis are the most cost-effective control measure.", "- Echo screening programmes in high-prevalence areas."]),
    ],
  }),
];

export const moreLPaedsADeep: Record<string, ArticleSection[]> = Object.fromEntries(moreLPaedsAArticles.map((x) => [x.slug, x.sections]));
