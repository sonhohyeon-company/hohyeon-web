import Image from "next/image";
import { MeokkoMark, Specs } from "../_components/brand";
import { Browser } from "../_components/media";
import { meokko } from "../_data/products";

// 머꼬 keeps its own bone-paper page: the "이거 머꼬?" blank, then one card per service.
export function Meokko() {
  return (
    <section id={meokko.id} className={`chapter chapter--${meokko.tone}`} aria-labelledby="meokko-title" data-gallery>
      <div className="panel">
        <div className="meokko-head shell">
          <div>
            <h2 id="meokko-title" className="meokko-logo">
              {meokko.name}<MeokkoMark className="meokko-logo-mark" />
            </h2>
            {/* meokko.com 첫 화면의 빈칸을 그림으로만: 힌트 "이거" 앞에서 커서가 깜빡임 (누를 수 없음) */}
            <p className="meokko-ask">
              <span className="meokko-blank">이거</span>
              <span>머꼬<MeokkoMark className="meokko-ask-mark" /></span>
              <Image className="meokko-duck" src="/images/meokko-duck.webp" alt="" width={120} height={130} unoptimized />
            </p>
            <p className="lead">{meokko.lead}</p>
            <div className="actions">
              <a className="btn meokko-primary" href={meokko.url}>meokko.com 열기</a>
            </div>
          </div>
          <Browser screen={meokko.home} host="meokko.com" sizes="(max-width: 900px) calc(100vw - 48px), 620px" />
        </div>

        <div className="series shell">
          {meokko.series.map((space) => (
            <article key={space.id} className={`space space--${space.id}`} aria-labelledby={`${space.id}-title`}>
              <h3 id={`${space.id}-title`} className="space-name">
                <span className="space-tile"><MeokkoMark /></span>{space.name}
              </h3>
              <p className="space-lead">{space.lead}</p>
              <p className="space-detail">{space.detail}</p>
              <a className="space-link" href={`https://${space.host}`}>{space.host} 열기</a>
              <Browser screen={space.screen} host={space.host} sizes="(max-width: 900px) calc(100vw - 80px), 380px" />
            </article>
          ))}
        </div>

        <div className="shell">
          <Specs rows={meokko.specs} />
        </div>
      </div>
    </section>
  );
}
