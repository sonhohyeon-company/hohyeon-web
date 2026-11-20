// The bar on top: the mark (the favicon's tile, "h" and a coral cursor), the sections, and the call to action.
export function Masthead() {
  return (
    <header className="masthead">
      <div className="masthead-inner shell">
        <a className="hub" href="#top" title="맨 위로">
          <span className="hub-mark" aria-hidden="true">h</span>
          <span>hohyeon<span className="hub-tld">.dev</span></span>
        </a>
        <nav className="masthead-nav" aria-label="주요 메뉴">
          <a href="#projects">프로젝트</a>
          <a href="#how">일하는 방식</a>
          <a href="#work">맡길 수 있는 일</a>
          <a href="#about">경력</a>
        </nav>
        <a className="masthead-cta" href="#contact">일 맡기기</a>
      </div>
    </header>
  );
}
