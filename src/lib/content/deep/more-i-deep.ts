import type { ArticleSection } from "../types";

/** Full-length versions of the second set of additional topics (paediatrics, surgery, obstetrics). */
export const moreIDeep: Record<string, ArticleSection[]> = {
  "croup-and-epiglottitis": [
    {
      id: "definition",
      heading: "Definition",
      body: [
        "Croup (laryngotracheobronchitis) is a viral infection of the larynx and trachea in children aged 6 months to 6 years, causing a barking cough, hoarseness and stridor. Parainfluenza virus is the commonest cause.",
        "Epiglottitis is bacterial infection of the epiglottis (classically Haemophilus influenzae type b, now rare after vaccination; also streptococci and staphylococci) that can rapidly obstruct the airway.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "Croup:",
        "- 1 to 2 days of coryza, then seal-like barking cough, hoarse voice, inspiratory stridor, worse at night; mild fever.",
        "- Severity (Westley score): stridor at rest, recession, agitation, cyanosis, drowsiness.",
        "Epiglottitis:",
        "- Sudden high fever, toxic appearance, drooling, unable to swallow, muffled voice, soft stridor, sitting forward with the neck extended (tripod position); little or no cough.",
      ],
    },
    {
      id: "differentials",
      heading: "Differential diagnosis of stridor",
      body: ["Bacterial tracheitis (toxic, croup not responding), foreign body (sudden onset, choking episode), anaphylaxis and angioedema, retropharyngeal or peritonsillar abscess, diphtheria (unvaccinated, grey membrane), laryngomalacia in infants."],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Croup is a clinical diagnosis; avoid unnecessary procedures that upset the child.", "- Suspected epiglottitis: do not examine the throat or take blood before the airway is secured; lateral neck X-ray (thumb sign) only if safe."],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "Croup:",
        "- Keep the child calm on the parent's lap.",
        "- Oral dexamethasone 0.15 mg/kg (some use 0.6 mg/kg for severe) for all severities; nebulised budesonide if unable to take oral.",
        "- Severe: oxygen, nebulised adrenaline (0.5 mL/kg of 1:1000, max 5 mL) with observation for 2 to 4 hours for rebound; anaesthetic and ENT involvement if worsening.",
        "Epiglottitis:",
        "- Do not lie the child down or examine the throat. Call senior anaesthetist and ENT; secure the airway in theatre (intubation or tracheostomy).",
        "- IV ceftriaxone after the airway is secured; rifampicin prophylaxis for household contacts if Hib.",
      ],
    },
  ],

  intussusception: [
    {
      id: "definition",
      heading: "Definition",
      body: ["Telescoping of one segment of bowel into the adjacent segment, most commonly ileocolic. The commonest cause of intestinal obstruction in children aged 3 months to 3 years (peak 6 to 9 months)."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: ["- Most are idiopathic, related to hypertrophied Peyer's patches after a viral infection (lead point).", "- Pathological lead points (more likely outside the usual age): Meckel's diverticulum, polyps, lymphoma, Henoch-Schönlein purpura, cystic fibrosis.", "- A small increased risk after rotavirus vaccination."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Episodes of inconsolable crying with drawing up of the legs and pallor, every 15 to 20 minutes, with lethargy between episodes.",
        "- Vomiting (becoming bilious), a sausage-shaped mass (often right upper quadrant), empty right iliac fossa.",
        "- Redcurrant jelly stool (blood and mucus) is a late sign.",
        "- Shock and peritonitis if delayed.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Abdominal ultrasound: target or doughnut sign (highly sensitive).", "- Abdominal X-ray if perforation or obstruction is suspected.", "- Bloods and IV access; group and save."],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Resuscitate with fluid boluses; nasogastric tube; antibiotics if peritonitis.",
        "- Air (pneumatic) or hydrostatic enema reduction under imaging guidance in a stable child without peritonitis (success about 80%), with a surgeon available.",
        "- Surgery (laparoscopic or open reduction, resection if non-viable) for failed enema, perforation, peritonitis or shock.",
        "- Recurrence about 5 to 10%, usually within days.",
      ],
    },
  ],

  "urinary-tract-infection-in-children": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Infection of the urinary tract in children. It may be the only sign of serious illness in infants, and recurrent upper UTI with vesicoureteric reflux can cause renal scarring, hypertension and CKD."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Infants: fever, vomiting, lethargy, irritability, poor feeding, failure to thrive, prolonged jaundice, sepsis.",
        "- Older children: dysuria, frequency, abdominal or loin pain, new wetting, fever.",
        "- Test urine in any infant or child with unexplained fever over 38 °C.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations (NICE NG224)",
      body: [
        "- Collect a clean-catch urine sample (or catheter or suprapubic aspirate if needed); avoid bags if possible.",
        "- Under 3 months: send for microscopy and culture urgently; do not rely on dipstick.",
        "- 3 months to 3 years: microscopy and culture (dipstick if microscopy is unavailable).",
        "- Over 3 years: dipstick (nitrite and leucocyte esterase), with culture if positive or high risk.",
        "- Imaging: ultrasound for infants under 6 months, atypical or recurrent UTI; DMSA scan 4 to 6 months later for scarring in atypical or recurrent cases; MCUG in selected infants.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Under 3 months: refer to hospital and give IV antibiotics (such as cefotaxime plus amoxicillin).",
        "- Upper UTI (pyelonephritis) over 3 months: oral antibiotics (cefalexin or co-amoxiclav) for 7 to 10 days, or IV if unwell.",
        "- Lower UTI: oral trimethoprim, nitrofurantoin, cefalexin or amoxicillin per local sensitivities, for 3 days; review if not better in 24 to 48 hours.",
        "- Prevent recurrence: adequate fluid intake, regular voiding, treating constipation, good hygiene.",
        "- Prophylactic antibiotics are not routine after a first UTI.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Renal scarring, hypertension, CKD (with recurrent infection and reflux), sepsis in infants."],
    },
  ],

  "acute-glomerulonephritis-in-children": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Acute inflammation of the glomeruli causing the nephritic syndrome: haematuria (cola-coloured urine), proteinuria, oedema, hypertension and reduced urine output. Post-streptococcal glomerulonephritis (PSGN) is the commonest cause in children in Sri Lanka and other low-income settings."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: ["- Post-streptococcal: 1 to 2 weeks after a throat infection or 3 to 6 weeks after skin infection (impetigo, infected scabies) with nephritogenic group A streptococci.", "- IgA nephropathy (haematuria 1 to 2 days after a sore throat), Henoch-Schönlein purpura nephritis, lupus nephritis, membranoproliferative GN, haemolytic uraemic syndrome."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Periorbital and facial oedema, smoky or cola-coloured urine, oliguria.",
        "- Hypertension, which can cause headache, encephalopathy and seizures.",
        "- Fluid overload: breathlessness, raised JVP, pulmonary oedema.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Urinalysis: haematuria with red cell casts, proteinuria.", "- Kidney function, electrolytes (hyperkalaemia), albumin.", "- Low C3 (normalises within 6 to 8 weeks in PSGN), ASO titre or anti-DNase B, throat or skin swab.", "- Chest X-ray if overload; kidney biopsy if atypical (persistent low C3, nephrotic-range proteinuria, rapidly rising creatinine)."],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Fluid restriction to insensible losses plus urine output; salt restriction; daily weight and input-output chart.",
        "- Loop diuretic (furosemide) for oedema and hypertension; add antihypertensives (amlodipine) if needed.",
        "- Treat hypertensive emergency urgently; manage hyperkalaemia.",
        "- Penicillin to eradicate streptococci (does not change the kidney disease); treat contacts in outbreaks.",
        "- Dialysis for refractory overload, hyperkalaemia or uraemia.",
        "- Prognosis of PSGN in children is excellent; microscopic haematuria may persist for months.",
      ],
    },
  ],

  "pyloric-stenosis": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Hypertrophy of the pyloric muscle causing gastric outlet obstruction in infants, usually at 2 to 8 weeks of age. More common in first-born boys and with a family history; erythromycin in early infancy increases risk."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Projectile non-bilious vomiting after feeds, increasing in force and frequency; the baby is hungry after vomiting.",
        "- Dehydration, weight loss, constipation.",
        "- Visible peristalsis across the upper abdomen; an olive-sized mass in the right upper quadrant during a test feed.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Ultrasound: pyloric muscle thickness 3 mm or more and length 15 mm or more.", "- Blood gas and electrolytes: hypochloraemic, hypokalaemic metabolic alkalosis (with paradoxical aciduria in severe cases)."],
    },
    {
      id: "differentials",
      heading: "Differential diagnosis",
      body: ["Gastro-oesophageal reflux (effortless, not projectile), overfeeding, gastroenteritis, malrotation with volvulus (bilious vomiting: emergency), congenital adrenal hyperplasia (salt-losing: hyponatraemia, hyperkalaemia), UTI, raised intracranial pressure."],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Pyloric stenosis is a medical emergency before it is a surgical one: correct dehydration and alkalosis first.",
        "- IV fluids (0.9% saline with 5% glucose and potassium once passing urine) until chloride and bicarbonate normalise; nasogastric tube.",
        "- Then Ramstedt pyloromyotomy (open or laparoscopic); feeds restart within hours.",
      ],
    },
  ],

  "large-bowel-obstruction-and-volvulus": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Mechanical obstruction of the colon. With a competent ileocaecal valve, it forms a closed loop that can cause caecal perforation (caecum over 9 to 12 cm on imaging). Volvulus is twisting of the bowel on its mesentery, most often the sigmoid colon in elderly or institutionalised patients, and the caecum in younger people."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: ["- Colorectal cancer (most common), diverticular stricture, sigmoid or caecal volvulus, faecal impaction, hernia, intussusception, extrinsic compression.", "- Pseudo-obstruction (Ogilvie's syndrome): colonic dilatation without mechanical cause in unwell elderly patients (electrolyte disturbance, opioids, postoperative)."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: ["- Gradual abdominal distension, colicky pain, absolute constipation, late vomiting.", "- Sigmoid volvulus: rapid massive distension.", "- Peritonism, fever and tachycardia suggest ischaemia or perforation."],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Abdominal X-ray: peripheral dilated colon with haustra; sigmoid volvulus shows the 'coffee bean' sign pointing to the right upper quadrant.", "- CT abdomen and pelvis with contrast: site, cause, closed loop, ischaemia, metastases.", "- Bloods: full blood count, electrolytes, kidney function, lactate, group and save."],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Resuscitate: IV fluids, nasogastric tube, catheter, correct electrolytes.",
        "- Sigmoid volvulus without peritonitis: endoscopic (flexible sigmoidoscopy) decompression with a flatus tube; elective sigmoid colectomy later because recurrence is common.",
        "- Caecal volvulus: surgery (right hemicolectomy).",
        "- Obstructing cancer: emergency resection (Hartmann's procedure or resection with anastomosis), defunctioning stoma, or colonic stent as a bridge to surgery or for palliation.",
        "- Pseudo-obstruction: treat causes, decompression; neostigmine for selected patients with cardiac monitoring.",
        "- Emergency laparotomy for perforation or ischaemia.",
      ],
    },
  ],

  "diverticular-disease": [
    {
      id: "definition",
      heading: "Definition",
      body: [
        "- Diverticulosis: outpouchings of the colonic mucosa through the muscle wall, mostly in the sigmoid colon in Western populations and the right colon in Asian populations.",
        "- Diverticular disease: symptoms from diverticula. Diverticulitis: inflammation or infection of a diverticulum.",
      ],
    },
    {
      id: "aetiology",
      heading: "Risk factors",
      body: ["Age, low-fibre diet, obesity, smoking, physical inactivity, NSAIDs and opioids."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Diverticulitis: left iliac fossa pain (right-sided in many Asian patients), fever, change in bowel habit, tenderness, sometimes a mass.",
        "- Complications: abscess, perforation with peritonitis, fistula (colovesical: pneumaturia, recurrent UTI), stricture, painless bright red rectal bleeding (more often from right-sided diverticula).",
        "- Hinchey classification for perforation: I pericolic abscess, II pelvic abscess, III purulent peritonitis, IV faecal peritonitis.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Full blood count, CRP, kidney function, urinalysis, pregnancy test.", "- CT abdomen and pelvis with contrast confirms diverticulitis and complications.", "- Colonoscopy 6 weeks after an episode of complicated diverticulitis (or if not previously done) to exclude cancer."],
    },
    {
      id: "management",
      heading: "Management (NICE NG147)",
      body: [
        "- Uncomplicated diverticulitis in a well patient: analgesia (paracetamol), fluids; antibiotics are no longer routine for immunocompetent patients without systemic symptoms. Give oral antibiotics (co-amoxiclav) if systemically unwell or immunosuppressed.",
        "- Admit if severe pain, unable to tolerate oral fluids, or complications: IV antibiotics, fluids.",
        "- Abscess over 3 to 5 cm: CT-guided drainage.",
        "- Perforation with peritonitis: emergency surgery (laparoscopic lavage in selected Hinchey III, or Hartmann's procedure or resection with anastomosis).",
        "- Prevention: high-fibre diet, weight loss, stop smoking; elective resection for recurrent complicated disease.",
        "- Diverticular bleeding: usually stops spontaneously; colonoscopic therapy, angioembolisation or surgery if not.",
      ],
    },
  ],

  "obstructive-jaundice": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Jaundice caused by blockage of bile flow from the liver to the duodenum, producing a conjugated hyperbilirubinaemia with a cholestatic pattern of liver tests."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: [
        "- Within the duct: common bile duct stones (choledocholithiasis), parasites (Ascaris, liver flukes).",
        "- In the wall: cholangiocarcinoma, benign strictures (post-surgical, primary sclerosing cholangitis), ampullary tumours.",
        "- Outside: pancreatic head cancer, chronic pancreatitis, enlarged nodes at the porta hepatis, Mirizzi syndrome.",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Jaundice, dark urine, pale stools, itching.",
        "- Stones: biliary colic, fluctuating jaundice, cholangitis (fever, rigors, RUQ pain).",
        "- Malignancy: painless progressive jaundice, weight loss, anorexia.",
        "- Courvoisier's law: a palpable non-tender gallbladder with painless jaundice is unlikely to be gallstones (suggests pancreatic or distal biliary cancer).",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Liver tests: raised bilirubin (conjugated), ALP and GGT more than transaminases; prolonged INR (vitamin K malabsorption).",
        "- Ultrasound: dilated intra- and extrahepatic ducts (CBD over 6 to 8 mm), gallstones.",
        "- MRCP for duct stones; contrast CT (pancreatic protocol) for suspected malignancy; endoscopic ultrasound for small lesions and biopsy.",
        "- CA 19-9 (supportive for pancreatic cancer, not diagnostic).",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Correct coagulopathy with IV vitamin K; maintain hydration (risk of AKI: hepatorenal and 'obstructive jaundice nephropathy').",
        "- Cholangitis: IV antibiotics and urgent biliary drainage (ERCP; percutaneous drainage if ERCP fails).",
        "- CBD stones: ERCP with sphincterotomy and stone extraction, then cholecystectomy.",
        "- Malignant obstruction: MDT; resection (Whipple's pancreaticoduodenectomy) for resectable tumours; otherwise palliative stenting and itch relief (cholestyramine).",
      ],
    },
  ],

  "thyroid-swellings": [
    {
      id: "overview",
      heading: "Overview",
      body: ["A goitre is enlargement of the thyroid. Thyroid swellings may be diffuse or nodular, and toxic or non-toxic. Most nodules are benign, but every solitary or dominant nodule needs assessment for cancer."],
    },
    {
      id: "aetiology",
      heading: "Causes",
      body: [
        "- Diffuse: physiological (puberty, pregnancy), iodine deficiency, Graves' disease, Hashimoto's thyroiditis, subacute thyroiditis.",
        "- Multinodular goitre (toxic or non-toxic).",
        "- Solitary nodule: colloid nodule, cyst, adenoma, carcinoma.",
        "- Thyroid cancers: papillary (most common, lymphatic spread, good prognosis), follicular (blood spread), medullary (C cells, calcitonin, MEN 2), anaplastic (elderly, aggressive), lymphoma (associated with Hashimoto's).",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical assessment",
      body: [
        "- Neck swelling moving with swallowing (thyroglossal cyst moves with tongue protrusion).",
        "- Pressure symptoms: dysphagia, stridor, hoarse voice (recurrent laryngeal nerve: suspect cancer), Pemberton's sign for retrosternal goitre.",
        "- Thyroid status symptoms and signs.",
        "- Red flags for cancer: rapid growth, hard fixed nodule, cervical lymphadenopathy, vocal cord palsy, history of neck irradiation, family history of thyroid cancer or MEN, age under 20 or over 60.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- TSH and free T4; thyroid antibodies.",
        "- Ultrasound with risk classification (BTA U-score or TI-RADS).",
        "- Fine needle aspiration cytology of suspicious nodules, reported by the Bethesda system (I non-diagnostic to VI malignant).",
        "- Radioisotope scan for nodules with low TSH ('hot' nodules are rarely malignant).",
        "- CT neck and chest for retrosternal goitres; laryngoscopy before surgery.",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Benign, asymptomatic nodules: reassurance and ultrasound follow-up.",
        "- Toxic nodules or goitre: antithyroid drugs, radioiodine or surgery.",
        "- Surgery (hemithyroidectomy or total thyroidectomy) for suspicious or malignant cytology, pressure symptoms, cosmetic concerns, or retrosternal extension.",
        "- Differentiated thyroid cancer: thyroidectomy, radioiodine ablation for higher-risk disease, TSH suppression with levothyroxine, thyroglobulin monitoring.",
        "- Complications of thyroidectomy: bleeding with airway compromise (open the wound at the bedside), recurrent laryngeal nerve injury, hypocalcaemia from parathyroid damage, hypothyroidism.",
      ],
    },
  ],

  "hip-fracture": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Fracture of the proximal femur, usually from a low-energy fall in older people with osteoporosis. One-year mortality is about 25 to 30%. Classified as intracapsular (femoral neck) or extracapsular (intertrochanteric, subtrochanteric)."],
    },
    {
      id: "pathophysiology",
      heading: "Blood supply and its importance",
      body: ["The femoral head is supplied mainly by retinacular vessels from the medial circumflex femoral artery running up the neck. Displaced intracapsular fractures disrupt them, causing avascular necrosis and non-union, so they are usually replaced rather than fixed. Extracapsular fractures leave the supply intact and are fixed."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: ["- Fall, then hip or groin pain and inability to bear weight.", "- Shortened, externally rotated leg (displaced fractures).", "- Look for the cause of the fall (syncope, stroke, infection, medication) and other injuries."],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- AP pelvis and lateral hip X-rays; MRI (or CT) if the X-ray is normal but suspicion remains.", "- Full blood count, kidney function, electrolytes, group and save, ECG, chest X-ray; CK if a long lie.", "- Cognitive assessment (4AT), falls and bone health assessment."],
    },
    {
      id: "management",
      heading: "Management (NICE CG124)",
      body: [
        "- Analgesia: paracetamol and opioids; fascia iliaca block in the emergency department.",
        "- Surgery on the day of or day after admission; correct reversible problems but avoid unnecessary delay.",
        "- Intracapsular undisplaced: internal fixation (screws) or arthroplasty in the elderly.",
        "- Intracapsular displaced: hemiarthroplasty, or total hip replacement for those who were independently mobile and cognitively intact.",
        "- Extracapsular: sliding hip screw (intertrochanteric) or intramedullary nail (subtrochanteric).",
        "- Orthogeriatric care: mobilise the day after surgery, VTE prophylaxis, delirium prevention, nutrition, pressure area care.",
        "- Secondary prevention: falls assessment and bone protection (calcium, vitamin D, bisphosphonate).",
      ],
    },
  ],

  "spinal-injury": [
    {
      id: "overview",
      heading: "Overview",
      body: ["Spinal injuries follow road crashes, falls (including from trees, common in rural Sri Lanka), diving and violence. Cord injury may be complete or incomplete; protecting the spine during assessment prevents secondary injury."],
    },
    {
      id: "assessment",
      heading: "Assessment",
      body: [
        "- Primary survey with cervical spine immobilisation (manual in-line stabilisation; collars per local protocol).",
        "- Neurogenic shock (cord injury above T6): hypotension with bradycardia and warm peripheries from loss of sympathetic tone.",
        "- Spinal shock: temporary loss of reflexes below the injury.",
        "- Neurological examination: motor and sensory levels (ASIA chart), perianal sensation and anal tone (sacral sparing means incomplete injury).",
        "- Incomplete syndromes: central cord (arms weaker than legs, elderly hyperextension), anterior cord (motor loss with preserved proprioception), Brown-Séquard (ipsilateral motor and proprioception loss, contralateral pain and temperature loss).",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: [
        "- Canadian C-spine rule or NEXUS criteria to decide on imaging in alert stable patients.",
        "- CT of the cervical spine for adults at risk (more sensitive than X-ray); MRI for suspected cord or ligament injury or neurological deficit.",
        "- Image the whole spine if one fracture is found (non-contiguous injuries are common).",
      ],
    },
    {
      id: "management",
      heading: "Management",
      body: [
        "- Spinal precautions and log-rolling until the spine is cleared.",
        "- Airway: high cervical injuries (C3 to C5) can cause respiratory failure; early intubation with in-line stabilisation.",
        "- Neurogenic shock: fluids, vasopressors, atropine for bradycardia; maintain mean arterial pressure (about 85 to 90 mmHg) to protect the cord.",
        "- Urinary catheter, nasogastric tube (ileus), pressure area care, VTE prophylaxis.",
        "- Steroids are not recommended.",
        "- Surgical decompression and stabilisation for unstable fractures and cord compression.",
        "- Long-term rehabilitation in a specialised spinal unit.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Autonomic dysreflexia (injuries above T6: severe hypertension triggered by bladder or bowel distension), pressure ulcers, UTI, VTE, respiratory infection, spasticity, contractures, depression."],
    },
  ],

  "abdominal-aortic-aneurysm": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Dilatation of the abdominal aorta to 3 cm or more in diameter, usually infrarenal. Rupture risk rises sharply with size (over 5.5 cm)."],
    },
    {
      id: "aetiology",
      heading: "Risk factors",
      body: ["Male sex, age over 65, smoking (the strongest modifiable factor), hypertension, family history, atherosclerosis, connective tissue disorders. Diabetes is protective."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: [
        "- Usually asymptomatic, found on screening or imaging.",
        "- Pulsatile, expansile mass above the umbilicus.",
        "- Rupture: sudden severe abdominal or back pain radiating to the flank or groin, collapse, hypotension. Can mimic renal colic in older people.",
      ],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Abdominal ultrasound for screening and surveillance (one-off screening of men at 65 in the UK).", "- CT angiography to plan repair or in suspected rupture if stable.", "- Unstable patient with known or suspected AAA: straight to theatre."],
    },
    {
      id: "management",
      heading: "Management (NICE NG156)",
      body: [
        "- Small aneurysms (3 to 5.4 cm): surveillance ultrasound (yearly for 3 to 4.4 cm, every 3 months for 4.5 to 5.4 cm), stop smoking, statin, antiplatelet, BP control.",
        "- Repair for aneurysms 5.5 cm or more, growing over 1 cm a year, or symptomatic: open surgical repair or endovascular aneurysm repair (EVAR), depending on anatomy and fitness.",
        "- Rupture: call vascular surgeons immediately, permissive hypotension (systolic around 70 to 90 mmHg, conscious patient), blood products, emergency repair (EVAR if anatomy suitable).",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Rupture (mortality over 80% overall), distal embolism, aortoenteric fistula, and after EVAR, endoleaks needing lifelong imaging follow-up."],
    },
  ],

  "shoulder-dystocia": [
    {
      id: "definition",
      heading: "Definition",
      body: ["A vaginal cephalic birth that needs additional obstetric manoeuvres to deliver the baby after gentle downward traction has failed, because the anterior shoulder is impacted behind the maternal pubic symphysis."],
    },
    {
      id: "aetiology",
      heading: "Risk factors",
      body: ["- Macrosomia, maternal diabetes, obesity, previous shoulder dystocia, induction or augmentation of labour, prolonged first or second stage, instrumental birth. Most cases occur without risk factors."],
    },
    {
      id: "clinical-features",
      heading: "Recognition",
      body: ["- Difficulty delivering the face and chin, the head retracting against the perineum ('turtle sign'), failure of restitution, failure of the shoulders to descend."],
    },
    {
      id: "management",
      heading: "Management (RCOG Green-top 42, HELPERR)",
      body: [
        "- Call for help (senior midwife, obstetrician, neonatal team, anaesthetist); note the time of delivery of the head; stop maternal pushing.",
        "- Avoid excessive or lateral traction, and avoid fundal pressure.",
        "- McRoberts' manoeuvre: hyperflex the mother's thighs onto her abdomen (resolves about 90% when combined with suprapubic pressure).",
        "- Suprapubic pressure from the side of the fetal back, to adduct the anterior shoulder.",
        "- Evaluate the need for episiotomy (to allow internal manoeuvres).",
        "- Internal manoeuvres: delivery of the posterior arm, internal rotation (Rubin II, Woods' screw).",
        "- All-fours position (Gaskin) as an alternative.",
        "- Third-line: cleidotomy, symphysiotomy, Zavanelli manoeuvre.",
        "- Document times, manoeuvres and staff clearly.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Neonatal: brachial plexus injury (Erb's palsy), clavicle or humerus fracture, hypoxic-ischaemic encephalopathy, death.", "- Maternal: PPH, third and fourth degree perineal tears."],
    },
  ],

  "cord-prolapse": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Descent of the umbilical cord through the cervix alongside (occult) or past (overt) the presenting part after rupture of the membranes. An obstetric emergency because cord compression and vasospasm cause fetal hypoxia."],
    },
    {
      id: "aetiology",
      heading: "Risk factors",
      body: ["- Malpresentation (breech, transverse, unstable lie), high presenting part, preterm birth, polyhydramnios, multiparity, second twin, artificial rupture of membranes with a high head, low birthweight."],
    },
    {
      id: "clinical-features",
      heading: "Recognition",
      body: ["- Cord seen or felt at the introitus or on vaginal examination.", "- Fetal bradycardia or variable decelerations soon after membrane rupture."],
    },
    {
      id: "management",
      heading: "Management (RCOG Green-top 50)",
      body: [
        "- Call for help; note the time.",
        "- Relieve compression: push the presenting part up manually, place the woman in knee-chest or exaggerated left lateral (Sims) position with head down, or fill the bladder with 500 to 750 mL of saline via a catheter.",
        "- Minimal handling of the cord; keep it in the vagina (do not try to replace it). Warm, moist gauze if outside.",
        "- Tocolysis (terbutaline) if bradycardia persists while preparing for delivery.",
        "- Deliver urgently: category 1 caesarean section (aim within 30 minutes), or assisted vaginal delivery if fully dilated and delivery can be quick.",
        "- Neonatal team present; paired cord gases.",
        "- In the community: transfer in a knee-chest or left lateral position with the bladder filled.",
      ],
    },
    {
      id: "prevention",
      heading: "Prevention",
      body: ["Avoid artificial rupture of membranes when the presenting part is high or mobile; admit women with unstable lie at term; check for cord presentation on examination after spontaneous rupture when risk factors exist."],
    },
  ],

  "puerperal-sepsis": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Infection of the genital tract occurring between rupture of the membranes or labour and 42 days postpartum, with fever and one or more of pelvic pain, abnormal or offensive vaginal discharge, or delayed uterine involution (WHO). Sepsis is a leading direct cause of maternal death."],
    },
    {
      id: "aetiology",
      heading: "Causes and risk factors",
      body: [
        "- Organisms: group A streptococcus (rapid and severe), E. coli, Staphylococcus aureus, anaerobes, group B streptococcus.",
        "- Sources: endometritis, wound infection (caesarean or perineum), mastitis and breast abscess, UTI and pyelonephritis, pneumonia, septic thrombophlebitis.",
        "- Risk factors: caesarean section, prolonged rupture of membranes, multiple vaginal examinations, retained products, obesity, diabetes, anaemia, GBS colonisation, sore throat in the family (GAS).",
      ],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: ["- Fever, tachycardia, tachypnoea, lower abdominal pain, tender uterus, offensive lochia, wound redness or discharge.", "- Warning signs of severe sepsis: hypotension, confusion, mottled skin, oliguria, diarrhoea and vomiting, severe pain out of proportion (GAS).", "- Use a modified obstetric early warning score."],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- Blood cultures before antibiotics, lactate, full blood count, CRP, kidney and liver function, clotting.", "- High vaginal swab, wound swab, midstream urine, throat swab; breast milk culture for mastitis.", "- Pelvic ultrasound for retained products or collections; CT if abscess suspected."],
    },
    {
      id: "management",
      heading: "Management (RCOG Green-top 64b)",
      body: [
        "- Sepsis Six within 1 hour: oxygen, cultures, IV broad-spectrum antibiotics (such as co-amoxiclav with metronidazole, or piperacillin-tazobactam; add clindamycin for suspected GAS), IV fluids, lactate, urine output.",
        "- Source control: evacuate retained products, drain abscesses, debride wounds.",
        "- Senior multidisciplinary involvement; critical care for organ dysfunction.",
        "- VTE prophylaxis; continue breastfeeding with compatible antibiotics.",
        "- Notify and give prophylaxis to close contacts of invasive GAS.",
      ],
    },
  ],

  "hyperemesis-gravidarum": [
    {
      id: "definition",
      heading: "Definition",
      body: ["Severe, persistent nausea and vomiting in pregnancy with more than 5% weight loss from pre-pregnancy weight, dehydration and/or electrolyte imbalance. It affects about 1% of pregnancies; milder nausea and vomiting affect up to 80%."],
    },
    {
      id: "aetiology",
      heading: "Risk factors",
      body: ["High hCG states: multiple pregnancy, molar pregnancy; first pregnancy, previous hyperemesis, female fetus, family history, migraine, motion sickness."],
    },
    {
      id: "clinical-features",
      heading: "Clinical features",
      body: ["- Starts at 4 to 7 weeks, peaks at 9 to 13 weeks, usually settles by 20 weeks.", "- Inability to keep fluids or food down, weight loss, dehydration, ketonuria, ptyalism.", "- Exclude other causes: UTI, gastroenteritis, hepatitis, pancreatitis, DKA, thyrotoxicosis, Addison's, drug toxicity, raised intracranial pressure."],
    },
    {
      id: "investigations",
      heading: "Investigations",
      body: ["- PUQE score for severity.", "- Urine ketones and culture, full blood count, electrolytes, kidney and liver function, glucose, thyroid function (transient biochemical hyperthyroidism is common).", "- Ultrasound to confirm viability and exclude multiple or molar pregnancy."],
    },
    {
      id: "management",
      heading: "Management (RCOG Green-top 69, 2024 update)",
      body: [
        "- Ambulatory day care for IV fluids and antiemetics when possible; admit if unable to keep down oral antiemetics, ketonuria with weight loss, or comorbidity.",
        "- IV 0.9% saline with potassium; avoid dextrose-containing fluids before thiamine (risk of Wernicke's).",
        "- Thiamine supplementation if vomiting is prolonged.",
        "- Antiemetics stepwise: first line cyclizine, prochlorperazine, promethazine or doxylamine-pyridoxine; second line metoclopramide (max 5 days) or ondansetron (small possible risk of cleft lip in the first trimester); third line corticosteroids (hydrocortisone then prednisolone) in refractory cases.",
        "- VTE prophylaxis while admitted; PPI for reflux.",
        "- Psychological support; termination is sometimes chosen in very severe cases and must be preceded by full treatment.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Wernicke's encephalopathy, hyponatraemia, hypokalaemia, AKI, Mallory-Weiss tears, VTE, malnutrition, depression; low birthweight."],
    },
  ],

  "malpresentation-and-breech": [
    {
      id: "definition",
      heading: "Definition",
      body: [
        "Malpresentation is any presentation other than vertex. Breech (buttocks or feet first) is the commonest, at 3 to 4% of term pregnancies (much higher preterm).",
        "- Extended (frank) breech: hips flexed, knees extended (most common).",
        "- Flexed (complete) breech: hips and knees flexed.",
        "- Footling breech: one or both feet below the buttocks (higher risk of cord prolapse).",
        "Other malpresentations: face, brow, shoulder (transverse or oblique lie).",
      ],
    },
    {
      id: "aetiology",
      heading: "Risk factors",
      body: ["Preterm birth, previous breech, uterine anomalies or fibroids, placenta praevia, polyhydramnios or oligohydramnios, multiple pregnancy, fetal anomalies (hydrocephalus, neuromuscular disorders), multiparity with lax uterus."],
    },
    {
      id: "clinical-features",
      heading: "Diagnosis",
      body: ["- Abdominal examination: hard round head at the fundus, fetal heart heard above the umbilicus.", "- Confirm with ultrasound (also looks for causes, liquor and placental site)."],
    },
    {
      id: "management",
      heading: "Management (RCOG Green-top 20a and 20b)",
      body: [
        "- Offer external cephalic version (ECV) from 36 weeks in nulliparous and 37 weeks in multiparous women (success about 50%); tocolysis with terbutaline improves success. Contraindications: indication for caesarean anyway, APH within 7 days, abnormal CTG, ruptured membranes, multiple pregnancy, major uterine anomaly.",
        "- If ECV fails or is declined: discuss planned caesarean section (lower perinatal risk) versus planned vaginal breech birth with an experienced attendant (selected women).",
        "- Vaginal breech birth: hands-off approach, maternal effort; Løvset's manoeuvre for extended arms, Mauriceau-Smellie-Veit for the after-coming head.",
        "- Transverse lie at term: admit if membranes may rupture (cord prolapse risk); ECV or caesarean.",
        "- Anti-D for Rh-negative women having ECV.",
      ],
    },
    {
      id: "complications",
      heading: "Complications",
      body: ["- Cord prolapse, head entrapment, birth trauma, hypoxia; developmental dysplasia of the hip (offer hip ultrasound at 6 weeks after breech at or after 36 weeks)."],
    },
  ],
};
