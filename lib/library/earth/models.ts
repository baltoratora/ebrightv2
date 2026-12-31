import type { Control } from "../economics/models";

// All quantities in these small experiments are illustrative.
export const controls: Record<string, Control> = {
  "9.3.5": {
    label: "Rain depth",
    min: 0,
    max: 60,
    step: 5,
    initial: 30,
    unit: " mm",
  },
  "9.7.5": {
    label: "Stream export",
    min: 0,
    max: 6,
    step: 1,
    initial: 2,
    unit: " t",
  },
  "9.12.5": {
    label: "Site area",
    min: 500,
    max: 2000,
    step: 100,
    initial: 1000,
    unit: " m²",
  },
  "9.13.5": {
    label: "Elapsed time",
    min: 1,
    max: 4,
    step: 1,
    initial: 2,
    unit: " Myr",
  },
  "9.14.5": {
    label: "Rain per storm",
    min: 5,
    max: 60,
    step: 5,
    initial: 30,
    unit: " mm",
  },
  "9.15.5": {
    label: "Current speed",
    min: 0,
    max: 100,
    step: 10,
    initial: 50,
    unit: " cm/s",
  },
};

export function soil(choice: number, rain: number) {
  const enters = Math.min([40, 20, 5][choice], rain);
  return { enters, runoff: rain - enters };
}

export function glacier(choice: number) {
  const travel = 30;
  const loss = [10, 30, 50][choice];
  return { travel, loss, front: travel - loss };
}

export const temperatures = [
  [27, 34],
  [27, 24],
  [27, 27],
];
export const reference = [3, 1, 4, 2, 1, 3, 4, 2];
export const timber = [1, 4, 2, 1, 3];
export function ringMatches(offset: number) {
  return timber.map((width, i) => width === reference[i + offset]);
}

export function carbon(choice: number, exported: number) {
  const respiration = [8, 12, 16][choice];
  const change = 12 - respiration - exported;
  return { respiration, change, stock: 100 + change };
}

export function sand(choice: number) {
  const trapped = [0, 30, 70][choice];
  const passed = 100 - trapped;
  return { trapped, passed, downstream: passed - 70 };
}

// A cell can have no observation. Never convert missing cells to dry land.
const river = [2, 8, 15, 21];
const wet = [...river, 1, 7, 9, 14, 16, 22];
export function floodMap(choice: number) {
  const cells = Array.from({ length: 24 }, (_, i) => {
    if (river.includes(i)) return "river";
    if (choice === 0) return "dry";
    if (i === 10) return "unknown";
    return wet.includes(i) ? "new" : "dry";
  });
  const count = cells.filter(
    (c) => c === "new" || (choice !== 2 && c === "river"),
  ).length;
  return { cells, count, area: count * 900 };
}

export const craters = [
  [12, 18],
  [42, 24],
  [78, 15],
  [29, 47],
  [62, 54],
  [85, 76],
  [17, 82],
  [48, 88],
];
export const wideCraters = [
  [14, 53],
  [32, 76],
  [48, 23],
  [80, 61],
  [73, 87],
  [16, 14],
  [117, 68],
  [140, 47],
  [161, 81],
  [185, 54],
  [175, 26],
  [120, 18],
];
export function census(choice: number) {
  const visible =
    choice === 2 ? wideCraters.filter(([x]) => x < 100) : wideCraters;
  return { visible, a: craters.length, b: visible.length / 2 };
}

// House locations in a plan view. The water footprint spans rows 1 and 2.
export function valley(choice: number) {
  const villages = [
    [0, 4, 7, 10, 18, 22],
    [0, 4, 7, 10, 18, 22, 6, 9, 14, 17],
    [0, 4, 7, 10, 18, 22, 1, 3, 20, 23],
  ];
  return villages[choice].map((cell) => ({
    cell,
    exposed: cell >= 6 && cell < 18,
  }));
}

export function paving(choice: number, area: number) {
  const paved = (area * choice) / 2;
  const prompt = paved * 18 + (area - paved) * 4;
  return { paved, prompt, remainder: 20 * area - prompt };
}

export function spreading(choice: number, years: number) {
  const flank = (choice + 1) * 10 * years;
  return { flank, separation: 2 * flank };
}

export function storms(choice: number, rain: number) {
  const capacity = 25;
  const firstStored = Math.min(capacity, rain);
  const drained = Math.min(firstStored, [0, 10, capacity][choice]);
  const available = capacity - firstStored + drained;
  return {
    first: rain - firstStored,
    drained,
    available,
    second: Math.max(0, rain - available),
  };
}

export function settle(choice: number, current: number) {
  const seconds = 200 / [20, 5, 2][choice];
  return { seconds, distance: (seconds * current) / 100 };
}

export function mixture(choice: number) {
  const rich = [2, 5, 8][choice];
  const dilute = 10 - rich;
  const mass = rich * 50 + dilute * 10;
  return { rich, dilute, mass, concentration: mass / 10 };
}
