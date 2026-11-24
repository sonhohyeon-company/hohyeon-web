import { Blocks } from "../_components/blocks";
import { commissionMail, hero, hiringMail } from "../_data/site";

// The first scene: "I build things." as a wall of letter blocks on the plate (built of real bricks
// by world/main.js in the spot; the DOM blocks are the heading and the still picture), with who he
// is and both mails in front of it. Scrolling takes the wall apart to build the next scene.
export function Hero() {
  return (
    <section className="scene scene--wall scene--first" data-scene="wall" data-yaw="7" data-pitch="8" aria-labelledby="hero-title">
      <div className="scene-frame">
        <div className="spot" data-spot>
          <Blocks as="h1" id="hero-title" label="I build things." lines={["I", "build", "things."]} tones="knyrknryknry" />
        </div>
        <div className="wall-copy shell">
          <div>
            <p className="hero-name">{hero.title}</p>
            <p className="hero-lead">{hero.lead}</p>
          </div>
          <div>
            <div className="actions">
              <a className="btn btn--tone" href={commissionMail}>프로젝트 의뢰하기</a>
              <a className="btn btn--line" href={hiringMail}>채용 제안하기</a>
            </div>
            <p className="cue">{hero.hint}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
