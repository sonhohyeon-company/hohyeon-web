import { Specs } from "../_components/brand";
import { career, person, principles, toolbox } from "../_data/site";

// Side B: the liner notes, then the places he has worked as its tracks (the current one playing,
// older ones a little fainter).
export function About() {
  return (
    <>
      <p className="flip" aria-hidden="true"><i />Side B</p>
      <section id="about" className="about shell" aria-labelledby="about-title">
        <div className="about-copy">
          <p className="eyebrow" lang="en">Side B · Liner notes</p>
          <h2 id="about-title" className="section-title">{person.name}의 B면</h2>
          <p>{person.since}년부터 웹과 앱을 만들어 왔어요. 회사에서는 은행 태블릿 뱅킹, 자동차 금융 플랫폼, Microsoft 365 서비스를 만들었어요.</p>
          <p>회사 밖에서는 제 서비스를 만들어요. 맡은 일이라서가 아니라, 만드는 일이 제일 재미있어서요. 2016년에 올린 로또 앱을 지금도 고치고 있어요.</p>
          <p>웹과 앱 말고도 임베디드와 이모티콘까지 손대요. 궁금한 게 생기면 일단 만들어 보는 편이에요.</p>
        </div>
        <div className="career" id="experience">
          <h3 className="notes-title">거쳐 온 곳</h3>
          <ol className="side-b">
            {career.map((item, index) => (
              <li key={item.company}>
                <span className="track-no" aria-hidden="true">B{index + 1}</span>
                <h4>{item.company}{index === 0 && <span className="eq" aria-hidden="true"><i /><i /><i /></span>}</h4>
                <p className="career-period">{item.period}</p>
                <p className="career-work">{item.work}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

// How he works: four habits, each one checkable in the products above or on this page, and
// what he builds with.
export function How() {
  return (
    <section id="how" className="how shell" aria-labelledby="how-title">
      <p className="eyebrow" lang="en">Side B · How I work</p>
      <h2 id="how-title" className="section-title">이렇게 만들어요.</h2>
      <ol className="principles">
        {principles.map((item, index) => (
          <li key={item.title}>
            <span className="track-no" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </li>
        ))}
      </ol>
      <h3 className="notes-title" lang="en">Toolbox</h3>
      <Specs rows={toolbox} />
    </section>
  );
}
