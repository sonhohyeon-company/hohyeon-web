import { products } from "../_data/products";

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
          <a href="#studio">작업 일지</a>
        </nav>
        <a className="masthead-cta" href="#contact">일 맡기기</a>
      </div>
    </header>
  );
}
