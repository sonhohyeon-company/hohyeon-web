import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { MeokkoMark, Specs } from "../_components/brand";
import { kinds, Picture, ScreenLink } from "../_components/media";
import { community, meokko, ranpick, type Product, type Screen } from "../_data/products";

type Kind = (typeof kinds)[keyof typeof kinds];
type Item = { title: string; text: string; link?: { href: string; label: string } };

// Every screen of a product in one flat row drifting past (paused on hover, still for reduced
// motion). The row repeats its screens until it is long enough and moves by one set, so the
// loop is seamless; only the first set is announced and focusable.
function Reel({ title, screens, kind }: { title: string; screens: readonly Screen[]; kind: Kind }) {
  const rounds = Math.max(2, Math.ceil(10 / screens.length));
  return (
    <div className={`reel${kind === kinds.web ? " reel--web" : ""}`} data-gallery role="region" aria-label={`${title} 화면`}>
      <ul className="reel-row" style={{ "--shift": `${-100 / rounds}%` } as CSSProperties}>
        {Array.from({ length: rounds }, (_, round) => round).flatMap((round) => screens.map((screen) => {
          const copy = round > 0;
          return (
            <li key={`${screen.name}-${round}`} className="reel-item" aria-hidden={copy || undefined}>
              <ScreenLink screen={screen} kind={kind} copy={copy}>
                <Picture screen={screen} kind={kind} sizes={kind === kinds.web ? "(max-width: 760px) 72vw, 380px" : "(max-width: 760px) 40vw, 200px"} copy={copy} />
              </ScreenLink>
            </li>
          );
        }))}
      </ul>
    </div>
  );
}

// One track of side A: what it is beside how it was made (the engineering behind it), the
// screens drifting past, then the tracklist (what it does) and the credits (what it is built
// with), and the next track.
function Track({ product, number, headline, actions, reel, items, next, children }: {
  product: Product; number: number; headline: ReactNode; actions: ReactNode; reel: ReactNode;
  items: readonly Item[]; next: { href: string; label: string }; children?: ReactNode;
}) {
  const side = `A${number}`;
  return (
    <section id={product.id} className="track shell" data-tone={product.tone} aria-labelledby={`${product.id}-title`}>
      <div className="track-top">
        <div>
          <h2 id={`${product.id}-title`} className="track-meta"><span lang="en">{side}</span> · {product.name} · <span lang="en">{product.platforms}</span></h2>
          <p className="headline">{headline}</p>
          <p className="lead">{product.lead}</p>
          <div className="actions">{actions}</div>
        </div>
        <div>
          <h3 className="notes-title" lang="en">Making of</h3>
          <ol className="making">
            {product.making.map((note, index) => (
              <li key={note.title}>
                <span className="feature-num" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h4>{note.title}</h4>
                <p>{note.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
      {reel}
      <div className="track-foot">
        <div>
          <h3 className="notes-title" lang="en">Tracklist</h3>
          <ol className="features">
            {items.map((item, index) => (
              <li key={item.title}>
                <span className="feature-num" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h4>{item.title}</h4>
                <p>{item.text}{item.link && <> <a className="text-link" href={item.link.href}>{item.link.label}</a></>}</p>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h3 className="notes-title" lang="en">Credits</h3>
          <Specs rows={product.specs} />
          {children}
        </div>
      </div>
      <p className="next"><span lang="en">Next</span><a href={next.href}>{next.label}</a></p>
    </section>
  );
}

export function Ranpick() {
  return (
    <Track
      product={ranpick}
      number={1}
      headline={<>{ranpick.headline[0]}<br />{ranpick.headline[1]}</>}
      actions={<>
        <a className="btn btn--tone" href={ranpick.url}>ranpick.com 열기</a>
        <a className="btn btn--line" href={ranpick.playUrl}>Google Play에서 받기</a>
      </>}
      reel={<Reel title={ranpick.name} screens={ranpick.shots} kind={kinds.android} />}
      items={ranpick.shots}
      next={{ href: `#${community.id}`, label: `A2 ${community.name}` }}
    >
      <p className="fineprint">{ranpick.note}</p>
    </Track>
  );
}

export function Community() {
  return (
    <Track
      product={community}
      number={2}
      headline={<>{community.headline[0]}<br />{community.headline[1]}</>}
      actions={<>
        <a className="btn btn--tone" href={community.url}>Google Play에서 받기</a>
        <a className="btn btn--line" href={community.appStoreUrl}>App Store에서 받기</a>
      </>}
      reel={<Reel title={community.name} screens={community.shots} kind={kinds.app} />}
      items={community.shots}
      next={{ href: `#${meokko.id}`, label: `A3 ${meokko.name}` }}
    />
  );
}

export function Meokko() {
  return (
    <Track
      product={meokko}
      number={3}
      headline={<>
        {meokko.headline}<br />
        {/* meokko.com 첫 화면의 빈칸을 그림으로만: 힌트 "이거" 앞에서 커서가 깜빡임 (누를 수 없음) */}
        <span className="meokko-ask">
          <span className="meokko-blank">이거</span>
          <span>머꼬<MeokkoMark className="meokko-ask-mark" /></span>
          <Image className="meokko-duck" src="/images/meokko-duck.webp" alt="" width={120} height={130} unoptimized />
        </span>
      </>}
      actions={<a className="btn btn--tone" href={meokko.url}>meokko.com 열기</a>}
      reel={<Reel title={meokko.name} screens={[meokko.home, ...meokko.series.map((space) => space.screen)]} kind={kinds.web} />}
      items={meokko.series.map((space) => ({
        title: space.name,
        text: space.lead,
        link: { href: `https://${space.host}`, label: space.host },
      }))}
      next={{ href: "#about", label: "Side B 손호현" }}
    />
  );
}
