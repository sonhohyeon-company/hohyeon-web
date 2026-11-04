// What Hohyeon has built and runs. The home page panels, the shelf, structured data and /llms.txt
// all read from here. Where each image comes from, and when it was captured: public/images/SOURCES.md
// Never name the individual communities that 올인원 커뮤니티 reads; say "커뮤니티들".

export type Screen = {
  /** public/images/<name>-<width>.webp */
  name: string;
  alt: string;
  /** Colour at the top of the capture, so the drawn status bar continues it */
  bar?: string;
  dark?: boolean;
};

/** A highlight card: a short title and one line above the screen */
export type Shot = Screen & { title: string; text: string };

export type Spec = readonly [label: string, value: string];

export const ranpick = {
  id: "ranpick",
  /** CSS colour family: .shelf-card--<tone>, .chapter--<tone> */
  tone: "ranpick",
  name: "랜픽",
  nameEn: "ranpick",
  url: "https://ranpick.com",
  playUrl: "https://play.google.com/store/apps/details?id=com.ranpicklotto&hl=ko",
  icon: "/images/ranpick-icon.svg",
  summary: "로또 6/45와 연금복권 720+의 당첨 번호, 역대 통계, 내 번호 당첨 확인, 1등 판매점을 보여 주는 웹과 안드로이드 앱",
  line: "로또·연금복권 당첨 번호와 통계",
  platforms: "Web · Android",
  headline: ["산 번호는 저장만,", "등수는 자동으로."],
  lead: "로또 6/45와 연금복권 720+의 당첨 번호, 역대 통계, 1등 판매점을 웹과 안드로이드 앱에서 봐요. 새 회차는 매주 자동으로 들어와요.",
  note: "어떤 번호를 골라도 1등 확률은 8,145,060분의 1로 같아요. 랜픽은 지난 기록을 보여 줄 뿐, 당첨을 예측하지 않아요.",
  schema: { type: "SoftwareApplication", category: "UtilitiesApplication", os: "Android, Web" },
  // 실제 사이트 휴대폰 화면(390×844, 위쪽 790px), 2026-11-04
  shelf: { name: "phone-rp", bar: "#ffffff", alt: "ranpick.com 휴대폰 화면: 이번 회차 로또 당첨 번호와 등수별 당첨자" },
  // Google Play 등록 화면 7장, 2026-11-01 (순서 그대로). 제목과 한 줄은 각 화면의 문구에서
  shots: [
    { name: "ranpick-01", title: "당첨 번호와 당첨금", text: "로또 회차별 당첨 번호와 등수별 당첨금을 한눈에.", alt: "랜픽: 당첨 번호와 당첨금, 한눈에. 로또 회차별 당첨 번호와 등수별 당첨금" },
    { name: "ranpick-02", title: "산 번호는 저장만", text: "QR을 한 번 찍어 두면 추첨 뒤 등수는 자동으로.", alt: "랜픽: 산 번호는 저장만, 등수는 자동으로. 저장한 번호와 맞힌 등수" },
    { name: "ranpick-03", title: "역대 당첨 통계", text: "번호별 출현 횟수와 조합 패턴을 기간별로.", alt: "랜픽: 역대 당첨 통계. 번호별 출현 횟수" },
    { name: "ranpick-04", title: "연금복권 720+", text: "당첨 번호, 등수, 1등 판매점까지 한 앱에서.", alt: "랜픽: 연금복권 720+ 당첨 번호와 등수별 당첨금" },
    { name: "ranpick-05", title: "나만의 번호 만들기", text: "고정수·제외수와 조건을 골라 마음에 드는 게임만.", alt: "랜픽: 조건을 골라 나만의 번호 만들기" },
    { name: "ranpick-06", title: "내 번호 패턴 분석", text: "마킹 위치부터 지난 회차 결과까지.", alt: "랜픽: 내 번호의 패턴 분석. 번호판 위치와 지난 회차 결과" },
    { name: "ranpick-07", title: "1등 판매점", text: "1등이 많이 나온 판매점 순위와 지도.", alt: "랜픽: 1등 판매점 순위와 지도" },
  ] satisfies Shot[],
  specs: [
    ["플랫폼", "웹 ranpick.com · Android · iOS 준비 중"],
    ["웹", "Next.js 16, React 19, MySQL"],
    ["Android", "Kotlin, Jetpack Compose, Hilt, Room, Ktor. core와 feature 모듈로 나눔"],
    ["iOS", "Swift 6, SwiftUI, Firebase"],
  ] satisfies Spec[],
} as const;

export const community = {
  id: "all-in-one-community",
  tone: "community",
  name: "올인원 커뮤니티",
  nameEn: "All-in-One Community",
  url: "https://play.google.com/store/apps/details?id=com.ic.allinonecommuity&hl=ko",
  icon: "/images/community-icon.webp",
  summary: "여러 커뮤니티의 글과 댓글을 한 앱에서 읽는 커뮤니티 뷰어",
  line: "커뮤니티들을 앱 하나로 모아 읽기",
  platforms: "Android",
  headline: ["커뮤니티 여러 곳을", "앱 하나로 모아 읽기."],
  lead: "인기 커뮤니티의 글과 댓글을 읽기 편한 화면으로 보여 줘요. 회원가입 없이 바로 쓰고, 다른 곳도 주소만 넣으면 탭으로 추가돼요.",
  schema: { type: "SoftwareApplication", category: "SocialNetworkingApplication", os: "Android" },
  // Google Play 등록 화면 중 6장(위쪽 안드로이드 상태 줄은 잘라 냄), 2026-11-01
  shots: [
    { name: "aioc-02", bar: "#ffffff", title: "게시판 탭과 글 목록", text: "자주 가는 커뮤니티들의 게시판을 탭으로.", alt: "올인원 커뮤니티: 게시판 탭과 글 목록" },
    { name: "aioc-03", bar: "#ffffff", title: "코드 블록은 그대로", text: "색과 줄을 살리고, 복사 버튼까지.", alt: "올인원 커뮤니티: 글 화면, 코드 블록은 색과 줄 그대로" },
    { name: "aioc-04", bar: "#ffffff", title: "원문 열기와 다음 글", text: "글 끝에서 원문으로, 또는 바로 다음 글로.", alt: "올인원 커뮤니티: 글 끝의 원문 열기와 다음 글" },
    { name: "aioc-05", bar: "#17191a", dark: true, title: "다크 모드", text: "밤에도 눈부시지 않은 목록.", alt: "올인원 커뮤니티: 다크 모드 글 목록" },
    { name: "aioc-06", bar: "#17191a", dark: true, title: "읽기에만 집중", text: "글, 사진, 댓글과 답글만 깔끔하게.", alt: "올인원 커뮤니티: 다크 모드 글 화면" },
    { name: "aioc-07", bar: "#17191a", dark: true, title: "화면 모드와 글자 크기", text: "본문 글자 크기 네 단계, 원하는 화면 모드로.", alt: "올인원 커뮤니티: 설정, 화면 모드와 본문 글자 크기" },
  ] satisfies Shot[],
  specs: [
    ["플랫폼", "Android · iOS 준비 중"],
    ["Android", "Kotlin, Jetpack Compose, Jsoup, Room, Media3, Hilt"],
    ["iOS", "Swift 6, SwiftUI, SwiftData, SwiftSoup"],
    ["화면", "폴드·태블릿 두 칸, 다크 모드, 본문 글자 크기 네 단계, 한국어·영어"],
  ] satisfies Spec[],
} as const;

// 실제 사이트 1440×900 화면, 2026-11-04
const web = {
  meokko: { name: "web-meokko", alt: "머꼬 홈: 이거 머꼬? 빈칸에 궁금한 걸 적는 첫 화면과 머꼬 시리즈" },
  dev: { name: "web-dev", alt: "개발 머꼬 홈: 코드가 막히면 묻고, 풀리면 노트로 남깁니다. 트랙별 강좌" },
  travel: { name: "web-travel", alt: "여행 머꼬 홈: 어디로 떠날까? 국내 여행지 지도와 꽥꼬" },
  movie: { name: "web-movie", alt: "영화 머꼬 홈: 박스오피스 1위 영화와 어제 극장에서 많이 본 영화" },
} as const satisfies Record<string, Screen>;

export const meokko = {
  id: "meokko",
  tone: "meokko",
  name: "머꼬",
  nameEn: "MEOKKO",
  url: "https://meokko.com",
  icon: "/images/meokko-icon.svg",
  summary: "개발 노트와 브라우저에서 바로 실행하는 강좌(개발 머꼬), 국내 여행지 지도(여행 머꼬), 박스오피스와 영화관 후기(영화 머꼬)",
  line: "개발·여행·영화, 이거 머꼬?",
  platforms: "Web",
  lead: "막히면 묻고, 떠나기 전엔 찾아보고, 보고 나선 후기를 남기는 곳. 주제마다 따로 있는 서비스를 계정 하나로 써요.",
  schema: { type: "WebSite" },
  shelf: { name: "phone-meokko", bar: "#fcfaf8", alt: "meokko.com 휴대폰 화면: 이거 머꼬? 빈칸과 꽥꼬, 머꼬 시리즈" },
  home: web.meokko,
  series: [
    {
      id: "dev", name: "개발 머꼬", host: "dev.meokko.com", screen: web.dev,
      lead: "코드가 막히면 묻고, 풀리면 노트로 남겨요.",
      detail: "브라우저에서 바로 실행하는 강좌, 원인과 해결을 정리한 개발 노트, 묻고 답하는 커뮤니티.",
    },
    {
      id: "travel", name: "여행 머꼬", host: "travel.meokko.com", screen: web.travel,
      lead: "갈 곳을 못 정한 날엔 지도에서 고르거나 꽥꼬한테 맡겨요.",
      detail: "국내 여행지 지도, 가볼 만한 곳과 식당·숙소, 이번 주말 축제와 꽥꼬가 짜 주는 일정.",
    },
    {
      id: "movie", name: "영화 머꼬", host: "movie.meokko.com", screen: web.movie,
      lead: "어제 극장에서 많이 본 영화부터 내 자리 시야까지.",
      detail: "박스오피스와 지난 흥행작, 결말을 가린 후기, 영화관 좌석 시야와 굿즈 교환.",
    },
  ],
  specs: [
    ["구성", "한 저장소(Turborepo)에 서비스마다 앱 하나, 계정은 하나"],
    ["웹", "Next.js App Router, TypeScript strict, Tailwind CSS v4"],
    ["데이터", "MariaDB, Drizzle ORM 마이그레이션"],
    ["강좌 실행", "브라우저 안에서. 웹 예제는 격리된 iframe, Python·Java·SQL은 Worker에서 시간과 출력 제한을 두고"],
  ] satisfies Spec[],
} as const;

export const products = [ranpick, community, meokko] as const;
export type Product = (typeof products)[number];

/** The screen that stands for each product in search results and link previews */
export const coverImage = (product: Product) =>
  product.id === "meokko" ? `/images/${product.home.name}-1600.webp` : `/images/${product.shots[0].name}-720.webp`;
