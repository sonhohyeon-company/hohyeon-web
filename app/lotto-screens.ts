// Google Play listing screenshots, verified 2026-09-26.
import screen01 from "../public/images/lotto-01-600.webp";
import small01 from "../public/images/lotto-01-320.webp";
import screen02 from "../public/images/lotto-02-600.webp";
import small02 from "../public/images/lotto-02-320.webp";
import screen03 from "../public/images/lotto-03-600.webp";
import small03 from "../public/images/lotto-03-320.webp";
import screen04 from "../public/images/lotto-04-600.webp";
import small04 from "../public/images/lotto-04-320.webp";
import screen05 from "../public/images/lotto-05-600.webp";
import small05 from "../public/images/lotto-05-320.webp";
import screen06 from "../public/images/lotto-06-600.webp";
import small06 from "../public/images/lotto-06-320.webp";
import screen07 from "../public/images/lotto-07-600.webp";
import small07 from "../public/images/lotto-07-320.webp";
import screen08 from "../public/images/lotto-08-600.webp";
import small08 from "../public/images/lotto-08-320.webp";
export const lottoScreens = [
  {
    src: screen01,
    alt: "응답하라 로또 — 회차별 당첨 번호",
    sources: [small01, screen01],
  },
  {
    src: screen02,
    alt: "응답하라 로또 — 저장한 번호 확인",
    sources: [small02, screen02],
  },
  {
    src: screen03,
    alt: "응답하라 로또 — 회차별 통계 그래프",
    sources: [small03, screen03],
  },
  {
    src: screen04,
    alt: "응답하라 로또 — 소수 분포 통계",
    sources: [small04, screen04],
  },
  {
    src: screen05,
    alt: "응답하라 로또 — 회차별 당첨 정보",
    sources: [small05, screen05],
  },
  {
    src: screen06,
    alt: "응답하라 로또 — 번호 조합 분석",
    sources: [small06, screen06],
  },
  {
    src: screen07,
    alt: "응답하라 로또 — 번호 생성 조건 설정",
    sources: [small07, screen07],
  },
  {
    src: screen08,
    alt: "응답하라 로또 — QR 코드 스캔",
    sources: [small08, screen08],
  },
] as const;
