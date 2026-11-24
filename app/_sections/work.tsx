import type { CSSProperties } from "react";
import { commissionMail, services } from "../_data/site";

// For clients, one page: what can be handed over, as four tiles that land one by one, each pointing
// at the part of this page that proves it. The commission mail itself is in the last scene.
export function Work() {
  return (
    <section id="work" className="page" aria-labelledby="work-title">
      <div className="work shell">
        <h2 id="work-title" className="section-title" data-rise>{services.title}</h2>
        <p className="section-lead" data-rise>{services.lead}</p>
        <ul className="services">
          {services.items.map((item, i) => (
            <li key={item.title} data-rise style={{ "--i": i } as CSSProperties}>
              <span className="glyph" aria-hidden="true">{item.glyph}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <a className="text-link" href={item.proof.href}>{item.proof.label}</a>
            </li>
          ))}
        </ul>
        <p className="work-ask" data-rise>
          <a className="btn btn--tone" href={commissionMail}>프로젝트 의뢰하기</a>
          <span>{services.ask}</span>
        </p>
      </div>
    </section>
  );
}
