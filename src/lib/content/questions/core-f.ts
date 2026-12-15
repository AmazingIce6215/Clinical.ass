import type { Question } from "../types";

export const coreFQuestions: Question[] = [
  {
    id: "og-anc-01", kind: "tf", subject: "obstetrics-gynaecology", topic: "Antenatal care", articleSlug: "antenatal-care", difficulty: 1, sourceIds: ["who-anc-2016"],
    stem: "Regarding routine antenatal care:",
    items: [
      { text: "WHO recommends at least eight antenatal contacts.", answer: true, explanation: "The 2016 model." },
      { text: "Syphilis screening is part of booking tests.", answer: true, explanation: "Treatable and prevents congenital syphilis." },
      { text: "Daily iron and folic acid supplementation is recommended.", answer: true, explanation: "To prevent anaemia and neural tube defects." },
      { text: "The first contact should ideally be in the third trimester.", answer: false, explanation: "Ideally in the first trimester." },
      { text: "Blood pressure should be measured at every visit.", answer: true, explanation: "Screening for pre-eclampsia." },
    ],
  },
  {
    id: "og-ptl-01", kind: "sba", subject: "obstetrics-gynaecology", topic: "Preterm labour", articleSlug: "preterm-labour", difficulty: 2, sourceIds: ["nice-ng25"],
    stem: "A woman at 30 weeks is in established preterm labour. Besides antenatal corticosteroids, which drug reduces the baby's risk of cerebral palsy?",
    options: ["Magnesium sulfate", "Nifedipine", "Progesterone", "Oxytocin", "Erythromycin"],
    answerIndex: 0,
    explanation: "Magnesium sulfate given when birth is expected before 32 weeks provides fetal neuroprotection.",
  },
  {
    id: "og-pprom-01", kind: "sba", subject: "obstetrics-gynaecology", topic: "PPROM", articleSlug: "prelabour-rupture-of-membranes", difficulty: 2, sourceIds: ["nice-ng25", "rcog-gtg73"],
    stem: "A woman at 29 weeks has confirmed preterm prelabour rupture of membranes, no contractions and no signs of infection. Which antibiotic is recommended?",
    options: ["Co-amoxiclav", "Erythromycin", "Ceftriaxone", "Metronidazole only", "No antibiotic"],
    answerIndex: 1,
    explanation: "Oral erythromycin for up to 10 days (or until labour) is recommended. Co-amoxiclav is avoided because of a link with necrotising enterocolitis.",
  },
  {
    id: "og-ctg-01", kind: "sba", subject: "obstetrics-gynaecology", topic: "Abnormal CTG", articleSlug: "abnormal-ctg", difficulty: 2, sourceIds: ["nice-ng229"],
    stem: "During labour on oxytocin, the fetal heart drops to 80 bpm and stays there for 4 minutes. What should be done first?",
    options: ["Increase the oxytocin", "Stop oxytocin, turn the mother to her left side, and call for urgent obstetric review", "Ignore it, it will recover", "Give the mother an antibiotic", "Start pushing"],
    answerIndex: 1,
    explanation: "A prolonged deceleration needs urgent review and conservative measures: stop oxytocin, change position, correct hypotension. If it has not recovered by 9 minutes, expedite birth.",
  },
  {
    id: "og-misc-01", kind: "sba", subject: "obstetrics-gynaecology", topic: "Miscarriage", articleSlug: "miscarriage", difficulty: 1, sourceIds: ["nice-ng126"],
    stem: "At 9 weeks a woman has vaginal bleeding. The cervical os is closed and ultrasound shows a live intrauterine pregnancy. What is the diagnosis?",
    options: ["Inevitable miscarriage", "Incomplete miscarriage", "Threatened miscarriage", "Missed miscarriage", "Complete miscarriage"],
    answerIndex: 2,
    explanation: "Bleeding with a closed os and a viable pregnancy is a threatened miscarriage; most continue normally.",
  },
  {
    id: "og-aub-01", kind: "sba", subject: "obstetrics-gynaecology", topic: "Abnormal uterine bleeding", articleSlug: "abnormal-uterine-bleeding", difficulty: 1, sourceIds: ["nice-ng88"],
    stem: "A 38-year-old has heavy menstrual bleeding with a normal pelvic examination and no wish to conceive now. What is first-line treatment?",
    options: ["Hysterectomy", "Levonorgestrel intrauterine system", "Endometrial ablation", "Danazol", "Iron only"],
    answerIndex: 1,
    explanation: "The levonorgestrel-releasing intrauterine system is the first-line treatment for heavy menstrual bleeding when there is no significant structural cause.",
  },
  {
    id: "og-torsion-01", kind: "sba", subject: "obstetrics-gynaecology", topic: "Ovarian torsion", articleSlug: "ovarian-cysts-and-torsion", difficulty: 2, sourceIds: ["rcog-gtg62"],
    stem: "A 22-year-old with a known 7 cm dermoid cyst has sudden severe right iliac fossa pain and vomiting. Pregnancy test is negative. Doppler shows some ovarian blood flow. What is next?",
    options: ["Reassure, flow excludes torsion", "Urgent laparoscopy", "CA-125", "Repeat scan in 6 weeks", "Oral contraceptive pill"],
    answerIndex: 1,
    explanation: "Torsion is a clinical diagnosis; preserved Doppler flow does not exclude it. Urgent laparoscopy and detorsion can save the ovary.",
  },
];
