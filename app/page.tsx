import Image from "next/image";
import { ProjectSlideshow } from "./project-slideshow";
import { things } from "./things";
import { site } from "./site";

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <span aria-hidden="true" className="arrow">
      {down ? "↓" : "↗"}
    </span>
  );
}

const experience = [
  {
    period: "2025.09 — 현재",
    company: "클루커스",
    work: "Microsoft 365 서비스 개발·유지보수와 배치 개발",
  },
  {
    period: "2024.11 — 2025.10",
    company: "스타오토모빌",
    work: "자동차 금융·렌트·리스 플랫폼과 업무 자동화",
  },
  {
    period: "2024.05 — 2024.10",
    company: "디에스오토네트웍스",
    work: "금융 비교 서비스와 클라우드 시스템 구축",
  },
  {
    period: "2022.08 — 2023.06",
    company: "HY 한국야쿠르트",
    work: "모바일·웹 서비스 개발·운영과 테스트 자동화",
  },
  {
    period: "2021.07 — 2022.07",
    company: "BNK시스템",
    work: "부산은행 태블릿뱅킹·모바일 영업지원·무인 디지털데스크",
  },
];

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${site.url}/#person`,
        name: "손호현",
        alternateName: "Hohyeon Son",
        url: site.url,
        sameAs: [site.instagram],
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: "Hohyeon | Builder",
        inLanguage: "ko",
        author: { "@id": `${site.url}/#person` },
      },
      {
        "@type": "WebPage",
        "@id": `${site.url}/#webpage`,
        url: site.url,
        name: site.title,
        description: site.description,
        isPartOf: { "@id": `${site.url}/#website` },
        about: { "@id": `${site.url}/#person` },
        inLanguage: "ko",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <a className="skip-link" href="#main">
        본문으로 건너뛰기
      </a>
      <header className="site-header shell" id="top">
        <a className="brand" href="#top" aria-label="hohyeon.dev 처음으로">
          hohyeon<span>.dev</span>
        </a>
        <nav aria-label="주요 메뉴">
          <a href="#work" lang="en">
            Work
          </a>
          <a href="#about" lang="en">
            About
          </a>
          <a className="nav-instagram" href={site.instagram} rel="me" lang="en">
            Instagram <Arrow />
          </a>
        </nav>
      </header>
      <main id="main" tabIndex={-1} className="shell">
        <section className="hero" aria-labelledby="hero-title">
          <div>
            <p className="identity" lang="en">
              Hohyeon <span aria-hidden="true">/</span> Builder
            </p>
            <h1 id="hero-title" lang="en">
              I build things<span className="period">.</span>
            </h1>
          </div>
          <div className="hero-copy">
            <p>웹, 앱, 그리고 개발 노트.</p>
            <a
              className="text-link instagram-handle"
              href={site.instagram}
              rel="me"
            >
              @hohyeon.dev <Arrow />
            </a>
          </div>
        </section>
        <section
          id="work"
          className="work-section"
          aria-labelledby="work-title"
        >
          <div className="section-heading">
            <h2 id="work-title">만든 것들</h2>
            <span lang="en">Selected work</span>
          </div>
          <div className="things">
            {things.map((thing) => (
              <article
                key={thing.id}
                className={`thing thing--${thing.presentation}`}
                aria-labelledby={`${thing.id}-title`}
              >
                <div className="thing-copy">
                  <p className="thing-type">{thing.type}</p>
                  <h3 id={`${thing.id}-title`}>{thing.title}</h3>
                  <p className="thing-description">{thing.description}</p>
                  {thing.features && (
                    <ul className="thing-features">
                      {thing.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  )}
                  <a
                    className="project-link text-link"
                    href={thing.url}
                    aria-label={`${thing.title} — ${thing.linkLabel}`}
                  >
                    {thing.linkLabel} <Arrow />
                  </a>
                </div>
                {thing.icon && (
                  <div className="icon-stage">
                    <Image
                      className="thing-icon"
                      src={thing.icon}
                      alt=""
                      width={96}
                      height={96}
                      unoptimized
                    />
                  </div>
                )}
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
        <div className="bottom-grid">
          <section id="about" className="about" aria-labelledby="about-title">
            <div className="about-intro">
              <h2 id="about-title">
                손호현 <span lang="en">Hohyeon Son</span>
              </h2>
              <p>
                2015년부터 웹과 앱을 만들고 있습니다.
                <br />
                기획부터 개발, 배포와 운영까지 직접 합니다.
              </p>
            </div>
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
          </section>
          <section className="contact" aria-labelledby="contact-title">
            <h2 id="contact-title">연락</h2>
            <a
              className="text-link contact-email"
              href={`mailto:${site.email}`}
            >
              {site.email}
              <Arrow />
            </a>
            <div className="contact-links">
              <a className="text-link" href={site.instagram} rel="me">
                Instagram <Arrow />
              </a>
              <a className="text-link" href="https://dev.meokko.com/notes">
                개발 노트 <Arrow />
              </a>
            </div>
          </section>
        </div>
      </main>
      {/* This small native enhancement is preserved by the static export. */}
      <script src="/slideshow.js" defer data-static-script="slideshow" />
      <footer className="footer shell">
        <p>© {new Date().getFullYear()} Hohyeon Son</p>
        <a className="text-link" href="#top">
          맨 위로 <span aria-hidden="true">↑</span>
        </a>
      </footer>
    </>
  );
}
