import type { CSSProperties } from "react";

// A line spelled in toy blocks: one block per letter in the product colours (k ink, n navy and
// gold, r red, y sun, w white), a small ball for the full stop. The heading keeps its words in
// aria-label; the blocks are decoration. On a stage (a canvas[data-stage] in the same section)
// public/stage.js draws each as a real block and a tap throws them; without one public/toys.js
// lets a tap (or the hint button) knock them down and stack them again.
export function Blocks({ as: Tag, id, label, lines, tones, hint }: {
  as: "h1" | "h2"; id: string; label: string; lines: readonly string[]; tones: string; hint?: string;
}) {
  let index = 0;
  return (
    <>
      <Tag id={id} className="blocks" lang="en" aria-label={label} data-toy="blocks">
        {lines.map((line) => (
          <span key={line} className="blocks-line">
            {[...line].map((letter, column) => {
              if (letter === " ") return <span key={column} className="blocks-gap" />;
              const i = index++;
              const tone = letter === "." ? "dot" : tones[i % tones.length];
              return <span key={column} className={`block block--${tone}`} style={{ "--i": i } as CSSProperties} aria-hidden="true" data-block>{letter}</span>;
            })}
          </span>
        ))}
      </Tag>
      {hint && <button type="button" className="blocks-hint" data-blocks-hint hidden>{hint}</button>}
    </>
  );
}
