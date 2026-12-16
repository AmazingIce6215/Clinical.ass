import { buildTopicGraph, neighbours } from "@/lib/content/topic-graph";
import { topicMapStats } from "@/lib/content/topic-map";

describe("topic graph", () => {
  const graph = buildTopicGraph();

  test("has one node per unique topic plus one per specialty", () => {
    const topics = graph.nodes.filter((n) => n.kind === "topic");
    expect(topics.length).toBe(topicMapStats().total);
    expect(new Set(topics.map((n) => n.id)).size).toBe(topics.length);
  });

  test("puts every node on the unit sphere", () => {
    for (const n of graph.nodes) expect(Math.hypot(n.x, n.y, n.z)).toBeCloseTo(1, 5);
  });

  test("links are unique, valid and include links drawn from article text", () => {
    const keys = new Set<string>();
    for (const [a, b] of graph.links) {
      expect(a).not.toBe(b);
      expect(graph.nodes[a]).toBeDefined();
      expect(graph.nodes[b]).toBeDefined();
      keys.add(a < b ? `${a}-${b}` : `${b}-${a}`);
    }
    expect(keys.size).toBe(graph.links.length);
    expect(graph.crossLinkCount).toBeGreaterThan(20);
  });

  test("dengue links to its specialty and to related topics", () => {
    const i = graph.nodes.findIndex((n) => n.id === "dengue");
    expect(i).toBeGreaterThanOrEqual(0);
    const near = neighbours(graph, i).map((j) => graph.nodes[j]);
    expect(near.some((n) => n.kind === "specialty")).toBe(true);
    expect(near.some((n) => n.kind === "topic")).toBe(true);
  });
});
