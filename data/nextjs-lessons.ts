import { frameworkLessons, type FrameworkTopic } from "./framework-lesson-builder";

const topics = [
  {
    "group": "App Router 기초",
    "title": "App Router 페이지",
    "description": "app 디렉터리의 page 컴포넌트가 URL 화면이 되는 규칙을 배웁니다.",
    "explanation": "App Router에서 app/page.jsx는 루트 URL의 UI를 내보냅니다. 폴더가 URL segment가 되고 각 segment의 page 파일이 해당 경로의 공개 화면을 정의합니다.",
    "details": [
      "page는 default export가 필요하고 컴포넌트는 JSX를 반환해야 합니다.",
      "파일 기반 경로는 화면 구조와 URL 구조를 연결하므로 폴더 이름 변경이 공개 URL 변경인지 검토합니다."
    ],
    "mistake": "Pages Router의 pages 규칙과 App Router의 app 규칙을 한 경로에 섞어 사용하지 마세요.",
    "practice": "강좌 수와 담당자 정보를 추가하세요.",
    "code": "export default function Page(){\n  return <main><h1>Next.js 학습 대시보드</h1><p>app/page.jsx가 루트 화면을 만듭니다.</p></main>;\n}"
  },
  {
    "group": "App Router 기초",
    "title": "Server Component 기본값",
    "description": "서버에서 렌더되는 컴포넌트의 책임과 제약을 이해합니다.",
    "explanation": "App Router 컴포넌트는 기본적으로 Server Component입니다. 서버에서 데이터와 비밀 값에 가까이 접근하고 클라이언트로 보내는 JavaScript를 줄일 수 있습니다.",
    "details": [
      "Server Component에서는 useState, 이벤트 핸들러, window 같은 브라우저 API를 사용할 수 없습니다.",
      "DB와 외부 API 접근은 서버에 두되 반환 JSX와 Client Component props에 비밀 값을 포함하지 않습니다."
    ],
    "mistake": "서버에서 읽은 환경변수를 JSX에 출력하면 브라우저 응답으로 노출됩니다.",
    "practice": "서버에서 계산한 완료율을 표시하되 원본 배열은 클라이언트로 보내지 마세요.",
    "code": "function getServerSummary(){const records=[true,true,false];return {total:records.length,completed:records.filter(Boolean).length}}\nexport default function Page(){const summary=getServerSummary();return <main><h1>서버 요약</h1><p>{summary.completed}/{summary.total} 완료</p></main>}"
  },
  {
    "group": "App Router 기초",
    "title": "async Server Component",
    "description": "서버 컴포넌트에서 비동기 데이터를 기다려 렌더합니다.",
    "explanation": "Server Component는 async 함수가 될 수 있어 데이터 요청을 await한 뒤 JSX를 반환합니다. 요청을 데이터가 필요한 컴포넌트 가까이에 두면 경계가 분명해집니다.",
    "details": [
      "독립 요청은 Promise.all로 병렬화해 순차 waterfall을 줄입니다.",
      "오류, 빈 결과, 시간 제한과 재시도 정책을 데이터 계층에서 명시합니다."
    ],
    "mistake": "서로 독립된 요청을 차례로 await하면 전체 응답 시간이 합산됩니다.",
    "practice": "두 번째 독립 Promise를 추가해 Promise.all로 함께 기다리세요.",
    "code": "async function getCourse(){return Promise.resolve({title:\"Next.js 서버 렌더링\",lessons:18})}\nexport default async function Page(){const course=await getCourse();return <main><h1>{course.title}</h1><p>{course.lessons}개 강좌</p></main>}"
  },
  {
    "group": "App Router 기초",
    "title": "컴포넌트 구성과 서버 경계",
    "description": "서버 컴포넌트를 작은 책임으로 분리해 조합합니다.",
    "explanation": "Server Component도 일반 React 컴포넌트처럼 합성합니다. 데이터 조회, 업무 계산, 표시를 책임별 함수로 나누면 변경과 테스트 범위가 작아집니다.",
    "details": [
      "Client Component를 자식으로 사용할 수 있지만 서버 전용 모듈이 클라이언트 그래프로 넘어가지 않게 합니다.",
      "서버에서 만든 JSX를 children으로 Client Component에 전달하는 합성 패턴도 가능합니다."
    ],
    "mistake": "편의를 위해 페이지 전체에 use client를 붙이면 서버 전용 이점과 번들 절감이 사라집니다.",
    "practice": "Stats 컴포넌트를 추가해 완료율을 표시하세요.",
    "code": "function CourseHeader({title}){return <header><h1>{title}</h1></header>}\nfunction CourseList({items}){return <ul>{items.map(x=><li key={x.id}>{x.title}</li>)}</ul>}\nexport default function Page(){const items=[{id:1,title:\"라우팅\"},{id:2,title:\"캐시\"}];return <main><CourseHeader title=\"Next.js\"/><CourseList items={items}/></main>}"
  },
  {
    "group": "클라이언트 경계",
    "title": "Client Component 선언",
    "description": "상호작용이 필요한 파일에만 use client 경계를 둡니다.",
    "explanation": "파일 첫 줄의 use client는 해당 모듈과 하위 import를 클라이언트 그래프로 만듭니다. state, 이벤트, 브라우저 API가 필요한 가장 작은 경계에 둡니다.",
    "details": [
      "Server Component는 Client Component를 렌더할 수 있고 props는 직렬화 가능한 값이어야 합니다.",
      "서버 함수나 DB 연결 객체를 일반 props로 넘길 수 없습니다."
    ],
    "mistake": "layout 최상단을 Client Component로 만들면 많은 하위 코드가 브라우저 번들에 포함됩니다.",
    "practice": "감소 버튼을 추가하고 0 미만을 막으세요.",
    "code": "\"use client\";\nimport {useState} from \"react\";\nexport default function Page(){const [count,setCount]=useState(0);return <main><h1>완료 {count}개</h1><button onClick={()=>setCount(v=>v+1)}>완료 추가</button></main>}"
  },
  {
    "group": "클라이언트 경계",
    "title": "직렬화 가능한 props",
    "description": "서버에서 클라이언트 경계로 전달 가능한 데이터 형태를 이해합니다.",
    "explanation": "Client Component props는 네트워크 경계를 건널 수 있는 형태여야 합니다. 화면에 필요한 최소 문자열, 숫자, boolean, 배열과 일반 객체로 변환합니다.",
    "details": [
      "Date, ORM entity, Error처럼 의미가 손실될 수 있는 값은 명시적인 DTO로 변환합니다.",
      "큰 원본 데이터를 모두 보내지 말고 서버에서 집계·필터한 결과만 전달합니다."
    ],
    "mistake": "비밀 키나 내부 권한 정보를 props에 넣으면 브라우저에서 확인할 수 있습니다.",
    "practice": "createdAt ISO 문자열을 한국어 날짜로 표시하세요.",
    "code": "\"use client\";\nconst serverDto={id:\"course-1\",title:\"Next.js\",createdAt:\"2026-08-05T00:00:00.000Z\"};\nexport default function Page(){return <main><h1>{serverDto.title}</h1><p>ID {serverDto.id}</p><time dateTime={serverDto.createdAt}>{new Date(serverDto.createdAt).toLocaleDateString(\"ko-KR\")}</time></main>}"
  },
  {
    "group": "탐색과 URL",
    "title": "Link를 이용한 탐색",
    "description": "문서 탐색 의미를 유지하며 클라이언트 전환 최적화를 사용합니다.",
    "explanation": "next/link의 Link는 실제 anchor를 렌더하고 내부 경로를 미리 가져와 빠르게 전환할 수 있습니다. 이동은 button이 아니라 링크 의미를 사용합니다.",
    "details": [
      "현재 페이지, 새 탭, 외부 URL의 보안 속성을 목적에 맞게 구분합니다.",
      "대량 목록의 prefetch 비용은 실제 탐색 가능성과 트래픽을 보고 조절합니다."
    ],
    "mistake": "onClick과 router.push만 사용해 새 탭 열기와 링크 주소 확인 기능을 잃지 마세요.",
    "practice": "query가 포함된 학습 링크를 하나 더 추가하세요.",
    "code": "import Link from \"next/link\";\nexport default function Page(){return <main><h1>학습 메뉴</h1><nav aria-label=\"강좌\"><Link href=\"/\">홈 새로 보기</Link> <a href=\"https://nextjs.org/docs\" target=\"_blank\" rel=\"noreferrer\">공식 문서</a></nav></main>}"
  },
  {
    "group": "탐색과 URL",
    "title": "useSearchParams로 URL 상태 읽기",
    "description": "검색 조건을 URL query와 동기화해 공유 가능한 화면을 만듭니다.",
    "explanation": "useSearchParams는 Client Component에서 현재 query를 읽습니다. URL은 검색, 필터, 페이지처럼 새로고침과 공유 뒤에도 유지되어야 하는 상태에 적합합니다.",
    "details": [
      "값이 없거나 여러 개거나 잘못된 타입인 경우 기본값과 허용 범위를 검증합니다.",
      "query 갱신은 기존 parameter를 보존할지 명시하고 사용자 입력을 URL에 넣기 전 민감정보 여부를 확인합니다."
    ],
    "mistake": "비밀번호와 토큰을 URL에 넣으면 기록, 로그, referrer에 남을 수 있습니다.",
    "practice": "level query를 읽고 허용되지 않은 값은 all로 처리하세요.",
    "code": "\"use client\";\nimport {Suspense} from \"react\";\nimport {useSearchParams} from \"next/navigation\";\nfunction Filter(){const params=useSearchParams();const query=params.get(\"q\")??\"\";return <p>검색어: {query||\"전체\"}</p>}\nexport default function Page(){return <main><h1>URL 검색 상태</h1><Suspense fallback={<p>준비 중...</p>}><Filter/></Suspense></main>}"
  },
  {
    "group": "데이터와 스트리밍",
    "title": "Suspense 스트리밍 경계",
    "description": "느린 서버 영역을 fallback과 함께 독립적으로 스트리밍합니다.",
    "explanation": "Suspense는 자식이 준비될 때까지 fallback을 먼저 보내고 완료된 내용을 이어서 표시합니다. 중요한 상단 UI를 느린 데이터와 분리할 수 있습니다.",
    "details": [
      "경계를 너무 잘게 나누면 화면이 산만해지고 너무 크게 두면 빠른 콘텐츠도 기다립니다.",
      "fallback은 최종 영역과 크기와 의미가 비슷해야 레이아웃 이동을 줄입니다."
    ],
    "mistake": "Suspense가 모든 데이터 오류를 처리하지는 않습니다. 오류 경계와 데이터 실패 정책이 별도로 필요합니다.",
    "practice": "두 번째 느린 섹션을 다른 Suspense 경계로 추가하세요.",
    "code": "import {Suspense} from \"react\";\nasync function SlowSummary(){await new Promise(r=>setTimeout(r,600));return <p>서버 집계: 완료율 72%</p>}\nexport default function Page(){return <main><h1>대시보드</h1><Suspense fallback={<p>집계 중...</p>}><SlowSummary/></Suspense></main>}"
  },
  {
    "group": "데이터와 스트리밍",
    "title": "병렬 데이터 요청",
    "description": "독립 서버 요청을 동시에 시작해 waterfall을 줄입니다.",
    "explanation": "서로 의존하지 않는 데이터는 Promise를 먼저 만들고 Promise.all로 함께 기다립니다. 총 대기 시간이 각 요청의 합이 아니라 가장 느린 요청에 가까워집니다.",
    "details": [
      "하나의 실패가 전체를 막아야 하는지 부분 결과를 보여줄지 제품 요구에 맞게 결정합니다.",
      "중복되는 동일 요청은 Next와 React의 캐시 동작 및 데이터 소스 특성을 확인합니다."
    ],
    "mistake": "두 번째 요청이 첫 번째 결과를 쓰지 않는데도 순차 await하지 마세요.",
    "practice": "공지 Promise를 추가하고 세 결과를 병렬로 표시하세요.",
    "code": "async function getCourse(){await new Promise(r=>setTimeout(r,300));return \"Next.js\"}\nasync function getProgress(){await new Promise(r=>setTimeout(r,400));return 68}\nexport default async function Page(){const [course,progress]=await Promise.all([getCourse(),getProgress()]);return <main><h1>{course}</h1><p>진도 {progress}%</p></main>}"
  },
  {
    "group": "변경과 폼",
    "title": "Server Action 폼",
    "description": "form action으로 서버 변경 명령과 입력 검증 경계를 만듭니다.",
    "explanation": "Server Action은 use server 지시어가 있는 비동기 함수이며 form의 action으로 전달할 수 있습니다. FormData를 읽고 서버에서 인증·인가·검증한 뒤 변경합니다.",
    "details": [
      "클라이언트 검증은 UX이고 보안 경계는 서버 검증입니다.",
      "성공 뒤 revalidatePath 또는 redirect를 사용할 때 갱신 범위와 중복 제출을 설계합니다."
    ],
    "mistake": "숨겨진 input 값과 사용자 id를 신뢰해 권한 검사를 생략하지 마세요.",
    "practice": "title이 3자 미만이면 구체적인 오류를 반환하도록 바꾸세요.",
    "code": "export default function Page(){\n  async function createCourse(formData){\"use server\";const title=String(formData.get(\"title\")??\"\").trim();if(title.length<2)throw new Error(\"제목은 두 글자 이상이어야 합니다.\");console.log(\"등록\",title)}\n  return <main><h1>강좌 등록</h1><form action={createCourse}><label>제목 <input name=\"title\" required/></label><button>등록</button></form></main>;\n}"
  },
  {
    "group": "변경과 폼",
    "title": "useActionState 제출 상태",
    "description": "Server Action 결과와 pending 상태를 사용자에게 전달합니다.",
    "explanation": "useActionState는 action의 이전 결과와 FormData를 받아 새 상태를 반환하고 pending 여부를 제공합니다. 필드 오류와 성공 메시지를 서버 검증 결과에서 표시할 수 있습니다.",
    "details": [
      "반환 상태는 직렬화 가능하고 사용자에게 공개해도 되는 정보만 포함합니다.",
      "pending 동안 중복 제출을 막되 진행 상태를 텍스트로도 알립니다."
    ],
    "mistake": "서버 예외의 내부 메시지와 스택을 그대로 사용자에게 반환하지 마세요.",
    "practice": "성공 상태와 입력별 오류 객체를 구분하세요.",
    "code": "\"use client\";\nimport {useActionState} from \"react\";\nasync function save(previous,formData){await new Promise(r=>setTimeout(r,300));const title=String(formData.get(\"title\")??\"\").trim();return title.length>=2?{message:\"저장했습니다\"}:{message:\"두 글자 이상 입력하세요\"}}\nexport default function Page(){const [state,action,pending]=useActionState(save,{message:\"\"});return <main><form action={action}><input name=\"title\" aria-label=\"제목\"/><button disabled={pending}>{pending?\"저장 중...\":\"저장\"}</button></form><p aria-live=\"polite\">{state.message}</p></main>}"
  },
  {
    "group": "응답과 오류",
    "title": "Route Handler 응답 계약",
    "description": "HTTP method 함수가 반환할 Response 계약을 이해합니다.",
    "explanation": "실제 Route Handler는 app/api/.../route.ts에서 GET, POST 같은 이름으로 Response를 반환합니다. 예제는 같은 GET 함수를 페이지에서 호출해 status, header, JSON body 계약을 직접 확인합니다.",
    "details": [
      "입력을 검증하고 인증·인가 실패, 찾을 수 없음, 충돌과 서버 오류 상태를 구분합니다.",
      "내부 예외와 비밀 정보를 JSON 응답에 그대로 포함하지 않습니다."
    ],
    "mistake": "모든 결과를 HTTP 200으로 반환하면 클라이언트와 관측 도구가 실패를 구분하기 어렵습니다.",
    "practice": "id가 없을 때 400 Response를 반환하도록 GET에 입력을 추가하세요.",
    "code": "async function GET(){return Response.json({items:[{id:1,title:\"Next.js\"}]},{status:200,headers:{\"cache-control\":\"no-store\"}})}\nexport default async function Page(){const response=await GET();const data=await response.json();return <main><h1>응답 상태 {response.status}</h1><p>{data.items[0].title}</p><code>{response.headers.get(\"cache-control\")}</code></main>}"
  },
  {
    "group": "응답과 오류",
    "title": "notFound 경계",
    "description": "데이터 부재를 정상적인 404 경로로 전환합니다.",
    "explanation": "notFound()는 현재 route segment 렌더를 중단하고 가장 가까운 not-found UI를 사용합니다. 권한 거부와 서버 오류를 404로 뭉개지 않고 의미를 구분합니다.",
    "details": [
      "동적 리소스 조회 결과가 없을 때 사용하며 실제 not-found.jsx에서 복구 탐색을 제공합니다.",
      "검색엔진과 캐시가 올바르게 이해하도록 상태 의미를 보존합니다."
    ],
    "mistake": "예상하지 못한 DB 장애까지 notFound로 바꾸면 운영 장애가 숨겨집니다.",
    "practice": "course를 null로 바꿔 Next.js 기본 404 결과를 확인한 뒤 다시 복구하세요.",
    "code": "import {notFound} from \"next/navigation\";\nasync function findCourse(){return {id:\"next\",title:\"Next.js 실무\"}}\nexport default async function Page(){const course=await findCourse();if(!course)notFound();return <main><h1>{course.title}</h1><p>ID {course.id}</p></main>}"
  },
  {
    "group": "응답과 오류",
    "title": "예상 가능한 오류 모델링",
    "description": "업무 실패를 데이터로 다루고 예상 밖 오류와 구분합니다.",
    "explanation": "검증 실패와 재고 부족처럼 예상 가능한 결과는 명시적인 성공·실패 union으로 반환할 수 있습니다. 시스템 오류는 오류 경계와 관측으로 전달합니다.",
    "details": [
      "사용자 메시지와 내부 로그 정보를 분리하고 안정적인 오류 code를 계약에 포함합니다.",
      "catch로 모든 오류를 성공값으로 바꾸면 모니터링과 재시도 판단이 어려워집니다."
    ],
    "mistake": "오류 문자열을 화면 여러 곳에서 비교하지 말고 안정적인 code와 타입을 사용하세요.",
    "practice": "FORBIDDEN 실패 사례와 안내 문구를 추가하세요.",
    "code": "function enroll(capacity,current){if(current>=capacity)return {ok:false,code:\"FULL\",message:\"정원이 찼습니다.\"};return {ok:true,remaining:capacity-current-1}}\nexport default function Page(){const result=enroll(20,20);return <main><h1>수강 신청</h1>{result.ok?<p>남은 자리 {result.remaining}</p>:<p role=\"alert\">{result.message} ({result.code})</p>}</main>}"
  },
  {
    "group": "보안과 성능",
    "title": "서버 권한 검사",
    "description": "UI 숨김과 별개로 서버 작업 경계에서 권한을 확인합니다.",
    "explanation": "Server Component, Server Action, Route Handler에서 실제 세션과 대상 리소스를 기준으로 권한을 검사합니다. 버튼을 숨기는 것은 UX일 뿐 보안 통제가 아닙니다.",
    "details": [
      "인증은 사용자 식별, 인가는 해당 작업 허용 여부이며 둘을 분리합니다.",
      "조직 id 같은 범위 조건을 DB 조회에도 포함해 다른 테넌트 데이터가 조회되지 않게 합니다."
    ],
    "mistake": "클라이언트가 보낸 role과 ownerId를 신뢰하지 마세요.",
    "practice": "member가 publish를 요청하면 FORBIDDEN을 반환하도록 정책을 추가하세요.",
    "code": "function canEdit(user,course){return user.role===\"admin\"||course.ownerId===user.id}\nexport default function Page(){const user={id:7,role:\"member\"};const course={ownerId:7,title:\"Next.js\"};const allowed=canEdit(user,course);return <main><h1>{course.title}</h1><p>{allowed?\"편집 가능\":\"읽기 전용\"}</p>{allowed&&<button>편집</button>}</main>}"
  },
  {
    "group": "보안과 성능",
    "title": "캐시 정책 판단",
    "description": "데이터 신선도와 비용에 맞는 캐시 계약을 모델링합니다.",
    "explanation": "정적 문서, 사용자별 화면, 자주 바뀌는 재고는 같은 캐시 정책을 쓰지 않습니다. Next 설정 전에 데이터의 공유 범위, 허용 지연, 무효화 사건을 정의합니다.",
    "details": [
      "개인화 응답을 공용 캐시에 저장하지 않도록 cookie와 authorization 의존성을 확인합니다.",
      "시간 기반 재검증과 사건 기반 무효화를 함께 설계하고 운영에서 hit ratio와 오래된 데이터 위험을 측정합니다."
    ],
    "mistake": "성능을 위해 모든 데이터를 캐시하거나 최신성을 위해 전부 no-store로 만들지 마세요.",
    "practice": "공지와 사용자 알림에 서로 다른 정책을 추가하세요.",
    "code": "const policies=[{data:\"공개 강좌\",scope:\"public\",revalidate:300},{data:\"내 프로필\",scope:\"private\",revalidate:0},{data:\"재고\",scope:\"event-invalidated\",revalidate:30}];\nexport default function Page(){return <main><h1>캐시 정책</h1><table><thead><tr><th>데이터</th><th>범위</th><th>초</th></tr></thead><tbody>{policies.map(p=><tr key={p.data}><td>{p.data}</td><td>{p.scope}</td><td>{p.revalidate}</td></tr>)}</tbody></table></main>}"
  },
  {
    "group": "실무 프로젝트",
    "title": "서버 렌더링 학습 대시보드",
    "description": "서버 조회·업무 계산·상태별 UI를 하나의 페이지로 통합합니다.",
    "explanation": "서버에서 병렬로 데이터를 읽고 화면에 필요한 DTO와 파생값을 만든 뒤 상태별 UI를 렌더합니다. 클라이언트 JavaScript가 필요 없는 부분은 서버에 유지합니다.",
    "details": [
      "실제 배포에서는 데이터 계층, 권한 정책, 관측, 캐시 무효화와 오류 경계를 별도 모듈로 분리합니다.",
      "목록이 커지면 안정적인 정렬과 cursor pagination을 사용하고 전체 원본을 브라우저로 보내지 않습니다."
    ],
    "mistake": "페이지 파일 하나에 DB 쿼리, 권한, 변환, UI 세부 구현을 모두 누적하지 마세요.",
    "practice": "마감 임박 강좌 표시와 빈 목록 상태를 추가하세요.",
    "code": "async function getUser(){return {id:1,name:\"민수\"}}\nasync function getCourses(){return [{id:\"next\",title:\"Next.js\",done:12,total:18},{id:\"react\",title:\"React\",done:18,total:18}]}\nexport default async function Page(){const [user,courses]=await Promise.all([getUser(),getCourses()]);const completed=courses.filter(c=>c.done===c.total).length;return <main><h1>{user.name}님의 대시보드</h1><p>완료 {completed}/{courses.length}</p><ul>{courses.map(c=><li key={c.id}><b>{c.title}</b> {c.done}/{c.total}</li>)}</ul></main>}"
  }
] satisfies FrameworkTopic[];

export const nextLessons = frameworkLessons("NEXTJS", topics);

