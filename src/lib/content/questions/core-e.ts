import type { Question } from "../types";

export const coreEQuestions: Question[] = [
  {
    id: "surg-hernia-01", kind: "sba", subject: "surgery", topic: "Hernias", articleSlug: "hernias", difficulty: 1, sourceIds: ["herniasurge-2018"],
    stem: "A 70-year-old woman has a small, irreducible, tender groin lump below and lateral to the pubic tubercle, with vomiting. What is the diagnosis?",
    options: ["Direct inguinal hernia", "Indirect inguinal hernia", "Obstructed femoral hernia", "Saphena varix", "Inguinal lymphadenopathy"],
    answerIndex: 2,
    explanation: "A lump below and lateral to the pubic tubercle is femoral. Irreducibility with vomiting means obstruction; emergency surgery is needed.",
  },
  {
    id: "surg-perf-01", kind: "sba", subject: "surgery", topic: "Perforated viscus", articleSlug: "perforated-viscus", difficulty: 1, sourceIds: ["wses-ppu-2020"],
    stem: "A man on regular diclofenac has sudden severe epigastric pain and a rigid abdomen. Which initial investigation is most useful?",
    options: ["Abdominal ultrasound", "Erect chest X-ray", "Upper GI endoscopy", "Serum lipase only", "Barium swallow"],
    answerIndex: 1,
    explanation: "An erect chest X-ray can show free gas under the diaphragm. Endoscopy is avoided in suspected perforation. CT is more sensitive if the X-ray is unclear.",
  },
  {
    id: "surg-crc-01", kind: "tf", subject: "surgery", topic: "Colorectal cancer", articleSlug: "colorectal-cancer", difficulty: 2, sourceIds: ["nice-ng151", "nice-ng12"],
    stem: "Regarding colorectal cancer:",
    items: [
      { text: "Right-sided tumours often present with iron deficiency anaemia.", answer: true, explanation: "Occult bleeding." },
      { text: "Ulcerative colitis increases the risk.", answer: true, explanation: "Surveillance colonoscopy." },
      { text: "MRI pelvis is used to stage rectal cancer.", answer: true, explanation: "Local staging." },
      { text: "A normal digital rectal examination excludes colorectal cancer.", answer: false, explanation: "Most tumours are out of reach." },
      { text: "CT of chest, abdomen and pelvis is used for staging.", answer: true, explanation: "To look for metastases." },
    ],
  },
  {
    id: "surg-chest-01", kind: "sba", subject: "surgery", topic: "Chest trauma", articleSlug: "chest-trauma", difficulty: 2, sourceIds: ["atls"],
    stem: "After a stab wound to the left chest, a man has BP 75/50, distended neck veins, muffled heart sounds and equal breath sounds. What is the most likely diagnosis?",
    options: ["Tension pneumothorax", "Cardiac tamponade", "Massive haemothorax", "Flail chest", "Simple pneumothorax"],
    answerIndex: 1,
    explanation: "Hypotension, raised JVP and muffled heart sounds (Beck's triad) with equal breath sounds suggest tamponade. Tension pneumothorax would cause absent breath sounds on one side.",
  },
  {
    id: "surg-abdo-trauma-01", kind: "sba", subject: "surgery", topic: "Abdominal trauma", articleSlug: "abdominal-trauma", difficulty: 2, sourceIds: ["atls"],
    stem: "After a motorcycle crash, a man remains hypotensive despite 2 units of blood. FAST shows free fluid around the spleen. What is next?",
    options: ["CT abdomen", "Laparotomy", "Repeat FAST in 6 hours", "Diagnostic peritoneal lavage", "Admit for observation"],
    answerIndex: 1,
    explanation: "An unstable patient with free fluid on FAST needs surgery to control bleeding; CT is for stable patients.",
  },
  {
    id: "surg-fracture-01", kind: "sba", subject: "surgery", topic: "Fracture principles", articleSlug: "fractures-principles", difficulty: 1, sourceIds: ["nice-ng38"],
    stem: "When X-raying a suspected forearm shaft fracture, which views are needed?",
    options: ["One AP view of the fracture site", "Two views at right angles including the elbow and wrist", "Oblique view only", "CT first", "Views of the wrist only"],
    answerIndex: 1,
    explanation: "Two views at right angles, including the joints above and below, to avoid missing an associated dislocation (such as Monteggia or Galeazzi injuries).",
  },
  {
    id: "surg-openfx-01", kind: "sba", subject: "surgery", topic: "Open fractures", articleSlug: "open-fractures", difficulty: 1, sourceIds: ["boast-open-2017"],
    stem: "A farmer has an open tibial fracture. Within what time should IV antibiotics be given?",
    options: ["Within 1 hour of injury", "Within 6 hours", "Within 24 hours", "Only after debridement", "Only if the wound looks infected"],
    answerIndex: 0,
    explanation: "Give IV antibiotics as soon as possible, ideally within an hour of injury, and check tetanus status.",
  },
  {
    id: "surg-compartment-01", kind: "sba", subject: "surgery", topic: "Compartment syndrome", articleSlug: "compartment-syndrome", difficulty: 2, sourceIds: ["boast-compartment-2016"],
    stem: "Six hours after casting a tibial fracture, a man has increasing pain despite morphine and pain on passively moving his toes. Foot pulses are present. What should be done first?",
    options: ["Increase the morphine dose", "Elevate the leg high", "Split the cast down to skin and call orthopaedics urgently", "Reassure as pulses are present", "Order a Doppler next day"],
    answerIndex: 2,
    explanation: "This is compartment syndrome until proven otherwise. Release all dressings and cast, keep the limb at heart level, and arrange urgent fasciotomy. Pulses are lost late.",
  },
  {
    id: "surg-retention-01", kind: "sba", subject: "surgery", topic: "Urinary retention", articleSlug: "urinary-retention-and-bph", difficulty: 2, sourceIds: ["nice-cg97"],
    stem: "A 72-year-old man with prostatic symptoms cannot pass urine and has saddle anaesthesia and new leg weakness. What is the priority after catheterisation?",
    options: ["Start tamsulosin", "Urgent MRI of the spine", "PSA test", "Trial without catheter tomorrow", "Prostate ultrasound"],
    answerIndex: 1,
    explanation: "Retention with saddle anaesthesia and leg weakness suggests cauda equina or spinal cord compression; arrange an urgent MRI.",
  },
];
