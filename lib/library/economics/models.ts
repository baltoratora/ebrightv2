// Each scenario lives next to its assumptions. All amounts are illustrative.
export type Control = {
  label: string;
  min: number;
  max: number;
  step: number;
  initial: number;
  unit: string;
};
export type Point = [number, number];
export type Plot = {
  x: string;
  y: string;
  xmax: number;
  ymax: number;
  lines: { name: string; points: Point[] }[];
  points?: Point[];
  guide?: number;
};
export type Result = {
  rows: [string, number, string][];
  note: string;
  plot?: Plot;
};
export type Model = {
  title: string;
  controls: Control[];
  options?: string[];
  run: (value: number, second: number, option: number) => Result;
};
function range(
  label: string,
  min: number,
  max: number,
  step: number,
  initial: number,
  unit = "",
): Control {
  return { label, min, max, step, initial, unit };
}
const decimals = new Intl.NumberFormat("en-GB", { maximumFractionDigits: 2 });
export function format(value: number, unit = "") {
  const rounded = Math.abs(value) < 0.000001 ? 0 : value;
  const n = decimals.format(rounded);
  if (unit === "RM")
    return rounded < 0 ? "−RM" + decimals.format(-rounded) : "RM" + n;
  return n + (rounded === 1 && unit.endsWith("s") ? unit.slice(0, -1) : unit);
}
const money = (n: number) => format(n, "RM");
const percent = (n: number) => format(n, "%");

export function breakfast(price: number, scenario: number) {
  const extra = scenario === 1 ? 20 : 0;
  const lost = scenario === 2 ? 20 : 0;
  const demand = 100 + extra - 10 * price;
  const supply = Math.max(0, 10 * price - lost);
  const clearing = (100 + extra + lost) / 20;
  return { demand, supply, clearing, extra, lost };
}
export function basket(rate: number, year: number) {
  return 100 * (1 + rate / 100) ** year;
}
export function distribution(transfer: number) {
  const incomes = [1000 + transfer, 2000, 3000, 4000, 10000 - transfer];
  const points: Point[] = [[0, 0]];
  let sum = 0;
  for (const income of incomes) {
    sum += income;
    points.push([points.length * 20, sum / 200]);
  }
  // Each trapezoid spans one fifth of the population. Shares are in percent.
  const gini =
    1 - points.slice(1).reduce((s, p, i) => s + p[1] + points[i][1], 0) / 500;
  return { points, gini };
}

export const models: Record<string, Model> = {
  "2.1.5": {
    title: "Three rounds of lost receipts",
    controls: [range("Share spent locally", 0, 100, 5, 50, "%")],
    run: (share) => {
      const second = (1000 * share) / 100,
        third = (second * share) / 100;
      return {
        rows: [
          ["Second round", second, "RM"],
          ["Third round", third, "RM"],
          ["Three rounds together", 1000 + second + third, "RM"],
        ],
        note:
          "Start with RM1,000. For each following round, multiply the previous loss by " +
          percent(share) +
          ".",
      };
    },
  },
  "2.2.5": {
    title: "The breakfast market",
    controls: [range("Price per packet", 1, 9, 1, 4, "RM")],
    options: ["Usual morning", "Busier morning", "Supply disruption"],
    run: (price, _, scenario) => {
      const { demand, supply, extra, lost, clearing } = breakfast(
        price,
        scenario,
      );
      const gap = demand - supply;
      return {
        rows: [
          ["Wanted", demand, ""],
          ["Offered", supply, ""],
          [
            gap > 0 ? "Shortage" : gap < 0 ? "Surplus" : "Gap",
            Math.abs(gap),
            "",
          ],
        ],
        note:
          gap === 0
            ? "The market clears at " +
              money(clearing) +
              " for " +
              supply +
              " packets. Try the other mornings at this price."
            : gap > 0
              ? "Buyers want more than is available. Try moving the price up."
              : "Sellers offer more than buyers want. Try moving the price down.",
        plot: {
          x: "Packets",
          y: "Price (RM)",
          xmax: 120,
          ymax: 10,
          guide: price,
          points: [
            [demand, price],
            [supply, price],
          ],
          lines: [
            {
              name: "Demand",
              points: [
                [extra, 10],
                [100 + extra, 0],
              ],
            },
            {
              name: "Supply",
              points: [
                [0, 0],
                [0, lost / 10],
                [100 - lost, 10],
              ],
            },
          ],
        },
      };
    },
  },
  "2.3.5": {
    title: "A basket starting at RM100",
    controls: [
      range("Annual price change", -10, 20, 1, 5, "%"),
      range("Years", 1, 10, 1, 5),
    ],
    run: (rate, years) => {
      const bill = basket(rate, years);
      const points: Point[] = Array.from({ length: years + 1 }, (_, i) => [
        i,
        basket(rate, i),
      ]);
      return {
        rows: [
          ["Basket cost", bill, "RM"],
          ["Total price change", bill - 100, "%"],
          ["Share RM100 buys", 10000 / bill, "%"],
        ],
        note:
          "Each year the previous cost is multiplied by " +
          format(1 + rate / 100) +
          ". The dotted line marks the starting cost.",
        plot: {
          x: "Year",
          y: "Cost (RM)",
          xmax: years,
          ymax: Math.max(120, Math.ceil(bill / 20) * 20),
          guide: 100,
          points,
          lines: [{ name: "Basket cost", points }],
        },
      };
    },
  },
  "2.4.5": {
    title: "RM100 today or RM121 later?",
    controls: [range("Annual comparison rate", 0, 20, 1, 8, "%")],
    run: (rate) => {
      const factor = (1 + rate / 100) ** 2;
      return {
        rows: [
          ["RM100 after two years", 100 * factor, "RM"],
          ["RM121 in today’s terms", 121 / factor, "RM"],
        ],
        note:
          rate === 10
            ? "At 10% the two offers have equal value."
            : rate > 10
              ? "The RM100 alternative grows beyond RM121."
              : "The delayed payment has a present value above RM100.",
      };
    },
  },
  "2.5.5": {
    title: "Daily stall accounts",
    controls: [range("Cups sold", 10, 120, 5, 40)],
    run: (cups) => ({
      rows: [
        ["Revenue", 6 * cups, "RM"],
        ["Cost per cup", 3 + 120 / cups, "RM"],
        ["Daily profit", 3 * cups - 120, "RM"],
      ],
      note:
        cups === 40
          ? "The RM120 contribution exactly covers the stall fee."
          : "Each extra cup adds RM3 to the result after ingredients. " +
            (cups < 40
              ? "The stall still runs at a loss."
              : "The stall has passed break-even."),
    }),
  },
  "2.6.5": {
    title: "Where RM20,000 goes",
    controls: [range("Households spend locally", 0, 100, 5, 60, "%")],
    run: (share) => ({
      rows: [
        ["First purchases", share * 200, "RM"],
        ["Following purchases", share * 100, "RM"],
        ["Two rounds", share * 300, "RM"],
      ],
      note:
        money(20000 - share * 200) +
        " stays outside the first round of local purchases. The next round spends half the first round’s receipts.",
    }),
  },
  "2.7.5": {
    title: "One workshop, two measures",
    controls: [range("Price per stool", 30, 80, 1, 45, "RM")],
    run: (price) => ({
      rows: [
        ["Current prices", price * 110, "RM"],
        ["Last year’s prices", 5500, "RM"],
        ["Nominal growth", ((price * 110) / 5000 - 1) * 100, "%"],
      ],
      note: "Production rises by 10% at every price. Only the current valuation changes.",
    }),
  },
  "2.8.5": {
    title: "Returning to 100",
    controls: [range("Decline from peak", 0, 80, 5, 20, "%")],
    run: (fall) => ({
      rows: [
        ["Trough", 100 - fall, ""],
        ["After an equal % rise", (100 - fall) * (1 + fall / 100), ""],
        ["Growth needed", (100 * fall) / (100 - fall), "%"],
      ],
      note:
        "Divide the missing " +
        fall +
        " points by the trough of " +
        (100 - fall) +
        " to find the recovery rate.",
    }),
  },
  "2.9.5": {
    title: "Five households share RM20,000",
    controls: [range("Transfer to the lowest income", 0, 1000, 50, 500, "RM")],
    run: (amount) => {
      const { points, gini } = distribution(amount);
      return {
        rows: [
          ["Lowest two households", points[2][1], "%"],
          ["Mean income", 4000, "RM"],
          ["Gini (0–100 scale)", gini * 100, ""],
        ],
        note:
          "The lowest household now has " +
          money(1000 + amount) +
          " and the highest has " +
          money(10000 - amount) +
          ". The total stays fixed.",
        plot: {
          x: "Households (%)",
          y: "Income (%)",
          xmax: 100,
          ymax: 100,
          lines: [
            { name: "Lorenz curve", points },
            {
              name: "Equality",
              points: [
                [0, 0],
                [100, 100],
              ],
            },
          ],
          points,
        },
      };
    },
  },
  "2.10.5": {
    title: "Two export shipments",
    controls: [range("Assembly contribution", 0, 600, 25, 200, "RM")],
    run: (added) => ({
      rows: [
        ["Parts exported", 400, "RM"],
        ["Final unit exported", 400 + added, "RM"],
        ["Combined exports", 800 + added, "RM"],
      ],
      note:
        "The stages add " +
        money(400 + added) +
        " in total. The parts cross two borders, so recorded shipments exceed that total by RM400.",
    }),
  },
  "2.11.5": {
    title: "The last bus home",
    controls: [range("Passengers", 1, 40, 1, 20)],
    run: (n) => ({
      rows: [
        ["Fares", 3 * n, "RM"],
        ["Public contribution", 120 - 3 * n, "RM"],
        ["Operating cost per rider", 120 / n, "RM"],
      ],
      note:
        n === 40
          ? "All seats are taken. Fares cover the trip."
          : "Each additional passenger reduces the funding gap by RM3 until the bus is full.",
    }),
  },
  "2.12.5": {
    title: "The lunch rush",
    controls: [range("Extra bookings", 0, 80, 1, 30)],
    run: (n) => ({
      rows: [
        ["Meals served", Math.min(100, 65 + n), ""],
        ["Unused slots", Math.max(0, 35 - n), ""],
        ["Unmet orders", Math.max(0, n - 35), ""],
      ],
      note:
        n >= 35
          ? "The kitchen is full. Serving another meal requires a change in capacity."
          : "Each new order still adds one meal to output.",
    }),
  },

  "2.13.5": {
    title: "Digital copies out of 100",
    controls: [range("Members keeping the preset", 0, 100, 2, 40)],
    run: (n) => ({
      rows: [
        ["Digital by default", 50 + n / 2, ""],
        ["Print by default", 50 - n / 2, ""],
        ["Gap", n, " percentage points"],
      ],
      note:
        "Of the " +
        (100 - n) +
        " active choosers, " +
        (100 - n) / 2 +
        " choose digital either way.",
    }),
  },
  "2.14.5": {
    title: "Where will your friend go?",
    controls: [range("Chance of the tower", 0, 100, 1, 40, "%")],
    run: (p) => ({
      rows: [
        ["Tower", p * 0.04, " points"],
        ["North gate", (100 - p) * 0.03, " points"],
      ],
      note:
        (p * 7 > 300 ? "The tower" : "The gate") +
        " has the higher expected score. Your friend has a " +
        percent(100 - p) +
        " chance of choosing the gate.",
    }),
  },
  "2.15.5": {
    title: "The ferry’s single fare",
    controls: [range("Price per crossing", 1, 10, 1, 5, "RM")],
    run: (price) => {
      const riders = 100 - 10 * price;
      return {
        rows: [
          ["Passengers", riders, ""],
          ["Revenue", price * riders, "RM"],
          ["Profit", (price - 2) * riders - 80, "RM"],
        ],
        note:
          "The trip costs " +
          money(80 + 2 * riders) +
          " including the RM80 fixed cost. Compare fares of RM5 and RM6.",
      };
    },
  },
  "2.16.5": {
    title: "A 6% pay rise",
    controls: [range("Basket price change", -5, 20, 1, 6, "%")],
    run: (p) => ({
      rows: [
        ["New basket cost", 100 + p, "RM"],
        ["Baskets affordable", 3180 / (100 + p), ""],
        ["Real pay change", (106 / (100 + p) - 1) * 100, "%"],
      ],
      note:
        p === 6
          ? "Pay and prices rise together. You can still buy 30 baskets."
          : "With RM3,180 you can now buy " +
            (p > 6 ? "fewer" : "more") +
            " than the original 30 baskets.",
    }),
  },
  "2.17.5": {
    title: "Pay after travel",
    controls: [range("Total travel time", 0, 4, 0.25, 1, " hours")],
    run: (h) => ({
      rows: [
        ["Time committed", 8 + h, " hours"],
        ["After fare", 90, "RM"],
        ["Per hour committed", 90 / (8 + h), "RM"],
      ],
      note:
        "The paid rate stays at RM12 an hour. After travel the comparison divides RM90 by " +
        format(8 + h) +
        " hours.",
    }),
  },
  "2.18.5": {
    title: "A more reliable connection",
    controls: [range("Service days out of 180", 0, 180, 5, 120)],
    run: (n) => ({
      rows: [
        ["Share of days served", (n / 180) * 100, "%"],
        ["Hours saved per pupil", n / 2, ""],
        ["Total pupil-hours saved", 30 * n, ""],
      ],
      note:
        "Each service day saves half an hour for each of 60 pupils. There are " +
        (180 - n) +
        " days with no saving.",
    }),
  },
  "2.19.5": {
    title: "Choose the settlement rate",
    controls: [range("Ringgit per foreign unit", 3, 6, 0.1, 4, "RM")],
    run: (r) => ({
      rows: [
        ["Foreign invoice · publisher pays", 1000 * r, "RM"],
        ["Ringgit invoice · printer receives", 4000 / r, " units"],
      ],
      note:
        r === 4
          ? "The two contracts are equivalent at this rate."
          : "With the foreign invoice, the publisher pays " +
            money(Math.abs(1000 * r - 4000)) +
            (r > 4 ? " more" : " less") +
            " than the RM4,000 contract.",
    }),
  },
  "2.20.5": {
    title: "Who was missing?",
    controls: [
      range("Informal jobs among 40 additional workers", 0, 40, 1, 30),
    ],
    run: (n) => ({
      rows: [
        ["Register only", 12.5, "%"],
        ["Town-wide share", (20 + n) / 2, "%"],
        ["Informal jobs in town", 20 + n, ""],
      ],
      note:
        "The narrow list counts 20 out of 160. The wider survey counts " +
        (20 + n) +
        " out of 200.",
    }),
  },
  "2.21.5": {
    title: "Spend up to RM24",
    controls: [range("Bowls at RM6 each", 0, 4, 1, 2)],
    options: ["RM3 per drink", "RM4 per drink"],
    run: (n, _, choice) => {
      const cash = 24 - 6 * n,
        price = 3 + choice;
      return {
        rows: [
          ["Whole drinks", Math.floor(cash / price), ""],
          ["Total spent", 24 - (cash % price), "RM"],
          ["Cash left", cash % price, "RM"],
        ],
        note:
          money(cash) +
          " remains after buying noodles. Each whole drink costs " +
          money(price) +
          ".",
      };
    },
  },
  "2.22.5": {
    title: "One more hour of trading",
    controls: [range("Cost to neighbours", 0, 180, 5, 60, "RM")],
    run: (cost) => ({
      rows: [
        ["Gain to participants", 90, "RM"],
        ["Net effect on everyone", 90 - cost, "RM"],
      ],
      note:
        cost === 90
          ? "The gains and outside costs balance."
          : cost > 90
            ? "The outside cost exceeds the gain from the extra hour."
            : "There is a combined gain. Residents still bear " +
              money(cost) +
              " of the cost.",
    }),
  },
  "2.23.5": {
    title: "A workshop with ten hours",
    controls: [range("Posters", 0, 10, 1, 7)],
    options: ["Two-hour binding", "One-hour binding"],
    run: (n, _, choice) => {
      const hours = 2 - choice,
        whole = Math.floor((10 - n) / hours);
      return {
        rows: [
          ["Posters", n, ""],
          ["Whole programmes", whole, ""],
          ["Unused time", (10 - n) % hours, " hours"],
        ],
        note:
          "Time left for binding after posters is " +
          format(10 - n, " hours") +
          ". The dot counts only finished items.",
        plot: {
          x: "Posters",
          y: "Programmes",
          xmax: 10,
          ymax: 10,
          lines: [
            {
              name: "Production frontier",
              points: [
                [0, 10 / hours],
                [10, 0],
              ],
            },
          ],
          points: [[n, whole]],
        },
      };
    },
  },
};
