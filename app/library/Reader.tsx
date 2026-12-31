import { useEffect, useRef, useState } from "react";
import {
  volumes,
  findPage,
  pages,
  sectionsFor,
  guidePages,
} from "@/lib/library/catalogue";
import { books } from "@/lib/library/books";
import { features, exercises } from "@/lib/library/sections";
import type { Journal } from "@/lib/library/journal";
import { models } from "@/lib/library/economics/models";
import { closingQuestions as economicsQuestions } from "@/lib/library/economics";
import {
  closingQuestions as historyQuestions,
  maps,
} from "@/lib/library/history";
import {
  closingQuestions as geopoliticsQuestions,
  scenarios,
  exerciseLabel,
} from "@/lib/library/geopolitics";
import {
  closingQuestions as politicsQuestions,
  scenarios as politicalScenarios,
  exerciseLabel as politicalLabel,
} from "@/lib/library/politics";
import {
  closingQuestions as languageQuestions,
  activities as languageActivities,
} from "@/lib/library/language";
import {
  closingQuestions as scienceQuestions,
  activities as scienceActivities,
} from "@/lib/library/science";
import {
  activities as techActivities,
  closingQuestions as techQuestions,
} from "@/lib/library/technology";
import {
  activities as earthActivities,
  closingQuestions as earthQuestions,
} from "@/lib/library/earth";
import { EarthLab } from "./Earth";
import { TechnologyLab } from "./Technology";
import { ScienceLab } from "./Science";
import { LanguageLab } from "./Language";
import { PoliticsLab } from "./Politics";
import { GeopoliticsLab } from "./Geopolitics";
import { EventMap, CompareHistory } from "./History";
import { EconomicsLab } from "./EconomicsLab";
import { ChapterSources, ResearchTimeline } from "./Research";
import { comparisons, closingQuestions } from "@/lib/library/psychology";
import { Comparison, AmbiguousSymbol } from "./Psychology";
import { ReadingTools, type useReadingType } from "./ReadingTools";
import { Emblem } from "./BookCover";
import { Check, ColourTask } from "./Practice";
import { Notes, type useNotebook } from "./Notebook";
import { Icon, Rows } from "./shared";

type Props = {
  notebook: ReturnType<typeof useNotebook>;
  readingType: ReturnType<typeof useReadingType>;
  page: { title: string; id: string };
  journal: Journal;
  flip: (key: "read" | "saved", id: string) => void;
};

function Related({ id }: { id: string }) {
  const t = findPage(id)!;
  return (
    <p className="connection">
      Related reading ·{" "}
      <a href={"#" + id}>
        {t.id} {t.title}
      </a>
    </p>
  );
}

export function Reader({ page, readingType, journal, flip, notebook }: Props) {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const contents = useRef<HTMLDivElement>(null);
  const [code, n, sub] = page.id.split(".");
  const parent = code + "." + n;
  const volume = volumes.find((v) => v.id === code + ".0");
  const book = books.find((b) => b.id === code + ".0");
  const collection = book ?? volume!;
  const chapters = book?.chapters ?? volume!.topics;
  const topic = volume?.topics.find((t) => t.id === parent);
  const chapter = book?.chapters.find((c) => c.id === page.id);
  const extra = features.find((f) => f.id === page.id);
  const study = exercises.get(parent);
  const comparison = comparisons.get(page.id);
  const question =
    closingQuestions.get(page.id) ??
    economicsQuestions.get(page.id) ??
    historyQuestions.get(page.id) ??
    geopoliticsQuestions.get(page.id) ??
    politicsQuestions.get(page.id) ??
    languageQuestions.get(page.id) ??
    scienceQuestions.get(page.id) ??
    techQuestions.get(page.id) ??
    earthQuestions.get(page.id);
  const earthActivity = earthActivities.get(page.id);
  const techActivity = techActivities.get(page.id);
  const scienceActivity = scienceActivities.get(page.id);
  const languageActivity = languageActivities.get(page.id);
  const activity = politicalScenarios.get(page.id);
  const scenario = scenarios.get(page.id);
  const map = maps.get(page.id);
  const model = models[page.id];
  const detail = sectionsFor(parent);
  const sequence = book ? guidePages : pages;
  const i = sequence.findIndex((t) => t.id === parent);
  const step = Number(sub || 0);
  const paragraphs = extra?.body ?? [
    chapter?.body ??
      (topic ? (sub ? topic.example : topic.body) : collection.intro),
  ];
  const highlight = (p: string) =>
    notebook.notes[page.id]?.marked.includes(p) ? <mark>{p}</mark> : p;
  const prior = sequence[i - 1];
  const previous =
    step === 1
      ? topic
      : step > 1
        ? detail[step - 2]
        : prior
          ? (sectionsFor(prior.id).at(-1) ?? prior)
          : undefined;
  const next = detail[step] ?? sequence[i + 1];
  const count = chapters.filter((t) => journal.read.includes(t.id)).length;
  const saved = journal.saved.includes(page.id);
  const read = journal.read.includes(parent);
  const list = [
    collection,
    ...chapters.flatMap((t) => [t, ...(t.id === parent ? detail : [])]),
  ];
  useEffect(() => {
    setOpen(false);
  }, [page.id]);
  useEffect(() => {
    const list = contents.current;
    const current = list?.querySelector<HTMLElement>('[aria-current="page"]');
    if (list && current)
      list.scrollTop = current.offsetTop - list.clientHeight / 2;
  }, [page.id, open]);
  return (
    <div
      className={open ? "reader browsing" : "reader"}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          menu.current?.focus();
        }
      }}
    >
      <aside className="contents">
        <div className="volume-name">
          <a href={"#" + collection.id}>
            {collection.id} · {collection.title}
          </a>
        </div>
        <div className="fraction">
          {count} of {chapters.length} {book ? "sections" : "topics"} read
        </div>
        <progress
          value={count}
          max={chapters.length}
          aria-label="Reading progress"
        />
        <button
          ref={menu}
          aria-expanded={open}
          aria-controls="page-list"
          onClick={() => setOpen(!open)}
        >
          <Icon name="list" />
          Contents{" "}
          <span className="mobile-volume">
            {collection.id} · {collection.title}
          </span>
          <span aria-hidden="true">{open ? "−" : "+"}</span>
        </button>
        <div id="page-list" className={open ? "expanded" : ""} ref={contents}>
          {list.map((t) => (
            <a
              className={t.id.split(".").length > 2 ? "nested" : undefined}
              key={t.id}
              href={"#" + t.id}
              aria-current={page.id === t.id ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              <span className="folio">{t.id}</span>
              <span>{t.id === collection.id ? "Overview" : t.title}</span>
              {journal.read.includes(t.id) && <span aria-label="Read">✓</span>}
            </a>
          ))}
        </div>
      </aside>
      <article
        className="leaf"
        key={page.id}
        data-volume={code}
        tabIndex={0}
        aria-labelledby="reading-title"
      >
        <div className="page-heading">
          <span className="folio">{page.id}</span>
          <span className="gold-rule" />
          <ReadingTools {...readingType} />
          <button
            className="save-page"
            aria-pressed={saved}
            aria-label={saved ? "Remove bookmark" : "Bookmark page"}
            title={saved ? "Remove bookmark" : "Bookmark page"}
            onClick={() => flip("saved", page.id)}
          >
            <Icon name="bookmark" filled={saved} />
          </button>
        </div>
        {n === "0" &&
          (book ? (
            <Emblem id={book.id} />
          ) : (
            <span className="plate" aria-hidden="true" />
          ))}
        {topic && sub && (
          <a className="parent-link" href={"#" + topic.id}>
            {topic.id} · {topic.title}
          </a>
        )}
        {book && (
          <div className="guide-line">
            {chapter ? book.title + " · " : "Reading guide · "}
            {book.author}
          </div>
        )}
        <h1 id="reading-title">{page.title}</h1>
        {book ? (
          chapter ? (
            <>
              <p>{highlight(chapter.body)}</p>
              <h2>For reflection</h2>
              <p>{chapter.prompt}</p>
              <Related id={chapter.related} />
            </>
          ) : (
            <>
              <p>{highlight(book.intro)}</p>
              <h2>In this guide</h2>
              <Rows entries={book.chapters} />
            </>
          )
        ) : topic ? (
          !sub ? (
            <>
              <p>
                {highlight(topic.body)}
                <sup>
                  <button
                    className="foot-link"
                    aria-label={"Footnote 1, " + topic.term}
                    onClick={() => {
                      const el = document.getElementById("definition");
                      el?.focus({ preventScroll: true });
                      el?.scrollIntoView({ block: "center" });
                    }}
                  >
                    [1]
                  </button>
                </sup>
              </p>
              <aside id="definition" className="footnote" tabIndex={-1}>
                <strong>1. {topic.term}</strong> — {topic.definition}
              </aside>
              <h2>
                {detail.length > 1 ? "In this chapter" : "Explore the example"}
              </h2>
              <Rows
                entries={detail.map((entry) => ({
                  id: entry.id,
                  title: entry.title,
                  detail: models[entry.id]
                    ? "Interactive exercise"
                    : maps.has(entry.id)
                      ? "Interactive map & timeline"
                      : (exerciseLabel(entry.id) ??
                        politicalLabel(entry.id) ??
                        languageActivities.get(entry.id)?.kind ??
                        scienceActivities.get(entry.id)?.kind ??
                        techActivities.get(entry.id)?.kind ??
                        earthActivities.get(entry.id)?.kind),
                }))}
              />
              {sequence[i + 1] && (
                <a className="parent-link skip" href={"#" + sequence[i + 1].id}>
                  Skip to {sequence[i + 1].id} · {sequence[i + 1].title}
                </a>
              )}
            </>
          ) : extra ? (
            <>
              {map && <EventMap map={map} key={page.id} />}
              {extra.body.map((p) => (
                <p key={p}>{highlight(p)}</p>
              ))}
              {scenario && <GeopoliticsLab key={page.id} item={scenario} />}
              {activity && <PoliticsLab key={page.id} item={activity} />}
              {languageActivity && (
                <LanguageLab key={page.id} item={languageActivity} />
              )}
              {earthActivity && <EarthLab key={page.id} item={earthActivity} />}
              {techActivity && (
                <TechnologyLab key={page.id} item={techActivity} />
              )}
              {scienceActivity && (
                <ScienceLab key={page.id} item={scienceActivity} />
              )}
              {comparison && <Comparison lab={comparison} />}
              {model && <EconomicsLab model={model} />}
              {page.id === "1.20.3" && <AmbiguousSymbol />}
              {question && <Check item={question} />}
              <h2>For reflection</h2>
              <p>{extra.prompt}</p>
              <Related id={extra.related} />
            </>
          ) : (
            <>
              <p>{highlight(topic.example)}</p>
              {parent === "1.1" && <ColourTask />}
              {study && (
                <>
                  <Check item={study} />
                  <Related id={study.related} />
                </>
              )}
              <details className="footnote">
                <summary>{topic.term}</summary>
                {topic.definition}
              </details>
            </>
          )
        ) : (
          <>
            <p>{highlight(collection.intro)}</p>
            <ResearchTimeline volume={page.id} />
            {page.id === "3.0" && <CompareHistory />}
            {page.id === "4.0" && (
              <p className="connection">
                Try <a href="#4.14.5">Malacca and Lombok</a>,{" "}
                <a href="#4.5.5">a flood warning agreement</a> or{" "}
                <a href="#4.3.5">a power comparison</a>.
              </p>
            )}
            {page.id === "5.0" && (
              <p className="connection">
                Try <a href="#5.6.5">the election simulator</a>,{" "}
                <a href="#5.5.5">three branches of government</a> or{" "}
                <a href="#5.24.5">a monthly benefit budget</a>.
              </p>
            )}
            {page.id === "6.0" && (
              <p className="connection">
                Try <a href="#6.3.5">a sentence that changes direction</a>,{" "}
                <a href="#6.10.5">a Malay–English group chat</a> or{" "}
                <a href="#6.13.5">the line break workshop</a>.
              </p>
            )}
            {page.id === "7.0" && (
              <p className="connection">
                Try <a href="#7.1.5">flower inheritance</a>,{" "}
                <a href="#7.7.5">hydrogen’s spectrum</a> or{" "}
                <a href="#7.10.5">a shift in daily temperatures</a>.
              </p>
            )}
            {page.id === "8.0" && (
              <p className="connection">
                Trace <a href="#8.3.5">a binary search</a>,{" "}
                <a href="#8.5.5">forecast attendance</a> or{" "}
                <a href="#8.12.5">try three booking screens</a>.
              </p>
            )}
            {page.id === "9.0" && (
              <p className="connection">
                Explore <a href="#9.1.4">Mount Kinabalu</a>,{" "}
                <a href="#9.9.5">map a flood</a> or{" "}
                <a href="#9.16.5">mix two tributaries</a>.
              </p>
            )}
            <h2>Where to begin</h2>
            <p>
              Start with <a href={"#" + chapters[0].id}>{chapters[0].title}</a>{" "}
              or choose any of the {chapters.length} topics in the contents.
            </p>
          </>
        )}
        <ChapterSources id={parent} />
        <Notes id={page.id} paragraphs={paragraphs} notebook={notebook} />
        <div className="page-options">
          {book ? (
            <a href={book.source} target="_blank" rel="noopener noreferrer">
              {book.sourceTitle} ↗
            </a>
          ) : (
            <a href={"#note-" + code}>Endnotes &amp; further reading</a>
          )}
          {n !== "0" && (
            <button
              className="paper-btn"
              aria-pressed={read}
              onClick={() => flip("read", parent)}
            >
              {read && <Icon name="check" />}
              {read ? "Read" : sub ? "Mark topic as read" : "Mark as read"}
            </button>
          )}
        </div>
      </article>
      <nav className="turn" aria-label="Turn pages">
        {previous && (
          <a href={"#" + previous.id} title={previous.title}>
            <Icon name="back" /> Previous
          </a>
        )}
        {next ? (
          <a
            className="paper-btn primary"
            href={"#" + next.id}
            title={next.title}
          >
            {n === "0" ? "Start reading" : "Next"}
            <span className="next-id"> · {next.id}</span>
            <Icon name="arrow" />
          </a>
        ) : (
          <a className="paper-btn primary" href={book ? "#books" : "#shelf"}>
            {book ? "All books" : "All volumes"}
            <Icon name="arrow" />
          </a>
        )}
      </nav>
    </div>
  );
}
