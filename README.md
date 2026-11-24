# Hohyeon | Builder

**I build things.** Instagram [@hohyeon.dev](https://www.instagram.com/hohyeon.dev/)에서 이어지는 손호현의 작은 작업실, [hohyeon.dev](https://hohyeon.dev).

## 구성

같은 블록으로 뭐든 짓는 페이지: 페이지 뒤의 한 세상(three.js)에서 "I build things." 글자 담이 스크롤을 따라 날아가 제품마다 다른 것으로 다시 지어지고, 자세한 내용은 그 위로 올라오는 종이에 있습니다. 디자인은 [DESIGN.md](DESIGN.md).

첫 장면(I build things. 글자 담, 이름과 하는 일, 의뢰·채용 메일 단추) → 제품마다 장면(같은 블록이 랜픽의 번호 공, 올인원 커뮤니티의 실제 화면이 뜬 휴대폰, 머꼬의 꽥꼬로 다시 지어짐)과 종이(장난감, 넘겨 보는 실제 화면 줄, 만든 기술) → 일하는 방식(가로지르는 색 테이프) → 맡길 수 있는 일 → 경력(연도 축의 벽돌 막대) → 마지막 장면(I build yours.: 적는 말로 담이 바뀌고 그 말이 의뢰 메일 제목으로). 장난감: 랜픽은 같은 블록으로 번호 뽑기, 올인원 커뮤니티는 흩어진 글 제목이 한 앱으로 모이기, 머꼬는 "이거 머꼬?" 빈칸에 적으면 꽥꼬가 갈 곳을 골라 줌.

- 랜픽: ranpick.com과 안드로이드·iOS 앱(iOS는 2026-11-21 출시, 옛 응답하라 로또, 홈에는 옛 이름을 쓰지 않음). 네이비·골드, 안드로이드 8.0.38 앱 화면 8장.
- 올인원 커뮤니티: 안드로이드·iOS(2026-11-10 출시). 차콜·빨강, 스토어 화면 6장과 저장한 글 1장.
- 머꼬: meokko.com, 개발·여행·영화 머꼬. 종이색·해(sun) 노랑, 실제 사이트 화면 4장.

화면은 넘길 필요 없이 제품마다 한 줄로 한꺼번에 보입니다. 옆으로 천천히 흐르고(CSS만, 마우스로 가리키면 멈춤). 누르면 전체 화면 뷰어(방향키·스와이프·Esc)가 열립니다. JavaScript가 꺼져 있으면 원본 이미지를 새 탭에서 엽니다.

## 정적 배포

Next.js App Router / React / TypeScript는 빌드에만 사용합니다. `npm run build`는 `out/`에 HTML, CSS, WebP, WOFF2 및 작은 네이티브 갤러리 스크립트를 만듭니다. 프로덕션에서는 React hydration, Next.js 서버, API 호출, 이미지 실시간 변환이 없습니다.

- 빌드 후 처리: framework scripts / RSC payload 제거, CSS 인라인, 텍스트 파일 gzip 사전 압축.
- 글꼴: 로컬 Pretendard 가변 폰트. 실제 콘텐츠 글자만 빌드마다 추출. 외부 폰트 요청 없음.
- 이미지: 미리 변환한 WebP와 `picture` / `srcset`, 첫 화면 외 지연 로딩.
- Docker: 빌드 단계만 Node.js, 실행 단계는 비루트 Nginx. 포트 8080.
- 정적 자산은 해시 URL에 1년 캐시, `/images/`도 1년(바꿀 땐 파일 이름을 바꿈), HTML과 갤러리 스크립트는 재검증(Cloudflare는 1시간, 배포 때 비움).

정적 파일 전송에 필요한 서버 작업은 남지만, 요청마다 페이지를 렌더링하거나 이미지를 변환하는 작업은 없습니다. `out/`을 정적 호스팅/CDN에도 올릴 수 있습니다.

### 앱 신고 받기 (올인원 커뮤니티)

앱의 글·댓글 신고, 작성자 차단 알림, 지원 요청·제보를 받습니다(예전 `lotto.ranpick.com/allinonereport.jsp`를 대신함). 서버 프로그램이나 DB 없이 nginx가 받은 것을 파일에 한 줄씩 남깁니다(`deploy/nginx.conf`의 `/api/allinone/report`).

- 요청: `GET https://hohyeon.dev/api/allinone/report?url=<글 주소>&msg=<내용>` → `200 ok`. `msg`가 없으면 `400`, 같은 손님 IP(`CF-Connecting-IP`)가 분당 20건·순간 10건을 넘으면 `429`
- 저장: 컨테이너의 `/var/log/reports/allinone.log`(JSON 한 줄씩, `url`·`msg`는 받은 그대로 URL 인코딩). 이름 있는 볼륨 `hohyeon-dev_reports`라 새 이미지로 배포해도 남음
- 보기: 서버의 배포 폴더(`/home/hohyeon/hohyeon-dev`)에서 `./reports.sh`(최근 50건), `./reports.sh 200`(최근 200건), `./reports.sh 2026-11-03`(그날 하루치), `./reports.sh today`·`yesterday`, `./reports.sh all`(전부). 한 줄에 시각(한국 시간) | 손님 IP | 내용 | 글 주소, 끝에 건수
- 검사: 운영 컨테이너를 띄운 CI 단계(`TEST_NGINX=1`)에서 200·400 확인. `npm start`(로컬 미리 보기 서버)에는 없음

### 올인원 커뮤니티 리포트 페이지

`https://hohyeon.dev/reports/allinone`: 미지원 사이트와 사이트 문제 제보(`제보`, `화면 깨짐`, `웹 화면 깨짐`, `지원 요청`)만 날짜별로 봅니다. 사용자가 직접 쓴 글이 있어 운영자만 들어갑니다.

- 비밀번호: 저장소 비밀값 `REPORTS_PASSWORD`. 배포 때 CI가 해시만 서버의 `reports.htpasswd`로 올리고(아이디 `hohyeon`), 비밀값이 없으면 아무도 못 들어옵니다. 바꾸려면 비밀값을 고치고 다시 배포합니다
- 걸러내기: 받을 때 nginx(`$issue_ok`)가 허용한 종류만 `site-issues.log`에 IP 없이 씁니다. 차단·신고는 이 파일에 들어가지 않고, 새 종류는 패턴에 넣기 전까지 보이지 않습니다
- 처음 배포 때 `deploy.sh`가 지금까지의 기록에서 같은 종류만 옮깁니다
- 전체 기록(차단·신고·IP 포함)은 그대로 서버에서 `./reports.sh`로 봅니다

### 검색 엔진 등록

소유 확인 값은 `app/_data/site.ts`의 `site.verification`에 둡니다.

- 다음: robots.txt 맨 위 `#DaumWebMasterTool:…` 줄 (`app/robots.txt/route.ts`가 씀)
- 구글: Cloudflare DNS TXT로 확인(코드 없음), 빙: Google Search Console에서 가져오기
- 모두 사이트맵 `https://hohyeon.dev/sitemap.xml` 제출

### Cloudflare

hohyeon.dev는 Cloudflare 뒤의 자체 서버에서 나갑니다. 서버까지 가는 길이 느릴 때가 있어, 페이지를 Cloudflare 가장자리에서 바로 내보내면 가장 빨라집니다.

- nginx는 HTML·텍스트에 `max-age=0, s-maxage=3600, must-revalidate`를 붙입니다. 브라우저는 매번 확인(ETag 304), Cloudflare는 한 시간까지 들고 있어도 됩니다. 약관 대표 주소(언어로 갈림)는 `s-maxage` 없음
- 배포가 끝나면 CI(`Purge Cloudflare cache`)가 Cloudflare 캐시를 비웁니다. 저장소 비밀값 `CLOUDFLARE_API_TOKEN`(권한: Zone › Cache Purge, hohyeon.dev)과 `CLOUDFLARE_ZONE_ID`가 없으면 건너뜁니다
- Cloudflare 대시보드: 비밀값을 먼저 넣고 나서, Caching › Cache Rules에 "Hostname = hohyeon.dev 이고 URI Path가 /api/ 로 시작하지 않음 → Eligible for cache, Edge TTL은 원본 Cache-Control 따름, Browser TTL은 원본 따름" 규칙을 만듭니다

## 실행과 확인

Node.js 22.13 이상을 권장합니다.

```bash
npm ci
npm run dev
```

개발 모드에서는 화면 초기화가 끝난 뒤 `afterInteractive`로 갤러리 스크립트를 불러오고, 정적 내보내기에서는 같은 스크립트만 한 번 삽입합니다. 프로덕션 결과 확인:

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

`npm start`는 로컬/CI용 Node 정적 파일 미리보기입니다. 실제 배포는 Nginx입니다. 다른 터미널에서 `npm test`를 실행합니다. 다른 포트는 `PORT`, 테스트 주소는 `TEST_BASE_URL`로 지정합니다. CI에서는 실제 Nginx 운영 컨테이너를 띄워 검사하고, 검사한 그 이미지를 그대로 올립니다.

```bash
docker build -t hohyeon-static .
docker run --rm -p 8080:8080 hohyeon-static
```

기존 배포 스크립트의 환경 파일 요구는 롤백 호환성을 위해 유지했습니다. 정적 사이트 자체는 런타임 환경변수를 읽지 않습니다.

## 구조

문구와 데이터는 `app/_data` 한곳에만 있고, 화면·검색 데이터·`/llms.txt`가 모두 거기서 읽습니다. `_`로 시작하는 폴더는 주소(route)가 되지 않습니다.

```
app/
  _data/site.ts          사이트·사람·경력·메일 주소 (제목, 설명, 키워드도 여기)
  _data/products.ts      제품마다 이름·주소·문구·화면·스펙·검색용 분류
  _components/           여러 곳에서 쓰는 조각: media(사진·뷰어), brand(머꼬 마크·스펙 표)
  _sections/             홈의 장 하나에 파일 하나: masthead, hero, tracks(프로젝트와 제품 셋), about(일하는 방식, 경력), work(맡길 수 있는 일), contact(+footer)
  _lib/                  structured-data(JSON-LD), brand-icon(파비콘)
  page.tsx               장을 순서대로 놓기만
  layout.tsx             <html>, 글꼴, 메타데이터
  robots.txt/route.ts · sitemap.ts · llms.txt/route.ts · opengraph-image.tsx   검색·AI·공유용 파일 (빌드 때 정적 파일로)
  legal/                 앱 약관·개인정보 처리방침 (/legal/<앱>/<문서>)
public/gallery.js        프레임워크 없는 전체 화면 뷰어(되풀이 화면은 한 번만 셈), 주소 복사
public/toys.js           장난감(모으기, 꽥꼬)과 마지막 담의 빈칸. 프레임워크 없이, 스크립트가 없어도 각자 쓸 만한 정지 상태. 순수 함수(routeQuestion, mailFor)는 테스트가 직접 돌림
world/                   블록 세상: main.js(three.js로 그리기, 스크롤과 장면), shapes.js(무엇을 짓는지: 순수 데이터, 테스트가 직접 돌림). scripts/build-world.mjs가 public/world.js 한 파일로 묶음(커밋하지 않음)
```

문구를 고칠 땐 `_data`만, 모양을 고칠 땐 해당 `_sections` 파일과 `globals.css`의 같은 이름 블록만 보면 됩니다.

이미지는 `public/images/<이름>-<너비>.webp`에 둡니다. 출처는 [이미지 기록](public/images/SOURCES.md), 폰트 라이선스는 [폰트 기록](assets/fonts/README.md)에 있습니다. 확인되지 않은 프로젝트·성과·상태를 만들어 넣지 않습니다.

`finalize-static.mjs`는 현재 정적 페이지용 후처리입니다. `use client`가 추가되면 빌드를 실패시켜 hydration 제거로 기능이 조용히 깨지는 일을 막습니다. React 클라이언트 기능이 필요해지면 후처리 정책부터 변경해야 합니다.

## 검색과 공유

canonical, robots(모든 크롤러 허용, AI 포함), sitemap(lastmod), 키워드·작성자 메타, ProfilePage / Person(기술·지금 회사) / WebSite / ItemList / SoftwareApplication(기능 목록·스크린샷) JSON-LD, AI 비서와 답변 엔진을 위한 [`/llms.txt`](https://hohyeon.dev/llms.txt), Instagram `rel=me`, 빌드 시 생성한 OG/X 이미지를 제공합니다. 약관은 ko/en/x-default hreflang을 둡니다. 실제 Instagram 인앱 브라우저와 공유 캐시는 배포 후 기기에서 별도 확인해야 합니다.
