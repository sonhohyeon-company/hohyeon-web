import { Blocks } from "../_components/blocks";
import { commissionMail, hero, hiringMail } from "../_data/site";

// The first screen: the line in blocks, who he is, both mails, three facts.
export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="shell">
        {/* Drops into place as the page opens; a tap knocks it down and it stacks again */}
        <Blocks as="h1" id="hero-title" label="I build things." lines={["I build", "things."]} tones="knyrknryknry" hint={hero.hint} />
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
