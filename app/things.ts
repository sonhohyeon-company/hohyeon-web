// 만든 것들. 화면 출처와 캡처 날짜는 public/images/SOURCES.md
export type Screen = {
  /** public/images/<name>-<width>.webp */
  name: string;
  alt: string;
  /** Colour at the top of the capture, so the drawn status bar continues it */
  bar?: string;
  dark?: boolean;
};

/** A screen in a showcase: a short title and one line beside or under it */
export type Shot = Screen & { title: string; text: string };

export type Thing = {
  id: string;
  name: string;
  url: string;
  icon: string;
  playUrl?: string;
};

export const ranpick = {
  id: "ranpick",
  name: "랜픽",
  url: "https://ranpick.com",
  playUrl: "https://play.google.com/store/apps/details?id=com.ranpicklotto&hl=ko",
  icon: "/images/ranpick-icon.svg",
} as const satisfies Thing;

export const community = {
  id: "all-in-one-community",
  name: "올인원 커뮤니티",
  url: "https://play.google.com/store/apps/details?id=com.ic.allinonecommuity&hl=ko",
  icon: "/images/community-icon.webp",
} as const satisfies Thing;

export const meokko = {
  id: "meokko",
  name: "머꼬",
  url: "https://meokko.com",
  icon: "/images/meokko-icon.svg",
} as const satisfies Thing;

export const things: readonly Thing[] = [ranpick, community, meokko];

// Google Play 등록 화면 7장, 2026-11-01 (순서 그대로). 제목과 한 줄은 각 화면의 문구에서
export const ranpickScreens: readonly Shot[] = [
  { name: "ranpick-01", title: "당첨 번호와 당첨금", text: "로또 회차별 당첨 번호와 등수별 당첨금을 한눈에.", alt: "랜픽: 당첨 번호와 당첨금, 한눈에. 로또 회차별 당첨 번호와 등수별 당첨금" },
  { name: "ranpick-02", title: "산 번호는 저장만", text: "QR을 한 번 찍어 두면 추첨 뒤 등수는 자동으로.", alt: "랜픽: 산 번호는 저장만, 등수는 자동으로. 저장한 번호와 맞힌 등수" },
  { name: "ranpick-03", title: "역대 당첨 통계", text: "번호별 출현 횟수와 조합 패턴을 기간별로.", alt: "랜픽: 역대 당첨 통계. 번호별 출현 횟수" },
  { name: "ranpick-04", title: "연금복권 720+", text: "당첨 번호, 등수, 1등 판매점까지 한 앱에서.", alt: "랜픽: 연금복권 720+ 당첨 번호와 등수별 당첨금" },
  { name: "ranpick-05", title: "나만의 번호 만들기", text: "고정수·제외수와 조건을 골라 마음에 드는 게임만.", alt: "랜픽: 조건을 골라 나만의 번호 만들기" },
  { name: "ranpick-06", title: "내 번호 패턴 분석", text: "마킹 위치부터 지난 회차 결과까지.", alt: "랜픽: 내 번호의 패턴 분석. 번호판 위치와 지난 회차 결과" },
  { name: "ranpick-07", title: "1등 판매점", text: "1등이 많이 나온 판매점 순위와 지도.", alt: "랜픽: 1등 판매점 순위와 지도" },
];

// Google Play 등록 화면 중 6장(위쪽 안드로이드 상태 줄은 잘라 냄), 2026-11-01
export const communityScreens: readonly Shot[] = [
  { name: "aioc-02", bar: "#ffffff", title: "게시판 탭과 글 목록", text: "자주 가는 커뮤니티들의 게시판을 탭으로.", alt: "올인원 커뮤니티: 게시판 탭과 글 목록" },
  { name: "aioc-03", bar: "#ffffff", title: "코드 블록은 그대로", text: "색과 줄을 살리고, 복사 버튼까지.", alt: "올인원 커뮤니티: 글 화면, 코드 블록은 색과 줄 그대로" },
  { name: "aioc-04", bar: "#ffffff", title: "원문 열기와 다음 글", text: "글 끝에서 원문으로, 또는 바로 다음 글로.", alt: "올인원 커뮤니티: 글 끝의 원문 열기와 다음 글" },
  { name: "aioc-05", bar: "#17191a", dark: true, title: "다크 모드", text: "밤에도 눈부시지 않은 목록.", alt: "올인원 커뮤니티: 다크 모드 글 목록" },
  { name: "aioc-06", bar: "#17191a", dark: true, title: "읽기에만 집중", text: "글, 사진, 댓글과 답글만 깔끔하게.", alt: "올인원 커뮤니티: 다크 모드 글 화면" },
  { name: "aioc-07", bar: "#17191a", dark: true, title: "화면 모드와 글자 크기", text: "본문 글자 크기 네 단계, 원하는 화면 모드로.", alt: "올인원 커뮤니티: 설정, 화면 모드와 본문 글자 크기" },
];

// 실제 사이트 휴대폰 화면(390×844, 위쪽 790px), 2026-11-04
export const phoneScreens = {
  ranpick: { name: "phone-rp", bar: "#ffffff", alt: "ranpick.com 휴대폰 화면: 이번 회차 로또 당첨 번호와 등수별 당첨자" },
  meokko: { name: "phone-meokko", bar: "#fcfaf8", alt: "meokko.com 휴대폰 화면: 이거 머꼬? 빈칸과 꽥꼬, 머꼬 시리즈" },
  movie: { name: "phone-movie", bar: "#0c0a12", dark: true, alt: "영화 머꼬 휴대폰 화면: 박스오피스 1위 영화와 어제 극장에서 많이 본 영화" },
} as const satisfies Record<string, Screen>;

// 실제 사이트 1440×900 화면, 2026-11-04
export const webScreens = {
  meokko: { name: "web-meokko", alt: "머꼬 홈: 이거 머꼬? 빈칸에 궁금한 걸 적는 첫 화면과 머꼬 시리즈" },
  dev: { name: "web-dev", alt: "개발 머꼬 홈: 코드가 막히면 묻고, 풀리면 노트로 남깁니다. 트랙별 강좌" },
  travel: { name: "web-travel", alt: "여행 머꼬 홈: 어디로 떠날까? 국내 여행지 지도와 꽥꼬" },
  movie: { name: "web-movie", alt: "영화 머꼬 홈: 박스오피스 1위 영화와 어제 극장에서 많이 본 영화" },
} as const satisfies Record<string, Screen>;

// 각 저장소의 실제 구성 (ranpick-web·ranpick-aos·ranpick-ios, aioc-aos·aioc-ios, meokko-web)
export const stacks = {
  ranpick: [
    { platform: "Web", items: ["Next.js 16", "React 19", "MySQL"] },
    { platform: "Android", items: ["Kotlin", "Jetpack Compose", "Hilt", "Room", "Ktor"] },
    { platform: "iOS 준비 중", items: ["Swift 6", "SwiftUI", "Firebase"] },
  ],
  community: [
    { platform: "Android", items: ["Kotlin", "Jetpack Compose", "Jsoup", "Room", "Media3"] },
    { platform: "iOS 준비 중", items: ["Swift 6", "SwiftUI", "SwiftData", "SwiftSoup"] },
  ],
  meokko: ["Next.js App Router", "TypeScript strict", "Tailwind CSS v4", "Turborepo", "MariaDB", "Drizzle ORM"],
} as const;

export const experience = [
  { period: "2025.09 - 현재", company: "클루커스", work: "Microsoft 365 서비스 개발·유지보수와 배치 개발" },
  { period: "2024.11 - 2025.10", company: "스타오토모빌", work: "자동차 금융·렌트·리스 플랫폼과 업무 자동화" },
  { period: "2024.05 - 2024.10", company: "디에스오토네트웍스", work: "금융 비교 서비스와 클라우드 시스템 구축" },
  { period: "2022.08 - 2023.06", company: "HY 한국야쿠르트", work: "모바일·웹 서비스 개발·운영과 테스트 자동화" },
  { period: "2021.07 - 2022.07", company: "BNK시스템", work: "부산은행 태블릿뱅킹·모바일 영업지원·무인 디지털데스크" },
] as const;
