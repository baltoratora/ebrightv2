import { describe, expect, it } from "vitest";
import {
  trails,
  volumes,
  sectionsFor,
  searchLibrary,
  findPage,
} from "../catalogue";
import {
  chapters,
  cases,
  bibliography,
  scenarios,
  geographyTerms,
  closingQuestions,
  charts,
  routeMaps,
} from "./index";
describe("Geopolitics reading paths", () => {
  const topics = volumes[3].topics;
  it("links the route maps and diplomacy exercises through the appendix", () => {
    const paths = trails.filter((t) => t.ids[0].startsWith("4."));
    expect(paths.map((t) => t.ids.filter((id) => scenarios.has(id)))).toEqual([
      ["4.14.5", "4.16.5", "4.23.5"],
      ["4.5.5", "4.21.5"],
    ]);
  });
  it("preserves the opening examples and connects every case, scenario and quiz", () => {
    expect(chapters.map((c) => c.id)).toEqual(topics.map((t) => t.id));
    expect(cases).toHaveLength(24);
    for (const [index, { id, heading }] of topics.entries()) {
      const ids = Array.from({ length: 8 }, (_, i) => id + "." + (i + 1));
      expect(sectionsFor(id).map((s) => s.id)).toEqual(ids);
      expect(searchLibrary(id).map((s) => s.id)).toEqual([id, ...ids]);
      expect(findPage(ids[0])?.title).toBe(heading);
      expect(cases[index].study.id).toBe(ids[3]);
      expect(cases[index].exercise.id).toBe(ids[4]);
      const question = closingQuestions.get(ids[7])!;
      expect(question.answer).not.toBe(question.other);
      expect(question.reason.length).toBeGreaterThan(45);
      const scenario = scenarios.get(ids[4])!;
      expect(scenario.choices.length).toBeGreaterThanOrEqual(2);
      for (const key of ["label", "result"] as const)
        expect(new Set(scenario.choices.map((c) => c[key])).size).toBe(
          scenario.choices.length,
        );
    }
  });
  it("matches each choice to a complete chart or route where applicable", () => {
    for (const [id, chart] of Object.entries(charts)) {
      expect(chart.values).toHaveLength(scenarios.get(id)!.choices.length);
      for (const series of chart.values) {
        expect(series).toHaveLength(chart.labels.length);
        expect(Math.max(...series)).toBeLessThanOrEqual(chart.max);
        expect(Math.min(...series)).toBeGreaterThanOrEqual(0);
      }
    }
    expect(
      charts["4.10.5"].values.map(([used, inflow]) => 600 / (used - inflow)),
    ).toEqual([15, 30]);
    expect([...routeMaps.keys()]).toEqual(["4.14.5", "4.16.5"]);
    for (const [id, map] of routeMaps) {
      expect(map.paths).toHaveLength(scenarios.get(id)!.choices.length);
      expect(map.paths[0].d).not.toBe(map.paths[1].d);
      for (const path of map.paths)
        for (const [x, y] of [path.start, path.end]) {
          expect(x).toBeGreaterThan(0);
          expect(x).toBeLessThan(600);
          expect(y).toBeGreaterThan(0);
          expect(y).toBeLessThan(map.height);
        }
    }
    const [suez, cape] = routeMaps.get("4.16.5")!.paths;
    expect(suez.start).toEqual(cape.start);
    expect(suez.end).toEqual(cape.end);
  });
  it("keeps glossary and source links connected to their chapters", () => {
    expect(geographyTerms).toHaveLength(48);
    for (const t of geographyTerms)
      expect(searchLibrary(t.term).map((r) => r.id)).toContain(t.id);
    expect(searchLibrary("ASEAN")[0].id).toBe("4.18.4");
    expect(searchLibrary("Lombok")[0].id).toBe("4.14.5");
    expect([...bibliography.keys()]).toEqual(topics.map((t) => t.id));
    for (const refs of bibliography.values()) {
      expect(refs.length).toBeGreaterThanOrEqual(3);
      expect(new Set(refs.map((r) => r.url)).size).toBe(refs.length);
      for (const ref of refs) expect(new URL(ref.url).protocol).toBe("https:");
    }
  });
});
