import Image from "next/image";
import type { ReactNode } from "react";
import { AppIcon, Specs } from "../_components/brand";
import { Features, ScreenWall } from "../_components/screen-wall";
import { community, ranpick } from "../_data/products";

type App = typeof ranpick | typeof community;

// A product chapter for an app: name, headline, actions, the wall of screens, features, specs.
function AppChapter({ product, title, actions, framed, children }: {
  product: App; title: ReactNode; actions: ReactNode; framed?: boolean; children?: ReactNode;
}) {
  return (
    <section id={product.id} className={`chapter chapter--${product.tone}`} aria-labelledby={`${product.id}-title`}>
      <div className="panel">
        <div className="shell">
          <h2 id={`${product.id}-title`} className="product">
            <AppIcon src={product.icon} size={64} />
            {title}
          </h2>
          <p className="headline">{product.headline[0]}<br />{product.headline[1]}</p>
          <p className="lead">{product.lead}</p>
          <div className="actions">{actions}</div>
        </div>
        <ScreenWall title={product.name} shots={product.shots} framed={framed} />
        <div className="shell">
          <Features shots={product.shots} />
          <Specs rows={product.specs} />
          {children}
        </div>
      </div>
    </section>
  );
}

export function Ranpick() {
  return (
    <AppChapter
      product={ranpick}
      title={<Image className="ranpick-wordmark" src="/images/ranpick-wordmark.svg" alt={ranpick.name} width={173} height={52} unoptimized />}
      actions={<>
        <a className="btn ranpick-primary" href={ranpick.url}>ranpick.com 열기</a>
        <a className="btn btn--line" href={ranpick.playUrl}>Google Play에서 받기</a>
      </>}
    >
      <p className="fineprint">{ranpick.note}</p>
    </AppChapter>
  );
}

export function Community() {
  return (
    <AppChapter
      product={community}
      title={<span className="product-name">{community.name}</span>}
      actions={<a className="btn community-primary" href={community.url}>Google Play에서 받기</a>}
      framed
    />
  );
}
