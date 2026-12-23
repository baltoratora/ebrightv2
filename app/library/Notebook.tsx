import { useEffect, useState } from "react";
import { findPage } from "@/lib/library/catalogue";
import { toggle } from "@/lib/library/journal";
import { Rows } from "./shared";

type Entry = { text: string; marked: string[] };
type Notebook = Record<string, Entry>;
const key = "baltoratora.library.notes.v1";

export function useNotebook() {
  const [notes, setNotes] = useState<Notebook>({});
  const [temporary, setTemporary] = useState(false);
  useEffect(() => {
    try {
      const saved: Notebook = JSON.parse(localStorage.getItem(key) || "{}");
      setNotes(
        Object.fromEntries(
          Object.entries(saved).filter(
            ([id, e]) =>
              findPage(id) &&
              typeof e?.text === "string" &&
              Array.isArray(e.marked) &&
              e.marked.every((p) => typeof p === "string"),
          ),
        ),
      );
    } catch {
      setTemporary(true);
    }
  }, []);
  function update(id: string, entry: Entry) {
    const next = { ...notes };
    if (!entry.text && !entry.marked.length) delete next[id];
    else next[id] = entry;
    setNotes(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
      setTemporary(false);
    } catch {
      setTemporary(true);
    }
  }
  return { notes, temporary, update };
}
export function NotesList({ notes }: { notes: Notebook }) {
  const entries = Object.entries(notes)
    .filter(([id]) => findPage(id))
    .map(([id, e]) => ({
      id,
      title: findPage(id)!.title,
      detail: [e.text, ...e.marked.map((p) => "“" + p + "”")]
        .filter(Boolean)
        .join(" · "),
    }));
  if (!entries.length) return null;
  return (
    <section className="notebook">
      <h2>My notes and highlights</h2>
      <Rows entries={entries} />
    </section>
  );
}
export function Notes({
  id,
  paragraphs,
  notebook,
}: {
  id: string;
  paragraphs: string[];
  notebook: ReturnType<typeof useNotebook>;
}) {
  const entry = notebook.notes[id] ?? { text: "", marked: [] };
  const marked = [...new Set([...paragraphs, ...entry.marked])];
  return (
    <details className="notes">
      <summary>
        {entry.text || entry.marked.length
          ? "My notes and highlights"
          : "Add a note or highlight"}
      </summary>
      <label>
        My note
        <textarea
          placeholder="What would you like to remember?"
          rows={3}
          value={entry.text}
          onChange={(e) =>
            notebook.update(id, { ...entry, text: e.target.value })
          }
        />
      </label>
      <small role="status">
        {notebook.temporary
          ? "Storage unavailable. Notes only last for this visit."
          : "Autosaved in this browser only. Find your notes in Bookmarks."}
      </small>
      <fieldset>
        <legend>Highlight a paragraph</legend>
        {marked.map((p, i) => (
          <label key={p}>
            <input
              type="checkbox"
              checked={entry.marked.includes(p)}
              onChange={() =>
                notebook.update(id, {
                  ...entry,
                  marked: toggle(entry.marked, p),
                })
              }
            />
            <span>
              {i + 1}. {p.length > 80 ? p.slice(0, 80) + "…" : p}
            </span>
          </label>
        ))}
      </fieldset>
    </details>
  );
}
