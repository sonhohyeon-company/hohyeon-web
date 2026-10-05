import Image from "next/image";
import { ProjectSlideshow } from "./project-slideshow";
import { things } from "./things";
import { site } from "./site";
import { GalleryViewer } from "./gallery-viewer";

function Arrow({ down = false }: { down?: boolean }) {
  return <span aria-hidden="true" className={`arrow${down ? " arrow--down" : ""}`} />;
}

const experience = [
  { period: "2025.09 - 현재", company: "클루커스", work: "Microsoft 365 서비스 개발·유지보수와 배치 개발" },
  { period: "2024.11 - 2025.10", company: "스타오토모빌", work: "자동차 금융·렌트·리스 플랫폼과 업무 자동화" },
  { period: "2024.05 - 2024.10", company: "디에스오토네트웍스", work: "금융 비교 서비스와 클라우드 시스템 구축" },
  { period: "2022.08 - 2023.06", company: "HY 한국야쿠르트", work: "모바일·웹 서비스 개발·운영과 테스트 자동화" },
  { period: "2021.07 - 2022.07", company: "BNK시스템", work: "부산은행 태블릿뱅킹·모바일 영업지원·무인 디지털데스크" },
];

const projectNotes: Record<string, { summary: string; headline: string }> = {
  meokko: { summary: "개발 노트와 코딩 강좌", headline: "읽고, 실행하고, 내 것으로." },
  "all-in-one-community": { summary: "커뮤니티 글을 한 앱에서", headline: "읽고 싶은 커뮤니티, 한곳에서 읽기 편하게." },
  "reply-lotto": { summary: "번호 생성부터 당첨 확인까지", headline: "번호부터 결과까지, 한 번에." },
};

export default function Home() {
  const firstScreen = things.flatMap((thing) => thing.images ?? [])[0];
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Person", "@id": `${site.url}/#person`, name: "손호현", alternateName: "Hohyeon Son", url: site.url, sameAs: [site.instagram] },
      { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: "hohyeon.dev", alternateName: ["Hohyeon | Builder", "손호현"], inLanguage: "ko", author: { "@id": `${site.url}/#person` } },
      { "@type": "WebPage", "@id": `${site.url}/#webpage`, url: site.url, name: site.title, description: site.description, isPartOf: { "@id": `${site.url}/#website` }, about: { "@id": `${site.url}/#person` }, mainEntity: { "@id": `${site.url}/#projects` }, inLanguage: "ko" },
      {
        "@type": "ItemList",
        "@id": `${site.url}/#projects`,
        name: "손호현이 만든 웹과 앱",
        numberOfItems: things.length,
        itemListElement: things.map((thing, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: { "@id": `${site.url}/#${thing.id}` },
        })),
      },
      ...things.map((thing) => {
        const cover = thing.icon ?? thing.images?.[0]?.src;
        return {
          "@type": thing.presentation === "feature" ? "CreativeWork" : "SoftwareApplication",
          "@id": `${site.url}/#${thing.id}`,
          name: thing.title,
          description: thing.description,
          url: thing.url,
          creator: { "@id": `${site.url}/#person` },
          ...(thing.presentation !== "feature" && { operatingSystem: "Android" }),
          ...(cover && { image: new URL(cover.src, site.url).href }),
        };
      }),
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <a className="skip-link" href="#main">본문으로 건너뛰기</a>
      <header className="site-header shell" id="top">
        <a className="brand" href="#top" aria-label="hohyeon.dev 처음으로">
          hohyeon<span>.dev</span>
        </a>
        <nav aria-label="주요 메뉴">
          <a href="#work">만든 것들</a>
          <a href="#about">소개</a>
          <a className="nav-instagram" href={site.instagram} rel="me" lang="en">
            Instagram <Arrow />
          </a>
        </nav>
      </header>

      <main id="main" tabIndex={-1} className="shell">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="identity" lang="en">Hohyeon <span aria-hidden="true">|</span> Builder</p>
            <h1 id="hero-title" lang="en">I build things<span className="period">.</span></h1>
            <p className="hero-description">
              웹과 앱, 그리고 만들어 보고 싶은 것들.<br />
              손호현이 직접 만든 서비스를 만나보세요.
            </p>
          </div>
          <nav className="project-directory" aria-label="프로젝트 바로가기">
            <p className="directory-label">바로 써보기</p>
            {things.map((thing) => (
              <a className="directory-link" href={thing.url} key={thing.id}>
                {thing.icon ? (
                  <Image className="directory-icon" src={thing.icon} alt="" width={48} height={48} unoptimized />
                ) : (
                  <span className="directory-wordmark" aria-hidden="true">머꼬<span>?</span></span>
                )}
                <span className="directory-copy">
                  <strong>{thing.title}</strong>
                  <span>{projectNotes[thing.id].summary}</span>
                </span>
                <span className="directory-platform">{thing.presentation === "feature" ? "Web" : "Android"}</span>
                <Arrow />
              </a>
            ))}
          </nav>
        </section>

        <section id="work" className="work-section" aria-labelledby="work-title">
          <div className="section-heading">
            <h2 id="work-title">만든 것들</h2>
            <a className="text-link" href="#about">만드는 사람 <Arrow down /></a>
          </div>
          <div className="things">
            {things.map((thing) => (
              <article
                key={thing.id}
                id={thing.id}
                className={`thing thing--${thing.presentation}`}
                aria-labelledby={`${thing.id}-title`}
              >
                <div className="thing-copy">
                  <div className="project-heading">
                    {thing.icon && <Image className="thing-icon" src={thing.icon} alt="" width={64} height={64} unoptimized />}
                    <div>
                      <h3 id={`${thing.id}-title`}>{thing.title}</h3>
                      <p className="thing-type">{thing.id === "meokko" ? "meokko.com" : thing.type}</p>
                    </div>
                  </div>
                  <p className="project-headline">{projectNotes[thing.id].headline}</p>
                  <p className="thing-description">{thing.description}</p>
                  {thing.features && (
                    <ul className="thing-features">
                      {thing.features.map((feature) => <li key={feature}>{feature}</li>)}
                    </ul>
                  )}
                  <a className="project-link" href={thing.url} aria-label={`${thing.title}: ${thing.linkLabel}`}>
                    {thing.linkLabel} <Arrow />
                  </a>
                </div>
                {thing.images && (
                  <ProjectSlideshow
                    id={thing.id}
                    title={thing.title}
                    presentation={thing.presentation}
                    images={thing.images}
                  />
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="about" aria-labelledby="about-title">
          <div className="about-copy">
            <h2 id="about-title">만드는 사람, 손호현입니다.</h2>
            <p>2015년부터 웹과 앱을 만들고 있습니다. 기획부터 개발, 배포와 운영까지 직접 합니다.</p>
            <p>웹, 앱, 임베디드, 이모티콘까지.<br />궁금한 건 직접 만들어 봅니다.</p>
            <details className="experience" id="experience">
              <summary>
                <span>그동안 일한 곳</span>
                <span className="details-mark" aria-hidden="true" />
              </summary>
              <div className="experience-list">
                {experience.map((item) => (
                  <div className="experience-row" key={item.company}>
                    <p className="experience-period">{item.period}</p>
                    <h3>{item.company}</h3>
                    <p>{item.work}</p>
                  </div>
                ))}
              </div>
            </details>
          </div>
          <aside className="social" aria-labelledby="social-title">
            <h2 id="social-title">더 많은 이야기는<br />Instagram에서.</h2>
            <a className="social-link" href={site.instagram} rel="me">
              <span>@hohyeon.dev</span><Arrow />
            </a>
            <a className="text-link social-email" href={`mailto:${site.email}`}>이메일 보내기 <Arrow /></a>
          </aside>
        </section>
      </main>

      <footer className="footer shell">
        <p>© {new Date().getFullYear()} Hohyeon Son</p>
        <a className="text-link back-top" href="#top">맨 위로 <Arrow /></a>
      </footer>
      {firstScreen && <GalleryViewer fallbackImage={firstScreen.src.src} />}
    </>
  );
}
