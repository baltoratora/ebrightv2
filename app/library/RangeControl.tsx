import { format, type Control } from "@/lib/library/economics/models";
export function RangeControl({
  control: c,
  id,
  value,
  setValue,
}: {
  control: Control;
  id: string;
  value: number;
  setValue: (value: number) => void;
}) {
  return (
    <div className="econ-control">
      <label htmlFor={id}>
        {c.label}
        <strong>{format(value, c.unit)}</strong>
      </label>
      <div className="econ-slider">
        <button
          className="paper-btn"
          disabled={value <= c.min}
          aria-label={"Decrease " + c.label}
          onClick={() => setValue(value - c.step)}
        >
          −
        </button>
        <input
          id={id}
          aria-valuetext={format(value, c.unit)}
          aria-label={c.label}
          type="range"
          min={c.min}
          max={c.max}
          step={c.step}
          value={value}
          onChange={(e) => setValue(e.target.valueAsNumber)}
        />
        <button
          className="paper-btn"
          disabled={value >= c.max}
          aria-label={"Increase " + c.label}
          onClick={() => setValue(value + c.step)}
        >
          +
        </button>
      </div>
    </div>
  );
}
