import { diagrams, simulations } from "./models";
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
  politicsTerms,
  closingQuestions,
} from "./index";
describe("Politics reading paths", () => {
  const topics = volumes[4].topics;
  it("links the election and school exercises through the appendix", () => {
    const paths = trails.filter((t) => t.ids[0].startsWith("5."));
    expect(paths.map((t) => t.ids.filter((id) => scenarios.has(id)))).toEqual([
      ["5.20.5", "5.6.5"],
      ["5.12.5", "5.3.5", "5.9.5", "5.22.5"],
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
  it("keeps glossary and source links connected to their chapters", () => {
    expect(politicsTerms).toHaveLength(48);
    expect(new Set(politicsTerms.map((t) => t.term)).size).toBe(48);
    for (const t of politicsTerms)
      expect(searchLibrary(t.term).map((r) => r.id)).toContain(t.id);
    expect(searchLibrary("MMP")[0].id).toBe("5.11.4");
    expect(searchLibrary("FPTP")[0].id).toBe("5.6.2");
    expect([...bibliography.keys()]).toEqual(topics.map((t) => t.id));
    for (const refs of bibliography.values()) {
      expect(refs.length).toBeGreaterThanOrEqual(3);
      expect(new Set(refs.map((r) => r.url)).size).toBe(refs.length);
      for (const ref of refs) expect(new URL(ref.url).protocol).toBe("https:");
    }
  });
});

describe("Political simulations", () => {
  it("matches each branch or stage with one action", () => {
    for (const [id, diagram] of Object.entries(diagrams))
      expect(diagram?.actions.length).toBe(scenarios.get(id)?.choices.length);
    for (const [id, sim] of Object.entries(simulations)) {
      expect(scenarios.get(id)?.choices).toHaveLength(2);
      if (sim?.presets)
        for (const preset of sim.presets)
          expect(preset.length).toBe(sim.controls.length);
    }
  });
  it("needs both majorities, including in a tied national vote", () => {
    const run = simulations["5.4.5"]!.run;
    for (const [share, states, answer] of [
      [50, 6, "Falls short"],
      [60, 3, "Falls short"],
      [51, 4, "Passes"],
    ] as const)
      expect(run(0, [share, states]).summary).toContain(answer);
  });
  it("counts each ballot once and does not break a tie arbitrarily", () => {
    const run = simulations["5.6.5"]!.run;
    expect(run(0, [5]).bars).toEqual([
      ["A", 40],
      ["B", 35],
      ["C", 25],
    ]);
    for (let i = 0; i <= 25; i++) {
      const r = run(1, [i]);
      expect(r.bars).toEqual([
        ["A", 40 + i],
        ["B", 60 - i],
      ]);
      expect(r.summary).toContain(
        i === 10 ? "Tie" : i > 10 ? "A wins" : "B wins",
      );
    }
  });
  it("keeps preferences constant as turnout changes, including when nobody votes", () => {
    const run = simulations["5.20.5"]!.run;
    expect(run(0, [0, 0]).summary).toContain("No ballots");
    expect(run(0, [60, 60]).bars).toEqual([
      ["A", 600],
      ["B", 600],
    ]);
    expect(run(1, [80, 40]).bars).toEqual([
      ["A", 640],
      ["B", 560],
    ]);
    expect(run(1, [40, 80]).summary).toContain("B wins");
  });
  it("divides the same monthly budget across different groups", () => {
    const run = simulations["5.24.5"]!.run;
    expect(run(0, [10000]).summary).toContain("RM100 per child");
    expect(run(1, [10000]).summary).toContain("RM250 per child");
  });
});
