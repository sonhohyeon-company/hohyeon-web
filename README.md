# hohyeon.dev

`hohyeon.dev`는 설명을 읽고 코드를 직접 바꿔 실행할 수 있는 개발 학습 사이트입니다. 공개 화면은 **홈**, **배우기**, **개발 노트**로 구성되며, 강좌와 개발 노트는 MariaDB에서 불러옵니다. 관리자는 로그인 후 카테고리·섹션·강좌·개발 노트·정정 제보를 관리할 수 있습니다.

개발 노트는 오류해결을 별도 메뉴로 나누지 않습니다. 각 글은 제목이 약속한 개념·진단·실습·검증 중 한 가지 질문을 중심으로 다루며, 관계없는 benchmark나 배포 절차를 억지로 한 글에 섞지 않습니다.

글은 자연스러운 표준어와 부드러운 존댓말로 작성합니다. 어려운 개념도 짧고 명확한 문장으로 풀어 쓰며, 옆자리 개발자가 차분하게 경험을 설명해주는 듯한 편안한 분위기를 지향합니다.

API·annotation·runtime처럼 번역하면 의미가 흐려지는 표준 기술 용어는 공식 문서의 영문 표기를 유지합니다. 한국어 설명과 영문 용어가 문장 부호 없이 이어지거나 `SELECT star`, `Transactional self invocation`처럼 표기가 어색해지지 않도록 원본 검사에서도 확인합니다.

## 주요 기능

- HTML, CSS, JavaScript 코드를 Monaco Editor에서 수정하고 격리된 `iframe`에서 즉시 확인
- Python을 Pyodide 기반 Web Worker에서 실제 실행
- Java를 CheerpJ WebAssembly JVM과 브라우저 Worker에서 컴파일·실행
- Java 파일 강좌는 `BufferedWriter`·`BufferedReader`를 실제 `try-with-resources`로 열고 닫아 설명과 실행 코드가 같은 자원 수명주기를 보여줌
- SQL을 `sql.js` SQLite WebAssembly Worker에서 실행
- React, Vue, Next.js, Nuxt.js, NestJS는 사용자 브라우저에서 의존성을 설치하지 않고 코드와 일치하는 브라우저용 결과를 즉시 표시하며 버튼·폼 상태를 JavaScript로 재현
- 배우기 첫 진입은 실제 3열·모바일 배치와 같은 크기의 스켈레톤을 표시하고, 카테고리 전환은 현재 강좌를 유지한 채 새 데이터가 준비된 뒤 한 번에 교체
- 이전·다음 버튼이나 강좌 목록으로 다른 강좌를 열면 데스크톱은 설명 영역, 작은 화면은 페이지를 맨 위로 되돌려 새 강좌의 첫 설명부터 표시
- 사용자가 만든 흰색 고양이 캐릭터를 공통 브랜드로 사용하고, 홈·배우기·개발 노트를 크림·라벤더·분홍·민트 중심의 파스텔 디자인으로 통일
- 캐릭터와 반짝임은 작게 움직이며 `prefers-reduced-motion` 환경에서는 애니메이션을 멈춤
- 상단의 홈·배우기·개발 노트 세 route는 화면이 열린 동안 미리 준비해 메뉴를 누른 뒤 RSC 응답을 처음부터 기다리지 않음
- 홈의 히어로와 주요 이동 버튼은 최근 글 DB 조회와 분리해 먼저 streaming하고, 최근 글 영역은 같은 높이의 카드 스켈레톤으로 교체
- 494개 강좌의 제목·설명·코드·결과 계약을 `db:setup` 전에 검사해 예외 처리, 정규식, 트랜잭션, 비동기 처리처럼 설명에서 약속한 흐름이 코드에 빠지지 않게 확인
- 2023.08.13~2026.08.16의 개발 노트 1,023편을 381개 세부 주제와 개념·진단·실습·검증의 네 관점으로 구성. 글이 없는 날과 하루 2~5편인 날을 섞고 카테고리별 글 수도 고정 seed로 불규칙하게 배치
- 개발 노트 한 편은 문제·원인·해결의 흐름을 바탕으로 주제에 맞는 3개 핵심 절만 사용하고, 표·예시·재현 코드와 공식 문서 출처를 함께 제공
- 381개 세부 주제마다 검토된 핵심 기술 사실을 하나씩 두고, JavaScript·Python·Java·SQL·Node.js·React·Vue 성능 글 24편은 제목의 비교 후보와 실제 재현 코드가 일치하도록 검사
- SQL 성능 글은 DB 제품을 명시하며 PostgreSQL `SELECT *`의 index-only scan·`SERIALIZE`와 MariaDB `ANALYZE FORMAT=JSON` 문법을 서로 섞지 않음
- Java `OutOfMemoryError`는 detail message를 실제로 고갈된 resource와 연결하고 heap·Metaspace·direct memory·thread 생성 실패를 같은 메모리 영역처럼 설명하지 않음
- 개발 노트 목록은 선택한 분류의 현재 20편만 읽고, 분류 집계와 현재 페이지 조회를 동시에 시작함. 상세·분류·pagination 링크는 viewport 자동 prefetch를 끄고 hover·keyboard focus처럼 실제 이동 의도가 분명한 한 링크만 즉시 준비하므로 모바일 스크롤만으로 상세 RSC를 요청하지 않음
- 개발 노트 상세는 첫 요청에서 생성한 HTML·RSC를 60분간 ISR로 재사용하고, 관리자 변경 시 상세 route pattern과 글 cache tag를 함께 무효화함
- 개발 노트 상세 로딩은 목록용 공통 placeholder가 아니라 실제 상세 카드의 폭·여백·메타 정보·제목·요약·태그·본문과 code block 배치를 그대로 따르는 전용 스켈레톤을 사용하며, 1199px 이하에서는 실제 모바일 상세 여백과 글자 크기에 맞춰 축소
- 개발 노트 목록에서 상세 글을 열면 이전 목록의 스크롤 위치와 관계없이 상세 화면 맨 위에서 시작함
- 목록에서 연 개발 노트의 `목록으로`를 누르면 브라우저 history를 사용해 기존 분류·페이지·스크롤 위치를 그대로 복원하고, 직접 연 상세 글은 `/notes`로 안전하게 이동
- MariaDB 기반 동적 강좌·카테고리·개발 노트 관리
- JWT를 HttpOnly 쿠키에 저장하는 관리자 인증
- 공개 강좌의 잘못된 설명, 오타, 오래된 내용과 예제 문제를 제보하는 기능
- 관리자 저장 직후 Next.js 데이터 캐시 무효화
- Docker standalone 배포와 Nginx reverse proxy 구성
- GitHub Actions 검사, GHCR 이미지 게시, SSH production 배포와 health check 실패 시 rollback

## 기술 구성

| 영역 | 기술 |
| --- | --- |
| 애플리케이션 | Next.js 16 App Router, React 19, TypeScript 6 |
| UI | 자체 CSS, Lucide React, Monaco Editor |
| 데이터베이스 | MariaDB, `mysql2` connection pool |
| 인증 | `jose` JWT, Node.js `scrypt`, HttpOnly/SameSite 쿠키 |
| 입력 검증 | Zod |
| 마크다운 | marked |
| 브라우저 실행기 | Pyodide, CheerpJ, sql.js, Web Worker |
| 배포 | Docker multi-stage build, Next.js standalone, Nginx |
| 품질 검사 | ESLint, TypeScript, Next.js production build |

## 필요한 환경

- Node.js 22 이상
- npm 11 권장
- MariaDB 10.6 이상 또는 최신 MariaDB Docker 이미지
- Docker 및 Docker Compose: 컨테이너 배포 시 필요
- 운영 환경의 HTTPS: 관리자 인증 쿠키와 보안을 위해 필수

Node.js와 npm 버전을 확인합니다.

```bash
node --version
npm --version
```

이 프로젝트는 npm만 사용합니다. `pnpm`, Yarn lockfile을 새로 만들지 마세요.

## 1. 의존성 설치

저장소 루트에서 잠금 파일 기준으로 설치합니다.

```bash
npm ci
```

`package-lock.json`이 의존성 기준입니다. 패키지를 변경해야 할 때만 `npm install <package>`를 사용하고 변경된 lockfile을 함께 관리합니다.

## 2. MariaDB 준비

이미 MariaDB가 있다면 이 단계를 건너뛸 수 있습니다. 로컬 Docker에 새로 만들 때는 DB 데이터를 반드시 named volume에 보관하고 3306 포트를 loopback에만 공개합니다.

먼저 Git에 포함되지 않는 `.env.mariadb`를 만듭니다.

```dotenv
MARIADB_ROOT_PASSWORD=충분히_긴_임의_비밀번호
```

컨테이너를 시작합니다.

```bash
docker volume create hohyeon-mariadb-data
docker run --detach \
  --name mariadb \
  --restart unless-stopped \
  --publish 127.0.0.1:3306:3306 \
  --env-file .env.mariadb \
  --volume hohyeon-mariadb-data:/var/lib/mysql \
  mariadb:latest
```

상태와 로그를 확인합니다.

```bash
docker ps --filter name=mariadb
docker logs --tail 100 mariadb
```

운영 서버에서 외부가 3306 포트에 접근하지 못하도록 방화벽도 확인합니다. 웹과 DB를 같은 Docker network에 둘 경우 DB 포트를 호스트에 공개하지 않고 `DATABASE_HOST=mariadb`를 사용하는 구성이 더 단순합니다.

## 3. 환경변수 설정

예제 파일을 복사합니다.

```bash
cp .env.example .env.local
cp .env.setup.example .env.setup.local
chmod 600 .env.local .env.setup.local
```

`.env.local`은 애플리케이션 실행 계정 정보만 가집니다.

```dotenv
DATABASE_HOST=127.0.0.1
DATABASE_PORT=3306
DATABASE_NAME=hohyeon_dev
DATABASE_USER=hohyeon_app
DATABASE_PASSWORD=애플리케이션_전용_임의_비밀번호

AUTH_SECRET=32바이트_이상의_별도_임의_문자열
AUTH_ISSUER=hohyeon.dev
AUTH_AUDIENCE=hohyeon.dev-admin
APP_ORIGIN=http://localhost:3000
SITE_URL=http://localhost:3000
```

`.env.setup.local`에는 DB와 애플리케이션 계정을 처음 만드는 동안만 필요한 관리자 계정을 넣습니다.

```dotenv
DATABASE_ADMIN_USER=root
DATABASE_ADMIN_PASSWORD=MariaDB_root_비밀번호
```

중요한 원칙:

- `DATABASE_PASSWORD`, `AUTH_SECRET`, MariaDB root 비밀번호는 모두 서로 다른 값이어야 합니다.
- 운영의 `APP_ORIGIN`은 `https://hohyeon.dev`처럼 정확한 origin이어야 하며 마지막 `/`는 쓰지 않습니다.
- 운영의 `SITE_URL`도 `https://hohyeon.dev`로 설정합니다. canonical, sitemap, Open Graph와 구조화 데이터의 절대 주소에 사용됩니다.
- `AUTH_SECRET`은 최소 32바이트의 예측 불가능한 값이어야 합니다.
- `.env.local`, `.env.setup.local`, `.env.mariadb`는 Git에 커밋하지 않습니다.
- 브라우저에 공개해도 되는 값이 아니면 `NEXT_PUBLIC_` 접두사를 붙이지 않습니다.

임의 secret은 다음처럼 만들 수 있습니다.

```bash
openssl rand -base64 48
```

## 4. DB 스키마와 파일 원본 반영

DB 설정과 파일 기반 콘텐츠 반영은 다음 명령 하나만 사용합니다.

```bash
npm run db:setup
```

`db:setup`은 DB와 `hohyeon_app` 계정을 만들고 [database/schema.sql](database/schema.sql)을 적용한 다음, 494개 강좌와 개발 노트 1,023편의 원본을 먼저 검사합니다. 강좌는 필수 설명·고유 ID·제목·섹션 순서·JavaScript·JSX 문법을 확인하고, `try-with-resources`, `finally`, `watchEffect`, `reduce`, `rollback` 등 설명에서 약속한 개념이 코드에 실제로 있는지 대조합니다. 프레임워크 강좌는 코드의 버튼이 결과에도 있는지, 결과 본문에 소스 코드 조각이 잘못 노출되지 않는지도 검사합니다.

개발 노트는 2023.08.13~2026.08.16 범위 안에서 게시물이 없는 날과 여러 편인 날이 함께 있는지, 카테고리가 지나치게 균등하지 않은지, slug·제목·본문이 중복되지 않는지 검사합니다. 381개 주제와 [data/note-topic-facts.ts](data/note-topic-facts.ts)의 핵심 사실이 정확히 맞는지, 한 편이 3개 핵심 절 안에서 주제에 필요한 내용만 다루는지 확인합니다. 예시·표·코드가 없거나 허용된 공식 문서가 아닌 출처를 사용해도 검사에 실패합니다. 문장 부호 없이 한국어 문장과 영문 용어가 붙는 경우와 `Server Component`, `@Transactional self-invocation`, `SELECT *`, `write()`의 어색한 대체 표기도 차단합니다. `Benchmark` 글 24편은 동일한 결과 계약, 제목과 같은 비교 후보·재현 코드, runtime에 맞는 반복 측정과 통계 해석이 빠지면 실패합니다. Git bisect 네 편은 `good`·`bad`·`run`·종료 코드 `125`·`reset`과 첫 bad 후보 재검증을 별도로 검사하고, PostgreSQL `SELECT *` 네 편은 index-only scan, visibility map, `SERIALIZE`와 실제 client network 비용의 구분을 검사합니다. Java `OutOfMemoryError` 네 편은 Oracle Java 26 문서에 맞춰 detail message, heap·native memory와 thread 생성 resource를 구분합니다. 새로 작성한 Next.js `useLinkStatus`, PostgreSQL `NULLS NOT DISTINCT`, HTML Popover API 글도 공식 동작 경계와 예제 코드가 빠지지 않는지 별도로 검사합니다. 검사가 통과하면 한 트랜잭션에서 다음처럼 동작합니다.

- 강좌와 개발 노트가 없으면 파일 원본을 입력합니다.
- 기존 값이 있으면 공개 카테고리·섹션·강좌와 개발 노트를 모두 삭제하고 파일 원본으로 다시 입력합니다.
- 강좌를 삭제할 때 외래 키 규칙에 따라 기존 정정 제보도 함께 삭제됩니다.
- 관리자 계정, 로그인 제한 기록과 관리자 감사 로그는 삭제하지 않습니다.

관리자 화면에서 수정하거나 새로 만든 강좌·개발 노트도 교체 대상입니다. 기존 콘텐츠와 정정 제보를 보존해야 한다면 실행 전에 반드시 DB 전체를 백업합니다.

```bash
docker exec mariadb mariadb-dump -u root -p --single-transaction hohyeon_dev > hohyeon_dev-backup.sql
npm run db:setup
```

완료 후 root 정보가 들어 있는 `.env.setup.local`은 서버에서 삭제하거나 안전한 비밀 저장소로 옮깁니다. 웹 컨테이너에는 절대 전달하지 않습니다.

```bash
rm .env.setup.local
```

## 5. 관리자 계정 생성

관리자 비밀번호는 12자 이상 128자 이하입니다. zsh에서는 다음처럼 입력하면 셸 기록에 평문 비밀번호가 남지 않습니다.

```bash
read -s "ADMIN_PASSWORD?관리자 비밀번호: "
echo
export ADMIN_EMAIL="admin@hohyeon.dev" ADMIN_PASSWORD
npm run admin:create
unset ADMIN_PASSWORD
```

Bash에서는 다음 입력 방식을 사용합니다.

```bash
read -rsp "관리자 비밀번호: " ADMIN_PASSWORD
echo
export ADMIN_EMAIL="admin@hohyeon.dev" ADMIN_PASSWORD
npm run admin:create
unset ADMIN_PASSWORD
```

같은 이메일로 다시 실행하면 비밀번호가 갱신되고 기존 로그인 token이 무효화됩니다.

## 6. 개발 서버 실행

```bash
npm run dev
```

주요 주소:

| 주소 | 설명 |
| --- | --- |
| `http://localhost:3000` | 홈 |
| `http://localhost:3000/learn` | 강좌와 실습실 |
| `http://localhost:3000/notes` | 통합 개발 노트 |
| `http://localhost:3000/admin/login` | 관리자 로그인 |
| `http://localhost:3000/api/health` | 컨테이너 health check |

기존 `/troubleshooting` 주소는 `/notes`로 영구 이동합니다. 이전 상세 주소도 대응하는 개발노트 주소로 이동합니다.

## 웹 표준, 접근성과 SEO

- 문서 언어, 한 페이지 하나의 주 제목, `header`·`nav`·`main`·`article`·`time` 등 의미에 맞는 HTML을 사용합니다.
- 본문 건너뛰기 링크, 키보드 포커스 표시, 44px 조작 영역, 작은 화면 drawer 포커스 관리, `Esc` 닫기와 움직임 줄이기 설정을 지원합니다.
- 페이지마다 고유한 title, description, canonical, Open Graph와 Twitter 메타데이터를 생성합니다. 공유 이미지는 원본의 안경 없는 흰색 태비 고양이와 사이트 설명을 함께 보여 주며, versioned filename을 사용해 메신저의 이전 이미지 cache와 구분합니다. 홈처럼 개별 title을 생략한 route는 metadata helper가 `title: undefined`를 반환하지 않고 root layout의 기본 title을 상속합니다.
- 홈은 `WebSite`·`WebPage`, 개발 노트 목록은 `CollectionPage`·`ItemList`, 상세는 `BlogPosting` JSON-LD를 제공합니다.
- `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`를 Next.js metadata route로 생성하고, 공유 이미지는 `public/opengraph-cat-original-v3.png`에서 제공합니다.
- `/admin`과 `/api`는 robots와 관리자 layout의 `noindex` 정책으로 검색 대상에서 제외합니다.
- 개발 노트 sitemap의 `lastModified`는 DB의 실제 `updated_at`을 사용합니다.

SEO는 기술 점수만으로 검색 순위를 보장하지 않습니다. 공개 글은 검색어 반복이나 분량 채우기보다 독자의 문제를 실제로 해결하는 정확성, 독창적인 경험, 명확한 작성 주체와 지속적인 갱신을 우선합니다. 대량 생성 원본은 사람이 사실·코드·중복도를 검토한 뒤 `is_published`를 켜며, 검색 노출만을 목적으로 비슷한 문서를 대량 공개하지 않습니다.

운영 배포 후 확인할 주소:

```text
https://hohyeon.dev/robots.txt
https://hohyeon.dev/sitemap.xml
https://hohyeon.dev/manifest.webmanifest
https://hohyeon.dev/opengraph-cat-original-v3.png
```

카카오톡 같은 메신저는 한번 수집한 공유 이미지를 일정 시간 보관할 수 있습니다. 이미지를 교체할 때는 파일명과 `SHARE_IMAGE_PATH`의 version을 함께 올리고, 배포된 HTML의 `og:image`가 새 절대 주소를 가리키는지 확인합니다.

Google Search Console과 Bing Webmaster Tools에 사이트 소유권을 확인하고 sitemap을 각각 제출합니다. 배포 전후 Lighthouse만 보지 말고 키보드만으로 탐색, 200% 확대, 화면 읽기 프로그램의 제목·랜드마크·팝업 흐름도 함께 확인합니다.

## 프로젝트 구조

```text
app/
  api/                     관리자, 강좌 제보, health API
  admin/                   인증이 필요한 관리자 화면
  learn/                   공개 강좌 화면
  notes/                   통합 개발 노트 목록과 상세
  troubleshooting/         기존 주소 호환용 redirect
components/
  learning-studio.tsx      강좌 탐색, 편집기, 실행기, 결과 화면
  admin-dashboard.tsx      관리자 전체 작업 공간
  admin-article-studio.tsx 개발 노트 마크다운 편집기
  notes-index.tsx          개발 노트 공개 목록
data/
  lessons.ts               전체 강좌 데이터 조합 진입점
  *-lessons.ts             언어·프레임워크별 강좌 원본
  note-topic-facts.ts      개발 노트 381개 주제별 핵심 기술 사실
  yearly-articles.ts       2023.08.13~2026.08.16 개발 노트 1,023편
database/
  schema.sql               MariaDB 스키마
lib/
  auth.ts                  로그인, JWT 발급·검증, 잠금 정책
  catalog.ts               DB 강좌 조회, 포맷, 공개 캐시
  articles.ts              개발 노트 DB 조회와 공개 캐시
  lesson-runtime.ts        카테고리 실행 환경 타입
public/
  mascot-study-hero.webp   고양이 캐릭터 기반 홈 히어로 최적화 이미지
  mascot-poses.webp        사용자가 제공한 고양이 5가지 포즈의 웹용 이미지
  *runner*                 Python, Java, SQL Web Worker 실행기
scripts/
  db-setup.ts              DB·계정·스키마 생성과 파일 콘텐츠 전체 교체
deploy/
  nginx-hohyeon.conf       Nginx reverse proxy와 hash 정적 자산 캐시
  compose.production.yml   GHCR 이미지 기반 운영 Compose
  deploy.sh                health check와 rollback을 포함한 서버 배포
.github/workflows/
  ci-cd.yml                main CI/CD workflow
```

## 데이터 흐름

### 공개 강좌

1. `data/*-lessons.ts`에 초기 강좌 원본이 있습니다.
2. `npm run db:setup`이 원본을 검사한 뒤 기존 강좌 카탈로그를 파일 내용으로 전체 교체합니다.
3. `lib/catalog.ts`가 공개 카테고리, 섹션과 강좌를 조회합니다.
4. `/learn` 첫 응답에는 카테고리 메타데이터만 포함하고, 브라우저가 선택한 탭의 강좌만 `/api/learning/categories/[slug]`에서 요청합니다.
5. 첫 강좌를 기다리는 동안 실제 작업 공간과 같은 스켈레톤으로 높이와 열 너비를 유지합니다. 다른 탭을 처음 열 때는 현재 설명과 실습실을 지우지 않고, 160ms 이상 걸릴 때만 작은 진행 표시를 띄운 뒤 응답이 끝나면 새 강좌로 한 번에 바꿉니다.
6. 이미 연 탭은 클라이언트에서 재사용합니다. `/learn`을 나갔다 돌아와도 같은 browser tab에서는 성공한 카테고리 응답을 최대 5분 재사용하며, 관리자 변경 storage event와 실패한 요청은 즉시 client cache에서 제거합니다. 운영 server에서는 카테고리와 탭별 강좌 응답을 `unstable_cache`가 60분 캐시하고 관리자 변경 시 같은 tag를 즉시 무효화합니다.
7. `LearningStudio`가 선택한 카테고리의 runtime에 따라 편집기와 실행기를 결정합니다.

실행 중 공개 화면의 데이터는 MariaDB가 기준입니다. 다만 `npm run db:setup`을 실행하면 관리자에서 수정한 내용까지 지우고 `data/*-lessons.ts`를 기준으로 다시 만듭니다. 파일 원본을 DB에 반영하는 별도 강좌 동기화 명령은 만들지 않습니다.

### 개발 노트

1. `data/yearly-articles.ts`가 2023.08.13~2026.08.16 범위의 통합 개발 노트 1,023편을 생성합니다. 공식 문서를 다시 확인해 직접 작성한 글은 23편입니다. 2026.08.13~2026.08.15에는 날짜별 5편, 2026.08.16에는 서로 다른 분야의 글 3편이 있습니다.
2. 전체 기간 중 584일에 글이 있고 516일은 비어 있습니다. 299일에는 여러 편이 함께 게시되며, 하루 최대 5편입니다.
3. 고정 seed로 기술 분야와 게시일을 섞기 때문에 실행할 때마다 값이 달라지지 않으면서도 카테고리별 글 수는 25~61편으로 자연스럽게 다릅니다. 23개 분야의 381개 주제는 적어도 한 번 다루고, 같은 주제의 추가 글은 개념·진단·실습·검증 중 서로 다른 질문을 답합니다.
4. 모든 글은 문제를 이해하고 원인을 확인한 뒤 해결·검증으로 이어지는 3개 핵심 절로 제한합니다. 주제에 따라 heading은 자연스럽게 바꾸며 표, 짧은 예시 또는 실행 가능한 코드를 포함합니다. 출처는 제품·언어·framework의 공식 문서만 사용하고, 표준 기술 용어는 의미를 억지로 번역하지 않습니다.
5. 381개 주제에는 공통 문구와 별개인 핵심 기술 사실이 하나씩 있습니다. 성능 비교 24편은 고정된 승자를 선언하지 않으며 JavaScript는 `performance.now()`, Python은 `timeit`·`tracemalloc`, Java는 JMH, MariaDB는 `ANALYZE FORMAT=JSON`, PostgreSQL은 `EXPLAIN (ANALYZE, BUFFERS, SERIALIZE)`, React·Vue는 공식 profiler를 질문에 맞게 사용합니다.
6. 본문에는 생성일·검토일·편성일 같은 내부 메타 문구를 넣지 않습니다.
7. `npm run db:setup`이 날짜 분포·중복·제목-주제 일치·3개 핵심 절·예시·공식 출처와 성능 측정 계약을 검사한 뒤 DB의 기존 글을 같은 트랜잭션 안에서 모두 삭제하고 1,023편을 다시 입력합니다.
8. 관리자는 이후 마크다운 편집기에서 개별 글을 수정할 수 있습니다.
9. 공개 목록과 상세는 `lib/articles.ts`의 60분 캐시를 사용하고 관리자 저장 시 즉시 무효화합니다.

새 글을 추가할 때는 기존 글의 날짜와 slug를 유지하고, 겹치지 않는 주제·관점과 자연스러운 게시일을 명시적으로 추가합니다.

강좌 감사와 개발 노트 교체를 위한 별도 npm 명령은 두지 않습니다. 원본 검사와 전체 교체는 `db:setup` 안에서 함께 처리하며, 어느 단계에서든 실패하면 강좌와 개발 노트 변경을 모두 rollback합니다.

## 실습 실행 환경과 제한

| runtime | 대상 | 실행 방식 | 주요 제한 |
| --- | --- | --- | --- |
| `web` | HTML, CSS, JavaScript | sandboxed iframe | 브라우저 격리 |
| `python` | Python | Pyodide Web Worker | 코드 20,000자, 실행 3초, 출력 64KB |
| `java` | Java | CheerpJ Worker, OpenJDK 8 compiler | 코드 20,000자, 실행 3초, 출력 64KB |
| `sql` | SQL | sql.js SQLite WASM Worker | 코드 20,000자, 실행 3초, 최대 200행 |
| `static` | React, Vue, Next.js, Nuxt.js, NestJS | 저장된 코드와 브라우저용 상호작용 결과 | 방문자 빌드·설치 없음, 버튼·폼·입력 상태는 격리 iframe에서 재현 |
| `none` | 설명 전용 강좌 | 실행기 없음 | 해당 없음 |

Python, Java, SQL은 무한 반복이나 과도한 작업이 감지되면 Worker를 종료합니다. Worker 격리는 브라우저 탭의 자원 사용을 제한하는 방어선이며, 임의 사용자 코드를 서버 프로세스에서 실행하지 않습니다.

Python, Java, SQL 런타임은 외부 CDN 자산을 불러옵니다. 운영 CSP, 방화벽 또는 CDN 장애가 있으면 실행 환경 시작이 실패할 수 있습니다. 관련 허용 출처는 [next.config.ts](next.config.ts)에 있습니다.

## 관리자 보안

- 비밀번호는 Node.js `scrypt`로 salt와 함께 저장합니다.
- JWT 유효시간은 30분입니다.
- token은 JavaScript에서 읽을 수 없는 HttpOnly 쿠키에 저장합니다.
- 운영 HTTPS에서는 `Secure`, `SameSite=Strict`, `__Host-` 쿠키 규칙을 사용합니다.
- 관리자 계정은 5회 실패 시 15분 잠깁니다.
- IP 단위 로그인 실패도 제한합니다.
- 쓰기 API는 JWT 인증과 same-origin 검사를 모두 수행합니다.
- 관리자 변경 이력은 `admin_audit_logs`에 기록합니다.
- 강좌 제보자의 IP는 원문 대신 `AUTH_SECRET`을 pepper로 사용한 hash로 저장합니다.

Nginx나 load balancer 뒤에서는 `Host`, `X-Real-IP`, `X-Forwarded-For`, `X-Forwarded-Proto`가 정확히 전달되어야 합니다. 신뢰하지 않는 외부 사용자가 이 헤더를 직접 주입할 수 없도록 프록시 경계를 구성합니다.

## 자주 사용하는 명령

| 명령 | 역할 | 데이터 영향 |
| --- | --- | --- |
| `npm run dev` | 개발 서버 실행 | 없음 |
| `npm run lint` | ESLint 검사 | 없음 |
| `npm run typecheck` | 엄격한 TypeScript 검사 | 없음 |
| `npm run build` | 생성물 정리 후 프로덕션 빌드 | `.next` 재생성 |
| `npm run start` | 빌드 결과 실행 | 없음 |
| `npm run db:setup` | DB·계정·스키마 적용, 강좌 검사, 강좌·개발 노트 전체 교체 | **기존 콘텐츠와 강좌 정정 제보 삭제 후 재입력** |
| `npm run admin:create` | 관리자 생성 또는 비밀번호 갱신 | 관리자 계정 변경 |

코드 변경 후 기본 검증 순서는 다음과 같습니다.

```bash
npm run lint
npm run typecheck
npm run build
```

## Docker로 웹 앱 실행

[docker-compose.yml](docker-compose.yml)은 Next.js만 컨테이너로 실행하고 호스트의 MariaDB에 연결하는 현재 서버 구성을 기준으로 합니다.

```bash
docker compose up --detach --build
docker compose ps
docker compose logs --tail 100 web
curl --fail http://127.0.0.1:3000/api/health
```

- 호스트에는 `127.0.0.1:${WEB_PORT:-3000}`으로만 공개합니다.
- Compose가 컨테이너 내부의 `DATABASE_HOST`를 `host.docker.internal`로 덮어씁니다.
- Linux에서는 `extra_hosts`의 `host-gateway`가 Docker host 접근을 제공합니다.
- 컨테이너는 root가 아닌 `nextjs` 사용자로 실행합니다.
- production 이미지는 Next.js standalone 결과만 포함합니다.

## GitHub Actions production 배포

`main` 브랜치의 변경을 검사하고 컨테이너 이미지로 만든 뒤 `sjw@lotto.ranpick.com` 서버에 배포하는 절차입니다.

배포 흐름:

1. Pull request와 `main` push에서 `npm ci`, typecheck, lint, production build를 실행합니다.
2. `main` 검사 성공 후 `linux/amd64` 이미지를 만들고 commit SHA와 `latest` 태그로 GHCR에 게시합니다.
3. GitHub의 `production` environment를 통과한 작업만 서버에 접속합니다.
4. 서버는 commit SHA 이미지로 컨테이너를 교체하고 `/api/health`를 최대 120초 확인합니다.
5. health check가 실패하면 직전에 실행하던 이미지로 자동 복구합니다.

배포는 DB schema와 데이터를 자동으로 변경하지 않습니다. `db:setup`은 백업과 별도 검증 후 수동으로 실행합니다.

### 1. 서버 상태 확인

서버에 접속해 Docker Compose v2와 CPU 아키텍처를 확인합니다.

```bash
ssh sjw@lotto.ranpick.com
docker version
docker compose version
docker ps
uname -m
```

`uname -m`은 현재 workflow 기준으로 `x86_64`여야 합니다. `sjw`가 Docker를 실행할 권한이 없다면 다음 명령 후 SSH에서 완전히 나갔다가 다시 접속합니다. Docker 그룹은 사실상 root 권한이므로 `sjw` 계정과 SSH key를 강하게 보호해야 합니다.

```bash
sudo usermod -aG docker sjw
exit
```

Ubuntu 18.04는 일반 보안 지원이 끝난 버전입니다. Ubuntu Pro ESM을 사용 중인지 확인하고, 별도 점검 시간과 전체 백업을 확보한 뒤 지원되는 LTS로 순차 업그레이드하는 작업을 CI/CD와 별도로 계획합니다.

### 2. 운영 환경변수 준비

서버에 배포 디렉터리와 운영 환경 파일을 한 번만 만듭니다.

```bash
mkdir -p /home/sjw/hohyeon
install -m 600 /dev/null /home/sjw/hohyeon/.env.production
nano /home/sjw/hohyeon/.env.production
```

파일에는 애플리케이션 전용 DB 계정만 입력합니다. MariaDB root 계정은 사용하지 않습니다.

```dotenv
DATABASE_PORT=3306
DATABASE_NAME=hohyeon_dev
DATABASE_USER=hohyeon_app
DATABASE_PASSWORD=충분히_긴_애플리케이션_전용_비밀번호

AUTH_SECRET=32바이트_이상의_예측하기_어려운_문자열
AUTH_ISSUER=hohyeon.dev
AUTH_AUDIENCE=hohyeon.dev-admin
APP_ORIGIN=https://hohyeon.dev
SITE_URL=https://hohyeon.dev
```

`DATABASE_HOST`는 production Compose가 `host.docker.internal`로 지정합니다. MariaDB 3306은 인터넷에 공개하면 안 됩니다. 호스트 MariaDB를 사용한다면 Docker bridge에서만 접근할 수 있게 DB bind와 방화벽을 확인합니다.

```bash
sudo ss -ltnp | grep 3306
sudo ufw status verbose
```

### 3. GitHub Actions 전용 SSH key

개발 Mac에서 배포 전용 key를 만듭니다. 기존 개인 SSH key를 GitHub에 등록하지 않습니다.

```bash
ssh-keygen -t ed25519 -C "github-actions-hohyeon" -f ~/.ssh/hohyeon_actions
ssh-copy-id -i ~/.ssh/hohyeon_actions.pub sjw@lotto.ranpick.com
```

서버의 `/home/sjw/.ssh/authorized_keys`와 권한을 확인합니다.

```bash
ssh sjw@lotto.ranpick.com
chmod 700 ~/.ssh
chmod 600 ~/.ssh/authorized_keys
exit
```

서버에서 SSH host key 지문을 확인한 다음, Mac에서 얻은 값과 반드시 비교합니다.

```bash
# 서버에서 실행
sudo ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub

# Mac에서 실행
ssh-keyscan -t ed25519 lotto.ranpick.com | ssh-keygen -lf -
```

두 지문이 같을 때만 known_hosts 파일을 만듭니다.

```bash
ssh-keyscan -H -t ed25519 lotto.ranpick.com > ~/.ssh/hohyeon_actions_known_hosts
```

### 4. GitHub production environment와 secrets

GitHub 저장소 `sonhohyeon-company/hohyeon_dev`에서 다음을 설정합니다.

1. `Settings → Environments → New environment`에서 `production`을 만듭니다.
2. Deployment branches는 `main`만 허용합니다.
3. 가능하면 Required reviewers를 켜서 배포 전 승인을 받습니다.
4. `production` environment secrets에 아래 두 값을 등록합니다.

| Secret | 값 |
| --- | --- |
| `DEPLOY_SSH_KEY` | `~/.ssh/hohyeon_actions` 개인키 전체 내용 |
| `DEPLOY_KNOWN_HOSTS` | `~/.ssh/hohyeon_actions_known_hosts` 전체 내용 |

GitHub CLI가 로그인되어 있다면 다음 명령으로 등록할 수 있습니다.

```bash
gh secret set DEPLOY_SSH_KEY --env production < ~/.ssh/hohyeon_actions
gh secret set DEPLOY_KNOWN_HOSTS --env production < ~/.ssh/hohyeon_actions_known_hosts
```

GHCR 게시와 서버의 일회성 이미지 pull 로그인에는 GitHub가 자동 발급하는 짧은 수명의 `GITHUB_TOKEN`을 사용합니다. 별도 장기 PAT는 필요하지 않습니다.

### 5. main 보호 규칙

`Settings → Rules → Rulesets`에서 `main`을 대상으로 다음 규칙을 권장합니다.

- pull request를 통해서만 변경
- merge 전에 `Quality` status check 필수
- force push와 branch 삭제 금지
- workflow 파일 변경도 리뷰 후 merge

혼자 운영해도 기능 작업은 branch에서 진행하고 pull request의 `Quality` 성공 후 merge하는 편이 안전합니다.

### 6. Nginx와 TLS 한 번만 적용

먼저 `sudo nginx -T`로 현재 `hohyeon.dev`와 기존 서비스의 server block을 확인합니다. [deploy/nginx-hohyeon.conf](deploy/nginx-hohyeon.conf)는 HTTP 기준 템플릿이며 다음 정책을 사용합니다.

- `/api/`, `/admin`은 캐시하지 않음
- `/_next/static/`은 content hash가 있으므로 장기 캐시
- 공개 HTML은 Nginx에서 캐시하지 않고 Next.js cache와 revalidation 사용
- Next.js는 호스트 loopback `127.0.0.1:3000`에서만 수신

이미 HTTPS 인증서와 443 server block이 있다면 파일 전체를 교체하지 말고 기존 인증서 설정을 보존한 채 location과 cache 정책만 병합해야 합니다.

아직 `hohyeon.dev` server block과 TLS가 없는 첫 설정이라면 로컬에서 Nginx 설정을 서버로 전송합니다.

```bash
scp deploy/nginx-hohyeon.conf sjw@lotto.ranpick.com:/tmp/nginx-hohyeon.conf
ssh sjw@lotto.ranpick.com
sudo cp -a /etc/nginx /etc/nginx.backup-before-hohyeon
sudo install -m 644 /tmp/nginx-hohyeon.conf /etc/nginx/sites-available/hohyeon
sudo ln -sfn /etc/nginx/sites-available/hohyeon /etc/nginx/sites-enabled/hohyeon
sudo nginx -t
sudo systemctl reload nginx
```

설정 변경 후에는 항상 `sudo nginx -t`로 검사하고 `sudo systemctl reload nginx`로 반영합니다.

TLS가 아직 없다면 Certbot 등으로 `hohyeon.dev`와 `www.hohyeon.dev` 인증서를 발급하고 HTTP를 HTTPS로 이동시킵니다. 실제 인증서 경로를 Certbot이 관리하므로 저장소에 인증서나 개인키를 넣지 않습니다. 운영 환경에서는 TLS 적용 후 서버 `.env.production`의 `APP_ORIGIN=https://hohyeon.dev`를 확인합니다.

### 7. 첫 배포

설정 파일을 commit하고 `main`에 push하면 자동 배포됩니다. GitHub의 `Actions → CI and production deployment`에서 진행 상태를 확인합니다. `workflow_dispatch`로 같은 `main` commit을 수동 재배포할 수도 있습니다.

첫 자동 배포는 기존 `hohyeon-web` 컨테이너가 예전 Compose 프로젝트에서 생성됐는지 확인하고, 새 이미지를 먼저 받은 뒤 컨테이너를 전환합니다. DB 컨테이너와 데이터는 건드리지 않습니다.

production 컨테이너는 `HOSTNAME=0.0.0.0`으로 Next.js standalone 서버를 모든 컨테이너 인터페이스에 바인딩합니다. 이 설정을 제거하면 Docker가 자동으로 넣은 컨테이너 hostname에만 서버가 바인딩되어 `127.0.0.1:3000` health check가 실패할 수 있습니다.

배포 후 서버와 외부에서 확인합니다.

```bash
ssh sjw@lotto.ranpick.com
cd /home/sjw/hohyeon
HOHYEON_IMAGE_REF="$(docker inspect --format '{{.Config.Image}}' hohyeon-web)" \
  docker compose -f compose.production.yml ps
docker logs --tail 100 hohyeon-web
curl --fail http://127.0.0.1:3000/api/health
curl --fail https://hohyeon.dev/api/health
```

### 운영 배포 주의사항

- workflow는 DB migration, `db:setup`과 관리자 계정 생성을 실행하지 않습니다.
- 서버의 `.env.production`, SSH private key와 DB backup을 Git에 commit하지 않습니다.
- `latest`는 사람이 확인하기 위한 태그이고 실제 배포와 rollback은 immutable commit SHA 태그를 사용합니다.
- production deploy는 concurrency group으로 한 번에 하나만 실행합니다.
- 자동 rollback은 애플리케이션 health check 실패만 처리합니다. DB schema 호환성이나 사용자 기능 회귀는 별도 smoke/E2E test가 필요합니다.
- 이미지가 계속 쌓이면 GHCR retention 정책을 추가하되 현재 실행 이미지와 최근 rollback 이미지는 보존합니다.

## 캐시와 변경 반영

- 개발 모드의 강좌 카테고리와 선택한 탭의 강좌는 요청마다 DB에서 읽습니다. `/learn`은 전체 강좌 본문과 코드를 첫 응답에 넣지 않습니다.
- 공통 header는 현재 route를 제외한 홈·배우기·개발 노트 두 곳만 full prefetch합니다. 공개 메뉴 수가 세 개로 제한되어 있어 작은 고정 비용으로 다음 route의 RSC를 준비하며, 긴 목록 전체에는 같은 정책을 적용하지 않습니다.
- `/notes`는 분류별 개수와 현재 페이지의 요약 20개를 두 DB query로 병렬 조회하고, 전체·분류별 글 수는 이미 받은 분류 집계에서 계산해 중복 `COUNT`를 실행하지 않습니다. 목록·분류·페이지 링크는 automatic viewport prefetch를 끄고 hover·focus나 touch가 아닌 pointer intent가 발생한 한 링크만 `router.prefetch()`로 즉시 준비합니다. touch event에서는 prefetch하지 않으므로 모바일 스크롤만으로 상세 RSC 요청을 만들지 않으며, 실제 상세 화면은 slug에 해당하는 본문 한 편만 읽습니다. sitemap은 본문이 없는 색인 정보만 사용합니다.
- 홈의 최근 글 조회는 `<Suspense>` 경계 안에서 실행해 DB 응답을 기다리는 동안 히어로·주요 버튼·학습 경로를 먼저 보냅니다. fallback은 실제 최근 글 카드와 같은 3열·모바일 1열 자리를 예약해 layout shift를 줄입니다.
- 운영 공개 강좌와 개발 노트 데이터는 서버 캐시를 최대 60분 사용합니다. 홈·배우기·개발 노트 목록은 동적 RSC로 렌더링하지만 `/notes/[slug]` 상세는 첫 방문에 생성한 HTML·RSC를 60분간 ISR로 재사용합니다. 관리자 변경 시 `blog-articles` tag와 `/notes/[slug]` page pattern을 함께 무효화하므로 다음 상세 요청부터 최신 본문과 metadata를 생성합니다.
- 관리자 API가 저장에 성공하면 관련 cache tag와 공개 경로를 즉시 무효화합니다.
- Nginx는 build hash가 있는 `/_next/static/`만 장기 캐시하며 공개 HTML의 cache와 revalidation은 Next.js가 담당합니다.
- `/api/`와 `/admin`에는 사용자별 데이터가 있으므로 공유 cache를 적용하면 안 됩니다.

## 알려진 운영 주의사항

- `database/schema.sql`의 `blog_articles.kind`에는 이전 오류해결 데이터 호환을 위해 `troubleshooting` enum이 남아 있지만 현재 애플리케이션은 `notes`만 생성하고 표시합니다.
- `/troubleshooting` route는 삭제하지 않고 기존 검색 결과와 북마크를 위해 redirect로 유지합니다.
- 개발 모드 왼쪽 아래의 검은 `N`은 Next.js 개발 도구이며 운영 빌드에는 표시되지 않습니다.
- 브라우저 런타임의 최초 다운로드는 네트워크 상태에 따라 느릴 수 있습니다.
- 자동화된 브라우저 E2E 테스트는 아직 없습니다. 핵심 UI 변경은 데스크톱과 작은 화면에서 수동 확인이 필요합니다.

외부 런타임 고지는 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)를 참고하세요.
