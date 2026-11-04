import { AppIcon } from "../_components/brand";
import { kinds, Phone } from "../_components/media";
import { products, ranpick } from "../_data/products";
import { person } from "../_data/site";

// The line, then a shelf of the three products in their own colours, each holding a real screen.
export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy shell">
        <p className="hero-identity">{person.name} · <span lang="en">Hohyeon | Builder</span></p>
        <h1 id="hero-title" lang="en">I build things<span className="hero-dot">.</span></h1>
        <p className="hero-lead">{person.name}이에요. {person.intro} 지금 서비스 셋을 운영하고 있어요.</p>
        <div className="hero-actions">
          <a className="btn btn--light" href="#contact">일 맡기기</a>
          <a className="btn btn--line" href={`#${ranpick.id}`}>만든 것 보기</a>
        </div>
      </div>
      <ul className="lineup shell" aria-label="운영 중인 서비스" data-drag-scroll>
        {products.map((product) => {
          const screen = "shelf" in product ? product.shelf : product.shots[0];
          return (
            <li key={product.id}>
              <a className={`shelf-card shelf-card--${product.tone}`} href={`#${product.id}`}>
                <AppIcon src={product.icon} size={52} />
                <span className="shelf-name">{product.name}</span>
                <span className="shelf-line">{product.line}</span>
                <span className="shelf-platforms">{product.platforms}</span>
                <Phone
                  screen={{ ...screen, alt: "" }}
                  kind={"shelf" in product ? kinds.site : kinds.app}
                  sizes="(max-width: 760px) 52vw, 240px"
                  eager
                  className="shelf-phone"
                />
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
