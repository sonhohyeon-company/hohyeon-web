import { products } from "../_data/products";
import { person } from "../_data/site";

// Now playing: the line and a tracklist of the three products on the left, a record turning on
// the right. Hovering or focusing a track puts its label on the record and its screen in the
// afterimage behind it (CSS :has, no script); the link itself jumps to the product.
export function Hero() {
  return (
    <section className="hero shell" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="now-playing" lang="en"><span className="eq" aria-hidden="true"><i /><i /><i /></span>Now playing · Side A</p>
        <h1 id="hero-title" lang="en">I build things<span className="hero-dot">.</span></h1>
        <p className="hero-lead">{person.name}이에요. 기획부터 디자인, 개발, 운영까지 직접 만든 서비스 세 곡이 지금도 돌아가고 있어요.</p>
        <ol className="tracks" aria-label="운영 중인 서비스">
          {products.map((product, index) => (
            <li key={product.id}>
              <a href={`#${product.id}`} data-track={product.id}>
                <span className="track-no" aria-hidden="true">A{index + 1}</span>
                <span className="track-name">{product.name}</span>
                <span className="track-platforms">{product.platforms}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
      <div className="deck" aria-hidden="true">
        {products.map((product, index) => (
          <span key={product.id} className="deck-echo" data-for={product.id}>
            {[0, 1, 2].map((copy) => (
              // eslint-disable-next-line @next/next/no-img-element -- one small decorative capture, drawn three times
              <img key={copy} src={`/images/${product.echo}-360.webp`} alt="" width={360} height={700} decoding="async" fetchPriority={index === 0 ? "high" : "low"} />
            ))}
          </span>
        ))}
        <span className="record">
          {products.map((product, index) => (
            <span key={product.id} className="record-label" data-for={product.id} data-tone={product.tone}>
              {/* eslint-disable-next-line @next/next/no-img-element -- the icon printed on the label */}
              <img src={product.icon} alt="" width={64} height={64} />
              <span>{product.nameEn} · A{index + 1}</span>
            </span>
          ))}
        </span>
        <span className="record-sheen" />
        <span className="tonearm" />
      </div>
    </section>
  );
}
