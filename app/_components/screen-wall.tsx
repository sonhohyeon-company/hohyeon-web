import type { CSSProperties } from "react";
import type { Shot } from "../_data/products";
import { kinds, Phone, Picture, ScreenLink } from "./media";

// Every screen of a product at once, nothing to swipe: two tilted rows that drift past in
// opposite directions (paused on hover, still for reduced motion). A row repeats its screens
// until it is long enough to fill the plane, and drifts by one set so the loop is seamless;
// only the first set is announced and focusable.
const roundsFor = (length: number) => Math.max(3, Math.ceil(12 / length));
export function ScreenWall({ title, shots, framed = false }: { title: string; shots: readonly Shot[]; framed?: boolean }) {
  const kind = framed ? kinds.app : kinds.store;
  const rows = [shots.filter((_, index) => index % 2 === 0), shots.filter((_, index) => index % 2 === 1)];
  return (
    <div className={`wall${framed ? " wall--framed" : ""}`} data-gallery role="region" aria-label={`${title} 화면`}>
      <div className="wall-plane">
        {rows.map((row, rowIndex) => {
          const rounds = roundsFor(row.length);
          return (
          <ul key={rowIndex} className="wall-row" style={{ "--shift": `${-100 / rounds}%` } as CSSProperties}>
            {Array.from({ length: rounds }, (_, round) => round).flatMap((round) => row.map((shot) => {
              const copy = round > 0;
              return (
              <li key={`${shot.name}-${round}`} className="wall-item" aria-hidden={copy || undefined}>
                <ScreenLink screen={shot} kind={kind} copy={copy}>
                  {framed ? (
                    <Phone screen={shot} kind={kind} sizes="(max-width: 760px) 40vw, 200px" copy={copy} />
                  ) : (
                    <Picture screen={shot} kind={kind} sizes="(max-width: 760px) 42vw, 220px" copy={copy} />
                  )}
                </ScreenLink>
                <p className="wall-label" aria-hidden="true">{shot.title}</p>
              </li>
              );
            }))}
          </ul>
          );
        })}
      </div>
    </div>
  );
}

/** What each screen shows, as text: readable without the pictures, and for search */
export function Features({ shots }: { shots: readonly Shot[] }) {
  return (
    <ol className="features">
      {shots.map((shot, index) => (
        <li key={shot.name}>
          <span className="feature-num" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <h4>{shot.title}</h4>
          <p>{shot.text}</p>
        </li>
      ))}
    </ol>
  );
}
