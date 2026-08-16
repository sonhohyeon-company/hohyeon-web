import { noteTopicFacts } from "./note-topic-facts";

export type Article = {
  category: string;
  title: string;
  summary: string;
  date: string;
  minutes: number;
  code: string;
  tags: string[];
  body: string[];
  focus: string;
  angle: NoteAngle;
};

type Domain = {
  category: string;
  slug: string;
  system: string;
  observe: string;
  action: string;
  verify: string;
  reference: [string, string];
  topics: string[];
};

type Concern = {
  tag: string;
  diagnosis: string;
  resolution: string;
  verification: string;
};

type NoteAngle = "concept" | "diagnosis" | "practice" | "verification";

type PerformanceProfile = {
  matches: (category: string, topic: string) => boolean;
  question: string;
  invariant: string;
  dataset: string;
  rows: Array<[string, string, string]>;
  code: string;
  interpretation: string;
  reference: [string, string];
};

const domains: Domain[] = [
  domain("웹개발", "web", "브라우저, CDN, 프록시, 애플리케이션과 데이터 저장소가 연결된 전체 요청 경로", "요청 ID로 navigation timing, HTTP 상태, upstream 시간과 서버 trace를 같은 시간축에 놓는다", "실패 경계를 먼저 확정하고 가장 안쪽 원인을 수정한 뒤 timeout과 재시도 예산을 바깥 계층까지 맞춘다", "실사용자 지표와 부하 테스트에서 p50/p95/p99, 오류율, 처리량과 자원 포화를 함께 비교한다", "MDN Web Docs", "https://developer.mozilla.org/docs/Web", ["느린 첫 화면과 Core Web Vitals", "브라우저 캐시와 CDN 캐시 불일치", "CORS preflight 실패", "쿠키 SameSite와 세션 유실", "대용량 업로드 중단", "API 재시도와 중복 요청", "WebSocket 연결 끊김", "파일 다운로드 메모리 급증", "클라이언트 오류 수집", "접근성 회귀", "검색엔진 색인 누락", "HTTP 압축과 CPU 비용", "서드파티 스크립트 병목", "프런트와 API 버전 불일치", "오프라인과 불안정 네트워크", "점진적 배포와 호환성"]),
  domain("Docker", "docker", "호스트 커널을 공유하고 namespace와 cgroup으로 격리된 컨테이너 실행 환경", "컨테이너 로그만 보지 않고 inspect, events, stats, health 상태와 호스트 커널 로그를 함께 확인한다", "이미지를 불변 산출물로 만들고 CPU·메모리·PID·파일 크기 제한과 정상 종료 정책을 배포 명세에 둔다", "동일 이미지로 재현한 뒤 health, 종료 신호, 볼륨 영속성, 제한 도달 시 동작과 롤백을 검증한다", "Docker Docs", "https://docs.docker.com/reference/", ["컨테이너 OOMKilled", "이미지 용량 증가", "빌드 캐시 오염", "볼륨 권한 오류", "컨테이너 DNS 실패", "포트 충돌", "헬스체크 오판", "SIGTERM 정상 종료 실패", "로그 파일 디스크 고갈", "root 사용자 실행 위험", "비밀값 이미지 포함", "멀티스테이지 빌드", "Compose 의존 서비스 준비", "네트워크 격리", "아키텍처 amd64 arm64 차이", "무중단 이미지 교체"]),
  domain("Nginx", "nginx", "클라이언트와 upstream 사이에서 연결, 버퍼링, TLS와 라우팅을 담당하는 역방향 프록시", "nginx -T의 실제 설정, access log의 upstream timing, error log와 upstream 직접 호출 결과를 대조한다", "location 매칭과 신뢰 헤더를 바로잡고 endpoint 성격에 맞춰 연결·읽기·전송 timeout과 buffering을 설정한다", "설정 문법 검사 후 reload하고 4xx/5xx, upstream connect/header/response time과 active connection을 비교한다", "Nginx Documentation", "https://nginx.org/en/docs/", ["502 Bad Gateway", "504 Gateway Timeout", "413 Request Entity Too Large", "HTTPS 리다이렉트 루프", "server_name 오매칭", "location 우선순위 오류", "proxy_pass 경로 손실", "WebSocket 업그레이드 실패", "SSE 응답 버퍼링", "upstream keepalive 고갈", "TLS 인증서 갱신 실패", "실제 클라이언트 IP 유실", "정적 파일 캐시 오염", "rate limit 오탐", "reload 중 연결 종료", "access log 분석 설계"]),
  domain("Next.js", "nextjs", "React Server Component, route, 데이터 캐시와 브라우저 라우터가 함께 동작하는 Next.js App Router", "빌드 route 분류, 서버 로그, 응답 Cache-Control, RSC 요청과 데이터 쿼리 수를 구분해 본다", "Server와 Client 경계를 좁히고 데이터 변경 계약에 맞춰 캐시 태그, 재검증과 동적 렌더링을 명시한다", "프로덕션 빌드에서 정적·동적 route, 번들 크기, TTFB, 캐시 적중과 관리자 변경 직후 일관성을 확인한다", "Next.js Documentation", "https://nextjs.org/docs/app", ["hydration mismatch", "저장 후 stale cache", "Server Action 버전 불일치", "무거운 client bundle", "cookies로 인한 동적 렌더링", "revalidateTag 오해", "router.refresh 한계", "generateMetadata 지연", "이미지 최적화 메모리", "middleware 권한 우회", "환경변수 빌드 시점 고정", "다중 인스턴스 캐시 불일치", "streaming 프록시 버퍼링", "standalone 컨테이너 누락", "서버 컴포넌트 waterfall", "배포 후 정적 자산 404"]),
  domain("HTML", "html", "브라우저가 파싱해 DOM과 접근성 트리를 만드는 문서 구조", "validator, DOM tree, accessibility tree, network와 실제 폼 제출 payload를 함께 확인한다", "시맨틱 요소와 기본 브라우저 동작을 우선하고 ARIA는 네이티브 의미로 표현할 수 없을 때만 보완한다", "키보드, 스크린리더, 확대, 느린 네트워크와 JavaScript 비활성 조건에서 핵심 흐름을 검사한다", "MDN HTML", "https://developer.mozilla.org/docs/Web/HTML", ["잘못 닫힌 태그와 DOM 변형", "중복 id", "폼 label 연결 누락", "button 기본 submit 오동작", "이미지 대체텍스트", "heading 순서", "table 접근성", "dialog 포커스", "iframe sandbox", "script 로딩 순서", "preload 오용", "반응형 이미지 srcset", "메타 viewport", "문서 언어 속성", "콘텐츠 보안과 inline HTML", "점진적 향상"]),
  domain("JavaScript", "javascript", "이벤트 루프, heap, prototype과 비동기 작업 큐를 가진 JavaScript 실행 환경", "Performance profile, heap snapshot, allocation timeline, long task와 promise rejection을 재현 입력과 함께 수집한다", "작업 수명주기와 소유권을 명시하고 입력·반복·동시성·출력 크기에 상한을 둔다", "정답뿐 아니라 실행 시간, 할당량, GC, 이벤트 루프 지연과 취소 후 남은 작업을 비교한다", "MDN JavaScript", "https://developer.mozilla.org/docs/Web/JavaScript", ["for문 안 객체 무한 생성과 메모리", "함수 호출 방식별 속도 비교", "이벤트 루프와 microtask starvation", "Promise 미처리 오류", "async 반복문의 직렬 실행", "closure 메모리 보유", "이벤트 리스너 누수", "타이머 해제 누락", "얕은 복사와 참조 공유", "부동소수점 오차", "정규식 ReDoS", "JSON 직렬화 병목", "Map과 Object 선택", "Array 메서드 성능 측정", "AbortController 요청 취소", "모듈 순환 의존성"]),
  domain("CSS", "css", "cascade, layout, paint와 compositing 단계를 거쳐 화면을 구성하는 CSS 렌더링 계층", "computed style, cascade layer, layout shift, paint flashing과 overflow 원소의 실제 경계 상자를 본다", "레이아웃 제약을 명시하고 크기 변화는 layout보다 transform을 우선하되 측정 결과로 결정한다", "지원 viewport, 확대율, 긴 문자열, 동적 콘텐츠와 reduced-motion 조건에서 시각 회귀를 확인한다", "MDN CSS", "https://developer.mozilla.org/docs/Web/CSS", ["flex 자식 overflow", "grid minmax 잘림", "z-index stacking context", "position sticky 미작동", "100vh 모바일 잘림", "웹폰트 CLS", "긴 단어 컨테이너 이탈", "margin collapse", "container query 설계", "cascade specificity 충돌", "애니메이션 프레임 저하", "대형 box-shadow 페인트 비용", "다크모드 대비", "인쇄 스타일", "스크롤바 레이아웃 이동", "브라우저 호환 fallback"]),
  domain("NestJS", "nestjs", "module, provider, decorator와 Node.js 런타임으로 구성된 NestJS 서버", "DI graph, request trace, exception filter, pipe와 interceptor 실행 순서를 로그로 확인한다", "모듈 공개 API와 provider scope를 좁히고 validation, transaction과 외부 호출 경계를 명시한다", "e2e 테스트와 부하 테스트에서 provider 수명, DB pool, event loop delay와 오류 계약을 검증한다", "NestJS Documentation", "https://docs.nestjs.com/", ["의존성 주입 해결 실패", "순환 모듈 의존성", "request scoped provider 비용", "ValidationPipe 누락", "예외 필터 정보 노출", "interceptor 실행 순서", "guard 권한 우회", "DTO 변환 오해", "TypeORM 트랜잭션 경계", "대용량 응답 직렬화", "메모리 누수", "스케줄러 중복 실행", "WebSocket 인증", "종료 hook 미실행", "테스트 모듈 느려짐", "수평 확장 상태 공유"]),
  domain("Nuxt.js", "nuxtjs", "Vue SSR, Nitro server, route middleware와 payload hydration으로 구성된 Nuxt 애플리케이션", "서버와 브라우저 로그, payload, route rule, hydration DOM과 Nitro 요청 시간을 분리한다", "서버 전용 코드와 클라이언트 코드를 분리하고 데이터 키, 캐시와 runtimeConfig 공개 범위를 명시한다", "정적 생성과 SSR 산출물, hydration, route rule, cold start와 배포 preset별 동작을 검증한다", "Nuxt Documentation", "https://nuxt.com/docs", ["hydration mismatch", "useAsyncData 중복 요청", "동적 key 캐시 충돌", "runtimeConfig 비밀 노출", "route middleware 무한 이동", "Nitro preset 차이", "SSR 메모리 증가", "plugin 실행 환경 혼동", "composable 상태 요청 간 공유", "정적 생성 누락", "이미지 최적화 지연", "페이지 전환 데이터 경쟁", "서버 API 오류 계약", "다중 인스턴스 캐시", "배포 자산 경로 오류", "SEO metadata 불일치"]),
  domain("Vue", "vue", "reactivity graph, component lifecycle과 DOM patch로 동작하는 Vue 애플리케이션", "Vue Devtools의 component update, watcher, effect scope와 브라우저 performance 자료를 연결한다", "상태 소유권을 가까이 두고 computed, watch와 effect cleanup의 역할을 분리한다", "렌더 횟수, commit 비용, listener·timer 정리, 키보드 흐름과 SSR hydration을 확인한다", "Vue Documentation", "https://vuejs.org/guide/", ["watch 무한 반복", "computed 부작용", "reactive 구조분해 반응성 유실", "불안정한 list key", "컴포넌트 이벤트 계약", "provide inject 과사용", "대형 목록 렌더링", "deep watcher 비용", "비동기 컴포넌트 실패", "Teleport 포커스", "keep-alive stale 상태", "SSR hydration mismatch", "Pinia 상태 소유권", "composable cleanup", "props 변경 오해", "번들 tree shaking"]),
  domain("React", "react", "state, render, commit와 effect 수명주기로 구성된 React UI", "React Profiler, browser performance, network waterfall과 컴포넌트별 재렌더 원인을 확인한다", "파생값은 렌더에서 계산하고 외부 시스템 동기화만 Effect에 두며 상태를 가장 가까운 소유자에 둔다", "Strict Mode, 느린 네트워크, 빠른 입력과 unmount 조건에서 렌더 비용과 cleanup을 검증한다", "React Documentation", "https://react.dev/reference/react", ["useEffect 중복 요청", "Maximum update depth", "오래된 closure", "목록 key 상태 이동", "Context 광범위 재렌더", "memo 오용", "파생 state 불일치", "요청 경쟁 상태", "이벤트 핸들러와 Effect 혼동", "대형 목록 성능", "Suspense 경계 설계", "폼 제어 비제어 전환", "접근성과 포커스 복원", "Error Boundary 범위", "서버 클라이언트 경계", "낙관적 업데이트 롤백"]),
  domain("Node.js", "nodejs", "이벤트 루프, libuv worker pool, V8 heap과 외부 I/O로 동작하는 Node.js 프로세스", "event loop delay/utilization, CPU profile, heap/RSS, active handle, GC와 dependency latency를 함께 본다", "CPU 작업과 I/O를 구분하고 queue, timeout, body, 동시성에 제한을 둔 뒤 정상 종료를 구현한다", "부하 테스트에서 처리량, p99, event loop delay, heap 기준선, 열린 handle과 종료 시간을 검증한다", "Node.js Documentation", "https://nodejs.org/api/", ["CPU는 낮은데 응답 정지", "heap과 RSS 지속 증가", "ECONNRESET", "socket hang up", "event loop blocking", "worker_threads 선택", "Buffer 외부 메모리", "EventEmitter listener 누수", "무제한 Promise 동시성", "대형 JSON 병목", "stream backpressure", "AsyncLocalStorage 컨텍스트", "uncaughtException 복구 오해", "SIGTERM 정상 종료", "HTTP keep-alive 불일치", "libuv thread pool 포화"]),
  domain("Java", "java", "JVM heap, metaspace, native memory, thread와 JIT로 실행되는 Java 애플리케이션", "GC log, JFR, thread dump, class histogram, heap dump와 OS RSS를 같은 사건 기준으로 수집한다", "객체 보유 경로와 lock 소유자를 증거로 확정하고 pool·queue·heap 제한을 전체 프로세스 메모리 예산에 맞춘다", "장시간 부하에서 GC 후 live-set, allocation rate, pause, p99, thread 수와 native memory를 비교한다", "Oracle Java Documentation", "https://docs.oracle.com/en/java/javase/26/", ["OutOfMemoryError", "for문 객체 대량 생성", "GC pause 증가", "deadlock", "thread starvation", "CompletableFuture pool 고갈", "HashMap 키 설계", "Stream과 반복문 속도 비교", "String 결합 성능", "ThreadLocal 누수", "classloader 누수", "direct buffer 메모리", "예외 생성 비용", "가상 스레드 pinning", "JDK 업그레이드 회귀", "컨테이너 메모리 제한"]),
  domain("Python", "python", "CPython interpreter, reference counting, cyclic GC, GIL과 native extension이 함께 동작하는 실행 환경", "py-spy/cProfile, tracemalloc, gc 통계, RSS, task와 file descriptor를 재현 입력과 함께 측정한다", "CPU와 I/O 작업을 구분하고 iterator, context manager, timeout, process·thread 선택을 측정 결과로 결정한다", "입력 크기별 시간·메모리 복잡도, 장시간 RSS 기준선, 열린 자원과 취소 후 task를 확인한다", "Python Documentation", "https://docs.python.org/3/", ["리스트 무한 증가", "객체 순환 참조", "generator와 list 메모리 비교", "for문과 comprehension 속도", "GIL과 CPU 병렬 처리", "asyncio task 누수", "blocking I/O in async", "mutable default argument", "얕은 복사 참조 공유", "pandas 메모리 급증", "정규식 catastrophic backtracking", "multiprocessing 직렬화 비용", "파일 핸들 누수", "예외 처리 성능", "패키지 의존성 충돌", "운영 메모리 프로파일링"]),
  domain("운영", "operations", "사용자 요청, 애플리케이션, 의존 서비스와 당직 대응이 연결된 운영 시스템", "RED 지표와 자원 포화, 배포 이벤트, 로그·trace를 동일 타임라인에 정렬한다", "영향을 먼저 제한하고 가설별 판별 신호를 정한 뒤 가장 되돌리기 쉬운 조치부터 수행한다", "사용자 영향 종료, 지표 기준선 회복, 재발 실험과 runbook 유효성을 확인한다", "OpenTelemetry Documentation", "https://opentelemetry.io/docs/concepts/observability-primer/", ["장애 초기 대응", "알람 피로", "로그 비용 폭증", "메트릭 cardinality", "trace sampling", "SLO와 오류 예산", "온콜 인수인계", "점진적 배포", "feature flag 회수", "백업 복구 훈련", "용량 계획", "의존 서비스 장애", "시간대와 시계 불일치", "인증서 만료", "비밀값 교체", "사후 분석 문화"]),
  domain("설계", "architecture", "변경 이유, 데이터 소유권과 실패 전파가 경계를 결정하는 소프트웨어 구조", "결정 기록, dependency graph, 변경 빈도, 장애 반경과 실제 trace를 함께 검토한다", "일관성 요구와 실패 비용을 먼저 적고 가장 단순한 경계에서 시작해 측정된 압력에 따라 분리한다", "대표 변경 시나리오, 실패 주입, 부하와 복구 시간으로 설계 가정을 검증한다", "AWS Well-Architected", "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html", ["모놀리스와 서비스 분리", "모듈 경계", "순환 의존성", "동기와 비동기 통신", "이벤트 중복 처리", "멱등성", "outbox 패턴", "분산 트랜잭션", "캐시 일관성", "API 버전 호환", "데이터 소유권", "CQRS 적용 기준", "재시도 폭풍", "circuit breaker", "멀티테넌시 격리", "기술 부채 우선순위"]),
  domain("Git", "git", "commit graph, index, working tree와 remote reference로 구성된 Git 저장소", "status, diff, log --graph, reflog와 각 ref가 가리키는 commit을 먼저 확인한다", "공유 이력과 로컬 이력을 구분하고 복구 가능한 ref를 만든 뒤 최소 범위의 비파괴 명령을 선택한다", "작업 트리, index, commit graph와 remote 차이를 다시 확인하고 필요한 빌드·테스트를 수행한다", "Git Documentation", "https://git-scm.com/docs", ["rebase 충돌", "잘못된 reset 복구", "reflog 활용", "detached HEAD", "merge와 rebase 선택", "cherry-pick 중복", "대용량 파일 이력", "민감정보 커밋", "line ending 변경", "submodule 불일치", "bisect 회귀 탐색", "worktree 병렬 작업", "sparse checkout", "commit 서명", "브랜치 정리", "force push 안전성"]),
  domain("GitHub", "github", "pull request, Actions runner, branch protection과 repository 권한으로 구성된 GitHub 협업 환경", "PR checks, workflow run, audit log, artifact와 배포 environment 상태를 확인한다", "최소 권한 token, 고정된 action 버전, 보호 규칙과 승인 환경으로 변경 경로를 통제한다", "fork PR, 재실행, 취소, 동시 배포와 권한 없는 사용자의 우회 가능성을 테스트한다", "GitHub Documentation", "https://docs.github.com/", ["Actions secret 노출", "workflow 권한 과다", "fork PR 보안", "캐시 오염", "동시 배포 충돌", "branch protection 우회", "CODEOWNERS 누락", "required check 고착", "artifact 보존", "OIDC 클라우드 인증", "Dependabot 운영", "release 자동화", "monorepo 조건 실행", "runner 디스크 고갈", "merge queue", "audit log 조사"]),
  domain("GitLab", "gitlab", "pipeline, runner, environment, registry와 protected resource로 구성된 GitLab DevOps 환경", "job trace, pipeline graph, runner 상태, audit event와 environment deployment 이력을 확인한다", "protected variable과 runner를 분리하고 resource_group, rules와 승인 배포로 경합을 통제한다", "branch·tag·merge request pipeline과 재시도, 취소, rollback에서 동일한 권한과 산출물이 유지되는지 본다", "GitLab Documentation", "https://docs.gitlab.com/ci/", ["runner pending", "pipeline 중복 실행", "rules 오매칭", "변수 scope 오류", "protected runner", "registry 용량", "artifact 만료", "cache key 충돌", "resource_group 배포 직렬화", "review app 정리", "child pipeline", "merge request pipeline 보안", "release rollback", "CI_JOB_TOKEN 권한", "runner autoscaling", "감사 로그"]),
  domain("DB", "database", "connection, buffer cache, lock, transaction log와 영속 저장장치로 구성된 관계형 데이터베이스", "slow query, execution plan, lock wait, connection, buffer hit, WAL/binlog과 디스크 지연을 함께 본다", "쿼리 모양과 데이터 분포를 먼저 고치고 index, transaction 범위, pool과 보존 정책을 전체 부하에 맞춘다", "운영과 유사한 데이터 분포에서 plan, p95, lock time, rows examined, IOPS와 복구 가능성을 확인한다", "MariaDB Documentation", "https://mariadb.com/docs/server/", ["커넥션 풀 고갈", "deadlock", "lock wait timeout", "복제 지연", "디스크 용량 고갈", "slow query", "통계 정보 오판", "인덱스 미사용", "N+1 쿼리", "긴 트랜잭션", "백업 복구 검증", "스키마 변경 잠금", "문자셋 깨짐", "timezone 불일치", "connection leak", "failover 데이터 유실"]),
  domain("SQL", "sql", "관계 대수, optimizer, index와 transaction isolation 위에서 실행되는 SQL 작업", "EXPLAIN 실제 실행 통계, cardinality 추정, rows, sort·temp, lock과 buffer 접근을 확인한다", "필요한 행과 열을 먼저 줄이고 sargable predicate, 적절한 index와 짧은 transaction으로 수정한다", "대표값과 경계값, 실제 데이터 분포에서 결과 정합성과 plan·실행 시간·I/O를 비교한다", "MariaDB SQL Statements", "https://mariadb.com/docs/server/reference/sql-statements", ["SELECT star 비용", "COUNT 성능", "JOIN 순서와 cardinality", "복합 인덱스 열 순서", "LIKE 검색", "NULL 비교", "NOT IN과 NULL", "OFFSET 페이지네이션", "윈도 함수", "GROUP BY 메모리", "서브쿼리와 JOIN 비교", "UPSERT 경쟁", "격리 수준", "재귀 CTE 무한 순환", "대량 INSERT", "삭제와 공간 회수"]),
  domain("인프라", "infrastructure", "컴퓨트, 네트워크, DNS, load balancer, 저장소와 오케스트레이션이 연결된 기반 환경", "provider event, flow log, DNS 결과, health, 자원 사용량과 애플리케이션 trace를 계층별로 확인한다", "blast radius를 제한하고 immutable 변경, 선언형 구성, readiness와 자동 rollback 기준을 둔다", "장애 주입, zone 실패, 확장, 인증서·DNS 전환과 복구 훈련으로 목표 RTO/RPO를 검증한다", "Kubernetes Documentation", "https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/", ["DNS 간헐 실패", "load balancer health 오판", "CPU throttling", "메모리 eviction", "스토리지 IOPS 포화", "readiness 오설정", "autoscaling 진동", "노드 drain", "인증서 교체", "방화벽 규칙", "NAT 포트 고갈", "멀티 AZ 장애", "Terraform drift", "비밀 관리", "비용 이상 증가", "재해 복구 훈련"]),
  domain("Spring Boot", "spring-boot", "Spring container, transaction proxy, embedded server와 외부 dependency로 구성된 Spring Boot 서비스", "Actuator metric, trace, thread dump, Hikari pool, transaction과 configuration property source를 확인한다", "proxy와 transaction 경계를 명확히 하고 외부 호출을 긴 DB transaction 밖으로 옮기며 설정을 타입으로 검증한다", "통합 테스트와 부하 테스트에서 pool, lock, p99, graceful shutdown과 오류 응답 계약을 확인한다", "Spring Boot Documentation", "https://docs.spring.io/spring-boot/reference/", ["Transactional self invocation", "커넥션 풀 고갈", "설정 우선순위", "Bean 순환 참조", "JPA N+1", "lazy loading 오류", "트랜잭션 rollback 오해", "스레드 풀 포화", "외부 API timeout", "validation 누락", "예외 응답 계약", "Actuator 보안", "graceful shutdown", "profile 오배포", "캐시 stale", "메시지 중복 처리"]),
];

function domain(
  category: string,
  slug: string,
  system: string,
  observe: string,
  action: string,
  verify: string,
  referenceName: string,
  referenceUrl: string,
  topics: string[],
): Domain {
  return { category, slug, system, observe, action, verify, reference: [referenceName, referenceUrl], topics };
}

const concerns: Array<[RegExp, Concern]> = [
  [/메모리|객체|heap|RSS|GC|누수|OOM|Buffer/i, { tag: "Memory", diagnosis: "메모리 문제는 한 시점의 사용률이 아니라 시간에 따른 할당률, 작업 종료 뒤 기준선과 참조 경로를 봐야 합니다. heap과 native·buffer·파일 캐시를 분리하면 제한을 늘려야 하는지, 참조를 끊어야 하는지가 달라집니다.", resolution: "반복 횟수, 컬렉션, queue와 cache에 상한을 두고 상태를 만든 소유자가 listener·timer·handle까지 정리하게 합니다. 메모리 제한 상향은 원인 수정 뒤의 안전 여유로만 사용합니다.", verification: "동일 부하를 충분히 오래 유지한 뒤 GC 이후 live set과 RSS 기준선, allocation rate, 처리량과 pause가 함께 안정되는지 확인합니다." }],
  [/속도|성능|느린|지연|병목|비용|렌더|memo|COUNT|JOIN|cardinality|쿼리|직렬화|압축/i, { tag: "Performance", diagnosis: "빠르다는 인상 대신 런타임 버전, warm-up, 입력 분포, p50·p95·p99와 CPU·I/O·할당량을 기록합니다. 같은 결과와 오류 처리를 제공하지 않는 두 구현의 숫자는 비교 자료가 아닙니다.", resolution: "profiler와 실행 계획에서 가장 큰 비용을 먼저 줄입니다. 메서드 하나를 바꾸는 micro optimization보다 알고리즘 복잡도, 데이터 왕복, 복사와 직렬화 횟수를 먼저 고칩니다.", verification: "대표 입력과 최악 입력을 분리해 독립된 프로세스로 반복하고 처리량 증가가 오류율, 메모리, 가독성과 운영 복잡성을 악화시키지 않았는지 확인합니다." }],
  [/무한|반복|loop|재귀|순환/i, { tag: "Loop Safety", diagnosis: "종료 조건이 외부 입력이나 반복 중 바뀌는 값에 의존하는지 확인합니다. 반복마다 새 객체·Promise·로그가 생기면 CPU뿐 아니라 heap, queue와 로그 디스크도 함께 소진됩니다.", resolution: "최대 반복·재귀 깊이, 실행 시간, 출력 크기와 취소 신호를 코드 경계에 둡니다. 신뢰할 수 없는 코드는 별도 worker나 process에서 강제 종료가 가능해야 합니다.", verification: "의도적인 비종료 입력과 큰 입력을 넣어 제한 시간 안에 중단되고 task·메모리·파일·연결이 남지 않는지 검사합니다." }],
  [/동시|경쟁|lock|deadlock|트랜잭션|중복|멱등|race|UPSERT/i, { tag: "Concurrency", diagnosis: "동시성 문제는 단일 성공으로 확인할 수 없습니다. 자원 획득 순서, transaction 범위, retry와 timeout을 그린 뒤 lock owner·waiter와 중복 요청 ID를 같은 시각으로 모읍니다.", resolution: "lock 순서를 일관되게 하고 critical section을 줄이며 DB 제약과 idempotency key로 최종 불변식을 지킵니다. retry에는 횟수 제한, backoff와 jitter를 두고 이미 반영됐을 가능성을 먼저 확인합니다.", verification: "barrier를 사용한 동시 테스트와 실패 주입으로 중복 결과, 교착, lost update와 retry 폭풍이 없는지 검증합니다." }],
  [/캐시|stale|정적|CDN|재검증/i, { tag: "Caching", diagnosis: "브라우저, CDN, framework, application과 DB cache를 각각 분리합니다. cache key, TTL, tag, 소유 instance와 변경 직후 허용할 stale 시간을 적어야 어디가 오래된 값을 주는지 알 수 있습니다.", resolution: "데이터 변경 지점에서 정확한 key나 tag를 무효화하고 사용자별 응답은 공유 cache에서 제외합니다. 다중 instance에서는 process local 무효화만으로 일관성이 생기지 않습니다.", verification: "cold, hit, stale, mutation 직후, 여러 instance와 rolling deployment 조건에서 응답 header와 실제 값을 함께 확인합니다." }],
  [/보안|권한|인증|secret|비밀|cookie|CORS|TLS|민감|sandbox/i, { tag: "Security", diagnosis: "인증 여부와 자원 권한을 분리하고 신뢰 경계를 통과하는 header, URL, file, token과 log를 추적합니다. 화면에서 버튼을 숨긴 것은 server 권한 검사의 증거가 아닙니다.", resolution: "server의 데이터 접근 경계마다 권한을 확인하고 최소 권한, 입력 크기·형식 검증, 비밀 저장소와 안전한 오류 응답을 적용합니다.", verification: "미로그인 사용자, 다른 tenant 식별자, 변조된 입력, 만료 token과 우회 route를 자동 테스트하고 audit log까지 확인합니다." }],
  [/배포|이미지|빌드|rollback|교체|reload|runner|pipeline|Actions|CI|자산/i, { tag: "Delivery", diagnosis: "source, build artifact, configuration과 DB schema 버전을 나눠 어느 조합에서 실패했는지 확인합니다. process가 다시 떴다는 사실은 readiness나 핵심 기능 정상의 증거가 아닙니다.", resolution: "한 번 만든 immutable artifact를 승격하고 readiness 뒤 traffic 편입, 이전 version drain, 자동 rollback 기준과 하위 호환 schema 변경을 적용합니다.", verification: "새·구 버전이 공존하는 rolling deployment, 취소, 재시도와 rollback을 운영과 같은 순서로 검증합니다." }],
  [/502|504|네트워크|DNS|연결|socket|ECONN|timeout|WebSocket|SSE|프록시|포트/i, { tag: "Networking", diagnosis: "DNS, TCP, TLS, proxy와 application 구간을 나눠 connect·header·response 시간을 측정합니다. 마지막에 보인 HTTP status 하나로 실패 지점을 추측하지 않습니다.", resolution: "잘못된 주소와 신뢰 header를 바로잡고 각 계층의 timeout budget, keep-alive 수명과 connection pool을 일관되게 설정합니다.", verification: "지연, 연결 거절, 중간 종료와 DNS 변경을 주입해 오류가 제한 시간 안에 분류되고 socket이 반환되는지 확인합니다." }],
];

const defaultConcern: Concern = {
  tag: "Reliability",
  diagnosis: "기대 결과와 실제 결과를 나누고 둘이 달라지는 가장 작은 입력·설정·상태를 찾습니다. 확인하지 않은 원인을 사실처럼 단정하지 않습니다.",
  resolution: "확인된 원인과 직접 맞닿은 코드나 설정만 우선 수정합니다. 주제와 무관한 추상화나 운영 장치를 함께 추가하지 않습니다.",
  verification: "주제에 맞는 정상·경계·실패 조건을 다시 실행하고 수정 전 재현 사례가 사라졌는지 확인합니다.",
};

const focusedConcerns: Record<string, Concern> = {
  Accessibility: {
    tag: "Accessibility",
    diagnosis: "시각적 모양만 보지 않고 DOM 의미, 접근성 트리, accessible name과 키보드 순서를 나눠 확인합니다. 자동 검사 통과만으로 실제 조작 가능성을 보장하지 않습니다.",
    resolution: "가능하면 의미가 맞는 native HTML을 사용하고, 필요한 이름·상태·관계를 코드에 명시합니다. ARIA로 잘못된 HTML 동작을 덮지 않습니다.",
    verification: "키보드만으로 조작하고 200% 확대, screen reader와 자동 접근성 검사에서 이름·역할·상태·포커스 순서를 확인합니다.",
  },
  Markup: {
    tag: "HTML Semantics",
    diagnosis: "원본 문자열, browser가 보정한 DOM과 실제 기본 동작을 구분합니다. validator 오류 위치와 DOM에서 달라진 구조를 함께 보면 원인을 좁힐 수 있습니다.",
    resolution: "문서 구조와 요소의 기본 의미를 먼저 바로잡고 JavaScript와 ARIA는 native HTML로 표현할 수 없는 동작만 보완합니다.",
    verification: "validator, DOM, keyboard와 JavaScript 비활성 조건에서 링크·폼·문서 구조의 핵심 흐름이 유지되는지 확인합니다.",
  },
  Layout: {
    tag: "CSS Layout",
    diagnosis: "computed style만 보지 않고 containing block, intrinsic size, overflow와 stacking context를 확인합니다. 어떤 box가 크기를 결정하는지부터 찾습니다.",
    resolution: "부모와 자식의 크기 제약을 명시하고 문제를 만든 최소 layout 규칙만 고칩니다. 임의의 큰 z-index나 고정 높이로 증상을 가리지 않습니다.",
    verification: "지원 viewport, 200% 확대, 긴 문자열, 동적 콘텐츠와 keyboard focus 조건에서 잘림·겹침·예상 밖 scroll이 없는지 확인합니다.",
  },
  Reactivity: {
    tag: "UI State",
    diagnosis: "render에서 계산할 값, 사용자가 소유한 state와 외부 시스템 동기화를 구분합니다. update를 시작한 값과 다시 update된 dependency를 따라가면 순환 원인을 찾을 수 있습니다.",
    resolution: "파생값은 가능한 한 render나 computed에서 계산하고 effect·watch는 외부 동기화에만 둡니다. 비동기 작업은 최신 요청 식별자나 취소 신호와 cleanup을 갖게 합니다.",
    verification: "초기 render, 연속 입력, 느린 응답의 순서 역전, unmount와 SSR hydration에서 state·DOM·cleanup이 기대한 순서로 바뀌는지 확인합니다.",
  },
  GitHistory: {
    tag: "Git History",
    diagnosis: "working tree, index와 commit graph 중 어디가 예상과 다른지 먼저 나눕니다. 명령을 실행하기 전 현재 branch·HEAD와 변경 파일을 확인해야 복구 기준을 잃지 않습니다.",
    resolution: "공유된 commit과 로컬 변경을 구분하고, 되돌릴 ref를 확보한 뒤 목적에 맞는 가장 작은 Git 명령을 사용합니다.",
    verification: "`git status`, 필요한 `git diff`와 commit graph를 다시 확인하고 새 clone이나 별도 worktree에서도 기대한 history와 파일이 재현되는지 검사합니다.",
  },
  ResourceLifecycle: {
    tag: "Resource Lifecycle",
    diagnosis: "heap 사용량과 열린 file·socket·timer·listener를 분리합니다. 작업이 끝난 뒤에도 handle 수가 기준선으로 돌아오지 않는지 확인합니다.",
    resolution: "자원을 만든 코드가 성공·실패·취소 경로 모두에서 닫도록 수명주기를 한곳에 둡니다. timeout과 finally·cleanup을 짝으로 관리합니다.",
    verification: "정상 완료, 중간 오류와 취소를 반복한 뒤 열린 handle·descriptor·task 수가 기준선으로 돌아오고 다음 작업이 정상 실행되는지 확인합니다.",
  },
  DependencyGraph: {
    tag: "Dependency Graph",
    diagnosis: "두 module·package가 서로 import하는지, runtime 초기화 순서가 필요한지, 단순 type 의존인지 나눠 dependency graph에서 cycle을 확인합니다.",
    resolution: "공통 계약을 더 안쪽 module로 옮기거나 소유 방향을 하나로 정합니다. 지연 import나 forward reference는 경계를 바로 세울 수 없을 때만 제한적으로 사용합니다.",
    verification: "깨끗한 환경에서 build·test를 실행하고 두 module을 서로 다른 순서로 불러도 초기화 값과 dependency resolution이 같게 유지되는지 확인합니다.",
  },
  DataCorrectness: {
    tag: "Data Correctness",
    diagnosis: "기대하는 행·열·순서와 NULL·중복·timezone 처리 계약을 먼저 적고 실제 결과와 execution plan을 별도로 확인합니다.",
    resolution: "결과 계약을 만족하는 가장 단순한 query와 짧은 transaction에서 시작하고 index는 실제 predicate·정렬·데이터 분포를 보고 추가합니다.",
    verification: "대표값, NULL, 중복, 경계 크기와 필요한 동시 실행에서 결과 정합성을 먼저 확인한 뒤 plan, rows와 I/O 비용을 비교합니다.",
  },
  TransactionRollback: {
    tag: "Data Correctness",
    diagnosis: "호출이 Spring transaction proxy를 통과했는지, 밖으로 전달된 예외 타입이 무엇인지, 메서드가 예외를 잡거나 다른 타입으로 바꿨는지와 실제 rollback rule을 순서대로 확인합니다.",
    resolution: "기본 규칙이 요구와 다를 때만 `rollbackFor`나 `noRollbackFor`로 예외 계약을 명시하고, 원인 예외를 숨기는 catch나 transaction 경계를 우회하는 내부 호출을 함께 바로잡습니다.",
    verification: "통합 테스트에서 unchecked exception, checked exception과 명시한 예외를 각각 발생시켜 DB 변경이 commit 또는 rollback되는지 실제 저장 결과로 확인합니다.",
  },
};


const jsArrayBenchmark = [
  "```js",
  "const values = Array.from({ length: 100_000 }, (_, i) => i);",
  "const cases = {",
  "  forLoop() { let sum = 0; for (let i = 0; i < values.length; i += 1) sum += values[i]; return sum; },",
  "  forOf() { let sum = 0; for (const value of values) sum += value; return sum; },",
  "  reduce() { return values.reduce((sum, value) => sum + value, 0); },",
  "};",
  "for (const fn of Object.values(cases)) for (let i = 0; i < 20; i += 1) fn(); // warm-up",
  "for (const [name, fn] of Object.entries(cases)) {",
  "  const samples = []; let checksum = 0;",
  "  for (let run = 0; run < 30; run += 1) {",
  "    const start = performance.now(); checksum ^= fn(); samples.push(performance.now() - start);",
  "  }",
  "  samples.sort((a, b) => a - b);",
  "  console.log(name, { median: samples[15], p95: samples[28], checksum });",
  "}",
  "```",
].join("\n");

const jsFunctionBenchmark = [
  "```js",
  "function add(left, right) { return left + right; }",
  "const arrow = (left, right) => left + right;",
  "const addOne = add.bind(null, 1);",
  "const cases = {",
  "  direct() { let sum = 0; for (let i = 0; i < 100_000; i += 1) sum += add(i, 1); return sum; },",
  "  arrow() { let sum = 0; for (let i = 0; i < 100_000; i += 1) sum += arrow(i, 1); return sum; },",
  "  bound() { let sum = 0; for (let i = 0; i < 100_000; i += 1) sum += addOne(i); return sum; },",
  "};",
  "for (const fn of Object.values(cases)) for (let i = 0; i < 20; i += 1) fn(); // warm-up",
  "for (const [name, fn] of Object.entries(cases)) {",
  "  const samples = []; let checksum = 0;",
  "  for (let run = 0; run < 30; run += 1) {",
  "    const start = performance.now(); checksum ^= fn(); samples.push(performance.now() - start);",
  "  }",
  "  samples.sort((a, b) => a - b);",
  "  console.log(name, { median: samples[15], p95: samples[28], checksum });",
  "}",
  "```",
].join("\n");

const jsMapBenchmark = [
  "```js",
  "const keys = Array.from({ length: 100_000 }, (_, i) => `key-${i}`);",
  "const map = new Map(keys.map((key, i) => [key, i]));",
  "const object = Object.fromEntries(keys.map((key, i) => [key, i]));",
  "const cases = {",
  "  map() { let sum = 0; for (const key of keys) sum += map.get(key); return sum; },",
  "  object() { let sum = 0; for (const key of keys) sum += object[key]; return sum; },",
  "};",
  "// 삽입·조회·삭제를 한 숫자로 섞지 말고 workload별로 같은 warm-up과 반복 측정을 적용합니다.",
  "```",
].join("\n");

const jsAsyncBenchmark = [
  "```js",
  "const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));",
  "async function task(id) { await wait(20); return id; }",
  "async function sequential(ids) { const out = []; for (const id of ids) out.push(await task(id)); return out; }",
  "async function allAtOnce(ids) { return Promise.all(ids.map(task)); }",
  "async function limited(ids, width = 8) {",
  "  const out = [];",
  "  for (let i = 0; i < ids.length; i += width) out.push(...await Promise.all(ids.slice(i, i + width).map(task)));",
  "  return out;",
  "}",
  "// 지연뿐 아니라 peak active task, 오류율, heap과 하위 service의 rate limit을 함께 기록합니다.",
  "```",
].join("\n");

const jsJsonBenchmark = [
  "```js",
  "const sizes = [100, 10_000, 100_000];",
  "for (const size of sizes) {",
  "  const payload = Array.from({ length: size }, (_, id) => ({ id, name: `item-${id}`, active: id % 2 === 0 }));",
  "  const samples = []; let bytes = 0;",
  "  for (let warm = 0; warm < 10; warm += 1) JSON.stringify(payload); // warm-up",
  "  for (let run = 0; run < 30; run += 1) {",
  "    const start = performance.now(); const json = JSON.stringify(payload);",
  "    samples.push(performance.now() - start); bytes ^= json.length;",
  "  }",
  "  samples.sort((a, b) => a - b);",
  "  console.log({ size, median: samples[15], p95: samples[28], bytes });",
  "}",
  "```",
].join("\n");

const pythonBenchmark = [
  "```python",
  "from statistics import median",
  "from timeit import repeat",
  "",
  "setup = \"values = list(range(100_000))\"",
  "cases = {",
  "    \"for_append\": \"out = []\\nfor v in values:\\n    out.append(v * 2)\",",
  "    \"comprehension\": \"out = [v * 2 for v in values]\",",
  "    \"map\": \"out = list(map(lambda v: v * 2, values))\",",
  "}",
  "for name, statement in cases.items():",
  "    samples = repeat(statement, setup=setup, number=50, repeat=7)",
  "    print(name, {\"min\": min(samples), \"median\": median(samples)})",
  "```",
].join("\n");

const pythonGeneratorBenchmark = [
  "```python",
  "from time import perf_counter",
  "from tracemalloc import get_traced_memory, start, stop",
  "",
  "def measure(name, factory):",
  "    start()",
  "    started = perf_counter()",
  "    checksum = sum(factory())",
  "    elapsed = perf_counter() - started",
  "    _, peak = get_traced_memory()",
  "    stop()",
  "    print(name, {'seconds': elapsed, 'peak_bytes': peak, 'checksum': checksum})",
  "",
  "size = 1_000_000",
  "measure('list', lambda: [value * 2 for value in range(size)])",
  "measure('generator', lambda: (value * 2 for value in range(size)))",
  "```",
].join("\n");

const pythonConcurrencyBenchmark = [
  "```python",
  "from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor",
  "from time import perf_counter",
  "",
  "def cpu_work(value: int) -> int:",
  "    return sum(i * i for i in range(value))",
  "",
  "def run(executor_type, values):",
  "    started = perf_counter()",
  "    with executor_type(max_workers=4) as executor:",
  "        result = list(executor.map(cpu_work, values))",
  "    return perf_counter() - started, sum(result)",
  "",
  "if __name__ == \"__main__\":",
  "    values = [200_000] * 20",
  "    for executor_type in (ThreadPoolExecutor, ProcessPoolExecutor):",
  "        print(executor_type.__name__, run(executor_type, values))",
  "```",
].join("\n");

const pythonProcessTransferBenchmark = [
  "```python",
  "from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor",
  "from time import perf_counter",
  "",
  "def payload_size(payload: bytes) -> int:",
  "    return len(payload)",
  "",
  "if __name__ == '__main__':",
  "    for size in (1_024, 10 * 1024 * 1024):",
  "        payload = b'x' * size",
  "        for executor_type in (ThreadPoolExecutor, ProcessPoolExecutor):",
  "            with executor_type(max_workers=2) as executor:",
  "                list(executor.map(payload_size, [b'warm-up'] * 4))",
  "                started = perf_counter()",
  "                result = list(executor.map(payload_size, [payload] * 20))",
  "                print(size, executor_type.__name__, perf_counter() - started, sum(result))",
  "```",
].join("\n");

const pythonExceptionBenchmark = [
  "```python",
  "from statistics import median",
  "from timeit import repeat",
  "",
  "setup = '''",
  "data = {str(i): i for i in range(1_000)}",
  "keys = [str(i % 1_100) for i in range(100_000)]",
  "def with_exception():",
  "    total = 0",
  "    for key in keys:",
  "        try: total += data[key]",
  "        except KeyError: pass",
  "    return total",
  "def with_get():",
  "    total = 0",
  "    for key in keys:",
  "        value = data.get(key)",
  "        if value is not None: total += value",
  "    return total",
  "'''",
  "for name in (\"with_exception\", \"with_get\"):",
  "    samples = repeat(f\"result = {name}()\", setup=setup, number=10, repeat=7)",
  "    print(name, {\"min\": min(samples), \"median\": median(samples)})",
  "```",
].join("\n");

const javaBenchmark = [
  "```java",
  "@State(Scope.Thread)",
  "public class LoopBenchmark {",
  "  private int[] values;",
  "  @Setup public void setup() { values = IntStream.range(0, 100_000).toArray(); }",
  "  @Benchmark public long loop() { long sum = 0; for (int v : values) sum += v; return sum; }",
  "  @Benchmark public long stream() { return Arrays.stream(values).asLongStream().sum(); }",
  "}",
  "// 예: -wi 5 -i 10 -f 3. warm-up, measurement, fork 결과를 모두 보관합니다.",
  "```",
].join("\n");

const javaStringBenchmark = [
  "```java",
  "@State(Scope.Thread)",
  "public class StringBenchmark {",
  "  @Param({\"10\", \"1000\"}) int size;",
  "  @Benchmark public String plusInLoop() {",
  "    String result = \"\"; for (int i = 0; i < size; i++) result += i; return result;",
  "  }",
  "  @Benchmark public String builder() {",
  "    StringBuilder result = new StringBuilder(); for (int i = 0; i < size; i++) result.append(i); return result.toString();",
  "  }",
  "}",
  "// 예: -wi 5 -i 10 -f 3. 작은 고정식의 +와 반복문 안 누적은 별도 사례입니다.",
  "```",
].join("\n");

const sqlCountBenchmark = [
  "```sql",
  "-- 전체 건수가 필요한 경우",
  "ANALYZE FORMAT=JSON SELECT COUNT(*) FROM orders WHERE customer_id = 42;",
  "-- 존재 여부만 필요한 경우. 반환 의미가 다르므로 같은 기능이라고 부르지 않습니다.",
  "ANALYZE FORMAT=JSON SELECT EXISTS(SELECT 1 FROM orders WHERE customer_id = 42);",
  "```",
].join("\n");

const sqlPaginationBenchmark = [
  "```sql",
  "ANALYZE FORMAT=JSON SELECT id, created_at FROM orders ORDER BY id DESC LIMIT 50 OFFSET 100000;",
  "ANALYZE FORMAT=JSON SELECT id, created_at FROM orders WHERE id < 900000 ORDER BY id DESC LIMIT 50;",
  "-- keyset 후보는 임의 page 이동 대신 마지막 id를 cursor로 전달하는 API 계약이 필요합니다.",
  "```",
].join("\n");

const sqlJoinBenchmark = [
  "```sql",
  "ANALYZE FORMAT=JSON",
  "SELECT c.id, (SELECT COUNT(*) FROM orders o WHERE o.customer_id = c.id) AS order_count",
  "FROM customers c WHERE c.active = TRUE;",
  "",
  "ANALYZE FORMAT=JSON",
  "SELECT c.id, COUNT(o.id) AS order_count",
  "FROM customers c LEFT JOIN orders o ON o.customer_id = c.id",
  "WHERE c.active = TRUE GROUP BY c.id;",
  "```",
].join("\n");

const sqlInsertBenchmark = [
  "```sql",
  "START TRANSACTION;",
  "INSERT INTO events (event_key, payload) VALUES",
  "  ('event-1', '{\"ok\":true}'),",
  "  ('event-2', '{\"ok\":true}'),",
  "  ('event-3', '{\"ok\":true}');",
  "ROLLBACK; -- 검증 run은 운영 데이터를 남기지 않습니다.",
  "-- 1·100·1,000행 batch를 client에서 반복해 왕복, packet, lock과 redo/binlog 양을 함께 기록합니다.",
  "```",
].join("\n");

const nodeStreamBenchmark = [
  "```js",
  "import { createReadStream } from 'node:fs';",
  "import { createHash } from 'node:crypto';",
  "import { pipeline } from 'node:stream/promises';",
  "import { Writable } from 'node:stream';",
  "",
  "const hash = createHash('sha256');",
  "let bytes = 0;",
  "const sink = new Writable({",
  "  write(chunk, _encoding, callback) { bytes += chunk.length; hash.update(chunk); callback(); },",
  "});",
  "await pipeline(createReadStream('large.bin', { highWaterMark: 64 * 1024 }), sink);",
  "console.log({ bytes, digest: hash.digest('hex'), rss: process.memoryUsage().rss });",
  "```",
].join("\n");

const nodeJsonBenchmark = [
  "```js",
  "import { performance } from 'node:perf_hooks';",
  "const payload = Array.from({ length: 100_000 }, (_, id) => ({ id, name: `item-${id}` }));",
  "for (let i = 0; i < 10; i += 1) JSON.stringify(payload); // warm-up",
  "const samples = []; let bytes = 0;",
  "for (let run = 0; run < 30; run += 1) {",
  "  const start = performance.now(); const body = JSON.stringify(payload);",
  "  samples.push(performance.now() - start); bytes ^= body.length;",
  "}",
  "samples.sort((a, b) => a - b);",
  "console.log({ median: samples[15], p95: samples[28], bytes });",
  "// event-loop delay와 응답 p99는 별도의 HTTP 부하 테스트에서 동시에 수집합니다.",
  "```",
].join("\n");

const performanceProfiles: PerformanceProfile[] = [
  {
    matches: (category, topic) => category === "JavaScript" && /Array 메서드/.test(topic),
    question: "같은 숫자 합계를 만드는 `for`, `for...of`와 `reduce`의 비용은 현재 runtime에서 어떻게 다른가",
    invariant: "세 후보가 같은 숫자 합계와 오류 동작을 만들어야 합니다. 새 배열을 만드는 `map`·`filter`는 결과 계약이 달라 이 측정 후보에서 제외합니다.",
    dataset: "작은 배열 100개, 중간 배열 10만 개, 객체 원소와 숫자 원소를 나누고 현재 지원하는 browser·Node version에서 각각 측정합니다.",
    rows: [["for", "index와 조기 종료를 세밀하게 제어", "명령형 상태 변경이 늘 수 있음"], ["for...of", "iterator 기반의 읽기 쉬운 순회", "runtime·입력 형태에 따라 iterator 비용이 달라짐"], ["reduce", "하나의 누적값으로 접는 의도가 분명", "callback과 복잡한 accumulator 비용"]],
    code: jsArrayBenchmark,
    interpretation: "단순 합계에서는 loop가 유리할 가능성이 있지만 JIT와 입력 형태에 따라 차이는 바뀝니다. 결과 배열이 필요한 작업에는 이 순위를 적용하지 않고 `map`·`filter`를 별도 계약으로 측정합니다.",
    reference: ["MDN performance.now", "https://developer.mozilla.org/docs/Web/API/Performance/now"],
  },
  {
    matches: (category, topic) => category === "JavaScript" && /함수 호출 방식/.test(topic),
    question: "일반 함수, arrow function과 bound function의 호출 비용은 실제 병목인가",
    invariant: "세 후보가 같은 숫자 결과와 `this` 의미를 제공하는 경우만 비교합니다. 문법 선택으로 의미가 달라지면 성능 후보가 아닙니다.",
    dataset: "호출 100회·10만 회, 같은 argument 형태와 polymorphic input을 나누고 browser·Node version별로 측정합니다.",
    rows: [["일반 함수", "동적 `this`나 prototype method가 필요", "호출 문맥에 따라 `this`가 달라질 수 있음"], ["arrow function", "lexical `this`와 callback", "constructor로 사용할 수 없음"], ["bound function", "receiver·일부 인자를 고정", "새 function object와 별도 호출 경계"]],
    code: jsFunctionBenchmark,
    interpretation: "현대 JIT는 단순 호출을 inline할 수 있어 문법만으로 고정 순위를 만들 수 없습니다. profile에서 호출이 실제 hot path일 때만 지원 runtime으로 재측정합니다.",
    reference: ["MDN Functions", "https://developer.mozilla.org/docs/Web/JavaScript/Guide/Functions"],
  },
  {
    matches: (category, topic) => category === "JavaScript" && /Map과 Object/.test(topic),
    question: "동적 key lookup에서 `Map`과 일반 object 중 무엇을 선택할까",
    invariant: "문자열 key만 쓰는지, 삽입 순회가 필요한지, JSON 직렬화가 필요한지와 삭제 빈도를 같게 둡니다.",
    dataset: "key 100개·10만 개, hit 90%·miss 50%, 삽입·조회·삭제 workload를 나누고 prototype 없는 object도 별도 후보로 둡니다.",
    rows: [["Map", "동적 key, 잦은 삽입·삭제, size와 iterator가 필요할 때", "JSON 변환 계약을 직접 정해야 함"], ["Object.create(null)", "문자열 key와 JSON에 가까운 record", "size·iteration API와 type guard가 별도 필요"], ["일반 object", "필드가 고정된 domain record", "임의 사용자 key 저장소로 쓰면 prototype과 key coercion을 고려"]],
    code: jsMapBenchmark,
    interpretation: "두 구조는 의미가 먼저 다릅니다. microbenchmark의 lookup 한 항목보다 serialization, key type, iteration과 memory를 포함한 실제 workload로 결정합니다.",
    reference: ["MDN Map", "https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Map"],
  },
  {
    matches: (category, topic) => category === "JavaScript" && /async 반복문/.test(topic),
    question: "직렬 `await`, `Promise.all`, 제한 동시성 중 어떤 방식이 빠르고 안전한가",
    invariant: "같은 요청 수, timeout, retry, 오류 수집과 결과 순서를 보장해야 하며 대상 service가 허용하는 동시성 상한을 넘지 않습니다.",
    dataset: "지연 20ms·200ms, 오류율 0%·5%, 작업 10개·1,000개에서 총 시간뿐 아니라 active request, heap과 event loop delay를 기록합니다.",
    rows: [["for + await", "순서와 강한 rate limit이 필요", "독립 I/O도 직렬화해 총 시간이 길어질 수 있음"], ["Promise.all", "작고 독립적인 묶음을 동시에 처리", "큰 입력에서는 연결·메모리·하위 service를 한꺼번에 압박"], ["제한 동시성 queue", "대량 I/O를 일정 폭으로 처리", "queue 취소·오류·공정성 구현이 필요"]],
    code: jsAsyncBenchmark,
    interpretation: "`Promise.all`이 항상 빠른 것이 아니라 동시성 비용을 하위 시스템으로 넘깁니다. 처리량과 p99가 함께 좋아지는 폭을 찾고 그 값을 configuration과 load test로 지킵니다.",
    reference: ["MDN Promise.all", "https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise/all"],
  },
  {
    matches: (category, topic) => category === "JavaScript" && /JSON 직렬화/.test(topic),
    question: "`JSON.stringify`가 event loop를 막는 크기와 입력 모양은 어디부터인가",
    invariant: "동일한 field, 순서와 Unicode·BigInt 오류 계약을 유지합니다. field를 줄인 응답은 최적화가 아니라 API 계약 변경으로 따로 평가합니다.",
    dataset: "record 100·1만·10만 개, 짧은 문자열·Unicode·중첩 객체를 나누고 직렬화 시간, output byte, heap과 long task를 봅니다.",
    rows: [["main thread stringify", "작고 상한이 분명한 payload", "큰 입력에서는 한 번의 동기 작업이 event loop를 점유"], ["payload·field 축소", "소비자가 일부 field만 필요", "API version과 cache key 변경 필요"], ["worker·streaming protocol", "충분히 큰 CPU 작업 또는 첫 byte가 중요", "복사, chunk framing과 오류 계약 비용"]],
    code: jsJsonBenchmark,
    interpretation: "serializer 교체 전에 불필요한 data 조회와 응답 크기를 줄이는 편이 end-to-end 효과가 큰 경우가 많습니다. stringify 시간과 network transfer를 분리합니다.",
    reference: ["MDN JSON.stringify", "https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify"],
  },
  {
    matches: (category, topic) => category === "Python" && /for문과 comprehension/.test(topic),
    question: "같은 list를 만드는 일반 for, list comprehension과 `map`의 비용은 어떻게 다른가",
    invariant: "모든 후보가 같은 list 원소와 예외를 만들게 합니다. lazy iterator인 generator는 결과 계약이 달라 이 비교에서 제외합니다.",
    dataset: "원소 100개·10만 개에서 시간과 peak memory를 함께 측정하고 pure Python lambda와 C 구현 built-in을 구분합니다.",
    rows: [["list comprehension", "전체 list가 필요하고 표현이 단순", "입력 크기만큼 결과 memory 필요"], ["map + callable", "기존 callable을 적용해 list로 변환", "lambda·callable 구현에 따라 비용이 달라짐"], ["일반 for", "분기·logging·복잡한 상태 갱신", "단순 변환은 코드가 길어질 수 있음"]],
    code: pythonBenchmark,
    interpretation: "CPython version과 callable 종류에 따라 순위가 바뀝니다. 전체 list가 필요하지 않은 작업은 이 결과를 적용하지 않고 generator 계약으로 따로 비교합니다.",
    reference: ["Python timeit", "https://docs.python.org/3/library/timeit.html"],
  },
  {
    matches: (category, topic) => category === "Python" && /generator와 list/.test(topic),
    question: "같은 값을 끝까지 소비할 때 list와 generator의 peak Python allocation·실행 시간은 어떻게 다른가",
    invariant: "두 후보가 같은 값을 같은 순서로 만들고 checksum도 같아야 합니다. list의 재사용 가능성과 generator의 한 번 소비 계약은 별도로 기록합니다.",
    dataset: "원소 100개·10만 개·100만 개에서 전체 소비와 첫 값까지만 소비하는 사례를 나눠 elapsed time과 tracemalloc peak를 봅니다.",
    rows: [["list", "여러 번 순회·random access가 필요", "전체 결과를 즉시 보관"], ["generator", "한 번 순회하고 streaming 소비", "재사용·길이·index 접근이 없고 source 수명이 iteration까지 유지"]],
    code: pythonGeneratorBenchmark,
    interpretation: "tracemalloc은 Python allocation을 보여 주지만 전체 process RSS와 native memory를 모두 설명하지 않습니다. generator는 무조건 빠른 도구가 아니라 peak memory와 첫 결과 시간을 바꾸는 선택입니다.",
    reference: ["Python tracemalloc", "https://docs.python.org/3/library/tracemalloc.html"],
  },
  {
    matches: (category, topic) => category === "Python" && /GIL과 CPU/.test(topic),
    question: "pure Python CPU 작업에서 thread와 process가 core를 사용하는 방식은 어떻게 다른가",
    invariant: "같은 결과, timeout, 취소와 오류 전파를 맞추고 process 후보에는 serialization과 startup 비용을 포함합니다.",
    dataset: "CPU 계산과 blocking I/O를 분리하고 payload 1KB·10MB, 작업 10개·1,000개에서 wall time, CPU time, RSS와 context switch를 봅니다.",
    rows: [["thread", "GIL을 놓는 I/O·native extension", "pure Python CPU 작업은 core 활용이 제한될 수 있음"], ["process", "격리된 CPU-bound Python 작업", "startup, IPC, pickle과 memory 복제 비용"]],
    code: pythonConcurrencyBenchmark,
    interpretation: "이름만 바꾼 concurrency benchmark는 의미가 없습니다. 실제 callable이 GIL을 놓는지와 payload 전송 비용을 포함해야 합니다.",
    reference: ["Python concurrent.futures", "https://docs.python.org/3/library/concurrent.futures.html"],
  },
  {
    matches: (category, topic) => category === "Python" && /multiprocessing 직렬화/.test(topic),
    question: "process에 전달하는 payload 크기가 pickle·IPC 왕복 비용에 얼마나 영향을 주는가",
    invariant: "thread와 process 후보가 같은 bytes 길이와 오류를 반환하게 하고 executor startup과 payload 전송 측정을 구분합니다.",
    dataset: "payload 1KB·10MB, 작업 20개에서 pool을 미리 만든 뒤 wall time과 parent·worker RSS를 기록합니다.",
    rows: [["thread pool", "같은 process 안에서 객체를 공유할 수 있는 작업", "pure Python CPU 병렬성은 GIL 영향을 받음"], ["process pool", "격리와 CPU core 사용이 필요한 작업", "argument·result pickle, IPC와 process memory 비용"], ["shared memory·file", "복사하기 큰 read-only data", "수명주기, 동기화와 cleanup을 직접 관리"]],
    code: pythonProcessTransferBenchmark,
    interpretation: "작은 계산에 큰 payload를 보내면 process 병렬화 이득보다 직렬화·복사 비용이 클 수 있습니다. 실제 작업의 계산량과 payload 비율로 다시 측정합니다.",
    reference: ["Python multiprocessing", "https://docs.python.org/3/library/multiprocessing.html"],
  },
  {
    matches: (category, topic) => category === "Python" && /예외 처리 성능/.test(topic),
    question: "예외가 드문 경로와 자주 발생하는 입력에서 `try/except`와 명시적 검사는 어떻게 달라지는가",
    invariant: "없는 key를 같은 값으로 처리하고 정상·오류 결과를 동일하게 유지합니다. `None`이 유효한 값이면 sentinel을 사용해 의미를 맞춥니다.",
    dataset: "miss 0%·1%·50%, key 100개·10만 개에서 CPython version별 시간과 allocation을 측정합니다.",
    rows: [["try/except", "실패가 정말 예외적이고 성공 경로가 단순", "예외가 잦으면 object·traceback 생성 비용이 반복"], ["dict.get / membership", "missing이 정상적인 분기", "조회 중복이나 sentinel 계약을 주의"], ["사전 validation", "외부 입력 오류를 한 경계에서 모아 안내", "검사와 실제 사용 사이 경쟁·중복 계산 가능"]],
    code: pythonExceptionBenchmark,
    interpretation: "Python의 예외는 올바른 오류 모델을 먼저 따릅니다. hot path에서 miss가 흔하고 profile로 확인됐을 때만 명시적 분기를 비교합니다.",
    reference: ["Python timeit", "https://docs.python.org/3/library/timeit.html"],
  },
  {
    matches: (category, topic) => category === "Java" && /Stream과 반복문/.test(topic),
    question: "JVM에서 loop, Stream과 collection 메서드의 실제 비용을 어떻게 비교할까",
    invariant: "같은 결과를 반환하고 dead-code elimination을 막습니다. boxing, 중간 collection, exception path와 parallel 여부를 명시합니다.",
    dataset: "원소 100개·10만 개, primitive·boxed value, 짧은 작업·비싼 작업을 나누고 JDK version, GC, heap과 CPU를 고정합니다.",
    rows: [["명령형 loop", "primitive 단순 순회와 세밀한 조기 종료", "복잡한 상태 변경은 검증과 병렬화가 어려움"], ["sequential Stream", "filter-map-reduce 의도가 선명한 pipeline", "boxing·lambda·pipeline overhead가 작은 작업에서 두드러질 수 있음"], ["parallel Stream", "충분히 크고 분할 가능한 CPU 작업", "common pool 경합, 결합 비용과 순서 보장 비용"]],
    code: javaBenchmark,
    interpretation: "JIT가 안정되기 전 한 번 잰 `nanoTime` 결과는 결론이 아닙니다. JMH fork와 warm-up을 사용하고 실제 service에서는 allocation rate와 p99도 다시 확인합니다.",
    reference: ["OpenJDK JMH", "https://openjdk.org/projects/code-tools/jmh/"],
  },
  {
    matches: (category, topic) => category === "Java" && /String 결합/.test(topic),
    question: "반복문 안 `String +`와 `StringBuilder.append`의 할당 차이는 언제 커지는가",
    invariant: "완전히 같은 문자열과 encoding 전 단계 결과를 반환하게 하고 작은 고정식과 반복 누적을 분리합니다.",
    dataset: "결합 10회·1,000회, 짧은 문자열·Unicode에서 JDK version, allocation rate와 GC를 JMH로 측정합니다.",
    rows: [["`+` 고정식", "짧고 고정된 표현", "compiler가 최적화할 수 있어 반복 누적과 결과가 다름"], ["`+` 반복 누적", "아주 작은 횟수", "중간 String 복사와 allocation이 반복될 수 있음"], ["StringBuilder", "반복·조건부 조립", "capacity와 공유 범위를 잘못 잡으면 memory·동시성 비용"]],
    code: javaStringBenchmark,
    interpretation: "가독성이 좋은 짧은 `+`까지 일괄 교체하지 않습니다. 반복 횟수와 allocation profile에서 차이가 확인되는 경로에 `StringBuilder`를 사용합니다.",
    reference: ["Java StringBuilder", "https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/StringBuilder.html"],
  },
  {
    matches: (category, topic) => category === "SQL" && /COUNT 성능/.test(topic),
    question: "`COUNT(*)`, `COUNT(column)`과 `EXISTS`는 언제 같은 질문이고 언제 다른가",
    invariant: "전체 row 수, NULL이 아닌 값 수와 존재 여부를 서로 다른 요구로 구분합니다.",
    dataset: "row 1천·1천만, 조건 selectivity 0.01%·50%, covering index 유무와 warm·cold buffer를 나눕니다.",
    rows: [["COUNT(*)", "조건에 맞는 전체 row 수", "많은 row를 확인해야 정확한 값을 반환"], ["COUNT(column)", "NULL이 아닌 값의 수", "NULL 의미가 COUNT(*)와 다름"], ["EXISTS", "한 건이라도 있는지만 확인", "전체 개수를 반환하지 않음"]],
    code: sqlCountBenchmark,
    interpretation: "존재 여부에 COUNT를 쓰는 것은 불필요한 전체 계산이 될 수 있지만 optimizer와 index에 따라 실제 plan은 달라집니다. 문법 이름보다 요구와 `ANALYZE` 결과로 판단합니다.",
    reference: ["MariaDB ANALYZE와 EXPLAIN", "https://mariadb.com/docs/server/reference/sql-statements/administrative-sql-statements/analyze-and-explain-statements"],
  },
  {
    matches: (category, topic) => category === "SQL" && /OFFSET 페이지네이션/.test(topic),
    question: "깊은 `OFFSET`과 keyset pagination의 지연·정합성 차이는 무엇인가",
    invariant: "정렬 key, tie-breaker와 삭제·삽입 중 page 중복 허용 범위를 API 계약에 명시합니다.",
    dataset: "첫 page·10만 번째 page, 동시 insert·delete, 복합 정렬과 index 유무에서 examined row와 시간을 봅니다.",
    rows: [["LIMIT/OFFSET", "임의 page 번호 이동", "깊은 page까지 앞 row를 건너뛰는 비용과 변경 중 중복·누락"], ["keyset/cursor", "다음·이전 연속 탐색", "안정된 unique 정렬 key와 opaque cursor 필요"]],
    code: sqlPaginationBenchmark,
    interpretation: "keyset은 OFFSET의 빠른 문법 대체가 아니라 pagination UX와 API 계약 변경입니다. 임의 page 이동이 꼭 필요한지도 제품 요구에서 확인합니다.",
    reference: ["MariaDB LIMIT", "https://mariadb.com/docs/server/reference/sql-statements/data-manipulation/selecting-data/limit"],
  },
  {
    matches: (category, topic) => category === "SQL" && /서브쿼리와 JOIN/.test(topic),
    question: "상관 subquery와 JOIN 집계 중 어느 plan이 실제 data에서 유리한가",
    invariant: "부모 row 보존, 중복과 NULL 결과를 동일하게 만들고 같은 isolation에서 비교합니다.",
    dataset: "부모 100·10만 row, 자식 0·1·100개인 skew와 index 유무에서 r_loops, examined row와 temp 사용을 봅니다.",
    rows: [["상관 subquery", "부모별 독립 집계가 명확하고 optimizer가 변환 가능", "outer row마다 subplan이 반복될 수 있음"], ["JOIN + GROUP BY", "한 번의 집합 처리", "중복 확대, group memory와 부모 보존 의미 확인"]],
    code: sqlJoinBenchmark,
    interpretation: "subquery라는 이유만으로 느리다고 단정하지 않습니다. optimizer 변환과 실제 `r_loops`를 확인하고 결과 row 수부터 대조합니다.",
    reference: ["MariaDB ANALYZE FORMAT=JSON", "https://mariadb.com/docs/server/reference/sql-statements/administrative-sql-statements/analyze-and-explain-statements/analyze-format-json"],
  },
  {
    matches: (category, topic) => category === "SQL" && /대량 INSERT/.test(topic),
    question: "한 행씩 INSERT와 multi-row batch는 어느 크기에서 처리량과 lock 비용이 균형을 이루는가",
    invariant: "같은 unique 제약, transaction 원자성, 부분 실패와 retry 계약을 적용합니다.",
    dataset: "batch 1·100·1,000행, payload 100B·10KB, 동시 writer 1·20에서 왕복, commit, redo/binlog, lock과 packet을 봅니다.",
    rows: [["row-by-row autocommit", "작고 독립적인 드문 쓰기", "network·fsync 왕복이 행마다 반복"], ["multi-row batch", "같은 transaction의 대량 입력", "packet·lock·rollback 단위가 커짐"], ["loader/COPY 계열", "검증된 대규모 적재", "제품별 문법, 권한과 별도 오류 처리"]],
    code: sqlInsertBenchmark,
    interpretation: "가장 큰 batch가 항상 좋은 것은 아닙니다. packet, transaction log, lock 유지 시간과 재시도 비용이 급증하기 전의 폭을 부하 테스트로 정합니다.",
    reference: ["MariaDB ANALYZE와 EXPLAIN", "https://mariadb.com/docs/server/reference/sql-statements/administrative-sql-statements/analyze-and-explain-statements"],
  },
  {
    matches: (category, topic) => category === "Node.js" && /stream backpressure/.test(topic),
    question: "Node.js에서 buffer 전체 처리와 stream 처리의 비용을 어떻게 비교할까",
    invariant: "같은 byte와 오류를 처리하고 backpressure, abort와 결과 순서를 동일하게 구현합니다.",
    dataset: "payload 1KB·1MB·100MB, 동시 요청 1·50·500에서 throughput, p99, event loop delay, heap·external·RSS를 기록합니다.",
    rows: [["전체 buffer/readFile", "작고 상한이 분명한 payload", "동시 대용량 입력에서 peak memory가 곱해짐"], ["stream pipeline", "큰 데이터와 일정한 memory 사용", "chunk 경계, backpressure와 오류 전달을 구현"]],
    code: nodeStreamBenchmark,
    interpretation: "stream은 무조건 더 빠른 것이 아니라 peak memory와 첫 byte 시간을 관리하는 도구입니다. 처리량뿐 아니라 writable backpressure와 취소 뒤 descriptor 정리를 확인합니다.",
    reference: ["Node.js Streams", "https://nodejs.org/api/stream.html"],
  },
  {
    matches: (category, topic) => category === "Node.js" && /JSON/.test(topic),
    question: "`JSON.stringify` 자체 비용과 실제 요청의 event loop delay·응답 p99를 어떻게 분리해 측정할까",
    invariant: "동일한 field와 JSON byte를 반환하고 오류·timeout 계약을 유지합니다.",
    dataset: "payload 1KB·1MB·50MB, 동시 요청 1·100에서 stringify 시간, output byte, event loop p99, heap·external·RSS를 봅니다.",
    rows: [["main thread stringify", "작고 제한된 payload", "큰 입력은 event loop를 동기적으로 점유"], ["응답 field·page 축소", "consumer가 전체 data를 쓰지 않음", "API와 cache 계약 변경"], ["worker/streaming format", "충분히 큰 CPU 비용·첫 byte 개선", "transfer, framing과 backpressure 복잡성"]],
    code: nodeJsonBenchmark,
    interpretation: "이 코드는 stringify 시간만 잽니다. event loop delay와 응답 p99는 HTTP 부하 테스트에서 별도로 수집하고, DB 조회·network 전송과 구분해 해석합니다.",
    reference: ["Node.js perf_hooks", "https://nodejs.org/api/perf_hooks.html"],
  },
  {
    matches: (category, topic) => category === "React" && /memo 오용/.test(topic),
    question: "React `memo`의 prop 비교 비용보다 건너뛴 render 비용이 큰 조건은 무엇인가",
    invariant: "memo 적용 전후 UI, event와 state update 결과를 같게 하고 stable prop과 매번 새로 만든 prop을 분리합니다.",
    dataset: "child render 비용을 작음·큼으로, prop 변경률을 0%·10%·100%로 나눠 production profiling build의 actualDuration과 commit 수를 봅니다.",
    rows: [["memo 없음", "render가 싸거나 prop이 자주 바뀜", "parent update마다 child render"], ["memo", "render가 비싸고 prop이 자주 같음", "매 update의 shallow comparison과 복잡성"], ["state·component 경계 조정", "불필요한 update source를 구조적으로 좁힘", "component API 재설계 비용"]],
    code: ["```tsx", "<Profiler id=\"Results\" onRender={(_, phase, actualDuration, baseDuration) => {", "  metrics.push({ phase, actualDuration, baseDuration });", "}}>", "  <Results items={items} />", "</Profiler>", "```"].join("\n"),
    interpretation: "memoization은 correctness 장치가 아닙니다. prop이 대부분 바뀌거나 render가 싸면 비교 비용과 복잡성만 늘 수 있으므로 실제 interaction에서 반복 개선되는지 봅니다.",
    reference: ["React Profiler", "https://react.dev/reference/react/Profiler"],
  },
  {
    matches: (category, topic) => category === "React" && /Context 광범위 재렌더/.test(topic),
    question: "Context value 변경이 실제로 어느 consumer까지 다시 render하게 만드는가",
    invariant: "같은 context 값과 UI를 제공하고 consumer 수·update 빈도와 provider value identity를 같게 둡니다.",
    dataset: "consumer 10·1,000개, 자주 바뀌는 값과 거의 고정된 값을 나눠 commit 수, actualDuration과 interaction latency를 기록합니다.",
    rows: [["단일 Context", "작고 함께 바뀌는 값", "한 값 변경이 넓은 consumer update를 유발"], ["Context 분리", "변경 빈도와 소비자가 다른 값", "provider와 public API 수 증가"], ["selector가 있는 external store", "큰 공유 상태의 일부 slice 구독", "별도 store·subscription 계약"]],
    code: ["```tsx", "<Profiler id=\"Consumers\" onRender={(_, phase, actualDuration) => {", "  samples.push({ phase, actualDuration });", "}}>", "  <ThemeContext.Provider value={themeValue}>", "    <SessionContext.Provider value={sessionValue}>{children}</SessionContext.Provider>", "  </ThemeContext.Provider>", "</Profiler>", "```"].join("\n"),
    interpretation: "Context는 무조건 느린 API가 아닙니다. 실제로 자주 바뀌는 value와 그것을 읽는 consumer 범위가 병목일 때만 분리 효과를 채택합니다.",
    reference: ["React useContext", "https://react.dev/reference/react/useContext"],
  },
  {
    matches: (category, topic) => category === "React" && /대형 목록 성능/.test(topic),
    question: "대형 React 목록에서 계산 비용과 실제 DOM node 수 중 어느 쪽이 병목인가",
    invariant: "동일한 row, 정렬, keyboard 이동과 screen reader 의미를 유지하고 initial render와 update interaction을 분리합니다.",
    dataset: "row 100·10,000개, viewport에 보이는 row 20·100개에서 DOM node 수, commit duration, input latency와 memory를 기록합니다.",
    rows: [["전체 render", "작고 단순한 목록", "화면 밖 DOM과 update 비용"], ["pagination", "page 단위 탐색이 제품 요구에 맞음", "page 이동과 server query 계약"], ["virtualization", "연속 scroll하는 큰 목록", "동적 높이, focus와 접근성 구현 비용"]],
    code: ["```tsx", "<Profiler id=\"Rows\" onRender={(_, phase, actualDuration) => {", "  samples.push({ phase, actualDuration, renderedRows: visibleRows.length });", "}}>", "  <Rows items={visibleRows} />", "</Profiler>", "```"].join("\n"),
    interpretation: "memo는 DOM node 수를 줄이지 않습니다. profiler에서 render 계산과 commit을 나누고 실제 요구가 허용할 때 pagination·virtualization을 검토합니다.",
    reference: ["React Profiler", "https://react.dev/reference/react/Profiler"],
  },
  {
    matches: (category, topic) => category === "Vue" && /deep watcher/.test(topic),
    question: "Vue deep watch의 traversal 비용은 중첩 객체 크기와 변경 방식에 따라 얼마나 달라지는가",
    invariant: "같은 중첩 변경을 감지하고 callback 결과를 같게 하며 전체 교체와 leaf mutation을 별도 사례로 둡니다.",
    dataset: "중첩 node 100·10,000개, leaf 1개 변경·root 전체 교체에서 watcher callback 수, update time과 heap을 기록합니다.",
    rows: [["deep watch", "모든 중첩 mutation을 관찰해야 함", "큰 graph traversal과 넓은 dependency"], ["특정 getter watch", "관심 leaf가 명확함", "관찰 field를 직접 유지"], ["shallowRef + immutable 교체", "root 단위 변경 계약", "내부 mutation만으로 update되지 않음"]],
    code: ["```ts", "app.config.performance = true;", "const state = reactive(loadTree());", "watch(() => state.settings.theme, recordThemeChange);", "```"].join("\n"),
    interpretation: "deep watcher와 DOM 목록 최적화는 다른 문제를 해결하므로 같은 후보 표에 두지 않습니다. 이 비교는 reactivity traversal과 callback 비용만 봅니다.",
    reference: ["Vue Watchers", "https://vuejs.org/guide/essentials/watchers.html"],
  },
  {
    matches: (category, topic) => category === "Vue" && /대형 목록 렌더링/.test(topic),
    question: "Vue 대형 목록에서 전체 DOM render와 virtualization의 initial·update 비용은 어떻게 다른가",
    invariant: "같은 row 내용, 정렬과 선택 상태를 유지하고 keyboard·screen reader 흐름도 검증합니다.",
    dataset: "row 100·10,000개, 보이는 row 20·100개에서 DOM node 수, component update time, scroll latency와 memory를 기록합니다.",
    rows: [["전체 render", "작고 자주 보이는 목록", "화면 밖 DOM node까지 생성"], ["pagination", "page 탐색이 요구에 맞음", "page state와 server query 필요"], ["virtualization", "큰 연속 scroll 목록", "높이 측정, focus와 접근성 비용"]],
    code: ["```ts", "app.config.performance = true;", "const visibleRows = computed(() => rows.value.slice(start.value, end.value));", "// performance marker와 실제 DOM node 수를 함께 기록합니다.", "```"].join("\n"),
    interpretation: "반응성 추적과 DOM 수는 별도 병목입니다. 이 글에서는 visible range에 따른 DOM·interaction 비용만 비교합니다.",
    reference: ["Vue Performance", "https://vuejs.org/guide/best-practices/performance.html"],
  },
];

export const CONTENT_START_DATE = "2023.08.13";
const ARCHIVE_END_DATE = "2026.08.12";
const ARCHIVE_ARTICLE_COUNT = 1_000;
export const CONTENT_END_DATE = "2026.08.16";
export const CONTENT_ARTICLE_COUNT = 1_023;

const noteAngles: NoteAngle[] = ["concept", "diagnosis", "practice", "verification"];
const categoryArticleCounts: Record<string, number> = {
  웹개발: 35,
  Docker: 46,
  Nginx: 37,
  "Next.js": 53,
  HTML: 31,
  JavaScript: 60,
  CSS: 36,
  NestJS: 32,
  "Nuxt.js": 33,
  Vue: 39,
  React: 55,
  "Node.js": 56,
  Java: 58,
  Python: 57,
  운영: 43,
  설계: 38,
  Git: 31,
  GitHub: 33,
  GitLab: 25,
  DB: 48,
  SQL: 55,
  인프라: 39,
  "Spring Boot": 60,
};

function concernFor(category: string, topic: string) {
  if (category === "Spring Boot" && topic === "트랜잭션 rollback 오해") {
    return focusedConcerns.TransactionRollback;
  }
  if (/파일 핸들|connection leak|listener 누수|타이머 해제|종료 hook|정상 종료|graceful shutdown|SIGTERM/i.test(topic)) {
    return focusedConcerns.ResourceLifecycle;
  }
  if (/순환 (?:모듈 )?의존성|순환 모듈 의존성|Bean 순환 참조|모듈 순환 의존성/i.test(topic)) {
    return focusedConcerns.DependencyGraph;
  }
  if (
    ["웹개발", "HTML", "CSS", "React", "Vue"].includes(category)
    && /접근성|대체텍스트|label|heading|포커스|키보드|스크린리더|문서 언어|대비|table/i.test(topic)
  ) {
    return focusedConcerns.Accessibility;
  }

  const general = concerns.find(([pattern]) => pattern.test(topic))?.[1];
  if (category === "HTML") return general?.tag === "Security" || general?.tag === "Performance" ? general : focusedConcerns.Markup;
  if (category === "CSS") return general?.tag === "Performance" ? general : focusedConcerns.Layout;
  if (category === "Git") return general?.tag === "Security" || general?.tag === "Performance" ? general : focusedConcerns.GitHistory;
  if (
    ["React", "Vue", "Next.js", "Nuxt.js"].includes(category)
    && /state|Effect|effect|watch|computed|reactive|props|Context|hydration|요청|렌더|컴포넌트|composable|Pinia|전환/i.test(topic)
  ) {
    return general?.tag === "Performance" || general?.tag === "Security" ? general : focusedConcerns.Reactivity;
  }
  if (["DB", "SQL"].includes(category)) return general ?? focusedConcerns.DataCorrectness;
  return general ?? defaultConcern;
}

function topicFactFor(category: string, topic: string) {
  const fact = noteTopicFacts[category]?.[topic];
  if (!fact) throw new Error(`${category} / ${topic} 개발 노트의 주제별 핵심 사실이 없습니다.`);
  return fact;
}

function performanceFor(category: string, topic: string) {
  return performanceProfiles.find((profile) => profile.matches(category, topic));
}

function formatDateFromStart(offset: number) {
  const [year, month, day] = CONTENT_START_DATE.split(".").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day + offset));
  return [date.getUTCFullYear(), String(date.getUTCMonth() + 1).padStart(2, "0"), String(date.getUTCDate()).padStart(2, "0")].join(".");
}

function utcTime(value: string) {
  const [year, month, day] = value.split(".").map(Number);
  return Date.UTC(year, month - 1, day);
}

function seededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4_294_967_296;
  };
}

function shuffled<T>(items: readonly T[], seed: number) {
  const result = [...items];
  const random = seededRandom(seed);
  for (let index = result.length - 1; index > 0; index -= 1) {
    const target = Math.floor(random() * (index + 1));
    [result[index], result[target]] = [result[target], result[index]];
  }
  return result;
}

function isProblemTopic(topic: string) {
  return /오류|실패|누락|유실|오염|고갈|누수|급증|증가|지연|느린|병목|포화|충돌|불일치|오해|오용|오판|오탐|오매칭|미작동|위험|우회|무한|회귀|정지|끊김|깨짐|고착|노출|불안정|진동|eviction|overflow|404|deadlock|starvation|OutOfMemoryError|OOMKilled|502|504|413|ECONNRESET|socket hang up/i.test(topic);
}

function displayTopic(category: string, topic: string) {
  if (category === "Next.js" && topic === "서버 컴포넌트 waterfall") return "Server Component waterfall";
  if (category === "Spring Boot" && topic === "Transactional self invocation") return "@Transactional self-invocation";
  if (category === "SQL" && topic === "SELECT star 비용") return "SELECT * 비용";
  return topic;
}

function titleFor(category: string, topic: string, angle: NoteAngle, index: number) {
  if (category === "Java" && topic === "OutOfMemoryError") {
    return {
      concept: "Java OutOfMemoryError가 모두 메모리 누수는 아닌 이유",
      diagnosis: "Java OutOfMemoryError 문제, 어디부터 확인할까",
      practice: "Java OutOfMemoryError 진단 자료를 미리 준비하는 법",
      verification: "Java OutOfMemoryError 수정 결과를 확인하는 기준",
    }[angle];
  }

  if (category === "Git" && topic === "bisect 회귀 탐색") {
    return {
      concept: "Git bisect는 어떤 커밋 범위를 탐색할까",
      diagnosis: "Git bisect가 엉뚱한 커밋을 가리킬 때 확인할 것",
      practice: "git bisect run으로 회귀 커밋 자동 탐색하기",
      verification: "Git bisect 결과가 진짜 원인 커밋인지 검증하는 법",
    }[angle];
  }

  if (category === "SQL" && topic === "SELECT star 비용") {
    return {
      concept: "SQL SELECT *가 항상 느린 것은 아닌 이유",
      diagnosis: "SQL SELECT * 비용이 어디에서 생기는지 확인하는 법",
      practice: "SQL SELECT * 비용, 같은 조건에서 직접 비교하는 법",
      verification: "SQL SELECT * 비교 결과를 해석하는 기준",
    }[angle];
  }

  if (angle === "verification" && performanceFor(category, topic)) {
    const label = category === "SQL" ? `MariaDB ${topic}` : `${category} ${displayTopic(category, topic)}`;
    return `${label}, 같은 조건에서 직접 비교하는 법`;
  }

  const label = displayTopic(category, topic);

  const variants: Record<NoteAngle, string[]> = {
    concept: [
      `${category} ${label}: 핵심 범위와 확인 기준`,
      `${category} ${label}, 먼저 구분해야 할 것`,
      `${category} ${label} 이해하기`,
    ],
    diagnosis: [
      `${category} ${label} 문제, 어디부터 확인할까`,
      `${category} ${label}: 원인을 좁히는 순서`,
      `${category}: ${label} 결과가 예상과 다를 때 확인할 것`,
    ],
    practice: [
      `${category} ${label}, 실제로 다룰 때 확인할 순서`,
      `${category} ${label}: 작업 전에 확인할 것`,
      `${category}: ${label} 작업에서 놓치기 쉬운 부분`,
    ],
    verification: [
      `${category} ${label}, 완료를 판단하는 검증 기준`,
      `${category} ${label}: 정상·경계·실패 조건 확인하기`,
      `${category}: ${label} 동작을 검증하는 법`,
    ],
  };
  if (isProblemTopic(topic) && angle === "practice") {
    return [
      `${category} ${topic}, 실제 대응 순서`,
      `${category} ${topic}: 수정 전에 준비할 것`,
      `${category}: ${topic} 증상을 줄일 때 놓치기 쉬운 부분`,
    ][index % 3];
  }
  if (isProblemTopic(topic) && angle === "verification") {
    return [
      `${category} ${topic}, 수정 결과를 확인하는 기준`,
      `${category} ${topic}: 정상화 여부를 판단하는 법`,
      `${category}: ${topic} 재발 여부를 검증하는 방법`,
    ][index % 3];
  }
  return variants[angle][index % variants[angle].length];
}

function comparisonTable(profile: PerformanceProfile) {
  return [
    `비교 질문은 **${profile.question}**입니다.`,
    "",
    "| 후보 | 유리한 조건 | 함께 치르는 비용 |",
    "| --- | --- | --- |",
    ...profile.rows.map(([candidate, fit, cost]) => `| ${candidate} | ${fit} | ${cost} |`),
  ].join("\n");
}

function tagFor(category: string, topic: string) {
  return concernFor(category, topic).tag;
}

function performanceBody(current: Domain, topic: string, profile: PerformanceProfile) {
  const fact = topicFactFor(current.category, topic);
  const statistics = current.category === "Python"
    ? "`timeit.repeat()` 결과 전체를 보관하고, 작은 코드 조각의 하한을 볼 때는 공식 문서가 안내하는 최솟값도 함께 확인합니다. 서비스 지연을 재는 경우에는 median과 p95를 별도로 기록합니다."
    : "warm-up과 측정 구간을 나누고 여러 번 반복합니다. 서비스 지연은 median과 p95를, 처리량 비교는 단위 시간당 완료 수와 오류율을 함께 기록합니다.";
  return [
    `## 비교할 문제\n\n**${topic}**에서 확인할 질문은 ${profile.question}입니다. ${profile.invariant} 결과값, 순서, 오류 처리와 부수 효과가 다르면 같은 성능 비교가 아닙니다. 먼저 두 후보가 같은 일을 하는지 작은 입력으로 확인합니다.`,
    `## 원인 분석과 재현\n\n${fact}\n\n${profile.dataset} runtime version, 운영체제, CPU와 memory 제한도 결과와 함께 기록합니다.${current.category === "SQL" ? " 이 예제의 plan과 문법은 MariaDB 기준이며 다른 DB 제품의 결과로 일반화하지 않습니다." : ""}\n\n${comparisonTable(profile)}\n\n${profile.code}`,
    `## 해결 방안과 판정\n\n${statistics} CPU time, allocation, RSS·heap, GC, I/O 중 이 작업에 직접 관련된 지표만 선택합니다. ${profile.interpretation}\n\n차이가 반복 실행의 흔들림보다 작다면 더 단순하고 읽기 쉬운 구현을 선택합니다. 차이가 충분히 크더라도 실제 요청 전체의 지연과 자원 사용이 개선되는지 확인한 뒤 적용합니다.\n\n${referenceSection(current, topic, profile)}`,
  ];
}

function referenceScope(category: string) {
  if (category === "Java") return "현재 JDK/JVM version, 실행 옵션, collector, runtime 환경과 실제 memory 사용 패턴에서 다시 확인합니다.";
  if (category === "Python") return "현재 Python 구현과 version, dependency, 입력 크기와 실행 환경에서 다시 확인합니다.";
  if (["DB", "SQL"].includes(category)) return "현재 DB 제품과 version, schema·index·통계 상태, 데이터 분포와 동시 부하에서 다시 확인합니다.";
  if (["HTML", "CSS", "웹개발"].includes(category)) return "지원하는 browser, viewport, 입력 방식과 실제 network 조건에서 다시 확인합니다.";
  if (["JavaScript", "Node.js", "React", "Vue", "Next.js", "Nuxt.js", "NestJS"].includes(category)) {
    return "현재 runtime·framework version, 실제 입력과 요청 흐름에서 다시 확인합니다.";
  }
  if (["Git", "GitHub", "GitLab"].includes(category)) return "현재 도구 version, repository 상태, 보호 규칙과 협업 절차에서 다시 확인합니다.";
  return "현재 version, 실제 적용 설정, 자원 제한과 운영 환경에서 다시 확인합니다.";
}

function topicReference(category: string, topic: string): [string, string] | undefined {
  if (category === "Spring Boot" && topic === "트랜잭션 rollback 오해") {
    return ["Spring Framework: Rolling Back a Declarative Transaction", "https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/rolling-back.html"];
  }
  if (category === "Spring Boot" && topic === "Transactional self invocation") {
    return ["Spring Framework: Declarative Transaction Implementation", "https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/tx-decl-explained.html"];
  }
  return undefined;
}

function referenceSection(current: Domain, topic: string, profile?: PerformanceProfile) {
  const specificReference = topicReference(current.category, topic);
  const topicReferenceLine = specificReference && specificReference[1] !== current.reference[1]
    ? `\n- [${specificReference[0]}](${specificReference[1]})`
    : "";
  const performanceReference = profile
    ? `\n- [${profile.reference[0]}](${profile.reference[1]})`
    : "";
  return `### 공식 문서와 적용 범위\n\n- [${current.reference[0]}](${current.reference[1]})${topicReferenceLine}${performanceReference}\n\n문서의 기본값과 동작은 version에 따라 달라질 수 있습니다. ${referenceScope(current.category)}`;
}

function sentence(value: string) {
  const text = value.trim();
  return /[.!?]$/.test(text) ? text : `${text}.`;
}

function collapseToThreeSections(sections: string[]) {
  const content = sections.filter((section) => !section.startsWith("## 공식 문서"));
  const reference = sections.find((section) => section.startsWith("## 공식 문서"))?.replace(/^## /, "### ");
  const tail = content.slice(2).map((section, index) => index === 0 ? section : section.replace(/^## /, "### "));
  if (reference) tail.push(reference);
  return [content[0], content[1], tail.join("\n\n")];
}

function javaOutOfMemoryBody(angle: NoteAngle) {
  const fact = topicFactFor("Java", "OutOfMemoryError");
  const references = "## 공식 문서와 적용 범위\n\n- [Oracle Java 26: Troubleshoot Memory Leaks](https://docs.oracle.com/en/java/javase/26/troubleshoot/troubleshooting-memory-leaks.html)\n- [Oracle Java 26: OutOfMemoryError API](https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/OutOfMemoryError.html)\n\n현재 JDK/JVM version, 실행 옵션, collector, container 제한과 실제 memory 사용 패턴에서 다시 확인합니다.";
  const bodies: Record<NoteAngle, string[]> = {
    concept: [
      `## 오류가 뜻하는 것\n\n${fact}`,
      "## detail message가 먼저인 이유\n\n`Java heap space`, `GC overhead limit exceeded`, `Metaspace`, `Compressed class space`, `Direct buffer memory`, `unable to create native thread`는 같은 조치로 해결하는 오류가 아닙니다. 예외의 detail message와 JVM·OS 상태를 함께 봐야 어느 allocation 또는 resource가 실패했는지 구분할 수 있습니다.",
      "## 모두 memory leak은 아닙니다\n\n`Java heap space`도 heap 상한이 workload에 비해 작은 경우, 한 번에 지나치게 큰 객체를 만든 경우, 객체 참조가 계속 남는 경우에 모두 나타날 수 있습니다. GC 뒤 live set이 안정적으로 증가하는지 확인하기 전에는 leak으로 단정하지 않습니다.",
      "## 처음 내릴 결정\n\nheap 문제라면 GC log·class histogram·heap dump를, JVM 내부 native memory라면 Native Memory Tracking과 OS 지표를, thread 생성 실패라면 thread 수·stack 크기·process 제한을 우선 확인합니다. thread는 memory 영역이 아니라 생성에 native resource가 필요한 실행 단위라는 점을 구분합니다.",
      references,
    ],
    diagnosis: [
      "## 문제\n\n어떤 요청·batch·입력에서 OOME가 발생했고 기대한 처리량과 실제 종료 상태가 무엇인지 적습니다. 오류 직전 재시작이나 설정 변경이 있었다면 함께 기록하되, OOME라는 이름만으로 memory leak을 결론 내리지 않습니다.",
      `## 먼저 확인할 사실\n\n${fact}`,
      "## 확인 순서\n\n먼저 OOME의 전체 detail message, JDK/JVM version, 실제 실행 옵션, container·OS 제한과 발생 시각을 확보합니다. `Java heap space`라면 GC 뒤 live set과 객체 보유 경로를, `Metaspace`라면 class 수와 class loader 수명을, `Direct buffer memory`라면 direct buffer 사용과 상한을 봅니다. `unable to create native thread`라면 thread dump, thread 수, stack 크기와 OS process·thread 제한을 확인합니다. 현재 가설과 직접 연결되지 않는 지표는 한꺼번에 모으지 않습니다.",
      "## 수정과 검증\n\n오래 남는 참조, 무제한 queue·입력, class loader 수명, direct buffer 정리, 과도한 thread 생성처럼 증거로 확인된 경계만 수정합니다. heap을 무작정 늘리거나 process를 재시작해 오류 시점이 늦어진 것을 해결로 보지 않습니다. 같은 실패 workload에서 OOME가 사라지고 처리량·지연·GC 뒤 live set과 전체 RSS가 허용 범위에 머무는지 확인합니다.",
      references,
    ],
    practice: [
      "## 준비할 목적\n\nOOME가 난 뒤 자료를 찾기 시작하면 process 종료와 함께 중요한 상태를 잃을 수 있습니다. 서비스가 다루는 memory 영역과 container 한도를 먼저 적고, 민감정보와 disk 여유를 고려해 수집 위치와 보존 기간을 정합니다.",
      `## 알아둘 사실\n\n${fact}`,
      "## heap 자료 준비\n\n`-XX:+HeapDumpOnOutOfMemoryError`는 Java heap 고갈로 발생한 OOME의 heap dump를 남기는 옵션입니다. 모든 종류의 OOME를 설명하는 자료는 아니며 dump에는 사용자 데이터가 포함될 수 있습니다. 저장 공간, 접근 권한과 반출 절차를 함께 준비합니다.",
      "## native memory와 thread 자료 준비\n\nNative Memory Tracking은 시작 시 활성화해야 하며 JVM 내부 native allocation을 분류하지만 JNI 등 JVM 밖의 모든 native allocation을 추적하지는 않습니다. 주기적인 RSS·thread 수, JVM 옵션과 container limit을 함께 남겨야 `jcmd VM.native_memory` 결과와 OS 관측을 연결할 수 있습니다.",
      references,
    ],
    verification: [
      "## 검증할 결과\n\n수정 전 OOME를 만들었던 입력과 부하를 그대로 사용하고, 기존 정상 workload도 함께 실행합니다. 오류가 한 번 사라진 것보다 같은 처리량을 유지하면서 해당 resource가 안정되는지가 기준입니다.",
      `## 원인별로 볼 값\n\n${fact} heap 문제는 GC 뒤 live set·allocation rate와 객체 보유 경로를, Metaspace 문제는 loaded class와 class loader 수명을, direct memory 문제는 direct buffer와 전체 RSS를 봅니다. thread 생성 실패는 thread 수·stack 크기·OS 제한을 확인합니다.`,
      "## 통과 기준\n\n충분한 반복 시간 동안 OOME가 재발하지 않고 memory 사용이 정한 상한 안에서 안정돼야 합니다. 단순히 `-Xmx`를 늘려 실패 시점만 늦춘 경우나 처리량이 크게 줄어 allocation 자체가 사라진 경우는 같은 조건의 해결로 보지 않습니다.",
      "## 남겨 둘 회귀 점검\n\n가장 작은 실패 입력, runtime 옵션과 기대하는 memory 상한을 자동 test 또는 부하 점검으로 남깁니다. JDK, collector, container limit이나 workload가 바뀌면 같은 기준을 다시 측정합니다.",
      references,
    ],
  };
  return collapseToThreeSections(bodies[angle]);
}

function gitBisectBody(angle: NoteAngle) {
  const reference = "## 공식 문서\n\n- [Git bisect 공식 문서](https://git-scm.com/docs/git-bisect)";
  const bodies: Record<NoteAngle, string[]> = {
    concept: [
      "## 무엇을 찾는 명령인가\n\n`git bisect`는 정상으로 확인한 `good` 커밋과 문제가 재현되는 `bad` 커밋 사이에서 첫 bad 후보를 찾습니다. index나 remote 설정이 아니라 **커밋 범위**를 같은 기준으로 반복 검사합니다.",
      "## 기본 흐름\n\n```bash\ngit bisect start\ngit bisect bad HEAD\ngit bisect good v1.4.0\n# 선택된 커밋을 검사한 뒤\ngit bisect good   # 정상\ngit bisect bad    # 회귀\ngit bisect reset\n```\n\n두 끝점에서 실행 환경과 판정 방법이 같아야 합니다. 조사 전에는 작업 중인 변경도 안전하게 보관합니다.",
      "## 결과를 해석할 때\n\nGit이 제시한 커밋은 판정 테스트를 기준으로 한 첫 bad 후보입니다. 테스트가 간헐적으로 실패하거나 회귀가 중간에 사라졌다 다시 생기면 한 번의 결과로 원인을 확정할 수 없습니다.",
      reference,
    ],
    diagnosis: [
      "## 결과가 어긋나는 흔한 이유\n\ngood·bad 방향을 반대로 지정했거나 판정 테스트가 간헐적으로 실패하면 엉뚱한 커밋처럼 보일 수 있습니다. 후보마다 dependency나 fixture가 달라 같은 검사를 실행하지 못한 경우도 먼저 구분합니다.",
      "## 판정 기준과 skip\n\n기능 회귀는 같은 입력의 기대 결과로, 성능 회귀는 정상 구간의 흔들림을 넘는 threshold로 판정합니다. 빌드 불가처럼 현재 커밋을 검사할 수 없을 때는 수동으로 `git bisect skip`, 자동화에서는 종료 코드 `125`를 사용합니다. 검사 불가를 bad와 같은 뜻으로 처리하지 않습니다.",
      "## 다시 시작하기 전에\n\n`git bisect log`로 good·bad·skip 기록을 확인합니다. 같은 커밋의 결과가 실행할 때마다 바뀐다면 테스트의 비결정성을 먼저 해결하고, 양 끝점도 동일한 명령으로 다시 확인한 뒤 `git bisect reset` 후 시작합니다.",
      reference,
    ],
    practice: [
      "## 판정 명령의 계약\n\n`git bisect run`에 전달한 명령은 정상이면 `0`, 회귀면 `1`~`127` 중 `125`가 아닌 값을 반환합니다. 현재 커밋을 검사할 수 없을 때만 `125`를 사용합니다.",
      "## 스크립트와 실행\n\n```sh\n#!/bin/sh\nnpm ci || exit 125\nnpm test -- --runInBand\n```\n\n```bash\ngit bisect start\ngit bisect bad HEAD\ngit bisect good v1.4.0\ngit bisect run ../verify-regression.sh\ngit bisect reset\n```\n\n스크립트를 저장소 밖에 두면 후보 커밋을 이동할 때 판정 코드가 함께 바뀌는 일을 피할 수 있습니다.",
      "## 흔들리는 테스트 다루기\n\n성능 회귀는 warm-up과 반복 측정을 포함하고 정상 구간의 noise보다 큰 기준을 사용합니다. 외부 API 상태로 판정하거나 test 실패와 build 불가를 같은 종료 코드로 처리하지 않으며, 생성 파일과 dependency cache가 다음 후보에 남지 않게 합니다.",
      reference,
    ],
    verification: [
      "## 첫 bad 후보와 부모 비교\n\n`git bisect` 결과는 원인 확정이 아니라 첫 bad 후보입니다.\n\n```bash\ngit switch --detach <first-bad-commit>^\n../verify-regression.sh\ngit switch --detach <first-bad-commit>\n../verify-regression.sh\n```\n\nmerge commit은 부모가 둘 이상이므로 비교할 부모 경로를 먼저 정합니다.",
      "## 원인 변경 좁히기\n\n후보가 여러 변경을 포함하면 회귀와 관련된 부분을 작은 테스트로 분리합니다. 문제 변경만 되돌렸을 때 실패가 사라지는지도 확인해 상관관계와 원인을 구분합니다.",
      "## 완료 기준\n\ngood 부모에서는 반복 통과하고 first bad에서는 반복 실패하며, 수정이나 되돌리기 뒤에는 실패가 사라져야 합니다. skip한 커밋이 있으면 결과의 모호성을 기록하고, 자료를 남긴 뒤 `git bisect reset`으로 조사 전 위치로 돌아갑니다.",
      reference,
    ],
  };
  return collapseToThreeSections(bodies[angle]);
}

function sqlSelectStarBody(angle: NoteAngle) {
  const references = "## 공식 문서\n\n- [PostgreSQL: Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)\n- [PostgreSQL: Index-Only Scans and Covering Indexes](https://www.postgresql.org/docs/current/indexes-index-only-scans.html)\n- [PostgreSQL: pg_stat_statements](https://www.postgresql.org/docs/current/pgstatstatements.html)";
  const bodies: Record<NoteAngle, string[]> = {
    concept: [
      "## 먼저 결론부터\n\n`SELECT *`는 항상 느린 문법이 아닙니다. 모든 컬럼이 실제로 필요하다면 컬럼 이름을 나열해도 읽어야 할 데이터는 같습니다. 일부 컬럼만 쓰는데 넓은 row나 큰 text·JSON·bytea 값까지 가져올 때 tuple 처리, TOAST 접근, 출력 변환과 client 전송 비용이 불필요하게 늘 수 있습니다.",
      "## Index Only Scan과의 관계\n\n명시한 컬럼이 index에 모두 들어 있으면 index-only scan 후보가 될 수 있지만 `SELECT *`가 index 밖 컬럼까지 요구하면 그 조건을 잃습니다. index가 컬럼을 모두 담아도 visibility map의 all-visible bit가 없는 heap page는 가시성 확인을 위해 방문하므로 plan 이름만 보고 heap 접근이 0이라고 단정하지 않습니다.",
      "## 판단 기준\n\n작은 table의 한 행을 조회하거나 모든 컬럼을 실제로 사용하는 경우 차이가 noise보다 작을 수 있습니다. 같은 filter와 parameter에서 row 수, `width`, scan, `Heap Fetches`, shared buffer, serialization과 실제 응답 byte를 확인합니다. 명시적 컬럼은 schema 변경 때 응답 shape를 안정시키는 성능 외 장점도 따로 판단합니다.",
      references,
    ],
    diagnosis: [
      "## 질문을 정확히 바꿉니다\n\n‘`SELECT *`는 느린가’가 아니라 ‘애플리케이션이 `id`, `email`만 쓰는데 모든 컬럼을 가져오면 어느 계층의 비용이 늘어나는가’를 묻습니다. raw result shape가 다른 두 SQL은 애플리케이션이 실제로 소비하는 값과 최종 동작을 비교 계약으로 삼습니다.",
      "## DB 안에서 확인하는 순서\n\n일반 `EXPLAIN`으로 예상 plan·rows·cost를 보고, `EXPLAIN (ANALYZE, BUFFERS)`로 actual rows·time·loops와 buffer 접근을 확인합니다. PostgreSQL 17 이상에서는 `SERIALIZE`로 출력 변환 비용을 더 볼 수 있지만 network 전송 시간은 포함하지 않습니다. `Index Only Scan`이 다른 scan으로 바뀌면 `Heap Fetches`와 read를 함께 확인하고, warm-cache와 cold-cache 표본은 섞지 않습니다.",
      "## DB와 client를 나눠 봅니다\n\nDB에는 plan, rows, `width`, buffer·I/O와 serialization을, client에는 end-to-end latency, 수신 byte와 decode 시간을 둡니다. lock 대기는 `EXPLAIN`의 buffer 항목이 아니므로 `pg_stat_activity`와 `pg_locks` 등으로 별도 확인합니다. 한 번의 실행 시간이나 application RSS만으로 원인을 확정하지 않습니다.",
      references,
    ],
    practice: [
      "## 비교할 계약\n\n예제 애플리케이션은 `id`, `email`만 사용한다고 가정합니다. `SELECT *`와 명시적 컬럼 query의 SQL 결과 컬럼 수는 다르지만 최종 애플리케이션 결과가 같다는 조건에서 불필요한 컬럼을 가져오는 비용을 비교합니다.",
      "## 재현하고 반복하는 방법\n\n```sql\nCREATE TABLE users (\n  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  email text NOT NULL, display_name text NOT NULL,\n  profile jsonb NOT NULL, created_at timestamptz NOT NULL DEFAULT now()\n);\nCREATE UNIQUE INDEX users_email_cover_idx ON users (email) INCLUDE (id);\n\nEXPLAIN (ANALYZE, BUFFERS, SERIALIZE TEXT, FORMAT JSON)\nSELECT id, email FROM users WHERE email = 'user-500000@example.com';\n\nEXPLAIN (ANALYZE, BUFFERS, SERIALIZE TEXT, FORMAT JSON)\nSELECT * FROM users WHERE email = 'user-500000@example.com';\n```\n\n첫 query가 `Index Only Scan` 후보가 되는지와 `SELECT *`에서 heap 접근이 생기는지를 확인합니다. row 수, email 선택도, profile 크기·분포와 통계 상태를 고정하고, `SERIALIZE`는 PostgreSQL 17 이상에서 사용합니다. A-B와 B-A 순서로 반복하되 warm cache와 cold cache는 별도 실험군으로 두고 원시 표본, median과 p95를 남깁니다.",
      "## 기록하고 해석할 값\n\n| 계층 | 기록할 값 |\n| --- | --- |\n| plan | scan 종류, estimated/actual rows, `width`, loops |\n| storage | `Heap Fetches`, shared hit/read, temp read/write |\n| DB 출력 | execution time, serialization time |\n| client | end-to-end time, 수신 byte, 실제 사용 컬럼 |\n\n`EXPLAIN ANALYZE`는 결과를 client로 전송하지 않습니다. network와 driver decode 비용은 실제 driver가 모든 row를 읽는 별도 측정으로 확인합니다.",
      references,
    ],
    verification: [
      "## 기능과 비용을 함께 확인합니다\n\n명시적 컬럼 query로 바꾼 뒤 사용 값, NULL 처리, field 이름과 권한 필터가 유지돼야 합니다. `Index Only Scan` 전환은 원인 설명이지 성공 기준은 아니며, visibility map에 따라 `Heap Fetches`가 남을 수 있습니다. actual rows, shared hit/read와 serialization을 함께 봅니다.",
      "## client와 운영 결과\n\n`SERIALIZE`는 출력 변환을 측정하지만 network와 driver decode를 포함하지 않으므로 실제 driver의 end-to-end latency와 수신 byte를 별도로 확인합니다. `pg_stat_statements`의 calls, rows, 실행 시간과 block 통계는 실제 workload를 보여 주지만 client network 시간은 포함하지 않고 여러 parameter 실행이 묶일 수 있습니다.",
      "## 통과 기준\n\n같은 데이터 분포·parameter·cache 조건에서 기능 결과가 유지되고 DB 또는 client 비용 감소가 반복해서 관찰될 때 채택합니다. 차이가 noise 범위이거나 모든 컬럼이 필요하다면 `SELECT *`를 성능 문제로 단정하지 않습니다.",
      references,
    ],
  };
  return collapseToThreeSections(bodies[angle]);
}

function conceptBody(current: Domain, topic: string, variant: number) {
  const fact = topicFactFor(current.category, topic);
  const concern = concernFor(current.category, topic);
  const label = displayTopic(current.category, topic);
  const headings = [
    ["어떤 문제가 생길까", "원인을 이해하는 기준", "적용 예시와 확인"],
    ["왜 알아야 할까", "동작을 나누어 보기", "작게 적용하는 방법"],
    ["헷갈리기 쉬운 상황", "핵심 원리", "실무에서 확인할 것"],
  ][variant % 3];
  return [
    `## ${headings[0]}\n\n**${label}**: 정상처럼 보이는 한 사례만으로는 동작 범위를 이해하기 어렵습니다. 대표 입력에서는 문제없다가 경계값, 느린 응답, 배포 직후처럼 조건이 달라질 때 결과가 바뀔 수 있습니다.\n\n${fact}`,
    `## ${headings[1]}\n\n${current.system}에서 어느 경계가 결과를 결정하는지 먼저 봅니다. ${concern.diagnosis}\n\n| 구분 | 짧은 예시 |\n| --- | --- |\n| 기대 결과 | ${label}: 정상 조건에서 사용자가 받아야 할 결과 |\n| 실제 결과 | 같은 입력에서 처음 달라진 값·상태·오류 |\n| 판별 자료 | ${current.observe} |`,
    `## ${headings[2]}\n\n${sentence(current.action)} ${sentence(concern.resolution)}\n\n대표 사례 하나, 값이 달라지는 경계 하나, 예상 가능한 실패 하나를 같은 순서로 확인합니다. ${sentence(current.verify)} ${sentence(concern.verification)}\n\n${referenceSection(current, topic)}`,
  ];
}

function diagnosisBody(current: Domain, topic: string, variant: number) {
  const fact = topicFactFor(current.category, topic);
  const concern = concernFor(current.category, topic);
  const label = displayTopic(current.category, topic);
  const headings = [
    ["문제 발생", "원인 분석", "해결 방안"],
    ["어떤 증상인가", "원인을 좁히는 순서", "수정하고 확인하기"],
    ["먼저 재현할 문제", "증거에서 원인 찾기", "최소 수정과 재확인"],
  ][variant % 3];
  return [
    `## ${headings[0]}\n\n**${label}** 문제가 나타난 입력, 직전 동작과 실제 결과를 함께 적습니다. 예를 들어 “가끔 실패”라고 쓰는 대신 정상 사례와 실패 사례를 하나씩 두고, 두 사례에서 달라진 version·설정·데이터를 표로 남깁니다.\n\n| 사례 | 입력과 상태 | 결과 |\n| --- | --- | --- |\n| 정상 | 가장 작은 정상 조건 | 기대한 결과 |\n| 실패 | 한 조건만 달라진 재현 | 실제 오류·값 |`,
    `## ${headings[1]}\n\n${fact}\n\n${sentence(concern.diagnosis)} ${sentence(current.observe)} 정상과 실패를 번갈아 실행하고, 이 원인이 맞다면 달라져야 할 값부터 확인합니다. 관련 없는 로그와 설정을 한꺼번에 바꾸지 않습니다.`,
    `## ${headings[2]}\n\n${sentence(concern.resolution)} ${sentence(current.action)}\n\n수정 전 실패 사례가 사라지고 기존 정상 사례가 유지돼야 합니다. ${sentence(current.verify)} ${sentence(concern.verification)} 가장 작은 실패 입력은 자동 테스트나 실행 가능한 점검 명령으로 남깁니다.\n\n${referenceSection(current, topic)}`,
  ];
}

function practiceBody(current: Domain, topic: string, variant: number) {
  const fact = topicFactFor(current.category, topic);
  const concern = concernFor(current.category, topic);
  const label = displayTopic(current.category, topic);
  const headings = isProblemTopic(topic)
    ? [
      ["문제와 목표", "원인에 맞는 준비", "해결 순서와 완료 조건"],
      ["무엇을 바로잡을까", "수정 전에 확인할 것", "작게 고치고 검증하기"],
      ["대응할 범위", "근거가 되는 동작", "실제 대응 예시"],
    ][variant % 3]
    : [
      ["적용할 문제", "선택의 기준", "작은 적용과 확인"],
      ["어디에 사용할까", "준비할 내용", "구현 흐름과 마무리"],
      ["바꾸려는 동작", "핵심 원리", "단계별 적용 예시"],
    ][variant % 3];
  return [
    `## ${headings[0]}\n\n**${label}**에서 바꿀 결과와 유지할 기존 동작을 한 문장씩 적습니다. ${fact}`,
    `## ${headings[1]}\n\n${sentence(concern.diagnosis)} 현재 version의 공식 문서와 실제 설정을 확인하고 대표·경계·실패 사례를 준비합니다. ${sentence(current.observe)}\n\n| 순서 | 할 일 |\n| --- | --- |\n| 1 | 수정 전 결과와 되돌릴 기준 저장 |\n| 2 | 핵심 사실과 맞닿은 한 곳만 변경 |\n| 3 | 같은 입력으로 수정 전후 비교 |`,
    `## ${headings[2]}\n\n${sentence(concern.resolution)} ${sentence(current.action)} 예상과 다르면 변경을 더 얹지 말고 처음 달라진 값으로 돌아갑니다. ${sentence(current.verify)} ${sentence(concern.verification)}\n\n${referenceSection(current, topic)}`,
  ];
}

function verificationBody(current: Domain, topic: string, variant: number, profile?: PerformanceProfile) {
  if (profile) return performanceBody(current, topic, profile);
  const fact = topicFactFor(current.category, topic);
  const concern = concernFor(current.category, topic);
  const label = displayTopic(current.category, topic);
  const headings = [
    ["검증할 문제", "원인과 테스트 조건", "통과 기준과 안전망"],
    ["판정할 동작", "작은 테스트 표", "결과를 읽고 남길 것"],
    ["검증 범위", "대표·경계·실패 조건", "완료 판단"],
  ][variant % 3];
  return [
    `## ${headings[0]}\n\n**${label}**에서 유지해야 할 동작과 바뀌어야 할 결과를 나눠 적습니다. ${fact}`,
    `## ${headings[1]}\n\n${concern.diagnosis}\n\n| 조건 | 확인할 내용 |\n| --- | --- |\n| 대표 사례 | 자주 쓰는 조건에서 기대 결과가 나오는가 |\n| 경계 | 값이나 동작이 바뀌는 지점이 안전한가 |\n| 실패 | 오류가 정해진 방식으로 드러나고 중간 상태가 남지 않는가 |\n| 반복 | 다시 실행해도 결과가 예측 가능한가 |`,
    `## ${headings[2]}\n\n수정 전 실패 사례는 사라지고 기존 정상 사례는 유지돼야 합니다. ${sentence(current.verify)} ${sentence(concern.verification)} 한 번의 가장 좋은 결과나 화면 한 장으로 완료를 선언하지 않습니다. 실패 입력과 기대 결과를 자동 test나 실행 가능한 점검으로 남깁니다.\n\n${referenceSection(current, topic)}`,
  ];
}

type ArticleCandidate = {
  domain: Domain;
  topic: string;
  topicIndex: number;
  angle: NoteAngle;
};

function noteArticle(item: ArticleCandidate, dayOffset: number): Article {
  const { domain: current, topic, topicIndex, angle } = item;
  const concernTag = tagFor(current.category, topic);
  const performance = performanceFor(current.category, topic);
  const isSelectStar = current.category === "SQL" && topic === "SELECT star 비용";
  const isJavaOutOfMemory = current.category === "Java" && topic === "OutOfMemoryError";
  const date = formatDateFromStart(dayOffset);
  const label = displayTopic(current.category, topic);
  const body = isJavaOutOfMemory
    ? javaOutOfMemoryBody(angle)
    : current.category === "Git" && topic === "bisect 회귀 탐색"
    ? gitBisectBody(angle)
    : isSelectStar
      ? sqlSelectStarBody(angle)
    : angle === "concept"
      ? conceptBody(current, topic, topicIndex)
      : angle === "diagnosis"
        ? diagnosisBody(current, topic, topicIndex)
        : angle === "practice"
          ? practiceBody(current, topic, topicIndex)
          : verificationBody(current, topic, topicIndex, performance);
  const summaries: Record<NoteAngle, string> = {
    concept: `${current.category} / ${label}: 어떤 조건에서 동작하는지와 먼저 알아둘 사실, 실제 확인 기준을 설명합니다.`,
    diagnosis: `${label} 문제가 나타났을 때 먼저 확인할 사실, 원인을 좁히는 순서와 수정 결과를 확인하는 방법을 정리합니다.`,
    practice: isProblemTopic(topic)
      ? `${label}: 대응 전에 확인할 조건과 최소 수정 범위, 정상화 여부를 판단하는 기준을 정리합니다.`
      : `${label}: 적용 전에 확인할 조건, 작은 적용 순서와 완료 여부를 판단하는 기준을 정리합니다.`,
    verification: performance || isSelectStar
      ? `${label}: 후보를 같은 결과와 입력 조건으로 측정하고 실행 환경에 맞게 결과를 해석하는 방법을 설명합니다.`
      : `${label}: 정상·경계·실패·반복 조건을 확인하고 회귀 테스트로 남기는 방법을 설명합니다.`,
  };
  const javaOutOfMemorySummaries: Record<NoteAngle, string> = {
    concept: "OutOfMemoryError의 detail message별 의미와 OOME가 항상 memory leak을 뜻하지 않는 이유를 설명합니다.",
    diagnosis: "OutOfMemoryError가 발생했을 때 고갈된 resource를 구분하고 원인을 좁혀 수정하는 순서를 정리합니다.",
    practice: "OutOfMemoryError가 발생하기 전에 heap·native memory·thread 진단 자료를 안전하게 준비하는 방법을 설명합니다.",
    verification: "OutOfMemoryError 수정 뒤 같은 workload에서 원인별 memory 지표와 기존 처리량을 확인하는 기준을 정리합니다.",
  };
  const markdownLength = body.join("\n\n").length;
  return {
    category: current.category,
    title: titleFor(current.category, topic, angle, topicIndex),
    summary: isJavaOutOfMemory ? javaOutOfMemorySummaries[angle] : summaries[angle],
    date,
    minutes: Math.max(4, Math.min(10, Math.ceil(markdownLength / 650))),
    code: `notes-${current.slug}-${String(topicIndex + 1).padStart(2, "0")}-${angle}`,
    tags: [current.category, concernTag, (angle === "verification" && performance) || (angle === "practice" && isSelectStar) ? "Benchmark" : "Engineering Note", angle],
    body,
    focus: topic,
    angle,
  };
}

function recentReference(name: string, url: string, scope: string, additional: Array<[string, string]> = []) {
  const links = [[name, url] as [string, string], ...additional]
    .map(([label, href]) => `- [${label}](${href})`)
    .join("\n");
  return `### 공식 문서\n\n${links}\n\n${scope}`;
}

function recentArticle(input: Omit<Article, "minutes">): Article {
  const markdownLength = input.body.join("\n\n").length;
  return { ...input, minutes: Math.max(4, Math.min(10, Math.ceil(markdownLength / 650))) };
}

const recentArticles: Article[] = [
  recentArticle({
    category: "Next.js",
    title: "Next.js useLinkStatus로 느린 링크에만 진행 상태 보여주기",
    summary: "Link를 눌렀지만 navigation이 아직 시작되지 않아 멈춘 것처럼 보일 때, useLinkStatus로 해당 링크에만 정확한 진행 상태를 표시하는 방법을 설명합니다.",
    date: "2026.08.16",
    code: "notes-nextjs-use-link-status-pending-navigation-20260816",
    tags: ["Next.js", "Navigation", "UX", "Engineering Note"],
    focus: "useLinkStatus 이동 상태",
    angle: "practice",
    body: [
      `## 클릭했는데 반응이 없는 것처럼 보이는 문제\n\n동적 route의 RSC 응답이나 아직 끝나지 않은 prefetch를 기다리면 URL과 화면이 바로 바뀌지 않을 수 있습니다. 이때 page 전체 spinner를 먼저 띄우면 어떤 link를 눌렀는지 알기 어렵고, 빠른 이동에서도 짧게 깜빡일 수 있습니다. **useLinkStatus 이동 상태**는 실제로 선택한 link 가까이에서만 피드백을 주는 방법입니다.\n\n${topicFactFor("Next.js", "useLinkStatus 이동 상태")}`,
      "## Link 안에서 pending을 읽는 흐름\n\n`useLinkStatus`는 `Link`를 렌더링하는 component에서 바로 호출하는 hook이 아닙니다. 반드시 `Link` 아래의 별도 descendant component에서 호출해야 해당 link의 context를 읽습니다. 표시 영역의 폭을 미리 확보하고 100ms 정도 늦게 보이게 하면 빠른 이동에서는 문구가 나타나지 않아 layout shift와 깜빡임을 줄일 수 있습니다.\n\n```tsx\n\"use client\";\n\nimport Link, { useLinkStatus } from \"next/link\";\n\nfunction PendingHint() {\n  const { pending } = useLinkStatus();\n  return (\n    <span className={`link-status ${pending ? \"is-pending\" : \"\"}`} role=\"status\">\n      {pending ? \"여는 중\" : \"\"}\n    </span>\n  );\n}\n\nexport function NoteLink({ slug, title }: { slug: string; title: string }) {\n  return (\n    <Link href={`/notes/${slug}`} prefetch={false}>\n      <span>{title}</span>\n      <PendingHint />\n    </Link>\n  );\n}\n```\n\n```css\n.link-status { display: inline-block; min-inline-size: 3.5rem; opacity: 0; }\n.link-status.is-pending { animation: reveal 160ms 100ms forwards; }\n@keyframes reveal { to { opacity: 1; } }\n```",
      `## loading.tsx와 역할을 나누는 기준\n\n\`useLinkStatus\`는 route loading UI를 대체하지 않습니다. 클릭한 control의 즉시 피드백은 link status가 맡고, destination의 실제 구조를 유지하는 fallback은 \`loading.tsx\`가 맡습니다. 이미 prefetch된 route에서는 \`pending\`이 건너뛰어질 수 있으므로 이를 analytics나 저장 완료 판정에 사용하면 안 됩니다. production build에서 빠른 cache hit, 느린 network, 연속 link 클릭을 각각 확인하고 마지막으로 선택한 link만 pending인지 검증합니다. motion을 줄이도록 설정한 환경에서는 pulse animation을 제거하되 상태 문구는 유지합니다.\n\n${recentReference("Next.js: useLinkStatus", "https://nextjs.org/docs/app/api-reference/functions/use-link-status", "useLinkStatus는 Next.js 15.3.0에 추가됐으므로 현재 설치 version과 App Router 사용 여부를 확인합니다.", [["Next.js: Linking and Navigating", "https://nextjs.org/docs/app/getting-started/linking-and-navigating"]])}`,
    ],
  }),
  recentArticle({
    category: "SQL",
    title: "PostgreSQL UNIQUE인데 NULL이 여러 행에 들어가는 이유",
    summary: "nullable column의 UNIQUE constraint가 중복 NULL을 허용하는 기본 규칙과, PostgreSQL 15 이상에서 NULLS NOT DISTINCT를 선택할 기준을 예제로 설명합니다.",
    date: "2026.08.16",
    code: "notes-postgresql-unique-nulls-not-distinct-20260816",
    tags: ["SQL", "PostgreSQL", "Constraint", "Engineering Note"],
    focus: "PostgreSQL NULLS NOT DISTINCT unique",
    angle: "concept",
    body: [
      `## UNIQUE인데 NULL이 반복되는 상황\n\n배송비 규칙에 \`country_code = NULL\`인 행을 전체 국가에 적용하는 기본 규칙으로 사용한다고 가정합니다. \`UNIQUE (shop_id, country_code)\`를 선언해도 같은 shop에 기본 규칙이 여러 개 들어갈 수 있습니다. PostgreSQL에서 일반 UNIQUE constraint는 NULL을 서로 같은 값으로 비교하지 않기 때문입니다.\n\n${topicFactFor("SQL", "PostgreSQL NULLS NOT DISTINCT unique")}`,
      "## business 의미에 맞는 constraint 선택\n\nNULL이 단순히 ‘아직 입력하지 않음’을 뜻한다면 여러 NULL을 허용하는 기본 동작이 맞을 수 있습니다. 반대로 NULL이 ‘이 shop의 기본 규칙’이라는 하나의 상태를 뜻한다면 PostgreSQL 15 이상에서 `NULLS NOT DISTINCT`를 사용해 같은 shop의 NULL 조합도 중복으로 판단할 수 있습니다.\n\n```sql\nCREATE TABLE shipping_rules (\n  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  shop_id bigint NOT NULL,\n  country_code text,\n  fee numeric(10, 2) NOT NULL,\n  CONSTRAINT uq_shipping_rule\n    UNIQUE NULLS NOT DISTINCT (shop_id, country_code)\n);\n\nINSERT INTO shipping_rules (shop_id, country_code, fee)\nVALUES (10, NULL, 3000);\n\n-- 같은 shop의 두 번째 기본 규칙: SQLSTATE 23505\nINSERT INTO shipping_rules (shop_id, country_code, fee)\nVALUES (10, NULL, 2500);\n\n-- shop이 다르므로 허용\nINSERT INTO shipping_rules (shop_id, country_code, fee)\nVALUES (20, NULL, 2500);\n```\n\n여러 column을 묶은 unique constraint는 모든 key 값의 조합으로 판정합니다. 따라서 `shop_id`가 다르면 `country_code`가 모두 NULL이어도 충돌하지 않습니다.",
      `## 기존 table에 적용하기 전 확인\n\nconstraint를 추가하기 전에 같은 기준으로 이미 존재하는 중복을 찾고 어떤 행을 보존할지 결정합니다. PostgreSQL 14 이하에는 이 문법이 없으므로 version을 먼저 확인합니다. 또한 UNIQUE constraint를 만들면 PostgreSQL이 unique B-tree index를 자동 생성하므로 같은 column에 성능용 index를 다시 만들 필요는 없습니다.\n\n\`\`\`sql\nSELECT shop_id, country_code, count(*)\nFROM shipping_rules\nGROUP BY shop_id, country_code\nHAVING count(*) > 1;\n\`\`\`\n\n정상 값 중복, 같은 shop의 NULL 중복, 다른 shop의 NULL, concurrent insert를 각각 transaction test로 검증합니다. 다른 DB 제품은 unique constraint의 NULL 취급과 지원 문법이 다를 수 있으므로 이 결론을 그대로 옮기지 않습니다.\n\n${recentReference("PostgreSQL 18: Unique Constraints", "https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-UNIQUE-CONSTRAINTS", "현재 운영 PostgreSQL major version과 실제 NULL의 business 의미를 기준으로 적용합니다.", [["PostgreSQL 15 Release Notes", "https://www.postgresql.org/docs/15/release-15.html"]])}`,
    ],
  }),
  recentArticle({
    category: "HTML",
    title: "HTML popover를 modal dialog처럼 사용하면 안 되는 이유",
    summary: "Popover API의 top layer와 light dismiss를 modal 동작으로 오해하지 않도록, action menu와 확인 dialog의 상호작용 경계를 구분합니다.",
    date: "2026.08.16",
    code: "notes-html-popover-non-modal-dialog-boundary-20260816",
    tags: ["HTML", "Popover API", "Accessibility", "Engineering Note"],
    focus: "popover와 modal dialog 경계",
    angle: "concept",
    body: [
      `## 화면 위에 떠도 modal은 아닙니다\n\n계정 menu를 \`popover\`로 열면 top layer에 표시되고 Esc나 바깥쪽 click으로 닫을 수 있습니다. 이 모습 때문에 삭제 확인 창도 같은 방식으로 만들기 쉽지만, 중요한 결정을 내리는 동안 배경 조작을 막아야 한다면 동작 계약이 맞지 않습니다. **popover와 modal dialog 경계**는 화면 모양이 아니라 나머지 page를 계속 사용할 수 있어야 하는지로 결정합니다.\n\n${topicFactFor("HTML", "popover와 modal dialog 경계")}`,
      "## action menu에는 popover를 사용하는 흐름\n\n`popover` 또는 `popover=\"auto\"`는 기본적으로 light dismiss를 지원하고, 보통 다른 auto popover가 열리면 기존 것을 닫습니다. trigger에는 실제 `button`과 `popovertarget`을 사용합니다. 이렇게 연결하면 browser가 펼침 상태와 focus navigation 관계를 보조하지만, popover 내용 자체의 의미까지 자동으로 정해 주지는 않습니다. 이 예제는 link 모음이므로 `nav`와 접근 가능한 이름을 명시합니다.\n\n```html\n<button type=\"button\" popovertarget=\"account-menu\">\n  계정 메뉴\n</button>\n\n<nav id=\"account-menu\" popover=\"auto\" aria-label=\"계정 메뉴\">\n  <a href=\"/profile\">프로필</a>\n  <a href=\"/settings\">설정</a>\n</nav>\n```\n\ntrigger와 popover를 DOM에서 가깝게 두면 assistive technology의 reading order도 이해하기 쉽습니다. `popover=\"manual\"`은 자동 닫힘을 끌 뿐 modal로 바꾸지는 않습니다.",
      `## 배경을 막아야 하면 dialog를 선택합니다\n\n삭제 확인이나 필수 동의처럼 응답 전까지 page의 다른 control을 사용하면 안 되는 작업은 \`dialog.showModal()\`을 사용합니다. modal dialog는 바깥 문서를 inert로 만들지만 focus 이동, 명확한 제목, 닫기 control과 실행 뒤 focus 복귀는 실제 keyboard와 screen reader로 확인해야 합니다.\n\n\`\`\`html\n<button type="button" id="open-delete">계정 삭제</button>\n<dialog id="delete-dialog" aria-labelledby="delete-title">\n  <h2 id="delete-title">계정을 삭제할까요?</h2>\n  <p>삭제하면 저장한 학습 기록도 함께 사라집니다.</p>\n  <form method="dialog">\n    <button value="cancel">취소</button>\n    <button value="confirm">삭제</button>\n  </form>\n</dialog>\n\n<script>\n  const dialog = document.querySelector('#delete-dialog');\n  document.querySelector('#open-delete').addEventListener('click', () => {\n    dialog.showModal();\n  });\n</script>\n\`\`\`\n\n완료 기준은 mouse 모양이 아니라 Tab 순서, Esc와 바깥 click 정책, 배경 control 차단, 닫힌 뒤 trigger로의 focus 복귀입니다. target browser의 Popover API 지원 범위도 함께 확인합니다.\n\n${recentReference("WHATWG HTML: The popover attribute", "https://html.spec.whatwg.org/multipage/popover.html", "Popover API와 dialog의 현재 browser 지원 및 제품의 dismissal 정책을 함께 검증합니다.", [["MDN: Popover API", "https://developer.mozilla.org/en-US/docs/Web/API/Popover_API"]])}`,
    ],
  }),
  recentArticle({
    category: "Next.js",
    title: "Next.js metadata title 상속, template이 적용되지 않을 때 확인할 것",
    summary: "App Router에서 문서 title이 빠지거나 예상한 suffix가 붙지 않을 때 layout과 page의 metadata 상속 경계를 확인하는 방법을 설명합니다.",
    date: "2026.08.15",
    code: "notes-nextjs-metadata-title-inheritance-20260815",
    tags: ["Next.js", "SEO", "Metadata", "Engineering Note"],
    focus: "metadata title 상속",
    angle: "diagnosis",
    body: [
      `## title이 비는 상황\n\nLighthouse가 \`<title>\` 누락을 보고하거나, 하위 page의 title에 사이트 이름이 붙지 않는 문제가 생깁니다. 화면에 보이는 heading과 문서 title은 별개이므로 \`<h1>\`이 있어도 이 검사를 통과하지 못합니다.\n\n${topicFactFor("Next.js", "metadata title 상속")}`,
      "## metadata가 합쳐지는 규칙\n\nApp Router에서는 root layout에 기본 title을 두고 child page가 자신의 title을 제공하는 구성이 가장 분명합니다. `title.template`은 그것을 선언한 layout보다 아래 segment에 적용됩니다. 같은 route segment의 page까지 꾸민다고 생각하거나 page에서 template만 선언하면 기대한 결과가 나오지 않습니다.\n\n```tsx\n// app/layout.tsx\nexport const metadata = {\n  title: {\n    default: \"호현의 개발 노트\",\n    template: \"%s | 호현의 개발 노트\",\n  },\n};\n\n// app/notes/page.tsx\nexport const metadata = { title: \"개발 노트\" };\n// <title>개발 노트 | 호현의 개발 노트</title>\n```",
      `## 안전한 수정과 확인\n\n부모 template을 무시해야 하는 page만 \`title.absolute\`를 사용합니다. 동적 title은 \`generateMetadata\`가 실제 record를 찾지 못한 경우에도 어떤 fallback을 반환할지 정합니다. 수정 뒤에는 browser Elements panel만 보지 말고 production build의 HTML과 각 canonical page를 직접 확인합니다. root, 목록, 정상 상세, not-found에서 title이 하나씩 존재하고 서로 구별되는지가 완료 기준입니다.\n\n${recentReference("Next.js: generateMetadata", "https://nextjs.org/docs/app/api-reference/functions/generate-metadata", "현재 Next.js version에서 layout과 page의 실제 segment 관계를 기준으로 확인합니다.")}`,
    ],
  }),
  recentArticle({
    category: "Git",
    title: "Git rerere로 반복 충돌을 줄이되 자동 해결을 그대로 믿지 않는 법",
    summary: "긴 작업 branch에서 같은 충돌을 여러 번 해결할 때 rerere가 무엇을 기록하고, 재사용된 결과를 어떻게 검토해야 하는지 설명합니다.",
    date: "2026.08.15",
    code: "notes-git-rerere-reuse-conflict-resolution-20260815",
    tags: ["Git", "Merge Conflict", "rerere", "Engineering Note"],
    focus: "rerere 충돌 해결 재사용",
    angle: "practice",
    body: [
      `## 반복 충돌이 생기는 문제\n\n오래 유지한 topic branch에 main을 여러 번 반영하거나 rebase를 다시 하면 비슷한 충돌을 반복해서 풀게 됩니다. 매번 기억에 의존하면 같은 파일을 서로 다르게 해결할 수 있습니다. 이때 **rerere 충돌 해결 재사용**을 켜면 이전 선택을 후보로 다시 적용할 수 있습니다.\n\n${topicFactFor("Git", "rerere 충돌 해결 재사용")}`,
      "## 기록하고 재사용하는 흐름\n\n저장소별로 기능을 켠 뒤 첫 충돌은 평소처럼 직접 해결합니다. `git add`로 해결 결과를 index에 올리고 merge나 rebase를 완료하면 Git이 대응 관계를 기록합니다. 다음에 같은 형태의 충돌이 생기면 working tree에 이전 해결을 적용합니다.\n\n```bash\ngit config rerere.enabled true\ngit merge main\n# 파일을 직접 해결\ngit diff --check\ngit add src/order.ts\ngit commit\n\n# 다음 충돌에서 기록 상태 확인\ngit rerere status\ngit rerere diff\n```",
      `## 적용 뒤 검증\n\nrerere는 과거의 의도가 지금도 맞는지 판단하지 않습니다. 양쪽 branch의 코드가 달라졌다면 문법상 충돌이 사라져도 동작은 틀릴 수 있습니다. \`git diff\`와 \`git diff --cached\`로 실제 내용을 읽고 관련 test를 통과시킨 뒤에만 \`git add\`합니다. 잘못 학습한 path는 현재 충돌을 원하는 방식으로 되돌린 다음 \`git rerere forget <path>\`로 해당 기록을 다시 만들 수 있습니다.\n\n${recentReference("Git: git-rerere", "https://git-scm.com/docs/git-rerere", "현재 Git version과 저장소의 rerere 설정을 확인한 뒤 사용합니다.")}`,
    ],
  }),
  recentArticle({
    category: "Python",
    title: "Python asyncio TaskGroup에서 하나의 실패가 나머지 작업에 미치는 영향",
    summary: "여러 coroutine을 함께 실행할 때 TaskGroup의 실패 전파와 cancellation 규칙을 이해하고 부분 결과를 잘못 성공 처리하지 않는 방법을 설명합니다.",
    date: "2026.08.15",
    code: "notes-python-asyncio-taskgroup-failure-propagation-20260815",
    tags: ["Python", "asyncio", "Structured Concurrency", "Engineering Note"],
    focus: "asyncio TaskGroup 실패 전파",
    angle: "concept",
    body: [
      `## 함께 끝나는 작업 단위\n\n주문 하나를 처리하며 가격과 재고를 동시에 조회했는데 재고 조회만 실패했다고 가정합니다. 다른 task를 background에 남긴 채 성공 응답을 만들면 한 요청의 수명주기가 갈라집니다. **asyncio TaskGroup 실패 전파**를 이해하면 함께 시작한 작업이 어떤 조건에서 함께 종료되는지 기준을 세울 수 있습니다.\n\n${topicFactFor("Python", "asyncio TaskGroup 실패 전파")}`,
      "## 실패와 cancellation의 경계\n\n`async with`가 끝날 때 TaskGroup은 모든 child task를 기다립니다. 일반 예외가 처음 발생하면 남은 task에 cancellation을 요청합니다. cancellation은 다음 await 지점에서 전달되므로 coroutine이 CPU loop를 오래 돌거나 `CancelledError`를 삼키면 종료가 늦어질 수 있습니다. 정리 코드는 `finally`에 두고, 특별한 이유 없이 `CancelledError`를 숨기지 않습니다.\n\n```python\nimport asyncio\n\nasync def load_price():\n    await asyncio.sleep(0.1)\n    return 12000\n\nasync def load_stock():\n    await asyncio.sleep(0.05)\n    raise RuntimeError(\"재고 조회 실패\")\n\nasync def load_order():\n    async with asyncio.TaskGroup() as group:\n        price = group.create_task(load_price())\n        stock = group.create_task(load_stock())\n    return price.result(), stock.result()\n```",
      `## 오류 계약을 확인하는 법\n\n호출자는 Python 3.11 이상에서 \`except* RuntimeError\`로 묶인 실패를 처리할 수 있습니다. 다만 모든 실패를 한 문장으로 바꾸기보다 어느 dependency가 실패했는지 log와 cause를 남깁니다. test에서는 하나가 즉시 실패하고 다른 하나는 \`finally\`에서 resource를 닫게 만들어, 바깥으로 예외가 전달되기 전에 cleanup이 끝나는지 확인합니다. 부분 성공을 허용해야 한다면 TaskGroup의 기본 실패 계약을 우회하지 말고 각 coroutine이 명시적인 result type을 반환하도록 설계를 바꿉니다.\n\n${recentReference("Python: asyncio Task Groups", "https://docs.python.org/3/library/asyncio-task.html#task-groups", "Python version별 TaskGroup 변경 사항과 cancellation 규칙을 공식 문서에서 확인합니다.")}`,
    ],
  }),
  recentArticle({
    category: "Java",
    title: "Java CompletableFuture orTimeout이 작업 취소는 아닌 이유",
    summary: "응답 timeout 뒤에도 executor 작업이 계속되는 이유를 CompletableFuture의 완료 상태와 실제 작업 중단으로 나누어 설명합니다.",
    date: "2026.08.15",
    code: "notes-java-completablefuture-ortimeout-not-cancellation-20260815",
    tags: ["Java", "Concurrency", "CompletableFuture", "Engineering Note"],
    focus: "CompletableFuture orTimeout 경계",
    angle: "diagnosis",
    body: [
      `## timeout 뒤에도 작업이 남는 문제\n\n외부 API 호출에 \`orTimeout(200, MILLISECONDS)\`를 붙였더니 사용자는 빠르게 오류를 받지만 executor thread와 외부 요청은 계속 사용됩니다. timeout 응답을 만들었다는 사실과 실행 중인 작업을 멈췄다는 사실을 같게 보면 resource 사용량을 잘못 판단하게 됩니다.\n\n${topicFactFor("Java", "CompletableFuture orTimeout 경계")}`,
      "## 완료 상태와 실행 수명 분석\n\n`orTimeout`은 새 wrapper가 아니라 같은 `CompletableFuture`를 반환합니다. 제한 시간이 먼저 오면 그 future의 결과는 exceptional completion으로 결정되고 `join()`은 cause가 `TimeoutException`인 `CompletionException`을 던집니다. 그러나 supplier를 실행하는 thread에 interrupt를 보내거나 HTTP 요청을 취소한다는 계약은 없습니다.\n\n```java\nCompletableFuture<String> future = CompletableFuture\n    .supplyAsync(() -> slowRemoteCall(), executor)\n    .orTimeout(200, TimeUnit.MILLISECONDS);\n\ntry {\n    future.join();\n} catch (CompletionException error) {\n    if (error.getCause() instanceof TimeoutException) {\n        metrics.increment(\"price.timeout\");\n    }\n}\n```",
      `## 실제 resource까지 제한하는 해결 방법\n\nHTTP client, JDBC driver처럼 하위 API가 제공하는 connect·read·query timeout을 함께 설정합니다. 직접 만든 작업이라면 interrupt나 cancellation token을 정기적으로 확인하고, 취소 시 socket·connection을 닫는 경계를 명시합니다. 같은 future에 \`cancel(true)\`를 호출해도 \`CompletableFuture\` 문서상 \`mayInterruptIfRunning\`은 실행 제어에 영향을 주지 않으므로 executor queue와 active thread가 기준선으로 돌아오는지 별도로 확인해야 합니다.\n\n${recentReference("Oracle Java 26: CompletableFuture", "https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/CompletableFuture.html", "JDK version과 실제 하위 client의 cancellation 계약을 함께 확인합니다.")}`,
    ],
  }),
  recentArticle({
    category: "SQL",
    title: "PostgreSQL SKIP LOCKED로 작업 큐를 나눌 때 지켜야 할 경계",
    summary: "여러 worker가 같은 작업을 집어 갈 때 SKIP LOCKED가 대기를 줄이는 방식과 일반 조회에 사용하면 안 되는 이유를 예제로 설명합니다.",
    date: "2026.08.15",
    code: "notes-postgresql-skip-locked-worker-queue-20260815",
    tags: ["SQL", "PostgreSQL", "Concurrency", "Engineering Note"],
    focus: "PostgreSQL SKIP LOCKED 작업 큐",
    angle: "practice",
    body: [
      `## 여러 worker가 같은 row를 기다리는 문제\n\n여러 worker가 \`ready\` 작업을 \`FOR UPDATE\`로 가져가면 앞 transaction이 잡은 row 때문에 뒤 worker가 기다릴 수 있습니다. 처리 가능한 다른 row가 있는데도 queue 전체 처리량이 낮아지는 상황입니다. 이때 **PostgreSQL SKIP LOCKED 작업 큐** 패턴을 사용할 수 있습니다.\n\n${topicFactFor("SQL", "PostgreSQL SKIP LOCKED 작업 큐")}`,
      "## 선택과 상태 변경을 묶는 흐름\n\n잠근 row를 고른 뒤 같은 transaction에서 담당자와 상태를 바꿉니다. 안정적인 우선순위를 위해 `ORDER BY`도 명시합니다. 다른 worker가 잠근 row는 결과에서 빠지므로 이 query를 전체 미처리 건수나 감사 조회에 재사용하면 안 됩니다.\n\n```sql\nBEGIN;\n\nWITH picked AS (\n  SELECT id\n  FROM jobs\n  WHERE status = 'ready'\n  ORDER BY priority DESC, id\n  FOR UPDATE SKIP LOCKED\n  LIMIT 10\n)\nUPDATE jobs AS job\nSET status = 'running', worker_id = 'worker-3', started_at = now()\nFROM picked\nWHERE job.id = picked.id\nRETURNING job.id, job.payload;\n\nCOMMIT;\n```",
      `## 장애 복구까지 포함한 해결\n\n\`SKIP LOCKED\`만으로 exactly-once 처리가 보장되지는 않습니다. 상태를 commit한 뒤 worker가 죽을 수 있으므로 \`started_at\` lease와 재시도 횟수, idempotent한 side effect 또는 고유 제약을 별도로 설계합니다. 두 worker를 동시에 실행해 같은 ID를 받지 않는지, 하나를 강제 종료한 뒤 lease가 지난 작업이 회수되는지 확인합니다. queue depth를 세는 일반 조회는 lock을 건너뛰지 않는 별도 query로 둡니다.\n\n${recentReference("PostgreSQL 18: SELECT locking clause", "https://www.postgresql.org/docs/current/sql-select.html#SQL-FOR-UPDATE-SHARE", "사용 중인 PostgreSQL version과 transaction isolation, index, 실제 worker 실패 계약에서 검증합니다.")}`,
    ],
  }),
  recentArticle({
    category: "Nginx",
    title: "Nginx upstream 재시도에서 POST 중복을 피하는 설정 기준",
    summary: "proxy_next_upstream이 언제 다음 server로 요청을 넘기는지 확인하고, non_idempotent option이 쓰기 중복을 만들 수 있는 이유를 설명합니다.",
    date: "2026.08.11",
    code: "notes-nginx-upstream-retry-non-idempotent-20260811",
    tags: ["Nginx", "Reliability", "HTTP Retry", "Engineering Note"],
    focus: "non-idempotent upstream 재시도",
    angle: "diagnosis",
    body: [
      `## 결제가 두 번 처리될 수 있는 상황\n\nupstream 하나가 timeout 나면 다른 server로 자동 재시도하도록 설정한 뒤 간헐적으로 POST side effect가 중복됩니다. client retry만 확인하면 proxy가 같은 요청을 한 번 더 보낸 경로를 놓칠 수 있습니다.\n\n${topicFactFor("Nginx", "non-idempotent upstream 재시도")}`,
      "## 실제 적용 설정 분석\n\n기본 `proxy_next_upstream` 조건은 `error timeout`입니다. 연결 자체가 되지 않아 request가 전송되지 않은 경우에는 다음 upstream을 시도할 수 있습니다. 반면 request가 이미 전송된 POST·LOCK·PATCH를 다시 보내려면 설정에 `non_idempotent`를 명시해야 합니다. 먼저 `nginx -T` 결과와 access log의 `$upstream_addr`, `$upstream_status`, `$upstream_response_time`을 한 request ID로 확인합니다.\n\n```nginx\nlog_format upstream '$request_id $request_method $uri $upstream_addr $upstream_status $upstream_response_time';\n\nlocation /api/payments {\n    proxy_next_upstream error timeout http_502 http_503;\n    proxy_next_upstream_tries 2;\n    proxy_next_upstream_timeout 2s;\n    proxy_pass http://payment_api;\n}\n```",
      `## 중복을 막는 해결 기준\n\n쓰기 endpoint에는 이유 없이 \`non_idempotent\`를 추가하지 않습니다. 재시도가 꼭 필요하면 application이 idempotency key와 DB unique constraint로 같은 요청의 결과를 재사용하도록 먼저 만듭니다. connect 실패, request 전송 뒤 응답 header timeout, 502를 각각 재현해 upstream 주소 수와 DB row 수를 확인합니다. Nginx는 client에 response 일부를 보낸 뒤 발생한 오류를 다음 server로 넘겨 복구할 수 없다는 경계도 함께 문서화합니다.\n\n${recentReference("Nginx: proxy_next_upstream", "https://nginx.org/en/docs/http/ngx_http_proxy_module.html#proxy_next_upstream", "배포된 Nginx version의 최종 설정과 endpoint의 idempotency 계약을 기준으로 확인합니다.")}`,
    ],
  }),
  recentArticle({
    category: "HTML",
    title: "HTML inert로 drawer 배경을 막을 때 focus까지 확인해야 하는 이유",
    summary: "모바일 drawer나 custom modal을 열었을 때 배경 link가 keyboard와 screen reader에 남는 문제를 inert와 focus 관리로 해결합니다.",
    date: "2026.08.09",
    code: "notes-html-inert-drawer-background-focus-20260809",
    tags: ["HTML", "Accessibility", "Focus Management", "Engineering Note"],
    focus: "inert 배경 상호작용 차단",
    angle: "practice",
    body: [
      `## 보이지 않는 배경이 조작되는 문제\n\n모바일 drawer를 화면 위에 올렸지만 Tab을 누르면 뒤쪽 main의 link로 focus가 이동합니다. CSS로 가리거나 \`pointer-events: none\`만 적용하면 pointer는 막아도 keyboard와 접근성 API의 상태는 그대로일 수 있습니다.\n\n${topicFactFor("HTML", "inert 배경 상호작용 차단")}`,
      "## interaction 경계를 만드는 흐름\n\ncustom drawer가 열릴 때 header·main·footer를 묶은 background shell에 `inert`를 적용하고 닫을 때 제거합니다. drawer 자신을 포함한 공통 ancestor에 inert를 설정하면 drawer도 사용할 수 없으므로 두 영역을 sibling으로 둡니다.\n\n```js\nconst background = document.querySelector('#page-shell');\nconst drawer = document.querySelector('#course-drawer');\nconst openButton = document.querySelector('#open-courses');\n\nfunction openDrawer() {\n  background.inert = true;\n  drawer.hidden = false;\n  drawer.querySelector('button, a')?.focus();\n}\n\nfunction closeDrawer() {\n  drawer.hidden = true;\n  background.inert = false;\n  openButton.focus();\n}\n```",
      `## 보이는 상태와 focus 검증\n\ninert에는 기본 시각 표현이 없으므로 overlay나 off-canvas 위치로 사용할 수 없는 영역임을 sighted user에게도 보여 줍니다. 닫힌 drawer는 \`hidden\` 등으로 접근성 트리와 layout에서 제외하고, 열린 동안 Esc 닫기와 focus 복귀를 구현합니다. modal 요구에 맞는 화면이라면 수동 inert 조합보다 browser가 바깥 문서를 inert로 만드는 \`dialog.showModal()\`을 먼저 검토합니다. keyboard, screen reader와 200% 확대에서 배경 조작이 차단되는지 확인합니다.\n\n${recentReference("WHATWG HTML: inert subtrees", "https://html.spec.whatwg.org/multipage/interaction.html#inert-subtrees", "현재 지원 browser에서 inert, hidden과 focus 복귀를 실제 보조 기술로 확인합니다.", [["MDN: inert", "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inert"]])}`,
    ],
  }),
  recentArticle({
    category: "웹개발",
    title: "bfcache로 돌아온 화면에서 오래된 로그인 상태를 갱신하는 법",
    summary: "뒤로가기로 즉시 복원된 page가 새 요청 없이 이전 JavaScript 상태를 보여 줄 때 pageshow로 복원 여부를 확인하는 방법을 설명합니다.",
    date: "2026.08.05",
    code: "notes-web-bfcache-pageshow-stale-session-20260805",
    tags: ["Web", "Performance", "bfcache", "Engineering Note"],
    focus: "bfcache 복원 상태",
    angle: "diagnosis",
    body: [
      `## 뒤로가기에 오래된 상태가 보이는 문제\n\n로그아웃한 뒤 이전 page로 돌아갔는데 사용자 이름과 작성 중 form이 즉시 나타납니다. network panel에 문서 요청이 없다는 이유로 browser 오류라고 판단하기 전에 bfcache 복원인지 확인해야 합니다.\n\n${topicFactFor("웹개발", "bfcache 복원 상태")}`,
      "## HTTP cache와 다른 복원 방식\n\nbfcache hit에서는 기존 document와 JavaScript 상태가 통째로 재개될 수 있습니다. `pageshow`는 최초 load와 history 복원에서 모두 발생하고, `PageTransitionEvent.persisted`로 cache에서 복원됐는지 구분할 수 있습니다. `unload` handler는 bfcache 사용을 막을 수 있으며, `pagehide`도 mobile에서 항상 발생한다고 보장되지 않으므로 중요한 저장의 유일한 수단으로 쓰면 안 됩니다.\n\n```js\nwindow.addEventListener('pageshow', async (event) => {\n  if (!event.persisted) return;\n\n  const response = await fetch('/api/session', { cache: 'no-store' });\n  if (response.status === 401) location.replace('/login');\n});\n```",
      `## 필요한 데이터만 갱신하는 해결 방법\n\n복원될 때 전체 page를 무조건 reload하면 bfcache의 장점을 잃고 form 입력까지 지울 수 있습니다. 인증·잔액·재고처럼 freshness가 중요한 값만 다시 조회하고, 실패했을 때 기존 값을 최신값처럼 표시하지 않습니다. browser DevTools의 back/forward cache 검사와 \`pageshow\` log로 hit 여부를 확인한 뒤, 로그인 상태 변경·form 작성 중 이동·여러 tab 시나리오를 각각 검증합니다.\n\n${recentReference("MDN: bfcache", "https://developer.mozilla.org/en-US/docs/Glossary/bfcache", "browser별 eligibility와 실제 session freshness 계약을 확인합니다.", [["MDN: pageshow event", "https://developer.mozilla.org/en-US/docs/Web/API/Window/pageshow_event"]])}`,
    ],
  }),
  recentArticle({
    category: "Node.js",
    title: "Node.js diagnostic report로 멈춘 process의 상태를 남기는 법",
    summary: "장애 직후 stack과 handle 정보를 잃지 않도록 diagnostic report를 수집하고, report에 포함될 수 있는 민감정보를 안전하게 다루는 방법을 설명합니다.",
    date: "2026.07.31",
    code: "notes-nodejs-diagnostic-report-production-evidence-20260731",
    tags: ["Node.js", "Diagnostics", "Operations", "Engineering Note"],
    focus: "diagnostic report 수집",
    angle: "practice",
    body: [
      `## 재시작 전에 증거가 사라지는 문제\n\nNode.js process가 응답하지 않아 재시작했지만 당시 JavaScript stack, 열린 socket과 heap 상태를 남기지 못했습니다. 일반 application log만으로 event loop와 native resource 상태를 복원하기 어려울 때 **diagnostic report 수집**을 준비할 수 있습니다.\n\n${topicFactFor("Node.js", "diagnostic report 수집")}`,
      "## 안전하게 수집하는 흐름\n\n운영에서는 report directory를 용량과 권한이 제한된 전용 경로로 정합니다. Linux와 macOS에서는 `--report-on-signal`의 기본 signal인 SIGUSR2로 필요할 때 report를 만들 수 있고, Windows에서는 signal trigger가 지원되지 않으므로 API나 다른 trigger를 사용합니다.\n\n```bash\nnode --report-on-signal \\\n  --report-directory=/var/log/my-app/reports \\\n  --report-exclude-env \\\n  --report-exclude-network app.js\n\nkill -USR2 <node-pid>\n```\n\nNode 22.13.0 이상에서는 `--report-exclude-env`로 환경변수를, Node 20.13.0 또는 22.0.0 이상에서는 `--report-exclude-network`로 network 정보를 제외할 수 있습니다.",
      `## report를 원인과 연결하기\n\n생성 시각과 PID를 load balancer, application latency, CPU·RSS 지표와 같은 timeline에 놓습니다. \`javascriptStack\`, \`javascriptHeap\`, \`libuv\` handle이 현재 가설과 일치하는지 확인하되 report 한 장만으로 memory leak이나 deadlock을 단정하지 않습니다. 파일은 secret과 같은 등급으로 접근을 제한하고 보존 기한을 둡니다. staging에서 signal, 쓰기 권한, disk quota와 수집 시간을 검증한 뒤 운영에 적용합니다.\n\n${recentReference("Node.js: Diagnostic report", "https://nodejs.org/api/report.html", "배포한 Node.js version에서 지원 flag와 report schema, 민감정보 제외 범위를 확인합니다.")}`,
    ],
  }),
  recentArticle({
    category: "React",
    title: "React useEffectEvent로 연결은 유지하고 최신 theme을 읽는 법",
    summary: "Effect가 반응해야 하는 roomId와 재연결 없이 최신값만 읽어야 하는 theme을 분리해 불필요한 연결 재생성을 막는 방법을 설명합니다.",
    date: "2026.07.26",
    code: "notes-react-useeffectevent-non-reactive-logic-20260726",
    tags: ["React", "useEffectEvent", "Effects", "Engineering Note"],
    focus: "useEffectEvent 비반응 로직",
    angle: "concept",
    body: [
      `## 무엇에 반응해야 하는지 나누기\n\nchat room 연결 Effect에서 \`roomId\`와 \`theme\`을 모두 읽습니다. room이 바뀌면 연결을 다시 만들어야 하지만 theme 변경은 다음 알림 색만 바꾸면 됩니다. 둘을 같은 dependency로 두면 theme을 바꿀 때마다 불필요한 재연결이 생깁니다.\n\n${topicFactFor("React", "useEffectEvent 비반응 로직")}`,
      "## Effect Event의 적용 경계\n\nEffect Event는 Effect 또는 다른 Effect Event 안에서만 호출합니다. 최신 committed props와 state를 읽지만 일반 click handler나 child component에 전달하는 callback 대용이 아닙니다. 연결 identity를 결정하는 `roomId`는 계속 dependency로 남겨야 합니다.\n\n```tsx\nimport { useEffect, useEffectEvent } from 'react';\n\nfunction ChatRoom({ roomId, theme }) {\n  const onConnected = useEffectEvent(() => {\n    showNotification('연결되었습니다', theme);\n  });\n\n  useEffect(() => {\n    const connection = createConnection(roomId);\n    connection.on('connected', onConnected);\n    connection.connect();\n    return () => connection.disconnect();\n  }, [roomId]);\n}\n```",
      `## 의존성을 숨기지 않았는지 확인\n\n값이 바뀔 때 외부 system을 다시 동기화해야 한다면 그 값은 Effect dependency입니다. \`useEffectEvent\`로 옮겨 linter를 조용하게 만들면 오래된 subscription이나 누락된 analytics 같은 오류를 숨길 수 있습니다. test에서는 theme 변경 시 connect count가 늘지 않으면서 다음 알림은 새 theme을 쓰는지, roomId 변경 시에는 cleanup 뒤 새 연결이 정확히 한 번 생기는지 확인합니다. React 19.2와 현재 \`eslint-plugin-react-hooks\` 규칙도 함께 맞춥니다.\n\n${recentReference("React: useEffectEvent", "https://react.dev/reference/react/useEffectEvent", "현재 React와 hooks linter version에서 호출 위치와 dependency 규칙을 확인합니다.")}`,
    ],
  }),
  recentArticle({
    category: "Next.js",
    title: "Next.js Server Component waterfall, 독립 요청부터 동시에 시작하기",
    summary: "Server Component에서 서로 독립인 조회가 순서대로 기다리는 원인을 찾고, Promise를 일찍 시작해 안전하게 병렬 처리하는 방법을 예제로 설명합니다.",
    date: "2026.08.14",
    code: "notes-nextjs-server-component-waterfall-parallel-20260814",
    tags: ["Next.js", "Performance", "Server Components", "Engineering Note"],
    focus: "서버 컴포넌트 waterfall",
    angle: "practice",
    body: [
      `## 문제 발생\n\n**Server Component waterfall** 때문에 상품과 추천 목록을 각각 300ms에 조회하는 페이지 응답이 600ms 이상 걸립니다. 첫 조회를 \`await\`한 뒤 두 번째 조회를 시작하면 두 작업이 독립이어도 대기 시간이 더해집니다.\n\n${topicFactFor("Next.js", "서버 컴포넌트 waterfall")}`,
      "## 원인 분석\n\n아래 코드는 `getProduct()`가 끝난 뒤에야 `getRecommendations()`를 호출합니다. 두 번째 함수가 첫 번째 결과를 사용하지 않는다면 불필요한 순차 실행입니다. 반대로 추천 조회에 `product.categoryId`가 필요하다면 실제 의존성이므로 억지로 병렬화하면 안 됩니다.\n\n```tsx\nconst product = await getProduct(id);\nconst recommendations = await getRecommendations(id);\n```\n\n서버 trace나 함수 시작·종료 시각을 같은 요청 ID로 남기면 두 막대가 겹치는지 이어지는지 확인할 수 있습니다.",
      `## 해결 방안\n\n독립 요청은 Promise를 먼저 만들고 함께 기다립니다. 오류 처리 계약도 기존과 같아야 합니다.\n\n\`\`\`tsx\nconst productPromise = getProduct(id);\nconst recommendationsPromise = getRecommendations(id);\n\nconst [product, recommendations] = await Promise.all([\n  productPromise,\n  recommendationsPromise,\n]);\n\`\`\`\n\n수정 전후에 반환 데이터와 오류 응답이 같은지 확인하고, trace에서 두 조회가 실제로 겹쳤는지 봅니다. DB connection pool이 작은데 병렬 조회만 늘리면 대기열이 다른 곳으로 옮겨갈 수 있으므로 pool 대기와 p95도 함께 확인합니다.\n\n${recentReference("Next.js: Fetching Data", "https://nextjs.org/docs/app/getting-started/fetching-data", "현재 Next.js version과 실제 데이터 의존 관계에서 다시 확인합니다.")}`,
    ],
  }),
  recentArticle({
    category: "React",
    title: "React 요청 경쟁 상태, 늦게 도착한 이전 응답 막기",
    summary: "검색어가 빠르게 바뀔 때 이전 요청이 나중에 도착해 최신 화면을 덮는 이유와 Effect cleanup으로 오래된 결과를 무시하는 방법을 설명합니다.",
    date: "2026.08.14",
    code: "notes-react-request-race-cleanup-20260814",
    tags: ["React", "UI State", "useEffect", "Engineering Note"],
    focus: "요청 경쟁 상태",
    angle: "diagnosis",
    body: [
      `## 문제 발생\n\n**요청 경쟁 상태**는 사용자가 검색어를 ‘자바’에서 ‘자바스크립트’로 빠르게 바꿀 때 드러납니다. 먼저 보낸 ‘자바’ 응답이 늦게 도착하면 최신 결과를 덮을 수 있으며, 요청 순서와 응답 순서는 같다고 보장되지 않습니다.\n\n${topicFactFor("React", "요청 경쟁 상태")}`,
      "## 원인 분석\n\nEffect가 다시 실행돼도 이미 시작한 비동기 작업은 자동 취소되지 않습니다. cleanup 없이 모든 응답에서 `setResults`를 호출하면 마지막으로 **도착한** 응답이 화면을 결정합니다. React 개발 환경의 Strict Mode가 setup과 cleanup을 한 번 더 실행하는 것은 이 수명주기 오류를 찾는 데 도움이 되며 운영 중복 요청의 원인으로 단정하면 안 됩니다.",
      `## 해결 방안\n\n오래된 결과가 state를 바꾸지 못하도록 cleanup에서 request identity를 무효화합니다. 지원되는 API라면 \`AbortController\`도 함께 사용해 불필요한 전송을 줄이되, abort가 서버에서 이미 반영된 작업까지 되돌린다고 가정하지 않습니다.\n\n\`\`\`tsx\nuseEffect(() => {\n  let ignore = false;\n  const controller = new AbortController();\n\n  fetch(\`/api/search?q=\${encodeURIComponent(query)}\`, {\n    signal: controller.signal,\n  })\n    .then((response) => {\n      if (!response.ok) throw new Error("검색 실패");\n      return response.json();\n    })\n    .then((data) => {\n      if (!ignore) setResults(data);\n    })\n    .catch((error) => {\n      if (!ignore && error.name !== "AbortError") setError(error);\n    });\n\n  return () => {\n    ignore = true;\n    controller.abort();\n  };\n}, [query]);\n\`\`\`\n\n느린 이전 응답과 빠른 최신 응답을 의도적으로 만들어 최신 결과만 남는지, unmount 뒤 state 변경이 없는지 확인합니다. framework가 제공하는 data fetching 기능이 있다면 cache, request deduplication과 Server Rendering 지원도 함께 검토합니다.\n\n${recentReference("React: useEffect", "https://react.dev/reference/react/useEffect", "현재 React와 사용 중인 framework의 data fetching 계약에서 다시 확인합니다.", [["MDN: AbortController", "https://developer.mozilla.org/en-US/docs/Web/API/AbortController"]])}`,
    ],
  }),
  recentArticle({
    category: "Java",
    title: "Java GC pause 증가, heap 크기보다 먼저 볼 세 가지",
    summary: "응답 지연을 GC 탓으로 단정하지 않고 pause 시각, allocation rate와 GC 뒤 live set을 연결해 원인을 좁히는 방법을 설명합니다.",
    date: "2026.08.14",
    code: "notes-java-gc-pause-evidence-20260814",
    tags: ["Java", "Memory", "GC", "Engineering Note"],
    focus: "GC pause 증가",
    angle: "diagnosis",
    body: [
      `## 문제 발생\n\n평소 100ms 안에 끝나던 요청이 간헐적으로 2초 이상 걸리고 같은 시각에 GC log가 보입니다. 시간대가 겹친다는 사실만으로 GC가 원인이라고 확정할 수는 없습니다. CPU 포화나 safepoint, 외부 I/O 대기도 같은 지연을 만들 수 있습니다.\n\n${topicFactFor("Java", "GC pause 증가")}`,
      "## 원인 분석\n\n세 값을 같은 시간축에 놓습니다. 첫째, 실제 pause 시간과 원인입니다. 둘째, 단위 시간당 새 객체가 만들어지는 allocation rate입니다. 셋째, GC 뒤에도 남는 live set입니다. allocation rate만 높고 live set이 안정적이면 임시 객체가 많을 가능성이 있고, live set이 계속 증가하면 오래 보유되는 참조를 더 살펴야 합니다. heap 사용률 한 장이나 평균 latency만으로 둘을 구분할 수 없습니다.\n\n```bash\njava -Xlog:gc*:file=gc.log:time,uptime,level,tags \\\n  -XX:StartFlightRecording=filename=app.jfr,dumponexit=true \\\n  -jar app.jar\n```",
      `## 해결 방안\n\nJFR과 GC log에서 pause가 실제 느린 요청과 일치하는지 먼저 확인합니다. allocation이 원인이면 반복문 안 임시 collection, 큰 문자열·배열 복사처럼 가장 큰 할당 지점을 줄입니다. live set 증가라면 class histogram과 heap dump의 GC root 보유 경로를 확인합니다. collector나 \`-Xmx\` 변경은 같은 workload에서 p95·p99, 처리량, pause, live set과 전체 RSS가 함께 나아질 때만 채택합니다.\n\n${recentReference("Oracle Java 26: Garbage Collection Tuning Guide", "https://docs.oracle.com/en/java/javase/26/gctuning/", "JDK version, collector, container memory limit과 실제 workload에서 다시 측정합니다.")}`,
    ],
  }),
  recentArticle({
    category: "SQL",
    title: "SQL NULL 비교, = NULL이 행을 찾지 못하는 이유",
    summary: "SQL의 NULL이 빈 문자열이나 0과 다른 값인 이유를 이해하고 IS NULL과 IS DISTINCT FROM을 상황에 맞게 사용하는 방법을 예제로 설명합니다.",
    date: "2026.08.14",
    code: "notes-sql-null-comparison-three-valued-logic-20260814",
    tags: ["SQL", "Data Correctness", "NULL", "Engineering Note"],
    focus: "NULL 비교",
    angle: "concept",
    body: [
      `## 문제 발생\n\n` + "`deleted_at = NULL` 조건을 넣었는데 삭제되지 않은 행이 한 건도 나오지 않습니다. NULL은 빈 문자열이나 0이 아니라 ‘알 수 없음’을 나타내므로 일반 동등 비교 결과도 true가 아닌 unknown이 됩니다.\n\n" + `${topicFactFor("SQL", "NULL 비교")}`,
      "## 원인 분석\n\n`WHERE`는 조건이 true인 행만 남깁니다. `deleted_at = NULL`과 `deleted_at <> NULL`은 모두 unknown이므로 행이 제외됩니다. NULL 포함 동등성을 직접 다뤄야 할 때는 DB 제품이 지원하는 `IS DISTINCT FROM`의 의미를 확인합니다.\n\n```sql\nSELECT\n  NULL = NULL AS ordinary_equal,\n  NULL IS NULL AS is_null,\n  NULL IS NOT DISTINCT FROM NULL AS null_safe_equal;\n```\n\nPostgreSQL에서는 결과가 각각 NULL, true, true입니다. 다른 DB 제품의 NULL-safe 연산자 문법은 다를 수 있습니다.",
      `## 해결 방안\n\nNULL 여부는 \`IS NULL\`과 \`IS NOT NULL\`로 표현합니다. 두 nullable 값을 NULL까지 같은 값으로 비교하려면 PostgreSQL의 \`IS NOT DISTINCT FROM\`을 사용할 수 있습니다.\n\n\`\`\`sql\nSELECT id, email\nFROM users\nWHERE deleted_at IS NULL;\n\nSELECT *\nFROM changes\nWHERE before_value IS DISTINCT FROM after_value;\n\`\`\`\n\nNULL, 빈 문자열, 0, 실제 값이 각각 들어간 테스트를 만들고 기대 행 수를 확인합니다. application에서 NULL을 임의의 빈 문자열로 바꾸면 의미가 달라질 수 있으므로 schema와 API 계약도 함께 맞춥니다.\n\n${recentReference("PostgreSQL: Comparison Functions and Operators", "https://www.postgresql.org/docs/current/functions-comparison.html", "사용 중인 DB 제품과 version의 three-valued logic 및 NULL-safe 비교 문법을 확인합니다.")}`,
    ],
  }),
  recentArticle({
    category: "Git",
    title: "Git reflog 활용, 사라진 것처럼 보이는 커밋 찾기",
    summary: "reset이나 rebase 뒤 branch에서 보이지 않는 로컬 커밋을 reflog로 찾고, 확인용 branch를 만들어 안전하게 복구하는 순서를 설명합니다.",
    date: "2026.08.14",
    code: "notes-git-reflog-recover-commit-20260814",
    tags: ["Git", "Git History", "reflog", "Engineering Note"],
    focus: "reflog 활용",
    angle: "practice",
    body: [
      `## 문제 발생\n\n` + "`git reset --hard`나 rebase 뒤 작업한 커밋이 `git log`에서 보이지 않습니다. commit object가 즉시 삭제됐다고 단정하기 전에 local reference가 어디를 가리켰는지 확인해야 합니다.\n\n" + `${topicFactFor("Git", "reflog 활용")}`,
      "## 원인 분석\n\n`git log`는 현재 branch에서 도달 가능한 history를 보여 주지만 reflog는 HEAD와 local ref가 이동한 기록을 보관합니다. reflog는 기본적으로 로컬 저장소 자료이므로 다른 clone이나 remote 복구 기록으로 기대하면 안 됩니다. 만료나 garbage collection 뒤에는 object가 남아 있지 않을 수도 있습니다.\n\n```bash\ngit status\ngit reflog --date=iso\ngit show --stat <candidate-sha>\n```",
      `## 해결 방안\n\n후보 SHA의 내용과 부모를 확인한 뒤 현재 branch를 바로 움직이지 말고 복구용 branch부터 만듭니다.\n\n\`\`\`bash\ngit branch recovery/lost-work <candidate-sha>\ngit log --oneline --decorate recovery/lost-work\ngit diff main...recovery/lost-work\n\`\`\`\n\n필요한 commit만 원래 branch에 merge하거나 cherry-pick합니다. 복구 전 작업 트리에 변경이 있다면 먼저 안전하게 보관하고, 확인되지 않은 SHA를 대상으로 다시 \`reset --hard\`를 실행하지 않습니다.\n\n${recentReference("Git reflog", "https://git-scm.com/docs/git-reflog", "reflog 보존 기간과 object 정리 설정은 저장소마다 다를 수 있으므로 실제 설정을 확인합니다.")}`,
    ],
  }),
  recentArticle({
    category: "Node.js",
    title: "Node.js stream backpressure, write() 반환값을 무시하면 생기는 일",
    summary: "느린 저장 대상에 데이터를 계속 쓸 때 메모리가 증가하는 이유와 pipeline 또는 drain으로 backpressure를 지키는 방법을 예제로 설명합니다.",
    date: "2026.08.13",
    code: "notes-nodejs-stream-backpressure-pipeline-20260813",
    tags: ["Node.js", "Performance", "Streams", "Engineering Note"],
    focus: "stream backpressure",
    angle: "practice",
    body: [
      `## 문제 발생\n\n큰 파일을 전송할 때 CPU는 높지 않은데 RSS가 계속 증가합니다. 생산자가 디스크나 socket 소비 속도보다 빠르게 chunk를 만들고 \`write()\`가 \`false\`를 반환해도 계속 쓰면 내부 buffer가 쌓입니다.\n\n${topicFactFor("Node.js", "stream backpressure")}`,
      "## 원인 분석\n\n`highWaterMark`는 전체 메모리 상한이 아니라 backpressure가 필요하다는 신호를 내기 위한 buffer 기준입니다. `writable.write()`가 `false`를 반환하면 `'drain'` 전까지 추가 쓰기를 멈춰야 합니다. 한 번의 heap snapshot보다 전송량을 늘릴 때 `writableLength`, RSS와 GC가 어떻게 변하는지 봅니다.",
      `## 해결 방안\n\n읽기와 쓰기를 연결할 수 있다면 \`pipeline()\`이 backpressure와 오류 전파를 함께 다루므로 직접 event를 조합하는 것보다 단순합니다.\n\n\`\`\`js\nimport { createReadStream, createWriteStream } from "node:fs";\nimport { pipeline } from "node:stream/promises";\n\nawait pipeline(\n  createReadStream("large-input.csv"),\n  createWriteStream("copy.csv"),\n);\n\`\`\`\n\n직접 \`write()\`해야 한다면 반환값이 false일 때 \`'drain'\`을 기다립니다. 정상 완료, 대상 쓰기 오류와 중간 취소에서 file descriptor가 닫히는지 확인하고, 파일 크기를 키워도 RSS가 입력 전체 크기에 비례해 증가하지 않는지 검증합니다.\n\n${recentReference("Node.js Streams", "https://nodejs.org/api/stream.html", "현재 Node.js version의 stream API와 실제 source·destination 속도에서 확인합니다.")}`,
    ],
  }),
  recentArticle({
    category: "Docker",
    title: "Docker Compose 의존 서비스 준비, depends_on만으로 부족한 이유",
    summary: "컨테이너 시작과 서비스 준비 완료의 차이를 이해하고 healthcheck와 제한된 애플리케이션 재시도로 초기 연결 실패를 줄이는 방법을 설명합니다.",
    date: "2026.08.13",
    code: "notes-docker-compose-service-ready-healthcheck-20260813",
    tags: ["Docker", "Reliability", "Compose", "Engineering Note"],
    focus: "Compose 의존 서비스 준비",
    angle: "concept",
    body: [
      `## 문제 발생\n\nCompose를 실행하면 DB 컨테이너가 먼저 시작됐는데 web은 첫 연결에서 실패합니다. process가 시작된 시점과 실제 요청을 받을 준비가 끝난 시점은 다릅니다.\n\n${topicFactFor("Docker", "Compose 의존 서비스 준비")}`,
      "## 원인 분석\n\n짧은 `depends_on`은 dependency의 시작 순서를 표현하지만 application-level readiness까지 기다리지는 않습니다. `service_healthy` 조건을 쓰려면 dependency에 의미 있는 healthcheck가 있어야 합니다. 단순히 port가 열렸는지보다 실제로 필요한 최소 작업이 가능한지를 검사하되, 너무 많은 외부 dependency를 묶어 일시 장애마다 정상 컨테이너를 unhealthy로 만들지 않습니다.",
      `## 해결 방안\n\nDB가 연결을 받을 준비가 됐는지 healthcheck로 확인하고 web이 그 상태를 기다리게 합니다.\n\n\`\`\`yaml\nservices:\n  web:\n    build: .\n    depends_on:\n      db:\n        condition: service_healthy\n  db:\n    image: postgres:18\n    healthcheck:\n      test: ["CMD-SHELL", "pg_isready -U $\${POSTGRES_USER} -d $\${POSTGRES_DB}"]\n      interval: 5s\n      timeout: 3s\n      retries: 10\n      start_period: 20s\n\`\`\`\n\nCompose 밖의 재시작·network 흔들림도 있으므로 application 연결에는 총 deadline이 있는 제한 재시도를 둡니다. DB 준비 지연과 영구적인 비밀번호 오류를 구분해 후자는 빠르게 실패하게 합니다.\n\n${recentReference("Docker: Control startup and shutdown order in Compose", "https://docs.docker.com/compose/how-tos/startup-order/", "사용 중인 Compose version과 실제 healthcheck command의 권한·DB 이름을 확인합니다.")}`,
    ],
  }),
  recentArticle({
    category: "Spring Boot",
    title: "Spring @Transactional self-invocation, 같은 객체 호출이 적용되지 않는 이유",
    summary: "같은 객체 안에서 @Transactional 메서드를 호출할 때 기본 proxy를 지나지 않는 이유와 트랜잭션 경계를 별도 서비스로 분리하는 방법을 설명합니다.",
    date: "2026.08.13",
    code: "notes-spring-transactional-self-invocation-boundary-20260813",
    tags: ["Spring Boot", "Concurrency", "Transaction", "Engineering Note"],
    focus: "Transactional self invocation",
    angle: "diagnosis",
    body: [
      `## 문제 발생\n\n` + "`checkout()` 안에서 `savePayment()`를 호출했는데 `savePayment()`의 `@Transactional`이 기대한 새 트랜잭션 경계를 만들지 않습니다. annotation이 붙었다는 사실만으로 모든 Java 메서드 호출이 가로채지는 것은 아닙니다.\n\n" + `${topicFactFor("Spring Boot", "Transactional self invocation")}`,
      "## 원인 분석\n\nSpring의 기본 proxy mode에서는 외부 호출이 proxy를 통과할 때 transaction interceptor가 실행됩니다. `this.savePayment()`처럼 target 객체 내부에서 자기 메서드를 호출하면 proxy를 거치지 않습니다. 먼저 실제 bean class, proxy mode, 호출 방향과 현재 transaction 활성 여부를 확인합니다. `private` 메서드에 annotation을 옮기거나 self-injection을 추가해 구조 문제를 가리는 방식은 우선 해법이 아닙니다.",
      `## 해결 방안\n\n트랜잭션 경계를 다른 Spring bean의 public 메서드로 분리해 호출이 proxy를 지나게 합니다.\n\n\`\`\`java\n@Service\nclass CheckoutService {\n    private final PaymentTransaction paymentTransaction;\n\n    CheckoutService(PaymentTransaction paymentTransaction) {\n        this.paymentTransaction = paymentTransaction;\n    }\n\n    void checkout(Order order) {\n        paymentTransaction.save(order);\n    }\n}\n\n@Service\nclass PaymentTransaction {\n    @Transactional\n    public void save(Order order) {\n        // DB 변경\n    }\n}\n\`\`\`\n\n실패를 의도적으로 발생시켜 rollback 여부를 integration test로 확인합니다. propagation과 rollback rule은 별도 계약이므로 self-invocation 수정과 한꺼번에 바꾸지 않습니다.\n\n${recentReference("Spring: Using @Transactional", "https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/annotations.html", "현재 Spring Framework version, proxy mode와 실제 bean 호출 경계에서 확인합니다.")}`,
    ],
  }),
  recentArticle({
    category: "Python",
    title: "Python 파일 핸들 누수, with가 오류 경로까지 닫아 주는 범위",
    summary: "반복 작업 중 파일 descriptor가 늘어나는 원인을 찾고 with 문으로 정상·예외 경로의 파일 수명주기를 한곳에 두는 방법을 설명합니다.",
    date: "2026.08.13",
    code: "notes-python-file-handle-with-context-manager-20260813",
    tags: ["Python", "Resource Lifecycle", "Context Manager", "Engineering Note"],
    focus: "파일 핸들 누수",
    angle: "practice",
    body: [
      `## 문제 발생\n\n**파일 핸들 누수**가 생기면 수천 개 파일을 처리하다 ` + "`Too many open files`가 발생할 수 있습니다. 정상 경로에서는 `close()`를 호출하지만 decode 오류나 조기 `return` 경로에서 파일이 닫히지 않으면 descriptor가 반복마다 남습니다.\n\n" + `${topicFactFor("Python", "파일 핸들 누수")}`,
      "## 원인 분석\n\nPython 객체가 언젠가 수거될 것이라는 기대와 OS 자원이 필요한 시점에 닫힌다는 보장은 다릅니다. 열린 파일 수를 작업 전후와 예외 뒤에 비교하고, 파일을 만든 코드와 닫는 코드가 여러 함수로 흩어져 있는지 확인합니다. `with`는 context manager의 `__exit__`를 호출해 block이 정상 종료되거나 예외로 빠져나갈 때 정리 지점을 제공합니다.",
      `## 해결 방안\n\n파일 수명주기를 사용하는 block에 묶고 encoding을 명시합니다.\n\n\`\`\`python\nfrom pathlib import Path\n\ndef first_line(path: Path) -> str:\n    with path.open("r", encoding="utf-8") as handle:\n        return handle.readline().rstrip("\\n")\n\`\`\`\n\n여러 context manager를 동적으로 관리해야 할 때는 \`contextlib.ExitStack\`을 검토합니다. 정상 처리, decode 오류와 중간 취소를 반복한 뒤 열린 descriptor 수가 기준선으로 돌아오는지 확인합니다.\n\n${recentReference("Python: The with statement", "https://docs.python.org/3/reference/compound_stmts.html#the-with-statement", "현재 Python version과 사용하는 자원이 context manager 계약을 제공하는지 확인합니다.")}`,
    ],
  }),
  recentArticle({
    category: "Nginx",
    title: "Nginx SSE proxy buffering, 이벤트가 한꺼번에 도착할 때 확인할 것",
    summary: "서버는 이벤트를 즉시 보냈는데 브라우저에는 모여서 도착하는 원인을 찾고, SSE 경로에서만 proxy buffering을 조정하는 방법을 설명합니다.",
    date: "2026.08.13",
    code: "notes-nginx-sse-proxy-buffering-20260813",
    tags: ["Nginx", "Networking", "SSE", "Engineering Note"],
    focus: "SSE 응답 버퍼링",
    angle: "diagnosis",
    body: [
      `## 문제 발생\n\n서버 log에는 1초마다 SSE event를 기록하지만 브라우저에는 여러 event가 한꺼번에 나타납니다. application flush만 확인하고 끝내면 reverse proxy나 압축 계층에서 응답을 모으는 상황을 놓칠 수 있습니다.\n\n${topicFactFor("Nginx", "SSE 응답 버퍼링")}`,
      "## 원인 분석\n\nNginx의 `proxy_buffering` 기본값은 `on`입니다. 켜져 있으면 upstream 응답을 buffer에 저장하고 필요하면 임시 파일도 사용할 수 있습니다. upstream이 작은 chunk를 보냈다는 사실과 client가 즉시 받았다는 사실은 다릅니다. `curl -N`으로 proxy 전후 endpoint를 각각 호출하고 event 시각, response header와 실제 도착 시각을 비교합니다. CDN이나 다른 proxy가 앞에 있다면 그 계층도 따로 봅니다.",
      `## 해결 방안\n\n일반 API 전체가 아니라 SSE location에서만 buffering을 끕니다.\n\n\`\`\`nginx\nlocation /api/events {\n    proxy_pass http://app;\n    proxy_http_version 1.1;\n    proxy_buffering off;\n    proxy_read_timeout 1h;\n}\n\`\`\`\n\napplication이 \`X-Accel-Buffering: no\`를 보내 경로별로 제어할 수도 있지만 \`proxy_ignore_headers\` 설정에 따라 무시될 수 있습니다. 수정 뒤 event 간격, 연결 종료, 재연결과 동시 연결 수를 확인하고 장기 timeout이 worker connection 예산에 미치는 영향도 봅니다.\n\n${recentReference("Nginx ngx_http_proxy_module", "https://nginx.org/en/docs/http/ngx_http_proxy_module.html#proxy_buffering", "실제 nginx -T 결과와 앞단 CDN·load balancer의 buffering 설정까지 확인합니다.")}`,
    ],
  }),
];

const selectedCandidates = domains.flatMap((current, domainIndex) => {
  const candidates: ArticleCandidate[] = current.topics.flatMap((topic, topicIndex) =>
    noteAngles.map((angle) => ({ domain: current, topic, topicIndex, angle })),
  );
  const required = candidates.filter((candidate) =>
    candidate.angle === "concept"
    || (candidate.angle === "verification" && Boolean(performanceFor(current.category, candidate.topic)))
    || (current.category === "Git" && candidate.topic === "bisect 회귀 탐색")
    || (current.category === "SQL" && candidate.topic === "SELECT star 비용"),
  );
  const requiredKeys = new Set(required.map(({ topicIndex, angle }) => `${topicIndex}:${angle}`));
  const optional = shuffled(
    candidates.filter(({ topicIndex, angle }) => !requiredKeys.has(`${topicIndex}:${angle}`)),
    0x5a17c9e3 + domainIndex * 97,
  );
  const target = categoryArticleCounts[current.category];
  if (!target || target < required.length || target > candidates.length) {
    throw new Error(`${current.category} 개발 노트 목표 개수가 올바르지 않습니다.`);
  }
  return [...required, ...optional.slice(0, target - required.length)];
});

const randomizedCandidates = shuffled(selectedCandidates, 0x7c31b5e2);

const startTime = utcTime(CONTENT_START_DATE);
const endTime = utcTime(ARCHIVE_END_DATE);
const rangeDayCount = Math.round((endTime - startTime) / 86_400_000) + 1;
const activeDayCount = 575;
const quadrupleDayCount = 20;
const tripleDayCount = 90;
const doubleDayCount = 185;
const middleOffsets = shuffled(Array.from({ length: rangeDayCount - 2 }, (_, index) => index + 1), 0x2d91c47a);
const activeOffsets = [0, rangeDayCount - 1, ...middleOffsets.slice(0, activeDayCount - 2)].sort((left, right) => left - right);
const extraOffsets = shuffled(activeOffsets, 0x63a8e10f);
const quadrupleOffsets = new Set(extraOffsets.slice(0, quadrupleDayCount));
const tripleOffsets = new Set(extraOffsets.slice(quadrupleDayCount, quadrupleDayCount + tripleDayCount));
const doubleOffsets = new Set(extraOffsets.slice(quadrupleDayCount + tripleDayCount, quadrupleDayCount + tripleDayCount + doubleDayCount));
const publishOffsets = activeOffsets.flatMap((offset) =>
  Array.from({ length: quadrupleOffsets.has(offset) ? 4 : tripleOffsets.has(offset) ? 3 : doubleOffsets.has(offset) ? 2 : 1 }, () => offset),
);

const scheduledArticles = randomizedCandidates.map((item, index) => noteArticle(item, publishOffsets[index]));

export const noteArticles = [...recentArticles, ...scheduledArticles.reverse()]
  .sort((left, right) => right.date.localeCompare(left.date));

if (noteArticles.length !== CONTENT_ARTICLE_COUNT || publishOffsets.length !== ARCHIVE_ARTICLE_COUNT) {
  throw new Error(`3년 개발 노트 데이터는 정확히 ${CONTENT_ARTICLE_COUNT}편이어야 합니다.`);
}

if (noteArticles[0]?.date !== CONTENT_END_DATE || noteArticles.at(-1)?.date !== CONTENT_START_DATE) {
  throw new Error(`개발 노트 날짜 범위는 ${CONTENT_START_DATE}부터 ${CONTENT_END_DATE}까지여야 합니다.`);
}
