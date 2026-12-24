import { useState, type ReactNode } from "react";
import type { Activity } from "@/lib/library/science";
import {
  controls,
  inheritance,
  founders,
  speeds,
  rates,
  cardiacOutput,
  distance,
  carbon,
  response,
  balmer,
  energy,
  halfTimes,
  temperature,
  reference,
  doppler,
  weather,
} from "@/lib/library/science/models";
import { Switcher } from "./shared";
import { RangeControl } from "./RangeControl";

const teal = "#21665e",
  rust = "#933e29",
  gold = "#a57224",
  grid = "#b09b79";
function Plot({
  label,
  children,
  height = 154,
  night = false,
}: {
  label: string;
  children: ReactNode;
  height?: number;
  night?: boolean;
}) {
  return (
    <svg
      className={"science-plot" + (night ? " night" : "")}
      viewBox={"0 0 320 " + height}
      role="img"
      aria-label={label}
    >
      {children}
    </svg>
  );
}

function Flower({ white }: { white: boolean }) {
  return (
    <svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true">
      <path
        d="M20 16V39M20 37Q10 36 6 27Q16 27 20 37M20 33Q23 23 34 23Q31 30 20 33"
        fill={teal}
        stroke={teal}
        strokeWidth="1.4"
      />
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse
          key={a}
          cx={20}
          cy={8}
          rx={6.2}
          ry={7}
          transform={"rotate(" + a + " 20 15)"}
          fill={white ? "#fffef5" : "#905ba7"}
          stroke={white ? "#97856b" : "#653570"}
        />
      ))}
      <circle cx={20} cy={15} r={4} fill="#fed675" stroke={gold} />
    </svg>
  );
}

function Cross({ parent }: { parent: string }) {
  const { rows, columns, cells, violet, white } = inheritance(parent);
  return (
    <>
      <table
        className="punnett"
        aria-label={"Possible offspring of Vv and " + parent}
      >
        <thead>
          <tr>
            <td>×</td>
            {columns.map((c, i) => (
              <th key={i} scope="col">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r}>
              <th scope="row">{r}</th>
              {columns.map((_, j) => {
                const pair = cells[2 * i + j];
                return (
                  <td key={j}>
                    <div>
                      <Flower white={pair === "vv"} />
                      {pair}
                    </div>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <b>
        {violet * 25}% violet · {white * 25}% white
      </b>
    </>
  );
}

function Seeds({ n }: { n: number }) {
  const { counts, total, oneType } = founders(n);
  const max = Math.max(...counts),
    w = 276 / counts.length;
  return (
    <>
      <Plot
        label={
          "Arrangements for zero to " +
          n +
          " striped seeds, in order: " +
          counts.join(", ")
        }
        height={178}
      >
        <text x={160} y={19}>
          Number of arrangements
        </text>
        {counts.map((v, i) => {
          const h = (v * 78) / max,
            x = 22 + w * (i + 0.5),
            edge = i === 0 || i === n;
          return (
            <g key={i}>
              <rect
                x={x - w * 0.34}
                y={122 - h}
                width={w * 0.68}
                height={h}
                fill={edge ? rust : teal}
                rx={1}
              />
              <text x={x} y={114 - h}>
                {v}
              </text>
              <text x={x} y={141}>
                {i}
              </text>
            </g>
          );
        })}
        <path d="M20 123H300" stroke={grid} />
        <text x={160} y={165}>
          Striped seeds
        </text>
      </Plot>
      <b>
        One type only · 2 of {total} ({Number((oneType * 100).toFixed(2))}%)
      </b>
    </>
  );
}

function Ball({ speed, age }: { speed: number; age: number }) {
  const d = distance(speed, age);
  const x = 32 + 128 * d;
  return (
    <>
      <Plot
        label={
          "Ball moved " + d.toFixed(2) + " metres from its earlier position."
        }
        height={118}
      >
        <path d="M32 61H288" stroke={grid} strokeWidth={2} />
        <path
          d={"M32 61H" + x}
          stroke={teal}
          strokeDasharray="5 3"
          strokeWidth={3}
        />
        <circle
          cx={32}
          cy={46}
          r={14}
          fill="none"
          stroke={rust}
          strokeWidth={2}
          strokeDasharray="3 2"
        />
        <circle cx={x} cy={46} r={13} fill={teal} />
        <path
          d={"M" + (x - 8) + " 44q4 -8 12 -6"}
          stroke="#b9e1cd"
          strokeWidth={3}
          fill="none"
          strokeLinecap="round"
        />
        {[0, 0.5, 1, 1.5, 2].map((v) => (
          <g key={v}>
            <path d={"M" + (32 + 128 * v) + " 61v7"} stroke={grid} />
            <text x={32 + 128 * v} y={87}>
              {v}
            </text>
          </g>
        ))}
        <text x={160} y={107}>
          Distance in metres
        </text>
      </Plot>
      <b>
        {speed} m/s × {(age / 1000).toFixed(2)} s = {d.toFixed(2)} m
      </b>
    </>
  );
}

function Pump({ rate, volume }: { rate: number; volume: number }) {
  const flow = cardiacOutput(rate, volume);
  return (
    <>
      <Plot
        label={
          rate +
          " beats per minute moving " +
          volume +
          " mL each. Output " +
          flow +
          " litres per minute."
        }
        height={136}
      >
        <text x={160} y={18}>
          Each block represents one litre
        </text>
        {Array.from({ length: 14 }, (_, i) => {
          const x = 21 + (i % 7) * 40,
            y = 31 + Math.floor(i / 7) * 48,
            h = Math.max(0, Math.min(1, flow - i)) * 39;
          return (
            <g key={i}>
              <rect
                x={x}
                y={y}
                width={34}
                height={39}
                fill="#fdf7e9"
                stroke={grid}
                rx={4}
              />
              <rect
                x={x + 2}
                y={y + 39 - h}
                width={30}
                height={h}
                rx={2}
                fill={rust}
              />
            </g>
          );
        })}
      </Plot>
      <b>
        {rate} × {volume} mL = {Number(flow.toFixed(2))} L per minute
      </b>
    </>
  );
}

function Carbon({ step }: { step: number }) {
  const values = carbon[step];
  const labels = ["Litter", "Soil and life", "Air"];
  return (
    <>
      <Plot
        label={values.map((n, i) => labels[i] + " " + n).join(", ")}
        height={159}
      >
        {values.map((v, i) => {
          const start = values.slice(0, i).reduce((a, b) => a + b, 0),
            colour = [gold, teal, rust][i];
          return (
            <g key={i}>
              {v > 0 && (
                <circle
                  cx="80"
                  cy="80"
                  r="56"
                  strokeWidth="19"
                  fill="none"
                  stroke={colour}
                  pathLength="100"
                  strokeDasharray={v + " " + (100 - v)}
                  strokeDashoffset={-start}
                  transform="rotate(-90 80 80)"
                />
              )}
              <rect
                x={160}
                y={34 + i * 39}
                width={10}
                height={10}
                rx={2}
                fill={colour}
              />
              <text x={179} y={44 + i * 39} textAnchor="start">
                {labels[i]}
              </text>
              <text x={300} y={44 + i * 39} textAnchor="end">
                {v}
              </text>
            </g>
          );
        })}
        <text x={80} y={80} fontSize={22}>
          100
        </text>
        <text x={80} y={99}>
          units
        </text>
      </Plot>
      <b>
        {values[0] + values[1]} units remain in the leaf, organisms or soil.
      </b>
    </>
  );
}

function Memory({ step }: { step: number }) {
  const i = response.observations[step];
  return (
    <>
      <Plot
        label="Schematic antibody signal. The recall curve rises earlier and higher. Both decline after the peak."
        height={181}
      >
        <text x={160} y={19}>
          Relative antibody signal
        </text>
        <path d="M23 32V142H300" stroke={grid} fill="none" strokeWidth={1.6} />
        <path
          d={"M" + (24 + 22.8 * i) + " 30v112"}
          stroke={grid}
          strokeDasharray="4 4"
        />
        {[response.first, response.recall].map((series, j) => (
          <g key={j} stroke={j ? rust : teal} fill="none" strokeWidth={3}>
            <polyline
              points={series
                .map((v, k) => 24 + 22.8 * k + "," + (142 - v * 1.08))
                .join(" ")}
              strokeDasharray={j ? "" : "6 3"}
            />
            <circle
              cx={24 + 22.8 * i}
              cy={142 - series[i] * 1.08}
              r={5}
              fill="#fffaef"
            />
          </g>
        ))}
        <text x={160} y={165}>
          Time since encounter →
        </text>
      </Plot>
      <div className="science-key">
        <span>First · {response.first[i]}</span>
        <span>Recall · {response.recall[i]}</span>
      </div>
      <small>Illustrative units, with a shared scale.</small>
    </>
  );
}

function Hydrogen({ step }: { step: number }) {
  const line = balmer[step];
  const y = (n: number) => 20 - energy(n) * 24;
  const at = (nm: number) => 22 + ((nm - 400) * 276) / 300;
  const gap = energy(line.n) - energy(2);
  return (
    <>
      <Plot
        night
        label={
          "Transition from " +
          line.n +
          " to 2 emitting " +
          line.nm +
          " nanometres."
        }
        height={200}
      >
        <text x="22" y="18" textAnchor="start">
          Energy levels
        </text>
        {[2, 3, 4, 5, 6].map((n) => (
          <path
            key={n}
            d={"M150 " + y(n) + "H298"}
            stroke={n === line.n || n === 2 ? "#ffe0a6" : "#857c70"}
            strokeWidth={n === line.n ? 2 : 1}
          />
        ))}
        <text x={22} y={y(line.n) + 6} textAnchor="start">
          n = {line.n}
        </text>
        <text x={22} y={y(2) + 4} textAnchor="start">
          n = 2
        </text>
        <path
          d={"M222 " + y(line.n) + "V99m-6 -7l6 7 6 -7"}
          stroke={line.colour}
          strokeWidth={3.5}
          fill="none"
        />
        <rect x={22} y={123} width={276} height={34} fill="#050918" rx={3} />
        <rect
          x={at(line.nm) - 5}
          y={123}
          width={10}
          height={34}
          fill={line.colour}
          opacity=".23"
        />
        <rect
          x={at(line.nm) - 1.6}
          y={123}
          width={3.2}
          height={34}
          fill={line.colour}
        />
        {[400, 500, 600, 700].map((v) => (
          <text key={v} x={at(v)} y={175}>
            {v}
          </text>
        ))}
        <text x={160} y={193}>
          Wavelength in nm
        </text>
      </Plot>
      <b>
        {line.name} · {line.nm.toFixed(1)} nm · {gap.toFixed(2)} eV
      </b>
    </>
  );
}

function Cooling({ half, minutes }: { half: number; minutes: number }) {
  const x = (t: number) => 42 + 4.25 * t;
  const y = (v: number) => 138 - (v - 25) * 1.8;
  const now = temperature(half, minutes);
  return (
    <>
      <Plot
        height={184}
        label={
          "Tea at " +
          now.toFixed(1) +
          " degrees Celsius after " +
          minutes +
          " minutes. Room held at 25 degrees."
        }
      >
        {[25, 45, 65, 85].map((t) => (
          <g key={t}>
            <path
              d={"M42 " + y(t) + "H297"}
              stroke={t === 25 ? teal : grid}
              strokeDasharray={t === 25 ? "5 3" : "2 4"}
              strokeWidth={t === 25 ? 2 : 1}
            />
            <text x={24} y={y(t) + 5}>
              {t}°
            </text>
          </g>
        ))}
        {[0, 15, 30, 45, 60].map((t) => (
          <text key={t} x={x(t)} y={157}>
            {t}
          </text>
        ))}
        <text x={168} y={177}>
          Minutes
        </text>
        <path
          d={"M" + x(minutes) + " " + y(now) + "V138"}
          stroke={rust}
          strokeDasharray="3 3"
        />
        <polyline
          points={Array.from(
            { length: 61 },
            (_, t) => x(t) + "," + y(temperature(half, t)),
          ).join(" ")}
          fill="none"
          stroke={rust}
          strokeWidth={3}
        />
        <circle
          cx={x(minutes)}
          cy={y(now)}
          r={5}
          fill="#fff6e4"
          stroke={rust}
          strokeWidth={3}
        />
      </Plot>
      <b>Tea {now.toFixed(1)} °C · Room 25 °C</b>
    </>
  );
}

function Doppler({ velocity }: { velocity: number }) {
  const observed = doppler(velocity);
  const offset = observed - reference;
  return (
    <>
      <Plot
        night
        height={175}
        label={
          "Reference " +
          reference +
          " nm. Observed " +
          observed.toFixed(3) +
          " nm."
        }
      >
        {[0, offset].map((d, i) => (
          <g key={i}>
            <text x={22} y={22 + 60 * i} textAnchor="start">
              {i ? "Observed" : "Reference"}
            </text>
            <text x={298} y={22 + 60 * i} textAnchor="end">
              {(reference + d).toFixed(3)} nm
            </text>
            <rect
              x={22}
              y={31 + i * 60}
              width={276}
              height={30}
              rx={3}
              fill="#ee7054"
            />
            <rect
              x={157 + d * 190}
              y={31 + i * 60}
              width={6}
              height={30}
              fill="#151321"
            />
          </g>
        ))}
        <path d="M160 61V136" stroke="#ffe8c1" strokeDasharray="4 4" />
        <text x={22} y={151} textAnchor="start">
          ← Shorter
        </text>
        <text x={298} y={151} textAnchor="end">
          Longer →
        </text>
      </Plot>
      <b>
        {velocity === 0 ? "At rest" : velocity < 0 ? "Blueshift" : "Redshift"} ·{" "}
        {offset > 0 ? "+" : ""}
        {offset.toFixed(3)} nm
      </b>
    </>
  );
}

function Climate({ shift, threshold }: { shift: number; threshold: number }) {
  const { hot, total, bars } = weather(shift, threshold);
  const mark = 15 + 29 * (threshold - 29);
  return (
    <>
      <Plot
        height={196}
        label={
          hot +
          " of twenty days reach " +
          threshold +
          " degrees. " +
          bars
            .map((v) => v.degree + " degrees, " + v.count + " days")
            .join(". ")
        }
      >
        <text x={160} y={19}>
          Each square is one day
        </text>
        <path
          d={"M" + mark + " 32V149"}
          stroke={rust}
          strokeWidth={2}
          strokeDasharray="4 3"
        />
        {bars.map(({ degree, count }, i) => (
          <g key={degree}>
            {Array.from({ length: count }, (_, j) => (
              <rect
                key={j}
                x={19 + 29 * i}
                y={122 - 26 * j}
                width={21}
                height={21}
                rx={3}
                fill={degree >= threshold ? rust : teal}
              />
            ))}
            <text x={29 + 29 * i} y={162}>
              {degree}
            </text>
          </g>
        ))}
        <text x={160} y={184}>
          Daily high in °C
        </text>
      </Plot>
      <b>
        {hot} of {total} days at or above {threshold} °C · {hot * 5}%
      </b>
    </>
  );
}

function Molecule({ step }: { step: number }) {
  const name = ["Amylase", "Protease", "Lipase"][step];
  const target = ["starch", "protein", "fat"][step];
  const tint = [teal, rust, gold][step];
  return (
    <>
      <Plot
        height={169}
        label={
          name +
          " breaks a link in " +
          target +
          ". The lower drawing shows the separated pieces."
        }
      >
        {[false, true].map((cut, i) => (
          <g key={i} transform={"translate(0 " + i * 102 + ")"}>
            {step === 2 ? (
              <g strokeWidth={6} strokeLinecap="round" fill="none">
                <path d="M78 12V50" stroke={teal} />
                {[0, 1, 2].map((row) => (
                  <g
                    key={row}
                    transform={
                      "translate(" +
                      (row === 2 && cut ? 40 : 0) +
                      " " +
                      (12 + row * 19) +
                      ")"
                    }
                  >
                    {!(row === 2 && cut) && (
                      <path d="M78 0H101" stroke={grid} />
                    )}
                    <path
                      d="M101 0l15 -4 15 8 15 -8 15 8 15 -8 15 8 15 -8 15 8 15 -8"
                      stroke={gold}
                    />
                  </g>
                ))}
              </g>
            ) : (
              Array.from({ length: 8 }, (_, k) => {
                const x = 48 + k * 32 + (cut ? (k < 4 ? -14 : 14) : 0);
                return (
                  <g key={k} transform={"translate(" + x + " 32)"}>
                    {k !== 7 && !(cut && k === 3) && (
                      <path d="M0 0h32" strokeWidth={4} stroke={grid} />
                    )}
                    {step === 0 || k % 3 === 0 ? (
                      <circle r={11} fill={tint} />
                    ) : k % 3 === 1 ? (
                      <rect
                        x={-10}
                        y={-10}
                        width={20}
                        height={20}
                        rx={2}
                        fill={teal}
                      />
                    ) : (
                      <path d="M0 -13L13 0 0 13 -13 0Z" fill={gold} />
                    )}
                  </g>
                );
              })
            )}
          </g>
        ))}
        <path
          d="M160 60V98M154 92L160 98 166 92"
          stroke={rust}
          strokeWidth={2}
          fill="none"
        />
        <text x={178} y={84} textAnchor="start">
          {name}
        </text>
      </Plot>
      <b>
        {name} acts on {target}.
      </b>
    </>
  );
}

function Visual({
  id,
  choice,
  value,
  label,
}: {
  id: string;
  choice: number;
  value: number;
  label: string;
}) {
  switch (id) {
    case "7.1.5":
      return <Cross parent={label} />;
    case "7.2.5":
      return <Seeds n={[2, 4, 8][choice]} />;
    case "7.3.5":
      return <Ball speed={speeds[choice]} age={value} />;
    case "7.4.5":
      return <Pump rate={rates[choice]} volume={value} />;
    case "7.5.5":
      return <Carbon step={choice} />;
    case "7.6.5":
      return <Memory step={choice} />;
    case "7.7.5":
      return <Hydrogen step={choice} />;
    case "7.8.5":
      return <Cooling half={halfTimes[choice]} minutes={value} />;
    case "7.9.5":
      return <Doppler velocity={choice === 0 ? -value : value} />;
    case "7.10.5":
      return <Climate shift={choice} threshold={value} />;
    case "7.11.5":
      return <Molecule step={choice} />;
  }
}
export function ScienceLab({ item }: { item: Activity }) {
  const control = controls[item.id];
  const [choice, choose] = useState(0);
  const [value, setValue] = useState(control?.initial ?? 0);
  const selected = item.choices[choice];
  return (
    <figure className="comparison exercise geo-lab science-lab">
      <figcaption>
        <span className="exercise-label">{item.kind}</span>
        {item.question}
      </figcaption>
      <Switcher
        labels={item.choices.map((c) => c.label)}
        label={item.question}
        active={choice}
        choose={choose}
      />
      <div className="science-view" aria-live="polite" aria-atomic="true">
        <Visual
          id={item.id}
          choice={choice}
          label={selected.label}
          value={value}
        />
      </div>
      {control && (
        <RangeControl
          id="science-range"
          control={control}
          value={value}
          setValue={setValue}
        />
      )}
      <div className="science-note">{selected.result}</div>
    </figure>
  );
}
