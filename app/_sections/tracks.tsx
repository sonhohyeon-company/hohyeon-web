import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { Bento, MeokkoMark } from "../_components/brand";
import { kinds, Picture, ScreenLink } from "../_components/media";
import { community, meokko, ranpick, type Product, type Screen } from "../_data/products";

type Kind = (typeof kinds)[keyof typeof kinds];
type Card = Screen & { title: string; text: ReactNode };

// A product's real screens as a strip to swipe through, each with what it shows written under it
// (a tap opens the viewer, public/gallery.js). They come in one after another as the page arrives.
function Shots({ title, screens, kind }: { title: string; screens: readonly Card[]; kind: Kind }) {
  const web = kind === kinds.web;
  return (
    <ul className={`shots${web ? " shots--web" : ""}`} data-gallery aria-label={`${title} 화면`}>
      {screens.map((screen, i) => (
        <li key={screen.name} data-rise style={{ "--i": i } as CSSProperties}>
          <ScreenLink screen={screen} kind={kind}>
            <Picture screen={screen} kind={kind} sizes={web ? "(max-width:760px) 84vw, 560px" : "(max-width:760px) 58vw, 250px"} />
          </ScreenLink>
          <h4>{screen.title}</h4>
          <p>{screen.text}</p>
        </li>
      ))}
    </ul>
  );
}

// One product, a screen at a time. Its scene: what it is, and under it the thing the bricks build
// for it (world/main.js builds it in the spot; without the world the spot shows the app's icon).
// Then a page of its real screens and a page of what it is built with (tiles that land one by one);
// a product with a toy has a page for that first.
function Product({ product, scene, shot, actions, under, toy, ask, shots, children }: {
  product: Product; scene: string; shot?: string; actions: ReactNode; under?: ReactNode; toy?: ReactNode; ask?: string; shots: ReactNode; children?: ReactNode;
}) {
  return (
    <section id={product.id} className="app" data-tone={product.tone} aria-labelledby={`${product.id}-title`}>
      <div className="scene" data-scene={scene} data-shot={shot} data-yaw="-12" data-pitch="9">
        <div className="scene-frame shell">
          <div className="scene-copy">
            <h2 id={`${product.id}-title`} className="product-name">
              {/* eslint-disable-next-line @next/next/no-img-element -- the product's own icon */}
              <img src={product.icon} alt="" width={40} height={40} />
              {product.name}
              <span className="product-on">{product.platforms}</span>
            </h2>
            <p className="headline">{product.headline[0]}<br />{product.headline[1]}</p>
            <p className="lead">{product.lead}</p>
            <div className="actions">{actions}</div>
          </div>
          <div className="spot" data-spot>
            {/* eslint-disable-next-line @next/next/no-img-element -- the still picture: the app's icon */}
            <img className="spot-still" src={product.icon} alt="" width={160} height={160} loading="lazy" />
          </div>
          {under}
        </div>
      </div>
      {toy && (
        <div className="page page--toy">
          <div className="shell">
            <p className="page-kicker" data-rise>{product.name}</p>
            <h3 className="page-title" data-rise>{ask}</h3>
            <div data-rise style={{ "--i": 2 } as CSSProperties}>{toy}</div>
          </div>
        </div>
      )}
      <div className="page page--shots">
        <div className="shell">
          <p className="page-kicker" data-rise>{product.name}</p>
          <h3 className="page-title" data-rise>실제 화면.</h3>
        </div>
        {shots}
      </div>
      <div className="page page--tech">
        <div className="shell">
          <p className="page-kicker" data-rise>{product.name}</p>
          <h3 className="page-title" data-rise>만든 기술.</h3>
          <Bento rows={product.specs} />
          {children}
        </div>
      </div>
    </section>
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
      scene="balls"
      actions={<>
        <a className="btn btn--tone" href={ranpick.url}>ranpick.com</a>
        <a className="btn btn--line" href={ranpick.playUrl}>Google Play</a>
        <a className="btn btn--line" href={ranpick.appStoreUrl}>App Store</a>
      </>}
      // The draw: the same bricks rebuilt into six new numbers (world/main.js shows the button and
      // says the numbers here). A random draw like the app's number maker; the odds stand under it.
      under={
        <div className="draw">
          <button type="button" className="btn btn--tone" data-draw hidden>이 블록으로 번호 뽑기</button>
          <p className="sr-only" aria-live="polite" data-tray />
          <p className="odds">어떤 조합이 나와도 1등 확률은 8,145,060분의 1이에요.</p>
        </div>
      }
      shots={<Shots title={ranpick.name} screens={ranpick.shots} kind={kinds.android} />}
    >
      <p className="fineprint" data-rise>{ranpick.note}</p>
    </Product>
  );
}

export function Community() {
  return (
    <Product
      product={community}
      scene="phone"
      shot={`/images/${community.shots[0].name}-720.webp`}
      actions={<>
        <a className="btn btn--tone" href={community.url}>Google Play</a>
        <a className="btn btn--line" href={community.appStoreUrl}>App Store</a>
      </>}
      shots={<Shots title={community.name} screens={community.shots} kind={kinds.app} />}
    />
  );
}

export function Meokko() {
  const home: Card = { ...meokko.home, title: meokko.name, text: <>빈칸에 궁금한 걸 적는 첫 화면. <a className="text-link" href={meokko.url}>meokko.com</a></> };
  return (
    <Product
      product={meokko}
      scene="duck"
      actions={<a className="btn btn--tone" href={meokko.url}>meokko.com 열기</a>}
      toy={<Ask />}
      ask="꽥꼬한테 물어보세요."
      shots={
        <Shots
          title={meokko.name}
          kind={kinds.web}
          screens={[home, ...meokko.series.map((space) => ({
            ...space.screen, title: space.name, text: <>{space.lead} <a className="text-link" href={`https://${space.host}`}>{space.host}</a></>,
          }))]}
        />
      }
    />
  );
}
