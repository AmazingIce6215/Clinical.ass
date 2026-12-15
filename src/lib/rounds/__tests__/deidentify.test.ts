import { containsIdentifiers, findIdentifiers, redact } from "@/lib/rounds/deidentify";

const types = (text: string) => findIdentifiers(text).map((f) => f.type);

describe("on-device de-identification", () => {
  test.each([
    ["NIC old format", "NIC 912345678V on file", "nic"],
    ["NIC new format", "ID 199112345678", "nic"],
    ["mobile number", "call 0771234567 if worse", "phone"],
    ["international number", "son +94 77 123 4567", "phone"],
    ["email", "mail kamal@example.com", "email"],
    ["date of birth", "DOB 12/03/1961", "date"],
    ["BHT number", "BHT 23/4567", "record-number"],
    ["titled name", "Mr. Perera complains of chest pain", "name"],
    ["exact old age", "a 93 year old man", "exact-age"],
  ])("finds %s", (_label, text, type) => {
    expect(types(text)).toContain(type);
  });

  test.each([
    "BP 90/60, HR 120",
    "GCS 14/15, day 3 of fever",
    "platelets 45 x10^9/L, Hct 48%",
    "45 year old woman with dengue",
    "Na 128 K 6.2 creatinine 210",
  ])("leaves clinical text alone: %s", (text) => {
    expect(findIdentifiers(text)).toEqual([]);
    expect(containsIdentifiers(text)).toBe(false);
  });

  test("redact masks every identifier and keeps the clinical content", () => {
    const { text, findings } = redact("Mr. Silva, 0771234567, BP 80/50, cold peripheries");
    expect(findings.length).toBeGreaterThanOrEqual(2);
    expect(text).not.toContain("Silva");
    expect(text).not.toContain("0771234567");
    expect(text).toContain("BP 80/50");
    expect(containsIdentifiers(text)).toBe(false);
  });

  test("containsIdentifiers checks every field and ignores empty ones", () => {
    expect(containsIdentifiers("fever", undefined, null, "kamal@example.com")).toBe(true);
    expect(containsIdentifiers("", undefined, null)).toBe(false);
  });
});
