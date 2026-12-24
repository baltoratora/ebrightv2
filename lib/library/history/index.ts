import atlas from "./atlas.json";
import research from "./research.json";
import chapter1 from "./1.json";
import chapter2 from "./2.json";
import chapter3 from "./3.json";
import chapter4 from "./4.json";
import chapter5 from "./5.json";
import chapter6 from "./6.json";
import chapter7 from "./7.json";
import chapter8 from "./8.json";
import chapter9 from "./9.json";
import chapter10 from "./10.json";
import chapter11 from "./11.json";
import chapter12 from "./12.json";
import chapter13 from "./13.json";
import chapter14 from "./14.json";

export const chapters = [
  chapter1,
  chapter2,
  chapter3,
  chapter4,
  chapter5,
  chapter6,
  chapter7,
  chapter8,
  chapter9,
  chapter10,
  chapter11,
  chapter12,
  chapter13,
  chapter14,
];
export const bibliography = new Map(research.map((r) => [r.id, r.sources]));
export const closingQuestions = new Map(
  chapters.map((c) => [c.check.id, c.check]),
);
// Pin coordinates use the 600 × 330 viewBox of each Natural Earth map.
// A leader line joins each offset touch target to its approximate site.
const positions: Record<string, number[][]> = atlas;
export const maps = new Map(
  chapters.map(({ id, region, events }) => [
    id + ".5",
    {
      region,
      image: "/library-art/history/" + id.split(".")[1] + ".svg",
      events: events.map((event, i) => ({ ...event, pin: positions[id][i] })),
    },
  ]),
);
export type HistoryMap = NonNullable<ReturnType<typeof maps.get>>;

// The chapters cover overlapping periods. Order their opening events,
// including approximate dates and ranges, independently of chapter number.
export const timeline = [1, 5, 7, 2, 6, 9, 14, 4, 8, 3, 10, 11, 13, 12].map(
  (number) => {
    const {
      id,
      events: [first],
    } = chapters[number - 1];
    return {
      id,
      section: id + ".5",
      year: first.date,
      event: first.title,
      kind: first.place,
    };
  },
);
