import { products } from "../_data/products";
import { person } from "../_data/site";

const side = (index: number) => `A${index + 1}`;

// Now playing: the line and a tracklist. Without the script a track is a link to its product;
// with it (public/gallery.js) pressing a track lifts the needle and puts that product's record
// on, and "자세히 듣기" goes to the product.
export function Hero() {
  const [first] = products;
  return (
    <section className="hero shell" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="now-playing" lang="en"><span className="eq" aria-hidden="true"><i /><i /><i /></span>Now playing · <span className="sleeve-face" /></p>
        <h1 id="hero-title" lang="en">I build things<span className="hero-dot">.</span></h1>
        <p className="hero-lead">{person.name}이에요. 서비스 하나를 기획부터 디자인, 개발, 배포, 운영까지 직접 끝까지 만들어요. 아래 세 곡이 그렇게 만들어 지금도 돌아가는 서비스예요.</p>
        <dl className="hero-facts">
          <div><dt>하는 일</dt><dd>기획 · 디자인 · 개발 · 배포 · 운영</dd></div>
          <div><dt>플랫폼</dt><dd lang="en">Web · Android · iOS</dd></div>
          <div><dt>시작</dt><dd>{person.since}년부터</dd></div>
        </dl>
        <ol className="tracks" aria-label="운영 중인 서비스와 소개">
          {products.map((product, index) => (
            <li key={product.id}>
              <a
                href={`#${product.id}`}
                data-track={product.name}
                data-tone={product.tone}
                data-icon={product.icon}
                data-side={side(index)}
                data-platforms={product.platforms}
                aria-current={index === 0 || undefined}
              >
                <span className="track-no" aria-hidden="true">{side(index)}</span>
                <span className="track-name">{product.name}</span>
                <span className="track-platforms">{product.platforms}</span>
              </a>
            </li>
          ))}
          {/* Side B: the person. Its record goes on when the liner notes come up */}
          <li>
            <a href="#about" data-track={person.name} data-tone="side-b" data-icon="/images/side-b.svg" data-side="B" data-platforms="Liner notes">
              <span className="track-no" aria-hidden="true">B</span>
              <span className="track-name">{person.name}</span>
              <span className="track-platforms" lang="en">Liner notes</span>
            </a>
          </li>
        </ol>
        <a className="track-more" href={`#${first.id}`} data-track-more aria-live="polite">
          <span className="track-more-no">{side(0)}</span><span data-track-more-name>{first.name}</span>자세히 듣기
        </a>
      </div>
    </section>
  );
}

// The record: an album sleeve in the product's colour with its record half out and turning.
// Large beside the hero; with the script (public/gallery.js) it leaves the sleeve and docks small
// in the top right corner as soon as the page scrolls, and changes to each product's record as
// its track comes up, and to the side B record at the liner notes. Decoration only.
export function Deck() {
  const [first] = products;
  return (
    <div className="deck" data-deck data-tone={first.tone} aria-hidden="true">
      <span className="record">
        <span className="record-label">
          {/* eslint-disable-next-line @next/next/no-img-element -- the icon printed on the label */}
          <img data-deck-icon src={first.icon} alt="" width={64} height={64} />
        </span>
      </span>
      <span className="record-sheen" />
      <span className="sleeve">
        <span className="sleeve-line" lang="en"><span>hohyeon.dev</span><span className="sleeve-face" /></span>
        <span className="sleeve-title">
          {/* eslint-disable-next-line @next/next/no-img-element -- the icon printed on the sleeve */}
          <img data-deck-icon src={first.icon} alt="" width={64} height={64} />
          <b data-deck-name>{first.name}</b>
        </span>
        <span className="sleeve-line" lang="en"><span data-deck-side>{side(0)}</span><span data-deck-platforms>{first.platforms}</span></span>
      </span>
    </div>
  );
}
