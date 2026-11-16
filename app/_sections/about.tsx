import { career, person } from "../_data/site";

// Side B: the liner notes, then the places he has worked as its tracks (the current one playing,
// older ones a little fainter).
export function About() {
  return (
    <>
      <p className="flip" aria-hidden="true"><i />Side B</p>
      <section id="about" className="about shell" data-now="Side B 손호현" aria-labelledby="about-title">
        <div className="about-copy">
          <p className="eyebrow" lang="en">Side B · Liner notes</p>
          <h2 id="about-title" className="section-title">{person.name}의 B면</h2>
          <p>{person.since}년부터 웹과 앱을 만들어 왔어요. 회사에서는 은행 태블릿 뱅킹, 자동차 금융 플랫폼, Microsoft 365 서비스를 만들었고, 회사 밖에서는 직접 만든 서비스 셋을 굴려요.</p>
          <p>2016년에 Google Play에 올린 로또 앱이 지금의 랜픽이에요. 한 번 만든 건 끝까지 붙들고, 제보 하나에도 다음 버전을 올리는 편이에요.</p>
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
