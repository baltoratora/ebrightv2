import { useState } from "react";
import type { Activity } from "@/lib/library/language";
import { breakLine, evaluateBoxes } from "@/lib/library/language/exercises";
import { RangeControl } from "./RangeControl";
import { Switcher } from "./shared";

type Props = { item: Activity };

function Options({
  item,
  selected,
  choose,
}: Props & { selected: number; choose: (i: number) => void }) {
  return (
    <div className="language-options">
      <Switcher
        labels={item.choices.map((c) => c.label)}
        label={item.question}
        active={selected}
        choose={choose}
      />
    </div>
  );
}

function Compare({ item }: Props) {
  const [selected, setSelected] = useState(0);
  const { sample, result } = item.choices[selected];
  return (
    <>
      <Options item={item} selected={selected} choose={setSelected} />
      <div aria-live="polite" aria-atomic="true">
        <div className="language-sample">
          {sample
            .split("**")
            .map((text, i) => (i % 2 ? <strong key={i}>{text}</strong> : text))}
        </div>
        <div className="language-result">{result}</div>
      </div>
    </>
  );
}

function Plurals({ item }: Props) {
  const [selected, setSelected] = useState(0);
  const [guess, answer] = useState(-1);
  const { sample, result } = item.choices[selected];
  // Each item illustrates one regular plural ending.
  const endings = ["/s/", "/z/", "/ɪz/"];
  return (
    <>
      <Options
        item={item}
        selected={selected}
        choose={(i) => {
          setSelected(i);
          answer(-1);
        }}
      />
      <div className="language-sample">{sample} · Two …</div>
      <div className="sounds">
        <Switcher
          label="Predict the plural ending"
          labels={endings}
          active={guess}
          choose={answer}
        />
      </div>
      <div role="status">
        {guess < 0 ? (
          "Pick an ending to check your prediction."
        ) : (
          <>
            <b>
              {guess === selected
                ? "Correct. "
                : "Listen for " + endings[selected] + ". "}
            </b>
            {result}
          </>
        )}
      </div>
    </>
  );
}

function Reading({ item }: Props) {
  const [selected, setSelected] = useState(0);
  const [count, reveal] = useState(1);
  const { sample, result } = item.choices[selected];
  const chunks = sample.split("\n");
  const done = count === chunks.length;
  return (
    <>
      <Options
        item={item}
        selected={selected}
        choose={(i) => {
          setSelected(i);
          reveal(1);
        }}
      />
      <div aria-live="polite" aria-atomic="true">
        <div className="language-sample">
          {chunks.slice(0, count).join(" ")}
          {!done && " …"}
        </div>
        <small>
          Phrase {count} of {chunks.length}
        </small>
        {done && <div className="language-result">{result}</div>}
      </div>
      <button
        type="button"
        className="paper-btn phrase-next"
        onClick={() => reveal(done ? 1 : count + 1)}
      >
        {done ? "Read again" : "Reveal next phrase"}
      </button>
    </>
  );
}

function BeadBoxes({ item }: Props) {
  const [boxes, setBoxes] = useState([true, false, true]);
  const results = evaluateBoxes(boxes);
  return (
    <>
      <div
        className="bead-boxes"
        role="group"
        aria-label="Tap a box to add or remove a bead"
      >
        {boxes.map((filled, i) => (
          <button
            className="paper-btn"
            type="button"
            key={i}
            aria-pressed={filled}
            aria-label={"Box " + (i + 1) + " contains a bead"}
            onClick={() =>
              setBoxes((prev) => prev.map((v, k) => (k === i ? !v : v)))
            }
          >
            <span className="bead" aria-hidden="true" />
            {filled ? "Full" : "Empty"}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        {item.choices.map(({ sample }, i) => (
          <div className="truth-row" key={sample}>
            <span>{sample}</span>
            <b data-true={results[i]}>{results[i] ? "True" : "False"}</b>
          </div>
        ))}
      </div>
      <details className="box-explanation">
        <summary>Why these answers?</summary>
        {item.choices.map((c) => (
          <p key={c.label}>
            <b>{c.label}.</b> {c.result}
          </p>
        ))}
      </details>
    </>
  );
}

function Workshop({ item }: Props) {
  const words = item.choices[0].sample.split(/\s+/);
  const stops = item.choices.map(
    (c) => c.sample.split("\n")[0].split(" ").length,
  );
  const [position, move] = useState(stops[0]);
  const [first, second] = breakLine(words, position);
  const selected = stops.indexOf(position);
  return (
    <>
      <Options item={item} selected={selected} choose={(i) => move(stops[i])} />
      <div
        className="language-sample poem"
        aria-live="polite"
        aria-atomic="true"
      >
        <span>{first}</span>
        <span>{second}</span>
      </div>
      <RangeControl
        id="poetic-break"
        control={{
          label: "Break after word",
          initial: stops[0],
          min: 1,
          max: words.length - 1,
          step: 1,
          unit: "",
        }}
        value={position}
        setValue={move}
      />
      <div className="language-result" role="status">
        {item.choices[selected]?.result ??
          "Pause after “" +
            words[position - 1] +
            "”. What do you expect to come next?"}
      </div>
    </>
  );
}

const interactiveLabs: Partial<Record<string, typeof Compare>> = {
  "6.1.5": Plurals,
  "6.3.5": Reading,
  "6.8.5": BeadBoxes,
  "6.13.5": Workshop,
};
export function LanguageLab({ item }: Props) {
  const Lab = interactiveLabs[item.id] ?? Compare;
  return (
    <figure className="comparison exercise geo-lab language-lab">
      <figcaption>
        <span className="exercise-label">{item.kind}</span>
        {item.question}
      </figcaption>
      <Lab item={item} />
    </figure>
  );
}
