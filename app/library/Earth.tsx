import type { ReactNode } from "react";
import { ModelLab, Plot, type VisualProps } from "./ModelLab";
import type { Activity } from "@/lib/library/earth";
import * as model from "@/lib/library/earth/models";

const sea = "#26748a",
  sky = "#c4e2e6",
  dark = "#41362a",
  rust = "#984329",
  green = "#286449",
  grass = "#c7d9af",
  sand = "#efd397",
  paper = "#fff9e9";
const sign = (n: number) => (n > 0 ? "+" + n : String(n));
const fmt = (n: number) => n.toLocaleString("en-GB");

function Diagram({
  description,
  result,
  children,
}: {
  description: string;
  result: string;
  children: ReactNode;
}) {
  return (
    <>
      <Plot label={description} height={168}>
        {children}
      </Plot>
      <b>{result}</b>
    </>
  );
}

function Arrow({
  x,
  end,
  y,
  colour = dark,
}: {
  x: number;
  end: number;
  y: number;
  colour?: string;
}) {
  if (x === end) return null;
  const back = end - Math.sign(end - x) * 9;
  return (
    <g
      stroke={colour}
      strokeWidth={3}
      fill="none"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path
        d={`M${x} ${y} H${end} M${back} ${y - 6} L${end} ${y} L${back} ${y + 6}`}
      />
    </g>
  );
}

function Bars({
  rows,
  max,
  unit,
  caption,
}: {
  rows: [string, number, string][];
  max: number;
  unit: string;
  caption: string;
}) {
  return (
    <Diagram
      description={rows
        .map(([name, v]) => name + " " + fmt(v) + unit)
        .join(", ")}
      result={caption}
    >
      {rows.map(([name, v, fill], i) => (
        <g key={name} transform={`translate(16 ${16 + i * 50})`}>
          <text x={0} y={13} textAnchor="start">
            {name}
          </text>
          <text x={288} y={13} textAnchor="end">
            {fmt(v)}
            {unit}
          </text>
          <rect y={21} width={288} height={12} rx={3} fill="#eaddc4" />
          <rect y={21} width={(288 * v) / max} height={12} rx={3} fill={fill} />
        </g>
      ))}
    </Diagram>
  );
}

function Crystals({ choice }: VisualProps) {
  const size = choice === 0 ? 40 : 10;
  const colours = ["#b66b59", "#e8bc99", "#63636a", "#eadbc1", "#99b3ab"];
  return (
    <Diagram
      description="Equal areas of an illustrative rock slice. Dark outlines separate neighbouring grains."
      result={
        ["Coarse grains", "Fine grains", "Large crystals in fine groundmass"][
          choice
        ]
      }
    >
      {Array.from({ length: (320 / size) * Math.ceil(168 / size) }, (_, i) => {
        const col = i % (320 / size),
          row = Math.floor(i / (320 / size));
        const corner = (a: number, b: number) => {
          const d = Math.sin(a * 123 + b * 456);
          return [
            (a + 0.22 * d) * size,
            (b + 0.19 * Math.cos(a * 7 + b * 31)) * size,
          ].join(",");
        };
        return (
          <polygon
            key={i}
            points={[
              corner(col, row),
              corner(col + 1, row),
              corner(col + 1, row + 1),
              corner(col, row + 1),
            ].join(" ")}
            fill={colours[(13 * i + row * 7 + Math.floor(i / 3)) % 5]}
            stroke={dark}
            strokeWidth={0.6}
          />
        );
      })}
      {choice === 2 &&
        [
          [48, 66, 25],
          [120, 122, 68],
          [175, 50, -16],
          [258, 93, 30],
        ].map(([x, y, a]) => (
          <path
            key={x}
            transform={`translate(${x} ${y}) rotate(${a})`}
            d="M-30 -12 L-15 -21 L31 -16 L27 14 L-28 20Z"
            fill={paper}
            stroke={dark}
            strokeWidth={2}
          />
        ))}
    </Diagram>
  );
}

function Cliff({ choice }: VisualProps) {
  return (
    <Diagram
      description="A cross-section of three sedimentary beds through time. A red layer eventually covers the eroded edges."
      result={
        [
          "Oldest bed at the base",
          "The same three beds tilt together",
          "An angular unconformity",
        ][choice]
      }
    >
      <rect width={320} height={168} fill={sky} />
      <g transform={choice ? "rotate(-21 160 88)" : undefined} stroke={dark}>
        {["#e1be89", "#b48a61", "#8c6d51"].map((fill, i) => (
          <g key={fill}>
            <rect
              x={-50}
              y={41 + i * 38}
              width={420}
              height={i === 2 ? 160 : 38}
              fill={fill}
            />
            <path
              d={`M-50 ${59 + i * 38}h420`}
              strokeDasharray="7 5"
              opacity=".45"
            />
          </g>
        ))}
      </g>
      {choice === 2 && (
        <>
          <path d="M0 0H320V104H0Z" fill={sky} />
          <path d="M0 42H320V104H0Z" fill={rust} />
          <path d="M0 104H320" stroke={dark} strokeWidth={3} />
          <text x={160} y={73} fill={paper}>
            Younger sandstone
          </text>
        </>
      )}
    </Diagram>
  );
}

function Soil({ choice, value }: VisualProps) {
  const { enters, runoff } = model.soil(choice, value);
  return (
    <Bars
      rows={[
        ["Rain on 1 m²", value, sea],
        ["Enters soil", enters, green],
        ["Surface runoff", runoff, rust],
      ]}
      max={60}
      unit=" L"
      caption={runoff ? runoff + " litres leave the plot" : "No surface runoff"}
    />
  );
}

function Ice({ choice }: VisualProps) {
  const { travel, front } = model.glacier(choice);
  const edge = 228 + front * 2;
  return (
    <Diagram
      description="A marker on the glacier moves right by 30 m. The dashed line marks the original ice front."
      result={`Marker +${travel} m · Front ${sign(front)} m`}
    >
      <path d="M0 42L320 127V168H0Z" fill="#b99970" />
      <path
        d={`M0 28 L128 44 Q${edge - 25} 52 ${edge} ${42 + (edge * 85) / 320} L0 42Z`}
        fill={sky}
        stroke={sea}
        strokeWidth={2}
      />
      <path
        d="M228 26V137"
        stroke={dark}
        strokeDasharray="5 3"
        strokeWidth={2}
      />
      <text x={228} y={19}>
        Old front
      </text>
      <text x={88} y={26}>
        Ice marker
      </text>
      <circle
        cx={58}
        cy={49}
        r={5}
        fill={paper}
        stroke={rust}
        strokeWidth={2}
      />
      <Arrow x={67} end={110} y={49} colour={rust} />
      <circle cx={118} cy={49} r={5} fill={rust} />
      <path
        d={`M${edge} ${42 + (edge * 85) / 320}V138`}
        stroke={sea}
        strokeWidth={3}
      />
      <text x={edge} y={154}>
        New front
      </text>
    </Diagram>
  );
}

function Breeze({ choice }: VisualProps) {
  const [water, land] = model.temperatures[choice];
  const direction = Math.sign(land - water);
  return (
    <Diagram
      description="Sea at left, land at right. Upper and surface winds run in opposite directions when surface temperatures differ."
      result={
        [
          "Onshore at the surface",
          "Offshore at the surface",
          "No local thermal breeze",
        ][choice]
      }
    >
      <rect y={112} width={160} height={56} fill={sea} />
      <path d="M160 112Q215 85 320 99V168H160Z" fill={grass} />
      <text x={80} y={145} fill={paper}>
        Sea · {water}°C
      </text>
      <text x={240} y={145}>
        Land · {land}°C
      </text>
      {direction !== 0 ? (
        <>
          <Arrow x={160 + direction * 92} end={160 - direction * 92} y={28} />
          <Arrow
            x={160 - direction * 92}
            end={160 + direction * 92}
            y={86}
            colour={sea}
          />
          <text x={160} y={62}>
            {direction > 0 ? "Air rises over land" : "Air rises over water"}
          </text>
        </>
      ) : (
        <text x={160} y={61}>
          Equal surface temperatures
        </text>
      )}
    </Diagram>
  );
}

function Rings({ choice }: VisualProps) {
  const matches = model.ringMatches(choice);
  return (
    <Diagram
      description="Upper bars are reference widths from 2000 to 2007. The lower bars show five timber rings. Crosses show mismatched widths."
      result={
        matches.filter(Boolean).length +
        " of 5 match · " +
        (2000 + choice) +
        "–" +
        (2004 + choice)
      }
    >
      {model.reference.map((width, i) => {
        const k = i - choice;
        return (
          <g key={i} transform={`translate(${27 + i * 38} 0)`}>
            <text fontSize={11} y={18}>
              {2000 + i}
            </text>
            <rect
              x={-12}
              width={24}
              y={74 - width * 12}
              height={width * 12}
              fill={green}
            />
            {k >= 0 && k < model.timber.length && (
              <>
                <rect
                  x={-12}
                  width={24}
                  y={82}
                  height={model.timber[k] * 12}
                  fill={matches[k] ? green : rust}
                />
                <text y={151} fontSize={16}>
                  {matches[k] ? "✓" : "×"}
                </text>
              </>
            )}
          </g>
        );
      })}
    </Diagram>
  );
}

function Carbon({ choice, value }: VisualProps) {
  const { respiration, change, stock } = model.carbon(choice, value);
  return (
    <Bars
      rows={[
        ["Plant uptake", 12, green],
        ["Respiration", respiration, rust],
        ["Stream export", value, sea],
      ]}
      max={16}
      unit=" t"
      caption={`Change ${sign(change)} t · End stock ${stock} t`}
    />
  );
}

function Beach({ choice }: VisualProps) {
  const { trapped, passed, downstream } = model.sand(choice);
  return (
    <Diagram
      description="Plan view, sand travels left to right. The groyne holds some material on the left. The next beach exports 70 cubic metres."
      result={`Left ${sign(trapped)} m³ · Right ${sign(downstream)} m³`}
    >
      <rect width={320} height={168} fill={sky} />
      <path
        d={`M0 100Q112 100 160 ${100 - trapped * 0.6}V${100 - downstream * 0.65}Q242 100 320 100V168H0Z`}
        fill={sand}
        stroke={sea}
      />
      <path d="M0 100H320" stroke={dark} strokeDasharray="5 4" />
      {choice > 0 && <path d="M160 44V149" strokeWidth={8} stroke={dark} />}
      <Arrow x={14} end={95} y={36} />
      <Arrow x={123} end={197} y={36} />
      <Arrow x={223} end={305} y={36} />
      <text x={55} y={20}>
        100 in
      </text>
      <text x={160} y={20}>
        {passed} pass
      </text>
      <text x={264} y={20}>
        70 out
      </text>
      <text x={78} y={150}>
        Updrift
      </text>
      <text x={244} y={150}>
        Downdrift
      </text>
    </Diagram>
  );
}

function Flood({ choice }: VisualProps) {
  const { cells, count, area } = model.floodMap(choice);
  const colour = {
    river: choice === 2 ? "#91aba9" : sea,
    new: choice === 2 ? rust : sea,
    dry: grass,
    unknown: paper,
  };
  return (
    <Diagram
      description="A six-column map of 30 m cells. The channel occupies four cells. Unknown cells are hatched and excluded from counts."
      result={`${count} ${choice === 2 ? "new" : "wet"} cells · ${fmt(area)} m²`}
    >
      {cells.map((type, i) => (
        <g
          key={i}
          transform={`translate(${62 + (i % 6) * 33} ${9 + Math.floor(i / 6) * 33})`}
        >
          <rect width={32} height={32} rx={2} fill={colour[type]} />
          {type === "unknown" && (
            <path
              d="M0 11L11 0M0 22L22 0M0 32L32 0M11 32L32 11M22 32L32 22"
              stroke={dark}
            />
          )}
          {type === "new" && choice === 2 && (
            <text x={16} y={21} fill={paper}>
              +
            </text>
          )}
        </g>
      ))}
      <text y={159} x={160}>
        {
          [
            "Blue · river",
            "Blue · wet      Hatched · unknown",
            "Red + · new water only",
          ][choice]
        }
      </text>
    </Diagram>
  );
}

function Craters({ choice }: VisualProps) {
  const { visible, a, b } = model.census(choice);
  return (
    <Diagram
      description="Window A covers 100 square kilometres, B covers 200. Dots are craters. A lava flow in the last scenario covers the right half of B."
      result={
        choice === 0
          ? `A · ${a} craters   B · ${visible.length} craters`
          : `A · ${a}   B · ${b} per 100 km²`
      }
    >
      <text x={55} y={23}>
        A · 100 km²
      </text>
      <text x={215} y={23}>
        B · 200 km²
      </text>
      {[model.craters, visible].map((points, i) => (
        <g key={i} transform={`translate(${5 + 110 * i} 35)`}>
          <rect
            width={100 * (1 + i)}
            height={100}
            fill="#ded2b9"
            stroke={dark}
          />
          {i === 1 && choice === 2 && (
            <>
              <rect x={100} width={100} height={100} fill="#565367" />
              <text x={150} y={55} fill={paper}>
                Lava
              </text>
            </>
          )}
          {points.map(([x, y], j) => (
            <circle
              key={j}
              cx={x}
              cy={y}
              r={4 + (j % 4)}
              fill="#ae9983"
              stroke={dark}
              strokeWidth={1.5}
            />
          ))}
          {i === 1 && choice !== 0 && (
            <path d="M100 0V100" stroke={dark} strokeDasharray="5 4" />
          )}
        </g>
      ))}
      <text x={160} y={156}>
        {choice === 0 ? "Total impacts" : "Density across each full window"}
      </text>
    </Diagram>
  );
}

function Valley({ choice }: VisualProps) {
  const homes = model.valley(choice);
  return (
    <Diagram
      description="A fixed blue floodplain crosses the map. Buildings with a cross lie inside it."
      result={`${homes.filter((h) => h.exposed).length} of ${homes.length} buildings exposed`}
    >
      <rect width={320} height={168} fill={grass} />
      <rect y={40} width={320} height={88} fill={sky} />
      <path
        d="M0 80C77 104 180 65 320 87"
        stroke={sea}
        fill="none"
        strokeWidth={9}
      />
      {homes.map(({ cell, exposed }) => (
        <g
          key={cell}
          transform={`translate(${35 + (cell % 6) * 50} ${21 + Math.floor(cell / 6) * 42})`}
        >
          <rect
            x={-11}
            y={-11}
            width={22}
            height={22}
            rx={2}
            stroke={dark}
            fill={exposed ? rust : paper}
          />
          {exposed && (
            <path d="M-6 -6L6 6M6 -6L-6 6" stroke={paper} strokeWidth={2.5} />
          )}
        </g>
      ))}
    </Diagram>
  );
}

function Drain({ choice, value }: VisualProps) {
  const { paved, prompt, remainder } = model.paving(choice, value);
  return (
    <Bars
      rows={[
        ["Rainfall", value * 20, sea],
        ["Quick drainage", prompt, rust],
        ["Other routes and storage", remainder, green],
      ]}
      max={20 * value}
      unit=" L"
      caption={fmt(paved) + " m² paved · " + fmt(prompt) + " L to drain"}
    />
  );
}

function Ridge({ choice, value }: VisualProps) {
  const { flank, separation } = model.spreading(choice, value);
  const boundaries = [0, 0.12, 0.41, 0.55, 0.86, 1];
  return (
    <Diagram
      description="Symmetric magnetic patterns on a fixed distance scale. Markers spread out from the central ridge."
      result={`${flank} km per flank · ${separation} km apart`}
    >
      <text x={160} y={21}>
        Ridge axis
      </text>
      <rect x={16} y={52} width={288} height={65} fill="#ece2cf" />
      {[-1, 1].map((d) => (
        <g key={d}>
          <g transform={`translate(160 52) scale(${d} 1)`}>
            {boundaries.slice(0, -1).map((at, i) => (
              <rect
                key={i}
                x={flank * at}
                width={flank * (boundaries[i + 1] - at)}
                height={65}
                fill={i % 2 ? sky : sea}
              />
            ))}
          </g>
          <Arrow x={160 + 7 * d} end={160 + 70 * d} y={37} />
          <path stroke={rust} strokeWidth={3} d={`M${160 + flank * d} 48v74`} />
        </g>
      ))}
      <path d="M160 28V123" stroke={dark} strokeWidth={2} />
      {[-120, -60, 0, 60, 120].map((k) => (
        <text key={k} x={160 + k} y={140}>
          {Math.abs(k)}
        </text>
      ))}
      <text x={160} y={160}>
        Distance from axis (km)
      </text>
    </Diagram>
  );
}

function Storms({ choice, value }: VisualProps) {
  const { first, second, available } = model.storms(choice, value);
  return (
    <Bars
      rows={[
        ["Each storm", value, sea],
        ["First runoff", first, green],
        ["Second runoff", second, rust],
      ]}
      max={60}
      unit=" mm"
      caption={`${available} mm free before the second storm`}
    />
  );
}

function Grain({ choice, value }: VisualProps) {
  const { seconds, distance } = model.settle(choice, value);
  const x = 28 + 2.64 * distance;
  return (
    <Diagram
      description="The grain starts at the top left and falls two metres as the current carries it to the right. Horizontal distances are in metres."
      result={`${seconds} seconds · ${distance} m downstream`}
    >
      <rect y={36} width={320} height={89} fill={sky} />
      <rect y={125} width={320} height={43} fill={sand} />
      <text x={160} y={23}>
        Current · {value} cm/s
      </text>
      <path
        d={`M28 36L${x} 125`}
        stroke={rust}
        strokeDasharray="5 3"
        strokeWidth={2.5}
      />
      <circle cx={28} cy={36} r={5} fill={paper} stroke={rust} />
      <circle cx={x} cy={125} r={6} fill={rust} />
      {[0, 25, 50, 75, 100].map((t) => (
        <text key={t} x={28 + 2.64 * t} y={150}>
          {t} m
        </text>
      ))}
    </Diagram>
  );
}

function Mix({ choice }: VisualProps) {
  const { rich, dilute, mass, concentration } = model.mixture(choice);
  return (
    <Diagram
      description="Ten one-litre samples. Dark blue represents the limestone tributary, light blue the more dilute stream."
      result={`${mass} mg ÷ 10 L = ${concentration} mg/L`}
    >
      <text x={160} y={25}>
        {rich} L at 50 mg/L + {dilute} L at 10 mg/L
      </text>
      {Array.from({ length: 10 }, (_, i) => (
        <rect
          key={i}
          x={16 + 29 * i}
          y={40}
          width={26}
          height={43}
          fill={i < rich ? sea : sky}
          stroke={sea}
          rx={3}
        />
      ))}
      <text x={160} y={109}>
        Calcium in the mixture (mg/L)
      </text>
      <path d="M32 131H288" stroke={dark} strokeWidth={2} />
      <circle cy={131} cx={32 + (concentration - 10) * 6.4} r={7} fill={rust} />
      {[10, 20, 30, 40, 50].map((n) => (
        <text key={n} x={32 + (n - 10) * 6.4} y={156}>
          {n}
        </text>
      ))}
    </Diagram>
  );
}

const diagrams = [
  Crystals,
  Cliff,
  Soil,
  Ice,
  Breeze,
  Rings,
  Carbon,
  Beach,
  Flood,
  Craters,
  Valley,
  Drain,
  Ridge,
  Storms,
  Grain,
  Mix,
];
export function EarthLab({ item }: { item: Activity }) {
  const chapter = Number(item.id.split(".")[1]);
  return (
    <ModelLab
      item={{ ...item, kind: item.kind + " · Illustrative model" }}
      volume="earth"
      control={model.controls[item.id]}
      Visual={diagrams[chapter - 1]}
    />
  );
}
