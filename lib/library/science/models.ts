import type { Control } from "../economics/models";

export const controls: Partial<Record<string, Control>> = {
  "7.3.5": {
    label: "Image age",
    min: 0,
    max: 200,
    initial: 100,
    step: 10,
    unit: " ms",
  },
  "7.4.5": {
    label: "Volume per beat",
    min: 40,
    max: 110,
    initial: 75,
    step: 5,
    unit: " mL",
  },
  "7.8.5": {
    label: "Time elapsed",
    min: 0,
    max: 60,
    initial: 20,
    step: 1,
    unit: " minutes",
  },
  "7.9.5": {
    label: "Radial speed",
    min: 0,
    max: 300,
    initial: 150,
    step: 10,
    unit: " km/s",
  },
  "7.10.5": {
    label: "Threshold",
    min: 32,
    max: 38,
    initial: 35,
    step: 1,
    unit: " °C",
  },
};

export function inheritance(parent: string) {
  const columns = parent.split("");
  const rows = ["V", "v"];
  const cells = rows.flatMap((r) =>
    columns.map((c) => (r === "v" && c === "V" ? "Vv" : r + c)),
  );
  const white = cells.filter((s) => s === "vv").length;
  return { rows, columns, cells, white, violet: cells.length - white };
}

export function founders(n: number) {
  // Consecutive binomial coefficients count the arrangements for k striped seeds.
  const counts = [1];
  for (let k = 1; k <= n; k++) counts.push((counts[k - 1] * (n - k + 1)) / k);
  const total = 2 ** n;
  return { counts, total, oneType: (counts[0] + counts[n]) / total };
}

export const speeds = [2, 5, 10];
export const rates = [60, 80, 120];
export const distance = (speed: number, ms: number) => (speed * ms) / 1000;
export const cardiacOutput = (rate: number, ml: number) => (rate * ml) / 1000;
export const carbon = [
  [100, 0, 0],
  [40, 25, 35],
  [10, 30, 60],
];
export const response = {
  first: [0, 1, 4, 12, 25, 40, 47, 41, 31, 20, 13, 10, 8],
  recall: [8, 22, 47, 72, 88, 95, 92, 79, 64, 51, 42, 34, 28],
  observations: [2, 6, 11],
};

// Approximate air wavelengths in nm from NIST's Strong Lines of Hydrogen.
export const balmer = [
  { n: 3, name: "Hα", nm: 656.3, colour: "#ff5546" },
  { n: 4, name: "Hβ", nm: 486.1, colour: "#46e2f5" },
  { n: 5, name: "Hγ", nm: 434.0, colour: "#8394ff" },
  { n: 6, name: "Hδ", nm: 410.2, colour: "#ba88ff" },
];
export const energy = (n: number) => -13.6 / (n * n);
export const halfTimes = [10, 20, 30];
export const temperature = (halfTime: number, t: number) =>
  25 + 60 * 0.5 ** (t / halfTime);
export const reference = balmer[0].nm;
export const doppler = (velocity: number) =>
  reference * (1 + velocity / 299792.458);

const highs = [
  29, 30, 30, 31, 31, 31, 32, 32, 32, 32, 33, 33, 33, 33, 34, 34, 34, 35, 35,
  36,
];
export function weather(shift: number, threshold: number) {
  const readings = highs.map((v) => v + shift);
  const bars = Array.from({ length: 10 }, (_, i) => ({
    degree: i + 29,
    count: readings.filter((n) => n === i + 29).length,
  }));
  return {
    bars,
    hot: readings.filter((n) => n >= threshold).length,
    total: readings.length,
  };
}
