import * as economics from "@/lib/library/economics";
import * as psychology from "@/lib/library/psychology";

const volumes = new Map([
  ["1.0", psychology.timeline],
  ["2.0", economics.timeline],
]);
const bibliography = new Map([
  ...psychology.bibliography,
  ...economics.bibliography,
]);

export function ResearchTimeline({ volume }: { volume: string }) {
  const timeline = volumes.get(volume);
  if (!timeline) return null;
  return (
    <details className="research-timeline">
      <summary>
        {volume === "2.0" ? "Economics timeline" : "Research timeline"} ·{" "}
        {timeline.length} {volume === "2.0" ? "milestones" : "publications"}
      </summary>
      <ol>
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
