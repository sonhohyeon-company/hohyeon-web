import { Specs } from "../_components/brand";
import { about, career, principles, toolbox } from "../_data/site";

// How he works: four habits, each one checkable in the products above or on this page, and
// what he builds with.
export function How() {
  return (
    <section id="how" className="how shell" data-scene-stop="how" aria-labelledby="how-title">
      <h2 id="how-title" className="section-title">이렇게 만들어요.</h2>
      <ul className="principles">
        {principles.map((item) => (
          <li key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </li>
        ))}
      </ul>
      <h3 className="sub">쓰는 도구</h3>
      <Specs rows={toolbox} />
    </section>
  );
}

// Who he is and where he has worked, newest first (the dates as they are, overlaps included).
export function About() {
  return (
    <section id="about" className="about shell" data-scene-stop="about" aria-labelledby="about-title">
      <div className="about-copy">
        <h2 id="about-title" className="section-title">{about.title}</h2>
        {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
      <div className="career" id="experience">
        <h3 className="sub">거쳐 온 곳</h3>
        <ol className="timeline">
          {career.map((item, index) => (
            <li key={item.company} className={index === 0 ? "is-now" : undefined}>
              <h4>{item.company}{index === 0 && <span className="now-badge">지금</span>}</h4>
              <p className="career-period">{item.period}</p>
              <p className="career-work">{item.work}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
