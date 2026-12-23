const shapes = {
  back: "M20 12H4m7-7-7 7 7 7",
  arrow: "M4 12h16m-7-7 7 7-7 7",
  x: "M6 6l12 12M18 6 6 18",
  check: "m4 12 5 5L20 6",
  history: "M3 4v6h6M3 10a9 9 0 1 1 1.5 7M12 7v5l3 2",
  bookmark: "M6 3h12a1 1 0 0 1 1 1v17l-7-5-7 5V4a1 1 0 0 1 1-1Z",
  book: "M12 20c-3-2-6-3-11-2V5c4-1 8 0 11 2 3-2 7-3 11-2v13c-5-1-8 0-11 2ZM12 7v13M4 8q3 0 5 1.5M4 11q3 0 5 1.5M20 8q-3 0-5 1.5M20 11q-3 0-5 1.5",
  reference: "M3 3h4v18H3zM10 3h3v18h-3zM15 5l4-1 3 16-4 1zM3 7h4M10 16h3",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  list: "M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5",
  search: "M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5",
};

export function Icon({
  name,
  filled = false,
}: {
  name: keyof typeof shapes;
  filled?: boolean;
}) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={shapes[name]} />
    </svg>
  );
}

export function Rows({
  entries,
  remove,
}: {
  entries: { id: string; title: string; detail?: string }[];
  remove?: (id: string) => void;
}) {
  return (
    <ul className="lib-rows">
      {entries.map(({ id, title, detail }, i) => (
        <li key={id + "-" + i}>
          <a href={"#" + id}>
            <span className="folio">{id}</span>
            <span>
              {title}
              {detail && <small>{detail}</small>}
            </span>
            <Icon name="arrow" />
          </a>
          {remove && (
            <button
              aria-label={"Remove bookmark for " + title}
              onClick={() => remove(id)}
            >
              <Icon name="x" />
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}

export function Switcher({
  labels,
  active,
  choose,
  label,
}: {
  labels: string[];
  active: number;
  choose: (i: number) => void;
  label: string;
}) {
  return (
    <div className="lab-controls" role="group" aria-label={label}>
      {labels.map((text, i) => (
        <button
          className="paper-btn"
          key={text}
          aria-pressed={active === i}
          onClick={() => choose(i)}
        >
          {text}
        </button>
      ))}
    </div>
  );
}
