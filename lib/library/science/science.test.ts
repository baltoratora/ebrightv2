import * as model from "./models";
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
  activities,
  scienceTerms,
  closingQuestions,
} from "./index";
describe("Science reading paths", () => {
  const topics = volumes[6].topics;
  it("links both science paths to their models", () => {
    expect(
      trails.filter((t) => activities.has(t.ids[0])).map((t) => t.ids),
    ).toEqual([
      ["7.7.5", "7.7.7", "7.9.5", "7.9.4"],
      ["7.5.5", "7.8.5", "7.10.7", "7.10.5"],
    ]);
  });
  it("preserves the opening examples and connects every case, activity and quiz", () => {
    expect(chapters.map((c) => c.id)).toEqual(topics.map((t) => t.id));
    expect(cases).toHaveLength(11);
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
      const activity = activities.get(ids[4])!;
      expect(activity.choices.length).toBeGreaterThanOrEqual(2);
      for (const key of ["label", "result"] as const)
        expect(new Set(activity.choices.map((c) => c[key])).size).toBe(
          activity.choices.length,
        );
    }
  });
  it("keeps glossary and source links connected to their chapters", () => {
    for (const item of activities.values())
      expect(searchLibrary(item.kind).map((r) => r.id)).toContain(item.id);
    expect(scienceTerms).toHaveLength(22);
    expect(new Set(scienceTerms.map((t) => t.term)).size).toBe(22);
    for (const t of scienceTerms)
      expect(searchLibrary(t.term).map((r) => r.id)).toContain(t.id);
    expect(searchLibrary("eV")[0].id).toBe("7.7.5");
    expect(searchLibrary("nm")[0].id).toBe("7.9.5");
    expect([...bibliography.keys()]).toEqual(topics.map((t) => t.id));
    for (const refs of bibliography.values()) {
      expect(refs.length).toBeGreaterThanOrEqual(3);
      expect(new Set(refs.map((r) => r.url)).size).toBe(refs.length);
      for (const ref of refs) expect(new URL(ref.url).protocol).toBe("https:");
    }
  });
});

describe("Science models", () => {
  it("counts distinct routes to an identical colour", () => {
    const pairs = activities
      .get("7.1.5")!
      .choices.map((c) => model.inheritance(c.label));
    expect(pairs[0].cells).toEqual(["VV", "Vv", "Vv", "vv"]);
    expect(pairs.map((p) => p.white)).toEqual([1, 2, 0]);
    expect(pairs.map((p) => p.violet)).toEqual([3, 2, 4]);
  });
  it("accounts for every independent founding arrangement", () => {
    for (const n of [2, 4, 8]) {
      const { counts, total, oneType } = model.founders(n);
      expect(counts.reduce((a, b) => a + b)).toBe(total);
      expect(counts).toEqual([...counts].reverse());
      expect(oneType).toBe(2 / 2 ** n);
    }
    expect(model.founders(4).counts).toEqual([1, 4, 6, 4, 1]);
  });
  it("uses seconds for motion and litres for cardiac output", () => {
    expect(model.distance(5, 200)).toBe(1);
    expect(model.distance(10, 0)).toBe(0);
    expect(
      model.rates.map((r, i) => model.cardiacOutput(r, [100, 75, 50][i])),
    ).toEqual([6, 6, 6]);
  });
  it("preserves carbon and samples both illustrative response curves", () => {
    for (const pools of model.carbon)
      expect(pools.reduce((a, b) => a + b)).toBe(100);
    const { first, recall, observations } = model.response;
    expect(first).toHaveLength(recall.length);
    for (const i of observations) expect(recall[i]).toBeGreaterThan(first[i]);
    expect(recall[observations[2]]).toBeLessThan(recall[observations[1]]);
  });
  it("agrees with the hydrogen energy gaps to the accuracy of the diagram", () => {
    for (const { n, nm } of model.balmer)
      expect(
        Math.abs(1239.84 / nm - (model.energy(n) - model.energy(2))),
      ).toBeLessThan(0.004);
    expect(model.doppler(0)).toBe(656.3);
    expect(model.doppler(-300)).toBeCloseTo(655.643, 3);
    expect(model.doppler(300)).toBeCloseTo(656.957, 3);
  });
  it("halves only the temperature difference", () => {
    for (const h of model.halfTimes) {
      expect(model.temperature(h, 0)).toBe(85);
      expect(model.temperature(h, h)).toBe(55);
      expect(model.temperature(h, 2 * h)).toBe(40);
      expect(model.temperature(h, 60)).toBeGreaterThan(25);
    }
  });
  it("counts days exactly at the threshold and preserves the sample", () => {
    expect([0, 1, 2].map((d) => model.weather(d, 35).hot)).toEqual([3, 6, 10]);
    for (const d of [0, 1, 2])
      for (let t = 32; t <= 38; t++) {
        const { bars, hot, total } = model.weather(d, t);
        expect(bars.reduce((s, b) => s + b.count, 0)).toBe(total);
        expect(
          bars.filter((b) => b.degree >= t).reduce((s, b) => s + b.count, 0),
        ).toBe(hot);
      }
    expect(model.weather(0, 38).hot).toBe(0);
  });
});
