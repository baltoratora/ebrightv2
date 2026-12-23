import { describe, expect, it } from "vitest";
import { volumes, sectionsFor, findPage, searchLibrary } from "../catalogue";
import { chapters, bibliography, timeline, closingQuestions } from "./index";
import { models, distribution, breakfast, basket } from "./models";

describe("Economics reading paths", () => {
  it("retains original examples with seven more sections and a linked exercise per topic", () => {
    const topics = volumes[1].topics;
    expect(chapters.map((c) => c.id)).toEqual(topics.map((t) => t.id));
    for (const t of topics) {
      const ids = Array.from({ length: 8 }, (_, i) => t.id + "." + (i + 1));
      expect(sectionsFor(t.id).map((s) => s.id)).toEqual(ids);
      expect(searchLibrary(t.id).map((s) => s.id)).toEqual([t.id, ...ids]);
      expect(findPage(ids[0])!.title).toBe(t.heading);
      expect(models[ids[4]]).toBeDefined();
      const q = closingQuestions.get(ids[7])!;
      expect(q.answer).not.toBe(q.other);
      expect(q.reason.length).toBeGreaterThan(40);
    }
    expect(searchLibrary("Gini coefficient")[0].id).toBe("2.9.4");
    expect(searchLibrary("OPR")[0].id).toBe("2.6.4");
  });
  it("links historical references back to each chapter", () => {
    expect(new Set(timeline.map((e) => e.id))).toEqual(
      new Set(chapters.map((c) => c.id)),
    );
    let lastYear = 0;
    for (const e of timeline) {
      expect(e.year).toBeGreaterThanOrEqual(lastYear);
      lastYear = e.year;
      expect(e.section).toBe(e.id + ".4");
      expect(findPage(e.section)).toBeDefined();
      const refs = bibliography.get(e.id)!;
      expect(refs.length).toBeGreaterThanOrEqual(2);
      for (const s of refs) expect(new URL(s.url).protocol).toBe("https:");
    }
  });
});
describe("Economics simulations", () => {
  it("covers all controls, bounds, scenarios and graph coordinates", () => {
    expect(Object.keys(models)).toHaveLength(23);
    for (const m of Object.values(models)) {
      const [a, b] = m.controls;
      for (let i = 0; i < (m.options?.length ?? 1); i++) {
        for (let x = a.min; x <= a.max; x = Number((x + a.step).toFixed(2))) {
          for (let y = b?.min ?? 0; y <= (b?.max ?? 0); y += b?.step ?? 1) {
            const result = m.run(x, y, i);
            expect(result.rows.every((r) => Number.isFinite(r[1]))).toBe(true);
            const p = result.plot;
            if (p)
              expect(
                [
                  ...p.lines.flatMap((l) => l.points),
                  ...(p.points ?? []),
                ].every(
                  ([x, y]) => x >= 0 && y >= 0 && x <= p.xmax && y <= p.ymax,
                ),
              ).toBe(true);
          }
        }
      }
    }
  });
  it("distinguishes demand from supply shocks at the same clearing price", () => {
    expect(breakfast(5, 0)).toMatchObject({
      demand: 50,
      supply: 50,
      clearing: 5,
    });
    expect(breakfast(6, 1)).toMatchObject({
      demand: 60,
      supply: 60,
      clearing: 6,
    });
    expect(breakfast(6, 2)).toMatchObject({
      demand: 40,
      supply: 40,
      clearing: 6,
    });
  });
  it("uses compound changes, cumulative shares and a consistent Gini scale", () => {
    expect(basket(10, 2)).toBeCloseTo(121);
    expect(basket(-10, 2)).toBeCloseTo(81);
    expect(distribution(0).points[2]).toEqual([40, 15]);
    expect(distribution(1000).points[2]).toEqual([40, 20]);
    expect(distribution(0).gini).toBeCloseTo(0.4);
    expect(distribution(1000).gini).toBeCloseTo(0.32);
  });
  it("matches the chapter examples across all 23 models", () => {
    const examples: [number, number[]][] = [
      [50, [500, 250, 1750]],
      [5, [50, 50, 0]],
      [10, [121, 21, 10000 / 121]],
      [10, [121, 100]],
      [40, [240, 6, 0]],
      [60, [12000, 6000, 18000]],
      [45, [4950, 5500, -1]],
      [20, [80, 96, 25]],
      [1000, [20, 4000, 32]],
      [200, [400, 600, 1000]],
      [20, [60, 60, 6]],
      [40, [100, 0, 5]],
      [40, [70, 30, 40]],
      [40, [1.6, 1.8]],
      [6, [40, 240, 80]],
      [6, [106, 30, 0]],
      [2, [10, 90, 9]],
      [120, [(100 * 2) / 3, 60, 3600]],
      [5, [5000, 800]],
      [30, [12.5, 25, 50]],
      [2, [4, 24, 0]],
      [120, [90, -30]],
      [7, [7, 1, 1]],
    ];
    examples.forEach(([x, expected], i) => {
      const data = models["2." + (i + 1) + ".5"].run(x, 2, 0);
      expect(data.rows.length).toBe(expected.length);
      data.rows.forEach((r, j) =>
        expect(r[1], data.note).toBeCloseTo(expected[j]),
      );
    });
  });
});
