import { describe, expect, it } from "vitest";
import {
  glossary,
  volumes,
  sectionsFor,
  findPage,
  searchLibrary,
  trails,
  shortForms,
} from "../catalogue";
import { restore } from "../journal";
import {
  activities,
  chapters,
  cases,
  earthTerms,
  bibliography,
  closingQuestions,
} from "./index";
import * as model from "./models";

const choices = [0, 1, 2];

describe("Earth Sciences reader", () => {
  it("preserves the existing examples and resolves all eight sections of each chapter", () => {
    const topics = volumes[8].topics;
    expect(chapters.map((c) => c.id)).toEqual(topics.map((t) => t.id));
    for (const [i, topic] of topics.entries()) {
      const ids = Array.from({ length: 8 }, (_, j) => topic.id + "." + (j + 1));
      expect(sectionsFor(topic.id).map((s) => s.id)).toEqual(ids);
      expect(searchLibrary(topic.id).map((t) => t.id)).toEqual([
        topic.id,
        ...ids,
      ]);
      expect(findPage(ids[0])?.title).toBe(topic.heading);
      expect(cases[i].study.id).toBe(ids[3]);
      expect(cases[i].exercise.id).toBe(ids[4]);
      for (const part of chapters[i].parts) {
        expect(findPage(part.related)).toBeDefined();
        expect(part.related).not.toBe(topic.id);
      }
      const check = closingQuestions.get(ids[7])!;
      expect(check.answer).not.toEqual(check.other);
      expect(check.reason.length).toBeGreaterThan(45);
      const activity = activities.get(ids[4])!;
      expect(activity.choices).toHaveLength(3);
      for (const key of ["label", "result"] as const)
        expect(new Set(activity.choices.map((c) => c[key])).size).toBe(3);
      expect(searchLibrary(activity.kind).map((r) => r.id)).toContain(
        activity.id,
      );
    }
  });
  it("connects two reading paths to experiments", () => {
    expect(
      trails.filter((t) => activities.has(t.ids[0])).map((t) => t.ids),
    ).toEqual([
      ["9.3.5", "9.14.5", "9.9.5", "9.11.5"],
      ["9.1.5", "9.2.5", "9.6.5", "9.13.5"],
    ]);
  });
  it("indexes the terms, short forms and reference lists", () => {
    expect(earthTerms).toHaveLength(32);
    for (const entry of earthTerms)
      expect(
        glossary.filter(
          (g) => g.term.toLowerCase() === entry.term.toLowerCase(),
        ),
      ).toHaveLength(1);
    expect(new Set(earthTerms.map((t) => t.term)).size).toBe(32);
    const abbreviations = shortForms.filter((t) => t.id.startsWith("9."));
    expect(abbreviations).toHaveLength(6);
    for (const t of [...earthTerms, ...abbreviations])
      expect(searchLibrary(t.term).map((r) => r.id)).toContain(t.id);
    expect([...bibliography.keys()]).toEqual(chapters.map((c) => c.id));
    for (const refs of bibliography.values()) {
      expect(refs.length).toBeGreaterThanOrEqual(3);
      expect(new Set(refs.map((r) => r.url)).size).toBe(refs.length);
      for (const ref of refs) expect(new URL(ref.url).protocol).toBe("https:");
    }
  });
  it("restores old and new page references together", () => {
    const j = {
      read: ["9.1", "9.16"],
      saved: ["9.1.1", "9.16.1", "9.16.8"],
      visits: [{ id: "9.14.5", time: 42 }],
    };
    expect(restore(JSON.stringify(j))).toEqual(j);
  });
  it("gives every slider reachable limits and an initial step", () => {
    for (const [id, c] of Object.entries(model.controls)) {
      expect(activities.has(id)).toBe(true);
      expect(c.initial).toBeGreaterThanOrEqual(c.min);
      expect(c.initial).toBeLessThanOrEqual(c.max);
      expect((c.max - c.min) % c.step).toBe(0);
      expect((c.initial - c.min) % c.step).toBe(0);
    }
  });
});

describe("Earth Sciences models", () => {
  it("accounts for all rain even with zero rain or saturated plots", () => {
    for (const choice of choices)
      for (let rain = 0; rain <= 60; rain += 5) {
        const { enters, runoff } = model.soil(choice, rain);
        expect(enters + runoff).toBe(rain);
        expect(runoff).toBeGreaterThanOrEqual(0);
      }
    expect(choices.map((c) => model.soil(c, 30).runoff)).toEqual([0, 10, 25]);
  });
  it("moves the ice marker independently of the glacier front", () => {
    expect(choices.map((c) => model.glacier(c).front)).toEqual([20, 0, -20]);
    for (const c of choices) expect(model.glacier(c).travel).toBe(30);
  });
  it("reverses the coastal contrast and includes a neutral case", () => {
    expect(model.temperatures.map(([w, l]) => Math.sign(l - w))).toEqual([
      1, -1, 0,
    ]);
  });
  it("crossdates the five rings in a unique window", () => {
    expect(choices.filter((c) => model.ringMatches(c).every(Boolean))).toEqual([
      1,
    ]);
  });
  it("accounts for stream loss separately from atmospheric exchange", () => {
    expect(model.carbon(0, 4).stock).toBe(100);
    expect(choices.map((c) => model.carbon(c, 2).change)).toEqual([2, -2, -6]);
  });
  it("conserves the combined sediment change", () => {
    for (const c of choices) {
      const b = model.sand(c);
      expect(b.passed + b.trapped).toBe(100);
      expect(b.trapped + b.downstream).toBe(30);
    }
  });
  it("excludes the river and unknown cell from new water", () => {
    expect(choices.map((c) => model.floodMap(c).count)).toEqual([4, 10, 6]);
    expect(model.floodMap(2).area).toBe(5400);
    expect(model.floodMap(2).cells[10]).toBe("unknown");
  });
  it("normalises crater density by area and accounts for burial", () => {
    expect(model.census(0).visible.length).toBe(12);
    expect(model.census(1).b).toBe(6);
    expect(model.census(2).b).toBe(3);
    expect(model.census(2).a).toBe(8);
  });
  it("moves buildings while preserving the water footprint", () => {
    expect(
      choices.map((c) => model.valley(c).filter((h) => h.exposed).length),
    ).toEqual([2, 6, 2]);
    expect(model.valley(1)).toHaveLength(model.valley(2).length);
  });
  it("balances rainfall and runoff over varying site areas", () => {
    for (const c of choices)
      for (const a of [500, 1000, 2000]) {
        const v = model.paving(c, a);
        expect(v.prompt + v.remainder).toBe(a * 20);
        expect(v.prompt / a).toBe([4, 11, 18][c]);
      }
  });
  it("distinguishes half and full spreading rates", () => {
    expect(model.spreading(1, 2)).toEqual({ flank: 40, separation: 80 });
    expect(model.spreading(2, 4).separation).toBe(240);
  });
  it("never drains more than is stored between storms", () => {
    expect(choices.map((c) => model.storms(c, 30).second)).toEqual([30, 20, 5]);
    for (const rain of [5, 10, 25, 30, 60]) {
      expect(model.storms(1, rain).drained).toBeLessThanOrEqual(rain);
      expect(model.storms(2, rain).second).toBe(model.storms(2, rain).first);
    }
  });
  it("uses metres for horizontal distance and seconds for descent", () => {
    expect(choices.map((c) => model.settle(c, 50).distance)).toEqual([
      5, 20, 50,
    ]);
    expect(model.settle(2, 0)).toEqual({ seconds: 100, distance: 0 });
  });
  it("weights dissolved calcium by each tributary’s volume", () => {
    expect(choices.map((c) => model.mixture(c).concentration)).toEqual([
      18, 30, 42,
    ]);
    for (const c of choices)
      expect(model.mixture(c).mass).toBe(10 * model.mixture(c).concentration);
  });
});
