import { Blocks } from "../_components/blocks";
import { commissionMail, hero, hiringMail } from "../_data/site";

// The first screen is a stage: the line stands as a wall of blocks on a studded plate (drawn as
// real blocks by public/stage.js over these DOM ones, which stay the heading and the tap targets),
// with who he is and both mails on the plate in front of it.
export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <canvas className="stage" data-stage aria-hidden="true" />
      <div className="shell">
        <div className="wall">
          {/* Drops into place as the page opens; a tap throws the blocks and they stack again.
              Three lines: "I" and "build" share a row on wide screens, a three-storey tower on phones */}
          <Blocks as="h1" id="hero-title" label="I build things." lines={["I", "build", "things."]} tones="knyrknryknry" hint={hero.hint} />
        </div>
        <div className="hero-copy">
          <div>
            <p className="hero-name">{hero.title}</p>
            <p className="hero-lead">{hero.lead}</p>
          </div>
          <div className="actions">
            <a className="btn btn--primary" href={commissionMail}>프로젝트 의뢰하기</a>
            <a className="btn btn--line" href={hiringMail}>채용 제안하기</a>
          </div>
        </div>
      </div>
    </section>
  );
}
