import { useState } from "react";
import type { Lab } from "@/lib/library/psychology";
import { Switcher } from "./shared";

export function Comparison({ lab }: { lab: Lab }) {
  const [active, setActive] = useState(0);
  const state = lab.states[active];
  return (
    <figure className="exercise comparison">
      <figcaption>
        <span className="exercise-label">Illustrative data</span>
        {lab.measure}
      </figcaption>
      <Switcher
        label="Compare scenarios"
        labels={lab.states.map((s) => s.name)}
        choose={setActive}
        active={active}
      />
      <div aria-live="polite" aria-atomic="true">
        {(["left", "right"] as const).map((key) => (
          <div className="bar-row" key={key}>
            <div>
              {lab[key]}{" "}
              <strong>
                {state[key]}
                {state.unit}
              </strong>
            </div>
            <div className="bar-track" aria-hidden="true">
              <span style={{ width: (state[key] / state.max) * 100 + "%" }} />
            </div>
          </div>
        ))}
        <p>{state.text}</p>
      </div>
    </figure>
  );
}

export function AmbiguousSymbol() {
  const [active, setActive] = useState(0);
  return (
    <figure className="exercise comparison">
      <figcaption>Keep your eyes on the centre</figcaption>
      <svg
        className="glyph-demo"
        viewBox="0 0 300 90"
        role="img"
        aria-label={
          "A vertical stroke beside two joined curves between " +
          (active ? "12 and 14" : "A and C")
        }
      >
        <text x="48" y="64">
          {active ? "12" : "A"}
        </text>
        <path
          d="M132 21V66 M141 21H150C173 21 172 43 151 43H141 M151 43C175 43 174 66 150 66H141"
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <text x="252" y="64">
          {active ? "14" : "C"}
        </text>
      </svg>
      <Switcher
        labels={["Letters", "Numbers"]}
        active={active}
        choose={setActive}
        label="Change the surrounding symbols"
      />
      <p aria-live="polite">
        {active
          ? "Between 12 and 14, the mark can read as 13."
          : "Between A and C, the mark can read as B."}
      </p>
    </figure>
  );
}
