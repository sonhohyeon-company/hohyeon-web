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

type TopicGuidance = {
  tag: string;
  symptom: string;
  evidence: string;
  action: string;
  pitfall: string;
  verification: string;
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
export const CONTENT_END_DATE = "2026.08.12";
export const CONTENT_ARTICLE_COUNT = 1_000;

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

function withParticle(value: string, consonant: string, vowel: string) {
  const last = value.charCodeAt(value.length - 1);
  const hasBatchim = last >= 0xac00 && last <= 0xd7a3 ? (last - 0xac00) % 28 !== 0 : false;
  return `${value}${hasBatchim ? consonant : vowel}`;
}

function titleFor(category: string, topic: string, angle: NoteAngle, index: number) {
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
      practice: "SQL SELECT star 비용, 같은 조건에서 직접 비교하는 법",
      verification: "SQL SELECT * 비교 결과를 해석하는 기준",
    }[angle];
  }

  if (angle === "verification" && performanceFor(category, topic)) {
    const label = category === "SQL" ? `MariaDB ${topic}` : `${category} ${topic}`;
    return `${label}, 같은 조건에서 직접 비교하는 법`;
  }

  const variants: Record<NoteAngle, string[]> = {
    concept: [
      `${category} ${topic}: 핵심 범위와 확인 기준`,
      `${category} ${topic}, 먼저 구분해야 할 것`,
      `${category} ${topic} 이해하기`,
    ],
    diagnosis: [
      `${category} ${topic} 문제, 어디부터 확인할까`,
      `${category} ${topic}: 원인을 좁히는 순서`,
      `${category}: ${withParticle(topic, "이", "가")} 예상과 다를 때 확인할 것`,
    ],
    practice: [
      `${category} ${topic}, 안전하게 적용하는 순서`,
      `${category} ${topic}: 실제 작업 전에 확인할 것`,
      `${category}: ${withParticle(topic, "을", "를")} 적용할 때 놓치기 쉬운 부분`,
    ],
    verification: [
      `${category} ${topic}, 완료를 판단하는 검증 기준`,
      `${category} ${topic}: 정상·경계·실패 조건 확인하기`,
      `${category}: ${withParticle(topic, "이", "가")} 제대로 동작하는지 검증하는 법`,
    ],
  };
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

function guidanceFor(category: string, topic: string): TopicGuidance {
  const concern = concernFor(category, topic);
  const signals: Record<string, string> = {
    Memory: `작업을 마친 뒤에도 ${topic} 관련 heap·RSS 기준선이 계속 높아지거나 입력 크기에 비해 allocation이 빠르게 늘어납니다.`,
    Performance: `${topic} 전후로 같은 입력의 실행 시간이나 처리량이 달라집니다. 평균 하나보다 입력 크기별 분포와 느린 구간을 구분해야 합니다.`,
    "Loop Safety": `${withParticle(topic, "이", "가")} 끝나지 않거나 입력이 커질수록 반복 횟수·출력량·대기 작업이 제한 없이 증가합니다.`,
    Concurrency: `${withParticle(topic, "이", "가")} 단일 실행에서는 정상인데 동시에 실행하면 중복 결과, lost update 또는 lock wait가 나타납니다.`,
    Caching: `${topic} 이후 저장소의 최신 값과 화면·API 응답이 다르거나 요청을 처리한 instance에 따라 값이 달라집니다.`,
    Security: `${topic}의 정상 경로는 막혀 있어도 URL·식별자·요청 body를 직접 바꾸면 같은 작업이 처리됩니다.`,
    Delivery: `${topic} 이후 새 version에서만 실패하거나 새·구 version이 함께 동작할 때 결과가 달라집니다.`,
    Networking: `${withParticle(topic, "이", "가")} 모두 같은 오류처럼 보여도 DNS, 연결, TLS, proxy와 application 중 실패한 구간이 요청마다 다를 수 있습니다.`,
    Reliability: `${topic}의 기대 결과와 실제 결과가 특정 입력·상태·실행 순서에서 달라집니다.`,
    Accessibility: `${withParticle(topic, "이", "가")} 화면에서는 자연스러워 보여도 keyboard나 assistive technology에서는 이름·관계·순서가 전달되지 않을 수 있습니다.`,
    "HTML Semantics": `${topic}에서 browser가 원본 markup을 보정하거나 요소의 기본 동작이 의도와 다르게 작동할 수 있습니다.`,
    "CSS Layout": `${topic}이 특정 viewport, 긴 콘텐츠 또는 확대 조건에서만 잘리거나 겹치고 예상하지 않은 scroll을 만들 수 있습니다.`,
    "UI State": `${withParticle(topic, "이", "가")} 첫 render에서는 정상이어도 연속 update, 느린 응답이나 unmount 뒤에 오래된 state·중복 작업을 남길 수 있습니다.`,
    "Git History": `${topic} 뒤 working tree, index 또는 commit graph가 예상과 다르거나 다른 clone에서 같은 history가 재현되지 않을 수 있습니다.`,
    "Resource Lifecycle": `${topic} 뒤에도 file·socket·timer·listener 같은 자원이 닫히지 않아 반복 실행에서 handle 수가 계속 늘어날 수 있습니다.`,
    "Dependency Graph": `${topic} 때문에 build가 dependency를 해결하지 못하거나 module 초기화 순서에 따라 값이 달라질 수 있습니다.`,
    "Data Correctness": `${topic}의 결과가 NULL·중복·정렬·동시 실행 조건에서 기대한 행과 다르거나 데이터가 불완전하게 반영될 수 있습니다.`,
  };
  const evidence: Record<string, string> = {
    Memory: "작업 전·중·후의 heap, RSS와 allocation을 나누고 작업 종료 뒤에도 남은 참조나 handle을 확인합니다.",
    Performance: "같은 결과를 만드는 입력을 고정하고 실행 시간, 처리량과 가장 큰 CPU·I/O 구간을 profiler 또는 실행 계획에서 확인합니다.",
    "Loop Safety": "종료되는 입력과 종료되지 않는 최소 입력에서 반복 수, 경과 시간, 출력량과 취소 뒤 남은 작업을 비교합니다.",
    Concurrency: "두 작업을 같은 시점에 시작해 transaction·lock 순서, 중복 요청 식별자와 최종 상태를 기록합니다.",
    Caching: "원본 저장소와 browser·CDN·server cache 응답을 차례로 비교하고 cache key, TTL, tag와 응답 instance를 기록합니다.",
    Security: "미로그인, 권한 부족, 다른 소유자, 만료된 인증 정보와 변조 입력을 각각 보내 status와 side effect를 확인합니다.",
    Delivery: "source commit, artifact digest, configuration과 schema version을 분리해 실패한 조합을 찾습니다.",
    Networking: "DNS, connect, TLS, upstream header와 response 시간을 나눠 어느 구간에서 실패했는지 확인합니다.",
    Reliability: "정상 입력 하나와 실패 입력 하나에서 달라지는 값만 기록하고, 한 번에 한 조건만 바꿉니다.",
    Accessibility: "DOM과 접근성 트리에서 이름·역할·상태·관계를 확인하고 keyboard만으로 실제 작업을 끝까지 수행합니다.",
    "HTML Semantics": "validator 결과, 원본 markup, browser가 만든 DOM과 요소의 기본 click·submit·navigation 동작을 비교합니다.",
    "CSS Layout": "문제 요소와 containing block의 computed size, overflow, stacking context와 실제 box 경계를 확인합니다.",
    "UI State": "state를 바꾼 event, render 횟수, effect·watch dependency, network 순서와 cleanup 호출을 같은 재현에서 확인합니다.",
    "Git History": "현재 branch·HEAD, `git status`, 필요한 `git diff`와 commit parent를 확인해 예상과 달라진 저장소 층을 구분합니다.",
    "Resource Lifecycle": "작업 전·후의 열린 descriptor, active handle·task와 close·cleanup 호출 여부를 비교합니다.",
    "Dependency Graph": "build 오류의 dependency chain과 실제 import graph를 확인하고 cycle의 어느 edge가 소유 방향을 거스르는지 찾습니다.",
    "Data Correctness": "기대 결과 표와 실제 query 결과를 먼저 비교하고 execution plan, rows, lock과 I/O는 별도 증거로 확인합니다.",
  };
  const pitfalls: Record<string, string> = {
    Memory: "메모리 제한만 늘리면 오류 시점은 늦어져도 오래 남는 참조와 무제한 입력은 그대로입니다.",
    Performance: "한 번의 실행이나 평균값 하나로 결론 내리면 warm-up, 입력 분포와 일시적인 시스템 부하를 실제 차이로 오해할 수 있습니다.",
    "Loop Safety": "화면의 실행 버튼만 막아도 이미 시작된 worker·Promise·반복 작업은 계속될 수 있습니다.",
    Concurrency: "실패할 때마다 제한 없이 재시도하면 원래 충돌보다 큰 retry 부하를 만들 수 있습니다.",
    Caching: "전체 cache 삭제는 잠시 최신 값을 보여도 잘못된 key나 무효화 범위를 찾지 못하게 합니다.",
    Security: "버튼을 숨기거나 오류 메시지를 바꾸는 것은 server 권한 검사를 대신하지 못합니다.",
    Delivery: "process가 실행 중이라는 사실만으로 readiness와 핵심 기능이 정상이라고 판단하지 않습니다.",
    Networking: "가장 바깥 timeout만 늘리면 내부 queue와 열린 연결이 더 오래 남을 수 있습니다.",
    Reliability: "재시작이나 여러 설정의 동시 변경으로 잠시 정상화된 결과를 원인 수정으로 판단하지 않습니다.",
    Accessibility: "색이나 mouse hover만으로 정보를 전달하거나 ARIA 속성만 추가해 keyboard 동작과 의미 구조 문제를 덮지 않습니다.",
    "HTML Semantics": "모든 요소를 `div`와 click handler로 바꾸거나 JavaScript로 browser 기본 동작을 다시 만들지 않습니다.",
    "CSS Layout": "고정 높이, `overflow: hidden`이나 매우 큰 `z-index`는 일부 화면에서 증상만 숨길 수 있습니다.",
    "UI State": "dependency를 무작정 제거하거나 memoization으로 update를 막으면 오래된 값과 cleanup 누락을 숨길 수 있습니다.",
    "Git History": "현재 ref와 변경 파일을 확인하지 않은 채 reset·rebase·force push를 반복하면 복구 기준과 공유 이력을 잃을 수 있습니다.",
    "Resource Lifecycle": "제한만 늘리거나 경고를 숨겨도 닫히지 않은 자원과 소유권 문제는 남습니다.",
    "Dependency Graph": "cycle을 숨기기 위한 지연 import는 초기화 순서 문제와 module 경계 오류를 남길 수 있습니다.",
    "Data Correctness": "결과 정합성을 확인하지 않고 index hint나 timeout만 바꾸면 빠르게 잘못된 결과를 만들 수 있습니다.",
  };
  return {
    tag: concern.tag,
    symptom: signals[concern.tag] ?? signals.Reliability,
    evidence: evidence[concern.tag] ?? evidence.Reliability,
    action: `${withParticle(topic, "은", "는")} 관측된 실패 경계만 수정합니다. ${concern.resolution}`,
    pitfall: pitfalls[concern.tag] ?? pitfalls.Reliability,
    verification: `${withParticle(topic, "은", "는")} 수정 전과 같은 입력에서 다시 확인합니다. ${concern.verification}`,
  };
}

function performanceBody(current: Domain, topic: string, profile: PerformanceProfile) {
  const fact = topicFactFor(current.category, topic);
  const statistics = current.category === "Python"
    ? "`timeit.repeat()` 결과 전체를 보관하고, 작은 코드 조각의 하한을 볼 때는 공식 문서가 안내하는 최솟값도 함께 확인합니다. 서비스 지연을 재는 경우에는 median과 p95를 별도로 기록합니다."
    : "warm-up과 측정 구간을 나누고 여러 번 반복합니다. 서비스 지연은 median과 p95를, 처리량 비교는 단위 시간당 완료 수와 오류율을 함께 기록합니다.";
  return [
    `## 비교하려는 질문\n\n**${topic}**에서 확인할 질문은 ${profile.question}입니다. 문법 이름만 놓고 빠르다고 단정하지 않고, 실제로 필요한 결과와 입력 조건을 먼저 맞춥니다.`,
    `## 이 주제의 핵심 사실\n\n${fact}`,
    `## 결과 계약\n\n${profile.invariant} 결과값, 순서, 오류 처리와 부수 효과가 다르면 같은 성능 비교가 아닙니다.`,
    `## 입력과 실행 환경\n\n${profile.dataset} runtime version, 운영체제, CPU와 memory 제한도 결과와 함께 기록합니다.${current.category === "SQL" ? " 이 예제의 plan과 문법은 MariaDB 기준이며 다른 DB 제품의 결과로 일반화하지 않습니다." : ""}`,
    `## 비교 후보\n\n${comparisonTable(profile)}`,
    `## 재현 코드\n\n${profile.code}`,
    `## 결과를 읽는 방법\n\n${statistics} CPU time, allocation, RSS·heap, GC, I/O 중 이 작업에 직접 관련된 지표만 선택합니다. ${profile.interpretation}`,
    `## 채택 기준\n\n측정 차이가 반복 실행의 흔들림보다 작다면 더 단순하고 읽기 쉬운 구현을 선택합니다. 차이가 충분히 크더라도 실제 요청 전체의 지연과 자원 사용이 개선되는지 확인한 뒤 적용합니다.`,
    referenceSection(current, profile),
  ];
}

function referenceSection(current: Domain, profile?: PerformanceProfile) {
  const performanceReference = profile
    ? `\n- [${profile.reference[0]}](${profile.reference[1]})`
    : "";
  return `## 공식 문서와 적용 범위\n\n- [${current.reference[0]}](${current.reference[1]})${performanceReference}\n\n문서와 API의 기본값·권장 방식은 version에 따라 달라질 수 있습니다. 글의 수치를 그대로 복사하지 말고 현재 runtime, hardware와 data 분포에서 재검증합니다.`;
}

function gitBisectBody(angle: NoteAngle) {
  const reference = "## 공식 문서\n\n- [Git bisect 공식 문서](https://git-scm.com/docs/git-bisect)";
  const bodies: Record<NoteAngle, string[]> = {
    concept: [
      "## 무엇을 찾는 명령인가\n\n`git bisect`는 정상으로 확인된 커밋과 문제가 재현되는 커밋 사이에서 회귀를 처음 만든 후보를 찾습니다. index나 remote 설정을 탐색하는 기능이 아니라, **good과 bad 사이의 커밋 범위**를 같은 판정 기준으로 반복 검사하는 기능입니다.",
      "## 시작 전에 필요한 두 지점\n\n`good`은 문제가 없다고 확인한 과거 커밋이고 `bad`는 같은 문제가 재현되는 커밋입니다. 두 지점에서 실행 환경과 테스트 방법이 같아야 합니다. 판정 기준이 중간에 바뀌면 이분 탐색 결과를 신뢰할 수 없습니다.",
      "## 기본 흐름\n\n```bash\ngit bisect start\ngit bisect bad HEAD\ngit bisect good v1.4.0\n# Git이 선택한 커밋을 검사한 뒤\ngit bisect good   # 정상일 때\ngit bisect bad    # 문제가 있을 때\ngit bisect reset\n```",
      "## 결과가 의미하는 것\n\nGit은 남은 후보를 줄여 가며 첫 bad 후보를 제시합니다. 이 결과는 테스트가 안정적이고 회귀가 good에서 bad 방향으로 일관되게 존재한다는 가정 위에 있습니다. 간헐적으로 실패하는 테스트나 중간에 사라졌다 다시 생긴 문제라면 한 번의 결과로 원인을 확정하지 않습니다.",
      "## 기억할 점\n\n- 조사 전에 작업 중인 변경을 안전하게 보관합니다.\n- 모든 후보 커밋을 같은 명령과 입력으로 판정합니다.\n- 조사를 마치면 `git bisect reset`으로 원래 위치로 돌아갑니다.",
      reference,
    ],
    diagnosis: [
      "## 엉뚱한 커밋이 나온 것처럼 보이는 이유\n\n가장 흔한 원인은 good·bad 방향을 반대로 지정했거나 판정 테스트가 간헐적으로 실패한 경우입니다. 후보 커밋마다 dependency나 test fixture가 달라 같은 테스트를 실행하지 못한 경우도 결과를 흐립니다.",
      "## 판정 기준부터 다시 확인합니다\n\n기능 회귀라면 같은 입력에서 기대 결과가 맞는지로 판정합니다. 성능 회귀라면 한 번의 실행 시간이 아니라 반복 측정의 흔들림보다 큰 threshold를 먼저 정합니다. 기능 결과와 오류 동작이 다른 구현을 단순히 속도로만 good·bad 처리하지 않습니다.",
      "## 검사할 수 없는 커밋\n\n현재 커밋이 빌드되지 않아 회귀 여부를 판단할 수 없다면 무조건 bad로 표시하지 않습니다. 수동 조사에서는 `git bisect skip`, 자동화 스크립트에서는 종료 코드 `125`를 사용합니다. skip이 연속되면 Git이 첫 bad 커밋을 하나로 좁히지 못할 수 있습니다.",
      "## 기록을 확인하는 방법\n\n```bash\ngit bisect log\n# 잘못 표시했다면 세션을 초기화하거나 기록을 수정해 다시 시작합니다.\ngit bisect reset\n```\n\n`git bisect log`는 현재 bisect 세션에서 어떤 커밋을 good·bad·skip으로 표시했는지 확인하는 명령입니다. 일반적인 이력 조사 명령을 필수 절차처럼 섞지 않습니다.",
      "## 다시 실행할 조건\n\n같은 커밋을 여러 번 검사해 결과가 바뀐다면 먼저 테스트의 비결정성을 해결합니다. good과 bad 양 끝에서도 동일한 명령으로 기대한 결과가 나오는지 확인한 뒤 bisect를 다시 시작합니다.",
      reference,
    ],
    practice: [
      "## 자동화할 테스트의 계약\n\n`git bisect run`에 전달하는 명령은 현재 커밋이 정상이면 `0`, 회귀가 있으면 `1`부터 `127` 사이의 값 중 `125`를 제외한 값을 반환해야 합니다. 현재 커밋을 검사할 수 없을 때만 `125`를 반환합니다.",
      "## 판정 스크립트 예시\n\n스크립트는 저장소 밖에 두면 후보 커밋을 이동할 때 파일이 함께 바뀌는 일을 피할 수 있습니다.\n\n```sh\n#!/bin/sh\nnpm ci || exit 125\nnpm test -- --runInBand\n```\n\n이 예시에서는 설치·빌드 자체가 불가능한 커밋을 skip하고, test 성공은 good, test 실패는 bad로 전달합니다. 프로젝트의 test 명령과 설치 정책에 맞게 바꿔야 합니다.",
      "## 자동 탐색 실행\n\n```bash\ngit bisect start\ngit bisect bad HEAD\ngit bisect good v1.4.0\ngit bisect run ../verify-regression.sh\ngit bisect reset\n```",
      "## 성능 회귀라면\n\n판정 스크립트 안에서 warm-up과 반복 측정을 수행하고, 정상 커밋의 흔들림을 넘는 기준을 사용합니다. 100ms와 101ms처럼 noise 범위의 차이를 곧바로 good·bad로 나누면 잘못된 커밋이 선택될 수 있습니다.",
      "## 자동화에서 피할 것\n\n- 외부 API 상태처럼 커밋과 무관한 값으로 판정하지 않습니다.\n- test 실패와 build 불가를 같은 종료 코드로 처리하지 않습니다.\n- 생성 파일과 dependency cache가 다음 커밋의 판정에 남지 않게 합니다.",
      reference,
    ],
    verification: [
      "## 첫 bad 커밋을 바로 원인으로 확정하지 않습니다\n\n`git bisect`가 제시한 커밋은 판정 테스트를 기준으로 한 첫 bad 후보입니다. 커밋 설명만 읽고 결론 내리지 말고 해당 커밋과 바로 이전 부모에서 같은 테스트를 다시 실행합니다.",
      "## 후보와 부모를 비교합니다\n\n```bash\ngit show --stat <first-bad-commit>\ngit switch --detach <first-bad-commit>^\n../verify-regression.sh\ngit switch --detach <first-bad-commit>\n../verify-regression.sh\n```\n\nmerge commit이라면 부모가 둘 이상일 수 있으므로 어떤 부모 경로와 비교할지 먼저 정합니다.",
      "## 변경 일부를 확인합니다\n\n후보 커밋이 여러 변경을 포함하면 회귀와 관련된 부분을 작은 테스트로 분리합니다. 가능하다면 문제 변경만 되돌렸을 때 실패가 사라지는지 확인해 상관관계와 원인을 구분합니다.",
      "## 세션을 종료합니다\n\n검증 자료를 남긴 뒤 `git bisect reset`으로 조사 전 브랜치와 커밋으로 돌아갑니다. bisect 도중 생성된 파일이나 설치한 dependency가 작업 트리에 남았는지도 확인합니다.",
      "## 완료 기준\n\n- good 부모에서는 테스트가 반복해서 통과합니다.\n- first bad에서는 같은 테스트가 반복해서 실패합니다.\n- 변경을 되돌리거나 수정하면 실패가 사라집니다.\n- 검사할 수 없는 커밋을 skip했다면 결과의 모호성을 기록합니다.",
      reference,
    ],
  };
  return bodies[angle];
}

function sqlSelectStarBody(angle: NoteAngle) {
  const references = "## 공식 문서\n\n- [PostgreSQL: Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)\n- [PostgreSQL: Index-Only Scans and Covering Indexes](https://www.postgresql.org/docs/current/indexes-index-only-scans.html)\n- [PostgreSQL: pg_stat_statements](https://www.postgresql.org/docs/current/pgstatstatements.html)";
  const bodies: Record<NoteAngle, string[]> = {
    concept: [
      "## 먼저 결론부터\n\n`SELECT *`는 항상 느린 문법이 아닙니다. 한 행의 모든 컬럼이 실제로 필요하다면 컬럼 목록을 명시해도 읽어야 할 데이터는 같습니다. 문제는 애플리케이션이 일부 컬럼만 쓰는데도 넓은 row, 큰 text·JSON·bytea 값까지 읽고 변환해 전송할 때 생깁니다.",
      "## 비용이 생기는 위치\n\n불필요한 컬럼은 PostgreSQL executor가 다루는 tuple 폭, TOAST 값 접근 가능성, 출력 형식 변환과 client 전송량을 늘릴 수 있습니다. client에서는 protocol decode, 객체 생성과 보관 비용도 늘어납니다. DB 실행 시간과 애플리케이션 응답 시간을 같은 지표로 부르지 않고 따로 측정해야 합니다.",
      "## Index Only Scan과의 관계\n\n명시한 컬럼이 index에 모두 들어 있으면 index-only scan 후보가 될 수 있습니다. `SELECT *`가 index에 없는 컬럼까지 요구하면 그 조건을 만족하지 못합니다. 다만 index가 모든 컬럼을 담아도 visibility map의 all-visible bit가 설정되지 않은 heap page는 가시성 확인을 위해 heap을 방문하므로, plan 이름만 보고 heap 접근이 0이라고 단정할 수 없습니다.",
      "## 작은 조회에서는 차이가 없을 수도 있습니다\n\n작은 table에서 한 행을 primary key로 찾거나 모든 컬럼을 실제 응답에 사용하는 경우에는 차이가 측정 noise보다 작을 수 있습니다. `SELECT *`를 금지 규칙으로만 다루기보다 필요한 결과 계약과 측정된 비용으로 판단합니다.",
      "## 성능 외의 이유\n\n명시적 컬럼 목록은 schema에 컬럼이 추가됐을 때 응답 shape와 ORM mapping이 뜻밖에 바뀌는 일을 줄입니다. 반대로 탐색용 query나 모든 컬럼을 의도적으로 내보내는 내부 작업이라면 `SELECT *`가 더 읽기 쉬울 수 있습니다.",
      "## 확인할 핵심\n\n같은 filter와 parameter에서 output row 수, 예상 `width`, scan 종류, `Heap Fetches`, shared buffer hit/read, serialization 시간과 실제 client 응답 byte를 비교합니다. 어느 하나만으로 전체 비용을 설명하지 않습니다.",
      references,
    ],
    diagnosis: [
      "## 질문을 정확히 바꿉니다\n\n‘`SELECT *`는 느린가’가 아니라 ‘애플리케이션이 `id`, `email`만 쓰는데 모든 컬럼을 가져올 때 어느 계층의 비용이 얼마나 늘어나는가’를 묻습니다. 두 SQL의 raw result shape는 다르므로 애플리케이션이 실제로 소비하는 필드와 최종 동작을 비교 계약으로 삼습니다.",
      "## DB 안에서 확인할 것\n\n일반 `EXPLAIN`은 예상 plan, estimated rows와 cost를 보여 줍니다. `EXPLAIN (ANALYZE, BUFFERS)`는 query를 실제 실행해 actual rows·time·loops와 buffer 접근을 더합니다. PostgreSQL 17 이상에서 `SERIALIZE`를 함께 사용하면 출력 형식 변환 비용도 측정할 수 있지만 client로 보내는 network 시간까지 측정하지는 않습니다.",
      "## plan이 달라지는지 봅니다\n\n필요한 컬럼 query가 `Index Only Scan`이고 `SELECT *`가 `Index Scan`이나 `Bitmap Heap Scan`이라면 index 밖 컬럼 때문에 heap 접근이 필요해졌을 가능성이 있습니다. `Heap Fetches`와 buffer read를 함께 봅니다. 두 query가 같은 scan을 사용한다면 차이는 주로 row 폭·TOAST 접근·serialization·전송에서 나타날 수 있습니다.",
      "## cache 상태를 분리합니다\n\n첫 실행의 shared read가 많고 다음 실행이 shared hit 위주라면 두 결과를 같은 표본처럼 합치지 않습니다. warm-cache 비교는 충분한 선행 실행 뒤 측정하고, cold-cache 실험은 별도 instance와 통제된 절차에서 수행합니다. 운영 DB의 cache를 지우며 시험하지 않습니다.",
      "## DB와 client 지표를 섞지 않습니다\n\nDB 쪽에는 plan, rows, `width`, buffers, I/O와 serialization을 둡니다. client 쪽에는 end-to-end latency, 응답 byte, decode 시간과 필요한 경우 process memory를 둡니다. lock 대기는 `EXPLAIN`의 buffer 항목이 아니므로 `pg_stat_activity`, `pg_locks` 같은 별도 관측으로 확인합니다.",
      "## 흔한 오진\n\n한 번의 `Execution Time`, plan 이름 하나 또는 application RSS만으로 원인을 확정하지 않습니다. 통계 상태, data 분포, concurrent workload와 parameter selectivity가 plan과 실행 시간을 바꿀 수 있습니다.",
      references,
    ],
    practice: [
      "## 비교할 계약\n\n예제 애플리케이션은 `id`, `email`만 사용한다고 가정합니다. `SELECT *`와 명시적 컬럼 query의 SQL 결과 컬럼 수는 다르지만 최종 애플리케이션 결과가 같다는 조건에서 불필요한 컬럼을 가져오는 비용을 비교합니다.",
      "## 재현 schema와 index\n\n```sql\nCREATE TABLE users (\n  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  email text NOT NULL,\n  display_name text NOT NULL,\n  profile jsonb NOT NULL,\n  created_at timestamptz NOT NULL DEFAULT now()\n);\nCREATE UNIQUE INDEX users_email_cover_idx ON users (email) INCLUDE (id);\n```\n\nrow 수뿐 아니라 email 선택도, profile 크기·분포와 table 통계 상태를 고정합니다. 데이터를 넣은 뒤 `VACUUM (ANALYZE) users`를 수행하되 운영 table에 그대로 적용하지 않습니다.",
      "## 같은 parameter로 실행합니다\n\n```sql\nEXPLAIN (ANALYZE, BUFFERS, SERIALIZE TEXT, FORMAT JSON)\nSELECT id, email FROM users WHERE email = 'user-500000@example.com';\n\nEXPLAIN (ANALYZE, BUFFERS, SERIALIZE TEXT, FORMAT JSON)\nSELECT * FROM users WHERE email = 'user-500000@example.com';\n```\n\n첫 query가 `Index Only Scan` 후보가 되는지와 두 번째 query에서 heap 접근이 생기는지를 봅니다. `SERIALIZE`는 PostgreSQL 17 이상에서 사용합니다. 이전 version은 같은 plan 측정과 별도로 실제 client가 결과를 끝까지 읽는 시간을 잽니다.",
      "## 실행 순서와 반복\n\n두 query를 A-B, B-A 순서로 번갈아 실행해 일시적 background 부하의 방향성을 줄입니다. warm cache 표본과 cold cache 표본을 섞지 않고 각 조건에서 여러 번 반복합니다. 평균만 남기지 말고 원시 표본, median과 p95를 함께 보관합니다.",
      "## 기록할 표\n\n| 계층 | 기록할 값 |\n| --- | --- |\n| plan | scan 종류, estimated/actual rows, `width`, loops |\n| storage | `Heap Fetches`, shared hit/read, temp read/write |\n| DB 출력 | execution time, serialization time |\n| client | end-to-end time, 수신 byte, 실제 사용 컬럼 |",
      "## 결과를 왜곡하지 않기\n\n`EXPLAIN ANALYZE`는 query를 실제 실행하지만 결과를 client로 전송하지 않습니다. 일반적인 compiler microbenchmark의 dead-code elimination 설명을 이 SQL 실험에 가져오지 않습니다. network와 client decode 비용은 실제 driver가 모든 row를 읽는 별도 end-to-end 측정으로 확인합니다.",
      references,
    ],
    verification: [
      "## 먼저 기능 계약을 확인합니다\n\n명시적 컬럼 query로 바꾼 뒤 애플리케이션이 사용하는 값, NULL 처리, field 이름과 권한 필터가 그대로인지 확인합니다. raw SQL의 column 수가 아니라 사용자에게 필요한 최종 결과가 같은지가 기준입니다.",
      "## DB 결과 표를 해석합니다\n\n`Index Only Scan` 전환은 가능한 원인 설명이지 그 자체가 성공 기준은 아닙니다. `Heap Fetches`는 visibility map 상태에 따라 0보다 클 수 있습니다. actual rows, shared hit/read와 serialization을 함께 보고 차이가 반복 표본의 흔들림보다 큰지 확인합니다.",
      "## client 비용을 별도로 확인합니다\n\n`EXPLAIN`의 `SERIALIZE`는 출력 변환을 측정하지만 network 전송과 driver decode는 포함하지 않습니다. 실제 driver에서 end-to-end latency와 수신 byte를 측정해 넓은 row를 줄인 효과가 사용자 요청 전체에도 남는지 확인합니다.",
      "## 차이가 없을 때의 결론\n\n대표 workload에서 차이가 noise 범위이고 모든 컬럼이 실제로 필요하다면 `SELECT *`를 성능 문제라고 결론 내리지 않습니다. 다만 schema 변경에 따른 응답 shape 안정성이 필요한 API라면 성능과 별개로 명시적 컬럼 목록을 선택할 수 있습니다.",
      "## 운영 자료와 대조합니다\n\n`pg_stat_statements`를 사용할 수 있다면 calls, rows, total·mean execution time, shared/temp block과 I/O 통계를 확인합니다. extension의 집계값은 client network 시간을 포함하지 않으며 여러 parameter 실행이 합쳐질 수 있으므로 실험 결과와 같은 의미로 단순 비교하지 않습니다.",
      "## 통과 기준\n\n같은 data 분포·parameter·cache 조건의 반복 실행에서 기능 결과가 유지되고 줄어든 DB 또는 client 비용이 일관되게 관찰될 때 변경을 채택합니다. 어느 계층에서 차이가 났는지 기록하고 고정된 ‘`SELECT *`는 항상 느리다’ 규칙으로 일반화하지 않습니다.",
      references,
    ],
  };
  return bodies[angle];
}

function conceptBody(current: Domain, topic: string) {
  const fact = topicFactFor(current.category, topic);
  return [
    `## 이 글에서 다루는 범위\n\n${current.category}에서 **${withParticle(topic, "을", "를")}** 이해하고 점검할 때 필요한 범위와 확인 기준만 설명합니다. 비슷해 보이는 다른 기능이나 운영 절차를 한 글에 섞지 않습니다.`,
    `## 핵심 사실\n\n${fact}`,
    `## 어디까지 일반화할 수 있을까\n\n위 사실은 ${current.category}의 동작 경계를 설명합니다. 특정 version·설정·입력에서 관찰한 결과를 모든 환경의 고정 규칙이나 속도 순위로 넓히지 않습니다.`,
    `## 먼저 구분할 것\n\n**${topic}**의 기대 동작, 실제 동작과 그 차이가 나타나는 조건을 각각 적습니다. 기능의 의미와 성능·운영 비용은 같은 단어로 묶지 않고 별도 질문으로 확인합니다.`,
    `## 확인할 자료\n\n현재 사용하는 version의 공식 문서, 실제 적용된 설정과 가장 작은 재현 결과를 먼저 봅니다. log·profile·실행 계획 중에서는 **${topic}**의 주장과 직접 연결되는 자료만 선택합니다.`,
    `## 자주 생기는 오해\n\n한 번 성공하거나 실패한 사례, 특정 hardware의 숫자 하나만으로 원인을 확정하지 않습니다. 관련 없는 cache·timeout·추상화를 추가해 증상을 가리는 것도 해결이 아닙니다.`,
    `## 짧은 확인 순서\n\n1. 핵심 사실이 현재 version에도 적용되는지 확인합니다.\n2. **${withParticle(topic, "과", "와")}** 직접 관련된 입력·설정·상태만 고정합니다.\n3. 한 번에 한 조건을 바꿔 예상한 값이 달라지는지 봅니다.\n4. 정상·경계·실패 사례를 같은 기준으로 다시 실행합니다.`,
    referenceSection(current),
  ];
}

function diagnosisBody(current: Domain, topic: string) {
  const fact = topicFactFor(current.category, topic);
  return [
    `## 문제를 한 문장으로 고정합니다\n\n**${topic}** 문제의 기대 결과와 실제 결과를 먼저 적습니다. “가끔 이상하다” 대신 어떤 입력·상태·순서에서 달라지는지 기록해야 같은 조건을 다시 만들 수 있습니다.`,
    `## 이 주제에서 먼저 확인할 사실\n\n${fact}`,
    `## 재현 조건\n\nversion, 입력, 실제 적용 설정과 직전 상태를 고정합니다. 성공 사례 하나와 실패 사례 하나를 준비하고 둘 사이에서 달라지는 조건을 한 번에 하나씩 줄입니다.`,
    `## 첫 번째 증거\n\n오류 문구만 복사하지 않고 **${topic}**의 전후 값과 실제 결과를 남깁니다. 현재 category의 모든 지표를 모으기보다 가설이 맞다면 달라져야 하는 자료부터 확인합니다.`,
    `## 원인 후보를 줄이는 순서\n\n핵심 사실과 모순되는 후보를 먼저 제외합니다. 남은 후보마다 “이 원인이 맞다면 어떤 값이 달라져야 하는가”를 적고 관련 없는 설정은 그대로 둡니다.`,
    `## 수정 범위\n\n증거로 확인된 코드·설정·데이터 경계만 최소한으로 고칩니다. 임시로 제한을 늘리거나 재시작한 결과를 원인 수정으로 기록하지 않습니다.`,
    `## 수정 확인\n\n수정 전 실패 사례가 같은 조건에서 사라지고 기존 정상 사례가 유지되는지 확인합니다. 결과가 흔들리면 수정 범위를 넓히기 전에 재현 조건부터 다시 고정합니다.`,
    `## 재발 방지\n\n가장 작은 실패 입력과 기대 결과를 test나 실행 가능한 점검 절차로 남깁니다. version·설정에 의존한 결론이면 적용 범위와 다시 검토할 조건도 기록합니다.`,
    referenceSection(current),
  ];
}

function practiceBody(current: Domain, topic: string) {
  const fact = topicFactFor(current.category, topic);
  return [
    `## 적용 전에 정할 것\n\n**${withParticle(topic, "을", "를")}** 적용해 얻으려는 결과를 한 문장으로 적습니다. 입력, 실패 시 동작과 기존 사용자가 기대하는 동작을 먼저 고정하면 불필요한 기능까지 함께 바꾸는 일을 줄일 수 있습니다.`,
    `## 적용 판단의 핵심\n\n${fact}`,
    `## 적용 전 준비\n\n현재 version의 공식 문서와 실제 설정을 확인하고 되돌릴 기준을 남깁니다. 예제 입력에는 대표 사례뿐 아니라 **${topic}**에서 값이나 동작이 바뀌는 경계 사례를 포함합니다.`,
    `## 적용 순서\n\n1. 현재 동작을 재현하는 가장 작은 예제를 준비합니다.\n2. 핵심 사실과 직접 연결된 코드나 설정 한 곳만 바꿉니다.\n3. 정상·경계·예상 가능한 실패 사례를 실행합니다.\n4. 예상과 다르면 변경을 더 추가하지 말고 첫 차이를 확인합니다.`,
    `## 구현에서 지킬 경계\n\n기능 결과, 오류 동작과 기존 사용자가 의존하는 계약을 유지합니다. 성능 개선이라면 같은 결과를 만드는 후보만 비교하고, 보안 변경이라면 client 표시가 아니라 server 경계에서 검증합니다.`,
    `## 다른 방법을 선택할 때\n\n현재 동작 유지, 최소 변경과 구조 변경의 비용을 비교합니다. **${topic}**에 필요하지 않은 library·cache·비동기 계층을 추가하면 확인해야 할 실패 지점만 늘어납니다.`,
    `## 완료 조건\n\n의도한 결과가 대표·경계·실패 사례에서 재현되고 되돌리기 절차도 유효해야 합니다. 측정값이나 설정값을 사용했다면 현재 환경에서 얻은 근거와 적용 범위를 함께 남깁니다.`,
    referenceSection(current),
  ];
}

function verificationBody(current: Domain, topic: string, profile?: PerformanceProfile) {
  if (profile) return performanceBody(current, topic, profile);
  const fact = topicFactFor(current.category, topic);
  return [
    `## 검증할 계약\n\n**${topic}**의 정상 결과, 빈 입력, 경계 입력과 실패 결과를 각각 적습니다. 화면이 한 번 정상으로 보였다는 사실만으로 완료하지 않습니다.`,
    `## 검증 전에 확인할 사실\n\n${fact}`,
    `## 최소 테스트 표\n\n| 조건 | 확인할 내용 |\n| --- | --- |\n| 대표 사례 | 가장 자주 쓰는 조건에서 기대 결과가 나오는가 |\n| 주제의 경계 | **${topic}**에서 값이나 동작이 바뀌는 경계가 안전한가 |\n| 예상 가능한 실패 | 실패가 정해진 방식으로 드러나고 중간 상태가 남지 않는가 |\n| 반복 | 같은 작업을 다시 실행해도 결과가 예측 가능한가 |`,
    `## 관측할 값\n\n**${topic}**의 주장과 직접 연결되는 결과를 선택합니다. 기능 값, 실제 적용 설정, 실행 계획, resource 또는 접근성 tree 중 관련 없는 지표를 한 표에 억지로 섞지 않습니다.`,
    `## 통과 기준\n\n수정 전 실패 사례는 사라지고 기존 정상 사례는 유지돼야 합니다. 반복 측정이 필요한 주제는 raw sample과 흔들림을 보관하고 한 번의 가장 좋은 결과로 통과시키지 않습니다.`,
    `## 회귀 테스트로 남길 것\n\n문제를 만들었던 입력과 기대 결과를 가장 작은 자동 테스트로 남깁니다. **${topic}** 수정과 무관한 대규모 통합 테스트 하나에만 의존하지 않습니다.`,
    `## 검증에서 피할 것\n\n주제와 관계없는 production rollout, memory 지표나 benchmark 절차를 형식적으로 붙이지 않습니다. 특정 version·입력에서 얻은 결과를 모든 환경의 고정 규칙으로 일반화하지 않습니다.`,
    referenceSection(current),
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
  const concern = guidanceFor(current.category, topic);
  const performance = performanceFor(current.category, topic);
  const isSelectStar = current.category === "SQL" && topic === "SELECT star 비용";
  const date = formatDateFromStart(dayOffset);
  const body = current.category === "Git" && topic === "bisect 회귀 탐색"
    ? gitBisectBody(angle)
    : isSelectStar
      ? sqlSelectStarBody(angle)
    : angle === "concept"
      ? conceptBody(current, topic)
      : angle === "diagnosis"
        ? diagnosisBody(current, topic)
        : angle === "practice"
          ? practiceBody(current, topic)
          : verificationBody(current, topic, performance);
  const summaries: Record<NoteAngle, string> = {
    concept: `${current.category}의 ${topic}이 해결하는 문제, 필요한 조건과 자주 생기는 오해를 한 주제 안에서 설명합니다.`,
    diagnosis: `${topic} 문제가 나타났을 때 기대 결과를 고정하고 증거를 모아 원인을 좁힌 뒤 수정하는 순서를 설명합니다.`,
    practice: `${topic}을 적용하기 전에 정할 계약, 실제 적용 순서, 피해야 할 변경과 완료 조건을 정리합니다.`,
    verification: performance || isSelectStar
      ? `${topic}의 후보를 같은 결과와 입력 조건으로 측정하고 실행 환경에 맞게 결과를 해석하는 방법을 설명합니다.`
      : `${topic}의 정상·경계·실패·반복 조건을 확인하고 회귀 테스트로 남기는 방법을 설명합니다.`,
  };
  const markdownLength = body.join("\n\n").length;
  return {
    category: current.category,
    title: titleFor(current.category, topic, angle, topicIndex),
    summary: summaries[angle],
    date,
    minutes: Math.max(4, Math.min(10, Math.ceil(markdownLength / 650))),
    code: `notes-${current.slug}-${String(topicIndex + 1).padStart(2, "0")}-${angle}`,
    tags: [current.category, concern.tag, (angle === "verification" && performance) || (angle === "practice" && isSelectStar) ? "Benchmark" : "Engineering Note", angle],
    body,
    focus: topic,
    angle,
  };
}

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
const endTime = utcTime(CONTENT_END_DATE);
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

export const noteArticles = scheduledArticles.reverse();

if (noteArticles.length !== CONTENT_ARTICLE_COUNT || publishOffsets.length !== CONTENT_ARTICLE_COUNT) {
  throw new Error(`3년 개발 노트 데이터는 정확히 ${CONTENT_ARTICLE_COUNT}편이어야 합니다.`);
}

if (noteArticles[0]?.date !== CONTENT_END_DATE || noteArticles.at(-1)?.date !== CONTENT_START_DATE) {
  throw new Error(`개발 노트 날짜 범위는 ${CONTENT_START_DATE}부터 ${CONTENT_END_DATE}까지여야 합니다.`);
}
