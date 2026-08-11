export type Article = {
  category: string;
  title: string;
  summary: string;
  date: string;
  minutes: number;
  code: string;
  tags: string[];
  body: string[];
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

type EditorialLens = "incident" | "experiment" | "decision";

type IncidentShape = {
  symptom: string;
  firstEvidence: string;
  likelyCause: string;
  temptingMistake: string;
  containment: string;
};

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
  domain("Docker", "docker", "호스트 커널을 공유하고 namespace와 cgroup으로 격리된 컨테이너 실행 환경", "컨테이너 로그만 보지 않고 inspect, events, stats, health 상태와 호스트 커널 로그를 함께 확인한다", "이미지를 불변 산출물로 만들고 CPU·메모리·PID·파일 크기 제한과 정상 종료 정책을 배포 명세에 둔다", "동일 이미지로 재현한 뒤 health, 종료 신호, 볼륨 영속성, 제한 도달 시 동작과 롤백을 검증한다", "Docker Docs", "https://docs.docker.com/engine/containers/resource_constraints/", ["컨테이너 OOMKilled", "이미지 용량 증가", "빌드 캐시 오염", "볼륨 권한 오류", "컨테이너 DNS 실패", "포트 충돌", "헬스체크 오판", "SIGTERM 정상 종료 실패", "로그 파일 디스크 고갈", "root 사용자 실행 위험", "비밀값 이미지 포함", "멀티스테이지 빌드", "Compose 의존 서비스 준비", "네트워크 격리", "아키텍처 amd64 arm64 차이", "무중단 이미지 교체"]),
  domain("Nginx", "nginx", "클라이언트와 upstream 사이에서 연결, 버퍼링, TLS와 라우팅을 담당하는 역방향 프록시", "nginx -T의 실제 설정, access log의 upstream timing, error log와 upstream 직접 호출 결과를 대조한다", "location 매칭과 신뢰 헤더를 바로잡고 endpoint 성격에 맞춰 연결·읽기·전송 timeout과 buffering을 설정한다", "설정 문법 검사 후 reload하고 4xx/5xx, upstream connect/header/response time과 active connection을 비교한다", "Nginx Documentation", "https://nginx.org/en/docs/http/ngx_http_proxy_module.html", ["502 Bad Gateway", "504 Gateway Timeout", "413 Request Entity Too Large", "HTTPS 리다이렉트 루프", "server_name 오매칭", "location 우선순위 오류", "proxy_pass 경로 손실", "WebSocket 업그레이드 실패", "SSE 응답 버퍼링", "upstream keepalive 고갈", "TLS 인증서 갱신 실패", "실제 클라이언트 IP 유실", "정적 파일 캐시 오염", "rate limit 오탐", "reload 중 연결 종료", "access log 분석 설계"]),
  domain("Next.js", "nextjs", "React Server Component, route, 데이터 캐시와 브라우저 라우터가 함께 동작하는 Next.js App Router", "빌드 route 분류, 서버 로그, 응답 Cache-Control, RSC 요청과 데이터 쿼리 수를 구분해 본다", "Server와 Client 경계를 좁히고 데이터 변경 계약에 맞춰 캐시 태그, 재검증과 동적 렌더링을 명시한다", "프로덕션 빌드에서 정적·동적 route, 번들 크기, TTFB, 캐시 적중과 관리자 변경 직후 일관성을 확인한다", "Next.js Documentation", "https://nextjs.org/docs/app/guides/self-hosting", ["hydration mismatch", "저장 후 stale cache", "Server Action 버전 불일치", "무거운 client bundle", "cookies로 인한 동적 렌더링", "revalidateTag 오해", "router.refresh 한계", "generateMetadata 지연", "이미지 최적화 메모리", "middleware 권한 우회", "환경변수 빌드 시점 고정", "다중 인스턴스 캐시 불일치", "streaming 프록시 버퍼링", "standalone 컨테이너 누락", "서버 컴포넌트 waterfall", "배포 후 정적 자산 404"]),
  domain("HTML", "html", "브라우저가 파싱해 DOM과 접근성 트리를 만드는 문서 구조", "validator, DOM tree, accessibility tree, network와 실제 폼 제출 payload를 함께 확인한다", "시맨틱 요소와 기본 브라우저 동작을 우선하고 ARIA는 네이티브 의미로 표현할 수 없을 때만 보완한다", "키보드, 스크린리더, 확대, 느린 네트워크와 JavaScript 비활성 조건에서 핵심 흐름을 검사한다", "MDN HTML", "https://developer.mozilla.org/docs/Web/HTML", ["잘못 닫힌 태그와 DOM 변형", "중복 id", "폼 label 연결 누락", "button 기본 submit 오동작", "이미지 대체텍스트", "heading 순서", "table 접근성", "dialog 포커스", "iframe sandbox", "script 로딩 순서", "preload 오용", "반응형 이미지 srcset", "메타 viewport", "문서 언어 속성", "콘텐츠 보안과 inline HTML", "점진적 향상"]),
  domain("JavaScript", "javascript", "이벤트 루프, heap, prototype과 비동기 작업 큐를 가진 JavaScript 실행 환경", "Performance profile, heap snapshot, allocation timeline, long task와 promise rejection을 재현 입력과 함께 수집한다", "작업 수명주기와 소유권을 명시하고 입력·반복·동시성·출력 크기에 상한을 둔다", "정답뿐 아니라 실행 시간, 할당량, GC, 이벤트 루프 지연과 취소 후 남은 작업을 비교한다", "MDN JavaScript", "https://developer.mozilla.org/docs/Web/JavaScript", ["for문 안 객체 무한 생성과 메모리", "함수 호출 방식별 속도 비교", "이벤트 루프와 microtask starvation", "Promise 미처리 오류", "async 반복문의 직렬 실행", "closure 메모리 보유", "이벤트 리스너 누수", "타이머 해제 누락", "얕은 복사와 참조 공유", "부동소수점 오차", "정규식 ReDoS", "JSON 직렬화 병목", "Map과 Object 선택", "Array 메서드 성능 측정", "AbortController 요청 취소", "모듈 순환 의존성"]),
  domain("CSS", "css", "cascade, layout, paint와 compositing 단계를 거쳐 화면을 구성하는 CSS 렌더링 계층", "computed style, cascade layer, layout shift, paint flashing과 overflow 원소의 실제 경계 상자를 본다", "레이아웃 제약을 명시하고 크기 변화는 layout보다 transform을 우선하되 측정 결과로 결정한다", "지원 viewport, 확대율, 긴 문자열, 동적 콘텐츠와 reduced-motion 조건에서 시각 회귀를 확인한다", "MDN CSS", "https://developer.mozilla.org/docs/Web/CSS", ["flex 자식 overflow", "grid minmax 잘림", "z-index stacking context", "position sticky 미작동", "100vh 모바일 잘림", "웹폰트 CLS", "긴 단어 컨테이너 이탈", "margin collapse", "container query 설계", "cascade specificity 충돌", "애니메이션 프레임 저하", "대형 box-shadow 페인트 비용", "다크모드 대비", "인쇄 스타일", "스크롤바 레이아웃 이동", "브라우저 호환 fallback"]),
  domain("NestJS", "nestjs", "module, provider, decorator와 Node.js 런타임으로 구성된 NestJS 서버", "DI graph, request trace, exception filter, pipe와 interceptor 실행 순서를 로그로 확인한다", "모듈 공개 API와 provider scope를 좁히고 validation, transaction과 외부 호출 경계를 명시한다", "e2e 테스트와 부하 테스트에서 provider 수명, DB pool, event loop delay와 오류 계약을 검증한다", "NestJS Documentation", "https://docs.nestjs.com/", ["의존성 주입 해결 실패", "순환 모듈 의존성", "request scoped provider 비용", "ValidationPipe 누락", "예외 필터 정보 노출", "interceptor 실행 순서", "guard 권한 우회", "DTO 변환 오해", "TypeORM 트랜잭션 경계", "대용량 응답 직렬화", "메모리 누수", "스케줄러 중복 실행", "WebSocket 인증", "종료 hook 미실행", "테스트 모듈 느려짐", "수평 확장 상태 공유"]),
  domain("Nuxt.js", "nuxtjs", "Vue SSR, Nitro server, route middleware와 payload hydration으로 구성된 Nuxt 애플리케이션", "서버와 브라우저 로그, payload, route rule, hydration DOM과 Nitro 요청 시간을 분리한다", "서버 전용 코드와 클라이언트 코드를 분리하고 데이터 키, 캐시와 runtimeConfig 공개 범위를 명시한다", "정적 생성과 SSR 산출물, hydration, route rule, cold start와 배포 preset별 동작을 검증한다", "Nuxt Documentation", "https://nuxt.com/docs", ["hydration mismatch", "useAsyncData 중복 요청", "동적 key 캐시 충돌", "runtimeConfig 비밀 노출", "route middleware 무한 이동", "Nitro preset 차이", "SSR 메모리 증가", "plugin 실행 환경 혼동", "composable 상태 요청 간 공유", "정적 생성 누락", "이미지 최적화 지연", "페이지 전환 데이터 경쟁", "서버 API 오류 계약", "다중 인스턴스 캐시", "배포 자산 경로 오류", "SEO metadata 불일치"]),
  domain("Vue", "vue", "reactivity graph, component lifecycle과 DOM patch로 동작하는 Vue 애플리케이션", "Vue Devtools의 component update, watcher, effect scope와 브라우저 performance 자료를 연결한다", "상태 소유권을 가까이 두고 computed, watch와 effect cleanup의 역할을 분리한다", "렌더 횟수, commit 비용, listener·timer 정리, 키보드 흐름과 SSR hydration을 확인한다", "Vue Documentation", "https://vuejs.org/guide/best-practices/performance.html", ["watch 무한 반복", "computed 부작용", "reactive 구조분해 반응성 유실", "불안정한 list key", "컴포넌트 이벤트 계약", "provide inject 과사용", "대형 목록 렌더링", "deep watcher 비용", "비동기 컴포넌트 실패", "Teleport 포커스", "keep-alive stale 상태", "SSR hydration mismatch", "Pinia 상태 소유권", "composable cleanup", "props 변경 오해", "번들 tree shaking"]),
  domain("React", "react", "state, render, commit와 effect 수명주기로 구성된 React UI", "React Profiler, browser performance, network waterfall과 컴포넌트별 재렌더 원인을 확인한다", "파생값은 렌더에서 계산하고 외부 시스템 동기화만 Effect에 두며 상태를 가장 가까운 소유자에 둔다", "Strict Mode, 느린 네트워크, 빠른 입력과 unmount 조건에서 렌더 비용과 cleanup을 검증한다", "React Documentation", "https://react.dev/reference/react/useEffect", ["useEffect 중복 요청", "Maximum update depth", "오래된 closure", "목록 key 상태 이동", "Context 광범위 재렌더", "memo 오용", "파생 state 불일치", "요청 경쟁 상태", "이벤트 핸들러와 Effect 혼동", "대형 목록 성능", "Suspense 경계 설계", "폼 제어 비제어 전환", "접근성과 포커스 복원", "Error Boundary 범위", "서버 클라이언트 경계", "낙관적 업데이트 롤백"]),
  domain("Node.js", "nodejs", "이벤트 루프, libuv worker pool, V8 heap과 외부 I/O로 동작하는 Node.js 프로세스", "event loop delay/utilization, CPU profile, heap/RSS, active handle, GC와 dependency latency를 함께 본다", "CPU 작업과 I/O를 구분하고 queue, timeout, body, 동시성에 제한을 둔 뒤 정상 종료를 구현한다", "부하 테스트에서 처리량, p99, event loop delay, heap 기준선, 열린 handle과 종료 시간을 검증한다", "Node.js Documentation", "https://nodejs.org/api/perf_hooks.html", ["CPU는 낮은데 응답 정지", "heap과 RSS 지속 증가", "ECONNRESET", "socket hang up", "event loop blocking", "worker_threads 선택", "Buffer 외부 메모리", "EventEmitter listener 누수", "무제한 Promise 동시성", "대형 JSON 병목", "stream backpressure", "AsyncLocalStorage 컨텍스트", "uncaughtException 복구 오해", "SIGTERM 정상 종료", "HTTP keep-alive 불일치", "libuv thread pool 포화"]),
  domain("Java", "java", "JVM heap, metaspace, native memory, thread와 JIT로 실행되는 Java 애플리케이션", "GC log, JFR, thread dump, class histogram, heap dump와 OS RSS를 같은 사건 기준으로 수집한다", "객체 보유 경로와 lock 소유자를 증거로 확정하고 pool·queue·heap 제한을 전체 프로세스 메모리 예산에 맞춘다", "장시간 부하에서 GC 후 live-set, allocation rate, pause, p99, thread 수와 native memory를 비교한다", "Oracle Java Troubleshooting", "https://docs.oracle.com/en/java/javase/26/troubleshoot/", ["OutOfMemoryError", "for문 객체 대량 생성", "GC pause 증가", "deadlock", "thread starvation", "CompletableFuture pool 고갈", "HashMap 키 설계", "Stream과 반복문 속도 비교", "String 결합 성능", "ThreadLocal 누수", "classloader 누수", "direct buffer 메모리", "예외 생성 비용", "가상 스레드 pinning", "JDK 업그레이드 회귀", "컨테이너 메모리 제한"]),
  domain("Python", "python", "CPython interpreter, reference counting, cyclic GC, GIL과 native extension이 함께 동작하는 실행 환경", "py-spy/cProfile, tracemalloc, gc 통계, RSS, task와 file descriptor를 재현 입력과 함께 측정한다", "CPU와 I/O 작업을 구분하고 iterator, context manager, timeout, process·thread 선택을 측정 결과로 결정한다", "입력 크기별 시간·메모리 복잡도, 장시간 RSS 기준선, 열린 자원과 취소 후 task를 확인한다", "Python Documentation", "https://docs.python.org/3/library/tracemalloc.html", ["리스트 무한 증가", "객체 순환 참조", "generator와 list 메모리 비교", "for문과 comprehension 속도", "GIL과 CPU 병렬 처리", "asyncio task 누수", "blocking I/O in async", "mutable default argument", "얕은 복사 참조 공유", "pandas 메모리 급증", "정규식 catastrophic backtracking", "multiprocessing 직렬화 비용", "파일 핸들 누수", "예외 처리 성능", "패키지 의존성 충돌", "운영 메모리 프로파일링"]),
  domain("운영", "operations", "사용자 요청, 애플리케이션, 의존 서비스와 당직 대응이 연결된 운영 시스템", "RED 지표와 자원 포화, 배포 이벤트, 로그·trace를 동일 타임라인에 정렬한다", "영향을 먼저 제한하고 가설별 판별 신호를 정한 뒤 가장 되돌리기 쉬운 조치부터 수행한다", "사용자 영향 종료, 지표 기준선 회복, 재발 실험과 runbook 유효성을 확인한다", "OpenTelemetry Documentation", "https://opentelemetry.io/docs/concepts/observability-primer/", ["장애 초기 대응", "알람 피로", "로그 비용 폭증", "메트릭 cardinality", "trace sampling", "SLO와 오류 예산", "온콜 인수인계", "점진적 배포", "feature flag 회수", "백업 복구 훈련", "용량 계획", "의존 서비스 장애", "시간대와 시계 불일치", "인증서 만료", "비밀값 교체", "사후 분석 문화"]),
  domain("설계", "architecture", "변경 이유, 데이터 소유권과 실패 전파가 경계를 결정하는 소프트웨어 구조", "결정 기록, dependency graph, 변경 빈도, 장애 반경과 실제 trace를 함께 검토한다", "일관성 요구와 실패 비용을 먼저 적고 가장 단순한 경계에서 시작해 측정된 압력에 따라 분리한다", "대표 변경 시나리오, 실패 주입, 부하와 복구 시간으로 설계 가정을 검증한다", "AWS Well-Architected", "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html", ["모놀리스와 서비스 분리", "모듈 경계", "순환 의존성", "동기와 비동기 통신", "이벤트 중복 처리", "멱등성", "outbox 패턴", "분산 트랜잭션", "캐시 일관성", "API 버전 호환", "데이터 소유권", "CQRS 적용 기준", "재시도 폭풍", "circuit breaker", "멀티테넌시 격리", "기술 부채 우선순위"]),
  domain("Git", "git", "commit graph, index, working tree와 remote reference로 구성된 Git 저장소", "status, diff, log --graph, reflog와 각 ref가 가리키는 commit을 먼저 확인한다", "공유 이력과 로컬 이력을 구분하고 복구 가능한 ref를 만든 뒤 최소 범위의 비파괴 명령을 선택한다", "작업 트리, index, commit graph와 remote 차이를 다시 확인하고 필요한 빌드·테스트를 수행한다", "Git Documentation", "https://git-scm.com/docs", ["rebase 충돌", "잘못된 reset 복구", "reflog 활용", "detached HEAD", "merge와 rebase 선택", "cherry-pick 중복", "대용량 파일 이력", "민감정보 커밋", "line ending 변경", "submodule 불일치", "bisect 회귀 탐색", "worktree 병렬 작업", "sparse checkout", "commit 서명", "브랜치 정리", "force push 안전성"]),
  domain("GitHub", "github", "pull request, Actions runner, branch protection과 repository 권한으로 구성된 GitHub 협업 환경", "PR checks, workflow run, audit log, artifact와 배포 environment 상태를 확인한다", "최소 권한 token, 고정된 action 버전, 보호 규칙과 승인 환경으로 변경 경로를 통제한다", "fork PR, 재실행, 취소, 동시 배포와 권한 없는 사용자의 우회 가능성을 테스트한다", "GitHub Documentation", "https://docs.github.com/en/actions/security-guides/security-hardening-for-github-actions", ["Actions secret 노출", "workflow 권한 과다", "fork PR 보안", "캐시 오염", "동시 배포 충돌", "branch protection 우회", "CODEOWNERS 누락", "required check 고착", "artifact 보존", "OIDC 클라우드 인증", "Dependabot 운영", "release 자동화", "monorepo 조건 실행", "runner 디스크 고갈", "merge queue", "audit log 조사"]),
  domain("GitLab", "gitlab", "pipeline, runner, environment, registry와 protected resource로 구성된 GitLab DevOps 환경", "job trace, pipeline graph, runner 상태, audit event와 environment deployment 이력을 확인한다", "protected variable과 runner를 분리하고 resource_group, rules와 승인 배포로 경합을 통제한다", "branch·tag·merge request pipeline과 재시도, 취소, rollback에서 동일한 권한과 산출물이 유지되는지 본다", "GitLab Documentation", "https://docs.gitlab.com/ci/", ["runner pending", "pipeline 중복 실행", "rules 오매칭", "변수 scope 오류", "protected runner", "registry 용량", "artifact 만료", "cache key 충돌", "resource_group 배포 직렬화", "review app 정리", "child pipeline", "merge request pipeline 보안", "release rollback", "CI_JOB_TOKEN 권한", "runner autoscaling", "감사 로그"]),
  domain("DB", "database", "connection, buffer cache, lock, transaction log와 영속 저장장치로 구성된 관계형 데이터베이스", "slow query, execution plan, lock wait, connection, buffer hit, WAL/binlog과 디스크 지연을 함께 본다", "쿼리 모양과 데이터 분포를 먼저 고치고 index, transaction 범위, pool과 보존 정책을 전체 부하에 맞춘다", "운영과 유사한 데이터 분포에서 plan, p95, lock time, rows examined, IOPS와 복구 가능성을 확인한다", "MariaDB Documentation", "https://mariadb.com/docs/server/", ["커넥션 풀 고갈", "deadlock", "lock wait timeout", "복제 지연", "디스크 용량 고갈", "slow query", "통계 정보 오판", "인덱스 미사용", "N+1 쿼리", "긴 트랜잭션", "백업 복구 검증", "스키마 변경 잠금", "문자셋 깨짐", "timezone 불일치", "connection leak", "failover 데이터 유실"]),
  domain("SQL", "sql", "관계 대수, optimizer, index와 transaction isolation 위에서 실행되는 SQL 작업", "EXPLAIN 실제 실행 통계, cardinality 추정, rows, sort·temp, lock과 buffer 접근을 확인한다", "필요한 행과 열을 먼저 줄이고 sargable predicate, 적절한 index와 짧은 transaction으로 수정한다", "대표값과 경계값, 실제 데이터 분포에서 결과 정합성과 plan·실행 시간·I/O를 비교한다", "PostgreSQL Documentation", "https://www.postgresql.org/docs/current/using-explain.html", ["SELECT star 비용", "COUNT 성능", "JOIN 순서와 cardinality", "복합 인덱스 열 순서", "LIKE 검색", "NULL 비교", "NOT IN과 NULL", "OFFSET 페이지네이션", "윈도 함수", "GROUP BY 메모리", "서브쿼리와 JOIN 비교", "UPSERT 경쟁", "격리 수준", "재귀 CTE 무한 순환", "대량 INSERT", "삭제와 공간 회수"]),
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
  [/메모리|객체|heap|RSS|GC|누수|OOM|용량|Buffer/i, { tag: "Memory", diagnosis: "메모리 문제는 한 시점의 사용률이 아니라 시간에 따른 할당률, 작업 종료 뒤 기준선과 참조 경로를 봐야 합니다. heap과 native·buffer·파일 캐시를 분리하면 제한을 늘려야 하는지, 참조를 끊어야 하는지가 달라집니다.", resolution: "반복 횟수, 컬렉션, queue와 cache에 상한을 두고 상태를 만든 소유자가 listener·timer·handle까지 정리하게 합니다. 메모리 제한 상향은 원인 수정 뒤의 안전 여유로만 사용합니다.", verification: "동일 부하를 충분히 오래 유지한 뒤 GC 이후 live set과 RSS 기준선, allocation rate, 처리량과 pause가 함께 안정되는지 확인합니다." }],
  [/속도|성능|느린|지연|병목|비용|렌더|COUNT|JOIN|쿼리|직렬화|압축/i, { tag: "Performance", diagnosis: "빠르다는 인상 대신 런타임 버전, warm-up, 입력 분포, p50·p95·p99와 CPU·I/O·할당량을 기록합니다. 같은 결과와 오류 처리를 제공하지 않는 두 구현의 숫자는 비교 자료가 아닙니다.", resolution: "profiler와 실행 계획에서 가장 큰 비용을 먼저 줄입니다. 메서드 하나를 바꾸는 micro optimization보다 알고리즘 복잡도, 데이터 왕복, 복사와 직렬화 횟수를 먼저 고칩니다.", verification: "대표 입력과 최악 입력을 분리해 독립된 프로세스로 반복하고 처리량 증가가 오류율, 메모리, 가독성과 운영 복잡성을 악화시키지 않았는지 확인합니다." }],
  [/무한|반복|loop|재귀|순환/i, { tag: "Loop Safety", diagnosis: "종료 조건이 외부 입력이나 반복 중 바뀌는 값에 의존하는지 확인합니다. 반복마다 새 객체·Promise·로그가 생기면 CPU뿐 아니라 heap, queue와 로그 디스크도 함께 소진됩니다.", resolution: "최대 반복·재귀 깊이, 실행 시간, 출력 크기와 취소 신호를 코드 경계에 둡니다. 신뢰할 수 없는 코드는 별도 worker나 process에서 강제 종료가 가능해야 합니다.", verification: "의도적인 비종료 입력과 큰 입력을 넣어 제한 시간 안에 중단되고 task·메모리·파일·연결이 남지 않는지 검사합니다." }],
  [/동시|경쟁|lock|deadlock|트랜잭션|중복|멱등|race|UPSERT/i, { tag: "Concurrency", diagnosis: "동시성 문제는 단일 성공으로 확인할 수 없습니다. 자원 획득 순서, transaction 범위, retry와 timeout을 그린 뒤 lock owner·waiter와 중복 요청 ID를 같은 시각으로 모읍니다.", resolution: "lock 순서를 일관되게 하고 critical section을 줄이며 DB 제약과 idempotency key로 최종 불변식을 지킵니다. retry에는 횟수 제한, backoff와 jitter를 두고 이미 반영됐을 가능성을 먼저 확인합니다.", verification: "barrier를 사용한 동시 테스트와 실패 주입으로 중복 결과, 교착, lost update와 retry 폭풍이 없는지 검증합니다." }],
  [/캐시|stale|정적|CDN|재검증/i, { tag: "Caching", diagnosis: "브라우저, CDN, framework, application과 DB cache를 각각 분리합니다. cache key, TTL, tag, 소유 instance와 변경 직후 허용할 stale 시간을 적어야 어디가 오래된 값을 주는지 알 수 있습니다.", resolution: "데이터 변경 지점에서 정확한 key나 tag를 무효화하고 사용자별 응답은 공유 cache에서 제외합니다. 다중 instance에서는 process local 무효화만으로 일관성이 생기지 않습니다.", verification: "cold, hit, stale, mutation 직후, 여러 instance와 rolling deployment 조건에서 응답 header와 실제 값을 함께 확인합니다." }],
  [/보안|권한|인증|secret|비밀|cookie|CORS|TLS|민감|sandbox/i, { tag: "Security", diagnosis: "인증 여부와 자원 권한을 분리하고 신뢰 경계를 통과하는 header, URL, file, token과 log를 추적합니다. 화면에서 버튼을 숨긴 것은 server 권한 검사의 증거가 아닙니다.", resolution: "server의 데이터 접근 경계마다 권한을 확인하고 최소 권한, 입력 크기·형식 검증, 비밀 저장소와 안전한 오류 응답을 적용합니다.", verification: "미로그인 사용자, 다른 tenant 식별자, 변조된 입력, 만료 token과 우회 route를 자동 테스트하고 audit log까지 확인합니다." }],
  [/배포|이미지|빌드|rollback|교체|reload|runner|pipeline|Actions|CI|자산/i, { tag: "Delivery", diagnosis: "source, build artifact, configuration과 DB schema 버전을 나눠 어느 조합에서 실패했는지 확인합니다. process가 다시 떴다는 사실은 readiness나 핵심 기능 정상의 증거가 아닙니다.", resolution: "한 번 만든 immutable artifact를 승격하고 readiness 뒤 traffic 편입, 이전 version drain, 자동 rollback 기준과 하위 호환 schema 변경을 적용합니다.", verification: "새·구 버전이 공존하는 rolling deployment, 취소, 재시도와 rollback을 운영과 같은 순서로 검증합니다." }],
  [/502|504|네트워크|DNS|연결|socket|ECONN|timeout|WebSocket|SSE|프록시|포트/i, { tag: "Networking", diagnosis: "DNS, TCP, TLS, proxy와 application 구간을 나눠 connect·header·response 시간을 측정합니다. 마지막에 보인 HTTP status 하나로 실패 지점을 추측하지 않습니다.", resolution: "잘못된 주소와 신뢰 header를 바로잡고 각 계층의 timeout budget, keep-alive 수명과 connection pool을 일관되게 설정합니다.", verification: "지연, 연결 거절, 중간 종료와 DNS 변경을 주입해 오류가 제한 시간 안에 분류되고 socket이 반환되는지 확인합니다." }],
];

const defaultConcern: Concern = {
  tag: "Reliability",
  diagnosis: "재현 조건, 최초 이상 시점과 정상 기준선을 확보합니다. 로그 한 줄보다 요청·상태 전이·자원 사용량을 같은 시간축으로 연결해 반증 가능한 가설을 세웁니다.",
  resolution: "증상을 숨기는 설정 변경보다 실패한 경계와 수명주기를 수정합니다. 입력, 시간, 동시성, 출력과 retry에 명시적인 제한을 둡니다.",
  verification: "정상·경계·실패 입력을 자동화하고 기능 결과와 지연, 오류율, 자원 회수, 재시작 뒤 상태를 함께 검증합니다.",
};

const incidentShapes: Record<string, IncidentShape> = {
  Memory: {
    symptom: "트래픽이 줄어도 RSS가 이전 기준선으로 돌아오지 않고, 시간이 지날수록 GC 빈도와 긴 꼬리 지연이 함께 늘어났습니다.",
    firstEvidence: "요청 수와 heap snapshot을 같은 구간으로 맞추고, 작업이 끝난 뒤에도 남은 객체의 retaining path와 native memory를 따로 확인했습니다.",
    likelyCause: "문제는 순간적인 사용량보다 수명이 끝난 listener·cache entry·buffer를 오래 참조한 경계에 있었습니다.",
    temptingMistake: "heap limit만 키우거나 주기적으로 process를 재시작하면 장애 시점은 늦어져도 보유 경로는 그대로 남습니다.",
    containment: "문제 기능의 동시 실행 수와 입력 크기를 먼저 제한하고, 메모리 기준선이 계속 오르는 instance는 traffic에서 순차적으로 제외합니다.",
  },
  Performance: {
    symptom: "평균 응답은 평소와 비슷했지만 특정 입력에서 p99가 크게 늘고 timeout 직전 요청이 몰렸습니다.",
    firstEvidence: "빠른 요청과 느린 요청의 입력 크기·실행 계획·profile을 나눠 CPU, I/O, allocation과 대기 시간을 같은 표에 놓았습니다.",
    likelyCause: "느린 메서드 하나보다 데이터 분포가 달라질 때 계산량이나 왕복 횟수가 급격히 커지는 경로가 병목이었습니다.",
    temptingMistake: "평균값만 보고 timeout을 늘리면 느린 작업이 더 오래 자원을 점유해 queue가 커질 수 있습니다.",
    containment: "비싼 입력에 상한을 두고 queue를 제한한 뒤, 이전의 검증된 경로나 축소된 응답으로 우회해 사용자 영향을 줄입니다.",
  },
  "Loop Safety": {
    symptom: "오류 응답은 없었지만 worker 하나가 CPU를 계속 사용하고 출력 queue와 로그가 함께 증가했습니다.",
    firstEvidence: "종료되지 않는 최소 입력을 만든 뒤 반복 횟수, elapsed time, heap, 출력량과 취소 뒤 남은 task를 기록했습니다.",
    likelyCause: "종료 조건이 외부에서 변하는 값에 기대거나 반복 안에서 같은 조건을 다시 만드는 구조였습니다.",
    temptingMistake: "UI에서 실행 버튼만 비활성화해도 이미 시작된 작업과 생성된 Promise는 멈추지 않습니다.",
    containment: "해당 worker를 격리 종료하고 새 작업 유입을 막은 뒤 반복·시간·출력 상한을 먼저 적용합니다.",
  },
  Concurrency: {
    symptom: "같은 요청을 거의 동시에 보냈을 때 단일 테스트에서는 없던 중복 행, lost update 또는 lock wait가 나타났습니다.",
    firstEvidence: "두 요청을 barrier에서 동시에 출발시키고 transaction ID, lock owner·waiter, retry 횟수와 최종 row를 한 timeline에 모았습니다.",
    likelyCause: "애플리케이션의 선행 조회와 실제 쓰기 사이가 원자적이지 않거나 자원 획득 순서가 요청마다 달랐습니다.",
    temptingMistake: "deadlock이 보인다는 이유만으로 무제한 retry를 붙이면 부하가 큰 순간에 retry 폭풍이 생깁니다.",
    containment: "중복 가능 작업을 잠시 직렬화하고 제한된 retry와 idempotency key로 이미 처리된 결과를 재사용합니다.",
  },
  Caching: {
    symptom: "저장은 성공했지만 사용자·instance·새로 고침 방식에 따라 이전 값과 새 값이 번갈아 보였습니다.",
    firstEvidence: "browser, CDN, server data cache와 DB를 차례로 직접 조회하고 cache key, Age, ETag, tag와 응답 instance를 기록했습니다.",
    likelyCause: "변경된 데이터와 무효화한 key의 범위가 다르거나 process local cache만 갱신된 상태였습니다.",
    temptingMistake: "전체 cache 삭제는 잠깐 맞는 값을 보여주지만 stampede와 원인 은폐를 함께 만들 수 있습니다.",
    containment: "쓰기 직후 영향을 받는 key만 우회하거나 제거하고, 사용자별 응답이 공유 cache에 들어가지 않도록 먼저 차단합니다.",
  },
  Security: {
    symptom: "정상 화면에서는 막혀 있었지만 URL이나 식별자를 직접 바꾼 요청이 다른 경로에서는 처리됐습니다.",
    firstEvidence: "미로그인, 권한 부족, 다른 소유자 ID, 만료 token과 변조 body를 같은 endpoint 계약으로 호출해 status와 audit 기록을 비교했습니다.",
    likelyCause: "UI 조건을 권한 경계로 착각했거나 데이터 조회 뒤 소유권 검사가 빠진 route가 있었습니다.",
    temptingMistake: "오류 메시지만 숨겨도 실제 데이터 접근이나 side effect가 일어났다면 보안 문제는 해결되지 않습니다.",
    containment: "취약 route를 즉시 차단하고 관련 credential을 교체한 뒤 audit 범위를 보존해 영향 대상을 확인합니다.",
  },
  Delivery: {
    symptom: "새 container는 실행 중이었지만 일부 요청만 실패하고 이전 정적 자산 또는 schema와 섞일 때 오류가 났습니다.",
    firstEvidence: "commit SHA, image digest, configuration hash, migration version과 요청을 처리한 instance를 배포 timeline에 맞췄습니다.",
    likelyCause: "readiness가 process 생존만 확인했거나 새·구 version 공존 시 지켜야 할 API·schema 호환 계약이 깨졌습니다.",
    temptingMistake: "무조건 재배포하면 동일 artifact와 설정 조합으로 같은 실패를 반복할 수 있습니다.",
    containment: "신규 traffic을 중단하고 이전의 검증된 immutable image로 되돌린 뒤 background job과 schema 호환성을 별도로 확인합니다.",
  },
  Networking: {
    symptom: "최종적으로는 같은 502·504처럼 보였지만 요청마다 DNS, connect, TLS 또는 upstream response 구간의 지연이 달랐습니다.",
    firstEvidence: "client timing과 proxy의 connect·header·response time, application trace를 request ID로 이어 실패 구간을 먼저 확정했습니다.",
    likelyCause: "계층별 timeout budget과 keep-alive 수명이 어긋나 먼저 닫힌 연결을 다음 계층이 재사용했습니다.",
    temptingMistake: "가장 바깥 proxy timeout만 늘리면 내부 queue와 열린 socket이 더 오래 남을 수 있습니다.",
    containment: "실패 upstream을 pool에서 제외하고 재시도 가능한 읽기 요청만 제한적으로 우회합니다.",
  },
  Reliability: {
    symptom: "같은 기능이 어떤 입력과 순서에서는 성공하고 다른 조건에서는 실패해 한 줄 로그만으로 원인을 정하기 어려웠습니다.",
    firstEvidence: "최초 이상 시각, 직전 변경, 입력 차이와 상태 전이를 기록하고 정상 요청 하나와 실패 요청 하나를 끝까지 추적했습니다.",
    likelyCause: "상태의 소유자와 실패 경계가 불분명해 이전 작업의 결과가 다음 실행에 남았습니다.",
    temptingMistake: "재시작이나 cache 삭제만으로 잠시 정상화된 결과를 근본 해결로 판단하면 같은 조건에서 재발합니다.",
    containment: "영향 범위를 제한하고 되돌릴 수 있는 변경부터 적용한 뒤 원인 분석에 필요한 log와 trace를 보존합니다.",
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

const javaMapBenchmark = [
  "```java",
  "@State(Scope.Thread)",
  "public class MapBenchmark {",
  "  Map<Integer, Integer> hashMap = new HashMap<>();",
  "  Map<Integer, Integer> treeMap = new TreeMap<>();",
  "  int[] keys = IntStream.range(0, 100_000).toArray();",
  "  @Setup public void setup() { for (int key : keys) { hashMap.put(key, key); treeMap.put(key, key); } }",
  "  @Benchmark public long hashLookup() { long sum = 0; for (int key : keys) sum += hashMap.get(key); return sum; }",
  "  @Benchmark public long treeLookup() { long sum = 0; for (int key : keys) sum += treeMap.get(key); return sum; }",
  "}",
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
  "import { Transform } from 'node:stream';",
  "",
  "let digest = '';",
  "const hash = createHash('sha256');",
  "const sink = new Transform({",
  "  transform(chunk, _encoding, callback) { hash.update(chunk); callback(); },",
  "  flush(callback) { digest = hash.digest('hex'); callback(); },",
  "});",
  "await pipeline(createReadStream('large.bin', { highWaterMark: 64 * 1024 }), sink);",
  "console.log({ digest, rss: process.memoryUsage().rss });",
  "```",
].join("\n");

const nodeJsonBenchmark = [
  "```js",
  "import { monitorEventLoopDelay, performance } from 'node:perf_hooks';",
  "const delay = monitorEventLoopDelay({ resolution: 20 }); delay.enable();",
  "const payload = Array.from({ length: 100_000 }, (_, id) => ({ id, name: `item-${id}` }));",
  "for (let i = 0; i < 10; i += 1) JSON.stringify(payload); // warm-up",
  "const samples = []; let bytes = 0;",
  "for (let run = 0; run < 30; run += 1) {",
  "  const start = performance.now(); const body = JSON.stringify(payload);",
  "  samples.push(performance.now() - start); bytes ^= body.length;",
  "}",
  "samples.sort((a, b) => a - b); delay.disable();",
  "console.log({ median: samples[15], p95: samples[28], eventLoopP99Ms: delay.percentile(99) / 1e6, bytes });",
  "```",
].join("\n");

const performanceProfiles: PerformanceProfile[] = [
  {
    matches: (category, topic) => category === "JavaScript" && /Array 메서드/.test(topic),
    question: "`for`, `for...of`, `forEach`, `map`, `filter`, `reduce` 중 무엇이 빠른가",
    invariant: "모든 후보가 같은 입력을 읽고 같은 값·순서·오류 동작을 만들어야 합니다. 새 배열이 필요한 변환과 합계만 필요한 순회를 같은 작업으로 비교하지 않습니다.",
    dataset: "작은 배열 100개, 중간 배열 10만 개, 객체 원소와 숫자 원소를 나누고 현재 지원하는 browser·Node version에서 각각 측정합니다.",
    rows: [["for / for...of", "중간 배열을 만들지 않는 단순 누적", "명령형 제어가 많아져 의도가 흐려질 수 있음"], ["map / filter", "변환된 배열 자체가 필요한 pipeline", "각 단계에서 새 배열과 callback 호출이 생길 수 있음"], ["reduce", "하나의 누적값으로 접을 때", "복잡한 accumulator는 유지보수와 최적화를 어렵게 함"]],
    code: jsArrayBenchmark,
    interpretation: "단순 합계에서는 중간 배열을 만들지 않는 loop가 유리할 가능성이 높지만 JIT와 입력 형태에 따라 차이는 바뀝니다. 결과 배열이 요구사항이면 `map`의 할당은 낭비가 아니라 결과를 만드는 비용입니다.",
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
    matches: (category, topic) => category === "Python" && /generator와 list|for문과 comprehension/.test(topic),
    question: "list comprehension, `map`, 일반 loop와 generator 중 무엇이 유리한가",
    invariant: "모든 후보가 같은 원소와 예외를 만들게 합니다. 전체 결과 list가 필요한 작업과 한 번만 순회할 iterator를 구분합니다.",
    dataset: "원소 100개·10만 개·1천만 개에서 시간과 peak memory를 함께 측정하고 pure Python 함수와 C 구현 built-in을 나눕니다.",
    rows: [["list comprehension", "전체 결과가 필요하고 표현이 단순할 때", "입력 크기만큼 결과 memory가 즉시 필요"], ["map + built-in", "C로 구현된 callable과 lazy iteration", "lambda를 쓰면 기대한 차이가 사라질 수 있음"], ["generator expression", "streaming 소비와 조기 종료", "여러 번 순회할 수 없고 원소당 iterator 비용이 있음"], ["일반 for", "분기·logging·복잡한 상태 갱신", "단순 변환은 코드가 길어질 수 있음"]],
    code: pythonBenchmark,
    interpretation: "CPython version과 callable 종류에 따라 순위가 바뀝니다. generator는 반드시 더 빠른 도구가 아니라 peak memory와 첫 결과 시간을 줄이기 위한 선택입니다.",
    reference: ["Python timeit", "https://docs.python.org/3/library/timeit.html"],
  },
  {
    matches: (category, topic) => category === "Python" && /GIL|multiprocessing/.test(topic),
    question: "thread, process, asyncio를 어떤 작업에 써야 실제 처리량이 좋아지는가",
    invariant: "같은 결과, timeout, 취소와 오류 전파를 맞추고 process 후보에는 serialization과 startup 비용을 포함합니다.",
    dataset: "CPU 계산과 blocking I/O를 분리하고 payload 1KB·10MB, 작업 10개·1,000개에서 wall time, CPU time, RSS와 context switch를 봅니다.",
    rows: [["thread", "GIL을 놓는 I/O·native extension", "pure Python CPU 작업은 core 활용이 제한될 수 있음"], ["process", "격리된 CPU-bound Python 작업", "startup, IPC, pickle과 memory 복제 비용"], ["asyncio", "async API를 제공하는 많은 I/O", "blocking 호출 하나가 event loop 전체를 지연"]],
    code: pythonConcurrencyBenchmark,
    interpretation: "이름만 바꾼 concurrency benchmark는 의미가 없습니다. 실제 callable이 GIL을 놓는지와 payload 전송 비용을 포함해야 합니다.",
    reference: ["Python concurrent.futures", "https://docs.python.org/3/library/concurrent.futures.html"],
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
    matches: (category, topic) => category === "Java" && /HashMap 키 설계/.test(topic),
    question: "`HashMap`과 정렬된 `TreeMap`의 조회 비용을 어떤 요구에서 비교할까",
    invariant: "같은 key equality와 value를 유지하고 정렬 iteration·range query 요구를 별도로 표시합니다.",
    dataset: "entry 100개·10만 개, 순차·무작위 key, hit·miss와 hash collision 조건에서 JMH와 allocation을 봅니다.",
    rows: [["HashMap", "평균적인 exact lookup과 순서 불필요", "좋은 hashCode·equals와 resize memory 필요"], ["TreeMap", "정렬 순회·범위 query", "비교당 log n과 node allocation"], ["LinkedHashMap", "삽입·접근 순서와 LRU 기반", "연결 정보의 추가 memory"]],
    code: javaMapBenchmark,
    interpretation: "exact lookup 숫자만 보면 요구사항을 잃습니다. 정렬과 range query가 필요하면 TreeMap 비용은 기능 비용이며, DB나 다른 index가 더 알맞을 수도 있습니다.",
    reference: ["Java HashMap", "https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/HashMap.html"],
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
    matches: (category, topic) => category === "Node.js" && /stream|Buffer/.test(topic),
    question: "Node.js에서 buffer 전체 처리와 stream 처리의 비용을 어떻게 비교할까",
    invariant: "같은 byte와 오류를 처리하고 backpressure, abort와 결과 순서를 동일하게 구현합니다.",
    dataset: "payload 1KB·1MB·100MB, 동시 요청 1·50·500에서 throughput, p99, event loop delay, heap·external·RSS를 기록합니다.",
    rows: [["전체 buffer/readFile", "작고 상한이 분명한 payload", "동시 대용량 입력에서 peak memory가 곱해짐"], ["stream pipeline", "큰 데이터와 일정한 memory 사용", "chunk 경계, backpressure와 오류 전달을 구현"], ["worker_threads", "event loop를 막는 충분히 큰 CPU 작업", "복사·transfer, startup과 worker pool 운영 비용"]],
    code: nodeStreamBenchmark,
    interpretation: "stream은 무조건 더 빠른 것이 아니라 peak memory와 첫 byte 시간을 관리하는 도구입니다. `monitorEventLoopDelay`의 단위는 nanosecond이므로 dashboard에서 변환을 빠뜨리지 않습니다.",
    reference: ["Node.js perf_hooks", "https://nodejs.org/api/perf_hooks.html"],
  },
  {
    matches: (category, topic) => category === "Node.js" && /JSON/.test(topic),
    question: "큰 `JSON.stringify`가 event loop delay와 응답 p99에 미치는 영향을 어떻게 측정할까",
    invariant: "동일한 field와 JSON byte를 반환하고 오류·timeout 계약을 유지합니다.",
    dataset: "payload 1KB·1MB·50MB, 동시 요청 1·100에서 stringify 시간, output byte, event loop p99, heap·external·RSS를 봅니다.",
    rows: [["main thread stringify", "작고 제한된 payload", "큰 입력은 event loop를 동기적으로 점유"], ["응답 field·page 축소", "consumer가 전체 data를 쓰지 않음", "API와 cache 계약 변경"], ["worker/streaming format", "충분히 큰 CPU 비용·첫 byte 개선", "transfer, framing과 backpressure 복잡성"]],
    code: nodeJsonBenchmark,
    interpretation: "`monitorEventLoopDelay` 값은 nanosecond입니다. stringify 자체와 DB 조회·network 전송을 분리하고 payload 상한을 먼저 둡니다.",
    reference: ["Node.js perf_hooks", "https://nodejs.org/api/perf_hooks.html"],
  },
  {
    matches: (category, topic) => category === "React" && /memo|대형 목록|Context|렌더/.test(topic),
    question: "`memo`, `useMemo`, component 분리와 virtualization 중 어디부터 적용할까",
    invariant: "동일한 UI와 입력 반응을 유지하고 development Strict Mode 수치와 production profiling 결과를 섞지 않습니다.",
    dataset: "목록 100·10,000개, 변경되는 item 1개·전체, stable·unstable props를 나눠 commit 수, actualDuration과 interaction latency를 봅니다.",
    rows: [["memo / useMemo", "비싼 계산 또는 stable props의 반복 render", "비교·cache 자체 비용과 dependency 복잡성"], ["state·Context 분리", "변경 범위를 구조적으로 줄일 때", "경계가 지나치게 잘게 쪼개지면 설계 복잡성 증가"], ["virtualization", "화면 밖 수천 DOM node를 만들 필요가 없을 때", "focus, 높이 측정과 접근성 검증 필요"]],
    code: ["```tsx", "<Profiler id=\"Results\" onRender={(_, phase, actualDuration, baseDuration) => {", "  metrics.push({ phase, actualDuration, baseDuration });", "}}>", "  <Results items={items} />", "</Profiler>", "```"].join("\n"),
    interpretation: "memoization은 correctness 장치가 아니라 optimization입니다. React Profiler의 `actualDuration`과 browser interaction을 함께 보고 불필요한 render가 실제 병목일 때만 유지합니다.",
    reference: ["React Profiler", "https://react.dev/reference/react/Profiler"],
  },
  {
    matches: (category, topic) => category === "Vue" && /대형 목록|deep watcher/.test(topic),
    question: "Vue의 deep reactivity, computed, watcher와 virtualization 비용을 어떻게 나눌까",
    invariant: "같은 화면과 update 결과를 유지하고 initial load와 update performance를 별도 지표로 봅니다.",
    dataset: "중첩 객체 100·10,000개, 한 leaf 변경·전체 교체, 화면에 보이는 row 수를 나눠 effect 수, update time과 memory를 기록합니다.",
    rows: [["deep reactive/watch", "중첩 변경을 모두 관찰해야 할 때", "큰 tree traversal과 예상 밖 dependency"], ["shallowRef + immutable 교체", "큰 구조를 root 단위로 갱신할 때", "내부 mutation만으로는 update가 일어나지 않음"], ["virtualized list", "화면 밖 DOM이 대부분인 목록", "keyboard·screen reader와 동적 높이 처리 필요"]],
    code: ["```ts", "app.config.performance = true;", "const rows = shallowRef(loadRows());", "rows.value = rows.value.map(row => row.id === changed.id ? changed : row);", "```"].join("\n"),
    interpretation: "반응성 추적을 줄이는 것과 DOM 수를 줄이는 것은 다른 병목을 해결합니다. Vue marker, browser profile과 실제 interaction을 보고 먼저 큰 쪽을 고칩니다.",
    reference: ["Vue Performance", "https://vuejs.org/guide/best-practices/performance.html"],
  },
];

export const CONTENT_START_DATE = "2023.08.13";
export const CONTENT_END_DATE = "2026.08.12";
export const CONTENT_ARTICLE_COUNT = 420;

const editorialLenses: EditorialLens[] = ["incident", "experiment", "decision"];
const topicSlotCount = Math.max(...domains.map((item) => item.topics.length));
const editorialQueue = editorialLenses.flatMap((lens) =>
  Array.from({ length: topicSlotCount }, (_, topicIndex) =>
    domains.flatMap((current) => current.topics[topicIndex]
      ? [{ domain: current, topic: current.topics[topicIndex], topicIndex, lens }]
      : []),
  ).flat(),
);

function concernFor(topic: string) {
  return concerns.find(([pattern]) => pattern.test(topic))?.[1] ?? defaultConcern;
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

function withParticle(value: string, consonant: string, vowel: string) {
  const last = value.charCodeAt(value.length - 1);
  const hasBatchim = last >= 0xac00 && last <= 0xd7a3 ? (last - 0xac00) % 28 !== 0 : false;
  return `${value}${hasBatchim ? consonant : vowel}`;
}

function polite(value: string) {
  return value
    .replace(/확인한다$/, "확인합니다")
    .replace(/검증한다$/, "검증합니다")
    .replace(/비교한다$/, "비교합니다")
    .replace(/수집한다$/, "수집합니다")
    .replace(/기록한다$/, "기록합니다")
    .replace(/측정한다$/, "측정합니다")
    .replace(/추적한다$/, "추적합니다")
    .replace(/적용한다$/, "적용합니다")
    .replace(/결정한다$/, "결정합니다")
    .replace(/구현한다$/, "구현합니다")
    .replace(/맞춘다$/, "맞춥니다")
    .replace(/줄인다$/, "줄입니다")
    .replace(/지킨다$/, "지킵니다")
    .replace(/둔다$/, "둡니다")
    .replace(/놓는다$/, "놓습니다")
    .replace(/본다$/, "봅니다")
    .replace(/한다$/, "합니다");
}

function titleFor(category: string, topic: string, lens: EditorialLens, index: number) {
  const variants: Record<EditorialLens, string[]> = {
    incident: [
      `${category} ${topic}, 증상이 아니라 시작점을 찾은 기록`,
      `${category}: ${withParticle(topic, "이", "가")} 다시 나타났을 때 먼저 확인한 것`,
      `${category} ${topic}: 급한 복구와 원인 수정을 나눈 과정`,
      `${category} ${topic}, 재시작으로 덮지 않고 원인을 좁힌 방법`,
    ],
    experiment: [
      `${category} ${topic}, 같은 조건에서 직접 비교하는 법`,
      `${category}: ${withParticle(topic, "은", "는")} 무엇을 재야 제대로 비교할 수 있을까?`,
      `${category} ${topic}: 재현 환경과 검증 기준 만들기`,
      `${category} ${topic}, 평균값 하나로 결론 내리지 않는 측정법`,
    ],
    decision: [
      `${category} ${topic}, 고친 뒤 운영 기준까지 남긴 이유`,
      `${category} ${topic} 해결책을 고를 때 놓치기 쉬운 trade-off`,
      `${category} ${topic}: 임시 대응에서 재발 방지까지`,
      `${category} ${topic}, 가장 복잡한 해법 대신 이 기준으로 결정했습니다`,
    ],
  };
  return variants[lens][index % variants[lens].length];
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

function measurementSection(current: Domain, topic: string, concern: Concern, lens: EditorialLens, profile?: PerformanceProfile) {
  if (profile) {
    const common = `${comparisonTable(profile)}\n\n**결과 계약:** ${profile.invariant}\n\n**측정 조건:** ${profile.dataset}`;
    if (lens === "experiment") {
      return `## 메서드와 구현을 같은 조건에서 비교했습니다\n\n${common}\n\n${profile.code}\n\n첫 실행은 JIT, import, cache 준비 비용이 섞일 수 있어 warm-up과 측정 구간을 나눕니다. 순서를 번갈아 실행하고 독립 process·fork 결과도 남깁니다. 한 번의 최솟값보다 median과 p95, allocation·RSS와 CPU·I/O를 함께 봅니다.\n\n**해석:** ${profile.interpretation}`;
    }
    return `## 성능 차이는 의미와 비용을 함께 봤습니다\n\n${common}\n\n${profile.interpretation} 이 표는 고정 순위를 선언하지 않습니다. 사용하는 runtime version과 production에 가까운 입력으로 다시 측정해야 합니다.`;
  }

  const observation = polite(current.observe);
  const focus: Record<string, string> = {
    Memory: "heap peak만 보지 않고 작업 종료 뒤 live set, RSS, allocation rate와 GC pause를 시간축으로 비교합니다.",
    Performance: "warm-up과 cold start를 나누고 p50·p95·p99, throughput, CPU·I/O와 allocation을 같은 run에서 수집합니다.",
    "Loop Safety": "종료하지 않는 입력, 최대 입력과 취소를 넣어 elapsed time, 반복 수, 출력량과 남은 task를 확인합니다.",
    Concurrency: "barrier로 요청 순서를 바꾸며 lock wait, retry, 중복 결과와 최종 불변식을 확인합니다.",
    Caching: "cold·hit·stale·변경 직후와 여러 instance를 나눠 cache header, key와 실제 값을 대조합니다.",
    Security: "정상·미로그인·권한 부족·다른 소유자·만료 token 요청의 status, side effect와 audit log를 비교합니다.",
    Delivery: "새·구 version 공존, readiness, drain, rollback에서 오류율과 artifact·schema 조합을 기록합니다.",
    Networking: "DNS, connect, TLS, upstream header와 response 구간을 나눠 제한 시간과 socket 반환을 확인합니다.",
    Reliability: "정상·경계·실패 입력을 같은 조건에서 반복하고 기능 결과, 지연과 자원 회수를 함께 기록합니다.",
  };
  return `## 판단할 숫자를 먼저 정했습니다\n\n${observation}. ${focus[concern.tag] ?? focus.Reliability} **${topic}**의 성공 화면 한 번이 아니라 실패 뒤 다음 요청까지 정상인지가 통과 기준입니다.`;
}

function referenceSection(current: Domain, profile?: PerformanceProfile) {
  const performanceReference = profile
    ? `\n- [${profile.reference[0]}](${profile.reference[1]})`
    : "";
  return `## 공식 문서와 적용 범위\n\n- [${current.reference[0]}](${current.reference[1]})${performanceReference}\n\n문서와 API의 기본값·권장 방식은 version에 따라 달라질 수 있습니다. 글의 수치를 그대로 복사하지 말고 현재 runtime, hardware와 data 분포에서 재검증합니다.`;
}

function incidentBody(current: Domain, topic: string, concern: Concern, profile: PerformanceProfile | undefined) {
  const shape = incidentShapes[concern.tag] ?? incidentShapes.Reliability;
  return [
    `## 처음 보인 문제\n\n대상은 ${current.system}이고, 이번 사례의 초점은 **${topic}**입니다. ${shape.symptom} 먼저 사용자 영향, 시작 시각, 실패 비율과 직전 배포를 적고 “지금 줄여야 할 피해”와 “나중에 밝힐 원인”을 분리했습니다.`,
    `## 급할 때도 증거를 지웠다 다시 만들지 않았습니다\n\n${shape.containment} 재시작, cache 전체 삭제와 log level 변경은 중요한 단서를 없앨 수 있어 필요한 snapshot과 request ID를 먼저 보존했습니다. password, cookie와 token 원문은 log에 남기지 않았습니다.`,
    `## 첫 번째로 확인한 자료\n\n${shape.firstEvidence} ${polite(current.observe)}. 정상 요청 하나와 실패 요청 하나를 같은 시간축으로 끝까지 연결하니 “어디가 느리다”가 아니라 어느 경계에서 상태가 달라졌는지 볼 수 있었습니다.`,
    `## 원인을 좁힌 순서\n\n${concern.diagnosis} 이번 사례에서 확인한 직접 원인은 다음과 같았습니다. ${shape.likelyCause} 각 가설에는 맞을 때 변해야 할 지표와 틀릴 때 유지될 지표를 하나씩 적고 변경은 한 번에 하나만 적용했습니다.`,
    `## 잠깐 나아지는 조치가 위험한 이유\n\n${shape.temptingMistake} 임시 대응은 종료 시각과 되돌릴 조건을 issue에 남기고, 근본 수정과 같은 완료 상태로 닫지 않았습니다.`,
    `## 대안은 복구 속도와 재발 위험으로 비교했습니다\n\n설정값만 늘리는 방법, 실패한 경계를 최소 수정하는 방법과 구조를 바꾸는 방법을 나란히 놓았습니다. 사용자 영향이 큰 동안에는 되돌리기 쉬운 완화를 선택하고, 원인 수정은 data ownership, 장애 반경, migration과 rollback 비용까지 확인한 뒤 적용했습니다.`,
    measurementSection(current, topic, concern, "incident", profile),
    `## 실제 수정은 실패한 경계에 넣었습니다\n\n${polite(current.action)}. ${concern.resolution} 호출하는 쪽과 호출받는 쪽의 timeout, retry, idempotency와 cleanup 계약도 함께 맞췄습니다. 한 파일의 코드만 고치고 바깥 계층을 그대로 두면 같은 문제가 다른 형태로 남습니다.`,
    `## 수정 뒤 재현 조건을 그대로 돌렸습니다\n\n${polite(current.verify)}. ${concern.verification} 성공률만 보지 않고 p95·p99, 처리량, 자원 기준선과 실패 뒤 복구 시간을 수정 전과 같은 입력으로 비교했습니다.`,
    `## 다음 당직자가 바로 확인할 항목\n\n- 사용자 영향과 최초 이상 시각을 먼저 기록했는가\n- 정상 요청과 실패 요청을 같은 request ID로 이어 볼 수 있는가\n- 임시 완화와 root cause 수정이 별도 작업으로 남아 있는가\n- retry·timeout·queue·입력 크기에 명시적인 상한이 있는가\n- rollback 뒤 background job과 데이터 상태도 확인했는가`,
    referenceSection(current, profile),
  ];
}

function experimentBody(current: Domain, topic: string, concern: Concern, profile: PerformanceProfile | undefined) {
  const shape = incidentShapes[concern.tag] ?? incidentShapes.Reliability;
  return [
    `## 비교 전에 질문부터 좁혔습니다\n\n**${withParticle(topic, "을", "를")}** 재현할 대상은 ${current.system}입니다. “어느 코드가 빠른가” 대신 같은 결과를 만들 때 어느 후보가 어떤 입력에서 시간, memory와 운영 복잡성을 덜 쓰는지 질문했습니다.`,
    `## 실제 service와 같은 결과 계약을 만들었습니다\n\n정상값, 빈 값, 최대 입력, 오류와 취소 결과를 먼저 test로 고정했습니다. 결과 순서, NULL·Unicode·timezone, 중복 처리처럼 구현마다 의미가 달라질 수 있는 조건도 맞췄습니다. 결과가 다르면 속도 숫자가 좋아도 탈락입니다.`,
    `## 재현 환경을 기록했습니다\n\nruntime·framework·OS·CPU architecture, container CPU·memory limit, dependency lockfile과 commit SHA를 결과 옆에 남겼습니다. dataset은 작은 입력, 운영 중앙값과 최악 구간으로 나누고 같은 seed로 다시 만들 수 있게 했습니다. ${shape.firstEvidence}`,
    `## 원인 후보를 측정 가능한 가설로 바꿨습니다\n\n${concern.diagnosis} 각 후보가 맞다면 달라질 지표와 틀리다면 그대로일 지표를 먼저 적었습니다. 한 번에 한 조건만 바꾸고, 재시작이나 cache 초기화로 우연히 빨라진 run은 근거에서 제외했습니다.`,
    measurementSection(current, topic, concern, "experiment", profile),
    `## 흔한 benchmark 함정을 제거했습니다\n\n첫 실행과 안정 구간을 섞지 않고 warm-up 뒤 여러 번 반복했습니다. 후보 실행 순서를 번갈아 cache와 thermal 상태의 편향을 줄였고, 사용되지 않는 결과가 optimizer에 제거되지 않도록 checksum 또는 반환값을 소비했습니다. profiler 자체의 overhead도 측정 run과 분리했습니다.`,
    `## 시간만 줄고 다른 비용이 늘지는 않았는지 봤습니다\n\n${concern.diagnosis} wall time과 함께 CPU time, allocation·RSS, GC, I/O, event loop 또는 lock wait를 수집했습니다. throughput이 올라도 p99와 오류율이 나빠지거나 하위 service를 과부하시키면 채택하지 않았습니다.`,
    `## 선택 기준\n\n${polite(current.action)}. ${concern.resolution} 차이가 측정 noise와 비슷하면 더 읽기 쉽고 오류가 적은 구현을 선택했습니다. 복잡한 최적화는 절감한 시간, 적용 범위와 제거 조건을 decision record에 남겼습니다.`,
    `## production에서는 작은 비율로 다시 확인했습니다\n\n${polite(current.verify)}. ${concern.verification} synthetic benchmark가 실제 traffic을 완전히 대신하지 못하므로 canary에서 같은 지표를 비교하고 결과가 예상 범위를 벗어나면 즉시 이전 경로로 돌아가게 했습니다.`,
    `## 재현 체크리스트\n\n- 같은 결과·오류·순서 계약인가\n- runtime version과 CPU·memory limit을 기록했는가\n- warm-up, 반복, 독립 process와 입력 seed가 있는가\n- median·p95와 allocation·I/O를 함께 봤는가\n- microbenchmark의 차이가 end-to-end 지연에서도 의미가 있는가`,
    referenceSection(current, profile),
  ];
}

function decisionBody(current: Domain, topic: string, concern: Concern, profile: PerformanceProfile | undefined) {
  const shape = incidentShapes[concern.tag] ?? incidentShapes.Reliability;
  return [
    `## 문제가 끝난 뒤 결정이 시작됐습니다\n\n${current.system}에서 **${topic}**을 수정한 뒤에도 “왜 이 방법을 골랐는가”가 남았습니다. ${shape.symptom} 당시의 급한 조치를 그대로 표준으로 만들지 않고, 요구사항과 실패 비용을 다시 적었습니다.`,
    `## 바꾸지 않아도 되는 것부터 정했습니다\n\n정합성, 보안, 접근성, 복구 가능성처럼 양보할 수 없는 조건과 목표 p95·오류율·resource budget을 먼저 고정했습니다. 이 조건을 통과한 후보만 속도, 구현 기간과 유지보수 비용을 비교했습니다.`,
    `## 판단에 사용한 증거\n\n${shape.firstEvidence} ${polite(current.observe)}. 정상과 실패 요청의 입력, 처리 instance와 직전 변경을 같은 timeline에 놓고 후보마다 개선돼야 할 지표를 미리 정했습니다.`,
    `## 후보를 세 가지로 줄였습니다\n\n1. 현재 구조를 유지하고 실패한 경계만 고치는 최소 변경\n2. queue·cache·index 같은 한 계층을 보강하는 중간 변경\n3. runtime이나 architecture까지 바꾸는 큰 변경\n\n큰 변경이 근본적으로 보인다는 이유만으로 고르지 않았습니다. migration 기간의 이중 운영, rollback과 팀이 새 복잡성을 감당할 비용까지 포함했습니다.`,
    measurementSection(current, topic, concern, "decision", profile),
    `## 선택하지 않은 방법도 기록했습니다\n\n${shape.temptingMistake} 증상을 빨리 감추는 방법, vendor나 library를 추가하는 방법과 직접 구현하는 방법을 장애 반경, data ownership, lock-in, on-call 난이도와 제거 가능성으로 비교했습니다.`,
    `## 최종 결정\n\n${polite(current.action)}. ${concern.resolution} 현재 관측된 압력보다 한 단계만 여유 있게 설계하고, 더 복잡한 대안으로 넘어갈 조건을 수치로 남겼습니다.`,
    `## 배포와 rollback 경계를 따로 만들었습니다\n\ncode, configuration, data migration과 cache invalidation을 한 번에 묶지 않았습니다. 새·구 version이 함께 떠도 읽고 쓸 수 있는 순서로 배포하고, rollback이 불가능해지는 지점 앞에서 별도 승인을 받게 했습니다.`,
    `## 검증 결과를 완료 조건으로 사용했습니다\n\n${polite(current.verify)}. ${concern.verification} 정상 경로뿐 아니라 dependency 지연, process 종료, 중복 요청, stale cache와 최대 입력을 다시 주입했습니다. dashboard가 잠깐 초록색인 것보다 runbook대로 복구되는지가 더 중요한 완료 조건입니다.`,
    `## 재발 방지에 남긴 것\n\n- 원인과 기여 요인을 구분한 incident timeline\n- alert가 울렸을 때 바로 확인할 dashboard와 query\n- 제한값의 근거, owner와 재검토 날짜\n- 자동화된 regression·load·failure injection test\n- 선택하지 않은 대안과 다시 검토할 trigger`,
    referenceSection(current, profile),
  ];
}

function noteArticle(item: (typeof editorialQueue)[number], dayOffset: number, articleIndex: number): Article {
  const { domain: current, topic, topicIndex, lens } = item;
  const concern = concernFor(topic);
  const performance = performanceFor(current.category, topic);
  const date = formatDateFromStart(dayOffset);
  const body = lens === "incident"
    ? incidentBody(current, topic, concern, performance)
    : lens === "experiment"
      ? experimentBody(current, topic, concern, performance)
      : decisionBody(current, topic, concern, performance);
  const summaries: Record<EditorialLens, string> = {
    incident: `${topic} 문제를 실제 운영 흐름처럼 따라가며 사용자 영향 제한, 증거 보존, 원인 분리, 대안 비교, 수정과 재발 방지까지 구체적으로 연결합니다.`,
    experiment: `${topic}을 추측으로 최적화하지 않도록 동일한 결과 계약, 재현 입력, 실행 환경, 측정 도구, 성능 지표와 해석 기준을 함께 정리합니다.`,
    decision: `${topic} 수정 뒤 최소 변경부터 구조 변경까지 대안을 비교하고 배포, rollback, 실패 주입 검증과 장기 운영 기준을 결정한 과정을 설명합니다.`,
  };
  return {
    category: current.category,
    title: titleFor(current.category, topic, lens, articleIndex),
    summary: summaries[lens],
    date,
    minutes: 8 + ((articleIndex + topicIndex) % 6),
    code: `notes-${current.slug}-${String(topicIndex + 1).padStart(2, "0")}-${lens}`,
    tags: [current.category, concern.tag, lens === "experiment" && performance ? "Benchmark" : "Engineering Note", lens],
    body,
  };
}

const editorialCandidates = editorialQueue.map((item, candidateIndex) => ({ item, candidateIndex }));
const requiredCandidates = editorialCandidates.filter(({ item }) =>
  item.lens === "experiment" && Boolean(performanceFor(item.domain.category, item.topic)),
);

for (const current of domains) {
  const incident = editorialCandidates.find(({ item }) => item.domain === current && item.lens === "incident");
  if (incident) requiredCandidates.push(incident);
}

const requiredIndexes = new Set(requiredCandidates.map(({ candidateIndex }) => candidateIndex));
const optionalCandidates = shuffled(
  editorialCandidates.filter(({ candidateIndex }) => !requiredIndexes.has(candidateIndex)),
  0x48f2a91d,
);
const selectedCandidates = shuffled([
  ...requiredCandidates,
  ...optionalCandidates.slice(0, CONTENT_ARTICLE_COUNT - requiredCandidates.length),
], 0x7c31b5e2);

const startTime = utcTime(CONTENT_START_DATE);
const endTime = utcTime(CONTENT_END_DATE);
const rangeDayCount = Math.round((endTime - startTime) / 86_400_000) + 1;
const activeDayCount = 348;
const tripleDayCount = 10;
const doubleDayCount = 52;
const middleOffsets = shuffled(Array.from({ length: rangeDayCount - 2 }, (_, index) => index + 1), 0x2d91c47a);
const activeOffsets = [0, rangeDayCount - 1, ...middleOffsets.slice(0, activeDayCount - 2)].sort((left, right) => left - right);
const extraOffsets = shuffled(activeOffsets, 0x63a8e10f);
const tripleOffsets = new Set(extraOffsets.slice(0, tripleDayCount));
const doubleOffsets = new Set(extraOffsets.slice(tripleDayCount, tripleDayCount + doubleDayCount));
const publishOffsets = activeOffsets.flatMap((offset) =>
  Array.from({ length: tripleOffsets.has(offset) ? 3 : doubleOffsets.has(offset) ? 2 : 1 }, () => offset),
);

const scheduledArticles = selectedCandidates.map(({ item, candidateIndex }, index) =>
  noteArticle(item, publishOffsets[index], candidateIndex),
);

export const noteArticles = scheduledArticles.reverse();

if (noteArticles.length !== CONTENT_ARTICLE_COUNT || publishOffsets.length !== CONTENT_ARTICLE_COUNT) {
  throw new Error(`3년 개발 노트 데이터는 정확히 ${CONTENT_ARTICLE_COUNT}편이어야 합니다.`);
}

if (noteArticles[0]?.date !== CONTENT_END_DATE || noteArticles.at(-1)?.date !== CONTENT_START_DATE) {
  throw new Error(`개발 노트 날짜 범위는 ${CONTENT_START_DATE}부터 ${CONTENT_END_DATE}까지여야 합니다.`);
}
