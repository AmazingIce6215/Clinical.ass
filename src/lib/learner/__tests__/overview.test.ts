import { articleMastery, bandFor, dailyTallies, overallAccuracy } from "@/lib/learner/overview";
import { DAY_MS } from "@/lib/learner/srs";

const now = new Date("2026-12-15T12:00:00").getTime();

describe("Today overview data", () => {
  test("tallies answers into the last 14 days, oldest first", () => {
    const t = dailyTallies(
      [
        { questionId: "med-dengue-01", at: now, marks: 1, maxMarks: 1 },
        { questionId: "med-dengue-03", at: now - DAY_MS, marks: 0, maxMarks: 1 },
        { questionId: "med-dengue-03", at: now - 30 * DAY_MS, marks: 0, maxMarks: 1 },
      ],
      now,
    );
    expect(t).toHaveLength(14);
    expect(t[13].answered).toBe(1);
    expect(t[12].answered).toBe(1);
    expect(t.reduce((n, d) => n + d.answered, 0)).toBe(2);
  });

  test("mastery uses the latest attempt per question", () => {
    const m = articleMastery([
      { questionId: "med-dengue-01", at: 1, marks: 0, maxMarks: 1 },
      { questionId: "med-dengue-01", at: 2, marks: 1, maxMarks: 1 },
      { questionId: "med-dengue-03", at: 3, marks: 1, maxMarks: 1 },
    ]);
    expect(m.get("dengue")).toEqual({ percent: 100, answered: 2, band: "high" });
  });

  test("bands and accuracy", () => {
    expect(bandFor(null)).toBe("unseen");
    expect(bandFor(40)).toBe("low");
    expect(bandFor(65)).toBe("mid");
    expect(bandFor(80)).toBe("high");
    expect(overallAccuracy([])).toBeNull();
    expect(overallAccuracy([{ questionId: "x", at: 1, marks: 3, maxMarks: 4 }])).toBe(75);
  });
});
