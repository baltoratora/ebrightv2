import { useEffect, useRef, useState, type CSSProperties } from "react";

const fonts = {
  Book: 'Georgia, "Times New Roman", serif',
  Sans: "var(--font-jakarta), sans-serif",
  Mono: 'var(--font-mono), ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace',
};
type Face = keyof typeof fonts;
type Preferences = { face: Face; size: number };
const defaults: Preferences = { face: "Mono", size: 100 };
const key = "baltoratora.library.type.v1";
const sizes = [90, 100, 110, 120, 130, 140, 150];

export function useReadingType() {
  const [prefs, setPrefs] = useState(defaults);
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key) || "null");
      if (
        saved &&
        typeof saved.face === "string" &&
        Object.hasOwn(fonts, saved.face) &&
        sizes.includes(saved.size)
      ) {
        setPrefs({ face: saved.face, size: saved.size });
      }
    } catch {
      // Keep the default when browser storage is unavailable or invalid.
    }
  }, []);
  function change(next: Preferences) {
    setPrefs(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // Preferences still work in memory for the current visit.
    }
  }
  return {
    prefs,
    change,
    style: {
      "--reading-scale": prefs.size / 100,
      "--reading-font": fonts[prefs.face],
    } as CSSProperties,
  };
}

export function ReadingTools({
  prefs,
  change,
}: ReturnType<typeof useReadingType>) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const at = sizes.indexOf(prefs.size);
  return (
    <div
      className="reading-tools"
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <button
        type="button"
        ref={toggle}
        title="Reading settings"
        aria-label="Reading settings"
        aria-expanded={open}
        aria-controls="reading-options"
        className="type-toggle"
        onClick={() => setOpen(!open)}
      >
        Aa
      </button>
      <div id="reading-options" hidden={!open}>
        <div role="group" aria-label="Reading font">
          {(Object.keys(fonts) as Face[]).map((face) => (
            <button
              key={face}
              style={{ fontFamily: fonts[face] }}
              aria-pressed={prefs.face === face}
              onClick={() => change({ ...prefs, face })}
            >
              {face}
            </button>
          ))}
        </div>
        <div role="group" aria-label="Text size">
          <button
            aria-label="Decrease text size"
            disabled={at === 0}
            onClick={() => change({ ...prefs, size: sizes[at - 1] })}
          >
            A−
          </button>
          <output>{prefs.size}%</output>
          <button
            aria-label="Increase text size"
            disabled={at === sizes.length - 1}
            onClick={() => change({ ...prefs, size: sizes[at + 1] })}
          >
            A+
          </button>
        </div>
        <button className="type-reset" onClick={() => change(defaults)}>
          Reset
        </button>
      </div>
    </div>
  );
}
