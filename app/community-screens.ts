// 올인원 커뮤니티 3.0 화면. 2026-10-05 에뮬레이터(1080×1920)에서 직접 찍은 스토어용 스크린샷 (public/images/SOURCES.md)
import screen01 from "../public/images/community-01-600.webp";
import small01 from "../public/images/community-01-320.webp";
import screen02 from "../public/images/community-02-600.webp";
import small02 from "../public/images/community-02-320.webp";
import screen03 from "../public/images/community-03-600.webp";
import small03 from "../public/images/community-03-320.webp";
import screen04 from "../public/images/community-04-600.webp";
import small04 from "../public/images/community-04-320.webp";
import screen05 from "../public/images/community-05-600.webp";
import small05 from "../public/images/community-05-320.webp";
import screen06 from "../public/images/community-06-600.webp";
import small06 from "../public/images/community-06-320.webp";
import screen07 from "../public/images/community-07-600.webp";
import small07 from "../public/images/community-07-320.webp";
import screen08 from "../public/images/community-08-600.webp";
import small08 from "../public/images/community-08-320.webp";
export const communityScreens = [
  {
    src: screen01,
    alt: "올인원 커뮤니티: 게시판 탭과 글 목록",
    sources: [small01, screen01],
  },
  {
    src: screen02,
    alt: "올인원 커뮤니티: 글 화면, 코드 블록은 색과 줄 그대로",
    sources: [small02, screen02],
  },
  {
    src: screen03,
    alt: "올인원 커뮤니티: 본문 링크, 원문 열기, 다음 글",
    sources: [small03, screen03],
  },
  {
    src: screen04,
    alt: "올인원 커뮤니티: 다크 모드 글 목록",
    sources: [small04, screen04],
  },
  {
    src: screen05,
    alt: "올인원 커뮤니티: 다크 모드 글 화면",
    sources: [small05, screen05],
  },
  {
    src: screen06,
    alt: "올인원 커뮤니티: 저장한 글",
    sources: [small06, screen06],
  },
  {
    src: screen07,
    alt: "올인원 커뮤니티: 설정, 화면 모드와 글자 크기",
    sources: [small07, screen07],
  },
  {
    src: screen08,
    alt: "올인원 커뮤니티: 자주 가는 커뮤니티 고르기",
    sources: [small08, screen08],
  },
] as const;
