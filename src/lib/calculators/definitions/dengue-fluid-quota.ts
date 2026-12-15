import type { CalculatorDefinition } from "../types";
import { asNumber, formulaResult, roundTo } from "../helpers";

/** Holliday–Segar daily maintenance (mL per 24 hours). */
function dailyMaintenance(kg: number) {
  if (kg <= 10) return 100 * kg;
  if (kg <= 20) return 1000 + 50 * (kg - 10);
  return 1500 + 20 * (kg - 20);
}

export const dengueFluidQuota: CalculatorDefinition = {
  slug: "dengue-fluid-quota",
  title: "Dengue critical phase fluid quota (M + 5%)",
  shortName: "Dengue M+5%",
  description:
    "Total fluid allowance for the 48-hour critical (leaking) phase of dengue haemorrhagic fever, as used in the Sri Lankan national guidelines.",
  category: "infectious-disease",
  icon: "droplets",
  clinicalApplication:
    "Plans the total oral plus IV fluid allowance for the whole critical phase. The rate is adjusted hour by hour to the haematocrit, pulse, blood pressure and urine output, not given as a fixed infusion.",
  evidence: {
    version: "M + 5% deficit for the 48-hour critical phase; weight capped at 50 kg",
    intendedPopulation: "Children and adults with dengue haemorrhagic fever entering the critical phase.",
    exclusions: [
      "Shock: resuscitate with fluid boluses first, following the shock algorithm",
      "Dengue fever without plasma leakage",
      "Heart failure, kidney failure or pregnancy without specialist input",
    ],
    references: [
      {
        title: "National guidelines: management of dengue fever and dengue haemorrhagic fever in adults",
        citation: "Ministry of Health, Sri Lanka (Epidemiology Unit).",
        url: "https://www.epid.gov.lk/",
      },
      {
        title: "Dengue: guidelines for diagnosis, treatment, prevention and control",
        citation: "World Health Organization, 2009.",
        url: "https://www.who.int/publications/i/item/9789241547871",
      },
    ],
    reviewedAt: "2026-12-16",
  },
  inputs: [
    {
      id: "weight",
      label: "Weight for calculation",
      type: "number",
      suffix: "kg",
      min: 1,
      max: 200,
      step: 0.1,
      helpText: "Use ideal body weight if the patient is overweight. Weights above 50 kg are capped at 50 kg.",
    },
  ],
  calculate: (values) => {
    const actual = asNumber(values.weight);
    const kg = Math.min(actual, 50);
    const m = dailyMaintenance(kg);
    const deficit = 50 * kg;
    const total = m + deficit;
    return formulaResult({
      value: total,
      unit: "mL over 48 h",
      digits: 0,
      label: "Total fluid quota for the critical phase",
      interpretation: `M + 5% ≈ ${roundTo(total, 0)} mL for the whole 48-hour critical phase (oral and IV together). Maintenance (M) is ${roundTo(m, 0)} mL and the 5% deficit is ${roundTo(deficit, 0)} mL.`,
      clinicalSignificance:
        "Giving more than the quota risks fluid overload when the leak stops; giving too little risks shock. Spread the fluid across the 48 hours according to frequent observations, giving more during the peak of leakage.",
      limitations:
        "Teaching estimate only. Follow the current national guideline and your unit's dengue chart. Does not apply in shock, which has its own bolus algorithm.",
      details: [
        { label: "Weight used", value: actual > 50 ? `50 kg (capped from ${actual} kg)` : `${actual} kg` },
        { label: "Maintenance (M), 24 h", value: `${roundTo(m, 0)} mL` },
        { label: "5% deficit", value: `${roundTo(deficit, 0)} mL` },
        { label: "Quota for 48 h", value: `${roundTo(total, 0)} mL` },
      ],
      recommendations: [
        "Record the start of the critical phase (the time leakage is detected) and keep a running fluid balance against the quota.",
        "Check haematocrit, pulse, blood pressure, pulse pressure and urine output frequently.",
        "Call a senior early for shock, bleeding, or a falling haematocrit with unstable vital signs.",
      ],
    });
  },
};
