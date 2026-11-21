import type { CSSProperties } from "react";
import { Specs } from "../_components/brand";
import { about, career, principles, toolbox } from "../_data/site";

// How he works: each habit runs across the page on a tape in a product colour, the tapes crossing
// at slight angles; what it means sits under its tape. Then the toolbox.
export function How() {
  return (
    <section id="how" className="how" aria-labelledby="how-title">
      <h2 id="how-title" className="section-title shell">이렇게 만들어요</h2>
      <ul className="tapes">
        {principles.map((item, i) => {
          const run = `${item.title} ● `.repeat(4);
          return (
            <li key={item.title} style={{ "--i": i } as CSSProperties}>
              <div className="tape-run" aria-hidden="true"><span>{run}</span><span>{run}</span></div>
              <div className="tape-note shell">
                <h3 className="sr-only">{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="shell">
        <h3 className="sub">쓰는 도구</h3>
        <Specs rows={toolbox} />
      </div>
    </section>
  );
}

// Months since January 2021 (the chart's left edge); "현재" is the month the page was built
const AXIS_FROM = 2021, AXIS_YEARS = 6;
const month = (text: string) => {
  const [y, m] = text === "현재" ? [new Date().getFullYear(), new Date().getMonth() + 1] : text.split(".").map(Number);
  return (y - AXIS_FROM) * 12 + (m - 1);
};

// Who he is, and where he has worked as a chart of bricks on a shared year axis: each brick as long
// as the time there, so overlaps show (the dates are also written out, as they are).
export function About() {
  return (
    <section id="about" className="about shell" aria-labelledby="about-title">
      <div className="about-copy">
        <h2 id="about-title" className="section-title">{about.title}</h2>
        {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
      <div className="career" id="experience">
        <h3 className="sub">거쳐 온 곳</h3>
        <ol className="chart" style={{ "--months": AXIS_YEARS * 12 } as CSSProperties}>
          {career.map((item, index) => {
            const [from, to] = item.period.split(" - ");
            return (
              <li key={item.company} className={index === 0 ? "is-now" : undefined}>
                <h4>{item.company}{index === 0 && <span className="now-badge">지금</span>}</h4>
                <p className="career-period">{item.period}</p>
                <p className="career-work">{item.work}</p>
                <span className="bar" aria-hidden="true" style={{ "--from": month(from), "--to": month(to) + 1 } as CSSProperties} />
              </li>
            );
          })}
        </ol>
        <p className="chart-axis" aria-hidden="true">
          {Array.from({ length: AXIS_YEARS }, (_, i) => <span key={i}>{AXIS_FROM + i}</span>)}
        </p>
      </div>
    </section>
  );
}
