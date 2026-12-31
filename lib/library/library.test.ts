import {
  chapters,
  closingQuestions,
  comparisons,
  bibliography,
  timeline,
} from "./psychology";
import { earthTerms } from "./earth";
import { technologyTerms } from "./technology";
import { scienceTerms } from "./science";
import { languageTerms } from "./language";
import { politicsTerms } from "./politics";
import { geographyTerms } from "./geopolitics";
import { historyTerms } from "./history/terms";
import { economicsTerms } from "./economics/terms";
import { psychologyTerms } from "./psychology/terms";
import { books } from "./books";
import { sections, guidePages } from "./catalogue";
import { features, exercises } from "./sections";
import { describe, it, expect } from "vitest";
import {
  findPage,
  glossary,
  pages,
  searchLibrary,
  shortForms,
  topics,
  trails,
  volumes,
} from "./catalogue";
import { emptyJournal, record, restore, toggle } from "./journal";

describe("library catalogue", () => {
  it("keeps all nine volumes in order with unique numbered pages", () => {
    expect(volumes.map((v) => v.topics.length)).toEqual([
      21, 23, 14, 24, 24, 13, 11, 12, 16,
    ]);
    expect(topics).toHaveLength(158);
    expect(new Set(pages.map((p) => p.id)).size).toBe(167);
    volumes.forEach((v, i) => {
      expect(v.id).toBe(i + 1 + ".0");
      v.topics.forEach((t, j) => {
        expect(t.id).toBe(i + 1 + "." + (j + 1));
        for (const field of Object.values(t)) expect(field.trim()).toBeTruthy();
      });
    });
  });
  it("resolves all references and reading paths to existing pages", () => {
    expect(glossary).toHaveLength(
      topics.length +
        psychologyTerms.length +
        economicsTerms.length +
        historyTerms.length +
        geographyTerms.length +
        politicsTerms.length +
        languageTerms.length +
        scienceTerms.length +
        technologyTerms.length +
        earthTerms.length,
    );
    for (const entry of [...glossary, ...shortForms])
      expect(findPage(entry.id)).toBeDefined();
    for (const trail of trails)
      for (const id of trail.ids) expect(findPage(id)).toBeDefined();
  });
  it("distinguishes 1.1 from 1.10 and links examples directly", () => {
    expect(searchLibrary("1.1").map((t) => t.id)).toEqual([
      "1.1",
      ...Array.from({ length: 8 }, (_, i) => "1.1." + (i + 1)),
    ]);
    expect(searchLibrary("1.1.1")[0].title).toBe(topics[0].heading);
    expect(searchLibrary("9.16.1")).toHaveLength(1);
    expect(searchLibrary("9.17")).toEqual([]);
  });
  it("finds titles, jargon and expansions regardless of case", () => {
    expect(searchLibrary("  NEUROplasticity ")[0].id).toBe("1.2");
    expect(searchLibrary("Stroop effect")[0].id).toBe("1.1");
    expect(searchLibrary("International monetary fund")[0].id).toBe("4.4");
    expect(searchLibrary("AI")[0].id).toBe("8.4");
    expect(searchLibrary("HCI")[0].id).toBe("8.12");
  });
});

describe("reading journal", () => {
  it("records visits separately from marks and limits history to 200", () => {
    let j = emptyJournal;
    for (let time = 0; time < 206; time++) j = record(j, "2.3", time);
    expect(j.visits).toHaveLength(200);
    expect(j.visits[0].time).toBe(205);
    expect(j.read).toEqual([]);
    expect(record(j, "9.99", 207)).toBe(j);
    expect(emptyJournal.visits).toEqual([]);
  });
  it("keeps valid activity and removes stale entries", () => {
    expect(
      restore(
        JSON.stringify({
          saved: ["5.0", "missing"],
          visits: [null, { time: 20, id: "4.2" }],
          read: ["1.0", "1.1"],
        }),
      ),
    ).toEqual({
      saved: ["5.0"],
      visits: [{ time: 20, id: "4.2" }],
      read: ["1.1"],
    });
    expect(toggle(toggle([], "5.1"), "5.1")).toEqual([]);
    expect(restore(null)).toEqual(emptyJournal);
  });
});

describe("Study pages and books", () => {
  it("gives each topic a separate example, choices and a related page", () => {
    expect([...exercises.keys()]).toEqual(topics.map((t) => t.id));
    expect(sections).toHaveLength(topics.length * 8);
    for (const { id, related, answer, other, reason } of exercises.values()) {
      expect(findPage(id + ".1")).toBeDefined();
      expect(findPage(related)).toBeDefined();
      expect(answer).not.toBe(other);
      expect(reason.length).toBeGreaterThan(30);
    }
    for (const f of features) expect(findPage(f.related)).toBeDefined();
  });
  it("preserves links and keeps guides distinct from topics", () => {
    const all = [...pages, ...sections, ...guidePages];
    expect(new Set(all.map((p) => p.id)).size).toBe(all.length);
    expect(books.map((b) => b.chapters.length)).toEqual([7, 13]);
    for (const b of books)
      for (const c of b.chapters) expect(findPage(c.related)).toBeDefined();
    expect(searchLibrary("b2.13")[0].id).toBe("B2.13");
    expect(searchLibrary("Covey")[0].id).toBe("B1.0");
    expect(searchLibrary("Sun Tzu")[0].id).toBe("B2.0");
    const journal = {
      saved: ["1.1", "1.1.4", "B2.13"],
      read: ["1.2", "B1.3"],
      visits: [{ id: "1.1.1", time: 3 }],
    };
    expect(restore(JSON.stringify(journal))).toEqual(journal);
  });
});

describe("Psychology chapters", () => {
  const ids = volumes[0].topics.map((t) => t.id);
  it("keeps existing examples first and gives every chapter eight ordered sections", () => {
    expect(chapters.map((c) => c.id)).toEqual(ids.slice(1));
    for (const id of ids) {
      expect(searchLibrary(id).map((r) => r.id)).toEqual([
        id,
        ...Array.from({ length: 8 }, (_, i) => id + "." + (i + 1)),
      ]);
      const q = closingQuestions.get(id + ".8")!;
      expect(q.answer).not.toEqual(q.other);
      expect(q.reason.length).toBeGreaterThan(30);
    }
    for (const f of features) {
      expect(f.body.length).toBeGreaterThan(1);
      expect(f.prompt.trim().length).toBeGreaterThan(20);
    }
    expect(searchLibrary("1.21.8")[0].title).toBe("A small study of your own");
    expect(searchLibrary("McGurk effect")[0].id).toBe("1.20.4");
  });
  it("keeps comparison values inside the labelled scales", () => {
    expect(comparisons.size).toBe(20);
    for (const [key, lab] of comparisons) {
      expect(findPage(key)).toBeDefined();
      expect(lab.states).toHaveLength(2);
      expect(lab.states[0].name).not.toBe(lab.states[1].name);
      for (const state of lab.states) {
        expect(state.max).toBeGreaterThan(0);
        expect(Math.min(state.left, state.right)).toBeGreaterThanOrEqual(0);
        expect(Math.max(state.left, state.right)).toBeLessThanOrEqual(
          state.max,
        );
        if (state.unit === "%") expect(state.max).toBe(100);
        expect(state.text.length).toBeGreaterThan(30);
      }
    }
  });
  it("links the timeline and sources to the corresponding chapter", () => {
    expect([...bibliography.keys()]).toEqual(ids);
    expect(new Set(timeline.map((t) => t.id))).toEqual(new Set(ids));
    let year = 0;
    for (const entry of timeline) {
      expect(entry.year).toBeGreaterThanOrEqual(year);
      year = entry.year;
      expect(entry.section.startsWith(entry.id + ".")).toBe(true);
      expect(findPage(entry.section)).toBeDefined();
      const refs = bibliography.get(entry.id)!;
      expect(refs.length).toBeGreaterThanOrEqual(2);
      for (const s of refs) expect(new URL(s.url).protocol).toBe("https:");
    }
  });
});
