import { verifyNotice } from "./notices";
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
  technologyTerms,
  closingQuestions,
} from "./index";
describe("Technology reading paths", () => {
  const topics = volumes[7].topics;
  it("links both technology paths to their models", () => {
    expect(
      trails.filter((t) => activities.has(t.ids[0])).map((t) => t.ids),
    ).toEqual([
      ["8.2.5", "8.2.7", "8.10.7", "8.12.5"],
      ["8.9.5", "8.5.5", "8.6.4", "8.6.8"],
    ]);
  });
  it("preserves the opening examples and connects every case, activity and quiz", () => {
    expect(chapters.map((c) => c.id)).toEqual(topics.map((t) => t.id));
    expect(cases).toHaveLength(12);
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
    expect(technologyTerms).toHaveLength(24);
    expect(new Set(technologyTerms.map((t) => t.term)).size).toBe(24);
    for (const t of technologyTerms)
      expect(searchLibrary(t.term).map((r) => r.id)).toContain(t.id);
    expect(searchLibrary("KNN")[0].id).toBe("8.5.3");
    expect(searchLibrary("RBAC")[0].id).toBe("8.7.3");
    expect([...bibliography.keys()]).toEqual(topics.map((t) => t.id));
    for (const refs of bibliography.values()) {
      expect(refs.length).toBeGreaterThanOrEqual(3);
      expect(new Set(refs.map((r) => r.url)).size).toBe(refs.length);
      for (const ref of refs) expect(new URL(ref.url).protocol).toBe("https:");
    }
  });
});

describe("Technology models", () => {
  it("takes the shortest usable campus path", () => {
    expect([0, 1, 2].map((n) => model.journey(n).minutes)).toEqual([4, 7, 9]);
  });
  it("keeps the booking invariant through every request", () => {
    for (const start of [4, 5, 6]) {
      const history = model.bookings(start, 4);
      expect(history.filter((h) => h.admitted).length).toBe(6 - start);
      history.forEach((r, i) =>
        expect(r.occupied).toBe(Math.min(6, start + i + 1)),
      );
    }
  });
  it("keeps the target if present and stops on an empty range", () => {
    for (const keys of [[], [4], [1, 2, 2, 4], model.cards]) {
      for (let x = 0; x <= 30; x++) {
        const { found, trace } = model.binarySearch(keys, x);
        expect(found).toBe(keys.includes(x));
        for (const [i, { lo, hi }] of trace.entries()) {
          if (found) expect(keys.slice(lo, hi + 1)).toContain(x);
          if (i > 0)
            expect(hi - lo).toBeLessThan(trace[i - 1].hi - trace[i - 1].lo);
        }
      }
    }
    expect(
      model.targets.map((t) => model.binarySearch(model.cards, t).trace.length),
    ).toEqual([3, 2, 3]);
  });
  it("excludes rooms that cannot fit everyone before ranking", () => {
    expect([4, 5, 7, 8].map((n) => model.roomFor(n, 1)?.name)).toEqual([
      "Oak",
      "Elm",
      "Elm",
      "Ash",
    ]);
    expect(model.roomFor(4, 0)?.name).toBe("Ash");
    for (const p of [0, 1]) expect(model.roomFor(11, p)).toBeUndefined();
  });
  it("estimates attendance from the nearest examples without reordering the plot", () => {
    expect([1, 3, 5].map((k) => model.forecast(k).estimate)).toEqual([
      4, 7, 7.8,
    ]);
    expect(model.mondays.map((d) => d.booked)).toEqual([6, 9, 10, 12, 15]);
  });
  it("responds to edge direction and clips negative activations", () => {
    expect([0, 1, 2].map((n) => model.edge(n).sum)).toEqual([3, -3, 0]);
    expect([0, 1, 2].map((n) => model.edge(n).output)).toEqual([3, 0, 0]);
  });
  it("ends the guest visit after day seven and keeps billing separate", () => {
    expect(model.permissions(0, 7)).toEqual([true, false, false, false]);
    expect(model.permissions(0, 8).some(Boolean)).toBe(false);
    expect(model.permissions(1, 8)).toEqual([true, true, false, false]);
    expect(model.permissions(2, 8)).toEqual([true, true, true, false]);
  });
  it("verifies the original and the new edition with the bundled public key", async () => {
    expect(await Promise.all([0, 1, 2].map(verifyNotice))).toEqual([
      true,
      false,
      true,
    ]);
  });
  it("distinguishes missing data from zero turnout and accounts for group size", () => {
    expect(model.attendance(null)).toBeNull();
    expect(model.attendance(0)?.pooled).toBe(22.5);
    expect(model.attendance(18)).toEqual({ total: 27, pooled: 67.5, mean: 75 });
    expect(model.attendance(30)?.pooled).toBe(97.5);
  });
  it("keeps every arrival and carries forward only unfinished jobs", () => {
    const expected = [
      [6, 12, 14, 12, 8, 2],
      [6, 12, 8, 0, 0, 0],
      [0, 0, 0, 0, 0, 0],
    ];
    expected.forEach((series, n) => {
      const data = model.queue(n);
      expect(data.map((d) => d.backlog)).toEqual(series);
      for (const r of data) {
        expect(r.completed).toBeLessThanOrEqual(r.capacity);
        expect(r.before + r.jobs).toBe(r.completed + r.backlog);
      }
    });
  });
  it("applies the address correction without changing custody", () => {
    expect(model.parcel(2)).toEqual({
      holder: "Courier",
      destination: "South",
    });
    expect(model.parcel(1)).toEqual({
      holder: "Courier",
      destination: "North",
    });
    expect(model.parcel(0)).toEqual({
      holder: "Warehouse",
      destination: "North",
    });
  });
});
