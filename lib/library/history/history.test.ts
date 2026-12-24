import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { volumes, sectionsFor, findPage, searchLibrary } from "../catalogue";
import {
  chapters,
  bibliography,
  timeline,
  closingQuestions,
  maps,
} from "./index";
import { historyTerms } from "./terms";

describe("History and Civilizations", () => {
  const topics = volumes[2].topics;
  const ids = topics.map((t) => t.id);
  it("keeps each opening example and connects the new sections, comparisons and questions", () => {
    expect(chapters.map((c) => c.id)).toEqual(ids);
    for (const { id, heading } of topics) {
      const order = Array.from({ length: 8 }, (_, i) => id + "." + (i + 1));
      expect(sectionsFor(id).map((s) => s.id)).toEqual(order);
      expect(findPage(order[0])?.title).toEqual(heading);
      expect(searchLibrary(id).map((s) => s.id)).toEqual([id, ...order]);
      const q = closingQuestions.get(order[7])!;
      expect(q.answer).not.toEqual(q.other);
      expect(q.reason.length).toBeGreaterThan(40);
    }
    for (const { comparison, parts } of chapters) {
      for (const entry of Object.values(comparison))
        expect(entry.length).toBeGreaterThan(25);
      expect(ids).toContain(parts[5].related);
    }
  });
  it("links each milestone to an illustrated map with four distinct, reachable points", () => {
    expect(new Set(timeline.map((item) => item.id))).toEqual(new Set(ids));
    expect(timeline).toHaveLength(14);
    for (const { section, year, kind } of timeline) {
      expect(findPage(section)).toBeDefined();
      const map = maps.get(section)!;
      expect(existsSync("public" + map.image)).toBe(true);
      expect(map.events).toHaveLength(4);
      expect(map.events[0]).toMatchObject({ date: year, place: kind });
      expect(new Set(map.events.map((e) => e.place)).size).toBe(4);
      map.events.forEach(({ pin: [x, y], detail }, i) => {
        expect(x).toBeGreaterThanOrEqual(44);
        expect(x).toBeLessThanOrEqual(556);
        expect(y).toBeGreaterThanOrEqual(44);
        expect(y).toBeLessThanOrEqual(286);
        expect(detail.length).toBeGreaterThan(25);
        for (const {
          pin: [u, v],
        } of map.events.slice(i + 1)) {
          expect(
            Math.max(Math.abs(x - u), Math.abs(y - v)),
          ).toBeGreaterThanOrEqual(96);
        }
      });
    }
  });
  it("connects the glossary and chapter bibliographies", () => {
    expect([...bibliography.keys()]).toEqual(ids);
    for (const sources of bibliography.values()) {
      expect(sources.length).toBeGreaterThanOrEqual(3);
      expect(new Set(sources.map((s) => s.url)).size).toBe(sources.length);
      for (const { url } of sources)
        expect(new URL(url).protocol).toBe("https:");
    }
    for (const { id, term } of historyTerms)
      expect(searchLibrary(term).map((r) => r.id)).toContain(id);
    expect(searchLibrary("Kozhikode")[0].id).toBe("3.14.5");
    expect(searchLibrary("Shahbandar")[0].id).toBe("3.14.3");
  });
});
