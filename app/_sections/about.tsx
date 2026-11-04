import { career, person } from "../_data/site";

export function About() {
  return (
    <section id="about" className="about shell" aria-labelledby="about-title">
      <div className="about-copy">
        <p className="eyebrow" lang="en">About</p>
        <h2 id="about-title" className="section-title">만드는 사람,<br />{person.name}</h2>
        <p>{person.since}년부터 웹과 앱을 만들고 있어요. 회사에서는 은행 태블릿 뱅킹부터 자동차 금융 플랫폼, Microsoft 365 서비스까지 만들었고, 회사 밖에서는 직접 만든 서비스를 운영해요.</p>
        <p>웹과 앱 말고도 임베디드, 이모티콘까지. 궁금한 건 직접 만들어 봐요.</p>
      </div>
      <div className="career" id="experience">
        <h3 className="career-title">그동안 일한 곳</h3>
        <ol className="timeline">
          {career.map((item) => (
            <li key={item.company}>
              <p className="timeline-period">{item.period}</p>
              <h4>{item.company}</h4>
              <p>{item.work}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
