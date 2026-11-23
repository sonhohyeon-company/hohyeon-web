import type { CSSProperties } from "react";
import { Specs } from "../_components/brand";
import { about, career, principles, toolbox } from "../_data/site";

// How he works: each habit runs across the page on a tape in a product colour, the tapes crossing
// at slight angles; what it means sits under its tape. Then the toolbox.
export function How() {
  return (
    <section id="how" className="how" aria-labelledby="how-title">
      {/* Stops the moving words without any script: the tapes are its later siblings (~) */}
      <input type="checkbox" id="tapes-pause" className="tapes-pause" />
      <div className="how-head shell">
        <h2 id="how-title" className="section-title">이렇게 만들어요</h2>
        <label htmlFor="tapes-pause" title="흐름 멈추기"><span className="sr-only">흐름 멈추기</span></label>
      </div>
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

// Months since January of the first year (the chart's left edge); "현재" is the month the page
// was built. The axis runs to the end of the year the latest brick ends in.
const month = (text: string, from: number) => {
  const [y, m] = text === "현재" ? [new Date().getFullYear(), new Date().getMonth() + 1] : text.split(".").map(Number);
  return (y - from) * 12 + (m - 1);
};
const spans = (() => {
  const from = Math.min(...career.map((item) => Number(item.period.slice(0, 4))));
  const bricks = career.map((item) => {
    const [start, end] = item.period.split(" - ");
    return { from: month(start, from), to: month(end, from) + 1 };
  });
  return { from, years: Math.ceil(Math.max(...bricks.map((brick) => brick.to)) / 12), bricks };
})();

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
        <ol className="chart" style={{ "--months": spans.years * 12, "--years": spans.years } as CSSProperties}>
          {career.map((item, index) => {
            const { from, to } = spans.bricks[index];
            return (
              <li key={item.company} className={index === 0 ? "is-now" : undefined}>
                <h4>{item.company}{index === 0 && <span className="now-badge">지금</span>}</h4>
                <p className="career-period">{item.period}</p>
                <p className="career-work">{item.work}</p>
                <span className="bar" aria-hidden="true" style={{ "--from": from, "--to": to } as CSSProperties} />
              </li>
            );
          })}
        </ol>
        <p className="chart-axis" aria-hidden="true" style={{ "--years": spans.years } as CSSProperties}>
          {Array.from({ length: spans.years }, (_, i) => <span key={i}>{spans.from + i}</span>)}
        </p>
      </div>
    </section>
  );
}
