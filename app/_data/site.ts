// The site and the person behind it. The home page, metadata, structured data and /llms.txt
// all read from here, so a change of wording happens in one place.
export const site = {
  url: "https://hohyeon.dev",
  name: "hohyeon.dev",
  title: "손호현 | Hohyeon Builder · 웹·앱 개발자",
  description:
    "손호현(Hohyeon Son)은 기획부터 디자인, 개발, 배포, 운영까지 직접 하는 웹·앱 개발자예요. 로또 통계 랜픽, 커뮤니티 뷰어 올인원 커뮤니티, 개발·여행·영화 서비스 머꼬를 Next.js, Kotlin, SwiftUI로 만들고 운영해요. 외주·협업 의뢰와 채용 제안을 받아요.",
  keywords: [
    "손호현", "Hohyeon Son", "hohyeon.dev", "웹 개발자", "앱 개발자", "풀스택 개발자", "외주 개발",
    "Next.js", "React", "TypeScript", "Kotlin", "Jetpack Compose", "Swift", "SwiftUI", "랜픽", "올인원 커뮤니티", "머꼬",
  ],
  email: "sonhohyeon.company@gmail.com",
  instagram: "https://www.instagram.com/hohyeon.dev/",
  /** Search engine ownership checks (README "검색 엔진 등록") */
  verification: {
    daum: "c217337b605cebfbf6fff70a28761fe04fdb31c538ed2f828eed68a6b2304cc4:ObU+sFQzTvdXbIlCz16kkg==",
    naver: "067476b904e6bb6f48083cabec9c62505ffb3621",
  },
} as const;

export const person = {
  name: "손호현",
  nameEn: "Hohyeon Son",
  role: "웹·앱 개발자",
  intro: "웹과 앱을 기획부터 디자인, 개발, 배포, 운영까지 직접 해요.",
  since: 2015,
  skills: [
    "TypeScript", "Next.js", "React", "Node.js", "Kotlin", "Jetpack Compose", "Swift", "SwiftUI",
    "MySQL", "MariaDB", "Docker", "nginx", "GitHub Actions",
  ],
} as const;

/** How he works, each with something that can be checked on this page or in the products */
export const principles = [
  { title: "끝까지 직접 만들어요", text: "기획, 디자인, 개발, 배포, 운영을 모두 직접 해요. 그래서 화면만이 아니라 돌아가는 서비스가 나와요." },
  { title: "재 보고 고쳐요", text: "느리면 숫자부터 봐요. 실기기의 프레임 시간, 서버의 SQL 시간을 재고, 고치고 나서 다시 재요." },
  { title: "출시하고 끝내지 않아요", text: "제보가 오면 그 주에 고쳐서 다시 올려요. 2016년에 올린 앱을 지금도 고치고 있어요." },
  { title: "가볍게 만들어요", text: "이 페이지도 React로 만들지만 React는 내보내지 않아요. JavaScript는 8KB 미만, 턴테이블은 CSS로 그렸어요." },
] as const;

/** What he builds with, by where it runs */
export const toolbox = [
  ["Web", "TypeScript, Next.js, React, Tailwind CSS"],
  ["Android", "Kotlin, Jetpack Compose"],
  ["iOS", "Swift, SwiftUI"],
  ["서버·배포", "Node.js, MariaDB, Docker, nginx, GitHub Actions"],
] as const;

export const career = [
  { period: "2025.09 - 현재", company: "클루커스", work: "Microsoft 365 서비스 개발·유지보수와 배치 개발" },
  { period: "2024.11 - 2025.10", company: "스타오토모빌", work: "자동차 금융·렌트·리스 플랫폼과 업무 자동화" },
  { period: "2024.05 - 2024.10", company: "디에스오토네트웍스", work: "금융 비교 서비스와 클라우드 시스템 구축" },
  { period: "2022.08 - 2023.06", company: "HY 한국야쿠르트", work: "모바일·웹 서비스 개발·운영과 테스트 자동화" },
  { period: "2021.07 - 2022.07", company: "BNK시스템", work: "부산은행 태블릿뱅킹·모바일 영업지원·무인 디지털데스크" },
] as const;

/** Prefilled subjects so commissions and offers are easy to tell apart in the inbox */
export const mailto = (subject?: string) => `mailto:${site.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
