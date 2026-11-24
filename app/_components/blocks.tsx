// A line spelled in toy blocks, one storey per line: one block per letter in the product colours
// (k ink, n navy and gold, r red, y sun, w white), a small ball for the full stop. The heading keeps
// its words in aria-label; the blocks are decoration. This is the still picture: where the world
// runs (world/main.js) the same wall is built of real bricks in its place and these are hidden.
export function Blocks({ as: Tag, id, label, lines, tones }: {
  as: "h1" | "h2"; id: string; label: string; lines: readonly string[]; tones: string;
}) {
  let index = 0;
  return (
    <Tag id={id} className="blocks" lang="en" aria-label={label}>
      {lines.map((line) => (
        <span key={line} className="blocks-line">
          {[...line].map((letter, column) => {
            const tone = letter === "." ? "dot" : tones[index++ % tones.length];
            return <span key={column} className={`block block--${tone}`} aria-hidden="true">{letter}</span>;
          })}
        </span>
      ))}
    </Tag>
  );
}
