import type { Question } from "../types";

export const coreCQuestions: Question[] = [
  {
    id: "med-ra-01", kind: "sba", subject: "medicine", topic: "Rheumatoid arthritis", articleSlug: "rheumatoid-arthritis", difficulty: 2, sourceIds: ["nice-ng100"],
    stem: "A woman with rheumatoid arthritis starts methotrexate. Which must be prescribed with it?",
    options: ["Daily prednisolone 40 mg", "Folic acid on a different day of the week", "Trimethoprim", "Allopurinol", "Daily methotrexate dosing"],
    answerIndex: 1,
    explanation: "Methotrexate is taken once weekly with folic acid on another day to reduce side effects. Trimethoprim with methotrexate can cause marrow suppression.",
  },
  {
    id: "med-sle-01", kind: "tf", subject: "medicine", topic: "Systemic lupus erythematosus", articleSlug: "systemic-lupus-erythematosus", difficulty: 2, sourceIds: ["eular-sle-2023"],
    stem: "Regarding systemic lupus erythematosus:",
    items: [
      { text: "A positive ANA alone confirms the diagnosis.", answer: false, explanation: "ANA is sensitive but not specific." },
      { text: "Anti-dsDNA is relatively specific for SLE.", answer: true, explanation: "Also tracks activity." },
      { text: "Hydroxychloroquine is recommended for most patients.", answer: true, explanation: "Unless contraindicated." },
      { text: "Low complement levels suggest active disease.", answer: true, explanation: "C3 and C4 are consumed." },
      { text: "Urine testing is needed to screen for nephritis.", answer: true, explanation: "Protein and blood." },
    ],
  },
  {
    id: "med-septic-joint-01", kind: "sba", subject: "medicine", topic: "Septic arthritis", articleSlug: "septic-arthritis", difficulty: 1, sourceIds: ["bsr-septic-2006"],
    stem: "A 60-year-old diabetic man has a hot, swollen, painful knee for 2 days. Temperature 37.9 °C. What is the most important first step?",
    options: ["Start oral NSAIDs and review in a week", "Aspirate the joint before antibiotics", "Serum urate", "MRI of the knee", "Intra-articular steroid"],
    answerIndex: 1,
    explanation: "A hot swollen joint is septic until proven otherwise. Aspirate for Gram stain, culture and crystals, take blood cultures, then start IV antibiotics. Never inject steroid into a possibly infected joint.",
  },
  {
    id: "med-gout-01", kind: "sba", subject: "medicine", topic: "Gout", articleSlug: "gout", difficulty: 2, sourceIds: ["nice-ng219"],
    stem: "What is the usual serum urate target for a patient on urate-lowering therapy for gout without tophi?",
    options: ["Below 600 µmol/L", "Below 480 µmol/L", "Below 360 µmol/L", "Below 200 µmol/L", "No target is needed"],
    answerIndex: 2,
    explanation: "Treat to target below 360 µmol/L (6 mg/dL); lower (below 300) if there are tophi or frequent flares.",
  },
  {
    id: "med-sjs-01", kind: "sba", subject: "medicine", topic: "SJS and TEN", articleSlug: "drug-eruptions-sjs-and-ten", difficulty: 2, sourceIds: ["bad-sjsten-2016"],
    stem: "Three weeks after starting carbamazepine, a man has fever, painful oral erosions and dusky skin blisters over 8% of his body. What is the most important step?",
    options: ["Add an antihistamine and continue carbamazepine", "Stop carbamazepine immediately and admit", "Switch to phenytoin", "Topical steroid cream and review", "Start oral antibiotics"],
    answerIndex: 1,
    explanation: "This is Stevens-Johnson syndrome (under 10% detachment). Stop the culprit drug at once and give supportive care in a specialist unit. Phenytoin can cross-react.",
  },
  {
    id: "med-eczema-01", kind: "sba", subject: "paediatrics", topic: "Eczema", articleSlug: "eczema", difficulty: 2, sourceIds: ["nice-cg57"],
    stem: "A child with atopic eczema has a sudden painful rash of clustered punched-out erosions and fever. What should be done?",
    options: ["Increase the topical steroid strength", "Start aciclovir and refer the same day", "Oral flucloxacillin only", "Reassure and continue emollients", "Wet wraps"],
    answerIndex: 1,
    explanation: "This is eczema herpeticum (herpes simplex infection of eczematous skin), a dermatological emergency. Start systemic aciclovir and refer urgently.",
  },
  {
    id: "med-psoriasis-01", kind: "tf", subject: "medicine", topic: "Psoriasis", articleSlug: "psoriasis", difficulty: 1, sourceIds: ["nice-cg153"],
    stem: "Regarding psoriasis:",
    items: [
      { text: "Nail pitting is a recognised feature.", answer: true, explanation: "Also onycholysis." },
      { text: "Guttate psoriasis can follow a streptococcal throat infection.", answer: true, explanation: "Common in young people." },
      { text: "Patients should be asked about joint pain.", answer: true, explanation: "Screen for psoriatic arthritis yearly." },
      { text: "Plaques usually favour flexor surfaces.", answer: false, explanation: "Extensor surfaces in plaque psoriasis." },
      { text: "Stopping oral steroids can cause a severe flare.", answer: true, explanation: "Avoid systemic steroids." },
    ],
  },
  {
    id: "med-anaph-01", kind: "sba", subject: "medicine", topic: "Anaphylaxis", articleSlug: "anaphylaxis", difficulty: 1, sourceIds: ["resus-anaphylaxis-2021"],
    stem: "Ten minutes into antivenom, an adult develops wheeze, facial swelling and BP 80/50. After stopping the infusion, what is the first drug?",
    options: ["IV chlorphenamine 10 mg", "IV hydrocortisone 200 mg", "IM adrenaline 0.5 mg (0.5 mL of 1 mg/mL)", "IV adrenaline 1 mg bolus", "Nebulised salbutamol only"],
    answerIndex: 2,
    explanation: "IM adrenaline 0.5 mg into the anterolateral thigh, repeated after 5 minutes if needed. An IV 1 mg bolus is a cardiac arrest dose and dangerous here.",
  },
  {
    id: "med-shock-01", kind: "sba", subject: "medicine", topic: "Shock", articleSlug: "shock", difficulty: 2, sourceIds: ["atls"],
    stem: "After a car crash a man is hypotensive with a raised JVP, absent breath sounds on the right and a trachea deviated to the left. What type of shock is this?",
    options: ["Hypovolaemic", "Cardiogenic", "Obstructive", "Distributive", "Neurogenic"],
    answerIndex: 2,
    explanation: "Tension pneumothorax causes obstructive shock. Decompress immediately, then place a chest drain.",
  },
  {
    id: "med-breath-01", kind: "sba", subject: "medicine", topic: "Acute breathlessness", articleSlug: "acute-breathlessness", difficulty: 1, sourceIds: ["bts-oxygen-2017"],
    stem: "What is the target oxygen saturation for an acutely ill adult with no risk of hypercapnic respiratory failure?",
    options: ["80 to 84%", "88 to 92%", "94 to 98%", "100%", "Any saturation above 85%"],
    answerIndex: 2,
    explanation: "94 to 98% for most acutely ill adults; 88 to 92% for those at risk of hypercapnia, such as COPD.",
  },
  {
    id: "med-chestpain-01", kind: "sba", subject: "medicine", topic: "Acute chest pain", articleSlug: "chest-pain", difficulty: 2, sourceIds: ["nice-cg95"],
    stem: "A hypertensive man has sudden tearing chest pain radiating to his back. Right arm BP is 170/95, left arm 120/70. Which treatment is dangerous?",
    options: ["IV analgesia", "Lowering BP with an IV beta-blocker", "Thrombolysis", "Urgent CT aortogram", "Cardiothoracic referral"],
    answerIndex: 2,
    explanation: "This suggests aortic dissection. Thrombolysis could be fatal. Control pain and heart rate, image urgently, and refer.",
  },
];
