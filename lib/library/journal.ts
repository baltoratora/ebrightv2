import { findPage, topics } from "./catalogue";

type Visit = { id: string; time: number };
export type Journal = { visits: Visit[]; saved: string[]; read: string[] };
export const shelfKey = "baltoratora.library.v1";
export const emptyJournal: Journal = { visits: [], saved: [], read: [] };

export function restore(raw: string | null): Journal {
  if (!raw) return emptyJournal;
  const data = JSON.parse(raw);
  if (
    !data ||
    !Array.isArray(data.visits) ||
    !Array.isArray(data.saved) ||
    !Array.isArray(data.read)
  ) {
    return emptyJournal;
  }
  return {
    visits: data.visits
      .filter(
        (v: Visit) =>
          v &&
          findPage(v.id) &&
          Number.isSafeInteger(v.time) &&
          Math.abs(v.time) < 8.64e15,
      )
      .slice(0, 200),
    saved: data.saved.filter((id: string) => findPage(id)),
    read: data.read.filter((id: string) => topics.some((t) => t.id === id)),
  };
}

export function record(journal: Journal, id: string, time: number): Journal {
  if (!findPage(id)) return journal;
  return {
    ...journal,
    visits: [{ id, time }, ...journal.visits.slice(0, 199)],
  };
}

export function toggle(ids: string[], id: string) {
  return ids.includes(id) ? ids.filter((i) => i !== id) : [id, ...ids];
}
