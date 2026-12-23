"use client";
import { books } from "@/lib/library/books";
import { BookCover } from "./BookCover";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  findPage,
  topics,
  volumes,
  searchLibrary,
  type Volume,
} from "@/lib/library/catalogue";
import {
  emptyJournal,
  type Journal,
  record,
  restore,
  shelfKey,
  toggle,
} from "@/lib/library/journal";
import { useReadingType } from "./ReadingTools";
import { NotesList, useNotebook } from "./Notebook";
import { Reader } from "./Reader";
import { Reference, referenceTabs } from "./Reference";
import { Icon, Rows } from "./shared";

function ReadingRoom() {
  const light = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const follow = (e: PointerEvent) => {
      if (reduced.matches || !light.current) return;
      light.current.style.transform =
        "translate3d(" + e.clientX + "px," + e.clientY + "px,0)";
    };
    window.addEventListener("pointermove", follow);
    return () => window.removeEventListener("pointermove", follow);
  }, []);
  return (
    <div className="hall" aria-hidden="true">
      <div ref={light} className="lamplight" />
      {Array.from({ length: 44 }, (_, i) => (
        <i
          key={i}
          style={{
            left: ((i * 47.73) % 100) + "%",
            top: ((i * i * 3.13) % 100) + "%",
            animationDelay: -i * 0.67 + "s",
            animationDuration: 9 + (i % 8) + "s",
          }}
        />
      ))}
    </div>
  );
}

function Cover({ volume: v, read }: { volume: Volume; read: string[] }) {
  const count = v.topics.filter((t) => read.includes(t.id)).length;
  return (
    <a className="cover" href={"#" + v.id} data-volume={v.id[0]}>
      <span className="binding" aria-hidden="true" />
      <span className="frame" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>
      <span className="plate" aria-hidden="true" />
      <span className="volume-id">{v.id}</span>
      <span className="cover-title">{v.title}</span>
      <span className="cover-count">
        {count
          ? count + " / " + v.topics.length + " read"
          : v.topics.length + " topics"}{" "}
        <Icon name="arrow" />
      </span>
    </a>
  );
}

function Shelf({ journal, guides }: { journal: Journal; guides: boolean }) {
  const [query, setQuery] = useState("");
  const [list, setList] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const last = findPage(journal.visits[0]?.id);
  const results = searchLibrary(query);
  useEffect(() => {
    const shortcut = (e: KeyboardEvent) => {
      if (
        e.key === "/" &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        document.activeElement !== input.current
      ) {
        e.preventDefault();
        input.current?.focus();
      }
    };
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);
  return (
    <>
      <header className="library-hero">
        <div className="ornament">
          <Icon name="book" />
        </div>
        <h1>The Library</h1>
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            if (results.length) location.hash = results[0].id;
          }}
        >
          <Icon name="search" />
          <input
            type="text"
            ref={input}
            aria-label="Search the library"
            placeholder="Search books, topics, or terms…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setQuery("");
            }}
          />
          {query ? (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => {
                setQuery("");
                input.current?.focus();
              }}
            >
              <Icon name="x" />
            </button>
          ) : (
            <kbd>/</kbd>
          )}
        </form>
        {last && !query.trim() && (
          <a className="resume" href={"#" + last.id}>
            Continue reading · {last.id} {last.title} <Icon name="arrow" />
          </a>
        )}
      </header>
      {query.trim() ? (
        <section className="sheet result-sheet">
          <h2 role="status">
            {results.length
              ? results.length + " result" + (results.length === 1 ? "" : "s")
              : "No matches"}
          </h2>
          {results.length ? (
            <Rows entries={results} />
          ) : (
            <p>Try a subject, a number like 1.1, or a term like “memory”.</p>
          )}
        </section>
      ) : (
        <section aria-label="Library shelves">
          <nav className="shelves" aria-label="Choose a shelf">
            <a aria-current={!guides ? "page" : undefined} href="#shelf">
              Encyclopedia
            </a>
            <a aria-current={guides ? "page" : undefined} href="#books">
              Books
            </a>
          </nav>
          <div className="shelf-heading">
            <h2>{guides ? "Reading guides" : "All volumes"}</h2>
            <span className="gold-rule" />
            <div className="view-mode">
              <button
                aria-label="Book view"
                aria-pressed={!list}
                onClick={() => setList(false)}
              >
                <Icon name="grid" />
              </button>
              <button
                aria-label="List view"
                aria-pressed={list}
                onClick={() => setList(true)}
              >
                <Icon name="list" />
              </button>
            </div>
          </div>
          {list ? (
            <div className="sheet">
              <Rows
                entries={
                  guides
                    ? books.map((b) => ({
                        ...b,
                        detail:
                          b.author + " · " + b.chapters.length + " sections",
                      }))
                    : volumes.map((v) => ({
                        ...v,
                        detail: v.topics.length + " topics",
                      }))
                }
              />
            </div>
          ) : (
            <div className={guides ? "shelf books-shelf" : "shelf"}>
              {guides
                ? books.map((b) => (
                    <BookCover key={b.id} book={b} read={journal.read} />
                  ))
                : volumes.map((v) => (
                    <Cover key={v.id} volume={v} read={journal.read} />
                  ))}
            </div>
          )}
        </section>
      )}
    </>
  );
}

function Activity({
  journal,
  clear,
  saved,
  remove,
}: {
  journal: Journal;
  clear: () => void;
  saved: boolean;
  remove: (id: string) => void;
}) {
  const [confirm, setConfirm] = useState(false);
  const data = saved
    ? journal.saved.map((id) => ({ id, detail: "" }))
    : journal.visits.map((v) => ({
        id: v.id,
        detail: new Date(v.time).toLocaleString(undefined, {
          dateStyle: "medium",
          timeStyle: "short",
        }),
      }));
  return (
    <section className="sheet">
      <h1>{saved ? "Bookmarks" : "Reading history"}</h1>
      <p>
        {saved
          ? "Saved in this browser."
          : journal.read.filter((id) => !id.startsWith("B")).length +
            " of " +
            topics.length +
            " topics read · " +
            journal.read.filter((id) => id.startsWith("B")).length +
            " guide sections read · Last 200 visits in this browser."}
      </p>
      {data.length === 0 ? (
        <p>
          {saved
            ? "Use the bookmark on a page to save it here."
            : "Open a volume or topic to start your reading log."}
        </p>
      ) : (
        <>
          {!saved && (
            <div className="clear-history">
              {confirm ? (
                <>
                  <span>Clear visits? Bookmarks and progress will stay.</span>
                  <button
                    className="paper-btn"
                    onClick={() => setConfirm(false)}
                  >
                    Cancel
                  </button>
                  <button
                    className="paper-btn primary"
                    onClick={() => {
                      clear();
                      setConfirm(false);
                    }}
                  >
                    Clear visits
                  </button>
                </>
              ) : (
                <button className="paper-btn" onClick={() => setConfirm(true)}>
                  Clear history
                </button>
              )}
            </div>
          )}
          <Rows
            entries={data.map((d) => ({ ...d, title: findPage(d.id)!.title }))}
            remove={saved ? remove : undefined}
          />
        </>
      )}
    </section>
  );
}

export function Library() {
  const readingType = useReadingType();
  const notebook = useNotebook();
  const [route, setRoute] = useState("shelf");
  const [journal, setJournal] = useState<Journal>(emptyJournal);
  const [temporary, setTemporary] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const main = useRef<HTMLElement>(null);
  const active = useRef<string | null>(null);
  const page = findPage(route);
  const guides = route === "books" || !!page?.id.startsWith("B");
  const isRef =
    Object.hasOwn(referenceTabs, route) || /^note-[1-9]$/.test(route);
  const onShelf = route === "shelf" || route === "books";
  useEffect(() => {
    try {
      setJournal(restore(localStorage.getItem(shelfKey)));
    } catch {
      setTemporary(true);
    }
    setLoaded(true);
    const visit = () => {
      const hash = location.hash.slice(1) || "shelf";
      const id = hash;
      const valid = !!findPage(id);
      const dest =
        valid ||
        ["shelf", "books", "bookmarks", "history"].includes(hash) ||
        Object.hasOwn(referenceTabs, hash) ||
        /^note-[1-9]$/.test(hash)
          ? hash
          : "shelf";
      if (valid && active.current !== id) {
        const time = Date.now();
        setJournal((j) => record(j, id, time));
      }
      active.current = valid ? id : null;
      setRoute(dest);
    };
    visit();
    window.addEventListener("hashchange", visit);
    return () => window.removeEventListener("hashchange", visit);
  }, []);
  useEffect(() => {
    if (!loaded || temporary) return;
    try {
      localStorage.setItem(shelfKey, JSON.stringify(journal));
    } catch {
      setTemporary(true);
    }
  }, [loaded, temporary, journal]);
  useEffect(() => {
    const title =
      page?.title ||
      (isRef
        ? "Reference"
        : route === "history"
          ? "Reading history"
          : route === "bookmarks"
            ? "Bookmarks"
            : "");
    document.title = (title ? title + " · " : "") + "The Library · baltoratora";
    const target = route.startsWith("note-")
      ? document.getElementById("end-" + route.slice(5))
      : null;
    if (target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: "center" });
    } else {
      window.scrollTo(0, 0);
      if (!onShelf) main.current?.focus({ preventScroll: true });
    }
  }, [route, isRef, page, onShelf]);
  const flip = (key: "saved" | "read", id: string) =>
    setJournal((j) => ({ ...j, [key]: toggle(j[key], id) }));
  return (
    <div
      className={page ? "library is-reading" : "library"}
      style={readingType.style}
    >
      <ReadingRoom />
      <nav className="library-nav" aria-label="Library navigation">
        {onShelf ? (
          <Link href="/" className="lib-back">
            <Icon name="back" />
            baltoratora
          </Link>
        ) : (
          <a className="lib-back" href={guides ? "#books" : "#shelf"}>
            <Icon name="back" />
            Library
          </a>
        )}
        <a
          href="#bookmarks"
          aria-label="Bookmarks"
          aria-current={route === "bookmarks" ? "page" : undefined}
        >
          <Icon name="bookmark" />
          <span>Bookmarks</span>
        </a>
        <a
          href="#history"
          aria-label="History"
          aria-current={route === "history" ? "page" : undefined}
        >
          <Icon name="history" />
          <span>History</span>
        </a>
        <a
          href="#glossary"
          aria-label="Reference"
          aria-current={isRef ? "page" : undefined}
        >
          <Icon name="reference" />
          <span>Reference</span>
        </a>
      </nav>
      <main ref={main} tabIndex={-1} className="reading-space">
        {temporary && (
          <p role="status">
            Browser storage is unavailable. Reading activity will only last for
            this visit.
          </p>
        )}
        {onShelf ? (
          <Shelf key={route} journal={journal} guides={guides} />
        ) : page ? (
          <Reader
            readingType={readingType}
            notebook={notebook}
            page={page}
            journal={journal}
            flip={flip}
          />
        ) : isRef ? (
          <Reference key={route} route={route} />
        ) : (
          <>
            {" "}
            <Activity
              key={route}
              journal={journal}
              saved={route === "bookmarks"}
              clear={() => setJournal((j) => ({ ...j, visits: [] }))}
              remove={(id) => flip("saved", id)}
            />
            {route === "bookmarks" &&
              Object.keys(notebook.notes).length > 0 && (
                <div className="sheet">
                  <NotesList notes={notebook.notes} />
                </div>
              )}
          </>
        )}
      </main>
    </div>
  );
}
