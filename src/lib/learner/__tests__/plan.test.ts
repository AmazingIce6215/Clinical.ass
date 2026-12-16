import { studyPlan } from "../plan";
import type { LearnerState } from "../store";

const NOW = new Date("2027-01-01T10:00:00").getTime();
const DAY = 86_400_000;
const base: LearnerState = { version: 1, answers: [], flashcards: [], readArticles: {}, bookmarks: [], activeDays: [] };
const core = Array.from({ length: 100 }, (_, i) => `core-${i}`);
const ids = Array.from({ length: 500 }, (_, i) => `q${i}`);

describe("studyPlan", () => {
  it("spreads unread core topics over the days before the revision week", () => {
    const plan = studyPlan({ learner: { ...base, examDate: "2027-02-27" }, now: NOW, coreSlugs: core, otherSlugs: [], questionIds: ids });
    expect(plan.phase).toBe("learn");
    expect(plan.daysLeft).toBe(57);
    expect(plan.studyDays).toBe(50);
    expect(plan.readTarget).toBe(2);
    expect(plan.readToday).toEqual(["core-0", "core-1"]);
    expect(plan.questionTarget).toBe(10); // 500 unseen over 50 days
  });

  it("puts weak topics first and skips ones already read", () => {
    const learner = { ...base, examDate: "2027-02-27", readArticles: { "core-0": NOW - 3 * DAY } };
    const plan = studyPlan({ learner, now: NOW, coreSlugs: core, otherSlugs: [], questionIds: ids, weakSlugs: ["core-50"] });
    expect(plan.readToday).toEqual(["core-50", "core-1"]);
  });

  it("counts today's reading and questions as done, not as left", () => {
    const learner = {
      ...base,
      examDate: "2027-02-27",
      readArticles: { "core-0": NOW - 1000 },
      answers: [{ questionId: "q1", at: NOW - 1000, marks: 1, maxMarks: 1 }],
    };
    const plan = studyPlan({ learner, now: NOW, coreSlugs: core, otherSlugs: [], questionIds: ids });
    expect(plan.readDoneToday).toBe(1);
    expect(plan.readToday[0]).toBe("core-0");
    expect(plan.questionsDoneToday).toBe(1);
    expect(plan.questionsLeft).toBe(499);
  });

  it("switches to revision in the final week and works without a date", () => {
    expect(studyPlan({ learner: { ...base, examDate: "2027-01-05" }, now: NOW, coreSlugs: core, otherSlugs: [], questionIds: ids }).phase).toBe("revise");
    const noDate = studyPlan({ learner: base, now: NOW, coreSlugs: core, otherSlugs: [], questionIds: ids });
    expect(noDate.phase).toBe("no-date");
    expect(noDate.readTarget).toBeGreaterThan(0);
  });
});
