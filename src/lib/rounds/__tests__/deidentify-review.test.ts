import { findIdentifiers, scrubDeep } from "../deidentify";

const MISSED_IN_REVIEW = [
  "Kamala Perera 45F from Kandy with fever",
  "Pt Sunil from bed 12, ward 7",
  "Mrs. perera 54y",
  "son is a teacher at Royal College, wife Nimali",
  "Admitted on 3rd Dec",
  "Admitted Dec 3",
  "lives with daughter Kasuni",
  "patient Tharindu was reviewed",
];

const CLEAN_CLINICAL = [
  "45F with 3 days of fever, myalgia and retro-orbital pain. Day 4 of illness.",
  "Known type 2 diabetes mellitus and hypertension. On metformin 500 mg bd.",
  "BP 110/70, PR 96, GCS 15/15, CRT < 2 s.",
  "Plan: repeat FBC and PCV 6 hourly, strict input-output chart.",
  "Acute Kidney Injury secondary to sepsis.",
  "son has fever too; mother was well",
  "Dengue Fever, critical phase",
];

describe("rounds filter catches the cases from the review", () => {
  it.each(MISSED_IN_REVIEW)("flags %s", (text) => {
    expect(findIdentifiers(text).length).toBeGreaterThan(0);
  });

  it("names the type for the first example", () => {
    const types = findIdentifiers("Kamala Perera 45F from Kandy with fever").map((f) => f.type);
    expect(types).toContain("name");
  });

  it.each(CLEAN_CLINICAL)("does not flag clinical text: %s", (text) => {
    expect(findIdentifiers(text)).toEqual([]);
  });
});

describe("scrubDeep", () => {
  it("blanks identifier fields and redacts nested strings", () => {
    const out = scrubDeep({
      name: "Kamala Perera",
      age: 45,
      history: ["Lives with husband Sunil", "fever 3 days"],
      nested: { note: "NIC 851234567V" },
    });
    expect(out.name).toBe("");
    expect(out.age).toBe(45);
    expect(out.history[0]).not.toMatch(/Sunil/);
    expect(out.history[1]).toBe("fever 3 days");
    expect(out.nested.note).not.toMatch(/851234567V/);
  });
});
