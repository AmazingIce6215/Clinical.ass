import { getCalculator } from "@/lib/calculators/registry";
import type { Article } from "@/lib/content";
import { relevantArticles } from "@/lib/search";

export interface PrecheckInput {
  ageBand: string;
  sex: string;
  problem: string;
  history?: string;
  findings?: string;
  investigations?: string;
  impression?: string;
}

export interface PrecheckTopic {
  slug: string;
  title: string;
  redFlags: string[];
  consultantAsks: string[];
  calculators: Array<{ slug: string; name: string }>;
}

export interface Precheck {
  /** Set when the card text itself suggests an emergency. */
  escalate: string[];
  topics: PrecheckTopic[];
}

const EMERGENCY_PATTERNS: Array<{ re: RegExp; message: string }> = [
  { re: /\b(shock|hypotensi\w*|unrecordable bp|cold peripher\w*)\b/i, message: "Possible shock: escalate to the senior now and start the shock pathway." },
  { re: /\b(unresponsive|unconscious|gcs\s*(?:[3-8])\b|seiz\w*|fitting|convuls\w*)/i, message: "Reduced consciousness or seizures: call for senior help now." },
  { re: /\b(st elevation|stemi|crushing chest pain)\b/i, message: "Possible STEMI: get a 12-lead ECG reviewed and activate the reperfusion pathway." },
  { re: /\b(silent chest|cyanos\w*|stridor|can(?:no|')t complete sentences)\b/i, message: "Airway or breathing threat: escalate now." },
  { re: /\b(sats?|spo2|saturation)\s*(?:of|is|:)?\s*(?:[0-8]\d)\s*%/i, message: "Oxygen saturation below 90%: start oxygen and escalate." },
  { re: /\b(haematemesis|melaena|massive bleed\w*|pph|haemorrhag\w*)\b/i, message: "Active bleeding: escalate, secure IV access and send group and crossmatch." },
  { re: /\b(ptosis|ophthalmopleg\w*|neck flexion weakness)\b/i, message: "Neuromuscular weakness can progress to respiratory failure: monitor breathing closely and escalate." },
  { re: /\b(suicid\w*|self[- ]harm|overdose)\b/i, message: "Self-harm or suicide risk: keep the patient safe and arrange urgent psychiatric assessment." },
];

export function detectEmergencies(text: string): string[] {
  const out = EMERGENCY_PATTERNS.filter((p) => p.re.test(text)).map((p) => p.message);
  const bp = text.match(/\b(?:bp\s*)?(\d{2,3})\s*\/\s*(\d{2,3})\s*(?:mm\s*hg)?/i);
  if (bp && Number(bp[1]) < 90 && Number(bp[1]) > 30 && !out.some((m) => m.startsWith("Possible shock"))) {
    out.unshift("Systolic BP below 90 mmHg: possible shock. Escalate to the senior now.");
  }
  return out;
}

export function cardText(input: PrecheckInput): string {
  return [input.problem, input.history, input.findings, input.investigations, input.impression].filter(Boolean).join(". ");
}

function topicFromArticle(a: Article): PrecheckTopic {
  return {
    slug: a.slug,
    title: a.title,
    redFlags: a.redFlags,
    consultantAsks: a.consultantAsks,
    calculators: a.calculators
      .map((slug) => {
        const c = getCalculator(slug);
        return c ? { slug, name: c.shortName } : null;
      })
      .filter((c): c is { slug: string; name: string } => c !== null),
  };
}

/** Grounded pre-round check from Orizon's own library. Works offline and without AI. */
export function localPrecheck(input: PrecheckInput): Precheck {
  const text = cardText(input);
  return {
    escalate: detectEmergencies(text),
    topics: relevantArticles(text, 3).map(topicFromArticle),
  };
}
