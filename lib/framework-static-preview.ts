import type { FrameworkTrack } from "@/lib/framework-tracks";

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]!);
}

function visibleSourceText(source: string) {
  const textElements = [...source.matchAll(/<(h[1-6]|p|li|strong|small|label|a|button|dt|dd|pre|code)\b[^>]*>([^<>{}\n]*)<\//gi)]
    .map((match) => ({ tag: match[1].toLowerCase(), value: match[2].replace(/\s+/g, " ").trim() }))
    .filter(({ value }) => value.length >= 2 && value.length <= 100);
  const dataValues = [...source.matchAll(/\b(?:title|name|message|description|course)\s*:\s*["']([^"'\n]{2,80})["']/g)]
    .map((match) => match[1].trim());
  const stateValues = [...source.matchAll(/(?:useState|ref)\(["']([^"'\n]{2,80})["']\)/g)]
    .map((match) => match[1].trim());
  return {
    heading: textElements.find(({ tag }) => tag === "h1")?.value,
    values: [...new Set([...textElements.map(({ value }) => value), ...dataValues, ...stateValues])].slice(0, 10),
  };
}

function buttonLabels(source: string) {
  const labels: string[] = [];
  let cursor = 0;
  while ((cursor = source.indexOf("<button", cursor)) >= 0) {
    let braces = 0;
    let quote = "";
    let openingEnd = cursor + 7;
    for (; openingEnd < source.length; openingEnd += 1) {
      const character = source[openingEnd];
      if (quote) {
        if (character === quote && source[openingEnd - 1] !== "\\") quote = "";
      } else if (character === '"' || character === "'") {
        quote = character;
      } else if (character === "{") {
        braces += 1;
      } else if (character === "}") {
        braces = Math.max(0, braces - 1);
      } else if (character === ">" && braces === 0) {
        break;
      }
    }
    const closing = source.indexOf("</button>", openingEnd + 1);
    if (closing < 0) break;
    const inner = source.slice(openingEnd + 1, closing);
    const plain = inner.replace(/<[^>]+>/g, " ").replace(/\{[^}]*\}/g, " ").replace(/\s+/g, " ").trim();
    const expressionText = [...inner.matchAll(/["']([^"']*[가-힣][^"']*)["']/g)].at(-1)?.[1]?.trim();
    const label = plain || expressionText;
    if (label && label.length <= 40) labels.push(label);
    cursor = closing + 9;
  }
  return [...new Set(labels)];
}

const nestPreviewExamples: Record<string, { method: string; route: string; statusCode: number; result: unknown }> = {
  "애플리케이션 부트스트랩": { method: "GET", route: "", statusCode: 200, result: { message: "NestJS 서버가 실행 중입니다." } },
  "Controller와 라우팅": { method: "GET", route: "courses", statusCode: 200, result: [{ id: 1, title: "NestJS" }, { id: 2, title: "DI" }] },
  "경로 매개변수와 Query": { method: "GET", route: "courses/7?view=detail", statusCode: 200, result: { id: 7, view: "detail", title: "NestJS 강좌" } },
  "DTO와 ValidationPipe": { method: "POST", route: "courses", statusCode: 201, result: { id: 1, title: "NestJS 실무" } },
  "Service와 의존성 주입": { method: "GET", route: "courses", statusCode: 200, result: [{ id: 1, title: "NestJS DI" }] },
  "Provider token과 구현 교체": { method: "GET", route: "", statusCode: 200, result: [{ id: 1, title: "Token 기반 저장소" }] },
  "Feature Module 경계": { method: "GET", route: "courses", statusCode: 200, result: { course: "NestJS", progress: 60 } },
  "Custom Pipe 변환": { method: "GET", route: "courses/3", statusCode: 200, result: { id: 3, title: "Pipe 실습" } },
  "Guard와 권한 정책": { method: "GET", route: "admin", statusCode: 200, result: { secret: "관리자 데이터" } },
  "Interceptor 응답 변환": { method: "GET", route: "", statusCode: 200, result: { data: { title: "Interceptor" }, meta: { version: 1 } } },
  "Exception Filter": { method: "GET", route: "", statusCode: 500, result: { status: 500, message: "서버 오류가 발생했습니다." } },
  "ConfigModule과 환경 설정": { method: "GET", route: "", statusCode: 200, result: { environment: "development", secretExposed: false } },
  "JWT 발급과 검증": { method: "GET", route: "", statusCode: 200, result: { tokenPreview: "eyJ...", payload: { sub: "user-7", role: "member" } } },
  "트랜잭션 경계와 롤백": { method: "GET", route: "", statusCode: 200, result: { ok: false, message: "잔액 부족", balances: { a: 100, b: 50 } } },
  "구조화 로깅과 요청 맥락": { method: "GET", route: "", statusCode: 200, result: { requestId: "요청마다 생성", items: ["NestJS", "Testing"] } },
  "Health Check 계약": { method: "GET", route: "health/live", statusCode: 200, result: { status: "ok" } },
  "업무 규칙 단위 테스트 설계": { method: "GET", route: "", statusCode: 200, result: [{ name: "10% 할인", passed: true }, { name: "음수 거절", passed: true }] },
  "강좌 등록 API": { method: "POST", route: "courses", statusCode: 201, result: { id: 2, title: "새 강좌" } },
  "Repository Adapter 경계": { method: "GET", route: "", statusCode: 200, result: [{ id: 1, title: "Nest Adapter" }] },
  "Idempotency Key 중복 요청 방지": { method: "POST", route: "courses", statusCode: 201, result: { id: "동일 key는 같은 id", created: true } },
  "Graceful Shutdown": { method: "GET", route: "", statusCode: 200, result: { status: "running", shutdownHooks: true } },
  "CORS 허용 목록": { method: "GET", route: "", statusCode: 200, result: { cors: "allowlist", authentication: "still required" } },
};

function interactivePreview(track: FrameworkTrack, title: string) {
  const key = `${track}:${title}`;
  const counter = (heading: string, value: number, button: string, step = 1) =>
    `<main class="example-result"><h1>${heading}<output data-value="${value}">${value}</output>${heading ? "개" : ""}</h1><button type="button" data-step="${step}">${button}</button></main>`;
  const percent = (heading: string, completed: number, total: number, button: string, step = 1) =>
    `<main class="example-result"><h1>${heading}<output data-value="${completed}" data-percent="${total}">${Math.round(completed / total * 100)}</output>%</h1><button type="button" data-step="${step}" data-max="${total}">${button}</button></main>`;

  switch (key) {
    case "REACT:React의 렌더링 모델":
      return `<main class="example-result"><h1>민수님, 반갑습니다</h1><p>화면은 현재 데이터의 함수입니다.</p></main>`;
    case "REACT:함수 컴포넌트와 합성":
      return `<main class="example-result"><h1>학습 대시보드</h1><article><h2>React</h2><p>기초</p></article><article><h2>Next.js</h2><p>실무</p></article></main>`;
    case "REACT:JSX와 표현식":
      return `<main class="example-result"><h1>키보드</h1><p>72,000원 × 2개</p><ul><li>무선</li><li>한글 배열</li></ul><strong>합계 144,000원</strong></main>`;
    case "REACT:props와 단방향 데이터 흐름":
      return `<main class="example-result"><article><h2>React 상태</h2><p>기초 · 학습 중</p></article><article><h2>React 배포</h2><p>입문 · 완료</p></article></main>`;
    case "REACT:조건부 렌더링":
      return `<main class="example-result"><h1>강좌</h1><ul><li>React</li></ul></main>`;
    case "REACT:목록과 안정적인 key":
      return `<main class="example-result"><ul><li><b>React</b> 24시간</li><li><b>Vue</b> 20시간</li></ul></main>`;
    case "REACT:이벤트 처리":
    case "VUE:이벤트와 수식어":
      return `<main class="example-result"><button type="button" data-message="저장했습니다">저장</button><p data-status aria-live="polite">저장 전</p></main>`;
    case "REACT:useState와 상태 스냅샷":
    case "VUE:Vue의 반응형 렌더링":
    case "NEXTJS:Client Component 선언":
      return counter("완료 ", 0, "완료 추가");
    case "NEXTJS:Server Component 기본값":
      return `<main class="example-result"><h1>서버 요약</h1><p>2/3 완료</p></main>`;
    case "NEXTJS:async Server Component":
      return `<main class="example-result"><h1>Next.js 서버 렌더링</h1><p>18개 강좌</p></main>`;
    case "NEXTJS:컴포넌트 구성과 서버 경계":
      return `<main class="example-result"><header><h1>Next.js</h1></header><ul><li>라우팅</li><li>캐시</li></ul></main>`;
    case "NEXTJS:직렬화 가능한 props":
      return `<main class="example-result"><h1>Next.js</h1><p>ID course-1</p><time datetime="2026-08-05T00:00:00.000Z">2026. 8. 5.</time></main>`;
    case "NEXTJS:Link를 이용한 탐색":
      return `<main class="example-result"><h1>학습 메뉴</h1><nav aria-label="강좌"><a href="#home">홈 새로 보기</a> <a href="https://nextjs.org/docs">공식 문서</a></nav></main>`;
    case "NEXTJS:useSearchParams로 URL 상태 읽기":
      return `<main class="example-result"><h1>URL 검색 상태</h1><p>검색어: 전체</p></main>`;
    case "NEXTJS:Suspense 스트리밍 경계":
      return `<main class="example-result" data-delayed-result="서버 집계: 완료율 72%"><h1>대시보드</h1><p data-status>집계 중...</p></main>`;
    case "NEXTJS:병렬 데이터 요청":
      return `<main class="example-result" data-delayed-result="Next.js|진도 68%"><p data-status>서버 데이터를 병렬로 불러오는 중...</p></main>`;
    case "REACT:함수형 상태 업데이트":
      return `<main class="example-result"><h1><output data-value="0">0</output></h1><button type="button" data-step="3">3 증가</button></main>`;
    case "REACT:제어 컴포넌트 폼":
      return `<main class="example-result"><form data-save-form><label>강좌명 <input name="title"></label><button>저장</button></form><p data-status aria-live="polite"></p></main>`;
    case "REACT:상태 끌어올리기":
      return `<main class="example-result"><label>진도 <input type="range" min="0" max="100" value="35" data-range></label><p><output data-range-output>35</output>% · <span data-range-status>학습 중</span></p></main>`;
    case "REACT:useReducer로 상태 전이 모델링":
      return `<main class="example-result"><button type="button" data-add-item="React 복습">추가</button><ul data-list></ul></main>`;
    case "REACT:Context의 범위와 책임":
      return `<main class="example-result"><button type="button" data-theme>전환</button><p>현재 테마: <output data-status>light</output></p></main>`;
    case "REACT:Effect와 정리 함수":
      return `<main class="example-result"><h1>학습 시간</h1><p><output data-clock="500">0</output>초</p></main>`;
    case "REACT:커스텀 Hook":
      return `<main class="example-result"><h1><output data-value="3" data-initial="3">3</output></h1><button type="button" data-step="1">증가</button><button type="button" data-reset>초기화</button></main>`;
    case "REACT:데이터 요청과 취소":
      return `<main class="example-result" data-delayed-result="React 실무: 18강"><p data-status>불러오는 중...</p></main>`;
    case "REACT:접근 가능한 폼":
    case "VUE:접근 가능한 Vue 폼":
      return `<main class="example-result"><label for="preview-name">이름</label><input id="preview-name" data-validate-name aria-describedby="preview-name-error"><p id="preview-name-error" data-error role="alert" hidden>두 글자 이상 입력하세요.</p><button type="button" data-register disabled>등록</button></main>`;
    case "REACT:학습 업무 보드":
      return `<main class="example-result"><h1>학습 업무</h1><form data-task-form><input aria-label="새 업무"><button>추가</button></form><ul data-list><li><label><input type="checkbox" data-task>React 복습</label></li></ul><p>완료 <output data-completed>0</output>/<output data-total>1</output></p></main>`;
    case "REACT:Error Boundary로 오류 격리":
      return `<main class="example-result"><h1>대시보드</h1><p role="alert">위젯 오류</p><p>다른 기능은 유지됩니다.</p></main>`;
    case "REACT:측정 기반 메모이제이션":
      return `<main class="example-result"><label>강좌 검색 <input value="" data-course-filter></label><p><output data-total>3000</output>개</p><ul data-list><li>강좌 0</li><li>강좌 1</li><li>강좌 2</li><li>강좌 3</li><li>강좌 4</li></ul></main>`;
    case "REACT:상태 로직 경계값 테스트":
      return `<main class="example-result"><h1>Reducer 테스트</h1><ul><li>PASS case 1</li><li>PASS case 2</li></ul></main>`;
    case "VUE:ref와 reactive":
      return `<main class="example-result"><h1>Vue 상태</h1><p>12시간 · <output data-value="1">1</output>회 복습</p><button type="button" data-step="1">복습</button></main>`;
    case "VUE:Single-File Component 구조":
      return `<main class="example-result"><h1>Vue 강좌</h1><p>하나의 SFC에 구조와 로직을 모았습니다.</p></main>`;
    case "VUE:props 계약과 검증":
      return `<main class="example-result"><h1>Vue 강좌</h1><p>학습 중</p><small>부모가 title=“Vue 강좌”와 completed=false를 전달한 결과입니다.</small></main>`;
    case "VUE:computed 파생 상태":
    case "NUXTJS:Auto Imports":
      return percent("진도 ", 3, 8, "한 강 완료");
    case "NUXTJS:Nuxt app.vue 진입점":
      return `<main class="example-result"><h1>Nuxt 학습 대시보드</h1><p>app.vue에서 시작합니다.</p></main>`;
    case "VUE:조건부 렌더링":
      return `<main class="example-result" data-delayed-result="Vue 강좌|데이터 준비 완료"><p data-status>불러오는 중...</p></main>`;
    case "VUE:v-for와 안정적인 key":
      return `<main class="example-result"><ul><li><b>Vue</b> 20시간</li><li><b>Nuxt</b> 24시간</li></ul></main>`;
    case "VUE:v-model과 폼 검증":
      return `<main class="example-result"><form data-valid-form data-minlength="3"><label>강좌명 <input name="title"></label><p data-error role="alert" hidden>세 글자 이상 입력하세요.</p><button disabled>저장</button></form></main>`;
    case "VUE:emit으로 사건 전달":
      return `<main class="example-result"><button type="button" data-step="1">증가</button><p><output data-value="0">0</output></p><small>changed 사건 payload도 개발자 도구에서 확인할 수 있습니다.</small></main>`;
    case "VUE:composable 설계":
      return `<main class="example-result"><h1><output data-value="5" data-initial="5">5</output></h1><button type="button" data-step="1">증가</button><button type="button" data-reset>초기화</button></main>`;
    case "VUE:watch와 watchEffect":
      return `<main class="example-result"><label>검색 <input data-watch-query></label><p data-watch-summary>현재 검색어: 빈 값</p><ul data-list></ul></main>`;
    case "VUE:생명주기와 자원 정리":
      return `<main class="example-result"><h1>학습 시간 <output data-clock="500">0</output>초</h1></main>`;
    case "VUE:비동기 요청과 취소":
      return `<main class="example-result" data-delayed-result="Vue 실무"><p data-status>불러오는 중...</p></main>`;
    case "VUE:Vue Router의 경로 모델":
      return `<main class="example-result"><h1>현재 경로 <output data-status>/</output></h1><button type="button" data-route="/">홈</button><button type="button" data-route="/course">강좌</button></main>`;
    case "VUE:Pinia store와 action":
      return `<main class="example-result"><button type="button" data-add-item="Vue 복습">추가</button><p><output data-total>0</output>개</p><ul data-list></ul></main>`;
    case "VUE:학습 업무 보드":
      return `<main class="example-result"><h1>학습 업무</h1><form data-task-form><input aria-label="새 업무"><button>추가</button></form><ul data-list><li><label><input type="checkbox" data-task>Vue 복습</label></li></ul><p>완료 <output data-completed>0</output>/<output data-total>1</output></p></main>`;
    case "VUE:onErrorCaptured 오류 격리":
      return `<main class="example-result"><h1>기능 경계</h1><p role="alert">위젯을 표시하지 못했습니다.</p><p>다른 영역은 유지됩니다.</p></main>`;
    case "VUE:composable 계약 테스트":
      return `<main class="example-result"><h1>Composable 테스트</h1><ul><li>PASS 10 증가</li><li>PASS 초기화</li></ul></main>`;
    case "VUE:빌드 환경 변수 경계":
      return `<main class="example-result"><h1>공개 빌드 설정</h1><pre>{ "apiBase": "/api" }</pre><p>비밀 키는 서버에서만 보관합니다.</p></main>`;
    case "NEXTJS:Server Action 폼":
      return `<main class="example-result"><h1>강좌 등록</h1><form data-valid-form data-minlength="2"><label>제목 <input name="title" required></label><button>등록</button></form><p data-status aria-live="polite"></p></main>`;
    case "NEXTJS:useActionState 제출 상태":
      return `<main class="example-result"><form data-valid-form data-minlength="2"><input name="title" aria-label="제목"><button>저장</button></form><p data-status aria-live="polite"></p></main>`;
    case "NEXTJS:Route Handler 응답 계약":
      return `<main class="example-result"><h1>응답 상태 200</h1><p>Next.js</p><code>no-store</code></main>`;
    case "NEXTJS:notFound 경계":
      return `<main class="example-result"><h1>Next.js 실무</h1><p>ID next</p></main>`;
    case "NEXTJS:예상 가능한 오류 모델링":
      return `<main class="example-result"><h1>수강 신청</h1><p role="alert">정원이 찼습니다. (FULL)</p></main>`;
    case "NEXTJS:서버 권한 검사":
      return `<main class="example-result"><h1>Next.js</h1><p>편집 가능</p><button type="button" data-message="편집 화면을 열었습니다">편집</button><p data-status aria-live="polite"></p></main>`;
    case "NEXTJS:캐시 정책 판단":
      return `<main class="example-result"><h1>캐시 정책</h1><table><thead><tr><th>데이터</th><th>범위</th><th>초</th></tr></thead><tbody><tr><td>공개 강좌</td><td>public</td><td>300</td></tr><tr><td>내 프로필</td><td>private</td><td>0</td></tr><tr><td>재고</td><td>event-invalidated</td><td>30</td></tr></tbody></table></main>`;
    case "NEXTJS:서버 렌더링 학습 대시보드":
      return `<main class="example-result"><h1>민수님의 대시보드</h1><p>완료 1/2</p><ul><li><b>Next.js</b> 12/18</li><li><b>React</b> 18/18</li></ul></main>`;
    case "NEXTJS:정적 Metadata":
      return `<main class="example-result"><h1>Next.js 실무 강좌</h1><p>App Router 서버 렌더링과 데이터 흐름</p></main>`;
    case "NEXTJS:Server Component 계약 테스트":
      return `<main class="example-result"><h1>서버 계약 테스트</h1><ul><li>PASS 50%</li><li>PASS 0 거절</li></ul></main>`;
    case "NEXTJS:관측 가능한 요청 결과":
      return `<main class="example-result"><h1>강좌 조회</h1><p role="alert">일시적으로 조회하지 못했습니다.</p><small>문의 코드 req-next-42</small></main>`;
    case "NEXTJS:배포 런타임 선택":
      return `<main class="example-result"><h1>런타임 선택 기록</h1><table><thead><tr><th>요구</th><th>선택</th><th>근거</th></tr></thead><tbody><tr><td>긴 DB 트랜잭션</td><td>Node.js</td><td>driver와 연결 관리</td></tr><tr><td>짧은 지역별 개인화</td><td>Edge 검토</td><td>지원 API 확인</td></tr></tbody></table></main>`;
    case "NUXTJS:useState 공유 상태":
      return `<main class="example-result"><h1>공유 진도 <output data-value="20" data-max="100">20</output>%</h1><button type="button" data-step="10">10% 학습</button></main>`;
    case "NUXTJS:Nuxt app.vue 진입점":
      return `<main class="example-result"><header><h1>Nuxt 학습 대시보드</h1></header><p>app.vue에서 시작합니다.</p></main>`;
    case "NUXTJS:SSR과 Hydration":
      return `<main class="example-result"><h1>Hydration 안전 화면</h1><p>브라우저 상호작용 준비 완료</p></main>`;
    case "NUXTJS:useRoute로 현재 URL 읽기":
      return `<main class="example-result"><h1>현재 경로 /learn</h1><p>검색어: 전체</p></main>`;
    case "NUXTJS:navigateTo 프로그래밍 탐색":
      return `<main class="example-result"><h1>프로그래밍 탐색</h1><button type="button" data-message="루트 경로로 이동했습니다">홈으로</button><p data-status>이동 전</p></main>`;
    case "NUXTJS:useAsyncData 서버 데이터":
      return `<main class="example-result"><section><h1>Nuxt 데이터</h1><p>7/12</p><button type="button" data-message="데이터를 새로고침했습니다">새로고침</button><p data-status aria-live="polite"></p></section></main>`;
    case "NUXTJS:useFetch 응답 상태":
      return `<main class="example-result"><h1>Nuxt useFetch · 18강</h1></main>`;
    case "NUXTJS:$fetch 이벤트 요청":
      return `<main class="example-result"><button type="button" data-fetch>요청 실행</button><p data-error role="alert"></p><pre data-status hidden></pre></main>`;
    case "NUXTJS:useHead 문서 메타데이터":
      return `<main class="example-result"><h1><output data-head-title>Nuxt SEO</output></h1><label>페이지 제목 <input value="Nuxt SEO" data-head-input></label><p>문서 title: <span data-head-document>Nuxt SEO | hohyeon.dev</span></p><small>description: Nuxt 메타데이터 실습</small></main>`;
    case "NUXTJS:useSeoMeta 소셜 미리보기":
      return `<main class="example-result"><h1>Nuxt 실무 강좌</h1><p>페이지 내용과 메타 설명이 일치합니다.</p><small>description: SSR과 데이터 흐름을 배우는 강좌</small><small>ogDescription: 실행 가능한 Nuxt 강좌</small></main>`;
    case "NUXTJS:Nitro GET API 응답":
      return `<main class="api-result"><div class="request"><span>GET</span><code>/api/courses</code><b>200 OK</b></div><pre>{
  &quot;items&quot;: [{ &quot;id&quot;: &quot;nuxt&quot;, &quot;title&quot;: &quot;Nuxt 실무&quot;, &quot;published&quot;: true }],
  &quot;count&quot;: 1
}</pre></main>`;
    case "NUXTJS:Nitro query 검증":
      return `<main class="api-result"><div class="request"><span>GET</span><code>/api/courses?limit=3</code><b>200 OK</b></div><pre>{ &quot;limit&quot;: 3, &quot;items&quot;: [&quot;강좌 1&quot;, &quot;강좌 2&quot;, &quot;강좌 3&quot;] }</pre></main>`;
    case "NUXTJS:Nitro 상태 코드와 오류":
      return `<main class="api-result"><div class="request"><span>GET</span><code>/api/courses?id=nuxt</code><b>200 OK</b></div><pre>{ &quot;id&quot;: &quot;nuxt&quot;, &quot;title&quot;: &quot;Nuxt API&quot;, &quot;status&quot;: &quot;published&quot; }</pre></main>`;
    case "NUXTJS:SSR 안전한 브라우저 API":
      return `<main class="example-result"><h1>브라우저 너비</h1><p><output data-viewport>확인 중</output></p></main>`;
    case "NUXTJS:공개 설정과 비밀 설정":
      return `<main class="example-result"><h1>공개 Runtime Config</h1><p>브라우저에서 읽을 수 있는 키: 설정 없음</p><p>비밀 설정은 서버에서만 사용합니다.</p></main>`;
    case "NUXTJS:오류·빈 결과·재시도 UI":
      return `<main class="example-result"><section data-retry-error><p role="alert">불러오지 못했습니다.</p><button type="button" data-retry>다시 시도</button></section><ul data-list hidden></ul></main>`;
    case "NUXTJS:SSR 학습 대시보드":
      return `<main class="example-result"><h1>학습 대시보드</h1><p>완료 1/2</p><ul><li><b>Nuxt</b> 12/18</li><li><b>Vue</b> 18/18</li></ul></main>`;
    case "REACT:운영 오류 상태와 복구":
      return `<main class="example-result"><h1>강좌 조회 실패</h1><p role="alert">잠시 후 다시 시도해주세요.</p><button type="button" data-message="다시 요청했습니다">다시 시도</button><small>문의 코드 req-20260805</small><p data-status aria-live="polite"></p></main>`;
    case "VUE:큰 데이터의 반응성 비용":
      return `<main class="example-result"><button type="button" data-large-list>추가</button><p><output data-total>2000</output>개</p><ul data-list><li>강좌 0</li><li>강좌 1</li><li>강좌 2</li><li>강좌 3</li><li>강좌 4</li></ul></main>`;
    case "NUXTJS:NuxtErrorBoundary 오류 격리":
      return `<main class="example-result"><button type="button" data-break>오류 발생</button><section data-widget><p>정상 위젯</p></section></main>`;
    case "NUXTJS:ClientOnly 브라우저 기능":
      return `<main class="example-result"><h1>브라우저 정보</h1><p>viewport <output data-viewport>확인 중</output></p></main>`;
    case "NUXTJS:데이터 변환 계약 테스트":
      return `<main class="example-result"><h1>DTO 변환 테스트</h1><ul><li>PASS 절반</li><li>PASS 0 거절</li></ul></main>`;
    case "NUXTJS:Nitro 배포 요청 정보":
      return `<main class="example-result"><h1>Nitro 요청 정보</h1><p>현재 host hohyeon.dev</p><p>안전한 기준 origin https://hohyeon.dev</p></main>`;
    default:
      return "";
  }
}

function staticPreview(track: FrameworkTrack, source: string, title: string) {
  const { heading: sourceHeading, values } = visibleSourceText(source);
  const buttons = buttonLabels(source);
  if (track === "NESTJS") {
    const example = nestPreviewExamples[title];
    const controller = source.match(/@Controller\((?:"([^"]*)"|'([^']*)')?\)/);
    const controllerPath = controller?.slice(1).find(Boolean) ?? "";
    const controllerIndex = controller?.index ?? 0;
    const controllerSource = source.slice(controllerIndex);
    const preferredDecorator = /등록|DTO|Idempotency/.test(title) ? "Post" : null;
    const methodPattern = preferredDecorator
      ? new RegExp(`@(${preferredDecorator})\\((?:"([^"]*)"|'([^']*)')?\\)`)
      : /@(Get|Post|Put|Patch|Delete)\((?:"([^"]*)"|'([^']*)')?\)/;
    const methodMatch = controllerSource.match(methodPattern) ?? source.match(methodPattern);
    const method = example?.method ?? methodMatch?.[1]?.toUpperCase() ?? "GET";
    const methodPath = methodMatch?.slice(2).find(Boolean) ?? "";
    const route = example?.route ?? [controllerPath, methodPath].filter(Boolean).join("/");
    const statusCode = example?.statusCode ?? (title === "Exception Filter" ? 500 : method === "POST" ? 201 : 200);
    const statusText = statusCode === 201 ? "Created" : statusCode === 500 ? "Internal Server Error" : "OK";
    const payload = { statusCode, lesson: title, result: example?.result ?? values[0] ?? "요청이 정상적으로 처리되었습니다." };
    return `<main class="api-result"><div class="request"><span>${method}</span><code>/${escapeHtml(route)}</code><b>${statusCode} ${statusText}</b></div><pre>${escapeHtml(JSON.stringify(payload, null, 2))}</pre></main>`;
  }

  const heading = sourceHeading ?? title;
  const rest = values.filter((text) => text !== heading && !buttons.includes(text)).slice(0, 6);
  const hasList = /<(?:ul|ol)\b/.test(source);
  const body = hasList
    ? `<ul>${rest.map((text) => `<li>${escapeHtml(text)}</li>`).join("")}</ul>`
    : rest.map((text) => `<p>${escapeHtml(text)}</p>`).join("");
  const controls = buttons.map((label) => `<button type="button" data-message="‘${escapeHtml(label)}’ 동작을 확인했습니다">${escapeHtml(label)}</button>`).join("");
  return `<main class="example-result"><span class="framework-label">${escapeHtml(track)}</span><h1>${escapeHtml(heading)}</h1>${body}${controls}<p data-status aria-live="polite"></p></main>`;
}

export function createFrameworkPreviewFragment(track: FrameworkTrack, source: string, title: string, description: string) {
  void description;
  return interactivePreview(track, title) || staticPreview(track, source, title);
}

const previewScript = `
const root=document.querySelector('.example-result');
if(root){
  const value=()=>root.querySelector('[data-value]');
  const updateTotals=()=>{const list=root.querySelector('[data-list]');const total=root.querySelector('[data-total]');if(list&&total)total.textContent=String(list.children.length);const done=root.querySelector('[data-completed]');if(done)done.textContent=String(root.querySelectorAll('[data-task]:checked').length)};
  const submitPreviewForm=form=>{const input=form.querySelector('input');if(!input)return;const text=input.value.trim();const min=Number(form.dataset.minlength||1);const status=root.querySelector('[data-status]');if(form.matches('[data-task-form]')&&text){const li=document.createElement('li');const label=document.createElement('label');const box=document.createElement('input');box.type='checkbox';box.dataset.task='';label.append(box,document.createTextNode(text));li.append(label);root.querySelector('[data-list]')?.append(li);input.value='';updateTotals();return}if(status)status.textContent=text.length>=min?(form.matches('[data-save-form]')?'저장: '+text:'저장했습니다'):(min===2?'두 글자 이상 입력하세요':'입력값을 확인해주세요')};
  root.querySelectorAll('[data-clock]').forEach(output=>setInterval(()=>{output.textContent=String(Number(output.textContent)+1)},Number(output.dataset.clock)));
  root.querySelectorAll('[data-viewport]').forEach(output=>{const update=()=>{output.textContent=innerWidth+'px'};update();addEventListener('resize',update)});
  if(root.dataset.delayedResult){setTimeout(()=>{const status=root.querySelector('[data-status]');if(!status)return;const parts=root.dataset.delayedResult.split('|');if(parts.length===1){status.textContent=parts[0];return}const section=document.createElement('section');const heading=document.createElement('h1');const paragraph=document.createElement('p');heading.textContent=parts[0];paragraph.textContent=parts[1];section.append(heading,paragraph);status.replaceWith(section)},300)}
  let previousWatchValue='';
  root.addEventListener('input',event=>{const input=event.target;if(!(input instanceof HTMLInputElement))return;if(input.matches('[data-range]')){const output=root.querySelector('[data-range-output]');const status=root.querySelector('[data-range-status]');if(output)output.textContent=input.value;if(status)status.textContent=input.value==='100'?'완료':'학습 중'}if(input.matches('[data-course-filter]')){const items=Array.from({length:3000},(_,id)=>'강좌 '+id).filter(title=>title.includes(input.value));const total=root.querySelector('[data-total]');const list=root.querySelector('[data-list]');if(total)total.textContent=String(items.length);if(list){list.replaceChildren(...items.slice(0,5).map(title=>{const item=document.createElement('li');item.textContent=title;return item}))}}if(input.matches('[data-watch-query]')){const current=input.value||'빈 값';const summary=root.querySelector('[data-watch-summary]');const list=root.querySelector('[data-list]');if(summary)summary.textContent='현재 검색어: '+current;if(list){const item=document.createElement('li');item.textContent=(previousWatchValue||'빈 값')+' → '+current;list.append(item)}previousWatchValue=input.value}if(input.matches('[data-head-input]')){const title=input.value;const heading=root.querySelector('[data-head-title]');const documentTitle=root.querySelector('[data-head-document]');if(heading)heading.textContent=title;if(documentTitle)documentTitle.textContent=title+' | hohyeon.dev'}const form=input.closest('[data-valid-form]');if(form){const min=Number(form.dataset.minlength||2);const valid=input.value.trim().length>=min;const error=form.querySelector('[data-error]');if(error)error.hidden=input.value.length===0||valid;const button=form.querySelector('button');if(button)button.disabled=!valid}if(input.matches('[data-validate-name]')){const valid=input.value.length>=2;const error=root.querySelector('[data-error]');if(error)error.hidden=input.value.length===0||valid;const button=root.querySelector('[data-register]');if(button)button.disabled=!valid}});
  root.addEventListener('change',updateTotals);
  root.addEventListener('submit',event=>{event.preventDefault();submitPreviewForm(event.target)});
  root.addEventListener('keydown',event=>{if(event.key==='Enter'&&event.target instanceof HTMLInputElement){const form=event.target.closest('form');if(form){event.preventDefault();submitPreviewForm(form)}}});
  root.addEventListener('click',event=>{const button=event.target.closest('button');if(!button)return;const form=button.closest('form');if(form){event.preventDefault();submitPreviewForm(form)}if(button.dataset.step){const output=value();if(output){const current=Number(output.dataset.value||output.textContent||0);const max=Number(button.dataset.max||output.dataset.max||Infinity);const next=Math.min(max,current+Number(button.dataset.step));output.dataset.value=String(next);output.textContent=output.dataset.percent?String(Math.round(next/Number(output.dataset.percent)*100)):String(next)}}if(button.matches('[data-reset]')){const output=value();if(output){const initial=output.dataset.initial||'0';output.dataset.value=initial;output.textContent=initial}}if(button.dataset.message){const status=root.querySelector('[data-status]');if(status)status.textContent=button.dataset.message}if(button.matches('[data-theme]')){const status=root.querySelector('[data-status]');if(status)status.textContent=status.textContent==='light'?'dark':'light'}if(button.dataset.route){const status=root.querySelector('[data-status]');if(status)status.textContent=button.dataset.route}if(button.dataset.addItem){const list=root.querySelector('[data-list]');if(list){const li=document.createElement('li');li.textContent=button.dataset.addItem;list.append(li);updateTotals()}}if(button.matches('[data-large-list]')){const total=root.querySelector('[data-total]');if(total)total.textContent=String(Number(total.textContent)+1)}if(button.matches('[data-fetch]')){button.disabled=true;button.textContent='처리 중...';setTimeout(()=>{button.disabled=false;button.textContent='요청 실행';const status=root.querySelector('[data-status]');if(status){status.hidden=false;status.textContent=JSON.stringify({saved:true},null,2)}},250)}if(button.matches('[data-retry]')){root.querySelector('[data-retry-error]')?.setAttribute('hidden','');const list=root.querySelector('[data-list]');if(list){list.hidden=false;list.innerHTML='<li>Nuxt</li>'}}if(button.matches('[data-break]')){const widget=root.querySelector('[data-widget]');if(widget)widget.innerHTML='<p role="alert">위젯 오류</p><button type="button" data-recover>복구</button>'}if(button.matches('[data-recover]')){const widget=root.querySelector('[data-widget]');if(widget)widget.innerHTML='<p>정상 위젯</p>'}});
  updateTotals();
}`;

export function frameworkPreviewDocument(track: FrameworkTrack, source: string, title: string, description: string, previewHtml: string) {
  const stored = previewHtml.trim();
  const wasGeneratedByOldPreview = /^<main class="(?:framework-result|api-result)"/.test(stored);
  const content = !stored || wasGeneratedByOldPreview
    ? createFrameworkPreviewFragment(track, source, title, description)
    : stored;
  return `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data:;"><style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;padding:28px;background:#f4f7f5;color:#17231c;font:15px/1.65 system-ui,sans-serif}.example-result,.api-result{width:min(680px,100%);margin:auto;padding:24px;background:white;border:1px solid #d6dfd9}.framework-label{display:inline-block;margin-bottom:14px;color:#176b45;font-size:12px;font-weight:800}.example-result h1{margin:0 0 16px;font-size:28px;letter-spacing:0}.example-result p{margin:10px 0}.example-result ul{margin:14px 0;padding-left:22px}.example-result label{display:block;margin:10px 0 6px;font-weight:700}.example-result input:not([type=checkbox]){width:min(360px,100%);min-height:42px;padding:8px 10px;border:1px solid #aebbb3}.example-result button{min-height:42px;margin:8px 8px 8px 0;padding:8px 14px;border:0;border-radius:4px;background:#176b45;color:white;font:inherit;font-weight:800;cursor:pointer}.example-result button:disabled{cursor:not-allowed;opacity:.45}.example-result small{display:block;margin-top:12px;color:#617067}.example-result pre{padding:14px;overflow:auto;background:#17231c;color:#dff5e8}.example-result table{width:100%;border-collapse:collapse}.example-result th,.example-result td{padding:9px 10px;border:1px solid #cbd6cf;text-align:left}.example-result thead{background:#e8f3ed}.request{display:flex;align-items:center;gap:10px;margin-bottom:14px;padding:12px 14px;background:white;border:1px solid #d6dfd9}.request span{color:#176b45;font-weight:900}.request code{flex:1}.request b{font-size:12px}.api-result pre{margin:0;padding:20px;overflow:auto;background:#17231c;color:#dff5e8;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap}[hidden]{display:none!important}
</style></head><body>${content}<script>${previewScript}<\/script></body></html>`;
}
