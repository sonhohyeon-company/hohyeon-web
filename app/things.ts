import type { StaticImageData } from "next/image";
import type { ProjectScreen } from "./project-slideshow";
import meokko from "../public/images/meokko.webp";
import meokkoSmall from "../public/images/meokko-400.webp";
import meokkoMedium from "../public/images/meokko-800.webp";
import communityIcon from "../public/images/community-icon-192.webp";
import lottoIcon from "../public/images/lotto-icon-144.webp";
import { lottoScreens } from "./lotto-screens";
import { communityScreens } from "./community-screens";
import learn from "../public/images/meokko-learn-1280.webp";
import learnSmall from "../public/images/meokko-learn-400.webp";
import learnMedium from "../public/images/meokko-learn-800.webp";
import notes from "../public/images/meokko-notes-1280.webp";
import notesSmall from "../public/images/meokko-notes-400.webp";
import notesMedium from "../public/images/meokko-notes-800.webp";

type Thing = {
  id: string;
  title: string;
  description: string;
  type: string;
  url: string;
  linkLabel: string;
  presentation: "feature" | "screens" | "compact";
  icon?: StaticImageData;
  features?: readonly string[];
  images?: readonly ProjectScreen[];
};

// One entry per thing. Keep order editorial; add only verified work and assets.
// Sources and capture dates are documented in public/images/SOURCES.md.
export const things: readonly Thing[] = [
  {
    id: "meokko",
    title: "머꼬",
    type: "Web · 개발 노트 & 코딩 강좌",
    description: "문제를 풀며 남긴 개발 노트와, 코드를 바로 실행해 보는 강좌를 모았습니다.",
    url: "https://meokko.com",
    linkLabel: "머꼬 둘러보기",
    presentation: "feature",
    images: [
      {
        label: "개발 배우기",
        alt: "개발 머꼬: 개발 배우기: 코드와 실행 결과를 함께 보는 강좌",
        url: "https://dev.meokko.com/learn",
        src: learn,
        sources: [learnSmall, learnMedium, learn],
      },
      {
        label: "개발 노트",
        alt: "개발 머꼬: 개발 노트: 문제와 해결 방법을 기록한 글 목록",
        url: "https://dev.meokko.com/notes",
        src: notes,
        sources: [notesSmall, notesMedium, notes],
      },
      {
        src: meokko,
        alt: "머꼬 홈페이지: 궁금한 것을 묻는 검색창과 개발 노트 목록",
        label: "머꼬 홈",
        url: "https://meokko.com",
        sources: [meokkoSmall, meokkoMedium, meokko],
      },
    ],
  },
  {
    id: "all-in-one-community",
    title: "올인원 커뮤니티",
    type: "Android",
    description:
      "더쿠·뽐뿌·개드립 같은 커뮤니티의 글을 한 앱에서 읽습니다. 게시판은 탭으로, 글과 댓글은 앱 화면으로. 주소만 넣으면 다른 커뮤니티도 추가됩니다.",
    url: "https://play.google.com/store/apps/details?id=com.ic.allinonecommuity&hl=ko",
    linkLabel: "Google Play에서 보기",
    presentation: "screens",
    icon: communityIcon,
    features: ["모아보기", "게시판 탭", "저장·숨기기", "폴드 두 칸"],
    images: communityScreens,
  },
  {
    id: "reply-lotto",
    title: "응답하라 로또",
    type: "Android",
    description: "만든 번호를 저장하고, 당첨 결과와 회차별 통계를 확인하세요.",
    url: "https://play.google.com/store/apps/details?id=com.ranpicklotto&hl=ko",
    linkLabel: "Google Play에서 보기",
    presentation: "screens",
    icon: lottoIcon,
    images: lottoScreens,
  },
];
