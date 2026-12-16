import { mergeLearner } from "../sync";
import type { Flashcard, LearnerState } from "../store";

const DAY = 86_400_000;
const NOW = 1_800_000_000_000;

function card(id: string, createdAt: number, reps = 0): Flashcard {
  return {
    id,
    front: id,
    back: id,
    createdAt,
    schedule: { due: createdAt, interval: 0, ease: 2.5, reps, lapses: 0 },
  } as unknown as Flashcard;
}

function state(partial: Partial<LearnerState>): LearnerState {
  return { version: 1, answers: [], flashcards: [], readArticles: {}, bookmarks: [], activeDays: [], ...partial };
}

describe("mergeLearner", () => {
  it("keeps the newer note for each article from either device", () => {
    const local = state({ notes: { a: { text: "local newer", at: NOW }, b: { text: "local older", at: NOW - DAY } } });
    const remote = state({ notes: { a: { text: "remote older", at: NOW - DAY }, b: { text: "", at: NOW }, c: { text: "remote only", at: NOW } } });
    const merged = mergeLearner(local, remote, NOW);
    expect(merged.notes?.a.text).toBe("local newer");
    expect(merged.notes?.b.text).toBe("");
    expect(merged.notes?.c.text).toBe("remote only");
  });

  it("keeps answers from both devices without duplicates", () => {
    const a = { questionId: "q1", at: 1, marks: 1, maxMarks: 1 } as unknown as LearnerState["answers"][number];
    const b = { questionId: "q2", at: 2, marks: 0, maxMarks: 1 } as unknown as LearnerState["answers"][number];
    const merged = mergeLearner(state({ answers: [a, b] }), state({ answers: [a] }), NOW);
    expect(merged.answers).toHaveLength(2);
  });

  it("keeps a card deleted on this device deleted after merging an older cloud copy", () => {
    const local = state({ deleted: { "card:c1": NOW - DAY } });
    const remote = state({ flashcards: [card("c1", NOW - 5 * DAY)] });
    expect(mergeLearner(local, remote, NOW).flashcards).toEqual([]);
  });

  it("keeps a card deleted on another device deleted", () => {
    const local = state({ flashcards: [card("c1", NOW - 5 * DAY)] });
    const remote = state({ deleted: { "card:c1": NOW - DAY } });
    const merged = mergeLearner(local, remote, NOW);
    expect(merged.flashcards).toEqual([]);
    expect(merged.deleted?.["card:c1"]).toBe(NOW - DAY);
  });

  it("lets a card made again after the delete come back", () => {
    const local = state({ flashcards: [card("c1", NOW)] });
    const remote = state({ deleted: { "card:c1": NOW - DAY } });
    expect(mergeLearner(local, remote, NOW).flashcards).toHaveLength(1);
  });

  it("keeps the more reviewed copy of a card", () => {
    const local = state({ flashcards: [card("c1", NOW - DAY, 1)] });
    const remote = state({ flashcards: [card("c1", NOW - DAY, 4)] });
    expect(mergeLearner(local, remote, NOW).flashcards[0]!.schedule.reps).toBe(4);
  });

  it("drops a bookmark removed after it was added, keeps one added after removal", () => {
    const local = state({ bookmarks: ["dengue"], bookmarkedAt: { dengue: NOW - 3 * DAY }, deleted: { "bookmark:snakebite": NOW - DAY } });
    const remote = state({ bookmarks: ["snakebite"], bookmarkedAt: { snakebite: NOW - 2 * DAY }, deleted: { "bookmark:dengue": NOW - 4 * DAY } });
    expect(mergeLearner(local, remote, NOW).bookmarks).toEqual(["dengue"]);
  });

  it("forgets tombstones older than 120 days", () => {
    const local = state({ deleted: { "card:old": NOW - 200 * DAY, "card:new": NOW - DAY } });
    expect(Object.keys(mergeLearner(local, state({}), NOW).deleted ?? {})).toEqual(["card:new"]);
  });

  it("returns local state untouched when the cloud has nothing", () => {
    const local = state({ bookmarks: ["x"] });
    expect(mergeLearner(local, null, NOW)).toBe(local);
  });
});
