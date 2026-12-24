import { useState } from "react";
import { type Scenario } from "@/lib/library/politics";
import { diagrams, simulations } from "@/lib/library/politics/models";
import { RangeControl } from "./RangeControl";

function MeetingRoom({ wide }: { wide: boolean }) {
  const occupied = [31, 37, 44, 48, 50, 53, 65, 72, 88, 93];
  return (
    <div
      className="hall-frame"
      role="img"
      aria-label={
        wide ? "40 of 100 seats occupied" : "30 of 30 visible seats occupied"
      }
    >
      {Array.from({ length: wide ? 100 : 30 }, (_, i) => (
        <span
          key={i}
          className={i < 30 || occupied.includes(i) ? "occupied" : ""}
        />
      ))}
    </div>
  );
}

export function PoliticsLab({ item }: { item: Scenario }) {
  const diagram = diagrams[item.id];
  const sim = simulations[item.id];
  const [choice, setChoice] = useState(0);
  const initial = () => sim?.controls.map((c) => c.initial) ?? [];
  const [values, setValues] = useState(initial);
  const result = sim?.run(choice, values);
  const preset = sim?.presets?.findIndex((pair) =>
    pair.every((n, i) => values[i] === n),
  );
  const showControls = sim && (item.id !== "5.6.5" || choice === 1);
  function choose(i: number) {
    setChoice(i);
    if (sim?.presets) setValues(sim.presets[i]);
  }
  return (
    <figure className="comparison exercise geo-lab civic-lab">
      <figcaption>
        <span className="exercise-label">
          {sim
            ? "Illustrative simulation"
            : diagram
              ? "Fictional example"
              : "Hypothetical scenario"}
        </span>
        {item.question}
      </figcaption>
      {diagram && <div className="civic-title">{diagram.title}</div>}
      <div
        role="group"
        aria-label={item.question}
        className={
          "lab-controls geo-choices" +
          (diagram
            ? " civic-diagram " + (diagram.branches ? "branches" : "sequence")
            : "")
        }
      >
        {item.choices.map((c, i) => (
          <button
            type="button"
            key={c.label}
            className="paper-btn"
            aria-pressed={(preset ?? choice) === i}
            onClick={() => choose(i)}
          >
            {c.label}
            {diagram && <small>{diagram.actions[i]}</small>}
          </button>
        ))}
      </div>
      {item.id === "5.23.5" && <MeetingRoom wide={choice === 1} />}
      {showControls &&
        sim.controls.map((c, i) => (
          <RangeControl
            key={c.label}
            control={c}
            id={"civic-control-" + i}
            value={values[i]}
            setValue={(v) =>
              setValues((prev) => prev.map((n, k) => (k === i ? v : n)))
            }
          />
        ))}
      <div aria-live="polite" aria-atomic="true">
        {result?.bars && (
          <div className="geo-bars">
            {result.bars.map(([name, n]) => (
              <div className="bar-row" key={name}>
                <div>
                  <span>{name}</span>
                  <strong>{n}</strong>
                </div>
                <div className="bar-track" aria-hidden="true">
                  <span
                    style={{ width: (100 * n) / (result.total || 1) + "%" }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
        {result && <strong className="civic-summary">{result.summary}</strong>}
        <div className="geo-result">
          {preset === -1
            ? item.id === "5.20.5"
              ? "Compare the totals at equal turnout. The towns still have opposite preferences, even when one town casts more ballots."
              : "Check the two conditions independently. A tied national vote falls short even if four states vote yes."
            : item.choices[preset ?? choice].result}
        </div>
      </div>
      {showControls && (
        <button
          className="inline-action"
          type="button"
          onClick={() => {
            setValues(initial());
            setChoice(0);
          }}
        >
          Reset simulation
        </button>
      )}
    </figure>
  );
}
