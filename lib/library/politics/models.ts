import type { Control } from "../economics/models";

type Simulation = {
  controls: Control[];
  presets?: [number, number][];
  run: (
    choice: number,
    values: number[],
  ) => {
    summary: string;
    bars?: [string, number][];
    total?: number;
  };
};

const percentage = (
  label: string,
  initial: number,
  min = 0,
  max = 100,
  step = 5,
): Control => ({ label, initial, min, max, step, unit: "%" });
const outcome = (a: number, b: number) =>
  a === b ? "Tie" : a > b ? "A wins" : "B wins";
const rm = (n: number) => "RM" + n.toLocaleString("en-GB");

export const simulations: Record<string, Simulation | undefined> = {
  "5.4.5": {
    controls: [
      percentage("National yes vote", 53, 40, 60, 1),
      {
        label: "States carried",
        min: 0,
        max: 6,
        step: 1,
        unit: " of 6",
        initial: 3,
      },
    ],
    presets: [
      [53, 3],
      [50, 4],
    ],
    run: (_, [share, states]) => {
      const national = share > 50,
        regional = states >= 4;
      return {
        summary:
          (national && regional ? "Passes. " : "Falls short. ") +
          (national
            ? "National majority met. "
            : "Needs more than 50% nationally. ") +
          (regional ? "State majority met." : "Needs at least four states."),
      };
    },
  },
  "5.6.5": {
    controls: [
      {
        label: "C ballots to A",
        initial: 5,
        min: 0,
        max: 25,
        step: 1,
        unit: "",
      },
    ],
    run: (choice, [transfer]) => {
      if (!choice)
        return {
          bars: [
            ["A", 40],
            ["B", 35],
            ["C", 25],
          ],
          total: 100,
          summary: "A wins with 40 of 100 votes.",
        };
      const a = 40 + transfer,
        b = 35 + 25 - transfer;
      return {
        bars: [
          ["A", a],
          ["B", b],
        ],
        total: 100,
        summary:
          outcome(a, b) +
          ". " +
          transfer +
          " from C to A and " +
          (25 - transfer) +
          " from C to B." +
          (a === b ? " A tie-breaking rule is needed." : ""),
      };
    },
  },
  "5.20.5": {
    controls: [percentage("Bay turnout", 60), percentage("Hill turnout", 60)],
    presets: [
      [60, 60],
      [80, 40],
    ],
    run: (_, [bay, hill]) => {
      const a = 6 * bay + 4 * hill,
        b = 4 * bay + 6 * hill,
        total = a + b;
      return {
        bars: [
          ["A", a],
          ["B", b],
        ],
        total,
        summary: total
          ? outcome(a, b) +
            ". " +
            total +
            " of 2,000 registered voters cast a ballot."
          : "No ballots cast. There is no winner.",
      };
    },
  },
  "5.24.5": {
    controls: [
      {
        label: "Monthly budget",
        initial: 10000,
        min: 1000,
        max: 20000,
        step: 1000,
        unit: "RM",
      },
    ],
    run: (choice, [budget]) => {
      const count = choice ? 40 : 100;
      return {
        bars: [
          ["Children reached", count],
          ["Outside the scheme", 100 - count],
        ],
        total: 100,
        summary:
          rm(budget) +
          " ÷ " +
          count +
          " = " +
          rm(budget / count) +
          " per child each month.",
      };
    },
  },
};

export const diagrams: Record<
  string,
  { title: string; branches?: boolean; actions: string[] } | undefined
> = {
  "5.3.5": {
    title: "School repairs",
    actions: ["Set the limit", "Build the roof", "Check the work"],
  },
  "5.5.5": {
    title: "A student travel pass",
    branches: true,
    actions: ["Make the law", "Run the scheme", "Hear a challenge"],
  },
  "5.12.5": {
    title: "A new school",
    branches: true,
    actions: ["Grant", "Land", "Crossing"],
  },
  "5.17.5": {
    title: "Review a booking rule",
    actions: ["Draft clause", "Individual case", "Panel decision"],
  },
  "5.22.5": {
    title: "Check a delivery",
    actions: ["Find the gap", "Ask for proof", "Verify receipts"],
  },
};
