import { useState, type ComponentType, type ReactNode } from "react";
import type { Control } from "@/lib/library/economics/models";
import { Switcher } from "./shared";
import { RangeControl } from "./RangeControl";
export type VisualProps = {
  id: string;
  choice: number;
  value: number;
  label: string;
};
export function Plot({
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

export function ModelLab({
  item,
  control,
  Visual,
  volume,
  hideControl,
}: {
  item: {
    id: string;
    question: string;
    kind: string;
    choices: { label: string; result: string }[];
  };
  control?: Control;
  hideControl?: (choice: number) => boolean;
  Visual: ComponentType<VisualProps>;
  volume: "science" | "technology" | "earth";
}) {
  const [choice, choose] = useState(0);
  const [value, setValue] = useState(control?.initial ?? 0);
  const selected = item.choices[choice];
  return (
    <figure
      className={"comparison exercise geo-lab model-lab " + volume + "-lab"}
    >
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
      {control && !hideControl?.(choice) && (
        <RangeControl
          id={volume + "-range"}
          control={control}
          value={value}
          setValue={setValue}
        />
      )}
      <div className="science-note">{selected.result}</div>
    </figure>
  );
}
