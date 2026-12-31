import { useState } from "react";
import * as geopolitics from "@/lib/library/geopolitics";
import * as earth from "@/lib/library/earth";
import * as technology from "@/lib/library/technology";
import * as science from "@/lib/library/science";
import * as language from "@/lib/library/language";
import * as politics from "@/lib/library/politics";
import * as history from "@/lib/library/history";
import * as economics from "@/lib/library/economics";
import * as psychology from "@/lib/library/psychology";

type Milestone = {
  id: string;
  section: string;
  event: string;
  year: number | string;
  kind: string;
};
const volumes = new Map<string, Milestone[]>([
  ["1.0", psychology.timeline],
  ["2.0", economics.timeline],
  ["3.0", history.timeline],
]);
const bibliography = new Map([
  ...psychology.bibliography,
  ...economics.bibliography,
  ...history.bibliography,
  ...geopolitics.bibliography,
  ...politics.bibliography,
  ...language.bibliography,
  ...science.bibliography,
  ...technology.bibliography,
  ...earth.bibliography,
]);

function ActivityIndex({
  cases,
  exerciseLabel,
  exercises = false,
}: {
  cases: typeof geopolitics.cases;
  exercises?: boolean;
  exerciseLabel: (id: string) => string | undefined;
}) {
  const [view, setView] = useState<"study" | "exercise">("study");
  return (
    <details className="research-timeline geo-index">
      <summary>
        Explore {cases.length} cases and {exercises ? "exercises" : "scenarios"}
      </summary>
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
          Interactive {exercises ? "exercises" : "scenarios"}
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

export function ResearchTimeline({ volume }: { volume: string }) {
  if (volume === "4.0")
    return (
      <ActivityIndex
        cases={geopolitics.cases}
        exerciseLabel={geopolitics.exerciseLabel}
      />
    );
  if (volume === "5.0")
    return (
      <ActivityIndex
        cases={politics.cases}
        exerciseLabel={politics.exerciseLabel}
      />
    );
  if (volume === "6.0")
    return (
      <ActivityIndex
        exercises
        cases={language.cases}
        exerciseLabel={(id) => language.activities.get(id)?.kind}
      />
    );
  if (volume === "7.0")
    return (
      <ActivityIndex
        exercises
        cases={science.cases}
        exerciseLabel={(id) => science.activities.get(id)?.kind}
      />
    );
  if (volume === "8.0")
    return (
      <ActivityIndex
        exercises
        cases={technology.cases}
        exerciseLabel={(id) => technology.activities.get(id)?.kind}
      />
    );
  if (volume === "9.0")
    return (
      <ActivityIndex
        exercises
        cases={earth.cases}
        exerciseLabel={(id) => earth.activities.get(id)?.kind}
      />
    );
  const timeline = volumes.get(volume);
  if (!timeline) return null;
  return (
    <details className="research-timeline">
      <summary>
        {volume === "3.0"
          ? "History timeline"
          : volume === "2.0"
            ? "Economics timeline"
            : "Research timeline"}{" "}
        · {timeline.length} {volume === "1.0" ? "publications" : "milestones"}
      </summary>
      <ol className={volume === "3.0" ? "history-list" : undefined}>
        {timeline.map((item) => (
          <li key={item.id}>
            <a href={"#" + item.section}>
              <span className="folio">{item.year}</span>
              <span>
                {item.event}
                <small>
                  {item.kind} · {item.section}
                </small>
              </span>
            </a>
          </li>
        ))}
      </ol>
    </details>
  );
}

export function ChapterSources({ id }: { id: string }) {
  const sources = bibliography.get(id);
  if (!sources) return null;
  return (
    <details className="chapter-sources">
      <summary>Sources &amp; further reading · {sources.length}</summary>
      {sources.map((s) => (
        <a
          className="source"
          key={s.url}
          href={s.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {s.label} ↗
        </a>
      ))}
    </details>
  );
}
