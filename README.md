# hohyeon.dev

`hohyeon.dev`는 설명을 읽고 코드를 직접 바꿔 실행할 수 있는 개발 학습 사이트입니다. 공개 화면은 **홈**, **배우기**, **개발 노트**로 구성되며, 강좌와 개발 노트는 MariaDB에서 불러옵니다. 관리자는 로그인 후 카테고리·섹션·강좌·개발 노트·정정 제보를 관리할 수 있습니다.

개발 노트는 오류해결을 별도 메뉴로 나누지 않습니다. 한 글 안에서 문제 상황, 증거 수집, 원인 분석, 해결 과정, 설계 판단, 성능 비교, 검증과 재발 방지를 함께 다룹니다.

글은 자연스러운 표준어와 부드러운 존댓말로 작성합니다. 어려운 개념도 짧고 명확한 문장으로 풀어 쓰며, 옆자리 개발자가 차분하게 경험을 설명해주는 듯한 편안한 분위기를 지향합니다.

## 주요 기능

- HTML, CSS, JavaScript 코드를 Monaco Editor에서 수정하고 격리된 `iframe`에서 즉시 확인
- Python을 Pyodide 기반 Web Worker에서 실제 실행
- Java를 CheerpJ WebAssembly JVM과 브라우저 Worker에서 컴파일·실행
- SQL을 `sql.js` SQLite WebAssembly Worker에서 실행
- React, Vue, Next.js, Nuxt.js, NestJS는 사용자 브라우저에서 의존성을 설치하지 않고 저장된 코드와 정적 결과를 즉시 표시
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

## 4. DB 스키마와 초기 데이터 생성

다음 명령은 DB와 `hohyeon_app` 계정을 만들고 [database/schema.sql](database/schema.sql)을 적용합니다. 강좌나 개발 노트 테이블이 비어 있을 때만 파일 기반 초기 데이터를 넣습니다.

```bash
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
- 페이지마다 고유한 title, description, canonical, Open Graph와 Twitter 메타데이터를 생성합니다.
- 홈은 `WebSite`·`WebPage`, 개발 노트 목록은 `CollectionPage`·`ItemList`, 상세는 `BlogPosting` JSON-LD를 제공합니다.
- `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, `/opengraph-image`를 Next.js metadata route로 생성합니다.
- `/admin`과 `/api`는 robots와 관리자 layout의 `noindex` 정책으로 검색 대상에서 제외합니다.
- 개발 노트 sitemap의 `lastModified`는 DB의 실제 `updated_at`을 사용합니다.

SEO는 기술 점수만으로 검색 순위를 보장하지 않습니다. 공개 글은 검색어 반복이나 분량 채우기보다 독자의 문제를 실제로 해결하는 정확성, 독창적인 경험, 명확한 작성 주체와 지속적인 갱신을 우선합니다. 대량 생성 원본은 사람이 사실·코드·중복도를 검토한 뒤 `is_published`를 켜며, 검색 노출만을 목적으로 비슷한 문서를 대량 공개하지 않습니다.

운영 배포 후 확인할 주소:

```text
https://hohyeon.dev/robots.txt
https://hohyeon.dev/sitemap.xml
https://hohyeon.dev/manifest.webmanifest
https://hohyeon.dev/opengraph-image
```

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
  yearly-articles.ts       2025.08.08~2026.08.07 개발 노트 365편
database/
  schema.sql               MariaDB 스키마
lib/
  auth.ts                  로그인, JWT 발급·검증, 잠금 정책
  catalog.ts               DB 강좌 조회, 포맷, 공개 캐시
  articles.ts              개발 노트 DB 조회와 공개 캐시
  lesson-runtime.ts        카테고리 실행 환경 타입
public/
  *runner*                 Python, Java, SQL Web Worker 실행기
scripts/
  db-setup.ts              DB·계정·스키마·최초 데이터 생성
  sync-lessons.ts          파일 강좌를 DB에 upsert
  sync-articles.ts         DB 글 전체를 개발 노트 365편으로 교체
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
2. `npm run db:setup` 또는 `npm run lessons:sync`가 MariaDB에 반영합니다.
3. `lib/catalog.ts`가 공개 카테고리, 섹션과 강좌를 조회합니다.
4. 운영에서는 `unstable_cache`가 60분 캐시하고 관리자 변경 시 tag를 즉시 무효화합니다.
5. `LearningStudio`가 선택한 카테고리의 runtime에 따라 편집기와 실행기를 결정합니다.

관리자에서 수정한 DB 내용이 실제 공개 데이터입니다. 파일 데이터는 초기화와 대량 동기화의 원본이므로, `lessons:sync`를 다시 실행하면 같은 제목의 관리자 수정 내용이 파일 내용으로 갱신될 수 있습니다.

### 개발 노트

1. `data/yearly-articles.ts`가 하루 간격의 통합 개발 노트 365편을 생성합니다.
2. `npm run articles:sync`가 DB의 기존 글을 트랜잭션 안에서 모두 삭제하고 365편을 다시 입력합니다.
3. 관리자는 이후 마크다운 편집기에서 개별 글을 수정할 수 있습니다.
4. 공개 목록과 상세는 `lib/articles.ts`의 60분 캐시를 사용하고 관리자 저장 시 즉시 무효화합니다.

`articles:sync`는 파괴적인 전체 교체 명령입니다. 관리자에서 직접 수정한 글을 보존해야 한다면 실행 전에 반드시 백업합니다.

```bash
docker exec mariadb mariadb-dump -u root -p --single-transaction hohyeon_dev > hohyeon_dev-backup.sql
npm run articles:sync
```

## 실습 실행 환경과 제한

| runtime | 대상 | 실행 방식 | 주요 제한 |
| --- | --- | --- | --- |
| `web` | HTML, CSS, JavaScript | sandboxed iframe | 브라우저 격리 |
| `python` | Python | Pyodide Web Worker | 코드 20,000자, 실행 3초, 출력 64KB |
| `java` | Java | CheerpJ Worker, OpenJDK 8 compiler | 코드 20,000자, 실행 3초, 출력 64KB |
| `sql` | SQL | sql.js SQLite WASM Worker | 코드 20,000자, 실행 3초, 최대 200행 |
| `static` | React, Vue, Next.js, Nuxt.js, NestJS | 저장된 코드와 정적 결과 | 방문자 빌드·설치 없음 |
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
| `npm run db:setup` | DB, 계정, 스키마와 빈 테이블 초기 데이터 생성 | 최초 설정 |
| `npm run db:migrate-runtime` | 기존 카테고리에 runtime column과 값을 적용 | 스키마 변경 |
| `npm run lessons:sync` | 파일 강좌를 DB에 삽입·갱신 | 기존 강좌 갱신 가능 |
| `npm run lessons:repair` | DB 예제 코드 정렬·수정 | 기존 강좌 갱신 가능 |
| `npm run articles:sync` | 개발 노트 전체 교체 | **기존 글 전부 삭제 후 재입력** |
| `npm run articles:tone-sync` | 생성된 개발 노트의 제목·요약·본문 갱신 대상 확인 | 조회만 수행 |
| `npm run articles:tone-sync -- --apply` | 생성된 slug와 일치하는 개발 노트 문체 갱신 | 일치하는 글 내용 덮어쓰기 |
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

## Nginx와 운영 배포

[deploy/nginx-hohyeon.conf](deploy/nginx-hohyeon.conf)은 다음 정책을 사용합니다.

- `/api/`, `/admin`은 캐시하지 않음
- `/_next/static/`은 content hash가 있으므로 장기 캐시
- 공개 HTML은 Nginx에서 캐시하지 않고 Next.js cache와 revalidation 사용
- Next.js는 호스트 loopback `127.0.0.1:3000`에서만 수신

설정은 Ubuntu Nginx의 `http` 블록 안에서 include되는 것을 전제로 합니다. 적용 전 항상 전체 설정을 검사합니다.

```bash
sudo nginx -t
sudo systemctl reload nginx
```

운영 환경에서는 TLS 인증서를 적용하고 HTTP를 HTTPS로 이동시킨 뒤 서버 `.env.production`의 `APP_ORIGIN=https://hohyeon.dev`를 확인합니다. GitHub Actions production 배포의 전체 준비 절차는 [DEPLOYMENT.md](DEPLOYMENT.md)를 따릅니다.

## 캐시와 변경 반영

- 개발 모드의 강좌 카탈로그는 요청마다 DB에서 읽습니다.
- 운영 공개 강좌와 개발 노트는 서버 데이터 캐시를 최대 60분 사용합니다. 현재 공개 route는 동적 RSC 렌더링이므로 이 설정만으로 원본 요청이 사라지지는 않습니다. 원본 부하를 줄이려면 Cloudflare가 HTML과 RSC 변형을 구분하는 cache key를 유지한 상태로 공개 응답을 edge cache해야 합니다.
- 관리자 API가 저장에 성공하면 관련 cache tag와 공개 경로를 즉시 무효화합니다.
- Nginx는 build hash가 있는 `/_next/static/`만 장기 캐시하며 공개 HTML의 cache와 revalidation은 Next.js가 담당합니다.
- `/api/`와 `/admin`에는 사용자별 데이터가 있으므로 공유 cache를 적용하면 안 됩니다.

## 알려진 운영 주의사항

- `database/schema.sql`의 `blog_articles.kind`에는 이전 오류해결 데이터 호환을 위해 `troubleshooting` enum이 남아 있지만 현재 애플리케이션은 `notes`만 생성하고 표시합니다.
- `/troubleshooting` route는 삭제하지 않고 기존 검색 결과와 북마크를 위해 redirect로 유지합니다.
- 개발 모드 왼쪽 아래의 검은 `N`은 Next.js 개발 도구이며 운영 빌드에는 표시되지 않습니다.
- 브라우저 런타임의 최초 다운로드는 네트워크 상태에 따라 느릴 수 있습니다.
- 자동화된 브라우저 E2E 테스트는 아직 없습니다. 핵심 UI 변경은 데스크톱과 작은 화면에서 수동 확인이 필요합니다.

추가 관리자 보안 설명은 [ADMIN_SETUP.md](ADMIN_SETUP.md), 외부 런타임 고지는 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)를 참고하세요.
