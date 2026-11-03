import type { Viewport } from "next";
import Image from "next/image";
import activity from "./activity.json";
import { Browser, Phone, Showcase, Viewer } from "./gallery";
import { community, communityScreens, experience, meokko, phoneScreens, ranpick, ranpickScreens, things, webScreens } from "./things";
import { site } from "./site";

// The home page is one fixed dark stage (legal pages keep light/dark).
export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" };

// 머꼬의 물음표 마크 (meokko-web packages/ui BrandSymbol)
function MeokkoMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="13.5 4.5 37 55.5" aria-hidden="true" focusable="false">
      <path d="M18.25 23A13.75 13.75 0 1 1 45.75 23C45.75 30.6 39.6 36.75 32 36.75V51" fill="none" stroke="currentColor" strokeWidth="9.5" />
      <rect x="14" y="50.5" width="36" height="9.5" fill="currentColor" />
    </svg>
  );
}

function AppIcon({ thing, size }: { thing: { icon: string }; size: number }) {
  return <Image className="app-icon" src={thing.icon} alt="" width={size} height={size} unoptimized />;
}

// Apple-style tech specs: a label and plain text per row, no badges.
function Specs({ rows }: { rows: readonly (readonly [string, React.ReactNode])[] }) {
  return (
    <dl className="specs">
      {rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
    </dl>
  );
}

const mail = (subject: string) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
const count = (value: number) => value.toLocaleString("ko-KR");
const commits = (product: string) => {
  const rows = activity.repos.filter((repo) => repo.product === product);
  return `${count(rows.reduce((sum, repo) => sum + repo.commits, 0))}번 · ${rows.map((repo) => `${repo.platform} ${count(repo.commits)}`).join(" · ")}`;
};
const busiest = Math.max(...activity.repos.map((repo) => repo.commits));

const shelf = [
  { thing: ranpick, tone: "ranpick", line: "로또·연금복권 당첨 번호와 통계", platforms: "Web · Android", screen: phoneScreens.ranpick },
  { thing: community, tone: "community", line: "커뮤니티들을 앱 하나로 모아 읽기", platforms: "Android", screen: communityScreens[0], app: true },
  { thing: meokko, tone: "meokko", line: "개발·여행·영화, 이거 머꼬?", platforms: "Web", screen: phoneScreens.meokko },
] as const;

const series = [
  {
    id: "dev", name: "개발 머꼬", host: "dev.meokko.com", screen: webScreens.dev,
    lead: "코드가 막히면 묻고, 풀리면 노트로 남겨요.",
    detail: "브라우저에서 바로 실행하는 강좌, 원인과 해결을 정리한 개발 노트, 묻고 답하는 커뮤니티.",
  },
  {
    id: "travel", name: "여행 머꼬", host: "travel.meokko.com", screen: webScreens.travel,
    lead: "갈 곳을 못 정한 날엔 지도에서 고르거나 꽥꼬한테 맡겨요.",
    detail: "국내 여행지 지도, 가볼 만한 곳과 식당·숙소, 이번 주말 축제와 꽥꼬가 짜 주는 일정.",
  },
  {
    id: "movie", name: "영화 머꼬", host: "movie.meokko.com", screen: webScreens.movie,
    lead: "어제 극장에서 많이 본 영화부터 내 자리 시야까지.",
    detail: "박스오피스와 지난 흥행작, 결말을 가린 후기, 영화관 좌석 시야와 굿즈 교환.",
  },
];

export default function Home() {
  const image = (name: string, width: number) => `${site.url}/images/${name}-${width}.webp`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Person", "@id": `${site.url}/#person`, name: "손호현", alternateName: "Hohyeon Son", jobTitle: "Software Developer", email: site.email, url: site.url, sameAs: [site.instagram] },
      { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: "hohyeon.dev", alternateName: ["Hohyeon | Builder", "손호현"], inLanguage: "ko", author: { "@id": `${site.url}/#person` } },
      { "@type": "WebPage", "@id": `${site.url}/#webpage`, url: site.url, name: site.title, description: site.description, isPartOf: { "@id": `${site.url}/#website` }, about: { "@id": `${site.url}/#person` }, mainEntity: { "@id": `${site.url}/#projects` }, inLanguage: "ko" },
      {
        "@type": "ItemList",
        "@id": `${site.url}/#projects`,
        name: "손호현이 만든 웹과 앱",
        numberOfItems: things.length,
        itemListElement: things.map((thing, index) => ({ "@type": "ListItem", position: index + 1, item: { "@id": `${site.url}/#${thing.id}` } })),
      },
      {
        "@type": "SoftwareApplication", "@id": `${site.url}/#${ranpick.id}`, name: ranpick.name, alternateName: "ranpick",
        description: "로또 6/45와 연금복권 720+의 당첨 번호, 역대 통계, 내 번호 당첨 확인, 1등 판매점을 보여 주는 웹과 안드로이드 앱",
        url: ranpick.url, sameAs: [ranpick.playUrl], operatingSystem: "Android, Web", applicationCategory: "UtilitiesApplication",
        image: image("ranpick-01", 720), creator: { "@id": `${site.url}/#person` },
      },
      {
        "@type": "SoftwareApplication", "@id": `${site.url}/#${community.id}`, name: community.name,
        description: "여러 커뮤니티의 글과 댓글을 한 앱에서 읽는 커뮤니티 뷰어",
        url: community.url, operatingSystem: "Android", applicationCategory: "SocialNetworkingApplication",
        image: image(communityScreens[0].name, 720), creator: { "@id": `${site.url}/#person` },
      },
      {
        "@type": "WebSite", "@id": `${site.url}/#${meokko.id}`, name: meokko.name, alternateName: "MEOKKO",
        description: "개발 노트와 브라우저에서 바로 실행하는 강좌(개발 머꼬), 국내 여행지 지도(여행 머꼬), 박스오피스와 영화관 후기(영화 머꼬)",
        url: meokko.url, image: image(webScreens.meokko.name, 1600), creator: { "@id": `${site.url}/#person` },
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <a className="skip-link" href="#main">본문으로 건너뛰기</a>
      <header className="masthead" id="top">
        <div className="masthead-inner shell">
          <a className="hub" href="#top" aria-label="hohyeon.dev 처음으로">
            <span className="hub-mark" aria-hidden="true">h</span>
            <span>hohyeon<span className="hub-tld">.dev</span></span>
          </a>
          <nav className="masthead-nav" aria-label="주요 메뉴">
            {things.map((thing) => (
              <a key={thing.id} href={`#${thing.id}`}>{thing.name}</a>
            ))}
            <a href="#craft">만드는 방식</a>
            <a href="#about">소개</a>
          </nav>
          <a className="masthead-cta" href="#contact">일 맡기기</a>
        </div>
      </header>

      <main id="main" className="home" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy shell">
            <p className="hero-identity" lang="en">Hohyeon | Builder</p>
            <h1 id="hero-title" lang="en">I build things<span className="hero-dot">.</span></h1>
            <p className="hero-lead">
              손호현이에요. 웹과 앱을 기획부터 디자인, 개발, 배포, 운영까지 직접 해요. 지금 서비스 셋을 운영하고 있어요.
            </p>
            <div className="hero-actions">
              <a className="btn btn--light" href="#contact">일 맡기기</a>
              <a className="btn btn--line" href="#craft">얼마나 만드는지 보기</a>
            </div>
          </div>
          <ul className="lineup shell" aria-label="운영 중인 서비스">
            {shelf.map((item) => (
              <li key={item.thing.id}>
                <a className={`shelf-card shelf-card--${item.tone}`} href={`#${item.thing.id}`}>
                  <AppIcon thing={item.thing} size={52} />
                  <span className="shelf-name">{item.thing.name}</span>
                  <span className="shelf-line">{item.line}</span>
                  <span className="shelf-platforms">{item.platforms}</span>
                  <Phone screen={{ ...item.screen, alt: "" }} app={"app" in item} sizes="(max-width: 760px) 52vw, 240px" eager className="shelf-phone" />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id={ranpick.id} className="chapter ranpick" aria-labelledby="ranpick-title">
          <div className="panel">
            <div className="chapter-head shell">
              <h2 id="ranpick-title" className="product">
                <AppIcon thing={ranpick} size={64} />
                <Image className="ranpick-wordmark" src="/images/ranpick-wordmark.svg" alt="랜픽" width={173} height={52} unoptimized />
              </h2>
              <p className="headline">산 번호는 저장만,<br />등수는 자동으로.</p>
              <p className="lead">
                로또 6/45와 연금복권 720+의 당첨 번호, 역대 통계, 1등 판매점을 웹과 안드로이드 앱에서 봐요. 새 회차는 매주 자동으로 들어와요.
              </p>
              <div className="actions">
                <a className="btn ranpick-primary" href={ranpick.url}>ranpick.com 열기</a>
                <a className="btn btn--line" href={ranpick.playUrl}>Google Play에서 받기</a>
              </div>
            </div>
            <Showcase id={ranpick.id} title={ranpick.name} shots={ranpickScreens} />
            <div className="shell">
              <Specs rows={[
                ["플랫폼", "웹 ranpick.com · Android · iOS 준비 중"],
                ["웹", "Next.js 16, React 19, MySQL"],
                ["Android", "Kotlin, Jetpack Compose, Hilt, Room, Ktor. core와 feature 모듈로 나눔"],
                ["iOS", "Swift 6, SwiftUI, Firebase"],
                ["지난 1년 커밋", commits(ranpick.name)],
              ]} />
              <p className="fineprint">어떤 번호를 골라도 1등 확률은 8,145,060분의 1로 같아요. 랜픽은 지난 기록을 보여 줄 뿐, 당첨을 예측하지 않아요.</p>
            </div>
          </div>
        </section>

        <section id={community.id} className="chapter community" aria-labelledby="community-title">
          <div className="panel">
            <div className="chapter-head shell">
              <h2 id="community-title" className="product">
                <AppIcon thing={community} size={64} />
                <span className="product-name">{community.name}</span>
              </h2>
              <p className="headline">커뮤니티 여러 곳을<br />앱 하나로 모아 읽기.</p>
              <p className="lead">
                인기 커뮤니티의 글과 댓글을 읽기 편한 화면으로 보여 줘요. 회원가입 없이 바로 쓰고, 다른 곳도 주소만 넣으면 탭으로 추가돼요.
              </p>
              <div className="actions">
                <a className="btn community-primary" href={community.url}>Google Play에서 받기</a>
              </div>
            </div>
            <Showcase id={community.id} title={community.name} shots={communityScreens} framed />
            <div className="shell">
              <Specs rows={[
                ["플랫폼", "Android · iOS 준비 중"],
                ["Android", "Kotlin, Jetpack Compose, Jsoup, Room, Media3, Hilt"],
                ["iOS", "Swift 6, SwiftUI, SwiftData, SwiftSoup"],
                ["화면", "폴드·태블릿 두 칸, 다크 모드, 본문 글자 크기 네 단계, 한국어·영어"],
                ["지난 1년 커밋", commits(community.name)],
              ]} />
            </div>
          </div>
        </section>

        <section id={meokko.id} className="chapter meokko" aria-labelledby="meokko-title" data-gallery>
          <div className="panel">
            <div className="meokko-head shell">
              <div>
                <h2 id="meokko-title" className="meokko-logo">
                  머꼬<MeokkoMark className="meokko-logo-mark" />
                </h2>
                {/* meokko.com 첫 화면의 빈칸을 그림으로만: 힌트 "이거" 앞에서 커서가 깜빡임 (누를 수 없음) */}
                <p className="meokko-ask">
                  <span className="meokko-blank">이거</span>
                  <span>머꼬<MeokkoMark className="meokko-ask-mark" /></span>
                  <Image className="meokko-duck" src="/images/meokko-duck.webp" alt="" width={120} height={130} unoptimized />
                </p>
                <p className="lead">
                  막히면 묻고, 떠나기 전엔 찾아보고, 보고 나선 후기를 남기는 곳. 주제마다 따로 있는 서비스를 계정 하나로 써요.
                </p>
                <div className="actions">
                  <a className="btn meokko-primary" href={meokko.url}>meokko.com 열기</a>
                </div>
              </div>
              <Browser screen={webScreens.meokko} host="meokko.com" sizes="(max-width: 900px) calc(100vw - 48px), 620px" />
            </div>

            <div className="series shell">
              {series.map((space) => (
                <article key={space.id} className={`space space--${space.id}`} aria-labelledby={`${space.id}-title`}>
                  <h3 id={`${space.id}-title`} className="space-name">
                    <span className="space-tile"><MeokkoMark /></span>{space.name}
                  </h3>
                  <p className="space-lead">{space.lead}</p>
                  <p className="space-detail">{space.detail}</p>
                  <a className="space-link" href={`https://${space.host}`}>{space.host} 열기</a>
                  <Browser screen={space.screen} host={space.host} sizes="(max-width: 900px) calc(100vw - 80px), 380px" />
                </article>
              ))}
            </div>

            <div className="shell">
              <Specs rows={[
                ["구성", "한 저장소(Turborepo)에 서비스마다 앱 하나, 계정은 하나"],
                ["웹", "Next.js App Router, TypeScript strict, Tailwind CSS v4"],
                ["데이터", "MariaDB, Drizzle ORM 마이그레이션"],
                ["강좌 실행", "브라우저 안에서. 웹 예제는 격리된 iframe, Python·Java·SQL은 Worker에서 시간과 출력 제한을 두고"],
                ["지난 1년 커밋", commits(meokko.name)],
              ]} />
            </div>
          </div>
        </section>

        <section id="craft" className="craft shell" aria-labelledby="craft-title">
          <p className="eyebrow" lang="en">Build log</p>
          <h2 id="craft-title" className="section-title">최근 {activity.recentDays}일 중<br />{`${activity.recentActive}일 커밋.`}</h2>
          <p className="craft-lead">
            지난 1년 동안 저장소 {activity.repos.length}개에 <strong>{`${count(activity.total)}번`}</strong> 커밋했어요. 같은 서비스를 웹, 안드로이드, iOS로 따로 만들고 직접 배포해요.
          </p>
          <figure className="grass">
            <div className="grass-scroll">
              <Image src={`/images/activity-${activity.asOf}.svg`} width={activity.width} height={activity.height} alt={`지난 1년 날짜별 커밋 수. 커밋한 날 ${activity.activeDays}일, 2026년 8월부터 크게 늘었어요.`} unoptimized />
            </div>
            <figcaption>{activity.asOf.replaceAll("-", ". ")} 기준 · 칸 하나가 하루, 진할수록 커밋이 많은 날 · 커밋한 날 {activity.activeDays}일</figcaption>
          </figure>
          <div className="craft-grid">
            <ol className="repos" aria-label="저장소별 지난 1년 커밋">
              {[...activity.repos].sort((a, b) => b.commits - a.commits).map((repo) => (
                <li key={repo.name} style={{ "--share": `${(repo.commits / busiest) * 100}%` } as React.CSSProperties}>
                  <span className="repo-name">{repo.name}</span>
                  <span className="repo-meta">{repo.product} · {repo.platform}</span>
                  <span className="repo-count">{count(repo.commits)}</span>
                </li>
              ))}
            </ol>
            <figure className="term" aria-labelledby="term-title">
              <div className="term-bar" aria-hidden="true"><span className="browser-dots" /></div>
              <figcaption id="term-title" className="term-title">이 사이트가 배포되는 과정 (GitHub Actions)</figcaption>
              <pre className="term-body"><code>
                <span className="term-line"><span className="term-prompt">~/hohyeon-web</span> git push origin main</span>
                <span className="term-line"><b>✓</b> 타입 검사, lint</span>
                <span className="term-line"><b>✓</b> docker build, nginx -t</span>
                <span className="term-line"><b>✓</b> 운영 컨테이너를 띄워 페이지 검사</span>
                <span className="term-line"><b>✓</b> 검사한 그 이미지를 ghcr.io에</span>
                <span className="term-line"><b>✓</b> 서버 교체, 안 뜨면 이전 버전으로</span>
                <span className="term-line term-done">배포 완료 <span className="term-caret" /></span>
              </code></pre>
            </figure>
          </div>
        </section>

        <section id="about" className="about shell" aria-labelledby="about-title">
          <div className="about-copy">
            <p className="eyebrow" lang="en">About</p>
            <h2 id="about-title" className="section-title">만드는 사람,<br />손호현</h2>
            <p>2015년부터 웹과 앱을 만들고 있어요. 회사에서는 은행 태블릿 뱅킹부터 자동차 금융 플랫폼, Microsoft 365 서비스까지 만들었고, 회사 밖에서는 직접 만든 서비스를 운영해요.</p>
            <p>웹과 앱 말고도 임베디드, 이모티콘까지. 궁금한 건 직접 만들어 봐요.</p>
          </div>
          <div className="career" id="experience">
            <h3 className="career-title">그동안 일한 곳</h3>
            <ol className="timeline">
              {experience.map((item) => (
                <li key={item.company}>
                  <p className="timeline-period">{item.period}</p>
                  <h4>{item.company}</h4>
                  <p>{item.work}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="contact" className="contact shell" aria-labelledby="contact-title">
          <p className="eyebrow" lang="en">Contact</p>
          <h2 id="contact-title" className="contact-title">같이 만들 것이 있나요?</h2>
          <p className="contact-lead">외주와 협업 의뢰도, 채용 제안도 좋아요. 무엇을 만들고 싶은지 메일로 보내 주세요.</p>
          <a className="contact-mail" href={`mailto:${site.email}`}>{site.email}</a>
          <div className="contact-actions">
            <a className="btn btn--light" href={mail("[의뢰] ")}>프로젝트 의뢰하기</a>
            <a className="btn btn--line" href={mail("[채용 제안] ")}>채용 제안하기</a>
            <a className="btn btn--line" href={site.instagram} rel="me">Instagram</a>
          </div>
        </section>
      </main>

      <footer className="footer shell">
        <p>© {new Date().getFullYear()} 손호현 · hohyeon.dev</p>
        <a className="text-link" href="#top">맨 위로</a>
      </footer>
      <Viewer />
    </>
  );
}
