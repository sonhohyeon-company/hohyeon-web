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
  [/메모리|객체|heap|RSS|GC|누수|OOM|용량|Buffer/i, { tag: "Memory", diagnosis: "메모리 문제는 사용률 한 장면이 아니라 시간에 따른 할당률과 해제 후 기준선을 봐야 한다. heap 내부와 native·buffer·파일 캐시를 분리하고, 살아남은 객체는 개수보다 누가 참조를 유지하는지 확인한다.", resolution: "반복 횟수, 컬렉션 크기, 큐와 캐시에 상한을 두고 소유자가 수명 종료 시 참조·listener·timer·handle을 해제하게 한다. 제한만 늘리는 조치는 장애 시점을 늦출 뿐이므로 원인 수정과 함께 적용한다.", verification: "동일 부하를 충분히 오래 유지해 정리 이후 메모리 기준선이 안정되는지, 처리량과 GC·회수 비용이 함께 개선되는지 확인한다." }],
  [/속도|성능|느린|지연|병목|비용|렌더|COUNT|JOIN|쿼리|직렬화|압축/i, { tag: "Performance", diagnosis: "빠르다는 인상 대신 warm-up, 입력 분포, p50·p95·p99와 CPU·I/O·할당량을 기록한다. 함수 비교는 같은 결과를 만드는 구현끼리 격리하고 JIT, 캐시와 GC 영향을 통제해야 한다.", resolution: "가장 큰 비용을 profiler와 실행 계획으로 확인한 뒤 계산량, 왕복 횟수, 복사와 직렬화를 줄인다. 측정되지 않은 micro optimization보다 데이터 접근과 알고리즘 복잡도를 먼저 고친다.", verification: "대표 입력과 최악 입력을 분리해 여러 번 측정하고 처리량 증가가 오류율, 메모리, 가독성이나 운영 복잡성을 악화시키지 않았는지 본다." }],
  [/무한|반복|loop|재귀|순환/i, { tag: "Loop Safety", diagnosis: "종료 조건이 외부 입력이나 변하는 객체에 의존하는지, 반복마다 새 객체·Promise·로그가 만들어지는지 확인한다. 무한 반복은 CPU뿐 아니라 heap, queue, 로그 디스크와 하위 시스템을 동시에 소진할 수 있다.", resolution: "최대 반복·재귀 깊이, 실행 시간, 출력 크기와 취소 신호를 코드 경계에 둔다. 사용자 코드는 별도 worker나 프로세스에서 CPU·메모리 제한과 강제 종료를 적용한다.", verification: "의도적인 비종료 입력과 매우 큰 입력을 넣어 제한 시간 안에 중단되고 작업·메모리·파일·연결이 남지 않는지 검사한다." }],
  [/동시|경쟁|lock|deadlock|트랜잭션|중복|멱등|race|UPSERT/i, { tag: "Concurrency", diagnosis: "동시성 문제는 단일 실행으로 재현되지 않는다. 자원 획득 순서, transaction 범위, retry와 timeout을 그려 보고 lock owner·waiter와 중복 요청 ID를 수집한다.", resolution: "lock 순서를 일관되게 하고 critical section을 줄이며 DB 제약과 멱등 키로 최종 불변식을 지킨다. retry에는 횟수 제한, backoff와 jitter를 두고 이미 처리됐을 가능성을 확인한다.", verification: "barrier를 사용한 동시 테스트와 실패 주입으로 중복 결과, 교착, lost update와 retry 폭풍이 없는지 검증한다." }],
  [/캐시|stale|정적|CDN|재검증/i, { tag: "Caching", diagnosis: "브라우저, CDN, 프레임워크, 애플리케이션과 DB 캐시를 각각 구분한다. cache key, TTL, tag, 소유 인스턴스와 변경 직후 허용 가능한 stale 시간을 적는다.", resolution: "데이터 변경 지점에서 정확한 key나 tag를 무효화하고 사용자별 값은 공유 캐시에 넣지 않는다. 다중 인스턴스에서는 로컬 메모리 무효화만으로 일관성이 생기지 않는다.", verification: "cold, hit, stale, mutation 직후, 여러 인스턴스와 롤링 배포 조건을 나눠 응답 헤더와 실제 값을 확인한다." }],
  [/보안|권한|인증|secret|비밀|cookie|CORS|TLS|민감|sandbox/i, { tag: "Security", diagnosis: "인증 여부와 자원 권한을 분리하고 신뢰 경계를 통과하는 헤더, URL, 파일, token과 로그를 추적한다. UI에서 숨겼다는 사실은 서버 권한 검사의 증거가 아니다.", resolution: "서버의 데이터 접근 경계마다 권한을 확인하고 최소 권한, 입력 크기·형식 검증, 비밀 저장소와 안전한 오류 메시지를 적용한다.", verification: "권한 없는 사용자, 다른 tenant 식별자, 변조된 입력, 만료 token과 우회 경로를 자동 테스트하고 audit log를 확인한다." }],
  [/배포|이미지|빌드|rollback|교체|reload|runner|pipeline|Actions|CI|자산/i, { tag: "Delivery", diagnosis: "소스, 빌드 산출물, 설정과 DB schema의 버전을 분리해 어느 조합에서 실패했는지 확인한다. 재시작 성공은 readiness나 기능 정상의 증거가 아니다.", resolution: "한 번 만든 불변 산출물을 승격하고 readiness 후 트래픽 편입, 이전 버전 drain, 자동 rollback 기준과 하위 호환 schema 변경을 적용한다.", verification: "새·구 버전이 공존하는 롤링 배포, 취소, 재시도와 rollback을 실제와 같은 순서로 검증한다." }],
  [/502|504|네트워크|DNS|연결|socket|ECONN|timeout|WebSocket|SSE|프록시|포트/i, { tag: "Networking", diagnosis: "DNS, TCP, TLS, proxy와 application 구간을 나눠 connect·header·response 시간을 측정한다. 최종 오류 코드만으로 실패 구간을 추측하지 않는다.", resolution: "잘못된 주소와 신뢰 헤더를 바로잡고 각 계층의 timeout 예산, keep-alive 수명과 연결 pool을 일관되게 설정한다.", verification: "지연, 연결 거절, 중간 종료와 DNS 변경을 주입해 오류가 제한 시간 안에 분류되고 자원이 반환되는지 확인한다." }],
];

const defaultConcern: Concern = {
  tag: "Reliability",
  diagnosis: "재현 조건, 최초 이상 시점과 정상 기준선을 확보한다. 로그 한 줄보다 요청·상태 전이·자원 사용량을 같은 시간축으로 연결해 반증 가능한 가설을 세운다.",
  resolution: "증상을 숨기는 설정 변경보다 실패한 경계와 수명주기를 수정한다. 입력, 시간, 동시성, 출력과 재시도에 명시적인 제한을 둔다.",
  verification: "정상·경계·실패 입력을 자동화하고 기능 결과와 지연, 오류율, 자원 회수, 재시작 후 상태를 함께 검증한다.",
};

function concernFor(topic: string) {
  return concerns.find(([pattern]) => pattern.test(topic))?.[1] ?? defaultConcern;
}

function formatDate(offset: number) {
  const date = new Date(Date.UTC(2026, 7, 7 - offset));
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  return `${year}.${month}.${day}`;
}

const topics = domains
  .flatMap((item) => item.topics.map((topic, topicIndex) => ({ domain: item, topic, topicIndex })))
  .slice(0, 365);

function comfortableTechnicalText(value: string) {
  return value
    .replaceAll("확인한다", "확인합니다")
    .replaceAll("검증한다", "검증합니다")
    .replaceAll("비교한다", "비교합니다")
    .replaceAll("수집한다", "수집합니다")
    .replaceAll("기록한다", "기록합니다")
    .replaceAll("측정한다", "측정합니다")
    .replaceAll("추적한다", "추적합니다")
    .replaceAll("적용한다", "적용합니다")
    .replaceAll("결정한다", "결정합니다")
    .replaceAll("맞춘다", "맞춥니다")
    .replaceAll("줄인다", "줄입니다")
    .replaceAll("지킨다", "지킵니다")
    .replaceAll("둔다", "둡니다")
    .replaceAll("본다", "살펴봅니다");
}

function comfortableTitle(category: string, topic: string, index: number) {
  const titles = [
    `${category} ${topic}, 어디서부터 확인하면 좋을까요?`,
    `${category} ${topic}, 현장에서는 이렇게 풀었습니다`,
    `${category} ${topic}이 막막할 때 차근차근 확인하는 방법`,
    `${category} ${topic}, 원인부터 해결까지 정리했습니다`,
  ];
  return titles[index % titles.length];
}

function measurementSection(concern: Concern, observation: string) {
  const sections: Record<string, [string, string]> = {
    Memory: ["메모리는 순간보다 흐름으로 확인합니다", `${observation}. 요청이 끝난 뒤 heap 기준선이 돌아오는지, RSS와 heap의 차이가 커지는지, allocation rate와 GC 시간이 어떻게 변하는지 입력 크기별로 기록했습니다. 최대 사용량뿐 아니라 정리된 뒤에도 남아 있는 객체와 참조 경로를 함께 확인해야 합니다.`],
    Performance: ["속도는 같은 조건에서 숫자로 비교합니다", `${observation}. 같은 결과와 오류 처리를 제공하는 구현끼리 같은 입력으로 비교해야 공정합니다. 첫 실행과 충분히 안정된 뒤를 나누고 평균뿐 아니라 p95·p99, 메모리 할당과 자원 포화도 함께 확인했습니다. 작은 benchmark 하나가 빨랐다고 전체 서비스도 항상 빨라지는 것은 아닙니다.`],
    "Loop Safety": ["먼저 코드가 확실히 끝나는지 확인합니다", `${observation}. 정상 입력뿐 아니라 종료 조건을 만족하지 않는 입력도 넣었습니다. 실행 시간, 반복 횟수, CPU, 메모리와 출력 크기를 함께 봐야 합니다. 화면이 멈추지 않았더라도 뒤에서 queue와 로그가 계속 쌓일 수 있으므로 이 부분도 확인해야 합니다.`],
    Concurrency: ["한 번의 성공보다 동시 실행을 확인합니다", `${observation}. 단일 요청 테스트로는 lock과 중복 처리가 잘 드러나지 않습니다. 같은 자원을 동시에 갱신하고 응답 순서도 일부러 뒤집어 보면서 lock wait, deadlock, 중복 결과와 retry 횟수를 기록했습니다.`],
    Caching: ["캐시는 계층별로 나누어 확인합니다", `${observation}. 브라우저, CDN, 서버 인스턴스와 DB 앞 캐시를 따로 표시하고 cold, hit, stale, 변경 직후를 나눠 확인했습니다. 한 인스턴스에서 최신 값이 보인다고 다른 인스턴스와 사용자도 같을 것이라고 단정하면 안 됩니다.`],
    Security: ["권한 경계를 여러 조건으로 확인했습니다", `${observation}. 정상 관리자 요청뿐 아니라 미로그인 사용자, 다른 사용자 식별자, 변조된 입력과 만료 token으로 같은 경로를 호출했습니다. 화면에서 버튼이 보이지 않는 것보다 서버가 실제로 요청을 거부하고 audit log를 남기는지가 더 중요합니다.`],
    Delivery: ["배포 중에는 새 버전과 이전 버전이 함께 동작합니다", `${observation}. 새 버전 하나만 띄워 성공하는지보다 롤링 배포 중 두 버전이 공존할 때, 작업이 취소될 때와 rollback할 때를 확인했습니다. readiness 시간, 오류율, 정적 자산 404와 DB schema 호환성을 같은 배포 기록에 남겼습니다.`],
    Networking: ["연결 구간을 잘라서 시간을 재봤습니다", `${observation}. DNS, TCP, TLS, proxy와 application 처리 시간을 나눴습니다. connect, header, response timeout을 각각 재현하고 연결 거절·중간 종료·느린 응답에서 자원이 제한 시간 안에 반환되는지 봤습니다.`],
    Reliability: ["판단할 숫자를 먼저 정했습니다", `${observation}. 정상·경계·실패 입력을 같은 조건에서 반복하고 결과, 지연, 오류율과 자원 회수를 기록했습니다. 한 번 성공한 화면보다 실패 뒤에도 다음 요청이 정상 처리되고 상태가 남지 않는지가 더 중요한 기준입니다.`],
  };
  const [heading, paragraph] = sections[concern.tag] ?? sections.Reliability;
  return `## ${heading}\n\n${paragraph}`;
}

function noteArticle(item: (typeof topics)[number], index: number): Article {
  const { domain: current, topic, topicIndex } = item;
  const concern = concernFor(topic);
  const title = comfortableTitle(current.category, topic, index);
  const observation = comfortableTechnicalText(current.observe);
  const diagnosis = comfortableTechnicalText(concern.diagnosis);
  const action = comfortableTechnicalText(current.action);
  const resolution = comfortableTechnicalText(concern.resolution);
  const verification = comfortableTechnicalText(`${current.verify}. ${concern.verification}`);
  return {
    category: current.category,
    title,
    summary: `${topic} 문제를 마주했을 때 무엇부터 확인하면 좋을지 정리했습니다. 증거를 모아 원인을 좁히고 해결한 과정부터 성능과 재발 방지까지 편안하게 살펴봅니다.`,
    date: formatDate(index),
    minutes: 13 + ((index + topicIndex) % 8),
    code: `notes-${current.slug}-${String(topicIndex + 1).padStart(2, "0")}`,
    tags: [current.category, concern.tag, "Engineering Note", "Trade-off"],
    body: [
      `## 먼저 어떤 일이 있었는지 살펴봅니다\n\n개발하다 보면 **${topic}** 같은 문제를 한 번쯤 만나게 됩니다. 대상은 ${current.system}입니다. 오류 메시지가 복잡해 보여도 서두를 필요는 없습니다. 비슷한 증상도 원인은 서로 다를 수 있으므로 설정부터 바꾸기보다 발생 시각, 영향 범위, 직전 배포와 입력 크기를 먼저 기록했습니다. 정상 요청과 실패 요청을 하나씩 비교하는 것만으로도 중요한 실마리를 찾을 수 있습니다.`,
      `## 기억보다 증거를 먼저 모읍니다\n\n${observation}. 평균값 하나만 보면 순간적인 포화나 긴 꼬리 지연이 숨어버릴 수 있습니다. 시간 구간, 인스턴스와 endpoint를 나누어 확인하고, 로그에는 비밀번호나 token 같은 민감정보 대신 요청 ID, 결과 코드와 소요 시간을 남깁니다. 이렇게 준비해두면 기억에 의존하지 않고 같은 과정을 다시 확인할 수 있습니다.`,
      `## 원인을 하나씩 좁혀갑니다\n\n${diagnosis}\n\n각 가설에는 “이 가설이 맞다면 어떤 수치가 달라져야 하는가?”라는 확인 기준을 한 줄로 적었습니다. 변경은 한 번에 하나씩 적용했습니다. 재시작이나 캐시 삭제 뒤 잠시 괜찮아졌다면 원인이 해결된 것이 아니라 잠깐 보이지 않는 것일 수 있으므로, 충분한 시간 동안 다시 확인해야 합니다.`,
      `## 다른 방법도 함께 비교합니다\n\n빠르게 구현할 수 있는 방법이 항상 좋은 선택은 아닙니다. 변경 빈도, 데이터 소유권, 장애 영향 범위, 되돌리기 난이도와 팀이 감당할 수 있는 복잡성을 기준으로 대안을 비교했습니다. 핵심은 문제가 생겼을 때 누가 어느 지점에서 대응하며, 복구에 얼마나 많은 비용이 드는지 살펴보는 것입니다.`,
      measurementSection(concern, observation),
      `## 그래서 이렇게 풀었습니다\n\n${action}. ${resolution} 운영 중이라 급하면 먼저 트래픽을 줄이거나 문제 기능을 잠시 끄고, 직전의 검증된 버전으로 돌아가 영향을 줄입니다. 다만 임시 처방을 근본 해결처럼 덮어두면 나중에 또 만납니다. 가장 복잡한 해법보다 지금 필요한 만큼 단순하게 고치고, 언제 확장할지도 지표로 남겼습니다.`,
      `## 실패하는 상황도 미리 생각합니다\n\ndependency 지연, 취소, 프로세스 종료, 중복 요청과 오래된 캐시는 운영 중 자연스럽게 발생할 수 있습니다. 자동 재시도는 부하를 더 키울 수 있고 쓰기 작업은 결과를 두 번 만들 수도 있습니다. 그래서 retry 횟수, 멱등 키와 현재 상태를 확인할 방법을 한 묶음으로 설계했습니다.`,
      `## 수정한 뒤에는 다시 검증합니다\n\n${verification} 성공 화면 한 번으로 판단하지 않고, 수정 전후에 같은 부하와 데이터 분포를 사용했습니다. 코드 리뷰에서도 정상 흐름뿐 아니라 상한, cleanup, 권한 검사 위치, 데이터 변경의 원자성과 관측 신호를 함께 확인합니다.`,
      `## 마무리하며 확인할 항목\n\n- 이 상태와 자원은 누가 만들고 누가 정리하는가\n- 최악 입력과 동시 실행에도 분명한 상한이 있는가\n- 실패하면 재시도, 보상과 사용자 안내가 어떻게 이어지는가\n- 변경 전후를 비교할 지표와 trace가 있는가\n- 새 버전과 이전 버전이 같이 떠 있어도 안전한가\n- 더 단순한 구현으로 같은 요구를 만족할 수는 없는가`,
      `## 더 깊이 살펴보고 싶다면\n\n세부 동작은 [${current.reference[0]}](${current.reference[1]})의 현재 버전을 기준으로 확인하는 것이 좋습니다. 다른 글의 수치를 그대로 적용하기보다 현재 사용하는 버전과 실제 트래픽에 맞춰 확인해보세요. 공식 문서를 옆에 두고 하나씩 살펴보면 복잡한 문제도 훨씬 이해하기 쉬워집니다.`,
    ],
  };
}

export const noteArticles = topics.map(noteArticle);

if (noteArticles.length !== 365) {
  throw new Error("연간 개발 노트 데이터는 정확히 365편이어야 합니다.");
}
