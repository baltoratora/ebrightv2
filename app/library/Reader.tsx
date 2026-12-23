import { useEffect, useRef, useState } from "react";
import { pages, type Volume, type Topic } from "@/lib/library/catalogue";
import type { Journal } from "@/lib/library/journal";
import { ReadingTools, type useReadingType } from "./ReadingTools";
import { Icon } from "./shared";

type Props = {
  readingType: ReturnType<typeof useReadingType>;
  volume: Volume;
  topic?: Topic;
  journal: Journal;
  flip: (key: "read" | "saved", id: string) => void;
};

export function Reader({ readingType, volume, topic, journal, flip }: Props) {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const contents = useRef<HTMLDivElement>(null);
  const footnote = useRef<HTMLElement>(null);
  const page = topic ?? volume;
  const position = pages.findIndex((p) => p.id === page.id);
  const previous = pages[position - 1],
    next = pages[position + 1];
  const count = volume.topics.filter((t) => journal.read.includes(t.id)).length;
  const saved = journal.saved.includes(page.id);
  const read = journal.read.includes(page.id);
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
          <a href={"#" + volume.id}>
            {volume.id} · {volume.title}
          </a>
        </div>
        <div className="fraction">
          {count} of {volume.topics.length} topics read
        </div>
        <progress
          value={count}
          max={volume.topics.length}
          aria-label="Volume progress"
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
            {volume.id} · {volume.title}
          </span>
          <span aria-hidden="true">{open ? "−" : "+"}</span>
        </button>
        <div id="page-list" className={open ? "expanded" : ""} ref={contents}>
          {[volume, ...volume.topics].map((t) => (
            <a
              key={t.id}
              aria-current={page.id === t.id ? "page" : undefined}
              href={"#" + t.id}
              onClick={() => setOpen(false)}
            >
              <span className="folio">{t.id}</span>
              <span>{t.id === volume.id ? "Overview" : t.title}</span>
              {journal.read.includes(t.id) && <span aria-label="Read">✓</span>}
            </a>
          ))}
        </div>
      </aside>
      <article
        className="leaf"
        key={page.id}
        data-volume={volume.id[0]}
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
        {!topic && <span className="plate" aria-hidden="true" />}
        <h1 id="reading-title">{page.title}</h1>
        {topic ? (
          <>
            <p>
              {topic.body}
              <sup>
                <button
                  className="foot-link"
                  aria-label={"Footnote 1, " + topic.term}
                  onClick={() => {
                    footnote.current?.focus({ preventScroll: true });
                    footnote.current?.scrollIntoView({ block: "center" });
                  }}
                >
                  [1]
                </button>
              </sup>
            </p>
            <section id="example" tabIndex={-1}>
              <h2>
                <a href={"#" + topic.id + ".1"}>
                  <span className="folio">{topic.id}.1</span> {topic.heading}
                </a>
              </h2>
              <p>{topic.example}</p>
            </section>
            <aside className="footnote" tabIndex={-1} ref={footnote}>
              <strong>1. {topic.term}</strong> — {topic.definition}
            </aside>
          </>
        ) : (
          <>
            <p>{volume.intro}</p>
            <h2>Where to begin</h2>
            <p>
              Start with{" "}
              <a href={"#" + volume.topics[0].id}>{volume.topics[0].title}</a>{" "}
              or choose any of the {volume.topics.length} topics in the
              contents.
            </p>
          </>
        )}
        <div className="page-options">
          <a href={"#note-" + volume.id[0]}>Endnotes &amp; further reading</a>
          {topic && (
            <button
              className="paper-btn"
              aria-pressed={read}
              onClick={() => flip("read", page.id)}
            >
              {read && <Icon name="check" />}
              {read ? "Read" : "Mark as read"}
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
            {topic ? "Next" : "Start reading"}
            <span className="next-id"> · {next.id}</span>
            <Icon name="arrow" />
          </a>
        ) : (
          <a className="paper-btn primary" href="#shelf">
            All volumes <Icon name="arrow" />
          </a>
        )}
      </nav>
    </div>
  );
}
