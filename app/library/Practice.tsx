import { useState } from "react";
import type study from "@/lib/library/study.json";

export function Check({
  item,
}: {
  item: Omit<(typeof study)[number], "related">;
}) {
  const [chosen, setChosen] = useState("");
  const [reveal, setReveal] = useState(false);
  const options = [item.answer, item.other];
  // Alternate positions consistently, including when a page is revisited.
  const [volume, topic, section = 0] = item.id.split(".").map(Number);
  if ((topic * 7 + volume + section) % 11 < 5) options.reverse();
  return (
    <section className="exercise">
      <h2>Check your understanding</h2>
      <p id="problem">{item.question}</p>
      <div role="group" aria-labelledby="problem" className="answers">
        {options.map((opt, i) => (
          <button
            className="paper-btn"
            key={opt}
            aria-pressed={chosen === opt}
            onClick={() => {
              setChosen(opt);
              setReveal(true);
            }}
          >
            <b>{i ? "B" : "A"}</b>
            {opt}
          </button>
        ))}
      </div>
      {!reveal && (
        <button className="inline-action" onClick={() => setReveal(true)}>
          Show explanation
        </button>
      )}
      <div aria-live="polite">
        {reveal && (
          <div className="feedback">
            <strong>
              {chosen === item.answer
                ? "Correct"
                : chosen
                  ? "Try another answer"
                  : "Answer"}{" "}
              · {item.answer}
            </strong>
            <p>{item.reason}</p>
          </div>
        )}
      </div>
    </section>
  );
}

const ink = ["#ac2525", "#234a9b", "#16623c"];
const names = ["Red", "Blue", "Green"];
const trials = [
  [1, 1],
  [2, 0],
  [0, 0],
  [1, 2],
  [2, 2],
  [0, 1],
];
export function ColourTask() {
  const [answers, setAnswers] = useState<number[]>([]);
  const trial = trials[answers.length];
  return (
    <section className="exercise">
      <h2>Try the Stroop effect</h2>
      <p>
        Choose the ink colour. Ignore what the word says. Notice when you have
        to resist your first response.
      </p>
      <div aria-live="polite">
        {trial ? (
          <div className="colour-word">
            <small>
              {answers.length + 1} of {trials.length}
            </small>
            <strong style={{ color: ink[trial[0]] }}>
              {names[trial[1]].toUpperCase()}
            </strong>
          </div>
        ) : (
          <p>
            Matching words ·{" "}
            {answers.filter((a, i) => i % 2 === 0 && a === trials[i][0]).length}
            /3 correct
            <br />
            Conflicting words ·{" "}
            {answers.filter((a, i) => i % 2 === 1 && a === trials[i][0]).length}
            /3 correct
          </p>
        )}
      </div>
      {trial ? (
        <div className="answers colour-choices">
          {names.map((name, i) => (
            <button
              className="paper-btn"
              key={name}
              onClick={() => setAnswers([...answers, i])}
            >
              {name}
            </button>
          ))}
        </div>
      ) : (
        <>
          <p>
            Did some choices take more effort? You can feel interference even
            with perfect accuracy. Six taps are a demonstration, not a score of
            your attention.
          </p>
          <button className="inline-action" onClick={() => setAnswers([])}>
            Try again
          </button>
        </>
      )}
    </section>
  );
}
