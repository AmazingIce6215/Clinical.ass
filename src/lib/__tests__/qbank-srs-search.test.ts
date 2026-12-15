import { QUESTIONS, ARTICLES, getArticle, getSource } from "@/lib/content";
import { SUBJECT_PAPER } from "@/lib/content/types";
import {
  buildMockPaper, buildSession, ERPM_PASS_PERCENT, scoreQuestion, scoreSession, seededShuffle,
} from "@/lib/qbank/engine";
import { isDue, newSchedule, review, DAY_MS } from "@/lib/learner/srs";
import { expandQuery, relevantArticles, search } from "@/lib/search";
import { getCalculator } from "@/lib/calculators/registry";

const sba = QUESTIONS.find((q) => q.kind === "sba")!;
const tf = QUESTIONS.find((q) => q.kind === "tf")!;

describe("question bank engine", () => {
  test("SBA scores 1 for the keyed answer and 0 otherwise", () => {
    if (sba.kind !== "sba") throw new Error();
    expect(scoreQuestion(sba, { kind: "sba", choice: sba.answerIndex }).marks).toBe(1);
    expect(scoreQuestion(sba, { kind: "sba", choice: (sba.answerIndex + 1) % sba.options.length }).marks).toBe(0);
    expect(scoreQuestion(sba, undefined).marks).toBe(0);
  });

  test("T/F scores each statement, with optional negative marking", () => {
    if (tf.kind !== "tf") throw new Error();
    const right = tf.items.map((i) => i.answer);
    const allRight = scoreQuestion(tf, { kind: "tf", choices: right });
    expect(allRight.marks).toBe(tf.items.length);
    expect(allRight.fullyCorrect).toBe(true);
    const wrongFirst = [!right[0], ...right.slice(1)];
    expect(scoreQuestion(tf, { kind: "tf", choices: wrongFirst }).marks).toBe(tf.items.length - 1);
    expect(scoreQuestion(tf, { kind: "tf", choices: wrongFirst }, { negativeMarking: true }).marks).toBe(tf.items.length - 2);
  });

  test("session score uses the 50% pass mark", () => {
    expect(ERPM_PASS_PERCENT).toBe(50);
    const qs = [sba];
    if (sba.kind !== "sba") throw new Error();
    const result = scoreSession(qs, { [sba.id]: { kind: "sba", choice: sba.answerIndex } });
    expect(result.percent).toBe(100);
    expect(result.passed).toBe(true);
  });

  test("seeded shuffle is repeatable and keeps every item", () => {
    const items = Array.from({ length: 20 }, (_, i) => i);
    expect(seededShuffle(items, 42)).toEqual(seededShuffle(items, 42));
    expect([...seededShuffle(items, 7)].sort((a, b) => a - b)).toEqual(items);
  });

  test("buildSession filters by subject and puts priority ids first", () => {
    const target = QUESTIONS.find((q) => q.subject === "medicine")!;
    const session = buildSession(QUESTIONS, { subjects: ["medicine"], prioritise: [target.id], seed: 1, count: 5 });
    expect(session[0].id).toBe(target.id);
    expect(session.every((q) => q.subject === "medicine")).toBe(true);
    expect(session).toHaveLength(5);
  });

  test("mock papers only use that paper's subjects", () => {
    for (const paper of [1, 2, 3] as const) {
      const mock = buildMockPaper(QUESTIONS, paper, 3);
      expect(mock.questions.length).toBeGreaterThan(0);
      expect(mock.questions.every((q) => SUBJECT_PAPER[q.subject] === paper)).toBe(true);
      expect(mock.minutes).toBe(mock.questions.length * 2);
    }
  });
});

describe("spaced repetition", () => {
  const now = new Date("2026-12-15T08:00:00").getTime();

  test("new cards are due today", () => {
    expect(isDue(newSchedule(now), now)).toBe(true);
  });

  test("good answers push the card further out each time", () => {
    let card = newSchedule(now);
    card = review(card, 2, now);
    const first = card.interval;
    card = review(card, 2, now + first * DAY_MS);
    expect(card.interval).toBeGreaterThan(first);
    expect(isDue(card, now)).toBe(false);
  });

  test("'again' resets the card and lowers ease, never below 1.3", () => {
    let card = newSchedule(now);
    for (let i = 0; i < 10; i++) card = review(card, 0, now);
    expect(card.interval).toBe(1);
    expect(card.ease).toBeGreaterThanOrEqual(1.3);
    expect(card.lapses).toBe(10);
  });
});

describe("search", () => {
  test("expands ward abbreviations", () => {
    expect(expandQuery("dka").expansions.join(" ")).toMatch(/ketoacidosis/i);
  });

  test("finds articles, calculators and abbreviations", () => {
    expect(search("dengue")[0].title).toMatch(/dengue/i);
    expect(search("pph").some((h) => /haemorrhage/i.test(h.title))).toBe(true);
    expect(search("curb").some((h) => h.kind === "calculator")).toBe(true);
  });

  test("relevantArticles picks the right topic from free text", () => {
    const hits = relevantArticles("snake bite with ptosis and 20 minute whole blood clotting test");
    expect(hits[0].slug).toBe("snakebite");
  });
});

describe("content integrity", () => {
  test("every question points at a real article and real sources", () => {
    for (const q of QUESTIONS) {
      expect(q.articleSlug && getArticle(q.articleSlug)).toBeTruthy();
      expect(q.sourceIds.length).toBeGreaterThan(0);
      for (const id of q.sourceIds) expect(getSource(id)).toBeDefined();
    }
  });

  test("SBA keys are in range and T/F questions have statements", () => {
    for (const q of QUESTIONS) {
      if (q.kind === "sba") {
        expect(q.answerIndex).toBeGreaterThanOrEqual(0);
        expect(q.answerIndex).toBeLessThan(q.options.length);
      } else {
        expect(q.items.length).toBeGreaterThanOrEqual(3);
      }
      if (q.kind === "sba") expect(q.explanation.length).toBeGreaterThan(0);
      else for (const item of q.items) expect(item.explanation.length).toBeGreaterThan(0);
    }
  });

  test("question and article ids are unique", () => {
    const qids = QUESTIONS.map((q) => q.id);
    expect(new Set(qids).size).toBe(qids.length);
    const slugs = ARTICLES.map((a) => a.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  test("every article cites sources and links only real calculators", () => {
    for (const a of ARTICLES) {
      expect(a.sourceIds.length).toBeGreaterThan(0);
      for (const id of a.sourceIds) expect(getSource(id)).toBeDefined();
      for (const slug of a.calculators ?? []) expect(getCalculator(slug)).toBeDefined();
      // Clinical topics must list red flags; pure methods topics (epidemiology) may not.
      if (a.subject !== "community-medicine") expect(a.redFlags.length).toBeGreaterThan(0);
    }
  });
});

describe("topic map", () => {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { TOPIC_MAP, topicMapStats } = require("@/lib/content/topic-map") as typeof import("@/lib/content/topic-map");
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { ARTICLES: ALL } = require("@/lib/content") as typeof import("@/lib/content");

  test("every written article sits somewhere on the map", () => {
    const slugs = new Set(TOPIC_MAP.flatMap((s) => s.topics.map((t) => t.slug)));
    expect(ALL.filter((a) => !slugs.has(a.slug)).map((a) => a.slug)).toEqual([]);
  });

  test("counts written topics once", () => {
    const stats = topicMapStats();
    expect(stats.written).toBe(ALL.length);
    expect(stats.total).toBeGreaterThan(350);
  });
});
