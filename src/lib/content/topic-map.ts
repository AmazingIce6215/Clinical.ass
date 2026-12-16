/**
 * The whole map of clinical medicine that Orizon is filling in.
 *
 * Every topic a student or junior doctor meets, grouped by specialty and
 * listed most-examined first. A topic is "written" when a cited article for it
 * exists; the rest are mapped and still to come. Nothing here is content: it is
 * the plan, shown honestly so learners can see what is covered.
 *
 * Syntax: "Title" or "Title|article-slug" when the article slug differs from
 * the title. A leading "*" marks a core ERPM topic.
 */
import { ARTICLES } from "./index";
import type { Subject } from "./types";

export interface MapSpecialtySource {
  id: string;
  label: string;
  subject: Subject;
  topics: string[];
}

const MAP: MapSpecialtySource[] = [
  {
    id: "cardiology",
    label: "Cardiology",
    subject: "medicine",
    topics: [
      "*Acute coronary syndrome", "*Heart failure", "*Hypertension", "*Atrial fibrillation", "*Infective endocarditis",
      "*Rheumatic fever and rheumatic heart disease", "Stable angina", "Bradyarrhythmias and heart block", "Supraventricular tachycardia",
      "Ventricular tachycardia", "Valvular heart disease", "Pericarditis and tamponade", "Cardiomyopathies", "Dyslipidaemia",
      "Syncope", "Aortic dissection", "Pulmonary hypertension", "Adult congenital heart disease", "Cardiac arrest and ALS",
    ],
  },
  {
    id: "respiratory",
    label: "Respiratory",
    subject: "medicine",
    topics: [
      "*Acute asthma", "*Community-acquired pneumonia", "*Pulmonary tuberculosis|tuberculosis", "*COPD", "*Pulmonary embolism",
      "*Pleural effusion", "Pneumothorax", "Bronchiectasis", "Interstitial lung disease", "Lung cancer", "Sarcoidosis",
      "Obstructive sleep apnoea", "Respiratory failure and oxygen therapy", "Hospital-acquired pneumonia", "Cystic fibrosis",
    ],
  },
  {
    id: "gastro",
    label: "Gastroenterology and hepatology",
    subject: "medicine",
    topics: [
      "*Upper gastrointestinal bleeding|upper-gi-bleed", "*Chronic liver disease and cirrhosis", "*Viral hepatitis", "*Acute liver failure",
      "*Peptic ulcer disease", "Inflammatory bowel disease", "Coeliac disease", "Irritable bowel syndrome", "Dysphagia",
      "Gastro-oesophageal reflux disease", "Alcoholic liver disease", "Non-alcoholic fatty liver disease", "Hepatic encephalopathy",
      "Ascites and spontaneous bacterial peritonitis", "Chronic diarrhoea and malabsorption", "Amoebic liver abscess", "Hepatocellular carcinoma",
    ],
  },
  {
    id: "renal",
    label: "Nephrology",
    subject: "medicine",
    topics: [
      "*Acute kidney injury", "*Chronic kidney disease", "*Hyperkalaemia", "*Hyponatraemia", "Nephrotic syndrome in adults",
      "Nephritic syndrome and glomerulonephritis", "Chronic kidney disease of unknown aetiology (CKDu)", "Urinary tract infection",
      "Renal replacement therapy", "Acid-base disorders", "Hypernatraemia", "Calcium and phosphate disorders", "Polycystic kidney disease",
    ],
  },
  {
    id: "endocrine",
    label: "Endocrinology and diabetes",
    subject: "medicine",
    topics: [
      "*Diabetic ketoacidosis", "*Hypoglycaemia in adults|hypoglycaemia", "*Type 2 diabetes", "*Type 1 diabetes",
      "*Hyperosmolar hyperglycaemic state", "*Thyroid disease: hyper- and hypothyroidism", "Diabetic foot", "Adrenal insufficiency",
      "Cushing's syndrome", "Pituitary disease", "Hypercalcaemia|calcium-and-phosphate-disorders", "Osteoporosis", "Phaeochromocytoma", "Obesity", "Polycystic ovary syndrome",
    ],
  },
  {
    id: "haematology",
    label: "Haematology",
    subject: "medicine",
    topics: [
      "*Anaemia: approach", "*Thalassaemia", "*Iron deficiency anaemia", "Haemolytic anaemia", "Bleeding disorders",
      "Venous thromboembolism", "Anticoagulation", "Blood transfusion", "Acute leukaemia", "Chronic leukaemia", "Lymphoma",
      "Multiple myeloma", "Thrombocytopenia", "Disseminated intravascular coagulation", "Neutropenic sepsis", "Sickle cell disease",
    ],
  },
  {
    id: "infection",
    label: "Infectious and tropical diseases",
    subject: "medicine",
    topics: [
      "*Dengue", "*Leptospirosis", "*Sepsis", "*Malaria", "*Typhoid fever", "*Rickettsial infections", "*HIV infection",
      "*Rabies post-exposure prophylaxis|rabies-post-exposure-prophylaxis", "Melioidosis", "Japanese encephalitis", "Filariasis",
      "Chikungunya", "Fever of unknown origin", "Tetanus", "Leprosy", "Antimicrobial stewardship", "COVID-19", "Fungal infections",
      "Helminth infections", "Sexually transmitted infections",
    ],
  },
  {
    id: "toxicology",
    label: "Toxicology and envenoming",
    subject: "medicine",
    topics: [
      "*Snakebite", "*Organophosphate poisoning", "*Paracetamol poisoning", "*Yellow oleander poisoning", "Paraquat poisoning",
      "Hump-nosed viper envenoming", "Scorpion and wasp stings", "Kerosene and hydrocarbon poisoning", "Benzodiazepine and opioid overdose",
      "Tricyclic antidepressant overdose", "Carbon monoxide poisoning", "Alcohol poisoning", "General approach to poisoning",
    ],
  },
  {
    id: "neurology",
    label: "Neurology",
    subject: "medicine",
    topics: [
      "*Acute stroke and TIA|acute-stroke", "*Epilepsy and status epilepticus", "*Headache", "*Guillain-Barré syndrome|guillain-barre-syndrome", "*Meningitis and encephalitis",
      "Myasthenia gravis", "Parkinson's disease", "Multiple sclerosis", "Peripheral neuropathy", "Dementia", "Spinal cord compression",
      "Subarachnoid haemorrhage", "Motor neurone disease", "Coma: approach", "Vertigo",
    ],
  },
  {
    id: "rheumatology",
    label: "Rheumatology",
    subject: "medicine",
    topics: [
      "*Rheumatoid arthritis", "*Systemic lupus erythematosus", "*Septic arthritis", "*Gout", "Osteoarthritis",
      "Spondyloarthropathies", "Vasculitis", "Polymyalgia rheumatica and giant cell arteritis", "Systemic sclerosis", "Back pain",
    ],
  },
  {
    id: "dermatology",
    label: "Dermatology",
    subject: "medicine",
    topics: [
      "*Drug eruptions, SJS and TEN", "*Eczema", "*Psoriasis", "Cellulitis and skin infections", "Scabies", "Fungal skin infections",
      "Acne", "Urticaria and angioedema", "Skin cancer", "Vitiligo", "Bullous disorders",
    ],
  },
  {
    id: "acute",
    label: "Emergency and critical care",
    subject: "medicine",
    topics: [
      "*Anaphylaxis", "*Shock", "*Sepsis and septic shock|sepsis", "*Acute breathlessness", "*Chest pain", "Fluid therapy",
      "Arterial blood gases", "Mechanical ventilation basics", "Drowning", "Heat stroke", "Electrical and lightning injury",
      "Hypothermia", "Pain management",
    ],
  },
  {
    id: "elderly",
    label: "Geriatrics and palliative care",
    subject: "medicine",
    topics: ["Falls", "Frailty", "Polypharmacy", "Delirium in older adults|delirium", "Palliative care symptom control", "End of life care", "Pressure ulcers", "Oncological emergencies"],
  },
  {
    id: "neonatology",
    label: "Neonatology",
    subject: "paediatrics",
    topics: [
      "*Neonatal jaundice", "*Neonatal resuscitation", "*Neonatal sepsis", "*Preterm and low birthweight babies", "Respiratory distress in the newborn",
      "Hypoxic-ischaemic encephalopathy", "Neonatal hypoglycaemia", "Breastfeeding", "Newborn examination", "Congenital infections",
    ],
  },
  {
    id: "paediatrics",
    label: "Paediatrics",
    subject: "paediatrics",
    topics: [
      "*Diarrhoea and dehydration in children|diarrhoea-dehydration-children", "*Febrile seizure", "*Bronchiolitis", "*Bacterial meningitis",
      "*Kawasaki disease", "*Nephrotic syndrome in children|nephrotic-syndrome-children", "*Childhood pneumonia", "*Acute asthma in children",
      "*Growth and development", "*Immunisation in children", "*Severe acute malnutrition", "*Congenital heart disease",
      "Acute glomerulonephritis in children", "Urinary tract infection in children", "Croup and epiglottitis", "Childhood epilepsy",
      "Cerebral palsy", "Down syndrome", "Type 1 diabetes in children", "Short stature", "Puberty disorders", "Childhood leukaemia",
      "Thalassaemia in children", "Paediatric dengue", "Henoch-Schönlein purpura (IgA vasculitis)", "Rheumatic fever in children",
      "Intussusception", "Paediatric life support", "Child development red flags", "Autism spectrum disorder", "ADHD",
      "Fluid therapy in children", "Infant feeding and nutrition", "Vomiting in infants", "Childhood rashes", "Paediatric poisoning",
    ],
  },
  {
    id: "general-surgery",
    label: "General surgery",
    subject: "surgery",
    topics: [
      "*Acute appendicitis", "*Small bowel obstruction", "*Gallstones and acute cholecystitis|acute-cholecystitis", "*Acute pancreatitis",
      "*Hernias", "*Perforated viscus", "*Colorectal cancer", "*Breast lump", "Large bowel obstruction and volvulus", "Diverticular disease",
      "Anorectal conditions", "Gastric cancer", "Oesophageal cancer", "Obstructive jaundice", "Pancreatic cancer", "Thyroid swellings",
      "Neck lumps", "Lower GI bleeding", "Mesenteric ischaemia", "Peri-operative care", "Surgical site infection", "Stoma care",
    ],
  },
  {
    id: "trauma",
    label: "Trauma and orthopaedics",
    subject: "surgery",
    topics: [
      "*Trauma primary survey|trauma-primary-survey", "*Head injury", "*Burns", "*Chest trauma", "*Abdominal trauma", "*Fractures: principles",
      "*Open fractures", "*Compartment syndrome", "Spinal injury", "Hip fracture", "Wrist fractures", "Shoulder dislocation",
      "Osteomyelitis", "Bone tumours", "Sports injuries of the knee", "Developmental dysplasia of the hip", "Slipped upper femoral epiphysis",
      "Club foot", "Low back pain|back-pain", "Hand injuries",
    ],
  },
  {
    id: "vascular-urology",
    label: "Vascular, urology and others",
    subject: "surgery",
    topics: [
      "*Acute limb ischaemia", "*Renal colic", "*Testicular torsion and the acute scrotum|testicular-torsion", "*Urinary retention and BPH",
      "Peripheral arterial disease", "Abdominal aortic aneurysm", "Varicose veins", "Diabetic foot surgery|diabetic-foot", "Prostate cancer",
      "Bladder cancer", "Renal cell carcinoma", "Haematuria", "Hydrocele and varicocele", "Undescended testis", "Hypospadias",
      "Phimosis", "Paediatric surgical emergencies", "Pyloric stenosis",
    ],
  },
  {
    id: "ent-eye",
    label: "ENT and ophthalmology",
    subject: "surgery",
    topics: [
      "Red eye", "Sudden loss of vision", "Glaucoma", "Cataract", "Diabetic retinopathy", "Eye injuries", "Otitis media",
      "Otitis externa", "Hearing loss", "Epistaxis", "Tonsillitis and quinsy", "Sinusitis", "Foreign bodies in ENT", "Stridor in adults", "Head and neck cancer",
    ],
  },
  {
    id: "anaesthesia",
    label: "Anaesthesia",
    subject: "surgery",
    topics: ["Pre-operative assessment|peri-operative-care", "Airway management", "Local anaesthetic toxicity", "Post-operative nausea and vomiting", "Malignant hyperthermia", "Analgesia ladder|pain-management"],
  },
  {
    id: "obstetrics",
    label: "Obstetrics",
    subject: "obstetrics-gynaecology",
    topics: [
      "*Postpartum haemorrhage", "*Pre-eclampsia", "*Antepartum haemorrhage", "*Gestational diabetes", "*Normal labour",
      "*Anaemia in pregnancy", "*Antenatal care", "*Preterm labour", "*Prelabour rupture of membranes", "*Abnormal CTG",
      "Malpresentation and breech", "Multiple pregnancy", "Induction of labour", "Caesarean section", "Instrumental delivery",
      "Shoulder dystocia", "Cord prolapse", "Puerperal sepsis", "Rh isoimmunisation", "Fetal growth restriction",
      "Heart disease in pregnancy", "Thyroid disease in pregnancy", "Hyperemesis gravidarum", "Postnatal care", "Perinatal mental health",
    ],
  },
  {
    id: "gynaecology",
    label: "Gynaecology",
    subject: "obstetrics-gynaecology",
    topics: [
      "*Ectopic pregnancy", "*Miscarriage", "*Contraception", "*Cervical cancer screening|cervical-screening", "*Abnormal uterine bleeding",
      "*Ovarian cysts and torsion", "Pelvic inflammatory disease", "Fibroids", "Endometriosis", "Subfertility", "Menopause",
      "Amenorrhoea", "Ovarian cancer", "Endometrial cancer", "Cervical cancer", "Pelvic organ prolapse", "Urinary incontinence",
      "Gestational trophoblastic disease", "Vaginal discharge",
    ],
  },
  {
    id: "psychiatry",
    label: "Psychiatry",
    subject: "psychiatry",
    topics: [
      "*Depression", "*Self-harm and suicide risk|self-harm-suicide-risk", "*Schizophrenia and first-episode psychosis|schizophrenia",
      "*Bipolar disorder", "*Alcohol withdrawal and Wernicke's encephalopathy|alcohol-withdrawal", "*Delirium",
      "*Psychotropic emergencies", "*Anxiety disorders", "*Mental state examination", "Obsessive-compulsive disorder", "PTSD",
      "Eating disorders", "Personality disorders", "Substance use disorders", "Dementia in psychiatry|dementia", "Child and adolescent psychiatry",
      "Somatic symptom disorders", "Postnatal depression and psychosis|perinatal-mental-health", "Sleep disorders", "Mental health law in Sri Lanka",
    ],
  },
  {
    id: "community",
    label: "Community medicine",
    subject: "community-medicine",
    topics: [
      "*Screening and diagnostic tests|screening-and-diagnostic-tests", "*Epidemiological measures and study designs|epidemiological-measures-study-designs",
      "*Immunisation and the national schedule|immunisation-programme", "*Outbreak investigation", "*Health indicators and vital statistics|health-indicators",
      "*Maternal and child health services", "*Communicable disease control and notification", "*Biostatistics basics", "Nutrition in public health",
      "Environmental health: water and sanitation", "Occupational health", "Non-communicable disease prevention", "Health systems in Sri Lanka",
      "Health promotion", "Family planning programme", "School health", "Disaster management", "Vector control", "Evidence-based medicine",
    ],
  },
  {
    id: "forensic",
    label: "Forensic medicine",
    subject: "forensic-medicine",
    topics: [
      "*Hurt and medico-legal injuries|hurt-and-medico-legal-injuries", "*Sexual violence examination|sexual-violence-examination",
      "*Death certification and inquests|death-certification-inquest", "*Child maltreatment", "*Consent and confidentiality|consent-confidentiality",
      "*Postmortem changes and time since death", "*Mechanical injuries: wounds", "Firearm injuries", "Asphyxia", "Burns in forensic practice",
      "Road traffic injuries", "Forensic toxicology", "Examination of a drunk person", "Identification of the dead", "Medical negligence",
      "Domestic violence",
    ],
  },
];

export interface MapTopic {
  title: string;
  slug: string;
  core: boolean;
  written: boolean;
}

export interface MapSpecialty {
  id: string;
  label: string;
  subject: Subject;
  topics: MapTopic[];
}

function slugify(title: string) {
  return title
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const written = new Set(ARTICLES.map((a) => a.slug));

export const TOPIC_MAP: MapSpecialty[] = MAP.map((s) => ({
  id: s.id,
  label: s.label,
  subject: s.subject,
  topics: s.topics.map((raw) => {
    const core = raw.startsWith("*");
    const [title, slug] = raw.replace(/^\*/, "").split("|") as [string, string | undefined];
    const finalSlug = slug ?? slugify(title);
    return { title, slug: finalSlug, core, written: written.has(finalSlug) };
  }),
}));

export function topicMapStats() {
  // A topic listed under two specialties (delirium, sepsis) counts once.
  const all = [...new Map(TOPIC_MAP.flatMap((s) => s.topics).map((t) => [t.slug, t])).values()];
  const core = all.filter((t) => t.core);
  return {
    total: all.length,
    written: all.filter((t) => t.written).length,
    core: core.length,
    coreWritten: core.filter((t) => t.written).length,
  };
}
