import type { Book } from "@/lib/library/books";
import { Icon } from "./shared";

export function Emblem({ id }: { id: string }) {
  return (
    <svg
      className="emblem"
      aria-hidden="true"
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    >
      <circle cx="60" cy="60" r="49" />
      <circle cx="60" cy="60" r="45" strokeDasharray="1 3" />
      {id === "B1.0" ? (
        <>
          {Array.from({ length: 7 }, (_, i) => (
            <g key={i} transform={"rotate(" + (360 * i) / 7 + " 60 60)"}>
              <path d="M60 18 Q34 40 60 60 Q86 40 60 18Z" />
              <path d="M60 22 V45" />
              <circle cx="60" cy="11" r="2" fill="currentColor" />
            </g>
          ))}
          <circle cx="60" cy="60" r="8" fill="currentColor" />
        </>
      ) : (
        <>
          <circle cx="66" cy="42" r="14" fill="currentColor" />
          <path d="M15 70 43 41 78 78M24 79 46 54 56 66 60 63M60 59 75 50 80 55 85 51 104 71M31 84H88 M43 90H76M51 96H70 M53 78H29 L42 64 M74 67 L82 61 100 76M80 73H92" />
        </>
      )}
    </svg>
  );
}
export function BookCover({ book, read }: { book: Book; read: string[] }) {
  const count = book.chapters.filter((c) => read.includes(c.id)).length;
  return (
    <a className="cover guide-cover" href={"#" + book.id} data-guide={book.id}>
      <span className="binding" aria-hidden="true" />
      <span className="frame" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>
      <Emblem id={book.id} />
      <span className="volume-id">
        {book.id.split(".")[0]} · {book.author}
      </span>
      <span className="cover-title">{book.title}</span>
      <span className="cover-count">
        {count
          ? count + " / " + book.chapters.length + " read"
          : book.chapters.length + " sections"}{" "}
        <Icon name="arrow" />
      </span>
    </a>
  );
}
