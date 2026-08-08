# AGENTS.md

이 문서는 Codex CLI 또는 다음 작업자가 이전 대화를 다시 설명받지 않고 `hohyeon.dev` 프로젝트를 이어서 개발하기 위한 인수인계 문서다. 작업을 시작할 때 이 파일과 `README.md`를 먼저 읽는다.

## 프로젝트 목표

초보자가 설명을 읽고 코드를 직접 실행하면서 웹·프로그래밍·데이터베이스를 배우는 한국어 학습 사이트를 만든다. 단순 문법 요약이 아니라 강좌를 모두 학습한 신입 개발자가 실무에 투입될 수 있을 정도의 설명, 예제, 실수 포인트와 검증 기준을 제공하는 것이 목표다.

공개 정보 구조는 세 화면만 사용한다.

1. 홈: 서비스의 시작점과 최근 콘텐츠
2. 배우기: 언어·기술별 강좌, 코드 편집기와 실행 결과
3. 개발 노트: 오류 분석, 해결 과정, 성능 비교, 설계 판단과 운영 노하우를 통합한 글

이전에 존재하던 `오류 해결` 메뉴는 개발 노트와 내용이 겹쳐 제거했다. `/troubleshooting`과 기존 상세 주소는 검색 결과와 북마크를 깨지 않기 위한 redirect로만 유지한다. 새 UI, API, 데이터에는 오류해결 종류를 다시 추가하지 않는다.

## 현재 구현 상태

기준일: 2026-08-07

- Next.js 16 App Router + React 19 + TypeScript 6 단일 애플리케이션
- MariaDB가 강좌, 카테고리, 개발 노트, 관리자, 제보와 감사 로그의 source of truth
- 공개 홈, 배우기, 개발 노트 목록·상세 구현 완료
- 관리자 로그인과 강좌·카테고리·섹션·개발 노트 CRUD 구현 완료
- 강좌별 정정 제보와 관리자 처리함 구현 완료
- 파일 기반 HTML, CSS, JavaScript, Python, Java, SQL 및 프레임워크 강좌 데이터 존재
- `data/yearly-articles.ts`에 2025.08.08~2026.08.07 하루 간격의 통합 개발 노트 365편 존재
- 오류해결 365편과 개발노트 365편으로 나뉘었던 데이터는 중복을 제거하고 개발 노트 365편으로 합침
- 관리자 개발 노트 편집기는 마크다운 입력, 미리보기, 임시 저장, 공개, 대표 글, 검색과 삭제 지원
- 공개 데이터는 Next.js server cache를 사용하며 관리자 변경 시 tag revalidation 수행
- `/learn`과 `/notes`는 route loading boundary를 제공해 동적 RSC 응답을 기다리는 동안 바텀 navigation과 즉시 보이는 로딩 상태를 유지
- Docker standalone build, Compose와 Nginx 예시 존재
- GitHub Actions가 PR/main에서 품질 검사를 실행하고 main 성공 이미지를 GHCR에 게시한 뒤 SSH로 production에 배포
- production 배포는 commit SHA 이미지, health check, 단일 배포 concurrency와 이전 이미지 rollback 사용
- production Next.js standalone 서버는 `HOSTNAME=0.0.0.0`으로 바인딩하며 health check 실패 시 Docker health 상세와 애플리케이션 로그를 출력
- 페이지별 canonical·Open Graph·Twitter metadata, JSON-LD, 동적 sitemap, robots, manifest와 공유 이미지 구현 완료
- 본문 건너뛰기, 명확한 focus, reduced motion, 44px 조작 영역, 모바일 drawer와 정정 제보 dialog의 keyboard focus 관리 구현 완료

## 아직 실제 환경에서 해야 할 일

현재 파일 데이터는 통합됐지만 Codex Desktop sandbox에서는 `127.0.0.1:3306`과 Docker socket 접근이 거부되어 DB 동기화를 실행하지 못했다. 사용자의 일반 터미널에서 먼저 현재 DB를 백업한 뒤 다음 명령을 실행해야 한다.

```bash
npm run articles:sync
```

이 명령은 `blog_articles`의 기존 데이터를 전부 삭제하고 통합 개발 노트 365편을 넣는다. 실행 전 사용자가 관리자에서 직접 작성한 글이 있는지 확인하고 백업한다. 이미 동기화가 끝났는지는 다음 결과로 판단한다.

```sql
SELECT kind, COUNT(*) FROM blog_articles GROUP BY kind;
```

정상 기대값은 `notes = 365`, `troubleshooting = 0`이다. 사용자가 이후 관리자에서 글을 추가했다면 365보다 많을 수 있으므로 숫자만 보고 다시 전체 동기화하지 않는다.

## 중요한 제품 결정

### 디자인

- 학습자가 오래 읽어도 피로하지 않은 단순하고 가독성 높은 디자인을 우선한다.
- 과도한 장식, 큰 둥근 카드, 마케팅형 구성, 그라디언트 장식을 피한다.
- 운영 도구인 관리자 화면은 밀도 있고 빠르게 탐색·편집할 수 있어야 한다.
- 전체 사이트 상단 브랜드와 메뉴 위치는 일관되게 유지한다.
- 화면은 데스크톱과 모바일 두 단계만 사용한다. 애매한 태블릿 전용 중간 레이아웃을 다시 만들지 않는다.
- 현재 public/mobile 전환 breakpoint는 `1199px`이다.
- 모바일에서는 하단 고정 navigation을 사용한다.
- 배우기 화면의 모바일 navigation도 홈·개발 노트와 동일한 `padding: 0`과 균등한 3분할 위치를 사용한다. `.learn-header`의 데스크톱 패딩이 모바일 규칙을 덮지 않게 유지한다.
- 배우기 모바일의 `강좌 목록` bar는 언어 탭 아래 `top: 42px`에 sticky로 유지한다.
- 강좌 drawer는 전체 dynamic viewport 높이를 쓰고, 강좌 목록만 스크롤하며 진도 카드는 좌측 하단에 고정한다.

### 배우기 화면

- 상단에는 HTML, CSS, JavaScript, Python, Java, SQL, React, Vue, NextJS, NuxtJS, NestJS 등의 가로 스크롤 카테고리가 있다.
- 데스크톱은 좌측 강좌 목록, 중앙 설명, 우측 실습실의 3열 작업 공간이다.
- 좌측 진도 카드는 목록 스크롤과 분리되어 하단에 고정된다.
- 작은 화면은 중앙 설명과 실습실을 전체 폭으로 쌓고 drawer로 강좌를 선택한다.
- 카테고리 runtime은 `web | static | python | java | sql | none` 중 하나다.
- 코드 정렬은 DB 조회 서버 단계에서 처리한다. 메뉴를 눌렀을 때 클라이언트에서 늦게 포맷하며 “코드를 정렬하는 중” 상태를 다시 만들지 않는다.
- 관리자에서 추가한 공개 카테고리와 강좌도 하드코딩 목록에 제한되지 않고 공개 화면에 보여야 한다.

### 실행 환경

- HTML/CSS/JavaScript: sandboxed iframe에서 실행
- Python: Pyodide Web Worker, 코드 20,000자, 실행 3초, 출력 64KB
- Java: CheerpJ WebAssembly JVM + OpenJDK 8 compiler Worker, 코드 20,000자, 실행 3초, 출력 64KB
- SQL: sql.js SQLite WASM Worker, 코드 20,000자, 실행 3초, 최대 200행
- React/Vue/Next.js/Nuxt.js/NestJS: WebContainer를 제거했다. 방문자 브라우저에서 npm install이나 build를 실행하지 않는다. 관리자가 저장한 코드와 정적 미리보기 결과를 즉시 보여준다.
- 임의 사용자 코드를 Next.js 서버나 호스트 Docker daemon에서 실행하는 기능을 추가하지 않는다. 서버 실행이 필요해지면 별도 격리 실행 서비스, CPU·메모리·PID·시간·출력·네트워크 제한을 독립적으로 설계한다.

### 개발 노트

- 개발 노트 하나에 문제 상황, 증거, 원인, 해결, 대안 비교, 설계 결정, 검증, 재발 방지를 모두 포함한다.
- 개발 노트와 공개 문구에는 사투리를 사용하지 않는다. 자연스러운 표준어와 부드러운 존댓말을 일관되게 사용한다.
- 어려운 개념은 짧고 명확한 문장으로 나누고, 문제 상황에서 확인할 순서와 판단 이유가 자연스럽게 이어지도록 설명한다.
- 독자를 혼내거나 지식을 낮게 가정하지 않는다. 차분하게 안내하고 부담을 낮추되 기술적 사실과 위험은 흐리지 않는다.
- 보고서형 제목보다 검색 키워드를 유지한 친근한 질문·경험형 제목을 사용한다.
- `data/yearly-articles.ts`의 기술별 주제와 진단 profile이 365편을 생성한다.
- 포함 분야: 웹개발, Docker, Nginx, Next.js, HTML, JavaScript, CSS, NestJS, Nuxt.js, Vue, React, Node.js, Java, Python, 운영, 설계, Git, GitHub, GitLab, DB, SQL, 인프라, Spring Boot.
- 반복문 안 객체 대량 생성, 함수·반복 방식 속도 비교, GC, heap/RSS, 이벤트 루프, 동시성, 캐시, 보안, 배포, 실행계획과 복구 훈련을 포함한다.
- 새 글 종류 `troubleshooting`을 만들지 않는다. `ArticleKind`와 Zod schema는 현재 `notes`만 허용한다.
- DB schema enum에는 legacy 호환 때문에 `troubleshooting`이 남아 있다. 제거하려면 기존 행 확인, enum migration과 rollback 절차를 함께 만든다.

### 웹 표준, 접근성과 SEO

- WCAG 2.2 AA를 최소 기준으로 삼는다. 마우스 없이 모든 공개 기능을 사용할 수 있어야 하며 포커스가 사라지거나 고정 UI 뒤에 가려지면 안 된다.
- `header`, `nav`, `main`, `article`, heading, list, `time`, form label을 시각 모양이 아닌 의미에 맞게 사용한다. 클릭 가능한 `div`를 만들지 않는다.
- 아이콘만 있는 버튼은 접근 가능한 이름을 제공하고 장식 아이콘은 `aria-hidden` 처리한다. 버튼과 주요 링크의 목표 크기는 원칙적으로 44x44px 이상이다.
- dialog와 모바일 drawer는 열 때 내부로 focus를 옮기고 `Esc`로 닫으며, 닫은 뒤 실행 버튼으로 focus를 돌려준다. 화면에서 숨긴 제어는 `inert`, `tabIndex` 등으로 keyboard 순서에서도 제외한다.
- 애니메이션 추가 시 `prefers-reduced-motion`을 지원한다. 색만으로 상태를 전달하지 않고 본문과 상호작용 요소는 WCAG 대비를 유지한다.
- 모든 색인 가능한 페이지에 고유한 title, description과 self canonical을 둔다. 공개 URL을 바꾸면 기존 URL은 영구 redirect하고 redirect chain을 만들지 않는다.
- 구조화 데이터는 화면에 실제 보이는 내용과 일치해야 한다. 홈은 `WebSite`·`WebPage`, 노트 목록은 `CollectionPage`·`ItemList`, 노트 상세는 `BlogPosting`을 유지한다.
- 개발 노트 상세 상단에는 breadcrumb 메뉴를 표시하지 않는다. 간결한 `목록으로` 링크만 유지한다.
- sitemap에는 공개된 canonical URL만 넣고 `lastModified`는 실제 DB `updated_at`을 사용한다. `/admin`과 `/api`는 sitemap에서 제외하고 `noindex`·robots 정책을 유지한다.
- `SITE_URL`은 운영에서 반드시 `https://hohyeon.dev`로 설정한다. canonical, sitemap, Open Graph, JSON-LD에 쓰이므로 proxy host를 추측해 만들지 않는다.
- SEO 순위나 Lighthouse 100점을 보장한다고 표현하지 않는다. Core Web Vitals, crawl 상태와 색인 결과는 운영 배포 후 실제 데이터로 검증한다.
- 대량 생성 글은 공개 자체를 목표로 삼지 않는다. 검색 노출 조작을 위한 유사 문서 대량 발행은 금지하며, 정확성·독창적 경험·검색 의도 충족·중복도를 사람이 검토한 글만 `is_published`로 공개한다.
- 제목과 본문에 키워드를 기계적으로 반복하거나 숨은 텍스트, doorway page, 잘못된 구조화 데이터를 추가하지 않는다.

### 관리자와 보안

- 로그인 주소는 `/admin/login`이다.
- JWT는 HttpOnly cookie에 저장하며 TTL은 30분이다.
- 운영 HTTPS의 외부 host에서는 `__Host-admin_token`, `Secure`, `SameSite=Strict`를 사용한다.
- 비밀번호는 Node.js `scrypt`로 hash한다.
- 계정 실패 5회 시 15분 잠금, IP 실패 제한이 있다.
- 모든 관리자 쓰기 API는 `requireAdminApi()`와 `assertSameOrigin()`을 사용해야 한다.
- Zod로 body를 검증하고 문자열 길이, 배열 개수와 slug 형식을 제한한다.
- 관리자 변경 후 `audit(..., "articles" | "learning")`을 호출해 감사 로그와 cache revalidation을 함께 수행한다.
- root DB 계정을 애플리케이션에 사용하지 않는다. 앱 계정은 `SELECT, INSERT, UPDATE, DELETE`만 가진다.
- secret, 비밀번호, token, 개인정보를 저장소·로그·응답에 넣지 않는다.
- `.env`, `.env.local`, `.env.production`, `.env.setup.local`은 Git에 추적하지 않는다. 예시 파일만 commit하며 실수로 추적됐다면 값을 먼저 교체하고 Git 기록 정리를 별도로 수행한다.

## 데이터와 동기화 규칙

### Source of truth

- 실행 중 공개 화면의 source of truth는 MariaDB다.
- `data/*`는 초기 seed와 의도적인 대량 동기화 원본이다.
- 관리자가 DB에서 수정한 내용은 파일에 자동 역동기화되지 않는다.

### 명령별 위험도

- `npm run db:setup`: DB/계정/schema 생성. 강좌와 글은 각 테이블이 비어 있을 때만 seed.
- `npm run db:migrate-runtime`: 기존 카테고리의 runtime schema와 값을 변경.
- `npm run lessons:sync`: 제목 기준으로 기존 강좌를 갱신하거나 삽입. 관리자 수정이 덮일 수 있음.
- `npm run lessons:repair`: DB 예제 코드를 변경하므로 실행 전 확인 필요.
- `npm run articles:sync`: **blog_articles 전체 삭제 후 365편 재입력**. 반드시 백업과 명시적 사용자 의도 확인.
- `npm run articles:tone-sync`: 생성된 slug와 일치하는 글 개수만 확인. `--apply`를 붙이면 해당 글의 제목·요약·본문을 파일 원본으로 갱신하므로 관리자 수정 여부를 먼저 확인한다.
- `npm run admin:create`: 같은 이메일이 있으면 password hash와 token version 갱신.

DB를 변경하는 스크립트는 단순 검사 목적으로 실행하지 않는다. 연결 확인은 `/api/health` 또는 read-only query를 사용하고, 동기화는 사용자가 요청했거나 위험을 이해하고 승인한 경우만 실행한다.

## 캐시 규칙

- 공개 강좌 cache tag: `learning-catalog`
- 공개 글 cache tag: `blog-articles`
- server data cache revalidate: 3600초. 관리자 저장 시 관련 tag와 path를 즉시 무효화한다.
- 홈·배우기·개발 노트는 현재 `force-dynamic` route라 데이터 캐시가 적중해도 Next.js RSC/HTML 렌더링은 요청마다 수행한다. Cloudflare에서 공개 응답을 캐시할 때는 `_rsc` query와 `RSC` 변형을 보존하고 `/admin`, `/api`, 인증 cookie 요청을 반드시 우회한다.
- 개발 모드 강좌 카탈로그는 캐시하지 않고 DB를 직접 읽는다.
- 관리자 저장 후 tag와 관련 path를 즉시 revalidate한다.
- Nginx는 `/api/`와 `/admin`을 절대 공유 캐시하지 않는다.
- Nginx는 `/_next/static/` hash 자산만 장기 캐시한다. 공개 HTML은 배포 간 stale asset 불일치를 막기 위해 Nginx shared cache를 사용하지 않고 Next.js가 cache와 revalidation을 소유한다.

## CI/CD와 production 배포

- workflow: `.github/workflows/ci-cd.yml`
- production Compose: `deploy/compose.production.yml`
- 서버 배포와 rollback: `deploy/deploy.sh`
- 사람용 전체 설정 절차: `DEPLOYMENT.md`
- PR은 `Quality` job만 실행한다. main push와 main의 수동 실행은 Quality 성공 후 GHCR 게시와 production 배포까지 진행한다.
- 배포 이미지는 `ghcr.io/sonhohyeon-company/hohyeon_dev:<commit-sha>`이며 `latest`로 실제 배포를 고정하지 않는다.
- 서버 경로는 `/home/sjw/hohyeon`, web container는 `hohyeon-web`, loopback port는 3000이다.
- GitHub `production` environment에는 `DEPLOY_SSH_KEY`, 검증된 `DEPLOY_KNOWN_HOSTS`만 둔다. 기존 개인 key나 장기 GHCR PAT를 넣지 않는다.
- workflow는 DB migration, seed, sync, 관리자 생성과 Nginx 변경을 자동 실행하지 않는다.
- 첫 배포는 기존 `hohyeon-web`을 새 Compose 프로젝트로 전환할 수 있지만 MariaDB container와 DB volume은 건드리지 않는다.
- Ubuntu 18.04는 일반 보안 지원이 종료됐다. Ubuntu Pro ESM 상태를 확인하고 지원되는 LTS로 순차 업그레이드하는 운영 작업을 별도로 계획한다.

## 코드 구조에서 중요한 파일

- `components/learning-studio.tsx`: 배우기 UI와 Python/Java/SQL 실행 orchestration. 크지만 실행 수명주기가 서로 얽혀 있으므로 무리하게 쪼개기 전에 동작을 테스트한다.
- `lib/catalog.ts`: DB row를 공개·관리자 강좌 모델로 변환하고 코드 포맷을 서버에서 적용한다.
- `lib/auth.ts`: token 발급·검증과 계정 잠금. 보안 변경은 cookie, proxy, production/local 분기를 함께 검토한다.
- `lib/admin-api.ts`: 감사 로그와 cache invalidation의 공통 경계.
- `data/lessons.ts`: 전체 강좌 조합 진입점. 개별 언어 파일이 직접 import되지 않는 것처럼 보여도 여기서 사용될 수 있다.
- `data/yearly-articles.ts`: 365편 통합 개발 노트 생성 원본.
- `public/*runner*`: 브라우저 실행 Worker. 호출자가 정적 문자열로 참조하므로 일반 import 검색에 나오지 않아도 삭제하지 않는다.
- `public/tools.jar`: CheerpJ Java compiler가 사용하는 정적 자산. 사용하지 않는 jar로 오판해 삭제하지 않는다.
- `scripts/*`: 사용자가 직접 실행하는 운영·데이터 도구다. 애플리케이션 import가 없다는 이유로 삭제하지 않는다.

## 작업 원칙

1. 변경 전 관련 파일, 호출 경로와 DB 영향을 먼저 읽는다.
2. 기존 사용자 변경을 되돌리지 않는다.
3. npm을 사용하고 다른 package manager metadata를 만들지 않는다.
4. 수동 편집은 `apply_patch`를 사용한다.
5. 공개 화면은 한국어 문구와 초보자 관점의 설명을 유지한다.
6. 기술 설명은 공식 문서와 현재 버전을 확인한다. 버전별 동작을 일반 사실처럼 쓰지 않는다.
7. 강좌 제목, 설명, 예제 코드와 실행 결과가 같은 개념을 다루는지 함께 검토한다.
8. 브라우저 실행 코드는 무한 반복, 대량 출력, memory growth와 취소 cleanup을 항상 고려한다.
9. 관리자 API 변경 시 인증, same-origin, validation, transaction, audit와 cache 무효화를 빠뜨리지 않는다.
10. UI 변경은 데스크톱과 `1199px` 이하 작은 화면을 모두 확인한다. 텍스트 잘림, 겹침, 고정 요소와 내부 스크롤을 본다.
11. 현재 디자인 시스템의 직각에 가까운 작은 radius, 녹색 accent, 조용한 회색 배경과 정보 밀도를 유지한다.
12. 명확한 command는 icon과 함께 사용하고 Lucide icon을 우선한다.

## 검증 기준

코드 변경 후 최소 검증:

```bash
npm run lint
npm run typecheck
npm run build
```

데이터 변경 시 추가 검증:

- 배열 개수, 고유 slug, 날짜 범위와 중복 확인
- DB transaction rollback 동작 확인
- 공개 목록과 상세의 link 확인
- 관리자 저장 후 cache 무효화 확인
- seed/sync가 관리자 수정 데이터를 덮는지 명시

UI 변경 시 추가 검증:

- 데스크톱 1280px 이상
- 작은 화면 390x700 전후
- 본문 스크롤 후 sticky header와 강좌 목록 접근
- drawer 마지막 항목과 진도 카드 완전 노출
- 코드 편집기 resize 후 버튼·탭·결과 영역 유지
- 브라우저 console error와 hydration warning 확인
- 키보드만으로 skip link, navigation, drawer, editor tab, dialog와 페이지 이동 확인
- 200% 확대와 `prefers-reduced-motion: reduce`에서 내용 손실·겹침 확인
- axe/Lighthouse 결과뿐 아니라 heading 순서, landmark 이름, focus 복귀를 수동 확인
- `/robots.txt`, `/sitemap.xml`, canonical, JSON-LD와 공유 이미지 응답 확인

## 현재 알려진 제약

- Codex Desktop sandbox에서는 local MariaDB와 Docker socket 접근이 막힐 수 있다. 실패가 코드 오류인지 `EPERM` 환경 제한인지 구분한다.
- 브라우저 runtime은 jsDelivr와 CheerpJ CDN에 의존한다.
- Java runtime은 OpenJDK 8 compiler 환경이므로 최신 Java 문법 강좌와 실행 가능 문법의 차이를 명시해야 한다.
- SQL runtime은 MariaDB가 아니라 SQLite WASM이다. DB 제품별 문법 차이를 강좌에 명시한다.
- framework 강좌는 실제 Next/Nuxt/Nest build가 아니라 정적 코드와 결과 미리보기다.
- 자동 E2E suite가 아직 없다.
- `.git` 저장소가 현재 workspace에 없을 수 있으므로 commit/history를 전제로 작업하지 않는다.

## 다음 작업자가 먼저 확인할 순서

1. `README.md`와 이 파일을 읽는다.
2. `npm ci` 후 `npm run lint && npm run typecheck && npm run build`로 기준 상태를 확인한다.
3. `.env.local`을 출력하지 말고 필요한 key의 존재만 확인한다.
4. DB의 `blog_articles` kind/count를 read-only로 확인한다.
5. 통합 데이터가 아직 미반영이면 백업 후 `npm run articles:sync` 여부를 사용자와 확인한다.
6. 개발 서버를 열어 홈 메뉴가 `홈 / 배우기 / 개발 노트`만 보이는지 확인한다.
7. `/troubleshooting` redirect, `/notes`, `/learn`, `/admin/login`, `/api/health`를 확인한다.

이 문서가 실제 코드와 달라졌다면 기능 변경과 같은 작업 안에서 함께 갱신한다.
