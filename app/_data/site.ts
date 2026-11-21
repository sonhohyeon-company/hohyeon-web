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

/** The first screen: who he is, what he makes, and both mails (the h1 "I build things." is fixed) */
export const hero = {
  /** Under the letter blocks once the toys script runs */
  hint: "블록을 눌러 보세요",
  title: `${person.name}, 웹과 앱을 끝까지 만드는 개발자`,
  lead: "웹, 안드로이드, iOS 서비스를 기획부터 운영까지 혼자 만들어요. 아래 세 서비스 모두 제가 만들어서 지금도 직접 돌리고 있어요.",
  facts: [
    ["처음 만든 해", `${person.since}년`],
    ["운영 중인 서비스", "3개"],
    ["기획부터 운영까지", "1인"],
  ],
} as const;

export const projects = {
  title: "블록 셋이 앱이 됐어요.",
  lead: "세 서비스 모두 기획부터 운영까지 혼자 맡고 있어요. 누르면 그 앱으로, 내려가면 하나씩 열려요.",
} as const;

/** How he works, each with something that can be checked on this page or in the products */
export const principles = [
  { title: "끝까지 혼자 만들어요", text: "기획, 디자인, 개발, 배포, 운영을 한 사람이 해요. 그래서 시안이 아니라 실제로 돌아가는 서비스가 나와요." },
  { title: "느리면 재고 나서 고쳐요", text: "감으로 고치지 않아요. 실기기의 프레임 시간과 서버의 SQL 시간을 재고, 고친 뒤에 다시 재요." },
  { title: "올리고 나서가 시작이에요", text: "제보가 오면 그 주에 고쳐서 다시 올려요. 2016년에 처음 올린 앱을 지금도 고치고 있어요." },
  { title: "가볍게 만들어요", text: "이 페이지도 React로 만들지만 React는 보내지 않아요. 위의 장난감들도 프레임워크 없이 작은 스크립트 하나로 움직여요." },
] as const;

/** What he builds with, by where it runs */
export const toolbox = [
  ["웹", "TypeScript, Next.js, React, Tailwind CSS"],
  ["안드로이드", "Kotlin, Jetpack Compose"],
  ["iOS", "Swift, SwiftUI"],
  ["서버와 배포", "Node.js, MariaDB, Docker, nginx, GitHub Actions"],
] as const;

/** What a client can hand over. Each points at the part of this page that proves it. */
export const services = {
  title: "이런 일을 맡길 수 있어요.",
  lead: "외주도 협업도 받아요. 위에서 본 서비스들이 각각의 증거예요.",
  items: [
    { glyph: "웹", title: "웹 서비스", text: "기획부터 화면, 서버, 배포까지 한 번에. Next.js와 TypeScript로 만들고, 직접 운영해 본 방식 그대로 넘겨요.", proof: { href: "#meokko", label: "머꼬 보기" } },
    { glyph: "앱", title: "안드로이드와 iOS 앱", text: "Kotlin과 Swift로 만드는 네이티브 앱이에요. 스토어 등록과 출시 뒤 업데이트까지 해요.", proof: { href: "#all-in-one-community", label: "올인원 커뮤니티 보기" } },
    { glyph: "ms", title: "느린 화면과 쿼리 개선", text: "어디가 느린지 재고 나서 고쳐요. 한 프레임에 150ms 걸리던 화면을 22ms로 줄인 적이 있어요.", proof: { href: "#ranpick", label: "랜픽 보기" } },
    { glyph: "CI", title: "배포와 운영 자동화", text: "Docker, nginx, GitHub Actions로 main에 올리면 테스트부터 배포까지 저절로 되게 만들어요.", proof: { href: "#how", label: "이 페이지도 그렇게 올라가요" } },
  ],
} as const;

export const about = {
  title: `${person.since}년부터 만들어 왔어요.`,
  paragraphs: [
    "회사에서는 은행 태블릿 뱅킹, 자동차 금융 플랫폼, Microsoft 365 서비스를 만들었어요. 회사 밖에서는 위의 세 서비스를 직접 만들고 운영해요.",
    "웹과 앱 말고도 임베디드와 이모티콘까지 손대요. 궁금한 게 생기면 일단 만들어 보는 편이에요.",
  ],
} as const;

export const contact = {
  title: ["만들고 싶은 게 있다면,", "메일 주세요."],
  lead: "외주나 협업 의뢰도, 채용 제안도 반가워요. 메일은 제가 직접 읽고 답해요.",
  /** The commission mail starts with these three questions; the page lists them too */
  questions: ["만들고 싶은 것", "원하는 일정", "참고할 서비스나 자료"],
} as const;

export const footer = {
  colophon: "이 페이지는 정적 HTML이에요. 장난감은 작은 스크립트 하나로 움직이고, 화면은 모두 실제 캡처예요.",
} as const;

export const career = [
  { period: "2025.09 - 현재", company: "클루커스", work: "Microsoft 365 서비스 개발·유지보수와 배치 개발" },
  { period: "2024.11 - 2025.10", company: "스타오토모빌", work: "자동차 금융·렌트·리스 플랫폼과 업무 자동화" },
  { period: "2024.05 - 2024.10", company: "디에스오토네트웍스", work: "금융 비교 서비스와 클라우드 시스템 구축" },
  { period: "2022.08 - 2023.06", company: "HY 한국야쿠르트", work: "모바일·웹 서비스 개발·운영과 테스트 자동화" },
  { period: "2021.07 - 2022.07", company: "BNK시스템", work: "부산은행 태블릿뱅킹·모바일 영업지원·무인 디지털데스크" },
] as const;

/** Prefilled subjects so commissions and offers are easy to tell apart in the inbox */
export const mailto = (subject?: string, body?: string) => {
  const query = [subject && `subject=${encodeURIComponent(subject)}`, body && `body=${encodeURIComponent(body)}`].filter(Boolean).join("&");
  return `mailto:${site.email}${query ? `?${query}` : ""}`;
};

export const commissionMail = mailto("[의뢰] ", contact.questions.map((question) => `${question}:\n`).join("\n"));
export const hiringMail = mailto("[채용 제안] ");
