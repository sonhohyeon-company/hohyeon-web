import { Specs } from "../_components/brand";
import { about, career, principles, toolbox } from "../_data/site";

// How he works, as home screen widgets: the four habits in widgets of different weights, the
// toolbox as the wide one at the end.
export function How() {
  return (
    <section id="how" className="how shell" aria-labelledby="how-title">
      <h2 id="how-title" className="section-title">이렇게 만들어요.</h2>
      <ul className="widgets">
        {principles.map((item) => (
          <li key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </li>
        ))}
        <li className="widget-tools">
          <h3>쓰는 도구</h3>
          <Specs rows={toolbox} />
        </li>
      </ul>
    </section>
  );
}

// Who he is, and where he has worked as notifications, newest first (the dates as they are,
// overlaps included). Each wears a block with the company's first letter.
export function About() {
  return (
    <section id="about" className="about shell" aria-labelledby="about-title">
      <div className="about-copy">
        <h2 id="about-title" className="section-title">{about.title}</h2>
        {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
      <div className="career" id="experience">
        <h3 className="sub">거쳐 온 곳</h3>
        <ol className="notices">
          {career.map((item, index) => (
            <li key={item.company} className={index === 0 ? "is-now" : undefined}>
              <span className="glyph" aria-hidden="true">{item.company[0]}</span>
              <div>
                <h4>{item.company}{index === 0 && <span className="now-badge">지금</span>}</h4>
                <p className="career-work">{item.work}</p>
              </div>
              <p className="career-period">{item.period}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
