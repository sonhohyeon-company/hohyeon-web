import type { Shot } from "../_data/products";
import { kinds, Phone, Picture, ScreenLink } from "./media";

// Highlights, as on Apple's product pages: large cards with a title and the screen rising from
// the bottom, and a glass pill of dots whose active dot fills while the gallery plays by itself.
// Without JavaScript the row still scrolls and every dot is an anchor; public/gallery.js plays it.
export function Highlights({ id, title, shots, framed = false }: { id: string; title: string; shots: readonly Shot[]; framed?: boolean }) {
  const kind = framed ? kinds.app : kinds.store;
  const cardId = (index: number) => `${id}-shot-${index + 1}`;
  return (
    <div className={`hl${framed ? " hl--framed" : ""}`} data-gallery role="region" aria-roledescription="carousel" aria-label={`${title} 화면`}>
      <ul className="hl-track">
        {shots.map((shot, index) => (
          <li key={shot.name} id={cardId(index)} className="hl-card" aria-roledescription="slide" aria-label={`${index + 1} / ${shots.length}`}>
            <div className="hl-copy">
              <h3 className="hl-title">{shot.title}</h3>
              <p className="hl-text">{shot.text}</p>
            </div>
            <ScreenLink screen={shot} kind={kind}>
              {framed ? (
                <Phone screen={shot} kind={kind} sizes="(max-width: 760px) 62vw, 300px" />
              ) : (
                <Picture screen={shot} kind={kind} sizes="(max-width: 760px) 66vw, 330px" />
              )}
            </ScreenLink>
          </li>
        ))}
      </ul>
      <div className="hl-controls">
        <p className="hl-dots">
          {shots.map((shot, index) => (
            <a key={shot.name} href={`#${cardId(index)}`} data-hl-to={index} aria-current={index === 0} aria-label={`${index + 1}번째 화면: ${shot.title}`} />
          ))}
        </p>
        <button type="button" className="hl-play" data-hl-play aria-label="자동 넘김 멈추기" hidden />
      </div>
    </div>
  );
}
