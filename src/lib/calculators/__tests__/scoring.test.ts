import { getAllCalculators, getCalculator } from "@/lib/calculators/registry";
import type { CalculatorDefinition, CalculatorValues } from "@/lib/calculators/types";

function calc(slug: string): CalculatorDefinition {
  const c = getCalculator(slug);
  if (!c) throw new Error(`missing calculator ${slug}`);
  return c;
}

/** Fill every input with a plausible value: booleans off, selects first option, numbers mid-range. */
function defaults(c: CalculatorDefinition, pick: "first" | "last" = "first"): CalculatorValues {
  const values: CalculatorValues = {};
  for (const input of c.inputs) {
    if (input.type === "boolean") values[input.id] = pick === "last";
    else if (input.type === "select") {
      const opts = input.options ?? [];
      const opt = pick === "first" ? opts[0] : opts[opts.length - 1];
      values[input.id] = opt ? String(opt.value) : "";
    } else if (input.type === "multiselect") values[input.id] = [];
    else {
      const min = input.min ?? 1;
      const max = input.max ?? min + 100;
      values[input.id] = Math.round(((min + max) / 2) * 10) / 10;
    }
  }
  return values;
}

const SEVERITIES = new Set(["low", "moderate", "high", "severe", "critical"]);

describe("every calculator returns a sane result", () => {
  for (const c of getAllCalculators()) {
    test(`${c.slug} handles lowest and highest inputs`, () => {
      for (const pick of ["first", "last"] as const) {
        const result = c.calculate(defaults(c, pick));
        expect(Number.isFinite(result.score)).toBe(true);
        expect(SEVERITIES.has(result.severity)).toBe(true);
        expect(result.label.length).toBeGreaterThan(0);
        expect(result.interpretation.length).toBeGreaterThan(0);
        // PSI's 250 is a display ceiling for its risk classes, not a true maximum.
        if ((result.kind ?? "score") === "score" && result.maxScore > 0 && c.slug !== "psi-port") {
          expect(result.score).toBeLessThanOrEqual(result.maxScore);
        }
      }
    });
  }
});

describe("known values for core scores", () => {
  test("CURB-65 counts each criterion", () => {
    const c = calc("curb-65");
    expect(c.calculate({ confusion: false, urea: false, rr: false, bp: false, age: false }).score).toBe(0);
    const r = c.calculate({ confusion: true, urea: true, rr: true, bp: false, age: false });
    expect(r.score).toBe(3);
    expect(r.severity).toBe("severe");
  });

  test("CHA₂DS₂-VASc weights age ≥75 and stroke as 2", () => {
    const c = calc("cha2ds2-vasc");
    const all = { chf: true, htn: true, age_75: true, diabetes: true, stroke: true, vascular: true, age_65: false, female: true };
    expect(c.calculate(all).score).toBe(9);
    expect(c.calculate({ ...all, chf: false, htn: false, age_75: false, diabetes: false, stroke: false, vascular: false, female: false }).score).toBe(0);
  });

  test("CHA₂DS₂-VASc never double-counts age when both age boxes are ticked", () => {
    const c = calc("cha2ds2-vasc");
    const none = { chf: false, htn: false, diabetes: false, stroke: false, vascular: false, female: false };
    expect(c.calculate({ ...none, age_75: true, age_65: true }).score).toBe(2);
    expect(c.calculate({ ...none, age_75: false, age_65: true }).score).toBe(1);
  });

  test("CHA₂DS₂-VASc also reports CHA₂DS₂-VA, which drops the point for sex", () => {
    const c = calc("cha2ds2-vasc");
    const r = c.calculate({ chf: false, htn: true, age_75: false, diabetes: false, stroke: false, vascular: false, age_65: false, female: true });
    expect(r.score).toBe(2);
    expect(r.interpretation).toMatch(/CHA₂DS₂-VA \(ESC 2024, without sex\) 1\/8: oral anticoagulation should be considered/);
  });

  test("GCS sums eye, verbal and motor", () => {
    const c = calc("gcs");
    expect(c.calculate({ eye: "4", verbal: "5", motor: "6" }).score).toBe(15);
    expect(c.calculate({ eye: "1", verbal: "1", motor: "1" }).score).toBe(3);
    expect(c.calculate({ eye: "2", verbal: "2", motor: "4" }).score).toBe(8);
  });

  test("qSOFA counts three criteria", () => {
    const c = calc("qsofa");
    expect(c.calculate({ rr: true, sbp: true, ams: false }).score).toBe(2);
  });

  test("Alvarado gives 2 points for RLQ tenderness and leukocytosis", () => {
    const c = calc("alvarado");
    const r = c.calculate({ migration: true, anorexia: true, nausea: true, rlq: true, rebound: true, fever: true, leukocytosis: true, left_shift: true });
    expect(r.score).toBe(10);
    expect(c.calculate({ migration: false, anorexia: false, nausea: false, rlq: true, rebound: false, fever: false, leukocytosis: true, left_shift: false }).score).toBe(4);
  });

  test("Wells PE uses 1.5-point items", () => {
    const c = calc("wells-pe");
    const r = c.calculate({ dvt_sx: true, pe_likely: true, hr: true, immob: false, prior_vte: false, hemoptysis: false, malignancy: false });
    expect(r.score).toBe(7.5);
  });
});

describe("known values for formulas", () => {
  test("anion gap = Na − (Cl + HCO₃)", () => {
    expect(calc("anion-gap").calculate({ na: 140, cl: 104, hco3: 24 }).score).toBe(12);
  });

  test("mean arterial pressure = DBP + (SBP − DBP)/3", () => {
    expect(calc("mean-arterial-pressure").calculate({ sbp: 120, dbp: 60 }).score).toBe(80);
  });

  test("shock index = HR / SBP", () => {
    expect(calc("shock-index").calculate({ hr: 120, sbp: 100 }).score).toBeCloseTo(1.2, 1);
  });

  test("Parkland total = 4 × weight × TBSA", () => {
    const r = calc("parkland").calculate({ weight: 70, tbsa: 20, hours_since: 0 });
    expect(Number(r.primaryValue)).toBe(5600);
  });

  test("Cockcroft–Gault is lower for women (×0.85)", () => {
    const c = calc("cockcroft-gault");
    const male = Number(c.calculate({ age: 60, sex: "male", weight: 70, creatinine: 88.4 }).score);
    const female = Number(c.calculate({ age: 60, sex: "female", weight: 70, creatinine: 88.4 }).score);
    // (140−60)×70/(72×1.0) ≈ 77.8 mL/min
    expect(male).toBeCloseTo(77.8, 0);
    expect(female).toBeCloseTo(male * 0.85, 0);
  });

  test("BMI = kg / m²", () => {
    const r = calc("bmi-bsa-mosteller").calculate({ weight: 70, height: 175 });
    const text = JSON.stringify(r);
    expect(text).toMatch(/22\.9/);
  });
});

describe("dengue fluid quota", () => {
  const { getCalculator } = jest.requireActual("@/lib/calculators/registry");
  test("a 50 kg adult gets M + 5% = 4600 mL for the critical phase", () => {
    expect(getCalculator("dengue-fluid-quota").calculate({ weight: 50 }).score).toBe(4600);
  });
  test("weight above 50 kg is capped", () => {
    expect(getCalculator("dengue-fluid-quota").calculate({ weight: 72 }).score).toBe(4600);
  });
  test("a 15 kg child: M 1250 + deficit 750", () => {
    expect(getCalculator("dengue-fluid-quota").calculate({ weight: 15 }).score).toBe(2000);
  });
});
