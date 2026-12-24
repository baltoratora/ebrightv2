import { useState } from "react";
import { chapters, type HistoryMap } from "@/lib/library/history";
import { topics } from "@/lib/library/catalogue";

export function EventMap({ map }: { map: HistoryMap }) {
  const [selected, setSelected] = useState(0);
  const active = map.events[selected];
  return (
    <figure className="comparison exercise event-map">
      <figcaption>{map.region}</figcaption>
      <div className="atlas" style={{ backgroundImage: `url(${map.image})` }}>
        {map.events.map(({ pin: [x, y], place, date }, i) => (
          <button
            key={place}
            style={{ left: x / 6 + "%", top: y / 3.3 + "%" }}
            type="button"
            aria-pressed={i === selected}
            aria-label={`Map point ${i + 1}, ${place}, ${date}`}
            onClick={() => setSelected(i)}
          >
            <span>{i + 1}</span>
          </button>
        ))}
      </div>
      <div className="event-dates" role="group" aria-label="Select a date">
        {map.events.map(({ date, place }, i) => (
          <button
            key={place}
            className="paper-btn"
            type="button"
            aria-pressed={selected === i}
            onClick={() => setSelected(i)}
          >
            <b>
              {i + 1} · {date}
            </b>
            <span>{place}</span>
          </button>
        ))}
      </div>
      <div className="event-caption" aria-live="polite" aria-atomic="true">
        <span className="exercise-label">
          {active.date} · {active.place}
        </span>
        <strong>{active.title}</strong>
        <div>{active.detail}</div>
      </div>
      <small>
        Approximate sites on modern geography. Map data from{" "}
        <a
          href="https://www.naturalearthdata.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Natural Earth ↗
        </a>
        .
      </small>
    </figure>
  );
}

const options = chapters.map(({ id, comparison }) => ({
  id,
  comparison,
  title: topics.find((t) => t.id === id)!.title,
}));

export function CompareHistory() {
  const [pair, setPair] = useState(["3.2", "3.3"]);
  return (
    <details className="research-timeline history-pairs">
      <summary>Compare two chapters</summary>
      <div className="pair-grid">
        {pair.map((id, i) => {
          const { comparison, title } = options.find((c) => c.id === id)!;
          return (
            <div key={i}>
              <label>
                <span className="exercise-label">
                  {i === 0 ? "First chapter" : "Second chapter"}
                </span>
                <select
                  value={id}
                  onChange={(e) =>
                    setPair(
                      pair.map((value, j) =>
                        i === j ? e.target.value : value,
                      ),
                    )
                  }
                >
                  {options.map((c) => (
                    <option
                      value={c.id}
                      key={c.id}
                      disabled={pair[1 - i] === c.id}
                    >
                      {c.id} · {c.title}
                    </option>
                  ))}
                </select>
              </label>
              <dl>
                <dt>{title}</dt>
                <dd>{comparison.scope}</dd>
                <dt>Power and change</dt>
                <dd>{comparison.power}</dd>
                <dt>What the sources show</dt>
                <dd>{comparison.evidence}</dd>
              </dl>
              <a href={"#" + id + ".5"}>Explore {id} on the map →</a>
            </div>
          );
        })}
      </div>
    </details>
  );
}
