import { breakLine, evaluateBoxes } from "./exercises";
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
  languageTerms,
  closingQuestions,
} from "./index";
describe("Language reading paths", () => {
  const topics = volumes[5].topics;
  it("connects both guided readings to their activities", () => {
    expect(
      trails
        .filter((t) => t.ids.every((id) => activities.has(id)))
        .map((t) => t.ids),
    ).toEqual([
      ["6.8.5", "6.9.5", "6.10.5", "6.2.5"],
      ["6.3.5", "6.5.5", "6.7.5", "6.13.5"],
    ]);
  });
  it("preserves the opening examples and connects every case, activity and quiz", () => {
    expect(chapters.map((c) => c.id)).toEqual(topics.map((t) => t.id));
    expect(cases).toHaveLength(13);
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
    expect(languageTerms).toHaveLength(26);
    expect(new Set(languageTerms.map((t) => t.term)).size).toBe(26);
    for (const t of languageTerms)
      expect(searchLibrary(t.term).map((r) => r.id)).toContain(t.id);
    expect(searchLibrary("IPA")[0].id).toBe("6.1.3");
    expect(searchLibrary("ESL")[0].id).toBe("6.10.4");
    expect([...bibliography.keys()]).toEqual(topics.map((t) => t.id));
    for (const refs of bibliography.values()) {
      expect(refs.length).toBeGreaterThanOrEqual(3);
      expect(new Set(refs.map((r) => r.url)).size).toBe(refs.length);
      for (const ref of refs) expect(new URL(ref.url).protocol).toBe("https:");
    }
  });
});

describe("Language activities", () => {
  function samples(id: string) {
    return activities.get(id)!.choices.map((c) => c.sample);
  }
  it("preserves the wording when changing punctuation, boundaries or highlights", () => {
    for (const id of ["6.3.5", "6.4.5", "6.7.5", "6.13.5"]) {
      const raw = samples(id).map((s) => s.replace(/[\s,*·]/g, ""));
      expect(new Set(raw).size).toBe(1);
    }
    for (const activity of activities.values()) {
      for (const c of activity.choices) {
        expect(c.sample.trim()).toBeTruthy();
        expect(c.sample.split("**").length % 2).toBe(1);
      }
    }
  });
  it("keeps plural answers in the same order as their sounds", () => {
    expect(activities.get("6.1.5")!.choices.map((c) => c.label)).toEqual([
      "Cap",
      "Cab",
      "Brush",
    ]);
    expect(samples("6.3.5").map((s) => s.split("\n").length)).toEqual([4, 4]);
  });
  it("evaluates the inclusive reading of some for all eight arrangements", () => {
    expect(activities.get("6.8.5")!.choices.map((c) => c.label)).toEqual([
      "Every",
      "Some",
      "None",
    ]);
    for (let mask = 0; mask < 8; mask++) {
      const boxes = [1, 2, 4].map((i) => Boolean(i & mask));
      expect(evaluateBoxes(boxes)).toEqual([mask === 7, mask > 0, mask === 0]);
    }
  });
  it("allows each internal break and keeps the text of the poem intact", () => {
    const poem = samples("6.13.5");
    const words = poem[0].split(/\s+/);
    const versions = words.slice(1).map((_, i) => breakLine(words, i + 1));
    for (const pair of versions) {
      expect(pair.every(Boolean)).toBe(true);
      expect(pair.join(" ")).toBe(words.join(" "));
    }
    expect(versions.map((v) => v.join("\n"))).toEqual(
      expect.arrayContaining(poem),
    );
  });
  it("finds literary works and researchers by name", () => {
    for (const [query, id] of [
      ["Achebe", "6.6.4"],
      ["Labov", "6.2.4"],
      ["Pound", "6.13.4"],
      ["Grice", "6.9.4"],
    ])
      expect(searchLibrary(query).map((r) => r.id)).toContain(id);
  });
});
