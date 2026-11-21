// What Hohyeon has built and runs. The home page, structured data and /llms.txt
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

/** How it was made: one engineering problem and how it was solved. Only what the product
 *  repositories' commits, READMEs and DESIGN notes state (read 2026-11-16); nothing estimated. */
/** stat: the figure or key word the card leads with, taken from the note itself (never a new number) */
export type Making = { stat: string; title: string; text: string };

/** A screen put on a device in the 3D scene: public/images/<src>-<w>.webp (small for phones, large for desktops) */
export type SceneScreen = { src: string; w: readonly [number, number]; h: number; device: "phone" | "browser" };
/** h: the height of the small capture, so the box is reserved before it loads */
const phone = (name: string, w: readonly [number, number], h: number): SceneScreen => ({ src: `/images/${name}`, w, h, device: "phone" });
const browser = (name: string): SceneScreen => ({ src: `/images/${name}`, w: [800, 1600], h: 500, device: "browser" });

export const ranpick = {
  id: "ranpick",
  /** CSS colour family: [data-tone="<tone>"] (marks, main button, the light behind its devices) */
  tone: "ranpick",
  name: "랜픽",
  nameEn: "ranpick",
  url: "https://ranpick.com",
  playUrl: "https://play.google.com/store/apps/details?id=com.ranpicklotto&hl=ko",
  icon: "/images/ranpick-icon.svg",
  summary: "로또 6/45와 연금복권 720+의 당첨 번호, 역대 통계, 내 번호 당첨 확인, 조건을 골라 만드는 번호, 1등 판매점을 보여 주는 웹과 안드로이드 앱",
  platforms: "Web · Android",
  headline: ["지난 회차는 한눈에,", "내 번호는 저절로."],
  lead: "로또 6/45와 연금복권 720+의 당첨 번호, 역대 통계, 1등 판매점을 웹과 안드로이드에서 봐요. 2016년에 처음 올린 앱을 지금도 고치고 있어요.",
  /** The devices in the 3D scene, front one first */
  scene: [phone("ranpick-home", [300, 600], 615), phone("ranpick-stats", [300, 600], 615), phone("ranpick-stores", [300, 600], 615)],
  making: [
    { stat: "32종", title: "세 플랫폼, 계산은 한 곳에서", text: "통계 지표 32종과 번호 만들기, 세금 계산은 웹 코드가 원본이에요. 안드로이드와 iOS는 같은 테스트 데이터를 돌려 결과가 웹과 같은지 확인해요." },
    { stat: "150→22ms", title: "느리면 재 보고 고쳐요", text: "많은 번호 목록에서 화면이 느렸어요. Galaxy S22 실기기에서 재 보니 한 프레임에 150ms. 프레임마다 15줄만 그리게 고쳐 22ms까지 내렸어요." },
    { stat: "자동", title: "추첨이 끝나면 저절로", text: "서버가 새 회차를 받아 반영하고 앱에 알려요. 코드를 main에 올리면 테스트부터 배포까지 자동이에요." },
  ] satisfies Making[],
  note: "어떤 번호를 골라도 1등 확률은 8,145,060분의 1로 같아요. 랜픽은 지난 기록을 보여 줄 뿐, 당첨을 예측하지 않아요.",
  schema: { type: "SoftwareApplication", category: "UtilitiesApplication", os: "Android, Web" },
  /** Width of the capture used in search results and link previews */
  still: 600,
  // 안드로이드 8.0.38 화면 8장(ranpick-aos docs/screenshots, 2026-11-15). 웹 폰 화면과 같은 구성
  shots: [
    { name: "ranpick-home", title: "로또·연금복권 홈", text: "회차 당첨 번호와 등수별 당첨금, 1등 판매점까지 한 장에.", alt: "랜픽 홈: 로또 6/45 1247회 당첨 번호와 등수별 당첨금" },
    { name: "ranpick-mine", title: "산 번호는 저장만", text: "QR을 한 번 찍어 두면 추첨 뒤 등수는 알아서.", alt: "랜픽 내 번호: 저장한 게임과 맞힌 번호" },
    { name: "ranpick-generate", title: "고정수와 제외수", text: "마킹 용지에서 번호를 고정하거나 제외하고, 조건까지.", alt: "랜픽 번호 만들기: 번호마다 마지막으로 나온 주가 적힌 마킹 용지와 적용한 조건 줄" },
    { name: "ranpick-results", title: "만든 번호 결과", text: "마음에 드는 게임만 남겨 저장하거나 복사해요.", alt: "랜픽 만든 번호 결과: 5게임과 다시 만들기, 내 번호에 저장, 번호 복사" },
    { name: "ranpick-insight", title: "번호 정보", text: "마킹 용지 위 자리부터, 지난 회차마다 몇 번 맞았는지.", alt: "랜픽 번호 정보: 마킹 용지 위 자리와 지난 회차 결과" },
    { name: "ranpick-stats", title: "역대 당첨 통계", text: "번호마다 몇 번 나왔는지, 기간을 골라서.", alt: "랜픽 통계: 번호별 출현 횟수" },
    { name: "ranpick-stores", title: "1등 판매점", text: "1등이 많이 나온 곳의 순위, 가까운 곳까지.", alt: "랜픽 1등 판매점 순위" },
    { name: "ranpick-result", title: "추첨이 끝나면", text: "새 회차가 나오면 내 번호 결과가 바로 와요.", alt: "랜픽 추첨 결과: 1247회 당첨 번호와 내 번호 결과" },
  ] satisfies Shot[],
  specs: [
    ["플랫폼", "웹 ranpick.com · Android · iOS 준비 중"],
    ["웹", "Next.js 16(Cache Components), React 19, MariaDB. 그 밖의 라이브러리는 QR 읽기 하나"],
    ["Android", "Kotlin, Jetpack Compose, Navigation 3, Hilt, Room, Ktor, Baseline Profile"],
    ["iOS", "Swift 6, SwiftUI, Firebase"],
  ] satisfies Spec[],
} as const;

export const community = {
  id: "all-in-one-community",
  tone: "community",
  name: "올인원 커뮤니티",
  nameEn: "All-in-One Community",
  url: "https://play.google.com/store/apps/details?id=com.ic.allinonecommuity&hl=ko",
  // iOS는 2026-11-10 출시. 한국 스토어 주소(앱 이름이 바뀌어도 id만으로 열림)
  appStoreUrl: "https://apps.apple.com/kr/app/id6826845139",
  icon: "/images/community-icon.webp",
  summary: "여러 커뮤니티의 글과 댓글을 한 앱에서 읽는 커뮤니티 뷰어",
  platforms: "Android · iOS",
  headline: ["흩어진 커뮤니티들을", "앱 하나로."],
  scene: [phone("aioc-05", [360, 720], 620), phone("aioc-02", [360, 720], 620), phone("aioc-03", [360, 720], 620)],
  lead: "자주 가는 커뮤니티들의 글과 댓글을 읽기 편한 화면 하나로 모았어요. 가입 없이 바로 쓰고, 다른 곳도 주소만 넣으면 탭으로 붙어요. 앱으로 읽기 어려운 곳은 웹 화면 그대로 열어요.",
  making: [
    { stat: "서버 없이", title: "사이트마다 다른 HTML을 화면 하나로", text: "커뮤니티마다 HTML 구조가 같지 않아요. 서버 없이 기기에서 바로 읽어 같은 화면으로 보여 주고, 주소만 넣은 사이트에서도 게시판을 찾아내요." },
    { stat: "6차", title: "맞게 읽었는지 원본과 대조", text: "앱이 읽은 목록·글·댓글을 원본 페이지와 대조해요. 지금까지 6차, 3차에는 24곳에서 게시판 30개, 게시판마다 글 20개를 대조했어요." },
    { stat: "3,326쪽", title: "안드로이드와 iOS가 같은 결과를", text: "저장한 페이지 3,326개를 두 앱(jsoup, SwiftSoup)이 같게 읽는지 확인하고, 다른 곳을 찾아 고쳐요." },
  ] satisfies Making[],
  still: 720,
  schema: { type: "SoftwareApplication", category: "SocialNetworkingApplication", os: "Android, iOS" },
  // Google Play 등록 화면 중 6장과 저장한 글(aioc-08, aioc-aos store/ko), 위쪽 안드로이드 상태 줄은 잘라 냄
  shots: [
    { name: "aioc-02", bar: "#ffffff", title: "게시판은 탭으로", text: "자주 가는 게시판을 탭으로 나란히.", alt: "올인원 커뮤니티: 게시판 탭과 글 목록" },
    { name: "aioc-03", bar: "#ffffff", title: "코드는 코드답게", text: "색과 줄을 살리고 복사 단추까지.", alt: "올인원 커뮤니티: 글 화면, 코드 블록은 색과 줄 그대로" },
    { name: "aioc-04", bar: "#ffffff", title: "끝까지 읽었다면", text: "원문으로 가거나 바로 다음 글로.", alt: "올인원 커뮤니티: 글 끝의 원문 열기와 다음 글" },
    { name: "aioc-08", bar: "#ffffff", title: "저장한 글", text: "저장한 글은 내 기기에만 남아요.", alt: "올인원 커뮤니티: 저장한 글 목록" },
    { name: "aioc-05", bar: "#17191a", dark: true, title: "다크 모드", text: "밤에도 눈부시지 않게.", alt: "올인원 커뮤니티: 다크 모드 글 목록" },
    { name: "aioc-06", bar: "#17191a", dark: true, title: "읽을 것만 남기고", text: "글, 사진, 댓글과 답글만 깔끔하게.", alt: "올인원 커뮤니티: 다크 모드 글 화면" },
    { name: "aioc-07", bar: "#17191a", dark: true, title: "내 눈에 맞게", text: "본문 글자 크기 네 단계와 화면 모드.", alt: "올인원 커뮤니티: 설정, 화면 모드와 본문 글자 크기" },
  ] satisfies Shot[],
  specs: [
    ["플랫폼", "Android · iOS"],
    ["Android", "Kotlin, Jetpack Compose, Jsoup, Room, Coil, Media3, Hilt"],
    ["iOS", "Swift 6, SwiftUI, SwiftData, SwiftSoup"],
    ["읽는 방식", "서버를 거치지 않고 기기에서 바로 페이지를 읽어요. 기본 목록은 robots.txt가 막지 않는 곳만, 확인 화면은 우회하지 않아요"],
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
  icon: "/images/meokko-home-icon.svg",
  summary: "개발 노트와 브라우저에서 바로 실행하는 강좌(개발 머꼬), 국내 여행지 지도(여행 머꼬), 박스오피스·역대 흥행작과 CGV·메가박스 좌석 명당(영화 머꼬)",
  platforms: "Web",
  /** The first line of the headline; the "이거 머꼬?" blank completes it */
  headline: "궁금하면 일단,",
  scene: [browser("web-meokko"), browser("web-movie"), browser("web-travel"), phone("phone-meokko", [360, 720], 730)],
  lead: "막히면 묻고, 떠나기 전엔 찾아보고, 보고 나선 후기를 남기는 곳이에요. 개발·여행·영화가 서비스마다 따로 있고, 계정 하나로 다 써요.",
  making: [
    { stat: "서버 없이", title: "브라우저 안에서 실행하는 강좌", text: "강좌 예제는 서버 없이 브라우저에서 실행해요. 웹 예제는 격리된 iframe, Python·Java·SQL은 Worker에서 시간과 출력 제한을 두고요." },
    { stat: "1,853관", title: "영화관 1,853관을 실제 좌석 배치로", text: "CGV 1,151관과 메가박스 702관의 좌석을 자리마다 위치까지 저장해서, 관마다 다른 좌석 수와 통로가 그대로 보여요." },
    { stat: "132→91ms", title: "느린 SQL은 재 보고 고쳐요", text: "서울 장소 목록이 132ms 걸렸어요. 별점과 이야기 수를 장소마다 미리 세고 글 본문까지 GROUP BY 하지 않게 고쳐 91ms 이하로 내렸어요." },
  ] satisfies Making[],
  schema: { type: "WebSite" },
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
      lead: "어제 극장에서 많이 본 영화부터 내 자리가 명당인지까지.",
      detail: "박스오피스와 2003년부터의 흥행작, 결말을 가린 후기, CGV·메가박스 상영관의 좌석 명당과 굿즈 교환.",
    },
  ],
  specs: [
    ["구성", "한 저장소(Turborepo)에 서비스마다 앱 하나, 계정은 하나(Google·Kakao·Naver)"],
    ["웹", "Next.js 16 App Router, TypeScript strict, Tailwind CSS v4"],
    ["데이터", "MariaDB, Drizzle ORM. 영화는 KOBIS·KMDb, 여행은 TourAPI 데이터를 매일 받아 반영"],
  ] satisfies Spec[],
} as const;

export const products = [ranpick, community, meokko] as const;
export type Product = (typeof products)[number];

/** The screen that stands for each product in search results and link previews */
export const coverImage = (product: Product) =>
  product.id === "meokko" ? `/images/${product.home.name}-1600.webp` : `/images/${product.shots[0].name}-${product.still}.webp`;
