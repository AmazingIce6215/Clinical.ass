import fs from "fs";
import path from "path";
import { ARTICLES } from "@/lib/content";
import { DEEP_SECTIONS } from "@/lib/content/deep";
import figureManifest from "@/lib/content/deep/figures.json";

const FREE = /^(CC0|Public domain|PD|CC BY(-SA)? [0-9.]+|CC BY(-SA)?)/i;

describe("full-length articles", () => {
  const slugs = new Set(ARTICLES.map((a) => a.slug));

  it("only cover articles that exist", () => {
    for (const slug of Object.keys(DEEP_SECTIONS)) expect(slugs).toContain(slug);
  });

  it("have unique section ids and real content", () => {
    for (const [slug, sections] of Object.entries(DEEP_SECTIONS)) {
      const ids = sections.map((s) => s.id);
      expect({ slug, dupes: ids.length - new Set(ids).size }).toEqual({ slug, dupes: 0 });
      expect({ slug, enough: sections.length >= 5 }).toEqual({ slug, enough: true });
      for (const s of sections) expect(s.body.length).toBeGreaterThan(0);
    }
  });

  it("use only openly licensed, credited images that are in /public", () => {
    const manifest = figureManifest as Record<string, Record<string, Array<{ src: string; licence: string; credit: string; sourceUrl: string; alt: string }>>>;
    for (const [slug, bySection] of Object.entries(manifest)) {
      const sectionIds = new Set((DEEP_SECTIONS[slug] ?? []).map((s) => s.id));
      for (const [sec, figs] of Object.entries(bySection)) {
        expect({ slug, sec, known: sectionIds.has(sec) }).toEqual({ slug, sec, known: true });
        for (const f of figs) {
          expect(f.licence).toMatch(FREE);
          expect(f.licence).not.toMatch(/NC|ND/);
          expect(f.credit.length).toBeGreaterThan(0);
          expect(f.alt.length).toBeGreaterThan(0);
          expect(f.sourceUrl).toMatch(/^https:\/\//);
          expect(fs.existsSync(path.join(process.cwd(), "public", f.src))).toBe(true);
        }
      }
    }
  });
});
