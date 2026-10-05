# Hohyeon | Builder

**I build things.** Instagram [@hohyeon.dev](https://www.instagram.com/hohyeon.dev/)에서 이어지는 손호현의 작은 작업실, [hohyeon.dev](https://hohyeon.dev).

## 구성

계정과 같은 정체성 → 실제 프로젝트 3개 → 짧은 제작자 소개 → Instagram 연결. 채용·외주 영업보다 만든 서비스를 구경하고 여는 행동이 우선입니다. 경력은 접힌 보조 정보이며, 이메일은 하단에 둡니다. 개발 노트는 머꼬 슬라이드에서 바로 열 수 있습니다.

- 머꼬: 개발 배우기·개발 노트·홈의 실제 화면 3장.
- 올인원 커뮤니티: 앱 아이콘(Σ)과 3.0 실제 화면 8장(에뮬레이터 캡처, public/images/SOURCES.md).
- 응답하라 로또: 실제 모바일 화면 8장. 중복 태블릿 화면 제외.

스크린샷은 한 자리에서 5초마다 자동 전환합니다. 이전·다음·일시정지, 터치 스와이프, 이미지 크게 열기를 지원합니다. 화면 밖이나 백그라운드 탭에서는 타이머를 멈춥니다. 키보드 포커스가 들어오면 정지하며, 사용자가 재생을 누르면 다시 진행합니다. 동작 줄이기 설정에서는 자동 재생을 시작하지 않고, 설정이 실행 중 바뀌어도 반영합니다. JavaScript가 꺼져도 모든 내용과 수동 가로 스크롤, 경력 펼치기를 사용할 수 있습니다.

## 정적 배포

Next.js App Router / React / TypeScript는 빌드에만 사용합니다. `npm run build`는 `out/`에 HTML, CSS, WebP, WOFF2 및 작은 네이티브 슬라이드 스크립트를 만듭니다. 프로덕션에서는 React hydration, Next.js 서버, API 호출, 이미지 실시간 변환이 없습니다.

- 빌드 후 처리: framework scripts / RSC payload 제거, CSS 인라인, 텍스트 파일 gzip 사전 압축.
- 글꼴: 로컬 Pretendard 가변 폰트. 실제 콘텐츠 글자만 빌드마다 추출. 외부 폰트 요청 없음.
- 이미지: 미리 변환한 WebP와 `picture` / `srcset`, 첫 화면 외 지연 로딩.
- Docker: 빌드 단계만 Node.js, 실행 단계는 비루트 Nginx. 포트 8080.
- 정적 자산은 해시 URL에 1년 캐시, HTML과 슬라이드 파일은 재검증.

정적 파일 전송에 필요한 서버 작업은 남지만, 요청마다 페이지를 렌더링하거나 이미지를 변환하는 작업은 없습니다. `out/`을 정적 호스팅/CDN에도 올릴 수 있습니다.

## 실행과 확인

Node.js 22.13 이상을 권장합니다.

```bash
npm ci
npm run dev
```

개발 화면과 정적 미리보기 모두 데스크톱·모바일에서 5초마다 자동 전환합니다. 개발 모드에서는 화면 초기화가 끝난 뒤 `afterInteractive`로 네이티브 슬라이드를 불러오고, 정적 내보내기에서는 같은 스크립트만 한 번 삽입합니다. JavaScript가 꺼져 있을 때만 수동 가로 스크롤로 대체됩니다. 프로덕션 결과 확인:

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

`npm start`는 로컬/CI용 Node 정적 파일 미리보기입니다. 실제 배포는 Nginx입니다. 다른 터미널에서 `npm test`를 실행합니다. 다른 포트는 `PORT`, 테스트 주소는 `TEST_BASE_URL`로 지정합니다. CI에서는 정적 파일 미리보기와 실제 Nginx 컨테이너를 모두 검사합니다.

```bash
docker build -t hohyeon-static .
docker run --rm -p 8080:8080 hohyeon-static
```

기존 배포 스크립트의 환경 파일 요구는 롤백 호환성을 위해 유지했습니다. 정적 사이트 자체는 런타임 환경변수를 읽지 않습니다. [검증 기록](docs/verification.md)을 참고하세요.

## 콘텐츠 변경

- `app/things.ts`: 프로젝트 순서, 설명, 링크, 화면 구성.
- `app/lotto-screens.ts`: 실제 모바일 캡처 8장.
- `app/project-slideshow.tsx`: 정적 슬라이드 마크업.
- `public/slideshow.js`: 프레임워크 없는 슬라이드 동작.
- `app/site.ts`: 공통 브랜드·URL·연락처.

정적 import한 이미지는 `public/images/`에 보관합니다. 출처는 [이미지 기록](public/images/SOURCES.md), 폰트 라이선스는 [폰트 기록](assets/fonts/README.md)에 있습니다. 확인되지 않은 프로젝트·성과·상태를 만들어 넣지 않습니다.

`finalize-static.mjs`는 현재 정적 페이지용 후처리입니다. `use client`가 추가되면 빌드를 실패시켜 hydration 제거로 기능이 조용히 깨지는 일을 막습니다. React 클라이언트 기능이 필요해지면 후처리 정책부터 변경해야 합니다.

## 검색과 공유

canonical, robots, sitemap, Person / WebSite / WebPage JSON-LD, Instagram 연결, 빌드 시 생성한 OG/X 이미지를 제공합니다. 실제 Instagram 인앱 브라우저와 공유 캐시는 배포 후 기기에서 별도 확인해야 합니다.
