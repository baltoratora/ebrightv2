import research from "./research.json";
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
import chapter15 from "./15.json";
import chapter16 from "./16.json";
import chapter17 from "./17.json";
import chapter18 from "./18.json";
import chapter19 from "./19.json";
import chapter20 from "./20.json";
import chapter21 from "./21.json";

export const chapters = [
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
  chapter15,
  chapter16,
  chapter17,
  chapter18,
  chapter19,
  chapter20,
  chapter21,
];
export type Lab = typeof chapter2.lab;
export const comparisons = new Map(chapters.map((c) => [c.id + ".5", c.lab]));
export const timeline = [...research].sort((a, b) => a.year - b.year);
export const bibliography = new Map(research.map((r) => [r.id, r.sources]));
export const closingQuestions = new Map(
  [
    {
      id: "1.1.8",
      question:
        "Naming ink takes 600 ms for matching words, 690 ms for neutral shapes and 800 ms for conflicting words. How much slower is conflict than the neutral task?",
      answer: "110 milliseconds",
      other: "200 milliseconds",
      reason:
        "The neutral comparison gives 800 minus 690. The 200 ms gap compares conflict with a matching word, which may itself make the task easier.",
    },
    ...chapters.map((c) => c.check),
  ].map((q) => [q.id, q]),
);
