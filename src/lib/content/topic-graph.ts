/**
 * The topic graph: every mapped topic as a point on a sphere, grouped by
 * specialty, with lines to its specialty and to topics it mentions.
 *
 * Links between topics come from the written articles themselves: when an
 * article's text names another topic (by title or alias), the two are joined.
 * Nothing is invented; a link means "this article talks about that topic".
 */
import { ARTICLES } from "./index";
import { TOPIC_MAP } from "./topic-map";
import type { Article } from "./types";

export interface GraphNode {
  id: string;
  label: string;
  kind: "specialty" | "topic";
  specialtyId: string;
  specialtyIndex: number;
  written: boolean;
  core: boolean;
  /** Unit-sphere position. */
  x: number;
  y: number;
  z: number;
  degree: number;
}

export interface TopicGraph {
  nodes: GraphNode[];
  /** Pairs of node indices. */
  links: Array<[number, number]>;
  /** Specialty-to-topic links are drawn fainter. */
  crossLinkCount: number;
}

const GOLDEN = Math.PI * (3 - Math.sqrt(5));

function fibonacciSphere(n: number): Array<[number, number, number]> {
  const out: Array<[number, number, number]> = [];
  for (let i = 0; i < n; i++) {
    const y = 1 - (2 * (i + 0.5)) / n;
    const r = Math.sqrt(1 - y * y);
    const t = GOLDEN * i;
    out.push([Math.cos(t) * r, y, Math.sin(t) * r]);
  }
  return out;
}

function normalise([x, y, z]: [number, number, number]): [number, number, number] {
  const l = Math.hypot(x, y, z) || 1;
  return [x / l, y / l, z / l];
}

/** Two unit vectors at right angles to `c`, for placing points around it. */
function basis(c: [number, number, number]) {
  const helper: [number, number, number] = Math.abs(c[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
  const u = normalise([
    c[1] * helper[2] - c[2] * helper[1],
    c[2] * helper[0] - c[0] * helper[2],
    c[0] * helper[1] - c[1] * helper[0],
  ]);
  const v: [number, number, number] = [
    c[1] * u[2] - c[2] * u[1],
    c[2] * u[0] - c[0] * u[2],
    c[0] * u[1] - c[1] * u[0],
  ];
  return { u, v };
}

function escapeRe(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function articleText(a: Article) {
  return [a.summary, ...a.nutshell, ...a.redFlags, ...a.sections.flatMap((s) => s.body)].join(" ").toLowerCase();
}

/** Short names that would match everywhere are not used as link terms. */
const SKIP_TERMS = new Set([
  "shock", "headache", "anaemia", "fractures", "chest pain", "sepsis", "falls", "screening", "capacity", "consent",
  "sensitivity", "specificity", "confidentiality", "positive", "negative",
]);

export function buildTopicGraph(): TopicGraph {
  const centres = fibonacciSphere(TOPIC_MAP.length);
  const nodes: GraphNode[] = [];
  const indexBySlug = new Map<string, number>();
  const links: Array<[number, number]> = [];
  const seen = new Set<string>();
  const link = (a: number, b: number) => {
    if (a === b) return false;
    const key = a < b ? `${a}-${b}` : `${b}-${a}`;
    if (seen.has(key)) return false;
    seen.add(key);
    links.push([a, b]);
    nodes[a].degree++;
    nodes[b].degree++;
    return true;
  };

  TOPIC_MAP.forEach((spec, si) => {
    const c = centres[si];
    const hub = nodes.push({
      id: `specialty:${spec.id}`, label: spec.label, kind: "specialty", specialtyId: spec.id, specialtyIndex: si,
      written: true, core: false, x: c[0], y: c[1], z: c[2], degree: 0,
    }) - 1;
    const { u, v } = basis(c);
    // Each specialty owns a cap of the sphere; topics spiral out from its centre.
    const cap = 0.34;
    spec.topics.forEach((t, ti) => {
      const existing = indexBySlug.get(t.slug);
      if (existing !== undefined) {
        link(hub, existing);
        return;
      }
      const k = ti + 1;
      const rr = cap * Math.sqrt(k / (spec.topics.length + 1));
      const ang = k * GOLDEN;
      const p = normalise([
        c[0] + rr * (Math.cos(ang) * u[0] + Math.sin(ang) * v[0]),
        c[1] + rr * (Math.cos(ang) * u[1] + Math.sin(ang) * v[1]),
        c[2] + rr * (Math.cos(ang) * u[2] + Math.sin(ang) * v[2]),
      ]);
      const i = nodes.push({
        id: t.slug, label: t.title, kind: "topic", specialtyId: spec.id, specialtyIndex: si,
        written: t.written, core: t.core, x: p[0], y: p[1], z: p[2], degree: 0,
      }) - 1;
      indexBySlug.set(t.slug, i);
      link(hub, i);
    });
  });

  const hubLinks = links.length;

  // Terms that name each topic: its title and, for written topics, its aliases.
  const bySlug = new Map(ARTICLES.map((a) => [a.slug, a]));
  const terms: Array<{ re: RegExp; index: number }> = [];
  for (const [slug, index] of indexBySlug) {
    const node = nodes[index];
    const names = new Set<string>([node.label.toLowerCase()]);
    for (const alias of bySlug.get(slug)?.aliases ?? []) if (alias.length >= 6) names.add(alias.toLowerCase());
    for (const name of names) {
      if (name.length < 5 || SKIP_TERMS.has(name)) continue;
      terms.push({ re: new RegExp(`\\b${escapeRe(name)}\\b`), index });
    }
  }

  for (const a of ARTICLES) {
    const from = indexBySlug.get(a.slug);
    if (from === undefined) continue;
    const text = articleText(a);
    for (const { re, index } of terms) if (index !== from && re.test(text)) link(from, index);
  }

  return { nodes, links, crossLinkCount: links.length - hubLinks };
}

/** Neighbours of a node, topics first. */
export function neighbours(graph: TopicGraph, index: number) {
  const out: number[] = [];
  for (const [a, b] of graph.links) {
    if (a === index) out.push(b);
    else if (b === index) out.push(a);
  }
  return out.sort((x, y) => Number(graph.nodes[x].kind === "specialty") - Number(graph.nodes[y].kind === "specialty"));
}
