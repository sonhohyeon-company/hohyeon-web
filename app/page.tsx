import Image from "next/image";
import { Browser, Rail, Viewer } from "./gallery";
import { community, communityScreens, experience, meokko, meokkoScreens, ranpick, ranpickScreens, things } from "./things";
import { site } from "./site";
import { legalPath } from "./legal/legal";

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
  "길게 눌러 저장, 공유, 작성자 숨기기",
  "폴드를 펴면 목록과 본문을 나란히",
];

export default function Home() {
  const image = (name: string, width: number) => `${site.url}/images/${name}-${width}.webp`;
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
        description: "개발 노트와 브라우저에서 바로 실행하는 강좌(개발 머꼬), 국내 여행지 지도(여행 머꼬)",
        url: meokko.url, image: image(meokkoScreens.home.name, 1600), creator: { "@id": `${site.url}/#person` },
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
            <a href="#about">소개</a>
          </nav>
          <a className="masthead-ig" href={site.instagram} rel="me">Instagram</a>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero shell" aria-labelledby="hero-title">
          <p className="hero-identity" lang="en">Hohyeon | Builder</p>
          <h1 id="hero-title" lang="en">I build things.</h1>
          <p className="lineup">
            {things.map((thing, index) => (
              <span key={thing.id}>
                <a className="lineup-item" href={`#${thing.id}`}>
                  <AppIcon thing={thing} size={64} />
                  {thing.name}
                </a>
                {index < things.length - 1 ? ", " : "를 "}
              </span>
            ))}
            직접 만들고 운영해요.
          </p>
          <p className="hero-note">로또 통계, 커뮤니티 모아보기, 개발과 여행 정보까지. 웹과 안드로이드에서 바로 써 보세요.</p>
        </section>

        <section id={ranpick.id} className="chapter ranpick" aria-labelledby="ranpick-title">
          <div className="shell chapter-head">
            <div className="chapter-copy">
              <h2 id="ranpick-title" className="product">
                <AppIcon thing={ranpick} size={72} />
                <Image className="ranpick-wordmark" src="/images/ranpick-wordmark.svg" alt="랜픽" width={173} height={52} unoptimized />
              </h2>
              <p className="product-tag">로또·연금복권 당첨 번호와 통계</p>
              <p className="chapter-headline">산 번호는 저장만,<br />등수는 자동으로.</p>
              <p className="chapter-lead">
                로또 6/45와 연금복권 720+의 당첨 번호, 역대 통계, 1등 판매점을 웹과 안드로이드 앱에서 봐요. 새 회차는 매주 자동으로 들어와요.
              </p>
              <div className="actions">
                <a className="button ranpick-primary" href={ranpick.url}>ranpick.com 열기</a>
                <a className="button ranpick-secondary" href={ranpick.playUrl}>Google Play에서 받기</a>
              </div>
            </div>
            <div className="chapter-side">
              <ul className="ball-list" aria-label="랜픽으로 할 수 있는 일">
                {ranpickFeatures.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
              <p className="ranpick-note">어떤 번호를 골라도 1등 확률은 8,145,060분의 1로 같아요. 랜픽은 지난 기록을 보여 줄 뿐, 당첨을 예측하지 않아요.</p>
            </div>
          </div>
          <Rail id={ranpick.id} title={ranpick.name} screens={ranpickScreens} />
        </section>

        <section id={community.id} className="chapter community" aria-labelledby="community-title">
          <div className="shell chapter-head">
            <div className="chapter-copy">
              <h2 id="community-title" className="product">
                <AppIcon thing={community} size={72} />
                <span className="product-name">{community.name}</span>
              </h2>
              <p className="product-tag">게시판 모아보기</p>
              <p className="chapter-headline">커뮤니티 여러 곳을<br />앱 하나로 모아 읽기.</p>
              <p className="chapter-lead">
                인기 커뮤니티의 글과 댓글을 읽기 편한 화면으로 보여 줘요. 회원가입 없이 바로 쓰고, 다른 곳도 주소만 넣으면 탭으로 추가돼요.
              </p>
              <div className="actions">
                <a className="button community-primary" href={community.url}>Google Play에서 받기</a>
              </div>
            </div>
            <div className="chapter-side">
              <ul className="boards" aria-label="기본으로 들어 있는 커뮤니티">
                <li aria-current="true">모아보기</li>
                {boards.map((board) => <li key={board}>{board}</li>)}
                <li className="boards-add">주소로 추가</li>
              </ul>
              <ul className="tick-list" aria-label="읽기 편한 점">
                {communityFeatures.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
              <p className="community-legal">
                <a href={legalPath("all-in-one-community", "terms")}>이용약관</a>
                <a href={legalPath("all-in-one-community", "privacy")}>개인정보 처리방침</a>
              </p>
            </div>
          </div>
          <Rail id={community.id} title={community.name} screens={communityScreens} framed />
        </section>

        <section id={meokko.id} className="chapter meokko" aria-labelledby="meokko-title" data-gallery>
          <div className="shell meokko-head">
            <div className="chapter-copy">
              <h2 id="meokko-title" className="meokko-logo">
                머꼬<MeokkoMark className="meokko-logo-mark" />
              </h2>
              {/* meokko.com 첫 화면의 빈칸을 그림으로만: 힌트 "이거" 앞에서 커서가 깜빡임 (누를 수 없음) */}
              <p className="meokko-ask">
                <span className="meokko-blank">이거</span>
                <span>머꼬<MeokkoMark className="meokko-ask-mark" /></span>
              </p>
              <p className="chapter-lead">
                막히면 묻고, 떠나기 전엔 찾아보는 곳이에요. 주제마다 따로 있는 서비스를 계정 하나로 써요.
              </p>
              <div className="actions">
                <a className="button meokko-primary" href={meokko.url}>meokko.com 열기</a>
              </div>
            </div>
            <Browser screen={meokkoScreens.home} host="meokko.com" sizes="(max-width: 900px) calc(100vw - 32px), 640px" />
          </div>

          <div className="shell spaces">
            <article className="space space--dev" aria-labelledby="dev-title">
              <h3 id="dev-title" className="space-name">
                <span className="space-tile"><MeokkoMark /></span>개발 머꼬
              </h3>
              <p className="space-lead">코드가 막히면 묻고, 풀리면 노트로 남겨요.</p>
              <ul className="space-list">
                <li>브라우저에서 바로 실행하는 강좌</li>
                <li>한 문제씩 원인과 해결을 정리한 개발 노트</li>
                <li>묻고 답하는 개발 커뮤니티</li>
              </ul>
              <a className="space-link" href="https://dev.meokko.com">dev.meokko.com 열기</a>
              <Browser screen={meokkoScreens.dev} host="dev.meokko.com" sizes="(max-width: 900px) calc(100vw - 64px), 560px" />
            </article>
            <article className="space space--travel" aria-labelledby="travel-title">
              <Image className="space-duck" src="/images/meokko-duck.webp" alt="여행 머꼬의 꽥꼬" width={120} height={130} unoptimized />
              <h3 id="travel-title" className="space-name">
                <span className="space-tile"><MeokkoMark /></span>여행 머꼬
              </h3>
              <p className="space-lead">갈 곳을 못 정한 날엔 지도에서 고르거나 꽥꼬한테 맡겨요.</p>
              <ul className="space-list">
                <li>국내 여행지를 한 장에 담은 지도</li>
                <li>여행지마다 가볼 만한 곳, 식당, 숙소</li>
                <li>이번 주말 축제와 꽥꼬가 짜 주는 일정</li>
              </ul>
              <a className="space-link" href="https://travel.meokko.com">travel.meokko.com 열기</a>
              <Browser screen={meokkoScreens.travel} host="travel.meokko.com" sizes="(max-width: 900px) calc(100vw - 64px), 560px" />
            </article>
          </div>
        </section>

        <section id="about" className="about" aria-labelledby="about-title">
          <div className="about-copy">
            <h2 id="about-title">만드는 사람, 손호현</h2>
            <p>2015년부터 웹과 앱을 만들고 있어요. 기획부터 개발, 배포와 운영까지 직접 해요.</p>
            <p>웹과 앱 말고도 임베디드, 이모티콘까지. 궁금한 건 직접 만들어 봐요.</p>
            <details className="experience" id="experience">
              <summary>그동안 일한 곳</summary>
              <ol className="experience-list">
                {experience.map((item) => (
                  <li key={item.company}>
                    <p className="experience-period">{item.period}</p>
                    <h3>{item.company}</h3>
                    <p>{item.work}</p>
                  </li>
                ))}
              </ol>
            </details>
          </div>
          <aside className="follow" aria-labelledby="follow-title">
            <h2 id="follow-title">더 많은 이야기는<br />Instagram에서.</h2>
            <a className="button follow-button" href={site.instagram} rel="me">@hohyeon.dev 보러 가기</a>
            <a className="text-link" href={`mailto:${site.email}`}>이메일 보내기</a>
          </aside>
        </section>
      </main>

      <footer className="footer shell">
        <p>© {new Date().getFullYear()} 손호현</p>
        <a className="text-link" href="#top">맨 위로</a>
      </footer>
      <Viewer />
    </>
  );
}
