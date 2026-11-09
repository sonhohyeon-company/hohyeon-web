import type { ReactNode } from "react";
import { Disc, Specs } from "../_components/brand";
import { Features, ScreenWall } from "../_components/screen-wall";
import { community, ranpick } from "../_data/products";

type App = typeof ranpick | typeof community;

// A track of side A: its record and number, the headline, actions, the wall of screens,
// then the tracklist (what each screen shows) and the credits (what it is built with).
function AppTrack({ product, number, actions, framed, children }: {
  product: App; number: number; actions: ReactNode; framed?: boolean; children?: ReactNode;
}) {
  return (
    <section id={product.id} className="chapter" data-tone={product.tone} aria-labelledby={`${product.id}-title`}>
      <div className="shell">
        <div className="track-head">
          <Disc icon={product.icon} tone={product.tone} />
          <div>
            <p className="track-meta" lang="en">A{number} · {product.platforms}</p>
            <h2 id={`${product.id}-title`} className="track-title">{product.name}</h2>
          </div>
        </div>
        <p className="headline">{product.headline[0]}<br />{product.headline[1]}</p>
        <p className="lead">{product.lead}</p>
        <div className="actions">{actions}</div>
      </div>
      <ScreenWall title={product.name} shots={product.shots} framed={framed} />
      <div className="notes shell">
        <div>
          <h3 className="notes-title" lang="en">Tracklist</h3>
          <Features shots={product.shots} />
        </div>
        <div>
          <h3 className="notes-title" lang="en">Credits</h3>
          <Specs rows={product.specs} />
          {children}
        </div>
      </div>
    </section>
  );
}

export function Ranpick() {
  return (
    <AppTrack
      product={ranpick}
      number={1}
      actions={<>
        <a className="btn btn--tone" href={ranpick.url}>ranpick.com 열기</a>
        <a className="btn btn--line" href={ranpick.playUrl}>Google Play에서 받기</a>
      </>}
    >
      <p className="fineprint">{ranpick.note}</p>
    </AppTrack>
  );
}

export function Community() {
  return (
    <AppTrack
      product={community}
      number={2}
      actions={<a className="btn btn--tone" href={community.url}>Google Play에서 받기</a>}
      framed
    />
  );
}
