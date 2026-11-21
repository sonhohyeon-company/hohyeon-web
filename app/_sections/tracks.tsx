import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { MeokkoMark, Specs } from "../_components/brand";
import { kinds, Picture, ScreenLink } from "../_components/media";
import { community, meokko, ranpick, type Product, type Screen } from "../_data/products";
import { projects } from "../_data/site";

type Kind = (typeof kinds)[keyof typeof kinds];
type Item = { title: string; text: string; link?: { href: string; label: string } };

// Every screen of a product in one flat row drifting past (paused on hover, still for reduced
// motion). The row holds its screens twice and moves by one set, so the loop is seamless; each
// screen grows to at least 100vw / count (--n), so one set always spans the widest screen. Only
// the first set is announced and focusable.
function Reel({ title, screens, kind }: { title: string; screens: readonly Screen[]; kind: Kind }) {
  const rounds = 2;
  // The slot each screen fills (globals.css .reel): 74vw / 42vw on phones, then its cap, then
  // 100vw / count - 24px once the screen is wide enough for that to win
  const n = screens.length, cap = kind === kinds.web ? 400 : 200;
  const sizes = `(max-width:760px) ${kind === kinds.web ? 74 : 42}vw,(min-width:${(cap + 24) * n}px) calc(${+(100 / n).toFixed(2)}vw - 24px),${cap}px`;
  return (
    <div className={`reel${kind === kinds.web ? " reel--web" : ""}`} style={{ "--n": screens.length } as CSSProperties} data-gallery role="region" aria-label={`${title} 화면`}>
      <ul className="reel-row" style={{ "--shift": `${-100 / rounds}%` } as CSSProperties}>
        {Array.from({ length: rounds }, (_, round) => round).flatMap((round) => screens.map((screen) => {
          const copy = round > 0;
          return (
            <li key={`${screen.name}-${round}`} className="reel-item" aria-hidden={copy || undefined}>
              <ScreenLink screen={screen} kind={kind} copy={copy}>
                <Picture screen={screen} kind={kind} sizes={sizes} copy={copy} />
              </ScreenLink>
            </li>
          );
        }))}
      </ul>
    </div>
  );
}

// The home screen: the same rounded blocks as the letters above, now the three apps' real icons.
// Each goes to its app; hovering one makes it jiggle like a home screen being edited.
export function Projects() {
  return (
    <section id="projects" className="home-screen" aria-labelledby="projects-title">
      <div className="shell">
      <h2 id="projects-title" className="section-title">{projects.title}</h2>
      <p className="section-lead">{projects.lead}</p>
      <ul className="app-icons">
        {[ranpick, community, meokko].map((product, i) => (
          <li key={product.id} style={{ "--i": i } as CSSProperties}>
            <a className="app-icon" href={`#${product.id}`}>
              {/* eslint-disable-next-line @next/next/no-img-element -- the app's own icon */}
              <img src={product.icon} alt="" width={120} height={120} />
              <span>{product.name}</span>
            </a>
          </li>
        ))}
      </ul>
      </div>
    </section>
  );
}

// One product: first its app opens (a stage pinned while scrolling: the product colour grows out of
// its icon to fill the screen and the name rises; CSS scroll timelines only, a still band elsewhere),
// then the field in that colour: what it is beside a toy that does what the product does
// (public/toys.js; without it the toy shows a still, useful state), every screen drifting past and
// the features and specs folded away.
function Product({ product, toy, actions, reel, items, children }: {
  product: Product; toy: ReactNode; actions: ReactNode; reel: ReactNode; items: readonly Item[]; children?: ReactNode;
}) {
  return (
    <section id={product.id} className="app" data-tone={product.tone} aria-labelledby={`${product.id}-title`}>
      <div className="launch" aria-hidden="true">
        <div className="launch-stage">
          <span className="launch-fill" />
          {/* eslint-disable-next-line @next/next/no-img-element -- the icon it opens from */}
          <img className="launch-icon" src={product.icon} alt="" width={96} height={96} />
          <p className="launch-name">{product.name}<small>{product.platforms}</small></p>
        </div>
      </div>
      <div className="field">
      <div className="field-top shell">
        <div className="field-copy">
          <h2 id={`${product.id}-title`} className="product-name">
            {/* eslint-disable-next-line @next/next/no-img-element -- the product's own icon */}
            <img src={product.icon} alt="" width={40} height={40} />
            {product.name}
            <span className="product-on">{product.platforms.split(" · ").map((platform) => <span key={platform}>{platform}</span>)}</span>
          </h2>
          <p className="headline">{product.headline[0]}<br />{product.headline[1]}</p>
        </div>
        <div className="field-toy">{toy}</div>
        <div className="field-foot">
          <p className="lead">{product.lead}</p>
          <div className="actions">{actions}</div>
          {children}
        </div>
      </div>
      <div className="proof">
        {reel}
        <details className="more shell">
          <summary>기능과 기술 자세히 보기</summary>
          <div className="more-body">
            <div>
              <h3 className="sub">할 수 있는 것</h3>
              <ul className="features">
                {items.map((item) => (
                  <li key={item.title}>
                    <h4>{item.title}</h4>
                    <p>{item.text}{item.link && <> <a className="text-link" href={item.link.href}>{item.link.label}</a></>}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="sub">만든 기술</h3>
              <Specs rows={product.specs} />
            </div>
          </div>
        </details>
      </div>
      </div>
    </section>
  );
}

// 랜픽's draw: 45 balls in a drum (canvas, drawn by the script), six come out into the tray.
// A random draw like the app's number maker; the odds stand right under it.
function Lotto() {
  return (
    <div className="toy lotto" data-toy="lotto">
      <canvas className="drum" width={440} height={440} aria-hidden="true" />
      <div className="lotto-row">
        <button type="button" className="btn btn--tone" data-draw hidden>번호 뽑기</button>
        <p className="tray" aria-live="polite" data-tray>
          {Array.from({ length: 6 }, (_, i) => <span key={i} className="ball ball--empty" aria-hidden="true" />)}
        </p>
      </div>
      <p className="toy-note">어떤 조합이 나와도 1등 확률은 8,145,060분의 1이에요.</p>
    </div>
  );
}

// 올인원 커뮤니티: titles in every site's own look, gathered into one clean list in one app.
// Readable as a list without the script; with it they start scattered and gather when seen.
function Merge() {
  return (
    <div className="toy merge" data-toy="merge">
      <div className="merge-app">
        <p className="merge-bar" aria-hidden="true">{community.name}</p>
        <ol className="posts">
          {community.posts.map((title, i) => <li key={title} style={{ "--i": i } as CSSProperties}>{title}</li>)}
        </ol>
      </div>
      <button type="button" className="btn btn--light" aria-pressed="false" data-gather hidden>한 앱으로 모으기</button>
    </div>
  );
}

// 머꼬: the "이거 머꼬?" blank of meokko.com, for real. 꽥꼬 picks the 머꼬 for what is typed;
// without the script all three are offered.
function Ask() {
  // "dev=코드,에러;travel=…": plain text, so no quote is escaped per word
  const routes = meokko.series.map((space) => `${space.id}=${space.words.join(",")}`).join(";");
  return (
    <div className="toy ask" data-toy="ask" data-routes={routes}>
      <p className="ask-line">
        <input className="ask-blank" type="text" placeholder="이거" aria-label="궁금한 것을 적어 보세요" maxLength={24} autoComplete="off" enterKeyHint="done" />
        <span className="ask-mark">머꼬<MeokkoMark className="ask-q" /></span>
      </p>
      <p className="ask-try" data-try hidden>
        {["파이썬 에러", "주말 여행", "영화관 명당"].map((word) => <button key={word} type="button">{word}</button>)}
      </p>
      <div className="ask-answer" aria-live="polite">
        <Image className="ask-duck" src="/images/meokko-duck.webp" alt="" width={120} height={130} unoptimized />
        <div>
          <p className="ask-say" data-say>꽥꼬가 갈 곳을 골라 줘요.</p>
          <p className="ask-go">
            {meokko.series.map((space) => <a key={space.id} href={`https://${space.host}`} data-route={space.id}>{space.name}</a>)}
          </p>
        </div>
      </div>
    </div>
  );
}

export function Ranpick() {
  return (
    <Product
      product={ranpick}
      toy={<Lotto />}
      actions={<>
        <a className="btn btn--tone" href={ranpick.url}>ranpick.com 열기</a>
        <a className="btn btn--line" href={ranpick.playUrl}>Google Play에서 받기</a>
        <a className="btn btn--line" href={ranpick.appStoreUrl}>App Store에서 받기</a>
      </>}
      reel={<Reel title={ranpick.name} screens={ranpick.shots} kind={kinds.android} />}
      items={ranpick.shots}
    >
      <p className="fineprint">{ranpick.note}</p>
    </Product>
  );
}

export function Community() {
  return (
    <Product
      product={community}
      toy={<Merge />}
      actions={<>
        <a className="btn btn--tone" href={community.url}>Google Play에서 받기</a>
        <a className="btn btn--line" href={community.appStoreUrl}>App Store에서 받기</a>
      </>}
      reel={<Reel title={community.name} screens={community.shots} kind={kinds.app} />}
      items={community.shots}
    />
  );
}

export function Meokko() {
  return (
    <Product
      product={meokko}
      toy={<Ask />}
      actions={<a className="btn btn--tone" href={meokko.url}>meokko.com 열기</a>}
      reel={<Reel title={meokko.name} screens={[meokko.home, ...meokko.series.map((space) => space.screen)]} kind={kinds.web} />}
      items={meokko.series.map((space) => ({
        title: space.name,
        text: space.lead,
        link: { href: `https://${space.host}`, label: space.host },
      }))}
    />
  );
}
