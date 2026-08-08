import { SiteHeader } from "@/components/site-header";

type PublicSection = "learn" | "notes";

export function PublicRouteLoading({ active }: { active: PublicSection }) {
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
