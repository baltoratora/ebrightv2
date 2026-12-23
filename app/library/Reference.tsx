import { useState } from "react";
import {
  glossary,
  shortForms,
  trails,
  volumes,
  findPage,
} from "@/lib/library/catalogue";
import { ResearchTimeline } from "./Psychology";
import { Rows } from "./shared";
export const referenceTabs = {
  glossary: "Glossary",
  abbreviations: "Abbreviations & acronyms",
  appendix: "Appendix",
  endnotes: "Endnotes",
};

export function Reference({ route }: { route: string }) {
  const [query, setQuery] = useState("");
  const tab = route.startsWith("note-") ? "endnotes" : route;
  const terms = tab === "glossary" ? glossary : shortForms;
  const matches = terms.filter((t) =>
    (t.term + " " + t.definition + " " + t.id)
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <section className="sheet">
      <h1>Reference</h1>
      <nav className="tabs" aria-label="Reference sections">
        {Object.entries(referenceTabs).map(([key, title]) => (
          <a
            key={key}
            className={"paper-btn" + (tab === key ? " primary" : "")}
            href={"#" + key}
            aria-current={tab === key ? "page" : undefined}
          >
            {title}
          </a>
        ))}
      </nav>
      {tab === "appendix" ? (
        <>
          <h2>Reading paths</h2>
          <p>
            Follow a question across volumes. The number 1.0 opens a volume, 1.1
            opens its first topic, and 1.1.1 opens its first study section. B1
            and B2 identify reading guides on the Books shelf.
          </p>
          {trails.map((t) => (
            <section className="trail" key={t.title}>
              <h3>{t.title}</h3>
              <Rows entries={t.ids.map((id) => findPage(id)!)} />
            </section>
          ))}
        </>
      ) : tab === "endnotes" ? (
        <>
          <h2>Endnotes &amp; further reading</h2>
          {volumes.map((v) => (
            <section
              className="trail"
              key={v.id}
              id={"end-" + v.id[0]}
              tabIndex={-1}
            >
              <h3>
                <a href={"#" + v.id}>
                  {v.id} · {v.title}
                </a>
              </h3>
              <p>{v.note}</p>
              {v.id === "1.0" && <ResearchTimeline />}
              {v.sources.map(([title, url]) => (
                <a
                  className="source"
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {title} ↗
                </a>
              ))}
            </section>
          ))}
        </>
      ) : (
        <>
          {tab === "abbreviations" && (
            <p>
              Abbreviations shorten a word or phrase. Initialisms such as GDP
              are read letter by letter. Acronyms such as NATO are pronounced as
              words.
            </p>
          )}
          <input
            className="term-filter"
            type="search"
            placeholder="Filter by term or meaning…"
            aria-label="Filter by term or meaning"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {matches.length ? (
            <Rows
              entries={matches.map((t) => ({
                id: t.id,
                title: t.term,
                detail: t.definition,
              }))}
            />
          ) : (
            <p role="status">No matching terms.</p>
          )}
        </>
      )}
    </section>
  );
}
