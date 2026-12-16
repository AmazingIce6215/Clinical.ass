/**
 * On-device identifier filter for rounds content.
 *
 * Runs in the browser before a patient card is saved or synced, and again on
 * the server before anything reaches an AI provider. It is deliberately
 * cautious: a false alarm costs a student one edit, a miss leaks a patient.
 */

import { COMMON_CAPITALISED, SRI_LANKAN_GIVEN_NAMES, SRI_LANKAN_SURNAMES } from "./names";

export type IdentifierType =
  | "nic"
  | "phone"
  | "email"
  | "date"
  | "record-number"
  | "name"
  | "address"
  | "exact-age";

export interface IdentifierFinding {
  type: IdentifierType;
  match: string;
  index: number;
}

export const IDENTIFIER_LABEL: Record<IdentifierType, string> = {
  nic: "National identity card number",
  phone: "Phone number",
  email: "Email address",
  date: "Full date (could be a date of birth or admission)",
  "record-number": "Hospital, BHT or clinic number",
  name: "Personal name",
  address: "Street address",
  "exact-age": "Exact age over 89",
};

const MONTHS = "jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?";

const RELATIVE_WORDS = [
  "wife", "husband", "son", "daughter", "mother", "father", "brother", "sister", "grandmother",
  "grandfather", "guardian", "uncle", "aunt", "aunty", "nephew", "niece", "partner", "spouse",
  "mother-in-law", "father-in-law", "son-in-law", "daughter-in-law",
];
const RELATIVES_RE = new RegExp(
  `\\b(?:${RELATIVE_WORDS.map((w) => `[${w[0]}${w[0].toUpperCase()}]${w.slice(1)}`).join("|")})(?:'s name is|,| is called| named| called)?\\s+[A-Z][a-z'-]{2,}`,
  "g",
);

const PATTERNS: Array<{ type: IdentifierType; re: RegExp; group?: number }> = [
  { type: "email", re: /\b[\w.+-]+@[\w-]+\.[\w.-]+\b/g },
  // Sri Lankan NIC: old 9 digits + V/X, new 12 digits.
  { type: "nic", re: /\b\d{9}[vVxX]\b/g },
  { type: "nic", re: /\b(?:19|20)\d{10}\b/g },
  // Phones: +94 / 0 prefixed Sri Lankan numbers and generic long digit runs with separators.
  { type: "phone", re: /(?:\+94[\s-]?|\b0)7\d[\s-]?\d{3}[\s-]?\d{4}\b/g },
  { type: "phone", re: /(?:\+94[\s-]?|\b0)(?:11|[1-9]\d)[\s-]?\d{3}[\s-]?\d{4}\b/g },
  { type: "phone", re: /\+\d{1,3}[\s-]?\d{2,4}[\s-]?\d{3,4}[\s-]?\d{3,4}\b/g },
  // Dates: 12/03/1987, 12-3-87, 1987-03-12, 12 March 1987, March 12, 1987.
  { type: "date", re: /\b\d{1,2}[/.-]\d{1,2}[/.-](?:\d{4}|\d{2})\b/g },
  { type: "date", re: /\b\d{4}[/.-]\d{1,2}[/.-]\d{1,2}\b/g },
  { type: "date", re: new RegExp(`\\b\\d{1,2}(?:st|nd|rd|th)?\\s+(?:${MONTHS})\\.?,?\\s+\\d{2,4}\\b`, "gi") },
  { type: "date", re: new RegExp(`\\b(?:${MONTHS})\\.?\\s+\\d{1,2}(?:st|nd|rd|th)?,?\\s+\\d{4}\\b`, "gi") },
  { type: "date", re: /\b(?:dob|d\.o\.b\.?|date of birth|born on)\b[:\s]*\S+/gi },
  // Dates without a year still pin down an admission: "3rd Dec", "Dec 3".
  { type: "date", re: new RegExp(`\\b\\d{1,2}(?:st|nd|rd|th)?\\s+(?:of\\s+)?(?:${MONTHS})\\b\\.?`, "gi") },
  { type: "date", re: new RegExp(`\\b(?:${MONTHS})\\.?\\s+\\d{1,2}(?:st|nd|rd|th)?\\b`, "gi") },
  // Hospital numbers: BHT, MRN, NHS, clinic, registration, hospital, IP/OP numbers.
  { type: "record-number", re: /\b(?:bht|mrn|nhs|uhid|clinic|reg(?:istration)?|hospital|ip|op|ward|admission|case|file|record)\s*(?:no\.?|number|num|#)?\s*[:#-]?\s*[A-Z]{0,3}\d[\dA-Z/-]{3,}\b/gi },
  { type: "record-number", re: /\b\d{3}\s?\d{3}\s?\d{4}\b/g },
  // Names after titles (title may be capitalised; the name itself must be), "name:" fields and "named".
  { type: "name", re: /\b(?:[Mm]r|[Mm]rs|[Mm]s|[Mm]iss|[Mm]str|[Mm]aster|[Dd]r|[Pp]rof|[Rr]ev|[Hh]on|[Bb]aby of|[Bb]\/[Oo])\.?\s+[A-Z][a-zA-Z'-]+(?:\s+[A-Z][a-zA-Z'-]+)*/g },
  // A capitalised title is a strong signal on its own, so the name after it may be lower case ("Mrs. perera").
  { type: "name", re: /\b(?:Mr|Mrs|Ms|Miss|Mstr|Master|Dr|Prof|Rev)\.?\s+[a-z][a-z'-]{2,}\b/g },
  // "Pt Sunil", "patient Kamala".
  { type: "name", re: /\b(?:[Pp]t|[Pp]atient|[Pp]atient's)\.?\s+[A-Z][a-z'-]{2,}(?:\s+[A-Z][a-z'-]{2,})*/g },
  // Relatives named in a social history: "wife Nimali", "son Kasun", "mother, Kamala".
  { type: "name", re: RELATIVES_RE },
  { type: "name", re: /\b(?:[Nn]ame|[Pp]atient name|[Pp]t name|[Cc]alled|[Nn]amed)\s*[:=-]?\s*[A-Z][a-zA-Z'-]+(?:\s+[A-Z][a-zA-Z'-]+)*/g },
  // Addresses: "No. 12, Temple Road", "45/2 Galle Rd", "Flower Mawatha".
  { type: "address", re: /\b(?:no\.?\s*)?\d+[A-Za-z/\d]*,?\s+(?:[A-Z][a-z]+\s+){1,3}(?:road|rd|lane|ln|mawatha|mw|street|st|avenue|ave|place|pl|gardens|terrace)\b\.?/gi },
  // Exact ages over 89 are identifying in small populations.
  { type: "exact-age", re: /\b(?:9\d|1[0-1]\d)\s*(?:years?|yrs?|y\/o|yo|y)\b(?:\s*old)?/gi },
];

function escapeRe(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const KNOWN_NAMES_RE = new RegExp(
  `\\b(?:${[...SRI_LANKAN_SURNAMES, ...SRI_LANKAN_GIVEN_NAMES]
    .sort((a, b) => b.length - a.length)
    .map((n) => escapeRe(n).replace(/ /g, "\\s+"))
    .join("|")})\\b`,
  "gi",
);

// Two or more Capitalised words (not ALL CAPS abbreviations) in a row.
const CAPITALISED_PAIR_RE = /\b[A-Z][a-z][a-zA-Z'-]*(?:\s+[A-Z][a-z][a-zA-Z'-]*)+\b/g;

/** Clinical phrases that look like identifiers but are not. */
const SAFE = [
  /\bday\s+\d{1,2}\b/gi,
  /\bbp\s*\d{2,3}\/\d{2,3}\b/gi,
  /\b\d{2,3}\/\d{2,3}\s*mm\s*hg\b/gi,
  /\b\d{1,3}\/\d{1,3}\s*(?:mmhg|mm)\b/gi,
  /\bgcs\s*\d{1,2}\/15\b/gi,
  /\b\d{1,2}\/15\b/g,
  /\b[ivx]+\/[ivx]+\b/gi,
];

function maskSafe(text: string): string {
  let out = text;
  for (const re of SAFE) out = out.replace(re, (m) => " ".repeat(m.length));
  return out;
}

export interface FindOptions {
  /**
   * Also flag any two capitalised words in a row. Right for a warning under a
   * text box (a false alarm costs one edit), too blunt for silent server-side
   * redaction of a whole case.
   */
  capitalisedPairs?: boolean;
}

export function findIdentifiers(text: string, options: FindOptions = { capitalisedPairs: true }): IdentifierFinding[] {
  if (!text) return [];
  const scan = maskSafe(text);
  const findings: IdentifierFinding[] = [];
  for (const { type, re } of PATTERNS) {
    re.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = re.exec(scan))) {
      if (!m[0].trim()) continue;
      findings.push({ type, match: text.slice(m.index, m.index + m[0].length), index: m.index });
    }
  }
  // Known Sri Lankan names, in any case ("perera", "Kamala").
  KNOWN_NAMES_RE.lastIndex = 0;
  let k: RegExpExecArray | null;
  while ((k = KNOWN_NAMES_RE.exec(scan))) {
    findings.push({ type: "name", match: text.slice(k.index, k.index + k[0].length), index: k.index });
  }
  // Two capitalised words in a row that are not ordinary clinical words ("Kamala Perera", "Royal College").
  CAPITALISED_PAIR_RE.lastIndex = 0;
  let c: RegExpExecArray | null = null;
  while (options.capitalisedPairs && (c = CAPITALISED_PAIR_RE.exec(scan))) {
    const words = c[0].split(/\s+/);
    if (words.every((w) => !COMMON_CAPITALISED.has(w.toLowerCase()))) {
      findings.push({ type: "name", match: text.slice(c.index, c.index + c[0].length), index: c.index });
    } else {
      // Step forward one word so "The Kamala Perera" still finds "Kamala Perera".
      CAPITALISED_PAIR_RE.lastIndex = c.index + words[0]!.length;
    }
  }
  // Drop findings fully inside another finding.
  findings.sort((a, b) => a.index - b.index || b.match.length - a.match.length);
  const result: IdentifierFinding[] = [];
  let end = -1;
  for (const f of findings) {
    if (f.index + f.match.length <= end) continue;
    result.push(f);
    end = Math.max(end, f.index + f.match.length);
  }
  return result;
}

export function redact(text: string, options?: FindOptions): { text: string; findings: IdentifierFinding[] } {
  const findings = findIdentifiers(text, options);
  let out = text;
  for (const f of [...findings].sort((a, b) => b.index - a.index)) {
    out = out.slice(0, f.index) + `[${f.type} removed]` + out.slice(f.index + f.match.length);
  }
  return { text: out, findings };
}

export function containsIdentifiers(...texts: Array<string | undefined | null>): boolean {
  return texts.some((t) => (t ? findIdentifiers(t).length > 0 : false));
}

/** Field names that hold a direct identifier whatever their content. */
const IDENTIFIER_KEYS = /^(?:name|patientname|fullname|firstname|lastname|surname|nic|nicnumber|phone|mobile|telephone|email|address|bht|bhtnumber|mrn|dob|dateofbirth)$/i;

/**
 * Server-side scrub for any JSON body that may carry text a student typed
 * about a real patient. Strings are redacted, identifier fields are blanked.
 */
export function scrubDeep<T>(value: T, depth = 0): T {
  if (depth > 12 || value == null) return value;
  if (typeof value === "string") return redact(value, { capitalisedPairs: false }).text as unknown as T;
  if (Array.isArray(value)) return value.map((v) => scrubDeep(v, depth + 1)) as unknown as T;
  if (typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [key, v] of Object.entries(value as Record<string, unknown>)) {
      out[key] = IDENTIFIER_KEYS.test(key) && typeof v === "string" && v.trim() ? "" : scrubDeep(v, depth + 1);
    }
    return out as T;
  }
  return value;
}
