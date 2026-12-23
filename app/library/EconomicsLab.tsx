import { useState } from "react";
import { format, type Plot, type Model } from "@/lib/library/economics/models";
import { Switcher } from "./shared";

function Chart({ plot }: { plot: Plot }) {
  const x = (v: number) => 46 + (288 * v) / plot.xmax;
  const y = (v: number) => 185 - (150 * v) / plot.ymax;
  const ticks = [0, 0.5, 1];
  return (
    <div className="econ-plot">
      <svg
        viewBox="0 0 360 237"
        role="img"
        aria-label={
          plot.lines.map((l) => l.name).join(" and ") +
          ". " +
          plot.y +
          " by " +
          plot.x
        }
      >
        <text x="46" y="20" fontWeight="700">
          {plot.y}
        </text>
        {ticks.map((t) => (
          <g key={t}>
            <path
              d={`M46 ${y(t * plot.ymax)}H334 M${x(t * plot.xmax)} 35V185`}
              stroke="#b1a289"
              strokeOpacity=".5"
            />
            <text x="38" y={y(t * plot.ymax) + 5} textAnchor="end">
              {format(t * plot.ymax)}
            </text>
            <text x={x(t * plot.xmax)} y="205" textAnchor="middle">
              {format(t * plot.xmax)}
            </text>
          </g>
        ))}
        <path d="M46 35V185H334" stroke="currentColor" fill="none" />
        {plot.guide !== undefined && (
          <path
            d={`M46 ${y(plot.guide)}H334`}
            stroke="currentColor"
            strokeWidth="1.8"
            strokeDasharray="2 4"
          />
        )}
        {plot.lines.map((line, i) => (
          <polyline
            key={line.name}
            points={line.points.map(([a, b]) => x(a) + "," + y(b)).join(" ")}
            fill="none"
            stroke={i ? "#216258" : "#85372a"}
            strokeWidth="3.5"
            strokeDasharray={i ? "9 4" : undefined}
            strokeLinejoin="round"
          />
        ))}
        {plot.points?.map(([a, b], i) => (
          <circle
            key={i}
            cx={x(a)}
            cy={y(b)}
            r="5"
            fill="currentColor"
            stroke="#fff6df"
            strokeWidth="2"
          />
        ))}
        <text x="190" y="230" textAnchor="middle" fontWeight="700">
          {plot.x}
        </text>
      </svg>
      {plot.lines.length > 1 && (
        <div className="plot-key">
          {plot.lines.map((l) => (
            <span key={l.name}>{l.name}</span>
          ))}
        </div>
      )}
    </div>
  );
}

export function EconomicsLab({ model }: { model: Model }) {
  const initial = () => model.controls.map((c) => c.initial);
  const [values, setValues] = useState(initial);
  const [option, setOption] = useState(0);
  const { rows, plot, note } = model.run(values[0], values[1] ?? 0, option);
  function setValue(i: number, v: number) {
    setValues((prev) =>
      prev.map((val, j) => (j === i ? Number(v.toFixed(2)) : val)),
    );
  }
  return (
    <figure className="exercise comparison economics-lab">
      <figcaption>
        <span className="exercise-label">Illustrative model</span>
        {model.title}
      </figcaption>
      {model.options && (
        <Switcher
          label="Change scenario"
          labels={model.options}
          active={option}
          choose={setOption}
        />
      )}
      {model.controls.map((c, i) => (
        <div className="econ-control" key={c.label}>
          <label htmlFor={"econ-control-" + i}>
            {c.label}
            <strong>{format(values[i], c.unit)}</strong>
          </label>
          <div className="econ-slider">
            <button
              className="paper-btn"
              disabled={values[i] <= c.min}
              aria-label={"Decrease " + c.label}
              onClick={() => setValue(i, values[i] - c.step)}
            >
              −
            </button>
            <input
              id={"econ-control-" + i}
              aria-valuetext={format(values[i], c.unit)}
              aria-label={c.label}
              type="range"
              min={c.min}
              max={c.max}
              step={c.step}
              value={values[i]}
              onChange={(e) => setValue(i, e.target.valueAsNumber)}
            />
            <button
              className="paper-btn"
              disabled={values[i] >= c.max}
              aria-label={"Increase " + c.label}
              onClick={() => setValue(i, values[i] + c.step)}
            >
              +
            </button>
          </div>
        </div>
      ))}
      {plot && <Chart plot={plot} />}
      <div aria-live="polite" aria-atomic="true">
        <dl>
          {rows.map(([label, value, unit]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{format(value, unit)}</dd>
            </div>
          ))}
        </dl>
        <p>{note}</p>
      </div>
      <button
        className="inline-action"
        onClick={() => {
          setValues(initial());
          setOption(0);
        }}
      >
        Reset example
      </button>
    </figure>
  );
}
