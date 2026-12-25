import { useState, useEffect } from "react";
import { ModelLab, Plot, type VisualProps } from "./ModelLab";
import type { Activity } from "@/lib/library/technology";
import {
  attendance,
  binarySearch,
  bookings,
  cards,
  controls,
  edge,
  entries,
  forecast,
  journey,
  mondays,
  parcel,
  permissions,
  queue,
  roomFor,
  rooms,
  routes,
  targets,
  weights,
} from "@/lib/library/technology/models";
import { notices, verifyNotice } from "@/lib/library/technology/notices";

const teal = "#21665e",
  rust = "#923d28",
  ink = "#43301d",
  paper = "#fff9e9",
  gold = "#edcd87";
function Campus({ condition }: { condition: number }) {
  const result = journey(condition);
  return (
    <>
      <Plot
        height={184}
        label="Gate to hall. Stairs take 2 plus 2 minutes, lift takes 3 plus 4, outdoors takes 9. Dashed paths are unavailable."
      >
        {routes.map(({ name, times }, i) => {
          const y = [40, 144, 92][i],
            selected = name === result.name;
          return (
            <g key={name}>
              <path
                d={"M34 92 L136 " + y + " H184 L286 92"}
                stroke={selected ? teal : "#9d8968"}
                strokeWidth={selected ? 5 : 2}
                strokeDasharray={i < condition ? "5 5" : undefined}
                fill="none"
              />
              <rect
                x={123}
                y={y - 13}
                width={74}
                height="26"
                rx="13"
                fill={selected ? teal : paper}
                stroke={selected ? teal : "#9d8968"}
              />
              <text x="160" y={y + 5} fill={selected ? paper : ink}>
                {i === 2 ? "9 min" : name}
              </text>
              {i < 2 &&
                times.map((time, j) => (
                  <text key={j} x={j ? 239 : 81} y={i ? 142 : 52}>
                    {time} min
                  </text>
                ))}
              {i < condition && (
                <text x="160" y={i ? 177 : 18} fill={rust}>
                  {i ? "Lift closed" : "Stairs excluded"}
                </text>
              )}
            </g>
          );
        })}
        {[34, 286].map((x, i) => (
          <g key={x}>
            <circle
              cx={x}
              cy="92"
              r="8"
              fill={teal}
              stroke={paper}
              strokeWidth={2}
            />
            <text x={x} y="119">
              {i ? "Hall" : "Gate"}
            </text>
          </g>
        ))}
      </Plot>
      <b>
        {result.name} · {result.minutes} minutes
      </b>
    </>
  );
}

function Loop({ start, count }: { start: number; count: number }) {
  const history = bookings(start, count),
    last = history[count - 1];
  return (
    <>
      <div className="it-script">
        <code>if occupied &lt; 6</code>
        <code data-current={last.admitted}>　reserve one seat</code>
        <code>else</code>
        <code data-current={!last.admitted}>　join waiting list</code>
      </div>
      <ol className="it-trace">
        {history.map((h, i) => (
          <li key={i}>
            <span>
              #{i + 1} · {h.before} &lt; 6?
            </span>
            <strong data-denied={!h.admitted}>
              {h.admitted ? "Admit" : "Waitlist"}
            </strong>
          </li>
        ))}
      </ol>
      <b>
        {last.occupied} of 6 taken · {history.filter((h) => !h.admitted).length}{" "}
        waiting
      </b>
    </>
  );
}

function Lookup({ target }: { target: number }) {
  const { trace, found } = binarySearch(cards, target);
  const directions = trace.map(({ mid }, i) =>
    cards[mid] === target
      ? "Found"
      : i === trace.length - 1
        ? "No cards left"
        : cards[mid] > target
          ? "Keep left"
          : "Keep right",
  );
  return (
    <>
      <Plot
        height={trace.length * 71 + 8}
        label={trace
          .map(({ mid }, i) => "Check " + cards[mid] + ". " + directions[i])
          .join(". ")}
      >
        {trace.map(({ lo, hi, mid }, i) => (
          <g key={mid} transform={"translate(0 " + (i * 71 + 10) + ")"}>
            {cards.map((key, j) => {
              const out = j < lo || j > hi,
                active = j === mid;
              return (
                <g key={key} transform={"translate(" + (31 + j * 43) + " 0)"}>
                  <rect
                    x="-18"
                    y="0"
                    width="36"
                    height="32"
                    rx="5"
                    stroke={active ? ink : "#c5b595"}
                    strokeWidth={active ? 2 : 1}
                    fill={
                      active
                        ? target === key
                          ? teal
                          : gold
                        : out
                          ? "#ebe5d8"
                          : paper
                    }
                  />
                  <text
                    y="21"
                    fill={
                      active && target === key ? paper : out ? "#786f60" : ink
                    }
                    textDecoration={out ? "line-through" : undefined}
                  >
                    {key}
                  </text>
                </g>
              );
            })}
            <text x="160" y="53">
              {i + 1}.　{target}{" "}
              {target === cards[mid] ? "=" : target < cards[mid] ? "<" : ">"}{" "}
              {cards[mid]}　·　{directions[i]}
            </text>
          </g>
        ))}
      </Plot>
      <b>
        {target} {found ? "found" : "absent"} · {trace.length} comparisons
      </b>
    </>
  );
}

function Planner({ size, priority }: { size: number; priority: number }) {
  const best = roomFor(size, priority);
  return (
    <>
      <div className="it-rooms">
        {rooms.map((r) => (
          <div key={r.name} data-winner={best === r}>
            <div>
              <strong>
                {r.name} · {r.seats} seats
              </strong>
              <span>{r.walk} min</span>
            </div>
            <div className="it-places" aria-hidden="true">
              {Array.from({ length: r.seats }, (_, i) => (
                <i key={i} data-used={i < size} />
              ))}
            </div>
            <span>
              {r.seats < size
                ? size - r.seats + " short"
                : r.seats - size + " spare"}
            </span>
          </div>
        ))}
      </div>
      <b>
        {best
          ? best.name +
            " · " +
            best.walk +
            " min · " +
            (best.seats - size) +
            " spare"
          : "No room fits this group"}
      </b>
    </>
  );
}

function Neighbours({ k }: { k: number }) {
  const { nearby, total, estimate } = forecast(k);
  const y = (n: number) => 166 - n * 10,
    x = (n: number) => 47 + (n - 5) * 24;
  return (
    <>
      <Plot
        height={216}
        label={mondays
          .map(
            (m) =>
              m.booked +
              " booked, " +
              m.came +
              " arrived" +
              (nearby.includes(m) ? ", included" : ""),
          )
          .join(". ")}
      >
        <text x={18} y={18} textAnchor="start">
          Arrivals
        </text>
        {[0, 5, 10].map((n) => (
          <g key={n}>
            <path d={"M38 " + y(n) + "H301"} stroke="#cdbda0" />
            <text x="23" y={y(n) + 4}>
              {n}
            </text>
          </g>
        ))}
        <path d={"M" + x(10) + " 25V166"} stroke={teal} strokeDasharray="4 3" />
        <path
          d={"M38 " + y(estimate) + "H301"}
          stroke={rust}
          strokeWidth="2.5"
        />
        {mondays.map((d) => (
          <g
            key={d.booked}
            transform={"translate(" + x(d.booked) + " " + y(d.came) + ")"}
          >
            {nearby.includes(d) && (
              <circle r="10" fill="none" stroke={teal} strokeWidth="2" />
            )}
            <circle
              r="6"
              fill={nearby.includes(d) ? teal : "#887859"}
              stroke={paper}
              strokeWidth={1.5}
            />
            <text x={d.booked === 9 ? -16 : 14} y={-8}>
              {d.came}
            </text>
          </g>
        ))}
        {[6, 9, 10, 12, 15].map((n) => (
          <text key={n} x={x(n)} y="184">
            {n}
          </text>
        ))}
        <text x="165" y="205">
          Bookings
        </text>
      </Plot>
      <b>Forecast {estimate} arrivals</b>
      <div>
        {k === 1
          ? "4 arrivals on the closest Monday"
          : "(" +
            nearby.map((d) => d.came).join(" + ") +
            ") ÷ " +
            k +
            " = " +
            total +
            " ÷ " +
            k}
      </div>
    </>
  );
}

function Pixels({ choice }: { choice: number }) {
  const { pixels, sum, output } = edge(choice);
  return (
    <>
      <Plot
        height={157}
        night
        label={
          "Image rows " +
          pixels.slice(0, 3).join(", ") +
          ". Filter rows minus one, zero, one."
        }
      >
        {[pixels, weights].map((items, i) => (
          <g key={i} transform={"translate(" + (i ? 188 : 26) + " 0)"}>
            <text x="53" y="22">
              {i ? "Filter" : "Image"}
            </text>
            {items.map((v, j) => (
              <g
                key={j}
                transform={
                  "translate(" +
                  (j % 3) * 36 +
                  " " +
                  (36 + Math.floor(j / 3) * 36) +
                  ")"
                }
              >
                <rect
                  width={33}
                  height={33}
                  rx={4}
                  fill={
                    i
                      ? v > 0
                        ? "#91ded0"
                        : v < 0
                          ? "#efa48f"
                          : "#455266"
                      : v
                        ? paper
                        : "#2a3648"
                  }
                  stroke="#798293"
                />
                <text x={16.5} y={21} fill={v ? ink : paper}>
                  {v === -1 ? "−1" : v}
                </text>
              </g>
            ))}
          </g>
        ))}
        <text x="160" y="96" fontSize={20}>
          ×
        </text>
      </Plot>
      <b>
        Raw sum {sum} · After ReLU {output}
      </b>
    </>
  );
}
function Roles({ role, day }: { role: number; day: number }) {
  const allowed = permissions(role, day);
  return (
    <>
      <ul className="it-trace">
        {[
          "Read register",
          "Mark attendance",
          "Correct marks",
          "View billing",
        ].map((action, i) => (
          <li key={action}>
            <span>{action}</span>
            <strong data-denied={!allowed[i]}>
              {allowed[i] ? "✓ Yes" : "— No"}
            </strong>
          </li>
        ))}
      </ul>
      <b>
        {allowed[0]
          ? allowed.filter(Boolean).length + " of 4 actions permitted"
          : "Guest assignment expired"}
      </b>
    </>
  );
}

function Signature({ index }: { index: number }) {
  const [status, setStatus] = useState("Checking signature…");
  useEffect(() => {
    let active = true;
    verifyNotice(index)
      .then((ok) => {
        if (active) setStatus(ok ? "Signature verified" : "Signature mismatch");
      })
      .catch(() => {
        if (active) setStatus("Verification unavailable in this browser");
      });
    return () => {
      active = false;
    };
  }, [index]);
  return (
    <>
      <div className="it-ticket">
        <small>Sample notice</small>
        <strong>{notices[index]}</strong>
        <span>Signature from edition {index === 2 ? 2 : 1}</span>
      </div>
      <b>{status}</b>
    </>
  );
}

function Dashboard({ b }: { b: number | null }) {
  const stats = attendance(b);
  const percent = (v: number) => Number(v.toFixed(1)) + "%";
  return (
    <>
      <div className="it-rooms">
        {[9, b].map((v, i) => (
          <div key={i}>
            <div>
              <strong>Branch {i ? "B" : "A"}</strong>
              <span>{v === null ? "Missing" : v + " of " + (i ? 30 : 10)}</span>
            </div>
            <div className="it-places" aria-hidden="true">
              {Array.from({ length: i ? 30 : 10 }, (_, j) => (
                <i
                  key={j}
                  data-unknown={v === null}
                  data-used={v !== null && j < v}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      {stats ? (
        <>
          <b>
            Pooled · {stats.total} of 40 · {percent(stats.pooled)}
          </b>
          <span>Branch average · {percent(stats.mean)}</span>
        </>
      ) : (
        <>
          <b>Overall rate unknown</b>
          <span>Coverage · 10 of 40 bookings</span>
        </>
      )}
    </>
  );
}

function Capacity({ choice, minute }: { choice: number; minute: number }) {
  const data = queue(choice),
    row = data[minute - 1];
  return (
    <>
      <Plot
        height={192}
        label={
          "Jobs remaining after each minute. " +
          data.map((r) => r.backlog).join(", ")
        }
      >
        <text x={160} y={20}>
          Unfinished jobs
        </text>
        <path stroke="#ab966e" d="M12 137H308" />
        {data.map(({ backlog }, i) => (
          <g key={i} transform={"translate(" + (37 + i * 49) + " 0)"}>
            <rect
              x={-15}
              width={30}
              height={Math.max(2, backlog * 6)}
              y={137 - Math.max(2, backlog * 6)}
              rx={2}
              fill={i === minute - 1 ? rust : teal}
            />
            <text y={127 - backlog * 6}>{backlog}</text>
            {i === minute - 1 && <circle cy={154} r={12} fill={rust} />}
            <text y={159} fill={i === minute - 1 ? paper : ink}>
              {i + 1}
            </text>
          </g>
        ))}
        <text x="160" y="184">
          Minute
        </text>
      </Plot>
      <b>
        {row.before} waiting + {row.jobs} new − {row.completed} done
      </b>
      <div>
        {row.backlog} left · Capacity {row.capacity} per minute
      </div>
    </>
  );
}
function Ledger({ step }: { step: number }) {
  const state = parcel(step);
  return (
    <>
      <ol className="it-ledger">
        {entries.slice(0, step + 1).map((entry, i) => (
          <li key={entry.action}>
            <span>{i + 1}</span>
            <div>
              {entry.action} · {entry.destination ?? entry.holder}
            </div>
          </li>
        ))}
      </ol>
      <div className="it-ticket">
        <small>Parcel 042 · Current record</small>
        <strong>Destination · {state.destination}</strong>
        <span>Held by the {state.holder.toLowerCase()}</span>
      </div>
    </>
  );
}

function Booking({ version }: { version: number }) {
  const [sent, setSent] = useState(false);
  return (
    <>
      <div className="it-ticket">
        <small>Booking demo · No real reservation</small>
        {!sent && <strong>Saturday 12 June 2027 · 10 am · Room B</strong>}
        <button
          className="paper-btn"
          type="button"
          disabled={sent}
          onClick={() => setSent(true)}
        >
          Reserve sample seat
        </button>
        {sent && version > 0 && <strong>Booking confirmed</strong>}
        {sent && version === 2 && (
          <>
            <span>Saturday 12 June 2027 · 10 am</span>
            <span>Room B · Ref BK-042</span>
          </>
        )}
      </div>
      <button type="button" className="it-reset" onClick={() => setSent(false)}>
        Reset example
      </button>
    </>
  );
}

function Visual({ id, choice, value }: VisualProps) {
  switch (id) {
    case "8.1.5":
      return <Campus condition={choice} />;
    case "8.2.5":
      return <Loop start={4 + choice} count={value} />;
    case "8.3.5":
      return <Lookup target={targets[choice]} />;
    case "8.4.5":
      return <Planner size={value} priority={choice} />;
    case "8.5.5":
      return <Neighbours k={1 + 2 * choice} />;
    case "8.6.5":
      return <Pixels choice={choice} />;
    case "8.7.5":
      return <Roles role={choice} day={value} />;
    case "8.8.5":
      return <Signature key={choice} index={choice} />;
    case "8.9.5":
      return <Dashboard b={choice === 0 ? null : value} />;
    case "8.10.5":
      return <Capacity choice={choice} minute={value} />;
    case "8.11.5":
      return <Ledger step={choice} />;
    case "8.12.5":
      return <Booking key={choice} version={choice} />;
  }
}

export function TechnologyLab({ item }: { item: Activity }) {
  return (
    <ModelLab
      item={item}
      volume="technology"
      Visual={Visual}
      control={controls[item.id]}
      hideControl={(choice) => item.id === "8.9.5" && choice === 0}
    />
  );
}
