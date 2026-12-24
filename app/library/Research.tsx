import { bibliography as geopoliticsSources } from "@/lib/library/geopolitics";
import { GeopoliticsIndex } from "./Geopolitics";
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
  ...geopoliticsSources,
]);

export function ResearchTimeline({ volume }: { volume: string }) {
  if (volume === "4.0") return <GeopoliticsIndex />;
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
