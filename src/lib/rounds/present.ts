import type { AgeBand, PatientCard } from "./cards";

export type PresentationFormat = "one-liner" | "soap" | "isbar";

const CHILD_BANDS: Record<string, string> = {
  neonate: "neonate",
  infant: "infant",
  child: "child",
  adolescent: "adolescent",
};

/** "a woman aged 60 to 74", "a male infant", "a person aged over 90". */
export function subject(card: Pick<PatientCard, "ageBand" | "sex">): string {
  const band: AgeBand = card.ageBand;
  if (band in CHILD_BANDS) {
    const sex = card.sex === "female" ? "female " : card.sex === "male" ? "male " : "";
    const phrase = `${sex}${CHILD_BANDS[band]}`;
    return `${/^[aeiou]/.test(phrase) ? "an" : "a"} ${phrase}`;
  }
  const who = card.sex === "female" ? "woman" : card.sex === "male" ? "man" : "person";
  return band === "90+" ? `a ${who} aged over 90` : `a ${who} aged ${band.replace("-", " to ")}`;
}

function clean(text: string): string {
  return text.trim().replace(/\s+/g, " ").replace(/[.\s]+$/, "");
}

export function oneLiner(card: PatientCard): string {
  const parts = [`${capitalise(subject(card))} presenting with ${clean(card.problem) || "an undifferentiated problem"}`];
  if (card.findings.trim()) parts.push(`with ${clean(card.findings)}`);
  let s = parts.join(", ");
  if (card.impression.trim()) s += `, most likely ${clean(card.impression)}`;
  return `${s}.`;
}

function capitalise(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function lines(label: string, text: string): string {
  return `${label}: ${clean(text) || "—"}`;
}

export function present(card: PatientCard, format: PresentationFormat): string {
  if (format === "one-liner") return oneLiner(card);
  const openTasks = card.tasks.filter((t) => !t.done).map((t) => t.text);
  if (format === "soap") {
    return [
      lines("S", [card.problem, card.history].filter(Boolean).join(". ")),
      lines("O", [card.findings, card.investigations].filter(Boolean).join(". ")),
      lines("A", card.impression),
      lines("P", [card.plan, ...openTasks].filter(Boolean).join("; ")),
    ].join("\n");
  }
  return [
    lines("Identify", `${card.label}, ${subject(card)}`),
    lines("Situation", card.problem),
    lines("Background", card.history),
    lines("Assessment", [card.findings, card.investigations, card.impression].filter(Boolean).join(". ")),
    lines("Recommendation", [card.plan, ...openTasks].filter(Boolean).join("; ")),
  ].join("\n");
}
