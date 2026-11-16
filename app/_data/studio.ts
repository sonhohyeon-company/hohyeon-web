// The studio log: what went out lately and what was measured. Every version, date and number here
// is written in the product repositories' commits, READMEs and DESIGN notes (ranpick-web, ranpick-aos,
// aioc-aos, aioc-ios, meokko-web), read 2026-11-16; nothing is estimated. Refresh the whole file together, `asOf` included.
// Never name the individual communities that 올인원 커뮤니티 reads.

export const studio = {
  /** The last day in this log (KST) */
  asOf: "2026-11-15",
  period: "11.01 – 11.15",
  /** What went out in the period: a big figure, then what it counts */
  takes: [
    { tone: "ranpick", figure: "27", unit: "개 버전", name: "랜픽 Android", range: "8.0.12 → 8.0.38" },
    { tone: "community", figure: "20", unit: "개 버전", name: "올인원 커뮤니티 Android", range: "3.0.3.0 → 3.0.4.9" },
    { tone: "community", figure: "11.10", unit: "출시", name: "올인원 커뮤니티 iOS", range: "App Store · 1.0.0 → 1.0.2" },
  ],
  /** Measured, not claimed */
  notes: [
    {
      figure: "150 → 22ms", title: "한 프레임 최대 시간", tag: "랜픽 Android · 11.10",
      text: "Galaxy S22 실기기에서 재 보고, 많은 번호 목록은 프레임마다 15줄만 그리도록 했어요.",
    },
    {
      figure: "3,326개", title: "두 앱, 같은 결과", tag: "올인원 커뮤니티 · 11.11",
      text: "저장한 페이지 3,326개를 안드로이드(jsoup)와 iOS(SwiftSoup)가 같게 읽는지 확인해요.",
    },
    {
      figure: "1,853관", title: "실제 좌석 배치", tag: "영화 머꼬 · 11.15",
      text: "CGV 1,151관과 메가박스 702관의 좌석을 자리마다 위치까지 저장해, 열마다 다른 좌석 수와 여러 통로를 그대로 그려요.",
    },
    {
      figure: "6차", title: "원본 사이트와 대조", tag: "올인원 커뮤니티 · 11.14",
      text: "앱이 읽은 목록·글·댓글을 원본 페이지와 대조해요. 3차는 24곳에서 게시판 30개, 게시판마다 글 20개.",
    },
    {
      figure: "32종", title: "통계 지표, 원본은 한 곳", tag: "랜픽 Web · Android · iOS",
      text: "계산은 웹 코드가 원본이고, 두 앱은 같은 테스트 데이터로 결과가 같은지 확인해요.",
    },
    {
      figure: "132 → 91ms", title: "서울 장소 목록 SQL", tag: "여행 머꼬 · 11.05",
      text: "별점·이야기 수를 장소마다 미리 세어 두고, 글 본문까지 GROUP BY 하지 않게 했어요. 63ms까지도 나와요.",
    },
  ],
  /** Newest first */
  changelog: [
    {
      date: "2026-11-15", tone: "ranpick", name: "랜픽", where: "Web · Android 8.0.38",
      text: "번호 만들기를 조건 → 결과 순서로 다시 만들었어요. 웹과 앱이 같은 순서예요.",
    },
    {
      date: "2026-11-15", tone: "meokko", name: "영화 머꼬", where: "movie.meokko.com",
      text: "좌석 시야를 계산하던 화면을 내리고, 자리마다 후기를 남기는 좌석 명당을 열었어요.",
    },
    {
      date: "2026-11-15", tone: "community", name: "올인원 커뮤니티", where: "Android 3.0.4.8 · iOS 1.0.2",
      text: "댓글까지 읽고 다시 올라와도, 글 안의 영상이 처음부터 다시 나오지 않아요.",
    },
    {
      date: "2026-11-14", tone: "community", name: "올인원 커뮤니티", where: "Android 3.0.4.7 · iOS 1.0.1",
      text: "제보로 들어온 미지원 사이트를 지원하고, 원본과 6차 대조에서 찾은 댓글·제목 문제까지 고쳐 올린 버전이에요.",
    },
    {
      date: "2026-11-13", tone: "ranpick", name: "랜픽", where: "Web",
      text: "홈에 로또·연금복권 탭을 두고, 두 복권의 통계를 한 메뉴로 모았어요.",
    },
    {
      date: "2026-11-10", tone: "community", name: "올인원 커뮤니티", where: "iOS 1.0.0",
      text: "iPhone·iPad 앱이 App Store에 나왔어요.",
    },
  ],
} as const;

/** "2026-11-15" → "11.15" */
export const shortDate = (date: string) => date.slice(5).replace("-", ".");
