import { SiteHeader } from "@/components/site-header";

type PublicSection = "learn" | "notes";

export function PublicRouteLoading({ active }: { active: PublicSection }) {
  if (active === "learn") {
    return <div className="app-shell">
      <SiteHeader active="learn"/>
      <div className="learn-route-loading-tracks" aria-hidden="true">
        {Array.from({ length: 8 }, (_, index) => <i key={index}/>) }
      </div>
      <div className="learn-route-loading-mobile-bar" aria-hidden="true"><i/><i/></div>
      <main className="learn-route-loading" aria-busy="true" aria-live="polite">
        <span className="sr-only">배우기 화면을 불러오는 중입니다.</span>
        <aside aria-hidden="true">
          <div className="loading-block loading-sidebar-title"/>
          {Array.from({ length: 8 }, (_, index) => <div className="loading-block loading-sidebar-row" key={index}/>) }
        </aside>
        <article aria-hidden="true">
          <div className="loading-block loading-reading-label"/>
          <div className="loading-block loading-reading-title"/>
          <div className="loading-block loading-reading-copy"/>
          <div className="loading-block loading-reading-copy short"/>
          <div className="loading-block loading-reading-panel"/>
        </article>
        <section aria-hidden="true">
          <div className="loading-block loading-lab-toolbar"/>
          <div className="loading-block loading-editor"/>
          <div className="loading-block loading-result"/>
        </section>
      </main>
    </div>;
  }

  return <div className="public-shell">
    <SiteHeader active={active}/>
    <main className="public-route-loading" aria-busy="true" aria-live="polite">
      <span className="sr-only">페이지를 불러오는 중입니다.</span>
      <div className="public-route-loading-bar" aria-hidden="true"/>
      <div className="public-route-loading-line" aria-hidden="true"/>
      <div className="public-route-loading-panel" aria-hidden="true"/>
    </main>
  </div>;
}

export function ArticleRouteLoading() {
  return <div className="public-shell">
    <SiteHeader active="notes"/>
    <main className="article-detail article-route-loading" aria-busy="true" aria-live="polite">
      <span className="sr-only">개발 노트 내용을 불러오는 중입니다.</span>
      <div className="loading-block article-loading-back" aria-hidden="true"/>
      <article aria-hidden="true">
        <div className="article-loading-meta">
          <i className="loading-block"/>
          <i className="loading-block"/>
          <i className="loading-block"/>
        </div>
        <div className="loading-block article-loading-title"/>
        <div className="loading-block article-loading-title short"/>
        <div className="article-loading-lead">
          <i className="loading-block"/>
          <i className="loading-block"/>
        </div>
        <div className="article-loading-tags">
          <i className="loading-block"/>
          <i className="loading-block"/>
          <i className="loading-block"/>
        </div>
        <section className="article-loading-section">
          <div className="loading-block article-loading-heading"/>
          <i className="loading-block"/>
          <i className="loading-block"/>
          <i className="loading-block short"/>
          <div className="loading-block article-loading-code"/>
        </section>
      </article>
    </main>
  </div>;
}
