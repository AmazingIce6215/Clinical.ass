import type { ArticleSection } from "../types";

/** Core endocrinology and haematology in full. */
export const endoHaemA: Record<string, ArticleSection[]> = {
  "diabetic-ketoacidosis": [
    {
      id: "definition",
      heading: "Definition (JBDS)",
      body: [
        "All three of:",
        "- Ketonaemia 3.0 mmol/L or more (or ketonuria 2+ or more)",
        "- Blood glucose over 11 mmol/L or known diabetes",
        "- Bicarbonate under 15 mmol/L and/or venous pH under 7.3",
        "Severe DKA (consider HDU or ICU): ketones over 6, bicarbonate under 5, pH under 7.0, potassium under 3.5 on admission, GCS under 12, SpO₂ under 92%, systolic BP under 90, heart rate over 100 or under 60, anion gap over 16.",
      ],
    },
    {
      id: "aetiology",
      heading: "Causes and triggers",
      body: [
        "- New presentation of type 1 diabetes.",
        "- Missed or reduced insulin (including pump failure).",
        "- Infection (the commonest trigger), myocardial infarction, pancreatitis, surgery.",
        "- SGLT2 inhibitors (can cause euglycaemic DKA with near-normal glucose), steroids.",
        "- Can occur in ketosis-prone type 2 diabetes.",
      ],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: [
        "Absolute or relative insulin deficiency with high counter-regulatory hormones (glucagon, cortisol, catecholamines) drives glucose production and lipolysis. Free fatty acids are converted in the liver to ketones (beta-hydroxybutyrate, acetoacetate), causing a raised anion gap metabolic acidosis.",
        "Hyperglycaemia causes osmotic diuresis with large losses of water, sodium and potassium. Total body potassium is low even if serum potassium is high at presentation, because acidosis and insulin lack shift potassium out of cells.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Polyuria, polydipsia, weight loss, nausea, vomiting, abdominal pain.",
        "- Dehydration, tachycardia, hypotension.",
        "- Kussmaul breathing (deep, sighing) and a fruity, ketotic breath.",
        "- Drowsiness progressing to coma.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Capillary glucose and blood ketones; venous blood gas (pH, bicarbonate, potassium).",
        "- Urea, creatinine, electrolytes, full blood count, CRP.",
        "- Look for triggers: blood and urine cultures, chest X-ray, ECG, troponin, amylase or lipase, pregnancy test.",
        "- Monitor hourly glucose and ketones, venous gas at 1, 2 and 4 hours then 4-hourly.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "Fluids (adults, 0.9% sodium chloride):",
        "- If systolic BP is under 90: 500 mL over 10 to 15 minutes, repeated, and get senior help.",
        "- Then typically 1 L over 1 hour, 1 L over 2 hours, 1 L over 2 hours, 1 L over 4 hours, 1 L over 4 hours, 1 L over 6 hours. Use smaller volumes in the elderly, young adults (cerebral oedema risk), pregnancy, and heart or kidney failure.",
        "Potassium (in each litre after the first):",
        "- Over 5.5 mmol/L: none.",
        "- 3.5 to 5.5 mmol/L: 40 mmol per litre.",
        "- Under 3.5 mmol/L: senior review; extra potassium may be needed through a central line.",
        "Insulin:",
        "- Fixed-rate IV insulin infusion at 0.1 units/kg/h (soluble insulin).",
        "- Continue the patient's usual long-acting basal insulin.",
        "- When glucose falls under 14 mmol/L, add 10% glucose at 125 mL/h alongside the saline; do not stop the insulin.",
        "Targets: blood ketones fall by 0.5 mmol/L/h or more, bicarbonate rises by 3 mmol/L/h, glucose falls by 3 mmol/L/h. If not, increase the insulin rate by 1 unit/h and check the pump.",
        "Resolution: ketones under 0.6 mmol/L and pH over 7.3. Switch to subcutaneous insulin when eating, overlapping the IV insulin for 30 to 60 minutes after the first subcutaneous rapid-acting dose.",
        "Also: treat the trigger, VTE prophylaxis, catheter if no urine at 1 hour, nasogastric tube if vomiting with reduced consciousness, diabetes team review and education before discharge.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: [
        "- Hypokalaemia and hypoglycaemia during treatment.",
        "- Cerebral oedema, especially in children and young adults: headache, falling consciousness, bradycardia.",
        "- Aspiration, VTE, acute kidney injury, ARDS.",
      ],
    },
  ],

  "hyperosmolar-hyperglycaemic-state": [
    {
      id: "definition",
      heading: "Definition (JBDS)",
      body: [
        "- Marked hypovolaemia",
        "- Serum osmolality 320 mOsm/kg or more (calculated as 2 × Na + glucose + urea)",
        "- Glucose usually 30 mmol/L or more",
        "- No significant ketonaemia (under 3 mmol/L) or acidosis (pH over 7.3, bicarbonate over 15)",
        "Mixed DKA and HHS can occur.",
      ],
    },
    {
      id: "epidemiology",
      heading: "Who gets it",
      body: ["Older people with type 2 diabetes (sometimes undiagnosed), often with infection, stroke, myocardial infarction, diuretics, steroids or limited access to water. Mortality is higher than for DKA."],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: ["Enough insulin remains to suppress ketogenesis, but not hyperglycaemia. Developing over days, the osmotic diuresis causes profound dehydration (often 100 to 220 mL/kg) and hyperosmolality, with high thrombosis risk."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: ["- Days of polyuria, thirst, weakness, then confusion, drowsiness, focal neurological signs or seizures.", "- Severe dehydration, hypotension, features of the trigger."],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Fluids first: 0.9% sodium chloride, aiming to replace about half the deficit in the first 12 hours. Fluid alone lowers glucose.",
        "- Insulin: only if glucose stops falling with fluids alone, or at once if ketones are over 1 mmol/L. Use a low fixed rate (0.05 units/kg/h).",
        "- Aim for a gradual fall: glucose 4 to 6 mmol/L per hour and sodium no more than 10 mmol/L in 24 hours. A rising sodium is expected early as glucose falls; it is not a reason to switch to hypotonic fluid unless osmolality is not falling.",
        "- Replace potassium as for DKA.",
        "- Prophylactic low molecular weight heparin (high VTE risk), unless contraindicated.",
        "- Protect the heels: high risk of pressure ulcers.",
        "- Treat the trigger, watch for fluid overload, and involve the diabetes team.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Vascular occlusion (stroke, myocardial infarction, limb ischaemia), VTE, cerebral oedema and osmotic demyelination with over-rapid correction, pressure ulcers, death."],
    },
  ],

  hypoglycaemia: [
    {
      id: "definition",
      heading: "Definition",
      body: ["Blood glucose under 4.0 mmol/L in a person with diabetes ('four is the floor'). Severe hypoglycaemia is any episode that needs help from another person."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: [
        "- Insulin or sulfonylureas: missed meals, excess dose, exercise, alcohol, weight loss, kidney failure reducing clearance.",
        "- Without diabetes: alcohol, liver failure, adrenal insufficiency, sepsis, insulinoma, factitious insulin use, post-gastric surgery, malaria and quinine.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Autonomic: sweating, tremor, palpitations, hunger, anxiety.",
        "- Neuroglycopenic: confusion, slurred speech, odd behaviour, focal deficits, seizures, coma.",
        "- Impaired awareness develops after repeated episodes and long diabetes duration, and with beta-blockers.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Capillary glucose (confirm with a lab sample if unexpected).", "- Without diabetes: take glucose, insulin, C-peptide, ketones and cortisol during the episode (Whipple's triad: low glucose, symptoms, relief with glucose)."],
    },
    {
      id: "management",
      heading: "Management (JBDS)",
      body: [
        "Conscious and able to swallow:",
        "- 15 to 20 g fast-acting carbohydrate (for example 150 to 200 mL fruit juice or glucose tablets).",
        "- Recheck after 10 to 15 minutes; repeat up to three times.",
        "- Then a longer-acting carbohydrate snack or the next meal.",
        "Unconscious, fitting or unable to swallow:",
        "- IV glucose: 10% glucose 150 to 200 mL over 15 minutes (or 20% glucose 75 to 100 mL). Avoid 50% glucose where possible (vein injury).",
        "- If no IV access: glucagon 1 mg IM (less effective after alcohol, in liver disease, or with sulfonylurea overdose).",
        "Sulfonylurea-induced hypoglycaemia can recur for 24 to 48 hours: admit and give a glucose infusion.",
        "Afterwards: find the cause, review the insulin regimen, educate, and advise on driving (check before driving; stop and treat if low).",
      ],
    },
  ],

  "type-2-diabetes": [
    {
      id: "definition",
      heading: "Definition and diagnosis",
      body: [
        "A progressive metabolic disease of insulin resistance with failing beta-cell function.",
        "Diagnosis (WHO): HbA1c 48 mmol/mol (6.5%) or more, fasting plasma glucose 7.0 mmol/L or more, or 2-hour glucose 11.1 mmol/L or more on an oral glucose tolerance test. Without symptoms, confirm with a second test.",
        "Prediabetes: HbA1c 42 to 47 mmol/mol or impaired fasting glucose (6.1 to 6.9 mmol/L).",
      ],
    },
    {
      id: "epidemiology",
      heading: "Epidemiology",
      body: ["Prevalence in Sri Lankan adults is high (roughly 1 in 10 or more, higher in cities), with onset at a younger age and lower BMI than in Europeans."],
    },
    {
      id: "aetiology",
      heading: "Risk factors",
      body: ["- Central obesity, physical inactivity, family history, South Asian ethnicity, previous gestational diabetes, polycystic ovary syndrome, hypertension, dyslipidaemia, steroids and antipsychotics."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Often found on screening. Thirst, polyuria, fatigue, blurred vision, recurrent infections (candida, skin), slow wound healing.",
        "- Presentation with a complication: foot ulcer, myocardial infarction, stroke, retinopathy, HHS.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "Education and lifestyle: weight loss (10 to 15% can induce remission), diet, 150 minutes of activity a week, stop smoking.",
        "Glucose lowering (NICE NG28, adapted to local availability):",
        "- First line: metformin (modified release if not tolerated); avoid if eGFR under 30.",
        "- Add an SGLT2 inhibitor early if there is heart failure, established cardiovascular disease, high cardiovascular risk or CKD.",
        "- Further options: sulfonylurea (cheap, risk of hypoglycaemia and weight gain), DPP-4 inhibitor, pioglitazone, GLP-1 receptor agonist (weight loss, cardiovascular benefit), insulin.",
        "- Targets: HbA1c 48 mmol/mol on diet or a single non-hypoglycaemic drug; 53 mmol/mol when on drugs that cause hypoglycaemia; individualise for frail and older adults.",
        "Cardiovascular protection: blood pressure under 140/90 (lower with kidney disease), statin for most adults with diabetes, ACE inhibitor or ARB for albuminuria.",
        "Annual review: HbA1c, blood pressure, lipids, kidney function and urine ACR, retinal screening, foot examination (pulses, monofilament), weight, smoking, mood.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: [
        "- Macrovascular: coronary disease, stroke, peripheral arterial disease.",
        "- Microvascular: retinopathy, nephropathy, neuropathy.",
        "- Diabetic foot: ulcers, infection, Charcot foot, amputation.",
        "- Acute: HHS, hypoglycaemia from treatment, infections.",
      ],
    },
  ],

  "type-1-diabetes": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Autoimmune destruction of pancreatic beta cells causing absolute insulin deficiency. Lifelong insulin is essential."],
    },
    {
      id: "aetiology",
      heading: "Aetiology",
      body: ["Genetic susceptibility (HLA DR3 and DR4) with environmental triggers. Associated with autoimmune thyroid disease, coeliac disease, Addison's disease and vitiligo. Usually presents in childhood or young adulthood but can start at any age (including LADA in adults)."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: ["- Weeks of polyuria, polydipsia, weight loss and fatigue.", "- About a quarter or more present in DKA, especially young children.", "- Clues in adults: lean, rapid weight loss, ketosis, personal or family history of autoimmunity."],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Same day: capillary glucose and ketones; refer immediately if type 1 is suspected.", "- Autoantibodies (GAD, IA-2, ZnT8) and C-peptide when the type is unclear.", "- Screen for coeliac disease and thyroid disease."],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Basal-bolus insulin: long-acting basal insulin (for example glargine or detemir) once or twice daily, plus rapid-acting insulin with meals, adjusted to carbohydrate intake. Insulin pumps and continuous glucose monitors where available.",
        "- Structured education on carbohydrate counting, dose adjustment, exercise and sick-day rules (never stop insulin; check ketones; extra insulin and fluids).",
        "- Target HbA1c 48 mmol/mol or lower without disabling hypoglycaemia (NICE NG17); time in range on CGM.",
        "- Annual review for complications, as in type 2, from diagnosis (retinal screening from age 12).",
        "- Hypoglycaemia awareness and glucagon for family members.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- DKA, severe hypoglycaemia, microvascular and macrovascular complications, psychological burden and eating disorders."],
    },
  ],

  "thyroid-disease-hyper-and-hypothyroidism": [
    {
      id: "definition",
      heading: "Definition",
      body: [
        "Hyperthyroidism: excess thyroid hormone from an overactive gland (thyrotoxicosis is the clinical state of excess hormone from any source). Hypothyroidism: deficient thyroid hormone.",
        "Primary disease shows TSH moving opposite to T4; secondary (pituitary) disease shows both low.",
      ],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: [
        "Hyperthyroidism:",
        "- Graves' disease (TSH receptor-stimulating antibodies): diffuse goitre, eye disease, pretibial myxoedema.",
        "- Toxic multinodular goitre and toxic adenoma.",
        "- Thyroiditis (subacute painful, postpartum, silent): transient; low uptake on scan.",
        "- Amiodarone, excess levothyroxine, iodine.",
        "Hypothyroidism:",
        "- Hashimoto's thyroiditis (anti-TPO antibodies) in iodine-sufficient areas.",
        "- Iodine deficiency (historically common in parts of Sri Lanka; salt iodisation has reduced it).",
        "- After radioiodine or thyroidectomy; drugs (amiodarone, lithium, carbimazole); congenital hypothyroidism (screened at birth).",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "Hyperthyroid: weight loss with good appetite, heat intolerance, sweating, palpitations (AF), tremor, anxiety, diarrhoea, oligomenorrhoea, proximal myopathy, lid lag. Graves' adds exophthalmos, ophthalmoplegia and pretibial myxoedema.",
        "Hypothyroid: tiredness, weight gain, cold intolerance, constipation, dry skin, hair loss, menorrhagia, low mood, bradycardia, slow-relaxing reflexes, carpal tunnel syndrome, hoarse voice.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- TSH first; free T4 (and free T3 in suspected hyperthyroidism).",
        "- Antibodies: TSH receptor antibodies (Graves'), anti-TPO (Hashimoto's).",
        "- Thyroid uptake scan when the cause of hyperthyroidism is unclear; ultrasound for nodules.",
        "- Also check: lipids and CK (hypothyroid), ECG for AF (hyperthyroid), full blood count before antithyroid drugs.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "Hyperthyroidism:",
        "- Beta-blocker (propranolol) for symptoms.",
        "- Carbimazole (titration or block-and-replace) for 12 to 18 months in Graves'; propylthiouracil in the first trimester of pregnancy. Warn about agranulocytosis: stop and check a blood count urgently for sore throat or fever.",
        "- Radioiodine (not in pregnancy or active eye disease) or thyroidectomy for relapse or nodular disease.",
        "- Thyroid storm (fever, tachyarrhythmia, confusion, heart failure): ICU, propranolol, propylthiouracil, then iodine an hour later, hydrocortisone, supportive care.",
        "Hypothyroidism:",
        "- Levothyroxine, about 1.6 µg/kg/day in young healthy adults; start at 25 µg in older people and those with heart disease.",
        "- Check TSH 6 to 8 weeks after each dose change, then yearly once stable. Increase the dose in pregnancy.",
        "- Myxoedema coma (hypothermia, bradycardia, coma): ICU, IV levothyroxine or liothyronine with hydrocortisone first.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Hyperthyroid: AF and stroke, heart failure, osteoporosis, thyroid eye disease, storm.", "- Hypothyroid: dyslipidaemia, heart failure, infertility, myxoedema coma, and in pregnancy, impaired fetal brain development."],
    },
  ],

  "anaemia-approach": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Haemoglobin below the normal range for age and sex. WHO thresholds: under 130 g/L in men, under 120 g/L in non-pregnant women, under 110 g/L in pregnancy."],
    },
    {
      id: "classification",
      heading: "Classification by MCV",
      body: [
        "Microcytic (MCV under 80 fL):",
        "- Iron deficiency (commonest)",
        "- Thalassaemia trait (very common in Sri Lanka): MCV low out of proportion to the haemoglobin, normal ferritin",
        "- Anaemia of chronic disease (some), sideroblastic anaemia, lead poisoning",
        "Normocytic (80 to 100 fL):",
        "- Acute blood loss, anaemia of chronic disease, chronic kidney disease, haemolysis, marrow failure or infiltration, mixed deficiency",
        "Macrocytic (over 100 fL):",
        "- Megaloblastic: vitamin B12 or folate deficiency, methotrexate",
        "- Non-megaloblastic: alcohol, liver disease, hypothyroidism, reticulocytosis, myelodysplasia, pregnancy",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Tiredness, breathlessness, palpitations, headache, angina in heart disease.",
        "- Pallor of conjunctivae and palmar creases.",
        "- Clues: koilonychia and angular stomatitis (iron), jaundice and splenomegaly (haemolysis), glossitis and neuropathy (B12), bone pain and lymph nodes (marrow disease), melaena or menorrhagia (blood loss).",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Full blood count with MCV, reticulocyte count, blood film.",
        "- Microcytic: ferritin (low confirms iron deficiency; can be falsely normal with inflammation), then haemoglobin electrophoresis or HPLC for thalassaemia.",
        "- Macrocytic: B12, folate, liver tests, thyroid function.",
        "- Haemolysis: bilirubin, LDH, haptoglobin, direct antiglobulin (Coombs) test, G6PD.",
        "- Bone marrow examination if two or three cell lines are low or the film is abnormal.",
      ],
    },
    {
      id: "management",
      heading: "Management principles",
      body: [
        "- Treat the cause (iron, B12 or folate, stop bleeding, treat chronic disease).",
        "- Transfuse only for symptomatic or severe anaemia, or active bleeding, usually at a threshold of 70 g/L (80 g/L with heart disease).",
        "- Never give folate alone when B12 deficiency is possible: it can precipitate subacute combined degeneration of the cord.",
      ],
    },
  ],

  "iron-deficiency-anaemia": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Anaemia from reduced body iron stores, shown by a low ferritin (under 30 µg/L in most guidance). The commonest anaemia worldwide."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: [
        "- Blood loss: menstruation, GI bleeding (peptic ulcer, NSAIDs, colorectal cancer, angiodysplasia), hookworm infection.",
        "- Increased need: pregnancy, infancy, adolescence.",
        "- Poor intake: vegetarian diets, poverty.",
        "- Malabsorption: coeliac disease, after gastrectomy, H. pylori, PPIs.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: ["- Symptoms of anaemia; pica (craving ice or clay), restless legs.", "- Pallor, koilonychia, angular cheilitis, glossitis, hair loss."],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Microcytic hypochromic anaemia, low ferritin, low transferrin saturation; pencil cells on film.",
        "- Coeliac serology for all.",
        "- Men and postmenopausal women: bidirectional endoscopy (gastroscopy and colonoscopy) unless there is a clear cause, per BSG 2021.",
        "- Urine dipstick for blood; stool for hookworm where relevant.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Oral iron: one tablet (for example ferrous sulfate 200 mg) once daily or on alternate days, which may be absorbed better and cause fewer side effects. Take with vitamin C, away from tea and calcium.",
        "- Expect haemoglobin to rise by about 10 g/L within 2 weeks; continue for about 3 months after the haemoglobin normalises to refill stores.",
        "- IV iron for intolerance, malabsorption, poor response, late pregnancy, or chronic kidney disease.",
        "- Treat the cause.",
        "- Transfuse only for severe symptomatic anaemia or active bleeding.",
      ],
    },
  ],

  thalassaemia: [
    {
      id: "definition",
      heading: "Definition",
      body: [
        "Inherited disorders of reduced or absent globin chain synthesis. Beta thalassaemia (reduced beta chains) is the main form in Sri Lanka; HbE/beta thalassaemia is also common. Severity ranges from trait (carrier) to transfusion-dependent thalassaemia (major).",
      ],
    },
    {
      id: "epidemiology",
      heading: "Epidemiology",
      body: ["Sri Lanka has a carrier rate for beta thalassaemia of a few percent, with higher rates in some districts (such as Kurunegala). Autosomal recessive: two carrier parents have a 1 in 4 chance of an affected child in each pregnancy."],
    },
    {
      id: "pathophysiology",
      heading: "Pathophysiology",
      body: [
        "Unpaired alpha chains precipitate in red cell precursors, causing ineffective erythropoiesis and haemolysis. The marrow expands (bone deformity, frontal bossing), extramedullary haematopoiesis enlarges the liver and spleen, and increased iron absorption plus transfusions cause iron overload.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Trait: no symptoms; mild microcytic anaemia, often mistaken for iron deficiency.",
        "- Major: presents at 6 to 24 months (as fetal haemoglobin falls) with pallor, failure to thrive, hepatosplenomegaly, jaundice; untreated, skull and facial bone changes ('chipmunk facies').",
        "- Iron overload: endocrine failure (diabetes, hypogonadism, short stature, hypothyroidism), cardiomyopathy, liver cirrhosis.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Full blood count: microcytosis, hypochromia; target cells and nucleated red cells on film.",
        "- HPLC or haemoglobin electrophoresis: raised HbA2 (over 3.5%) in beta thal trait; absent or very low HbA with high HbF in major.",
        "- Ferritin and, where available, cardiac T2* MRI and liver iron for overload.",
        "- Prenatal diagnosis by chorionic villus sampling when both parents are carriers.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "Transfusion-dependent thalassaemia (TIF 2021):",
        "- Regular transfusion every 2 to 5 weeks, keeping pre-transfusion haemoglobin at 95 to 105 g/L, with leucodepleted, matched blood.",
        "- Iron chelation: desferrioxamine (subcutaneous infusion), deferasirox or deferiprone (oral), started after about 10 to 20 transfusions or ferritin over 1,000 µg/L.",
        "- Folic acid; monitor growth, puberty, endocrine, cardiac and liver function.",
        "- Splenectomy for hypersplenism (with vaccination and antibiotic prophylaxis).",
        "- Haematopoietic stem cell transplantation can cure; gene therapies are emerging.",
        "Trait needs no treatment. Do not give iron unless iron deficiency is proven.",
      ],
    },
    {
      id: "prevention",
      heading: "Prevention",
      body: ["Carrier screening (school leavers and premarital screening in Sri Lanka), genetic counselling and prenatal diagnosis reduce affected births."],
    },
  ],
};
