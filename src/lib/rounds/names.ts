/**
 * Common Sri Lankan given names and surnames (Sinhala, Tamil and Muslim), used by
 * the rounds identifier filter. Only names that are not also ordinary English or
 * clinical words are listed, so a match is a strong signal on its own.
 */
export const SRI_LANKAN_SURNAMES = [
  "perera", "fernando", "silva", "desilva", "de silva", "dias", "mendis", "jayasinghe", "jayawardena",
  "jayawardene", "jayasuriya", "wickramasinghe", "wickremesinghe", "wijesinghe", "wijeratne",
  "gunawardena", "gunawardene", "gunasekara", "gunasekera", "gunaratne", "rajapaksa", "rathnayake",
  "ratnayake", "senanayake", "dissanayake", "herath", "bandara", "kumara", "rajapakse", "pathirana",
  "karunaratne", "karunanayake", "abeysekera", "abeysinghe", "amarasinghe", "amarasekara", "ranasinghe",
  "samaraweera", "samarasinghe", "weerasinghe", "weerakoon", "ekanayake", "kulatunga", "liyanage",
  "hettiarachchi", "kodikara", "galappaththi", "wijetunga", "munasinghe", "siriwardena", "jayatilleke",
  "jayakody", "edirisinghe", "rodrigo", "peiris", "pieris", "cooray", "costa", "almeida", "fonseka",
  "seneviratne", "goonetilleke", "premadasa", "ratnayaka", "atapattu", "kumarasinghe", "madushanka",
  "sivakumar", "selvarajah", "thangarajah", "ganeshan", "rajaratnam", "sivanesan", "kanagaratnam",
  "nadarajah", "balasingham", "arumugam", "sinnathamby", "thambipillai", "ponnambalam", "vigneswaran",
  "mohamed", "mohammed", "muhammad", "cassim", "marikar", "lebbe", "hameed", "rahuman", "rahman",
  "ismail", "farook", "nizam", "rizvi", "jaleel", "haniffa", "sheriff",
];

export const SRI_LANKAN_GIVEN_NAMES = [
  // Sinhala
  "kamala", "kamal", "sunil", "nimal", "nimali", "sunitha", "kumari", "chamari", "chaminda", "chamara",
  "nuwan", "ruwan", "ruwani", "dilani", "dilini", "dilshan", "kasun", "kasuni", "lahiru", "sanath",
  "tharindu", "tharushi", "nadeesha", "nadeeka", "sachini", "sanduni", "hasini", "hashini", "ishara",
  "isuru", "janaka", "jagath", "lalith", "lalitha", "mahinda", "malini", "manel", "nalini", "nilmini",
  "piyal", "piyadasa", "pradeep", "prasanna", "priyanka", "priyantha", "rangana", "roshan", "sampath",
  "sandun", "sajith", "saman", "samanthi", "sanjeewa", "sudath", "sumudu", "thilini", "upul", "wasantha",
  "anura", "ananda", "asanka", "ajith", "amal", "amila", "anoma", "chathura", "chandima", "damith",
  "dinesh", "gayan", "gayani", "harsha", "indika", "iresha", "kanchana", "madhavi", "mangala",
  "nirmala", "nishantha", "pushpa", "rasika", "renuka", "shanika", "shehan", "sithara", "susantha",
  "thushara", "udaya", "chandrika", "gamini", "premawathi", "somawathi", "leelawathi", "seetha",
  "podi", "siripala", "gunapala", "karunawathi", "dayawathi", "sumanawathi", "heenmenika", "menike",
  "banda", "appuhamy",
  // Tamil
  "kumar", "selvam", "suresh", "ramesh", "ganesh", "murugan", "kandasamy", "lakshmi", "parvathy",
  "kalaivani", "tharshini", "thanuja", "nirosha", "vithya", "sivaraj", "thayalan", "kajan", "kajeepan",
  "mathavan", "sutharshan", "keerthana", "thivya", "pirashanth", "luxman", "yogaraja", "anandan",
  // Muslim
  "fathima", "fathimah", "aysha", "ayesha", "zainab", "rizwan", "rifkan", "riyaz", "imran", "nazeer",
  "shafraz", "fazil", "fawaz", "rishad", "nuha", "shifa", "rinoza", "sharmila", "hafsa",
];

/**
 * Capitalised words that are common at the start of a clinical phrase. Two
 * capitalised words in a row are only flagged when neither word is here.
 */
export const COMMON_CAPITALISED = new Set(
  `a an and are as at be but by can did do does for from had has have he her his how i if in is it its
  no not of on or our she so than that the their then there these they this to was we were what when
  where which who why will with would yes you your
  patient pt history presenting complaint complaints past medical surgical drug drugs family social
  examination exam investigations investigation plan impression diagnosis differential differentials
  management problem problems issues issue background allergies allergy known nkda nil none
  on admission day night morning evening today yesterday tomorrow ward round rounds bed review
  monday tuesday wednesday thursday friday saturday sunday
  january february march april may june july august september october november december
  general hospital teaching base district national clinic unit icu hdu etu opd er ed
  acute chronic severe mild moderate type left right bilateral upper lower anterior posterior
  heart cardiac renal kidney liver lung lungs chest abdomen abdominal pain fever cough vomiting
  diarrhoea headache shortness breath dengue leptospirosis malaria typhoid tuberculosis covid
  disease syndrome failure injury infection fracture cancer carcinoma diabetes mellitus hypertension
  asthma copd stroke sepsis shock anaemia pneumonia gastritis hepatitis nephritis meningitis
  blood pressure pulse rate respiratory saturation temperature glucose sugar urine output
  full count fbc crp esr ecg cxr ct mri usg uss lft lfts rft se na k hb wbc plt pcv
  dr doctor nurse consultant registrar sho intern house officer medical student students
  sri lanka lankan sinhala tamil english muslim buddhist hindu christian
  case cases note notes summary vitals findings signs symptoms treatment therapy started given
  iv im po prn stat bd tds qds od nocte mane gcs avpu bp hr rr spo2 temp
  normal abnormal positive negative stable unstable improving worsening better worse new old
  mr mrs ms miss mstr master prof rev hon baby
  continue stop start check repeat refer discuss follow up`
    .split(/\s+/)
    .filter(Boolean),
);
