import { Stack } from "../_components/media";
import { community, meokko, ranpick } from "../_data/products";
import { commissionMail, hero, hiringMail } from "../_data/site";

// The first screen: the line, who he is, and both mails. The devices float on the right
// (public/scene.js); until then, and wherever 3D is off, the same captures lean in a still stack.
export function Hero() {
  return (
    <section className="hero shell" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title" className="hero-title" lang="en"><span className="rise">I build</span><br /><span className="rise">things<span className="hero-dot">.</span></span></h1>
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
      <div className="hero-visual" data-scene-small>
        <Stack className="hero-stack" screens={[meokko.scene[0], ranpick.scene[0], community.scene[0]]} eager />
      </div>
    </section>
  );
}
