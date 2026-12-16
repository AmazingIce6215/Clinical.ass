import type { Question } from "../types";

export const coreGQuestions: Question[] = [
  {
    id: "psych-bipolar-01", kind: "sba", subject: "psychiatry", topic: "Bipolar disorder", articleSlug: "bipolar-disorder", difficulty: 2, sourceIds: ["nice-cg185"],
    stem: "A man on lithium starts an NSAID for back pain and develops vomiting, coarse tremor and unsteadiness. What is the most likely cause?",
    options: ["Serotonin syndrome", "Lithium toxicity", "Neuroleptic malignant syndrome", "Hypoglycaemia", "Alcohol withdrawal"],
    answerIndex: 1,
    explanation: "NSAIDs reduce lithium excretion. Vomiting, coarse tremor and ataxia suggest toxicity: stop lithium, check the level, kidney function and hydration.",
  },
  {
    id: "psych-anxiety-01", kind: "sba", subject: "psychiatry", topic: "Anxiety disorders", articleSlug: "anxiety-disorders", difficulty: 1, sourceIds: ["nice-cg113"],
    stem: "A 30-year-old has generalised anxiety disorder that has not improved with self-help and psychological therapy. Which drug is usually first line?",
    options: ["Diazepam long-term", "Sertraline", "Propranolol alone", "Haloperidol", "Amitriptyline"],
    answerIndex: 1,
    explanation: "An SSRI, often sertraline, is first-line drug treatment. Benzodiazepines are avoided except short-term in a crisis.",
  },
  {
    id: "psych-mse-01", kind: "tf", subject: "psychiatry", topic: "Mental state examination", articleSlug: "mental-state-examination", difficulty: 1, sourceIds: ["who-mhgap-2016"],
    stem: "Regarding the mental state examination:",
    items: [
      { text: "Mood is recorded in the patient's own words.", answer: true, explanation: "Affect is what you observe." },
      { text: "Delusions are part of thought content.", answer: true, explanation: "Thought form describes flow." },
      { text: "Hallucinations are perceptions without an external stimulus.", answer: true, explanation: "Illusions misinterpret a real stimulus." },
      { text: "Insight is not relevant to management.", answer: false, explanation: "It affects adherence and risk." },
      { text: "Asking about suicide increases the risk of suicide.", answer: false, explanation: "Asking does not increase risk." },
    ],
  },
  {
    id: "comm-mch-01", kind: "sba", subject: "community-medicine", topic: "Maternal and child health services", articleSlug: "maternal-and-child-health-services", difficulty: 1, sourceIds: ["sl-fhb"],
    stem: "In Sri Lanka, who provides field-level maternal and child health care, including home visits, within an MOH area?",
    options: ["Public health inspector", "Public health midwife", "Regional epidemiologist", "Consultant obstetrician", "School medical officer"],
    answerIndex: 1,
    explanation: "Public health midwives care for families in their areas, including pregnant women, mothers and children, with home visits.",
  },
  {
    id: "comm-notif-01", kind: "sba", subject: "community-medicine", topic: "Disease notification", articleSlug: "communicable-disease-control-and-notification", difficulty: 1, sourceIds: ["sl-epid-surveillance"],
    stem: "A ward doctor suspects leptospirosis. When should the case be notified?",
    options: ["Only after laboratory confirmation", "On clinical suspicion, without waiting for confirmation", "Only if the patient dies", "At discharge", "Only if there is an outbreak"],
    answerIndex: 1,
    explanation: "Notify on suspicion to the MOH of the patient's area, so public health action is not delayed.",
  },
  {
    id: "comm-stats-01", kind: "sba", subject: "community-medicine", topic: "Biostatistics", articleSlug: "biostatistics-basics", difficulty: 2, sourceIds: ["who-basic-epi"],
    stem: "A trial reports a relative risk of 0.80 with a 95% confidence interval of 0.62 to 1.04. What is the best interpretation?",
    options: ["The treatment significantly reduces risk", "The result is not statistically significant at the 5% level", "The treatment increases risk", "The p value must be below 0.01", "The study was too large"],
    answerIndex: 1,
    explanation: "For a ratio the no-effect value is 1. The interval includes 1, so the result is not statistically significant at the 5% level.",
  },
  {
    id: "forensic-pm-01", kind: "tf", subject: "forensic-medicine", topic: "Postmortem changes", articleSlug: "postmortem-changes-and-time-since-death", difficulty: 2, sourceIds: ["who-medicolegal-sv-2003"],
    stem: "Regarding postmortem changes:",
    items: [
      { text: "Hypostasis develops in the dependent parts of the body.", answer: true, explanation: "Gravity." },
      { text: "Cherry-pink hypostasis suggests carbon monoxide poisoning.", answer: true, explanation: "Carboxyhaemoglobin." },
      { text: "Rigor mortis develops faster in hot conditions.", answer: true, explanation: "Faster onset and passing." },
      { text: "Time since death can be given precisely to the hour.", answer: false, explanation: "Always a range." },
      { text: "Decomposition is slower in hot humid climates.", answer: false, explanation: "It is faster." },
    ],
  },
  {
    id: "forensic-wound-01", kind: "sba", subject: "forensic-medicine", topic: "Mechanical injuries", articleSlug: "mechanical-injuries-wounds", difficulty: 1, sourceIds: ["sl-penal-code"],
    stem: "A scalp wound has irregular, bruised edges with tissue bridges in its depth. What type of wound is it?",
    options: ["Incised wound", "Stab wound", "Laceration", "Abrasion", "Chop wound"],
    answerIndex: 2,
    explanation: "Irregular bruised edges and tissue bridges show blunt force tearing: a laceration. Incised wounds have clean edges without bridges.",
  },
];
