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

기준일: 2026-08-16

- Next.js 16 App Router + React 19 + TypeScript 6 단일 애플리케이션
- MariaDB가 강좌, 카테고리, 개발 노트, 관리자, 제보와 감사 로그의 source of truth
- 공개 홈, 배우기, 개발 노트 목록·상세 구현 완료
- 관리자 로그인과 강좌·카테고리·섹션·개발 노트 CRUD 구현 완료
- 강좌별 정정 제보와 관리자 처리함 구현 완료
- 파일 기반 HTML, CSS, JavaScript, Python, Java, SQL 및 프레임워크 강좌 데이터 존재
- `data/yearly-articles.ts`에 2023.08.13~2026.08.16 범위의 통합 개발 노트 1,023편 존재
- 전체 기간 중 584일에 글이 있고 516일은 비어 있다. 299일에는 여러 편이 함께 게시되며 하루 최대 5편이다.
- 개발 노트는 고정 seed로 23개 기술 분야와 게시일을 섞고 개념·진단·실습·검증의 네 관점으로 구성한다. 381개 세부 주제를 적어도 한 번씩 다루며 카테고리별 글 수는 25~61편으로 의도적으로 고르지 않다.
- 개발 노트 한 편은 주제에 맞는 3개 핵심 절로 구성하고 표·예시·재현 코드 중 하나와 공식 문서 출처를 포함한다. 문제·원인·해결 흐름을 기본으로 하되 heading은 관점에 따라 자연스럽게 바꾼다.
- 381개 세부 주제마다 `data/note-topic-facts.ts`의 검토된 핵심 사실이 하나씩 있으며 일반 공통 문구만으로 글을 생성하지 않는다.
- JavaScript·Python·Java·SQL·Node.js·React·Vue 성능 비교 24편은 제목과 같은 메서드·구현을 재현 코드로 측정한다. Python `timeit`의 최솟값과 전체 표본, 서비스 latency의 median·p95처럼 runtime과 질문에 맞는 통계를 사용한다.
- SQL 성능 글은 DB 제품을 제목과 본문에 명시한다. `SELECT *` 네 편은 PostgreSQL 17+의 `SERIALIZE`, index-only scan·visibility map·client network 측정을 구분하고, 나머지 MariaDB 재현 글과 문법을 섞지 않는다.
- Java `OutOfMemoryError`는 detail message를 실제로 고갈된 resource와 연결한다. thread 생성 실패를 Metaspace나 direct buffer 같은 메모리 영역으로 나열하지 않고, heap OOME도 증거 없이 memory leak으로 단정하지 않는다.
- 관리자 개발 노트 편집기는 마크다운 입력, 미리보기, 임시 저장, 공개, 대표 글, 검색과 삭제 지원
- 공개 데이터는 Next.js server cache를 사용하며 관리자 변경 시 tag revalidation 수행
- 개발 노트 목록은 분류별 개수와 현재 페이지의 요약 20개를 두 DB query로 병렬 조회한다. 전체·분류별 글 수는 분류 집계에서 계산해 별도 `COUNT`를 반복하지 않고, 상세 본문은 slug로 한 편씩 조회한다. 목록·분류·페이지 링크는 automatic viewport prefetch를 끄고 hover·focus나 touch가 아닌 pointer intent가 생긴 한 링크만 `router.prefetch()`로 즉시 준비한다. touch event에서는 prefetch하지 않아 모바일 스크롤만으로 상세 RSC 요청을 만들지 않는다. sitemap도 본문을 제외한 색인 정보만 조회해 Next.js 단일 cache item 2MB 제한을 넘기지 않는다.
- 목록에서 연 상세 글의 `목록으로`는 browser history를 사용해 기존 분류·page·scroll을 복원한다. 직접 열거나 복원 기록이 만료된 상세 글은 일반 `/notes` link로 이동한다.
- 목록의 스크롤 위치와 관계없이 개발 노트 상세가 mount되면 document scroll을 맨 위로 이동한다. 이 동작과 `목록으로`의 목록 scroll 복원은 서로 분리해 유지한다.
- `/learn`과 `/notes`는 route loading boundary를 제공해 동적 RSC 응답을 기다리는 동안 바텀 navigation과 즉시 보이는 로딩 상태를 유지
- `/notes/[slug]`는 목록의 공통 로딩 UI를 상속하지 않고 실제 상세 카드의 폭·여백·메타·제목·요약·태그·본문·code block과 같은 전용 스켈레톤을 사용한다. 1199px 이하에서도 실제 상세 카드의 20px 좌우 여백과 제목 크기에 맞춘다.
- `/notes/[slug]`는 `force-static`과 3600초 revalidate를 사용해 첫 요청에서 만든 HTML·RSC를 ISR로 재사용한다. 관리자 글 변경 시 `blog-articles` tag와 `/notes/[slug]` page pattern을 함께 무효화한다.
- `/learn` 첫 응답은 공개 카테고리 메타데이터만 조회하고 각 탭을 선택할 때 `/api/learning/categories/[slug]`에서 해당 강좌만 지연 로딩
- `/learn` 첫 진입은 실제 데스크톱 3열·모바일 상단 bar 크기를 유지하는 스켈레톤을 표시. 카테고리 전환은 기존 강좌를 비우지 않고 응답 후 한 번에 교체하며 160ms 이상 걸릴 때만 작은 진행 상태를 노출
- 같은 browser tab에서 성공한 카테고리 응답은 `/learn`을 나갔다 돌아와도 최대 5분 재사용한다. 실패한 promise와 관리자 변경 storage event에서는 이 client cache를 즉시 비운다.
- 공통 header는 현재 route를 제외한 공개 route 두 개만 full prefetch한다. 홈의 주요 CTA도 같은 세 route만 미리 준비하고, 홈 최근 글과 개발 노트의 긴 상세 목록에는 의도 기반 prefetch를 사용한다.
- 홈의 정적 히어로·주요 CTA는 최근 글 DB 조회와 분리해 먼저 streaming하고, 최근 글 fallback은 실제 desktop 3열·mobile 1열 카드 자리를 유지한다.
- 사용자가 만든 흰색 태비 고양이가 공개 사이트의 대표 캐릭터다. 홈 히어로, 포즈 소개, 브랜드 mark에서 같은 큰 올리브색 눈·회색 무늬·분홍 볼의 인상을 유지
- 공개 홈·배우기·개발 노트는 크림 바탕에 라벤더·분홍·민트를 사용하는 파스텔 디자인으로 통일하고, 캐릭터·반짝임의 작은 움직임은 reduced motion에서 정지
- `npm run db:setup`은 파일 원본 494강의 필수 설명, 고유 ID·제목, 섹션 정렬, JavaScript·JSX 문법과 설명-코드 계약을 먼저 검사
- 같은 `db:setup`이 개발 노트 1,023편의 날짜 범위와 불규칙한 게시 간격, 고유 slug·제목·본문, 381개 주제-핵심 사실, 3개 핵심 절·예시·공식 문서 host, 한영 문장 경계와 표준 기술 용어, 24개 Benchmark의 제목-비교 후보-재현 코드 계약도 검사
- `Git bisect`는 개념, 잘못된 판정 진단, `git bisect run` 자동화, 첫 bad 후보 재검증의 네 편으로 분리한다. bisect 글에 일반적인 저장소 복구 체크리스트, benchmark 환경론이나 production rollout을 섞지 않는다.
- 설명-코드 계약은 파일 자원, 예외의 `finally`, 정규식 검사·검색, 배열 순회, 트랜잭션 rollback, SQL 집계·페이지, Vue `watchEffect` 등 설명에 명시된 흐름이 실제 코드에 있는지 확인
- Java `파일과 try-with-resources` 강좌는 `BufferedWriter`·`BufferedReader`를 실제 자원 선언부에 두고 UTF-8 쓰기, 줄별 읽기와 임시 파일 삭제를 한 흐름으로 설명
- React·Vue·Next.js·Nuxt.js의 버튼·폼 예제는 실제 프레임워크를 설치하지 않아도 코드와 같은 브라우저용 결과가 동작하도록 생성. iframe에서 기본 form submit이 제한되는 경우도 클릭·Enter를 모두 재현
- Docker standalone build, Compose와 Nginx 예시 존재
- GitHub Actions가 PR/main에서 품질 검사를 실행하고 main 성공 이미지를 GHCR에 게시한 뒤 SSH로 production에 배포
- production 배포는 commit SHA 이미지, health check, 단일 배포 concurrency와 이전 이미지 rollback 사용
- production Next.js standalone 서버는 `HOSTNAME=0.0.0.0`으로 바인딩하며 health check 실패 시 Docker health 상세와 애플리케이션 로그를 출력
- 페이지별 canonical·Open Graph·Twitter metadata, JSON-LD, 동적 sitemap, robots, manifest와 공유 이미지 구현 완료. 공유 이미지는 원본의 안경 없는 흰색 태비 고양이와 한국어 사이트 설명을 함께 보여 주며 versioned filename과 `SHARE_IMAGE_PATH`로 메신저 cache를 갱신한다.
- 본문 건너뛰기, 명확한 focus, reduced motion, 44px 조작 영역, 모바일 drawer와 정정 제보 dialog의 keyboard focus 관리 구현 완료

## DB 반영 원칙과 주의사항

DB 설정과 파일 콘텐츠 반영에는 `npm run db:setup` 하나만 사용한다. 이 명령은 스키마를 적용하고 파일 원본을 검사한 뒤, 한 트랜잭션에서 공개 카테고리·섹션·강좌와 개발 노트를 모두 삭제하고 파일 원본 494강·1,023편으로 다시 입력한다. 테이블이 비어 있어도 같은 경로로 입력한다.

강좌 삭제는 외래 키 규칙에 따라 `lesson_reports`의 정정 제보도 함께 삭제한다. 관리자 계정, 로그인 제한 기록과 관리자 감사 로그는 유지한다. 관리자 화면에서 직접 수정하거나 추가한 강좌와 글도 보존되지 않으므로 실행 전에 DB 전체를 백업하고 사용자 의도를 확인한다. 중간에 실패하면 강좌와 개발 노트 변경 전체를 rollback한다.

## 중요한 제품 결정

### 디자인

- 학습자가 오래 읽어도 피로하지 않은 단순하고 가독성 높은 디자인을 우선한다.
- 공개 화면은 사용자가 제공한 흰색 고양이 캐릭터를 중심으로 10대부터 30대 초반까지 편안하게 느낄 수 있는 아기자기한 파스텔 분위기를 유지한다.
- 크림색 바탕, 라벤더 주색, 분홍·민트 보조색과 12~30px의 부드러운 radius를 사용한다. 본문 대비와 코드 가독성을 낮출 정도로 색을 연하게 만들지 않는다.
- 홈에서는 캐릭터 일러스트, 둥근 학습 카드와 제한적인 배경 그라디언트를 사용할 수 있다. 배우기 본문과 실습실은 정보 밀도와 코드 집중을 우선한다.
- 캐릭터와 반짝임 애니메이션은 4~8px 안의 느린 움직임만 사용하고 `prefers-reduced-motion`에서 완전히 멈춘다.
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
- 첫 `/learn` 응답에 전체 강좌 설명과 코드를 다시 직렬화하지 않는다. 카테고리 메타데이터와 탭별 강좌 cache를 분리한다.
- 첫 탭 로딩은 실제 작업 공간과 같은 스켈레톤으로 layout shift를 막는다. 다른 탭 로딩 중에는 현재 본문·실습실을 유지하고 새 데이터가 준비된 뒤 원자적으로 교체한다. 빠른 응답에서 진행 UI가 순간적으로 깜빡이지 않도록 160ms 지연 표시를 유지한다.
- 이전·다음 버튼이나 목록에서 다른 강좌를 선택하면 데스크톱은 가운데 설명 영역, 작은 화면은 문서 스크롤을 맨 위로 되돌린다. 작은 화면의 본문 focus는 `preventScroll`로 옮겨 명시한 위치를 다시 흔들지 않는다.

### 실행 환경

- HTML/CSS/JavaScript: sandboxed iframe에서 실행
- Python: Pyodide Web Worker, 코드 20,000자, 실행 3초, 출력 64KB
- Java: CheerpJ WebAssembly JVM + OpenJDK 8 compiler Worker, 코드 20,000자, 실행 3초, 출력 64KB
- SQL: sql.js SQLite WASM Worker, 코드 20,000자, 실행 3초, 최대 200행
- React/Vue/Next.js/Nuxt.js/NestJS: WebContainer를 제거했다. 방문자 브라우저에서 npm install이나 build를 실행하지 않는다. 관리자가 저장한 코드와 브라우저용 예제 결과를 즉시 보여주며, 버튼과 폼은 격리 iframe의 JavaScript로 동작을 재현한다.
- 임의 사용자 코드를 Next.js 서버나 호스트 Docker daemon에서 실행하는 기능을 추가하지 않는다. 서버 실행이 필요해지면 별도 격리 실행 서비스, CPU·메모리·PID·시간·출력·네트워크 제한을 독립적으로 설계한다.

### 개발 노트

- 제목이 약속한 한 가지 질문을 정확히 답한다. 모든 글에 문제 분석, benchmark, 설계 결정과 배포 절차를 억지로 함께 넣지 않는다.
- 한 편에는 주제 전달에 필요한 3개 핵심 절만 둔다. 문제·원인·해결 흐름을 기본으로 하되 Git·메모리·트랜잭션·UI 글의 질문에 맞게 heading을 바꾸고, 예시·표·재현 코드 중 하나와 공식 문서 출처를 포함한다.
- 개발 노트와 공개 문구에는 사투리를 사용하지 않는다. 자연스러운 표준어와 부드러운 존댓말을 일관되게 사용한다.
- 어려운 개념은 짧고 명확한 문장으로 나누고, 문제 상황에서 확인할 순서와 판단 이유가 자연스럽게 이어지도록 설명한다.
- `Server Component`, `@Transactional`, `self-invocation`, `SELECT *`, `write()`처럼 공식 문서와 코드에서 식별되는 용어는 의미가 어색해지는 한글식 표기로 바꾸지 않는다. 영문 용어를 한국어 조사와 함께 쓸 수는 있지만 문장 부호 없이 앞 문장에 붙이거나 한 제목 안에서 표기를 섞지 않는다.
- 독자를 혼내거나 지식을 낮게 가정하지 않는다. 차분하게 안내하고 부담을 낮추되 기술적 사실과 위험은 흐리지 않는다.
- 보고서형 제목보다 검색 키워드를 유지한 친근한 질문·경험형 제목을 사용한다.
- `data/yearly-articles.ts`의 기존 368개 기술별 주제, 진단·성능 profile과 네 가지 관점이 2023.08.13~2026.08.12의 archive 1,000편을 생성한다. 공식 문서를 다시 검토해 직접 작성한 23편을 명시적으로 더하며, 최신 글은 기존 글과 겹치지 않는 주제와 자연스러운 최근 게시일을 사용한다.
- 날짜와 카테고리는 실행할 때마다 바뀌지 않는 고정 seed로 섞는다. 게시물이 없는 날과 2~5편인 날, 분야별 글 수 차이가 함께 있어야 하며 기계적인 일일 순환이나 균등 분배를 다시 만들지 않는다.
- 개발 노트 출처는 제품·언어·framework의 공식 문서 host만 허용한다. 블로그나 2차 요약을 근거로 본문을 만들지 않는다.
- 같은 주제라도 개념·진단·실습·검증 글은 서로 다른 질문을 답해야 한다. 공통 문구를 늘려 글 수만 채우거나 제목과 관계없는 운영 절차를 붙이지 않는다.
- 본문 첫머리에 생성일, 검토일, 편성일 같은 내부 메타 안내를 노출하지 않는다.
- 성능 글은 의미가 다른 API를 단순 속도 순위로 비교하지 않는다. 결과·오류·순서 계약을 먼저 맞추고 runtime version, 입력 분포, warm-up, 반복, median·p95와 allocation·I/O를 함께 기록한다.
- 성능 글 제목에 언급한 후보는 실제 재현 코드에서 모두 실행해야 한다. 다른 결과를 만드는 API, 다른 병목을 해결하는 최적화나 다른 DB 제품의 plan 문법을 같은 후보 표에 넣지 않는다.
- SQL 성능 수치는 제품별로 해석한다. PostgreSQL `EXPLAIN ANALYZE`의 executor 시간·`SERIALIZE` 출력 변환과 실제 network·driver 시간을 구분하고, MariaDB의 `ANALYZE FORMAT=JSON`을 PostgreSQL 문법처럼 설명하지 않는다.
- 새 글을 추가할 때는 기존 날짜와 slug를 바꾸지 않고, 겹치지 않는 주제·관점과 자연스러운 게시일을 명시적으로 추가한다.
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
- `pageMetadata()`에서 개별 title이 없을 때 `title: undefined`를 반환하지 않는다. key를 생략해 root layout의 default title이 실제 `<head>`에 하나만 생성되게 유지하고 production DOM과 Lighthouse에서 확인한다.
- 구조화 데이터는 화면에 실제 보이는 내용과 일치해야 한다. 홈은 `WebSite`·`WebPage`, 노트 목록은 `CollectionPage`·`ItemList`, 노트 상세는 `BlogPosting`을 유지한다.
- 개발 노트 상세 상단에는 breadcrumb 메뉴를 표시하지 않는다. 간결한 `목록으로` 링크만 유지한다.
- 목록에서 들어온 상세의 `목록으로`는 history entry가 맞을 때만 뒤로 이동해 분류·page·scroll과 router cache를 재사용한다. direct entry는 실제 `/notes` href를 사용하는 일반 link로 동작해 crawl과 keyboard 사용을 해치지 않는다.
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
- `data/*`는 `db:setup`이 DB 콘텐츠를 다시 만들 때 사용하는 교체 원본이다.
- 관리자가 DB에서 수정한 내용은 파일에 자동 역동기화되지 않는다.
- 별도 강좌 감사·개발 노트 동기화 스크립트를 만들지 않고 원본 검사와 교체를 `db:setup`에 통합한다.

### 명령별 위험도

- `npm run db:setup`: DB/계정/schema 적용 후 **강좌·카테고리·섹션·정정 제보와 개발 노트를 삭제하고 파일 원본으로 재입력**. 반드시 백업과 명시적 사용자 의도 확인.
- `npm run admin:create`: 같은 이메일이 있으면 password hash와 token version 갱신.

DB를 변경하는 스크립트는 단순 검사 목적으로 실행하지 않는다. 연결 확인은 `/api/health` 또는 read-only query를 사용하고, `db:setup`은 사용자가 전체 교체 위험을 이해하고 승인한 경우만 실행한다.

## 캐시 규칙

- 공개 강좌 cache tag: `learning-catalog`
- 공개 카테고리 목록과 카테고리별 강좌 cache는 분리하지만 같은 `learning-catalog` tag로 함께 무효화한다.
- 공개 글 cache tag: `blog-articles`
- 개발 노트의 분류 개수, 페이지별 요약, 홈 최근 글, sitemap 색인과 한 편의 상세 본문 cache를 분리한다. 공개 목록을 만들기 위해 전체 `markdown_body`를 한꺼번에 읽거나 Client Component로 직렬화하지 않는다.
- 공통 header는 현재 route를 제외한 홈·배우기·개발 노트 두 route에만 `prefetch={true}`를 사용한다. 개발 노트 목록·분류·pagination과 홈 최근 글은 `prefetch={false}`를 유지하고 hover·focus나 touch가 아닌 pointer intent에서 선택한 링크만 `router.prefetch()`로 준비한다. touch event와 긴 목록의 automatic viewport prefetch를 다시 켜지 않으며 모바일 스크롤 중 상세 RSC 요청이 발생하지 않는지 확인한다.
- server data cache revalidate: 3600초. 관리자 저장 시 관련 tag와 path를 즉시 무효화한다.
- 홈·배우기·개발 노트 목록은 `force-dynamic`이라 데이터 캐시가 적중해도 Next.js RSC/HTML 렌더링을 요청마다 수행한다. 개발 노트 상세 `/notes/[slug]`는 3600초 ISR route다. Cloudflare에서 공개 응답을 추가로 캐시할 때는 `_rsc` query와 `RSC` 변형을 보존하고 `/admin`, `/api`, 인증 cookie 요청을 반드시 우회한다.
- 개발 모드 강좌 카탈로그는 캐시하지 않고 DB를 직접 읽는다.
- 관리자 저장 후 tag와 관련 path를 즉시 revalidate한다.
- Nginx는 `/api/`와 `/admin`을 절대 공유 캐시하지 않는다.
- Nginx는 `/_next/static/` hash 자산만 장기 캐시한다. 공개 HTML은 배포 간 stale asset 불일치를 막기 위해 Nginx shared cache를 사용하지 않고 Next.js가 cache와 revalidation을 소유한다.

## CI/CD와 production 배포

- workflow: `.github/workflows/ci-cd.yml`
- production Compose: `deploy/compose.production.yml`
- 서버 배포와 rollback: `deploy/deploy.sh`
- 사람용 전체 설정 절차: `README.md`의 "GitHub Actions production 배포" 섹션 (구 `DEPLOYMENT.md` 내용을 통합함)
- PR은 `Quality` job만 실행한다. main push와 main의 수동 실행은 Quality 성공 후 GHCR 게시와 production 배포까지 진행한다.
- 배포 이미지는 `ghcr.io/sonhohyeon-company/hohyeon_dev:<commit-sha>`이며 `latest`로 실제 배포를 고정하지 않는다.
- 서버 경로는 `/home/sjw/hohyeon`, web container는 `hohyeon-web`, loopback port는 3000이다.
- GitHub `production` environment에는 `DEPLOY_SSH_KEY`, 검증된 `DEPLOY_KNOWN_HOSTS`만 둔다. 기존 개인 key나 장기 GHCR PAT를 넣지 않는다.
- workflow는 DB migration, `db:setup`, 관리자 생성과 Nginx 변경을 자동 실행하지 않는다.
- 첫 배포는 기존 `hohyeon-web`을 새 Compose 프로젝트로 전환할 수 있지만 MariaDB container와 DB volume은 건드리지 않는다.
- Ubuntu 18.04는 일반 보안 지원이 종료됐다. Ubuntu Pro ESM 상태를 확인하고 지원되는 LTS로 순차 업그레이드하는 운영 작업을 별도로 계획한다.

## 코드 구조에서 중요한 파일

- `components/learning-studio.tsx`: 배우기 UI와 Python/Java/SQL 실행 orchestration. 크지만 실행 수명주기가 서로 얽혀 있으므로 무리하게 쪼개기 전에 동작을 테스트한다.
- `lib/catalog.ts`: DB row를 공개·관리자 강좌 모델로 변환하고 코드 포맷을 서버에서 적용한다.
- `lib/auth.ts`: token 발급·검증과 계정 잠금. 보안 변경은 cookie, proxy, production/local 분기를 함께 검토한다.
- `lib/admin-api.ts`: 감사 로그와 cache invalidation의 공통 경계.
- `data/lessons.ts`: 전체 강좌 조합 진입점. 개별 언어 파일이 직접 import되지 않는 것처럼 보여도 여기서 사용될 수 있다.
- `data/note-topic-facts.ts`: 개발 노트 381개 세부 주제마다 반드시 포함할 고유한 기술 사실 원본. 주제를 추가·삭제할 때 `yearly-articles.ts`와 정확히 맞춰야 한다.
- `data/yearly-articles.ts`: 최근 3년 불규칙 게시 개발 노트 1,023편의 381개 주제, 네 관점, 성능 비교, 직접 작성한 23편과 날짜 생성 원본.
- `components/notes-return-navigation.tsx`: 목록에서 상세로 이동한 기록을 session에 짧게 보관하고 `목록으로`에서 기존 history와 scroll을 복원한다.
- `public/*runner*`: 브라우저 실행 Worker. 호출자가 정적 문자열로 참조하므로 일반 import 검색에 나오지 않아도 삭제하지 않는다.
- `public/tools.jar`: CheerpJ Java compiler가 사용하는 정적 자산. 사용하지 않는 jar로 오판해 삭제하지 않는다.
- `public/mascot-poses.png`·`public/mascot-poses.webp`: 사용자가 제공한 고양이 5가지 포즈 원본과 웹용 최적화본. 캐릭터 정체성 기준이며 임의로 삭제하거나 다른 동물로 교체하지 않는다.
- `public/mascot-study-hero.png`·`public/mascot-study-hero.webp`: 원본 캐릭터를 참고해 만든 홈 전용 가로형 학습 일러스트와 웹용 최적화본.
- `public/mascot-share-glasses-v1.png`: Open Graph 공유 이미지에 사용하는 안경 쓴 고양이 투명 원본.
- `public/mascot-share-glasses-v2.png`: 눈 간격을 좁히고 눈을 크게 키우며 안경테를 작게 다듬었던 이전 투명 캐릭터 시안.
- `public/opengraph-cat-glasses-v2.png`: 이전 안경 캐릭터와 한국어 사이트 설명을 합성했던 1200×630 공유 이미지 시안.
- `public/mascot-share-original-v3.png`: 사용자 원본의 안경 없는 만세 포즈를 공유 카드용으로 분리한 투명 캐릭터.
- `public/opengraph-cat-original-v3.png`: 현재 사용하는 안경 없는 고양이와 한국어 설명을 합성한 1200×630 공유 이미지. 교체할 때 파일명과 `SHARE_IMAGE_PATH` version을 함께 올린다.
- `scripts/db-setup.ts`: 스키마 적용, 강좌 원본 검사와 강좌·개발 노트 전체 교체를 담당하는 유일한 DB 콘텐츠 반영 스크립트다.
- `scripts/*`: 사용자가 직접 실행하는 운영 도구다. 애플리케이션 import가 없다는 이유로 삭제하지 않는다.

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
13. 기능이나 운영 절차가 바뀌는 모든 작업에서 `README.md`와 `AGENTS.md`를 함께 갱신한다.
14. DB 콘텐츠 반영용 새 스크립트나 npm 명령을 만들지 않고 `npm run db:setup`에 통합한다.
15. 강좌 제목이나 설명이 특정 API·문법 사용을 약속하면 예제 코드가 그 API·문법을 실제로 사용하는지 `db:setup` 원본 검사에도 가능한 범위에서 추가한다.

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
- `db:setup` 전체 교체가 관리자 수정 데이터와 정정 제보를 덮는지 명시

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
- framework 강좌는 실제 Next/Nuxt/Nest build가 아니라 격리된 브라우저용 결과 재현이다. 프레임워크 자체의 빌드·라우팅·서버 동작 검증은 로컬 프로젝트에서 별도로 수행한다.
- 자동 E2E suite가 아직 없다.
- `.git` 저장소가 현재 workspace에 없을 수 있으므로 commit/history를 전제로 작업하지 않는다.

## 다음 작업자가 먼저 확인할 순서

1. `README.md`와 이 파일을 읽는다.
2. `npm ci` 후 `npm run lint && npm run typecheck && npm run build`로 기준 상태를 확인한다.
3. `.env.local`을 출력하지 말고 필요한 key의 존재만 확인한다.
4. DB의 `blog_articles` kind/count를 read-only로 확인한다.
5. 파일 원본을 DB에 다시 반영해야 한다면 전체 백업 후 `npm run db:setup` 실행 의도를 사용자와 확인한다.
6. 개발 서버를 열어 홈 메뉴가 `홈 / 배우기 / 개발 노트`만 보이는지 확인한다.
7. `/troubleshooting` redirect, `/notes`, `/learn`, `/admin/login`, `/api/health`를 확인한다.

이 문서가 실제 코드와 달라졌다면 기능 변경과 같은 작업 안에서 함께 갱신한다.
