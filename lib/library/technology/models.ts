import type { Control } from "../economics/models";

const range = (
  label: string,
  min: number,
  max: number,
  initial: number,
): Control => ({ label, min, max, initial, unit: "", step: 1 });
export const controls: Partial<Record<string, Control>> = {
  "8.2.5": range("Applications processed", 1, 4, 1),
  "8.4.5": range("Group size", 3, 11, 6),
  "8.7.5": range("Day of assignment", 1, 10, 5),
  "8.9.5": range("Arrivals at B", 0, 30, 18),
  "8.10.5": range("Minute", 1, 6, 3),
};

export const routes = [
  { name: "Stairs", times: [2, 2] },
  { name: "Lift", times: [3, 4] },
  { name: "Outdoor", times: [9] },
];
export function journey(condition: number) {
  const allowed = routes.slice(condition);
  const cost = (route: (typeof routes)[number]) =>
    route.times.reduce((sum, t) => sum + t, 0);
  const best = allowed.reduce((a, b) => (cost(a) < cost(b) ? a : b));
  return { name: best.name, minutes: cost(best) };
}
export function bookings(start: number, count: number) {
  let occupied = start;
  return Array.from({ length: count }, () => {
    const before = occupied,
      admitted = before < 6;
    if (admitted) occupied++;
    return { before, admitted, occupied };
  });
}

export const cards = [4, 8, 12, 16, 20, 24, 28];
export const targets = [12, 24, 19];
export function binarySearch(keys: number[], target: number) {
  const trace: { lo: number; hi: number; mid: number }[] = [];
  let lo = 0,
    hi = keys.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    trace.push({ lo, hi, mid });
    if (keys[mid] === target) return { trace, found: true };
    if (keys[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return { trace, found: false };
}
export const rooms = [
  { name: "Oak", seats: 4, walk: 8 },
  { name: "Elm", seats: 7, walk: 5 },
  { name: "Ash", seats: 10, walk: 2 },
];
export function roomFor(group: number, priority: number) {
  const by = priority === 0 ? "walk" : "seats";
  return rooms.filter((r) => r.seats >= group).sort((a, b) => a[by] - b[by])[0];
}

export const mondays = [
  { booked: 6, came: 5 },
  { booked: 9, came: 8 },
  { booked: 10, came: 4 },
  { booked: 12, came: 9 },
  { booked: 15, came: 13 },
];
export function forecast(k: number) {
  const distance = (day: (typeof mondays)[number]) => Math.abs(day.booked - 10);
  const nearby = [...mondays]
    .sort((a, b) => distance(a) - distance(b))
    .slice(0, k);
  const total = nearby.reduce((sum, day) => sum + day.came, 0);
  return { nearby, total, estimate: total / k };
}
export const weights = [-1, 0, 1, -1, 0, 1, -1, 0, 1];
export function edge(choice: number) {
  const pixels = weights.map((w) =>
    Number(choice === 2 || w === (choice === 0 ? 1 : -1)),
  );
  const sum = pixels.reduce((s, v, i) => s + v * weights[i], 0);
  return { pixels, sum, output: Math.max(0, sum) };
}
export function permissions(role: number, day: number) {
  return [role > 0 || day <= 7, role >= 1, role === 2, false];
}
export function attendance(b: number | null) {
  return b === null
    ? null
    : {
        total: 9 + b,
        pooled: ((9 + b) * 100) / 40,
        mean: (90 + (b * 100) / 30) / 2,
      };
}

export const arrivals = [12, 12, 8, 4, 2, 0];
export function queue(choice: number) {
  const secondWorker = [Infinity, 3, 1][choice];
  let backlog = 0;
  return arrivals.map((jobs, i) => {
    const capacity = i + 1 >= secondWorker ? 12 : 6;
    const before = backlog;
    const completed = Math.min(before + jobs, capacity);
    backlog = before + jobs - completed;
    return { jobs, capacity, before, completed, backlog };
  });
}
export const entries = [
  { action: "Created", destination: "North" },
  { action: "Collected", holder: "Courier" },
  { action: "Corrected", destination: "South" },
];
export function parcel(step: number) {
  return entries.slice(0, step + 1).reduce(
    (state, entry) => ({
      holder: entry.holder ?? state.holder,
      destination: entry.destination ?? state.destination,
    }),
    { holder: "Warehouse", destination: "North" },
  );
}
