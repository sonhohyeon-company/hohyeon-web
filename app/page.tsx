import type { Viewport } from "next";
import Image from "next/image";
import { Browser, Phone, Rail, Viewer } from "./gallery";
import { community, communityScreens, experience, meokko, phoneScreens, ranpick, ranpickScreens, stacks, things, webScreens } from "./things";
import { site } from "./site";
import { legalPath } from "./legal/legal";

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

function Chips({ items }: { items: readonly string[] }) {
  return <ul className="chips">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

const mail = (subject: string) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;

const ranpickFeatures = [
  "회차별 당첨 번호와 당첨금",
  "QR로 산 번호 저장, 등수는 자동 확인",
  "역대 회차 번호별 통계와 조합 패턴",
  "연금복권 720+ 당첨 번호와 등수",
  "조건을 골라 나만의 번호 만들기",
  "1등 판매점 순위와 지도",
];

const boards = ["더쿠", "뽐뿌", "개드립", "82쿡", "오늘의유머", "보배드림", "이토랜드", "개발 머꼬"];

const communityFeatures = [
  "글, 사진, 댓글과 답글만 깔끔하게",
  "코드 블록은 색과 줄 그대로, 복사 버튼까지",
  "본문 글자 크기 네 단계, 다크 모드",
  "길게 눌러 저장, 공유, 작성자 차단",
  "폴드를 펴면 목록과 본문을 나란히",
];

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

const steps = [
  { name: "기획", text: "쓰는 사람이 귀찮은 곳부터. 산 로또 번호를 하나하나 맞춰 보는 대신 QR 한 번으로." },
  { name: "디자인", text: "제품마다 색과 아이콘을 따로. 랜픽의 네이비와 골드, 머꼬의 물음표와 꽥꼬." },
  { name: "개발", text: "웹은 Next.js, 안드로이드는 Kotlin과 Compose, iOS는 SwiftUI로 같은 서비스를." },
  { name: "배포", text: "git push 한 번이면 검사, 이미지, 서버 교체까지. 새 버전이 안 뜨면 이전 버전으로." },
  { name: "운영", text: "새 회차는 매주 자동으로 들어오고, 앱에서 온 신고는 서버에서 바로 확인해요." },
];

const toolbox = [
  { group: "언어", items: ["TypeScript", "Kotlin", "Swift", "SQL"] },
  { group: "화면", items: ["React", "Next.js", "Jetpack Compose", "SwiftUI", "Tailwind CSS"] },
  { group: "서버와 데이터", items: ["Node.js", "MariaDB", "MySQL", "Drizzle", "Room", "SwiftData"] },
  { group: "배포와 운영", items: ["Docker", "nginx", "GitHub Actions", "Cloudflare", "Firebase"] },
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
        description: "더쿠, 뽐뿌, 개드립, 82쿡 같은 커뮤니티의 글과 댓글을 한 앱에서 읽는 커뮤니티 뷰어",
        url: community.url, operatingSystem: "Android", applicationCategory: "SocialNetworkingApplication",
        image: image("community-01", 720), creator: { "@id": `${site.url}/#person` },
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
            <h1 id="hero-title" lang="en">I build <span className="shine">things.</span></h1>
            <p className="lineup">
              {things.map((thing) => (
                <a key={thing.id} className="lineup-item" href={`#${thing.id}`}>
                  <AppIcon thing={thing} size={44} />
                  {thing.name}
                </a>
              ))}
            </p>
            <p className="hero-lead">
              로또 통계 웹앱, 커뮤니티 뷰어 앱, 개발·여행·영화 서비스까지.
              <br />기획부터 디자인, 개발, 배포, 운영까지 직접 해요.
            </p>
            <div className="hero-actions">
              <a className="btn btn--light" href="#ranpick">만든 것 보기</a>
              <a className="btn btn--line" href="#contact">일 맡기기</a>
            </div>
          </div>
          <div className="stage">
            <div className="stage-glow" aria-hidden="true" />
            <Phone screen={phoneScreens.meokko} bar className="phone--left" sizes="(max-width: 600px) 40vw, 260px" />
            <Phone screen={phoneScreens.ranpick} bar eager className="phone--center" sizes="(max-width: 600px) 48vw, 300px" />
            <Phone screen={phoneScreens.movie} bar className="phone--right" sizes="(max-width: 600px) 40vw, 260px" />
          </div>
        </section>

        <section className="facts shell" aria-label="숫자로 보는 손호현">
          <dl>
            <div><dt>직접 운영하는 서비스</dt><dd>3</dd></div>
            <div><dt>만드는 플랫폼, 웹·Android·iOS</dt><dd>3</dd></div>
            <div><dt>처음 만든 해</dt><dd>2015</dd></div>
            <div><dt>2021년부터 실무</dt><dd>5<small>곳</small></dd></div>
          </dl>
        </section>

        <section id={ranpick.id} className="chapter ranpick" aria-labelledby="ranpick-title">
          <div className="panel">
            <div className="chapter-head shell reveal">
              <h2 id="ranpick-title" className="product">
                <AppIcon thing={ranpick} size={64} />
                <Image className="ranpick-wordmark" src="/images/ranpick-wordmark.svg" alt="랜픽" width={173} height={52} unoptimized />
              </h2>
              <p className="kicker">로또·연금복권 당첨 번호와 통계</p>
              <p className="headline">산 번호는 저장만,<br />등수는 자동으로.</p>
              <p className="lead">
                로또 6/45와 연금복권 720+의 당첨 번호, 역대 통계, 1등 판매점을 웹과 안드로이드 앱에서 봐요. 새 회차는 매주 자동으로 들어와요.
              </p>
              <div className="actions">
                <a className="btn ranpick-primary" href={ranpick.url}>ranpick.com 열기</a>
                <a className="btn btn--line" href={ranpick.playUrl}>Google Play에서 받기</a>
              </div>
            </div>
            <Rail id={ranpick.id} title={ranpick.name} screens={ranpickScreens} />
            <div className="bento shell">
              <div className="card reveal">
                <ul className="ball-list" aria-label="랜픽으로 할 수 있는 일">
                  {ranpickFeatures.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
              </div>
              <div className="card card--wide reveal">
                <p className="card-kicker">한 서비스, 세 개의 앱</p>
                <h3 className="card-title">웹에서 보던 그대로, 앱에서도.</h3>
                <dl className="stack">
                  {stacks.ranpick.map((row) => (
                    <div key={row.platform}><dt>{row.platform}</dt><dd><Chips items={row.items} /></dd></div>
                  ))}
                </dl>
              </div>
              <div className="card card--note reveal">
                <p className="odds"><strong>1 / 8,145,060</strong></p>
                <p>어떤 번호를 골라도 1등 확률은 8,145,060분의 1로 같아요. 랜픽은 지난 기록을 보여 줄 뿐, 당첨을 예측하지 않아요.</p>
              </div>
            </div>
          </div>
        </section>

        <section id={community.id} className="chapter community" aria-labelledby="community-title">
          <div className="panel">
            <div className="chapter-head shell reveal">
              <h2 id="community-title" className="product">
                <AppIcon thing={community} size={64} />
                <span className="product-name">{community.name}</span>
              </h2>
              <p className="kicker">게시판 모아보기</p>
              <p className="headline">커뮤니티 여러 곳을<br />앱 하나로 모아 읽기.</p>
              <p className="lead">
                인기 커뮤니티의 글과 댓글을 읽기 편한 화면으로 보여 줘요. 회원가입 없이 바로 쓰고, 다른 곳도 주소만 넣으면 탭으로 추가돼요.
              </p>
              <div className="actions">
                <a className="btn community-primary" href={community.url}>Google Play에서 받기</a>
              </div>
              <ul className="boards" aria-label="기본으로 들어 있는 커뮤니티">
                <li aria-current="true">모아보기</li>
                {boards.map((board) => <li key={board}>{board}</li>)}
                <li className="boards-add">주소로 추가</li>
              </ul>
            </div>
            <Rail id={community.id} title={community.name} screens={communityScreens} framed />
            <div className="bento shell">
              <div className="card card--wide reveal">
                <p className="card-kicker">작동 방식</p>
                <h3 className="card-title">글은 서버를 거치지 않아요.</h3>
                <p className="card-text">
                  브라우저처럼 휴대폰이 공개된 페이지를 직접 받아 읽기 좋은 화면으로 바꿔요. 저장한 글과 차단한 작성자, 설정도 기기에만 남아요.
                </p>
                <dl className="stack">
                  {stacks.community.map((row) => (
                    <div key={row.platform}><dt>{row.platform}</dt><dd><Chips items={row.items} /></dd></div>
                  ))}
                </dl>
              </div>
              <div className="card reveal">
                <ul className="tick-list" aria-label="읽기 편한 점">
                  {communityFeatures.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
                <p className="community-legal">
                  <a href={legalPath("all-in-one-community", "terms")}>이용약관</a>
                  <a href={legalPath("all-in-one-community", "privacy")}>개인정보 처리방침</a>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id={meokko.id} className="chapter meokko" aria-labelledby="meokko-title" data-gallery>
          <div className="panel">
            <div className="meokko-head shell">
              <div className="reveal">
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
                <article key={space.id} className={`space space--${space.id} reveal`} aria-labelledby={`${space.id}-title`}>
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

            <div className="bento shell">
              <div className="card card--wide reveal">
                <p className="card-kicker">개발 머꼬 강좌</p>
                <h3 className="card-title">코드는 브라우저 안에서 바로 돌아가요.</h3>
                <p className="card-text">
                  예제를 고치고 실행하면 결과가 바로 나와요. 웹 예제는 격리된 iframe에서, Python·Java·SQL은 각자의 Worker에서 시간과 출력 제한을 두고 실행해요.
                </p>
              </div>
              <div className="card reveal">
                <p className="card-kicker">한 저장소, 여러 서비스</p>
                <Chips items={stacks.meokko} />
              </div>
            </div>
          </div>
        </section>

        <section id="craft" className="craft shell" aria-labelledby="craft-title">
          <p className="eyebrow" lang="en">How I build</p>
          <h2 id="craft-title" className="section-title">기획부터 운영까지,<br /><span className="shine">끝까지 직접.</span></h2>
          <div className="craft-grid">
            <ol className="card steps reveal">
              {steps.map((step, index) => (
                <li key={step.name}>
                  <span className="step-index">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{step.name}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
            <figure className="card term reveal" aria-labelledby="term-title">
              <div className="term-bar" aria-hidden="true"><span className="browser-dots" /></div>
              <figcaption id="term-title" className="term-title">이 사이트가 배포되는 과정</figcaption>
              <pre className="term-body"><code>
                <span className="term-line"><span className="term-prompt">~/hohyeon-web</span> git push origin main</span>
                <span className="term-line"><b>✓</b> 타입 검사, lint</span>
                <span className="term-line"><b>✓</b> docker build, nginx -t</span>
                <span className="term-line"><b>✓</b> 운영 컨테이너를 띄워 페이지 검사</span>
                <span className="term-line"><b>✓</b> 검사한 그 이미지를 ghcr.io에</span>
                <span className="term-line"><b>✓</b> 서버 교체, 안 뜨면 이전 버전으로</span>
                <span className="term-line term-done">배포 완료 <span className="term-caret" /></span>
              </code></pre>
              <ol className="term-flow" aria-label="배포 경로">
                <li>GitHub Actions</li>
                <li>ghcr.io</li>
                <li>Cloudflare 뒤 자체 서버</li>
              </ol>
            </figure>
            <div className="card toolbox reveal">
              <p className="card-kicker">자주 쓰는 도구</p>
              <dl className="stack">
                {toolbox.map((row) => (
                  <div key={row.group}><dt>{row.group}</dt><dd><Chips items={row.items} /></dd></div>
                ))}
              </dl>
            </div>
            <div className="card site-note reveal">
              <p className="card-kicker">이 페이지도</p>
              <h3 className="card-title">React 런타임 없이, 정적 HTML 한 장.</h3>
              <p className="card-text">Next.js로 미리 그려 내보내고, 글꼴은 이 페이지에 쓰인 글자만 담았어요. 자바스크립트는 갤러리 스크립트 하나뿐이에요.</p>
            </div>
          </div>
        </section>

        <section id="about" className="about shell" aria-labelledby="about-title">
          <div className="about-copy reveal">
            <p className="eyebrow" lang="en">About</p>
            <h2 id="about-title" className="section-title">만드는 사람,<br />손호현</h2>
            <p>2015년부터 웹과 앱을 만들고 있어요. 회사에서는 은행 태블릿 뱅킹부터 자동차 금융 플랫폼, Microsoft 365 서비스까지 만들었고, 회사 밖에서는 직접 만든 서비스를 운영해요.</p>
            <p>웹과 앱 말고도 임베디드, 이모티콘까지. 궁금한 건 직접 만들어 봐요.</p>
          </div>
          <div className="career reveal" id="experience">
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

        <section id="contact" className="contact" aria-labelledby="contact-title">
          <div className="shell">
            <p className="eyebrow" lang="en">Let’s build</p>
            <h2 id="contact-title" className="contact-title">같이 만들 것이<br /><span className="shine">있나요?</span></h2>
            <p className="contact-lead">외주와 협업 의뢰도, 채용 제안도 좋아요. 무엇을 만들고 싶은지 메일로 보내 주세요.</p>
            <div className="contact-actions">
              <a className="btn btn--light" href={mail("[의뢰] ")}>프로젝트 의뢰하기</a>
              <a className="btn btn--line" href={mail("[채용 제안] ")}>채용 제안하기</a>
            </div>
            <p className="contact-links">
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <a href={site.instagram} rel="me">Instagram @hohyeon.dev</a>
            </p>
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
