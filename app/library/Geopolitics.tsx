import { useState } from "react";
import {
  cases,
  charts,
  exerciseLabel,
  routeMaps,
  type Scenario,
  type RouteMap,
} from "@/lib/library/geopolitics";

export function GeopoliticsIndex() {
  const [view, setView] = useState<"study" | "exercise">("study");
  return (
    <details className="research-timeline geo-index">
      <summary>Explore 24 cases and scenarios</summary>
      <div
        className="lab-controls"
        role="group"
        aria-label="Explore by activity"
      >
        <button
          type="button"
          className="paper-btn"
          aria-pressed={view === "study"}
          onClick={() => setView("study")}
        >
          Case studies
        </button>
        <button
          type="button"
          className="paper-btn"
          aria-pressed={view === "exercise"}
          onClick={() => setView("exercise")}
        >
          Interactive scenarios
        </button>
      </div>
      <ol>
        {cases.map((item) => {
          const entry = item[view];
          return (
            <li key={entry.id}>
              <a href={"#" + entry.id}>
                <span className="folio">{entry.id}</span>
                <span>
                  {entry.title}
                  {view === "exercise" && (
                    <small>{exerciseLabel(entry.id)}</small>
                  )}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </details>
  );
}

function RouteDiagram({
  map,
  selected,
  label,
}: {
  map: RouteMap;
  selected: number;
  label: string;
}) {
  const current = map.paths[selected];
  return (
    <div className="route-diagram">
      <svg
        viewBox={`0 0 600 ${map.height}`}
        role="img"
        aria-label={map.title + " · " + label}
      >
        <rect width="600" height={map.height} fill="#c4dad5" />
        <path
          d={map.land}
          fill="#ebdaaf"
          stroke="#90764b"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        {map.paths.map(
          (path, i) =>
            i !== selected && (
              <path
                key={path.d}
                d={path.d}
                stroke="#395956"
                strokeWidth="4"
                strokeDasharray="7 7"
                fill="none"
              />
            ),
        )}
        <path
          d={current.d}
          stroke="#8c3522"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {[current.start, current.end].map(([cx, cy]) => (
          <circle
            key={cx}
            cx={cx}
            cy={cy}
            r="8"
            fill="#8c3522"
            stroke="#fff6df"
            strokeWidth="3"
          />
        ))}
        {map.labels.map((item) => (
          <text
            key={item.text}
            x={item.x}
            y={item.y}
            textAnchor="middle"
            fill="#47351e"
            stroke="#fff5d9"
            strokeWidth="4"
            paintOrder="stroke"
          >
            {item.text}
          </text>
        ))}
      </svg>
      <small>
        Solid line shows the selected route. Illustrative only. Coastlines from{" "}
        <a
          href="https://www.naturalearthdata.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Natural Earth ↗
        </a>
        .
      </small>
    </div>
  );
}

function WarningReview({ choice }: { choice: number }) {
  const [event, setEvent] = useState<number | null>(null);
  const events = ["The second gauge fails", "Both readings agree"];
  const response = [
    [
      "The mayor already has a preliminary warning. Send an update explaining the fault and agree on the next check.",
      "Confirm the advisory. The mayor can build on preparations that started after the first call.",
    ],
    [
      "Waiting for confirmation has left the mayor without a warning. A time limit and an alternative contact would close that gap.",
      "The first warning now carries two readings. The mayor has stronger evidence and less preparation time.",
    ],
  ];
  return (
    <div className="warning-review">
      <b>What happens ten minutes later?</b>
      <div
        className="lab-controls"
        role="group"
        aria-label="Change the second reading"
      >
        {events.map((text, i) => (
          <button
            type="button"
            key={text}
            className="paper-btn"
            aria-pressed={event === i}
            onClick={() => setEvent(i)}
          >
            {text}
          </button>
        ))}
      </div>
      <div aria-live="polite">{event !== null && response[choice][event]}</div>
    </div>
  );
}

export function GeopoliticsLab({ item }: { item: Scenario }) {
  const [choice, setChoice] = useState(0);
  const active = item.choices[choice];
  const route = routeMaps.get(item.id);
  const chart = charts[item.id];
  return (
    <figure className="comparison exercise geo-lab">
      <figcaption>
        <span className="exercise-label">
          {route
            ? route.title
            : chart
              ? "Illustrative figures"
              : "Hypothetical scenario"}
        </span>
        {item.question}
      </figcaption>
      <div
        className="lab-controls geo-choices"
        role="group"
        aria-label={item.question}
      >
        {item.choices.map((opt, i) => (
          <button
            key={opt.label}
            type="button"
            className="paper-btn"
            aria-pressed={i === choice}
            onClick={() => setChoice(i)}
          >
            {opt.label}
          </button>
        ))}
      </div>
      {route && (
        <RouteDiagram map={route} label={active.label} selected={choice} />
      )}
      <div aria-live="polite" aria-atomic="true">
        {chart && (
          <div className="geo-bars">
            <b>{chart.title}</b>
            {chart.labels.map((label, i) => {
              const v = chart.values[choice][i];
              return (
                <div key={label} className="bar-row">
                  <div>
                    <span>{label}</span>
                    <strong>
                      {Number(v.toFixed(1))}
                      {chart.unit === "%"
                        ? "%"
                        : " " +
                          (v === 1 ? chart.unit.slice(0, -1) : chart.unit)}
                    </strong>
                  </div>
                  <div className="bar-track" aria-hidden="true">
                    <span style={{ width: (100 * v) / chart.max + "%" }} />
                  </div>
                </div>
              );
            })}
          </div>
        )}
        <div className="geo-result">{active.result}</div>
      </div>
      {item.id === "4.5.5" && <WarningReview key={choice} choice={choice} />}
    </figure>
  );
}
