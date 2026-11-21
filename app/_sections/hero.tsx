import type { CSSProperties } from "react";
import { commissionMail, hero, hiringMail } from "../_data/site";

// Each letter of the line is a block in a product colour (k ink, n navy and gold, r red, y sun, c coral).
// They drop into place as the page opens (CSS); public/toys.js lets a tap knock them down and stack them again.
const LINES = [["I", " ", "b", "u", "i", "l", "d"], ["t", "h", "i", "n", "g", "s", "."]];
const TONES = "knyrknrykn" + "ryc";

export function Hero() {
  let index = 0;
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="shell">
        <h1 id="hero-title" className="blocks" lang="en" aria-label="I build things." data-toy="blocks">
          {LINES.map((line, row) => (
            <span key={row} className="blocks-line">
              {line.map((letter, column) => {
                if (letter === " ") return <span key={column} className="blocks-gap" />;
                const i = index++;
                return (
                  <span key={column} className={`block block--${TONES[i]}`} style={{ "--i": i } as CSSProperties} aria-hidden="true">{letter}</span>
                );
              })}
            </span>
          ))}
        </h1>
        {/* The same tumble for a keyboard; public/toys.js shows it (not with reduced motion) */}
        <button type="button" className="blocks-hint" data-blocks-hint hidden>{hero.hint}</button>
        <div className="hero-copy">
          <p className="hero-name">{hero.title}</p>
          <p className="hero-lead">{hero.lead}</p>
          <div className="actions">
            <a className="btn btn--primary" href={commissionMail}>프로젝트 의뢰하기</a>
            <a className="btn btn--line" href={hiringMail}>채용 제안하기</a>
          </div>
          <dl className="hero-facts">
            {hero.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
        </div>
      </div>
    </section>
  );
}
