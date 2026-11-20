import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { MeokkoMark, Specs } from "../_components/brand";
import { kinds, Picture, ScreenLink, Stack } from "../_components/media";
import { community, meokko, ranpick, type Product, type Screen } from "../_data/products";
import { projects } from "../_data/site";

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

export function Projects() {
  return (
    <section id="projects" className="projects shell" aria-labelledby="projects-title">
      <h2 id="projects-title" className="section-title">{projects.title}</h2>
      <p className="section-lead">{projects.lead}</p>
    </section>
  );
}

// One product: what it is and how it was made beside its devices (the 3D scene flies to them;
// without it a still stack of the same captures), then every screen drifting past, what it
// does, and what it is built with.
function Product({ product, headline, actions, reel, items, children }: {
  product: Product; headline: ReactNode; actions: ReactNode; reel: ReactNode; items: readonly Item[]; children?: ReactNode;
}) {
  return (
    <section
      id={product.id}
      className="product"
      data-tone={product.tone}
      data-scene-screens={JSON.stringify(product.scene)}
      aria-labelledby={`${product.id}-title`}
    >
      {/* The 3D view faces this product while its top is read, and pulls back over its screens and specs */}
      <div className="product-top shell" data-scene-stop={product.id}>
        <div className="product-copy">
          <h2 id={`${product.id}-title`} className="product-name">
            {/* eslint-disable-next-line @next/next/no-img-element -- the product's own icon */}
            <img src={product.icon} alt="" width={36} height={36} />
            {product.name}
            <span className="product-on">{product.platforms.split(" · ").map((platform) => <span key={platform}>{platform}</span>)}</span>
          </h2>
          <p className="headline">{headline}</p>
          <p className="lead">{product.lead}</p>
          <div className="actions">{actions}</div>
          <h3 className="sub">어떻게 만들었나</h3>
          <ul className="making">
            {product.making.map((note) => (
              <li key={note.title}>
                <h4>{note.title}</h4>
                <p>{note.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <Stack className="product-stack" screens={product.scene} />
      </div>
      {reel}
      <div className="product-foot shell" data-scene-stop="rest">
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
          {children}
        </div>
      </div>
    </section>
  );
}

export function Ranpick() {
  return (
    <Product
      product={ranpick}
      headline={<>{ranpick.headline[0]}<br />{ranpick.headline[1]}</>}
      actions={<>
        <a className="btn btn--tone" href={ranpick.url}>ranpick.com 열기</a>
        <a className="btn btn--line" href={ranpick.playUrl}>Google Play에서 받기</a>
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
      headline={<>{community.headline[0]}<br />{community.headline[1]}</>}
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
    />
  );
}
