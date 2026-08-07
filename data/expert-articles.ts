import type { Article } from "./articles";

export const additionalTroubleshootingArticles: Article[] = [
  {
    category: "Java", title: "Java deadlock과 thread starvation을 구분하는 법", summary: "응답 정지 상황에서 thread dump를 여러 번 비교해 교착, lock 경합, 풀 고갈과 외부 대기를 구분합니다.", date: "2026.07.12", minutes: 15, code: "java-deadlock-thread-starvation", tags: ["Java", "Thread Dump", "Deadlock", "Concurrency"],
    body: [
      "## 현상\n\n프로세스와 health endpoint는 살아 있지만 업무 API가 끝나지 않았다. CPU가 낮다는 이유로 네트워크 장애를 의심했지만, 낮은 CPU는 스레드가 lock이나 I/O를 기다리는 상황과도 일치한다. 재시작 전에 같은 간격으로 thread dump를 세 번 수집해 순간 상태와 지속 상태를 구분했다.",
      "## 자료 수집\n\n`jcmd <pid> Thread.print -l`로 monitor와 ownable synchronizer 정보를 포함한 dump를 남기고, 요청 수·DB pool·HTTP client pool 지표를 같은 시각에 보존했다. 한 번의 dump에서 `BLOCKED`가 많다는 사실만으로 deadlock이라 부르지 않았다. 정상적인 짧은 임계 구역도 수집 순간에는 BLOCKED로 보일 수 있다.",
      "## deadlock 판정\n\n두 스레드가 서로 상대가 보유한 lock을 기다리는 cycle과 JVM의 deadlock 탐지 결과를 확인했다. 각 dump에서 같은 thread와 lock ID가 유지됐고 진행이 없었다. 반면 starvation은 cycle 없이 제한된 executor worker가 느린 작업에 모두 점유되고 새 작업이 queue에서 기다리는 형태였다. DB connection pool 고갈도 thread dump만 보면 대량 WAITING으로 보여 pool 지표 확인이 필요하다.",
      "## 원인\n\n계좌 A와 B를 갱신하는 두 경로가 lock을 반대 순서로 획득했다. 다른 경로에서는 공용 executor의 모든 worker가 timeout 없는 외부 호출을 기다려 독립 작업까지 막혔다. 두 문제를 하나의 스레드 수 부족으로 취급했다면 deadlock은 그대로이고 외부 시스템 부하는 더 커졌을 것이다.",
      "## 수정\n\n여러 자원의 lock 순서를 안정된 ID 기준으로 통일하고 임계 구역에서 외부 호출을 제거했다. 공유 executor를 의존성별 bounded pool로 분리하고 connect/read timeout, queue 상한과 rejection 지표를 추가했다. `tryLock`은 회피 수단일 뿐 실패 시 상태와 재시도 정책이 없으면 데이터 처리를 불확실하게 만들 수 있어 제한적으로 사용했다.",
      "## 검증과 예방\n\n동시에 반대 방향 이체를 반복하는 테스트와 외부 API 지연 주입을 수행했다. thread dump에서 cycle이 사라졌는지뿐 아니라 queue wait, lock wait, 처리량과 거부율을 확인했다. 장애 runbook에는 재시작 전에 dump·pool 지표·프로파일을 보존하는 순서를 넣었다.",
    ],
  },
  {
    category: "Java", title: "Java GC pause가 길어졌을 때 확인할 것", summary: "힙 사용률만 보지 않고 allocation rate, live-set, collector phase와 safepoint를 연결해 지연 원인을 찾습니다.", date: "2026.07.11", minutes: 16, code: "java-long-gc-pause-analysis", tags: ["Java", "GC", "Latency", "JVM"],
    body: [
      "## 문제 정의\n\n평균 응답은 정상이지만 수 분마다 모든 요청의 p99가 동시에 튀었다. GC pause와 시각이 겹쳤지만 상관관계만으로 원인을 확정하지 않았다. 애플리케이션 pause, OS scheduling, swap, safepoint 진입 지연도 비슷한 형태를 만들 수 있다.",
      "## 필요한 관측\n\n통합 GC 로그에서 pause 원인과 각 phase 시간, heap before/after, promotion과 concurrent cycle을 확인했다. JFR의 allocation sample, object count, safepoint와 thread 상태를 함께 봤다. 컨테이너 memory limit, RSS, page fault와 CPU throttling도 같은 dashboard에 맞췄다.",
      "## 해석\n\nYoung GC가 잦지만 짧다면 높은 allocation rate 문제이고, Full GC 후 live-set이 높다면 장수 객체 또는 캐시 정책을 본다. pause 대부분이 reference processing이나 class unloading에 쓰이는지, humongous allocation이 region을 압박하는지도 collector별로 확인한다. `System.gc()` 호출과 진단 도구의 영향도 배제한다.",
      "## 실제 원인\n\n대량 조회 API가 전체 결과를 List와 JSON 문자열로 동시에 보유해 짧은 시간에 큰 객체를 만들었다. 응답 완료 후 회수되므로 전형적 누수는 아니었지만 allocation burst와 promotion이 긴 pause를 만들었다. 힙 증설은 객체 생존 시간을 늘리고 장애 주기를 바꿀 뿐 payload 구조를 해결하지 못했다.",
      "## 개선\n\n조회에 최대 페이지 크기를 적용하고 DB부터 결과를 제한했다. 직렬화 과정의 중간 복사를 줄이고 큰 export는 HTTP 요청과 분리한 비동기 파일 생성으로 전환했다. JVM 옵션은 부하 테스트와 pause 목표를 기준으로 한 번에 한 변수씩 변경했다. collector 이름만 바꾸고 비교 자료 없이 배포하지 않았다.",
      "## 완료 조건\n\n동일 데이터와 burst에서 allocation rate, GC frequency, pause p99, live-set과 API p99를 전후 비교했다. 평균 pause만 낮추고 처리량이나 CPU가 악화되지 않았는지 확인했다. 용량 계획에는 정상 live-set, 순간 allocation과 native memory 여유를 모두 포함했다.",
    ],
  },
  {
    category: "Spring Boot", title: "@Transactional이 적용되지 않는 진짜 이유", summary: "self-invocation, proxy 경계, 예외 처리와 propagation을 실행 로그와 테스트로 검증합니다.", date: "2026.07.10", minutes: 15, code: "spring-transactional-not-applied", tags: ["Spring Boot", "Transaction", "AOP", "Database"],
    body: [
      "## 증상\n\n예외가 발생했는데 일부 데이터가 commit되거나, 메서드에 `@Transactional`이 있는데도 transaction synchronization이 활성화되지 않았다. annotation 존재만 확인하지 않고 어떤 객체를 통해 메서드가 호출됐는지와 실제 transaction 시작 로그를 확인했다.",
      "## proxy 경계\n\n기본 proxy 방식에서는 외부 호출이 proxy를 지나야 advice가 적용된다. 같은 객체의 메서드가 `this.save()`처럼 다른 transactional 메서드를 호출하면 proxy를 우회할 수 있다. private 메서드에 annotation을 붙이거나 컨테이너가 관리하지 않는 객체를 직접 생성한 경우도 동일하게 기대가 깨진다.",
      "## rollback 규칙\n\n기본 rollback 규칙과 애플리케이션 예외 체계를 비교했다. 내부에서 예외를 catch하고 정상 반환하면 transaction interceptor는 실패를 알지 못한다. 반대로 rollback-only로 표시된 transaction에서 예외를 삼키면 마지막 commit 시점에 예상하지 못한 rollback 예외가 발생할 수 있다.",
      "## 원인 확정\n\ntransaction debug 로그와 datasource-proxy 계측으로 BEGIN/COMMIT 경계를 확인했다. 테스트에서는 `TransactionSynchronizationManager.isActualTransactionActive()`와 실제 DB 결과를 함께 검증했다. 단위 테스트에서 mock repository만 사용하면 transaction 동작을 증명할 수 없어 실제 DB 통합 테스트를 추가했다.",
      "## 수정\n\ntransactional use case를 별도 Spring bean의 public 메서드로 옮겨 호출 경계를 명확히 했다. 예외를 도메인 결과로 변환해야 할 때는 rollback 여부를 먼저 결정하고 경계 밖에서 변환했다. propagation을 습관적으로 `REQUIRES_NEW`로 바꾸지 않았다. 새 연결과 독립 commit이 불변식에 미치는 영향을 설명할 수 있을 때만 사용했다.",
      "## 예방\n\n서비스 메서드마다 annotation을 뿌리는 대신 use case별 transaction 범위를 문서화했다. 외부 API 호출은 긴 transaction 밖으로 이동하고, transaction 통합 테스트에 성공·runtime 예외·checked 예외·중첩 호출을 포함했다.",
    ],
  },
  {
    category: "Spring Boot", title: "Spring Boot 운영 설정이 예상과 다를 때", summary: "profile, 환경 변수, 외부 파일과 명령행 우선순위를 추적해 잘못 덮어쓴 설정을 찾습니다.", date: "2026.07.09", minutes: 14, code: "spring-boot-config-precedence-debugging", tags: ["Spring Boot", "Configuration", "Profiles", "Actuator"],
    body: [
      "## 현상\n\n운영 배포에서 datasource URL과 timeout이 파일에 적힌 값과 다르게 적용됐다. 설정 파일을 다시 복사하기 전에 Spring Environment가 최종적으로 어떤 source에서 값을 선택했는지 확인했다. 같은 키는 환경 변수, system property, command-line과 외부 config에 의해 덮일 수 있다.",
      "## 조사 순서\n\n실행 command와 container environment, 활성 profile, mount된 파일과 working directory를 보존했다. Actuator `env`와 `configprops`는 민감값 노출을 통제한 내부 환경에서 origin 확인에 사용했다. `SPRING_CONFIG_LOCATION`은 기본 검색 위치를 대체할 수 있고 `additional-location`은 추가한다는 차이를 점검했다.",
      "## 흔한 함정\n\n환경 변수 이름 변환, 빈 값, YAML 들여쓰기, properties와 YAML 동시 존재, 잘못된 profile document와 command-line override를 확인했다. 이미지 안 파일을 고쳤지만 실제 container에는 volume이 덮고 있거나, Compose의 오래된 env가 남아 있는 경우도 있었다.",
      "## 원인\n\n배포 스크립트가 이전 장애 대응 때 추가한 `--spring.datasource.hikari.maximum-pool-size` 옵션을 계속 전달했다. command-line property가 파일보다 높은 우선순위를 가져 변경된 YAML이 적용되지 않았다. 로그에는 비밀값을 제외한 활성 profile과 핵심 설정 source를 시작 시 한 번 남겼다.",
      "## 개선\n\n타입이 있는 `@ConfigurationProperties`와 startup validation으로 필수값·범위·단위를 검증했다. 운영 배포 명세에서 허용하는 override source를 줄이고, 환경별 차이는 버전 관리되는 template과 secret manager로 분리했다. 기본값으로 조용히 기동하면 위험한 값은 validation 실패로 시작을 막았다.",
      "## 검증\n\n배포 artifact와 동일한 이미지에 production environment를 주입해 context smoke test를 실행했다. 설정 변경 PR에는 최종값의 source, 재시작 필요 여부, rollback 값을 기록했다. 비밀값은 테스트 출력과 Actuator 응답에서 마스킹되는지 확인했다.",
    ],
  },
  {
    category: "Nginx", title: "Nginx HTTPS redirect loop 분석", summary: "TLS 종료 위치와 X-Forwarded-Proto 신뢰 경계를 확인해 무한 301/308을 해결합니다.", date: "2026.07.08", minutes: 13, code: "nginx-https-redirect-loop", tags: ["Nginx", "HTTPS", "Redirect", "Proxy"],
    body: [
      "## 증상\n\n브라우저는 redirect 횟수 초과를 표시하고 curl에는 같은 URL의 301 또는 308이 반복됐다. 캐시를 지우기 전에 `curl -IL`로 Location chain을 보존하고 각 hop이 CDN, load balancer, Nginx, 애플리케이션 중 어디에서 생성됐는지 응답 헤더와 로그로 구분했다.",
      "## 핵심 모델\n\nTLS가 앞단 load balancer에서 종료되면 Nginx가 받는 연결은 HTTP일 수 있다. Nginx나 애플리케이션이 현재 socket scheme만 보고 HTTPS redirect를 만들면, 앞단은 다시 HTTP로 전달하고 같은 판단이 반복된다. 반대로 외부 클라이언트가 보낸 `X-Forwarded-Proto`를 무조건 신뢰하면 보안 판단을 위조할 수 있다.",
      "## 확인\n\nNginx access log에 `$scheme`, `$http_x_forwarded_proto`, `$host`, upstream status와 Location을 기록했다. load balancer가 protocol header를 정확히 설정하는지, Nginx가 기존 값을 덧붙이는지 덮는지, 애플리케이션의 trusted proxy 설정을 확인했다. 여러 proxy가 있을 때 hop 목록과 신뢰 범위를 문서화했다.",
      "## 수정\n\n외부 HTTPS 강제는 가능한 한 가장 바깥 경계 한 곳에서 수행했다. 신뢰한 load balancer 주소에서 온 요청만 원래 protocol header를 인정하고 애플리케이션에는 정규화된 값을 전달했다. canonical host redirect와 scheme redirect를 분리해 `www`와 apex가 서로 되돌리지 않게 했다.",
      "## 캐시 주의\n\n301과 HSTS는 브라우저에 오래 남아 수정 후에도 현상이 지속될 수 있다. 검증 단계에서는 임시 redirect를 사용하고 curl과 새 profile로 확인했다. HSTS의 includeSubDomains와 preload는 모든 하위 도메인의 HTTPS 준비가 끝난 뒤 적용했다.",
      "## 테스트\n\nHTTP apex, HTTP www, HTTPS apex, HTTPS www 네 조합이 한 번 이하의 의도한 redirect로 canonical HTTPS에 도착하는지 자동 테스트했다. Host가 없거나 허용되지 않은 요청은 default server에서 거부해 다른 virtual host로 흘러가지 않게 했다.",
    ],
  },
  {
    category: "Nginx", title: "413 Request Entity Too Large와 업로드 중단 해결", summary: "Nginx 제한만 늘리지 않고 전체 업로드 경로의 크기·시간·버퍼·저장 공간을 일치시킵니다.", date: "2026.07.07", minutes: 14, code: "nginx-413-upload-failure", tags: ["Nginx", "Upload", "413", "Security"],
    body: [
      "## 증상 분리\n\n작은 파일은 성공하고 큰 파일은 413 또는 중간 연결 종료가 발생했다. 상태 코드가 Nginx에서 생성됐는지 애플리케이션에서 생성됐는지 error/access log와 upstream status로 구분했다. 브라우저의 generic network error만으로 판단하지 않고 동일 파일을 curl로 전송했다.",
      "## 전체 제한 목록\n\nCDN/LB, Nginx `client_max_body_size`, request buffering 임시 파일, 애플리케이션 multipart limit, framework body parser, 저장소와 DB column 제한을 나열했다. 가장 작은 한도가 실제 한도가 된다. timeout과 디스크 공간도 크기 제한과 별개로 실패를 만든다.",
      "## 보안 판단\n\n전역으로 수 GB를 허용하지 않았다. 업로드가 필요한 location만 업무 최대 크기를 설정하고 인증을 먼저 거치게 했다. Content-Length 부재, chunked body, 압축 해제 후 크기, 파일 개수와 MIME spoofing을 고려했다. 사용자 파일은 실행 경로 밖에 저장하고 이름을 서버에서 생성했다.",
      "## buffering 선택\n\nrequest buffering을 끄면 Nginx가 body를 받는 동안 upstream connection을 점유할 수 있다. 켜면 Nginx 임시 디스크와 권한·용량이 필요하다. 업로드 크기와 upstream streaming 지원을 기준으로 선택하고 느린 클라이언트가 자원을 장기간 점유하지 않게 header/body timeout을 설정했다.",
      "## 개선 구조\n\n대용량 객체는 애플리케이션을 통과시키는 대신 짧은 수명의 서명 URL로 object storage에 직접 업로드하고 완료 callback에서 소유권과 checksum을 검증했다. multipart upload에는 최대 part 수와 만료 cleanup을 뒀다.",
      "## 검증\n\n한도 바로 아래·동일·초과 크기, 느린 업로드, 연결 중단, 잘못된 MIME과 동시 업로드를 테스트했다. 실패 시 임시 파일과 multipart 조각이 정리되는지, 사용자에게 허용 크기와 재시도 가능 여부가 명확히 전달되는지 확인했다.",
    ],
  },
  {
    category: "React", title: "Maximum update depth exceeded 원인 찾기", summary: "렌더·Effect·상태 갱신의 순환 관계를 끊어 React 무한 렌더를 해결합니다.", date: "2026.07.06", minutes: 14, code: "react-maximum-update-depth", tags: ["React", "Infinite Render", "useEffect", "State"],
    body: [
      "## 증상\n\n화면이 멈추고 `Maximum update depth exceeded`가 발생하거나 네트워크 요청이 반복됐다. 오류 라인에 있는 setter만 제거하지 않고 어떤 render가 Effect를 실행하고 Effect가 어떤 state를 바꿔 다시 render를 만드는지 순환 그래프를 그렸다.",
      "## 대표 원인\n\n의존성 없는 Effect에서 매번 setState, 의존성에 매 렌더 새 객체·함수 포함, render 중 handler 호출, 파생값을 Effect로 복제, context provider value의 불필요한 재생성이 흔했다. 의존성 배열을 빈 배열로 바꾸면 stale value와 동기화 오류를 만들 수 있어 원인별로 수정했다.",
      "## 진단\n\nReact Profiler와 제한된 render counter로 반복되는 컴포넌트를 찾고 Effect setup/cleanup, dependency identity를 기록했다. 객체의 내용이 같아 보여도 identity가 매번 달라질 수 있다. Strict Mode의 개발 전용 추가 실행과 실제 무한 cycle을 구분했다.",
      "## 수정\n\n현재 props/state에서 계산 가능한 값은 render 중 계산해 별도 state와 Effect를 제거했다. 사용자 동작은 event handler로 옮겼다. 외부 시스템 동기화 Effect에서는 필요한 primitive dependency만 사용하고 setup과 cleanup을 대칭으로 만들었다. 함수 자체가 반응형일 필요가 없으면 컴포넌트 밖이나 Effect 안으로 이동했다.",
      "## memo의 한계\n\n`useCallback`과 `useMemo`로 cycle을 잠시 막을 수 있지만 정확한 책임 분리가 우선이다. memo cache가 없으면 코드가 틀리는 구조는 잘못됐다. memo는 실제 성능 또는 안정된 identity가 필요한 API 계약에만 사용했다.",
      "## 테스트\n\nStrict Mode에서 mount·prop 변경·unmount를 반복하고 요청·구독·timer 수가 안정적인지 확인했다. 렌더 횟수 자체를 절대값으로 고정하지 않고 사용자가 한 동작이 중복 side effect를 만들지 않는지를 검증했다.",
    ],
  },
  {
    category: "React", title: "React 목록에서 입력값이 다른 행으로 이동할 때", summary: "불안정한 key가 컴포넌트 identity와 로컬 상태를 재사용하는 원리를 이해하고 수정합니다.", date: "2026.07.05", minutes: 12, code: "react-list-key-state-bug", tags: ["React", "Key", "State", "Rendering"],
    body: [
      "## 현상\n\n목록을 정렬하거나 한 행을 삭제하면 입력 중이던 값과 checkbox가 다른 항목으로 이동했다. 데이터는 정상이었고 DOM 위치만 바뀌었다. React DevTools에서 컴포넌트가 새 데이터로 remount됐는지 기존 instance가 재사용됐는지 확인했다.",
      "## key의 의미\n\nkey는 화면에 표시할 순번이 아니라 형제 사이에서 컴포넌트 identity를 식별한다. 배열 index를 key로 쓰면 앞 항목 삭제 후 뒤 항목들이 이전 위치의 로컬 state를 이어받을 수 있다. 매 렌더 `Math.random()`을 쓰면 반대로 모든 항목이 remount되어 focus와 state를 잃는다.",
      "## 수정\n\nDB ID처럼 데이터 수명 동안 안정되고 형제 사이에서 유일한 값을 key로 사용했다. 임시 생성 항목은 생성 시 UUID를 한 번 부여했다. ID가 없는 외부 데이터는 여러 필드 문자열을 즉석 조합하기 전에 실제 uniqueness와 변경 가능성을 확인했다.",
      "## 상태 위치\n\n편집 draft가 항목 자체의 수명보다 오래 보존되어야 하면 row local state가 아니라 ID keyed parent state로 올렸다. 서버 데이터가 갱신돼도 사용자 입력을 덮지 않도록 pristine/dirty 상태와 merge 규칙을 정의했다.",
      "## 의도적 초기화\n\nkey 변경은 컴포넌트를 의도적으로 초기화하는 도구가 될 수 있지만 전체 form을 무조건 remount하는 shortcut으로 남용하지 않았다. 어떤 state가 초기화되는지 명시하고 focus·animation·network effect의 부작용을 테스트했다.",
      "## 회귀 테스트\n\n중간 행 입력 후 앞 행 삭제, 정렬, 필터, pagination 복귀를 수행해 값과 focus가 같은 entity를 따라가는지 확인했다. key 중복 경고를 CI의 console error 검사에 포함했다.",
    ],
  },
  {
    category: "Node.js", title: "Node.js 메모리가 계속 증가할 때", summary: "heap과 RSS를 구분하고 timer, listener, closure, cache와 Buffer 보유 경로를 추적합니다.", date: "2026.07.04", minutes: 16, code: "nodejs-memory-growth-analysis", tags: ["Node.js", "Memory Leak", "Heap Snapshot", "Buffer"],
    body: [
      "## 현상 해석\n\n컨테이너 RSS가 증가한다고 곧바로 JavaScript heap leak로 결론 내리지 않았다. `process.memoryUsage()`의 heapUsed, external, arrayBuffers와 RSS를 시간에 따라 비교했다. heap이 안정적이고 RSS만 높다면 Buffer/native allocation, allocator fragmentation과 OS page 회수 정책도 후보가 된다.",
      "## 재현과 자료\n\n동일 트래픽을 장시간 주고 강제 GC를 운영 해결책으로 사용하지 않은 채 heap snapshot 두 개와 allocation profile을 비교했다. snapshot은 민감 데이터를 포함하고 프로세스 정지를 유발할 수 있어 복제 환경을 우선 사용했다. 운영 수집은 용량과 접근 통제를 준비한 뒤 제한적으로 수행했다.",
      "## 흔한 보유자\n\n상한 없는 Map cache, 해제되지 않은 interval, EventEmitter listener, 종료되지 않은 stream, 요청 객체를 캡처한 closure, 해결되지 않는 Promise를 확인했다. listener count 경고를 단순히 `setMaxListeners`로 숨기지 않고 등록과 해제의 수명주기를 추적했다.",
      "## 실제 원인\n\nWebSocket reconnect마다 event listener를 새로 등록했지만 이전 socket 종료 시 제거하지 않았다. listener closure가 세션과 큰 Buffer를 참조해 heap과 external memory가 함께 증가했다. 연결 수가 줄어도 객체가 GC Root에서 도달 가능했다.",
      "## 수정\n\n연결 객체가 listener와 timer를 소유하고 close가 멱등적으로 모두 정리하도록 했다. cache에는 max size, TTL과 eviction metric을 추가했다. stream은 pipeline을 사용해 오류와 close가 전파되게 했고 요청 body와 Buffer 크기에 상한을 뒀다.",
      "## 검증\n\n연결·해제를 수만 번 반복한 뒤 heap snapshot dominator와 listener 수, active handles, external memory가 기준선으로 돌아오는지 확인했다. 메모리 상한 경보는 heapUsed뿐 아니라 RSS, external과 restart 횟수를 함께 사용했다.",
    ],
  },
  {
    category: "Node.js", title: "ECONNRESET과 socket hang up 분석", summary: "DNS, TCP, TLS, proxy, client pool과 서버 timeout을 구간별로 나눠 간헐적 연결 종료를 찾습니다.", date: "2026.07.03", minutes: 15, code: "nodejs-econnreset-socket-hangup", tags: ["Node.js", "ECONNRESET", "HTTP", "Networking"],
    body: [
      "## 오류의 의미\n\n`ECONNRESET`은 상대 또는 중간 장비가 연결을 reset했다는 결과이지 원인 이름이 아니다. client가 reset을 받았는지 server가 request body 수신 중 받았는지 stack과 단계가 중요하다. 모든 reset을 즉시 재시도하면 중복 쓰기를 만들 수 있다.",
      "## 구간 분리\n\nrequest ID와 target IP, DNS lookup, TCP connect, TLS handshake, first byte와 total duration을 기록했다. Nginx/LB access log와 upstream application log를 같은 ID로 연결했다. packet capture는 재현 가능한 제한 환경에서 사용하고 암호화 payload보다 connection lifecycle과 RST 방향을 확인했다.",
      "## timeout 정합성\n\nclient keep-alive socket 수명과 server/LB idle timeout이 어긋나면 pool이 이미 닫힌 socket을 재사용하는 경계에서 간헐 오류가 날 수 있다. connect, headers, body, total timeout을 구분하고 abort signal을 하위 요청에 전파했다. timeout 후 socket과 stream cleanup을 확인했다.",
      "## 원인\n\n앞단 LB idle timeout이 Node HTTP agent의 유휴 socket 보존보다 짧았다. 경계 시점에 stale socket 재사용이 발생했다. agent 설정을 인프라 timeout보다 보수적으로 맞추고 현재 Node 버전과 사용하는 HTTP client의 기본값을 명시했다.",
      "## 재시도\n\nGET처럼 멱등 요청도 무제한 재시도하지 않고 전체 deadline 안에서 횟수와 backoff를 제한했다. POST는 멱등 키와 서버 측 결과 조회가 있을 때만 자동 재시도했다. circuit breaker는 dependency 실패 시 부하를 줄이는 용도이며 네트워크 원인을 해결하는 도구로 오해하지 않았다.",
      "## 검증\n\nidle timeout 경계 전후와 연결 재사용, DNS 변경, upstream restart를 반복했다. reset 비율뿐 아니라 새 연결 비율, handshake 시간, agent active/free socket과 재시도 성공률을 확인했다.",
    ],
  },
  {
    category: "Next.js", title: "Next.js 관리자 저장 후 공개 글이 갱신되지 않을 때", summary: "DB, 서버 데이터 캐시, route 캐시와 브라우저 router를 구분해 stale data 원인을 찾습니다.", date: "2026.07.02", minutes: 16, code: "nextjs-stale-data-after-mutation", tags: ["Next.js", "Cache", "Revalidation", "App Router"],
    body: [
      "## 증상\n\n관리자 API는 성공하고 DB 값도 바뀌었지만 공개 목록에는 이전 내용이 보였다. `router.refresh()`를 여러 번 호출하기 전에 어느 계층이 이전 값을 보유하는지 분리했다. 브라우저 router cache, Next 서버의 데이터/렌더 캐시, reverse proxy/CDN과 DB replica lag는 서로 다른 무효화 수단이 필요하다.",
      "## 확인 순서\n\n직접 DB 조회, cache-busting 없는 origin 요청, Nginx를 거친 요청과 브라우저 navigation을 비교했다. 응답 Cache-Control, route의 정적/동적 빌드 결과, 데이터 함수의 cache key/tag와 mutation 직후 revalidation 로그를 확인했다.",
      "## 원인\n\n저장 API는 DB update만 수행했고 공개 query는 `unstable_cache`로 5분 캐시됐다. 클라이언트의 `router.refresh()`는 새 Server Component 요청을 만들었지만 서버 cache entry를 무효화하지 않아 같은 값을 돌려줬다.",
      "## 수정\n\nmutation 성공과 같은 서버 경계에서 글 종류별 tag를 재검증했다. read-your-own-writes가 필요한 관리자 흐름과 일반 방문자에게 stale-while-revalidate가 허용되는 흐름을 구분했다. path 전체를 무효화하기보다 데이터 도메인 tag를 사용해 관련 목록과 상세를 함께 갱신했다.",
      "## 다중 인스턴스\n\n인스턴스별 로컬 캐시에서는 한 서버의 tag invalidation이 다른 서버에 전달되지 않을 수 있다. 여러 container로 확장할 때 shared cache와 tag coordination을 설계하고, sticky session으로 불일치를 숨기지 않았다.",
      "## 테스트\n\n저장 직후 origin과 각 인스턴스에 번갈아 요청해 새 version이 보이는지 확인했다. 수정·삭제·대표 글 변경과 rollback 후 cache 동작을 통합 테스트에 넣고 cache hit/miss와 revalidation 실패를 관측했다.",
    ],
  },
  {
    category: "Next.js", title: "Failed to find Server Action 배포 오류 분석", summary: "rolling deployment에서 build 간 암호화 키와 asset/version skew를 맞춰 Server Action 실패를 해결합니다.", date: "2026.07.01", minutes: 15, code: "nextjs-server-action-version-skew", tags: ["Next.js", "Server Actions", "Deployment", "Self Hosting"],
    body: [
      "## 증상\n\n배포 중 일부 사용자만 Server Action을 찾을 수 없다는 오류를 받았고 새로고침하면 사라졌다. 요청이 어느 build ID의 HTML/JS에서 시작해 어느 server instance에 도착했는지 기록했다. 단일 인스턴스 로컬 개발에서는 재현되지 않았다.",
      "## 원리\n\nrolling deployment에서는 이전 페이지를 연 브라우저가 새 instance로 action 요청을 보낼 수 있다. 각 build가 서로 다른 action ID 또는 암호화 키를 사용하면 새 서버가 요청을 해석하지 못한다. 정적 asset과 server code가 다른 release를 가리키는 version skew도 함께 발생할 수 있다.",
      "## 원인 확정\n\n응답에 deployment ID를 넣고 LB 로그와 비교해 old client → new server 조합에서만 실패함을 확인했다. container마다 build 시 생성된 Server Action encryption key가 달랐고 캐시된 HTML이 이전 asset을 참조했다.",
      "## 수정\n\n동일 release의 모든 instance가 같은 build artifact와 유효한 `NEXT_SERVER_ACTIONS_ENCRYPTION_KEY`를 사용하게 했다. deployment ID로 version skew protection을 설정하고 asset은 content hash 기반 immutable cache를 유지했다. 키는 충분한 길이의 비밀값으로 secret manager에서 build 단계에 안전하게 제공했다.",
      "## 배포 전략\n\nreadiness 성공 후 새 instance를 편입하고 old instance를 즉시 제거하지 않아 진행 중 세션에 유예를 줬다. action이 장기 호환되어야 하는 업무는 명시적 versioned HTTP API와 멱등 계약이 더 적합한지 검토했다.",
      "## 검증\n\n배포 전 페이지를 연 상태에서 rolling update를 수행하고 새/구 instance로 action 요청을 교차 전송했다. CDN purge 없이 immutable asset이 올바르게 유지되는지, HTML cache 수명이 배포 전략과 맞는지 확인했다.",
    ],
  },
];

export const additionalNoteArticles: Article[] = [
  {
    category: "Java", title: "Java 예외를 계층보다 복구 가능성으로 설계하기", summary: "checked와 unchecked 논쟁을 넘어 호출자가 취할 행동, 경계 변환과 관측성을 기준으로 오류 모델을 만든 기록입니다.", date: "2026.06.30", minutes: 15, code: "java-exception-recovery-model", tags: ["Java", "Exception", "API Design", "Reliability"],
    body: [
      "## 시작한 질문\n\n예외 클래스를 기술 계층별로 많이 만드는 것이 좋은 설계인지부터 다시 봤다. 호출자가 retry, 사용자 수정, 충돌 해결, 운영 개입 중 어떤 행동을 할 수 있는지가 더 중요했다. 복구 행동이 같다면 내부 원인이 달라도 같은 상위 오류 계약으로 표현할 수 있다.",
      "## 경계별 책임\n\nrepository는 driver 예외를 그대로 web 계층까지 노출하지 않고 데이터 접근 의미를 보존한 cause와 함께 변환했다. application service는 도메인 규칙 위반과 dependency 실패를 구분했다. HTTP 경계는 내부 stack을 숨기고 안정된 error code, 안전한 메시지와 request ID를 반환했다.",
      "## cause를 잃지 않았다\n\n새 예외로 바꿀 때 원래 exception을 cause로 보존하고 동일 오류를 여러 계층에서 반복 logging하지 않았다. 처리 책임이 있는 최종 경계에서 context와 함께 한 번 기록했다. secret, SQL parameter와 개인정보가 exception message에 섞일 가능성을 검토했다.",
      "## retry 가능성\n\ntimeout이라는 이름만으로 retryable이라 정하지 않았다. 요청이 서버에 도착해 commit됐을 수 있는지, operation이 멱등한지, 전체 deadline과 dependency capacity가 있는지를 확인했다. validation과 권한 오류는 재시도하지 않고, 일시 dependency 오류도 횟수·backoff·jitter를 제한했다.",
      "## 결과 타입과 예외\n\n예상 가능한 분기마다 예외를 쓰면 정상 흐름이 stack unwinding과 결합된다. 사용자 입력 검증과 조회 결과 없음처럼 호출자가 항상 처리해야 하는 경우는 명시적 result 또는 domain outcome을 고려했다. invariant 위반과 인프라 실패처럼 정상 반환이 불가능한 경우는 예외가 적합했다.",
      "## 테스트와 운영\n\n오류 코드가 구현 exception 이름에 종속되지 않는지 contract test를 만들었다. cause chain, HTTP status, retry header와 metric 분류를 검증하고, unknown exception은 fail-safe 500으로 처리하되 반드시 경보되게 했다.",
    ],
  },
  {
    category: "Java", title: "운영 Java 버전을 올릴 때 성능보다 먼저 확인한 것", summary: "JDK 업그레이드를 컴파일 성공으로 끝내지 않고 호환성, GC, 컨테이너 인식과 rollback까지 검증합니다.", date: "2026.06.29", minutes: 16, code: "java-runtime-upgrade-production-checklist", tags: ["Java", "JDK", "Migration", "Production"],
    body: [
      "## 업그레이드 목표\n\n보안 지원과 runtime 개선을 얻기 위해 JDK를 올렸지만 최신이라는 이유만으로 즉시 production 전체에 적용하지 않았다. source compatibility, bytecode, library와 agent compatibility, JVM option 변화와 운영 이미지 지원 기간을 별도 항목으로 관리했다.",
      "## artifact와 runtime 분리\n\n빌드 JDK, target release와 실행 JDK를 명시했다. multi-release JAR, annotation processor, reflection, internal API와 native library를 점검했다. 사용하지 않는 것처럼 보이는 monitoring/profiling agent가 startup과 class transformation에서 실패할 수 있어 실제 운영 agent를 포함해 테스트했다.",
      "## 제거·변경 옵션\n\n기존 startup flag가 새 JDK에서 무시되거나 실패하는지 확인하고 warning을 배포 실패로 취급했다. collector 기본값과 unified logging 형식 변화로 기존 dashboard/parser가 깨지지 않는지 검증했다. container CPU와 memory limit 인식도 runtime에서 직접 확인했다.",
      "## 기준 성능\n\n대표 트래픽에서 startup, warm-up, throughput, p95/p99, allocation, GC pause, live-set, CPU와 RSS를 이전 버전과 비교했다. microbenchmark만으로 web service 결과를 추론하지 않았다. JIT warm-up과 profile-guided 동작을 고려해 충분한 시간 동안 측정했다.",
      "## canary와 rollback\n\n동일 application version에서 runtime만 바꾼 canary를 운영해 변수 수를 줄였다. 응답과 데이터 결과를 비교하고 error budget 기준을 넘으면 자동 중단했다. rollback image와 DB 호환성을 유지하고, 새 runtime이 만든 cache나 serialized data가 구 버전에서 읽히는지 확인했다.",
      "## 완료 정의\n\n빌드 성공이 아니라 production 대표 경로, 진단 도구, heap/thread dump, JFR, monitoring agent와 배포/종료가 모두 작동해야 완료로 봤다. 버전과 JVM flag, 이미지 digest를 운영 메타데이터에 남겼다.",
    ],
  },
  {
    category: "Spring Boot", title: "Spring Boot 패키지를 기술 계층이 아닌 변경 이유로 나누기", summary: "controller-service-repository 반복을 넘어 업무 모듈의 의존 방향과 공개 API를 설계한 과정입니다.", date: "2026.06.28", minutes: 16, code: "spring-boot-module-boundary-design", tags: ["Spring Boot", "Architecture", "Modules", "Domain"],
    body: [
      "## 기존 구조의 한계\n\n모든 controller가 한 폴더, service가 한 폴더에 있으면 작은 프로젝트는 찾기 쉽지만 기능 변경이 여러 최상위 package를 가로지른다. 어떤 업무가 어떤 table과 정책을 소유하는지 드러나지 않고 다른 service의 내부 repository를 직접 호출하기 쉬웠다.",
      "## 업무 단위로 응집\n\norder, payment, member처럼 변경 이유가 같은 코드를 상위 module로 모았다. 각 module 안에서 application, domain, infrastructure 경계를 필요한 만큼만 사용했다. 모든 기능에 같은 계층 수를 강요하지 않고 복잡도에 따라 구조를 선택했다.",
      "## 공개 API\n\n다른 module이 사용할 facade, command와 result만 public으로 노출하고 entity와 repository는 내부로 숨겼다. module 간 database table 직접 접근을 금지하고 필요한 조회 계약을 명시했다. 순환 의존은 공통 package로 옮겨 숨기지 않고 소유권 또는 event 흐름을 다시 설계했다.",
      "## Spring 의존성\n\ncomponent scan 범위를 명확히 하고 constructor injection으로 필수 의존성을 표현했다. 거대한 shared configuration이 모든 module을 결합하지 않게 auto-configuration과 bean 등록 위치를 제한했다. profile로 서로 다른 업무 구현을 뒤섞기보다 runtime adapter 선택에 사용했다.",
      "## transaction과 event\n\nmodule 내부 불변식은 로컬 transaction에서 지키고, module 간 후속 작업은 commit 이후 event 또는 outbox를 사용했다. event를 단순 decoupling 장식으로 쓰지 않고 delivery, ordering, duplicate와 failure ownership을 문서화했다.",
      "## 검증\n\narchitecture test로 금지된 package 의존과 repository 노출을 검사했다. module 단위 integration test와 전체 contract test를 나눠 피드백 속도를 유지했다. 구조의 목적은 파일 수가 아니라 변경 영향과 소유권을 줄이는 데 두었다.",
    ],
  },
  {
    category: "Spring Boot", title: "Spring Boot API 오류 응답을 운영 계약으로 만든 과정", summary: "Problem Details, validation, 보안 메시지와 request ID를 일관된 API 계약으로 설계합니다.", date: "2026.06.27", minutes: 15, code: "spring-boot-api-error-contract", tags: ["Spring Boot", "REST", "Error Handling", "Security"],
    body: [
      "## 문제\n\n각 controller가 다른 JSON과 status를 반환해 client가 message 문자열을 파싱했다. 내부 exception 이름과 SQL 문구가 노출되고 같은 validation 오류가 endpoint마다 400 또는 500이 됐다. 오류 응답을 구현 편의가 아니라 공개 계약으로 취급했다.",
      "## 안정된 필드\n\nHTTP status, 기계가 읽는 안정된 error code/type, 사용자에게 안전한 title/detail, instance/request ID와 field errors를 정의했다. timestamp와 stack trace는 client 계약에서 제외하고 observability 시스템에 남겼다. message 문구는 바뀔 수 있지만 code 의미는 versioning 대상이다.",
      "## 상태 코드\n\n문법·validation은 400, 인증 부재는 401, 권한 부족은 403, resource 없음은 404, 상태 충돌과 optimistic lock은 409처럼 의미를 일관되게 했다. 모든 domain 예외를 422로 몰거나 모든 서버 오류를 200 body code로 감추지 않았다.",
      "## handler 경계\n\n`@RestControllerAdvice`에서 알려진 exception을 명시적으로 매핑하고 unknown exception은 500으로 기록했다. 같은 exception을 service와 advice에서 중복 log하지 않았다. client에게는 stack, class name, DB key와 secret을 노출하지 않고 내부 log에는 request ID와 cause를 보존했다.",
      "## validation\n\n필드 오류는 입력 field와 제약 code를 전달하되 rejected secret value는 반환하지 않았다. business validation은 DTO 형식 검증과 분리했다. 다국어 메시지와 machine code를 분리해 client가 표시 문구에 의존하지 않게 했다.",
      "## 계약 검증\n\nOpenAPI와 contract test에 대표 오류를 포함했다. gateway와 Nginx가 만든 413/429/502도 가능한 범위에서 같은 correlation ID를 전달했다. 오류율 metric은 code와 dependency처럼 낮은 cardinality만 tag로 사용했다.",
    ],
  },
  {
    category: "Nginx", title: "Nginx 보안 설정을 체크리스트로 끝내지 않은 이유", summary: "TLS, header, request 제한과 default server를 위협 모델과 서비스 기능에 맞춰 적용합니다.", date: "2026.06.26", minutes: 16, code: "nginx-security-boundary-design", tags: ["Nginx", "Security", "TLS", "Headers"],
    body: [
      "## 위협 모델부터 작성\n\n인터넷 공개 API와 정적 사이트, 관리자 업로드는 공격 면이 다르다. 보안 header 모음을 그대로 붙이기 전에 어떤 origin과 frame, script, upload, method가 필요한지 정했다. 사용하지 않는 기능은 Nginx와 애플리케이션 양쪽에서 닫았다.",
      "## default server\n\n알 수 없는 Host가 첫 virtual host로 들어가지 않도록 포트별 default server에서 거부했다. 허용 server_name을 명시하고 Host를 파일 경로나 upstream 선택에 직접 사용하지 않았다. 관리 도메인은 네트워크 접근 제어와 별도 인증을 적용했다.",
      "## TLS 운영\n\n지원 client 범위에 맞는 protocol과 cipher 정책을 정하고 certificate chain, SNI와 자동 갱신 후 reload를 테스트했다. private key 권한과 backup을 통제했다. HSTS는 HTTPS 전환이 완전하고 하위 도메인 영향이 검토된 뒤 단계적으로 max-age를 늘렸다.",
      "## 요청 제한\n\nbody와 header 크기, method, rate와 connection을 endpoint 특성별로 제한했다. IP rate limit은 NAT와 proxy 환경에서 여러 사용자를 한 IP로 묶을 수 있어 인증 사용자·API key 제한과 조합했다. 신뢰한 proxy에서만 real client IP를 복원했다.",
      "## 보안 header\n\nCSP는 실제 asset과 third-party 요구를 inventory한 뒤 report-only로 위반을 관측하고 적용했다. 무분별한 `unsafe-inline`은 CSP 의미를 약화한다. clickjacking, MIME sniffing, referrer와 permission 정책은 브라우저 지원과 기능 테스트를 함께 수행했다.",
      "## 검증과 대응\n\n설정은 `nginx -t`, 외부 TLS 검사, header integration test와 취약한 Host/request fixture로 검증했다. access log에는 인증정보를 남기지 않고 보안 이벤트를 탐지할 필드와 보존 기간을 정했다. 설정 변경은 리뷰와 빠른 rollback이 가능한 형태로 배포했다.",
    ],
  },
  {
    category: "Nginx", title: "Nginx 로그를 장애 분석용 데이터로 설계하기", summary: "상태 코드 나열을 넘어 upstream timing, request ID와 sampling으로 원인 분석 가능한 로그를 만듭니다.", date: "2026.06.25", minutes: 14, code: "nginx-observability-log-design", tags: ["Nginx", "Logging", "Observability", "SRE"],
    body: [
      "## 질문에서 필드를 결정\n\n어떤 요청이 느렸는지, Nginx 연결인지 upstream 처리인지, 어느 instance가 응답했는지, 재시도가 있었는지를 답할 필드를 먼저 정했다. 사용할 질문이 없는 header와 cookie 전체를 기록하지 않았다. 로그 비용과 개인정보 위험도 운영 요구사항이다.",
      "## 시간 분해\n\n`$request_time`과 upstream connect/header/response time을 함께 기록했다. 여러 upstream 시도 값은 comma로 이어질 수 있어 parser가 이를 보존하게 했다. status와 upstream status가 다른 경우 Nginx 자체 응답 또는 retry를 구분했다.",
      "## correlation\n\n신뢰할 수 있는 형식의 외부 trace/request ID가 있으면 전달하고 없으면 Nginx에서 생성했다. upstream과 client response에 같은 ID를 포함했다. ID는 인증 수단이 아니며 사용자가 예측해도 보안 문제가 없게 설계했다.",
      "## 구조와 cardinality\n\nJSON 로그는 escaping과 누락값을 일관되게 처리하고 수집기의 parser 실패를 테스트했다. 원본 URI에는 개인정보와 무한 cardinality가 있을 수 있어 metric label로 직접 사용하지 않고 route template을 애플리케이션에서 기록했다.",
      "## sampling\n\n오류와 느린 요청은 전량 보존하고 정상 고빈도 요청은 규정과 분석 요구에 맞춰 sampling을 검토했다. sampling 결정을 로그 안에 표시하고 보안 감사 경로는 별도 정책으로 유지했다. disk full이 Nginx 장애로 번지지 않게 rotation, buffer와 수집기 backpressure를 모니터링했다.",
      "## runbook 연결\n\n502, 504, latency와 redirect incident별로 필요한 query 예제를 runbook에 넣었다. dashboard에서 request ID로 log와 trace를 오갈 수 있게 하고 field 변경은 schema version과 consumer 테스트를 거쳤다.",
    ],
  },
  {
    category: "React", title: "React 컴포넌트 API를 boolean props 모음으로 만들지 않기", summary: "불가능한 상태를 줄이고 composition과 명시적 variant로 유지 가능한 UI 계약을 설계합니다.", date: "2026.06.24", minutes: 14, code: "react-component-api-design", tags: ["React", "Component API", "TypeScript", "Design System"],
    body: [
      "## 문제\n\n`primary`, `secondary`, `danger`, `small`, `iconOnly`, `loading` boolean이 늘면서 서로 충돌하는 조합이 생겼다. 컴포넌트 내부 조건문으로 우선순위를 정하면 호출자는 실제 결과를 예측하기 어렵다. TypeScript가 허용하지만 디자인 시스템이 허용하지 않는 상태를 줄이는 것이 목표였다.",
      "## variant와 상태 분리\n\n상호 배타적 표현은 `variant` union으로 만들고 size도 제한된 값으로 정의했다. loading과 disabled의 상호작용, icon-only의 accessible name 요구를 API 계약으로 명시했다. DOM attribute와 내부 styling prop이 무분별하게 섞이지 않게 했다.",
      "## composition\n\n모든 layout 요구를 prop으로 추가하지 않고 children과 작은 subcomponent 조합을 사용했다. 그러나 자유로운 composition이 접근성 구조를 깨지 않도록 가능한 DOM 패턴과 slot 역할을 제한했다. render prop은 실제로 state를 외부 표현과 연결해야 할 때만 사용했다.",
      "## controlled와 uncontrolled\n\n입력 컴포넌트가 value와 defaultValue를 동시에 모호하게 지원하지 않게 모드를 명확히 했다. controlled state의 source of truth와 event timing을 문서화하고, mode를 lifecycle 중 바꾸지 않도록 warning과 type을 구성했다.",
      "## ref와 DOM 계약\n\nfocus management가 필요한 component는 ref forwarding과 imperative surface를 최소화했다. 내부 DOM 구조를 public selector 계약으로 노출하지 않고 data attribute와 semantic role을 제공했다. styling 변경이 테스트와 소비자를 깨뜨리지 않게 했다.",
      "## 검증\n\nStorybook 같은 예제만 보지 않고 keyboard, screen reader name, focus, loading 중 중복 클릭과 긴 번역 문자열을 테스트했다. 공개 prop 추가는 삭제하기 어려운 API 변경이므로 실제 두 개 이상의 use case가 생긴 뒤 일반화했다.",
    ],
  },
  {
    category: "React", title: "React 접근성을 마지막 QA 항목으로 두지 않은 과정", summary: "semantic HTML, keyboard, focus와 비동기 상태 알림을 컴포넌트 설계와 테스트에 포함합니다.", date: "2026.06.23", minutes: 15, code: "react-accessibility-engineering", tags: ["React", "Accessibility", "Keyboard", "Testing"],
    body: [
      "## 기본 원칙\n\n접근성을 ARIA 속성 추가 작업으로 보지 않고 semantic HTML과 interaction contract로 시작했다. 클릭 가능한 div 대신 button과 link를 사용하면 keyboard, focus, disabled와 role 동작을 브라우저에서 얻는다. ARIA는 부족한 의미를 보완하며 잘못된 native 구조를 자동 수정하지 않는다.",
      "## 이름과 설명\n\nicon button에는 시각 텍스트가 없어도 안정된 accessible name을 제공했다. label, hint와 error의 연결을 ID로 관리하고 placeholder를 label 대체로 쓰지 않았다. 상태만 색으로 전달하지 않고 텍스트 또는 아이콘 의미를 함께 제공했다.",
      "## focus\n\nmodal이 열리면 의미 있는 첫 요소로 focus를 이동하고 닫힐 때 trigger로 돌렸다. route 전환과 validation 오류 후 focus 위치를 설계했다. DOM 순서와 시각 순서가 달라지는 CSS를 최소화하고 양수 tabindex로 순서를 강제하지 않았다.",
      "## 비동기 UI\n\n저장 성공, 오류와 loading이 screen reader에 적절히 알려지도록 live region을 사용하되 모든 변경을 assertive로 방송하지 않았다. loading 중 버튼 label과 disabled 상태를 일관되게 하고 요청 완료 후 focus를 빼앗지 않았다.",
      "## motion과 display\n\nprefers-reduced-motion을 존중하고 zoom과 200% text에서 content가 잘리거나 control이 겹치지 않게 했다. hover만으로 정보를 제공하지 않고 touch와 keyboard 경로를 마련했다. canvas와 custom editor에는 대체 설명과 별도 조작 경로를 검토했다.",
      "## 자동·수동 테스트\n\nlint와 axe 계열 자동 검사는 시작점으로 사용하고 keyboard-only, screen reader와 고대비/zoom을 수동 확인했다. role과 accessible name으로 테스트해 사용자가 인식하는 계약을 검증하되 구현 세부 DOM snapshot에 과도하게 묶지 않았다.",
    ],
  },
  {
    category: "Node.js", title: "Node.js 서비스를 route-handler 한 파일로 키우지 않기", summary: "HTTP, application, domain과 infrastructure 경계를 얇게 나눠 테스트와 변경 영향을 관리합니다.", date: "2026.06.22", minutes: 16, code: "nodejs-service-boundary-architecture", tags: ["Node.js", "Architecture", "TypeScript", "Testing"],
    body: [
      "## 초기 편의의 비용\n\nroute에서 validation, DB query, 외부 API와 response mapping을 모두 처리하면 첫 기능은 빠르다. 기능이 늘면 transaction, retry, 권한과 오류 처리가 endpoint마다 달라지고 framework request 객체가 핵심 로직 전체로 퍼진다.",
      "## 경계\n\ntransport는 입력 parsing, 인증 context와 HTTP mapping만 담당했다. application use case는 업무 흐름과 transaction 경계를 조정하고 domain은 framework 없는 불변식을 보유했다. infrastructure adapter는 DB와 외부 API의 구체 구현을 캡슐화했다. 파일 수를 늘리는 것이 목적이 아니라 변경 이유를 분리하는 것이 목적이었다.",
      "## 입력 검증\n\nTypeScript type은 runtime 외부 입력을 검증하지 않는다. route 경계에서 schema로 unknown 입력을 검증하고 정규화된 command만 내부에 전달했다. DB row와 외부 API response도 신뢰하지 않고 adapter 경계에서 검증했다.",
      "## 의존성\n\nuse case constructor에 port를 주입해 테스트에서 명시적 fake를 사용했다. 전역 service locator와 module import side effect를 피했다. connection pool과 client는 process lifetime resource로 관리하되 request-specific context는 AsyncLocalStorage 또는 명시적 parameter로 전달했다.",
      "## transaction과 side effect\n\nDB transaction callback 안에서 느린 HTTP 호출을 하지 않았다. 로컬 commit과 event 발행의 원자성이 필요하면 outbox를 검토했다. retry와 timeout은 adapter에 숨겨 무조건 적용하지 않고 use case의 멱등성과 deadline을 전달받았다.",
      "## 테스트 전략\n\ndomain은 빠른 단위 테스트, adapter는 실제 DB/HTTP contract test, route는 auth·validation·status integration test로 나눴다. mock 호출 횟수보다 결과 상태와 외부 계약을 검증했다. architecture가 단순 CRUD보다 복잡해지면 계층을 줄일 수 있다는 기준도 문서화했다.",
    ],
  },
  {
    category: "Node.js", title: "Node.js CPU 작업을 worker_threads로 옮길지 결정하는 기준", summary: "I/O 비동기와 CPU 병렬화의 차이, 데이터 복사·pool·backpressure 비용을 측정해 선택합니다.", date: "2026.06.21", minutes: 15, code: "nodejs-worker-threads-decision", tags: ["Node.js", "Worker Threads", "Performance", "Concurrency"],
    body: [
      "## 문제부터 계측\n\n느린 endpoint라고 worker로 옮기지 않았다. trace와 CPU profile로 실제 시간이 DB/HTTP 대기인지 JavaScript CPU인지 확인했다. I/O 대기는 기존 비동기 API가 효율적이며 worker thread를 추가해도 dependency latency가 줄지 않는다.",
      "## 적합한 작업\n\n이미지 변환, 압축, 큰 데이터 parsing과 계산처럼 수십 ms 이상 이벤트 루프를 점유하는 순수 CPU 작업이 후보였다. native addon이 이미 libuv worker pool을 사용하는지 확인해 중복 병렬화와 thread 폭증을 피했다.",
      "## 비용\n\nworker 생성, module startup, 메시지 serialization과 데이터 복사 비용을 측정했다. 요청마다 새 worker를 만들지 않고 bounded pool을 사용했다. 큰 ArrayBuffer는 transfer 가능 여부를 검토하되 transfer 후 원본이 사용할 수 없다는 ownership 규칙을 명확히 했다.",
      "## backpressure\n\nworker 수를 CPU core와 container quota에 맞추고 queue에 상한을 뒀다. queue wait가 SLA를 넘으면 작업을 받지 않았다. 여러 application instance가 각각 core 수만큼 worker를 만들 때 호스트 전체 oversubscription이 발생하지 않는지 capacity를 계산했다.",
      "## 실패와 취소\n\n작업 ID, deadline과 abort를 message protocol에 포함하고 worker crash를 요청 오류와 pool 복구로 연결했다. 중간에 process가 종료돼도 재실행 가능한 작업은 durable queue와 idempotency를 사용했다. worker 내부 exception을 빈 결과로 바꾸지 않았다.",
      "## 검증\n\n처리량뿐 아니라 event loop delay, API p99, CPU, queue wait와 memory를 전후 비교했다. 작은 작업은 메시지 비용 때문에 오히려 느려질 수 있어 threshold 또는 batch를 적용했다. 복잡성이 이득보다 큰 경우 별도 worker 도입을 보류했다.",
    ],
  },
  {
    category: "Next.js", title: "Next.js 인증을 middleware 하나에 맡기지 않은 이유", summary: "UI 숨김, route 보호와 데이터 권한 검사를 분리해 서버 경계마다 권한을 검증합니다.", date: "2026.06.20", minutes: 16, code: "nextjs-auth-authorization-boundaries", tags: ["Next.js", "Authentication", "Authorization", "Security"],
    body: [
      "## 인증과 권한\n\n로그인 여부 확인과 특정 article 수정 권한은 다른 문제다. navigation에서 관리자 메뉴를 숨기는 것은 UX일 뿐 보안 경계가 아니다. Server Component, Route Handler, Server Action과 DB query의 mutation/read 경계에서 세션과 resource 권한을 검증했다.",
      "## 세션 저장\n\ncookie에는 필요한 최소 식별만 두고 HttpOnly, Secure, SameSite와 expiration을 threat model에 맞췄다. 서명된 token도 탈취되면 만료까지 사용될 수 있어 rotation, logout invalidation과 민감 작업의 재인증을 검토했다. secret과 key는 source와 client bundle에 포함하지 않았다.",
      "## middleware 역할\n\nmiddleware는 빠른 redirect와 광범위 route 차단에 유용하지만 모든 데이터 권한의 유일한 방어선으로 삼지 않았다. matcher 누락, 직접 action 호출과 내부 함수 재사용에서도 권한이 유지되도록 data access 가까운 곳에서 다시 검사했다.",
      "## Server Action\n\nAction argument와 hidden input을 신뢰하지 않고 runtime schema validation을 수행했다. 현재 사용자 ID는 client 입력에서 받지 않고 서버 세션에서 가져왔다. object ID만으로 update하지 않고 owner/role 조건을 query에 포함해 TOCTOU 범위를 줄였다.",
      "## CSRF와 redirect\n\ncookie 기반 인증의 state-changing 요청은 SameSite만으로 모든 환경을 해결한다고 가정하지 않고 origin 검증과 framework 보호를 확인했다. callback URL과 redirect destination은 allowlist 또는 내부 상대 경로로 제한해 open redirect를 막았다.",
      "## 검증\n\n비로그인, 다른 사용자, 역할 변경, 만료·변조 token, 직접 Route Handler와 Action 호출을 테스트했다. 로그에는 token과 cookie 원문을 남기지 않고 actor, action, resource와 결과를 감사 가능하게 기록했다.",
    ],
  },
  {
    category: "Next.js", title: "Next.js 컨테이너 배포에서 이미지 크기보다 중요했던 것", summary: "standalone output, immutable artifact, health·graceful shutdown과 cache persistence를 함께 설계합니다.", date: "2026.06.19", minutes: 17, code: "nextjs-container-production-design", tags: ["Next.js", "Docker", "Deployment", "Operations"],
    body: [
      "## 목표\n\n작은 image는 pull과 배포 속도에 유리하지만 production 신뢰성은 재현 가능한 build, runtime 권한, cache·asset 일관성과 종료 동작에서 결정된다. build 단계와 runtime 단계를 분리하고 동일 lockfile로 설치했다.",
      "## artifact\n\nNext.js standalone output을 사용할 때 필요한 `.next/static`과 public asset 복사를 확인했다. build-time 환경 변수와 runtime 비밀값을 구분했다. `NEXT_PUBLIC_*` 값은 client bundle에 포함될 수 있으므로 secret을 넣지 않았다. image tag뿐 아니라 digest와 source revision을 기록했다.",
      "## runtime 사용자와 파일\n\nroot가 아닌 사용자로 실행하고 필요한 cache/write directory만 권한을 부여했다. read-only filesystem을 목표로 하되 Next image/cache와 ISR이 쓸 경로를 명시했다. ephemeral container에서 cache가 사라져도 correctness가 유지되는지, 여러 instance에는 shared cache가 필요한지 결정했다.",
      "## health와 종료\n\nliveness는 process 회복 불가능 상태, readiness는 새 요청 처리 가능 상태를 반영했다. DB가 잠시 느리다고 liveness가 반복 재시작을 유발하지 않게 했다. Nginx/LB에서 먼저 drain하고 Next process에 SIGTERM을 전달해 유예 시간 안에 진행 요청을 마치게 했다.",
      "## reverse proxy\n\nstreaming을 사용하는 App Router 응답이 proxy buffering으로 완전히 지연되지 않는지 확인했다. 원래 Host/protocol과 request ID를 전달하고 dynamic private response를 CDN이 잘못 cache하지 않게 Cache-Control을 검증했다. 정적 hash asset은 immutable cache를 활용했다.",
      "## 공급망과 검증\n\n최소 runtime image, 취약점 scan, SBOM과 base image update 정책을 운영했다. production build smoke test에서 주요 route, image, Server Action, ISR/revalidation과 graceful shutdown을 확인했다. image 크기 감소가 native module 또는 CA certificate를 제거하지 않았는지 검증했다.",
    ],
  },
];
