import { products } from "../_data/products";

// The record lands in the "now" chip as the page scrolls (public/gallery.js fills in the track
// being read; without the script the chip stays hidden).

export function Masthead() {
  return (
    <header className="masthead">
      <div className="masthead-inner shell">
        <a className="hub" href="#top" title="처음으로">
          <span className="hub-mark" aria-hidden="true">h</span>
          <span>hohyeon<span className="hub-tld">.dev</span></span>
        </a>
        <nav className="masthead-nav" aria-label="주요 메뉴">
          {products.map((product) => <a key={product.id} href={`#${product.id}`}>{product.name}</a>)}
          <a href="#about">소개</a>
          <a href="#how">일하는 방식</a>
        </nav>
        <a className="now" href="#top" data-now data-replay hidden aria-label="맨 위로">
          <span className="now-slot" data-now-slot aria-hidden="true" />
          <span lang="en" data-now-side>A1</span>
          <b data-now-name>{products[0].name}</b>
        </a>
        <a className="masthead-cta" href="#contact">일 맡기기</a>
      </div>
    </header>
  );
}
