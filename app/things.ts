// 만든 것들. 화면 출처와 캡처 날짜는 public/images/SOURCES.md
export type Screen = {
  /** public/images/<name>-<width>.webp */
  name: string;
  alt: string;
  caption?: string;
};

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

// Google Play 등록 화면 7장, 2026-11-01 (순서 그대로)
export const ranpickScreens: readonly Screen[] = [
  { name: "ranpick-01", alt: "랜픽: 당첨 번호와 당첨금, 한눈에. 로또 회차별 당첨 번호와 등수별 당첨금" },
  { name: "ranpick-02", alt: "랜픽: 산 번호는 저장만, 등수는 자동으로. 저장한 번호와 맞힌 등수" },
  { name: "ranpick-03", alt: "랜픽: 역대 당첨 통계. 번호별 출현 횟수" },
  { name: "ranpick-04", alt: "랜픽: 연금복권 720+ 당첨 번호와 등수별 당첨금" },
  { name: "ranpick-05", alt: "랜픽: 조건을 골라 나만의 번호 만들기" },
  { name: "ranpick-06", alt: "랜픽: 내 번호의 패턴 분석. 번호판 위치와 지난 회차 결과" },
  { name: "ranpick-07", alt: "랜픽: 1등 판매점 순위와 지도" },
];

export const communityScreens: readonly Screen[] = [
  { name: "community-01", caption: "자주 가는 커뮤니티 고르기", alt: "올인원 커뮤니티: 자주 가는 커뮤니티 고르기" },
  { name: "community-02", caption: "게시판 탭과 글 목록", alt: "올인원 커뮤니티: 게시판 탭과 글 목록" },
  { name: "community-03", caption: "코드 블록은 색과 줄 그대로", alt: "올인원 커뮤니티: 글 화면, 코드 블록은 색과 줄 그대로" },
  { name: "community-04", caption: "원문 열기와 다음 글", alt: "올인원 커뮤니티: 글 끝의 원문 열기와 다음 글" },
  { name: "community-05", caption: "다크 모드 글 목록", alt: "올인원 커뮤니티: 다크 모드 글 목록" },
  { name: "community-06", caption: "다크 모드 글 화면", alt: "올인원 커뮤니티: 다크 모드 글 화면" },
  { name: "community-07", caption: "화면 모드와 글자 크기", alt: "올인원 커뮤니티: 설정, 화면 모드와 본문 글자 크기" },
];

// 실제 사이트 휴대폰 화면(390×844, 위쪽 790px), 2026-11-04
export const phoneScreens = {
  ranpick: { name: "phone-ranpick", alt: "ranpick.com 휴대폰 화면: 이번 회차 로또 당첨 번호와 등수별 당첨자" },
  meokko: { name: "phone-meokko", alt: "meokko.com 휴대폰 화면: 이거 머꼬? 빈칸과 꽥꼬, 머꼬 시리즈" },
  movie: { name: "phone-movie", alt: "영화 머꼬 휴대폰 화면: 박스오피스 1위 영화와 어제 극장에서 많이 본 영화" },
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
