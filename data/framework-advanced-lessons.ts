import { frameworkLessons, type FrameworkTopic } from "./framework-lesson-builder";

const rows = [
  {
    "track": "REACT",
    "group": "실무 React",
    "title": "Error Boundary로 오류 격리",
    "description": "자식 렌더링 오류를 기능 단위로 격리하고 대체 UI를 제공합니다.",
    "explanation": "Error Boundary는 자식 트리의 렌더와 생명주기 오류를 잡습니다. 이벤트와 비동기 callback 오류는 별도 처리해야 합니다.",
    "details": [
      "전체 앱 하나보다 복구 가능한 기능 경계에 배치합니다.",
      "사용자 안내와 내부 오류 관측 정보를 분리합니다."
    ],
    "mistake": "오류를 빈 화면으로 숨기면 사용자 복구와 장애 발견이 모두 어렵습니다.",
    "practice": "다시 시도 버튼으로 경계 상태를 초기화하세요.",
    "code": "import React from \"react\";\nclass Boundary extends React.Component{state={failed:false};static getDerivedStateFromError(){return{failed:true}}render(){return this.state.failed?<p role=\"alert\">위젯 오류</p>:this.props.children}}\nfunction Widget(){throw new Error(\"렌더 실패\")}\nexport default function App(){return <main><h1>대시보드</h1><Boundary><Widget/></Boundary><p>다른 기능은 유지됩니다.</p></main>}"
  },
  {
    "track": "REACT",
    "group": "실무 React",
    "title": "측정 기반 메모이제이션",
    "description": "useMemo를 실제로 비용이 큰 파생 계산에만 적용합니다.",
    "explanation": "useMemo는 dependency가 같을 때 계산 결과를 재사용합니다. 정확성을 위한 장치가 아니라 측정된 렌더 병목을 줄이는 최적화입니다.",
    "details": [
      "Profiler로 빈도와 비용을 먼저 측정합니다.",
      "모든 객체와 함수를 메모하면 복잡성과 메모리 비용이 늘어납니다."
    ],
    "mistake": "useMemo가 없으면 틀리는 코드는 상태나 의존성 설계를 먼저 고쳐야 합니다.",
    "practice": "목록 크기를 늘리고 검색 반응을 비교하세요.",
    "code": "import {useMemo,useState} from \"react\";\nconst items=Array.from({length:3000},(_,id)=>({id,title:\"강좌 \"+id}));\nexport default function App(){const [query,setQuery]=useState(\"\");const visible=useMemo(()=>items.filter(x=>x.title.includes(query)),[query]);return <main><input value={query} onChange={e=>setQuery(e.target.value)}/><p>{visible.length}개</p><ul>{visible.slice(0,5).map(x=><li key={x.id}>{x.title}</li>)}</ul></main>}"
  },
  {
    "track": "REACT",
    "group": "실무 React",
    "title": "상태 로직 경계값 테스트",
    "description": "reducer의 정상·경계·알 수 없는 action을 자동 검증합니다.",
    "explanation": "UI에서 분리한 순수 reducer는 DOM 없이 입력과 결과를 검증할 수 있습니다. 실제 프로젝트에서는 Vitest나 Jest에서 같은 사례를 실행합니다.",
    "details": [
      "구현 호출 횟수보다 사용자가 기대하는 상태 전이를 검사합니다.",
      "초기값, 빈 목록, 중복과 허용되지 않은 action을 포함합니다."
    ],
    "mistake": "정상 사례 하나만 테스트하면 경계 규칙 회귀를 놓칩니다.",
    "practice": "remove action 테스트와 원본 불변성 검사를 추가하세요.",
    "code": "function reducer(state,action){if(action.type===\"add\")return [...state,action.value];if(action.type===\"clear\")return [];throw new Error(\"unknown action\")}\nconst tests=[()=>reducer([], {type:\"add\",value:\"React\"}).length===1,()=>reducer([\"A\"],{type:\"clear\"}).length===0];\nexport default function App(){const results=tests.map((test,index)=>({name:\"case \"+(index+1),passed:test()}));return <main><h1>Reducer 테스트</h1><ul>{results.map(x=><li key={x.name}>{x.passed?\"PASS\":\"FAIL\"} {x.name}</li>)}</ul></main>}"
  },
  {
    "track": "REACT",
    "group": "실무 React",
    "title": "운영 오류 상태와 복구",
    "description": "요청 실패를 사용자 복구 행동과 관측 가능한 오류 코드로 모델링합니다.",
    "explanation": "운영 UI는 내부 stack 대신 안정적인 오류 code와 다시 시도 행동을 제공합니다. 로그에는 release와 요청 맥락을 개인정보 없이 연결합니다.",
    "details": [
      "같은 오류를 여러 계층에서 중복 보고하지 않습니다.",
      "오프라인, 권한, 검증, 서버 장애를 서로 다른 사용자 행동으로 연결합니다."
    ],
    "mistake": "catch에서 오류를 삼키고 빈 목록을 보여주면 장애가 데이터 없음으로 보입니다.",
    "practice": "OFFLINE과 FORBIDDEN 상태에 서로 다른 안내를 추가하세요.",
    "code": "const failure={code:\"TEMPORARY\",requestId:\"req-20260805\",message:\"잠시 후 다시 시도해주세요.\"};\nexport default function App(){return <main><h1>강좌 조회 실패</h1><p role=\"alert\">{failure.message}</p><button onClick={()=>location.reload()}>다시 시도</button><small>문의 코드 {failure.requestId}</small></main>}"
  },
  {
    "track": "VUE",
    "group": "실무 Vue",
    "title": "onErrorCaptured 오류 격리",
    "description": "하위 컴포넌트 오류를 가까운 상위 경계에서 관찰합니다.",
    "explanation": "onErrorCaptured는 자식에서 전파된 오류와 컴포넌트 정보를 받습니다. false를 반환하면 추가 전파를 멈출 수 있지만 복구 UI 상태도 함께 설계해야 합니다.",
    "details": [
      "전역 errorHandler와 기능 경계의 책임을 나눕니다.",
      "내부 stack과 민감 데이터는 사용자 화면에 노출하지 않습니다."
    ],
    "mistake": "모든 오류를 조용히 false로 막으면 운영 관측이 사라집니다.",
    "practice": "다시 시도할 때 자식을 새 key로 재마운트하세요.",
    "code": "<script setup>\nimport {defineComponent,h,onErrorCaptured,ref} from \"vue\"\nconst failed=ref(false)\nonErrorCaptured(()=>{failed.value=true;return false})\nconst Broken=defineComponent(()=>()=>{throw new Error(\"렌더 실패\")})\n</script>\n<template><main><h1>기능 경계</h1><p v-if=\"failed\" role=\"alert\">위젯을 표시하지 못했습니다.</p><Broken v-else/><p>다른 영역은 유지됩니다.</p></main></template>"
  },
  {
    "track": "VUE",
    "group": "실무 Vue",
    "title": "큰 데이터의 반응성 비용",
    "description": "shallowRef로 큰 외부 데이터의 깊은 추적을 피합니다.",
    "explanation": "shallowRef는 .value 교체만 추적하고 중첩 객체를 깊게 반응형으로 만들지 않습니다. 불변 데이터나 외부 라이브러리 객체에 적합합니다.",
    "details": [
      "중첩 값을 바꾼 뒤 화면을 갱신하려면 새 최상위 값을 할당합니다.",
      "먼저 성능을 측정하고 일반 ref로 충분한 데이터에 조기 최적화하지 않습니다."
    ],
    "mistake": "shallowRef 내부 배열을 push만 하고 갱신을 기대하지 마세요.",
    "practice": "새 배열 교체로 항목을 추가하세요.",
    "code": "<script setup>\nimport {shallowRef} from \"vue\"\nconst records=shallowRef(Array.from({length:2000},(_,id)=>({id,title:\"강좌 \"+id})))\nfunction add(){records.value=[...records.value,{id:records.value.length,title:\"새 강좌\"}]}\n</script>\n<template><main><button @click=\"add\">추가</button><p>{{ records.length }}개</p><ul><li v-for=\"item in records.slice(0,5)\" :key=\"item.id\">{{ item.title }}</li></ul></main></template>"
  },
  {
    "track": "VUE",
    "group": "실무 Vue",
    "title": "composable 계약 테스트",
    "description": "UI 없이 composable의 상태 전이를 경계값으로 검증합니다.",
    "explanation": "composable이 브라우저 생명주기에 의존하지 않으면 ref 반환값과 action 결과를 직접 테스트할 수 있습니다. 실제 프로젝트에서는 Vitest에서 자동 실행합니다.",
    "details": [
      "초기값, 여러 호출의 독립성, reset과 최대값을 검사합니다.",
      "시간과 네트워크는 주입하거나 가짜 구현으로 통제합니다."
    ],
    "mistake": "컴포넌트 내부 구현 세부를 검사하면 리팩터링에 취약합니다.",
    "practice": "최대값에서 더 증가하지 않는 테스트를 추가하세요.",
    "code": "<script setup>\nimport {ref} from \"vue\"\nfunction useProgress(initial=0){const value=ref(initial);return{value,complete:()=>value.value=Math.min(100,value.value+10),reset:()=>value.value=initial}}\nconst progress=useProgress(20);progress.complete()\nconst results=[{name:\"10 증가\",passed:progress.value.value===30}];progress.reset();results.push({name:\"초기화\",passed:progress.value.value===20})\n</script>\n<template><main><h1>Composable 테스트</h1><ul><li v-for=\"r in results\" :key=\"r.name\">{{ r.passed?\"PASS\":\"FAIL\" }} {{ r.name }}</li></ul></main></template>"
  },
  {
    "track": "VUE",
    "group": "실무 Vue",
    "title": "빌드 환경 변수 경계",
    "description": "Vite의 공개 환경 변수와 서버 비밀을 구분합니다.",
    "explanation": "Vue 클라이언트 번들에서 import.meta.env로 읽는 VITE_ 값은 사용자에게 공개됩니다. 비밀 키는 서버에 두고 브라우저가 필요한 공개 설정만 주입합니다.",
    "details": [
      "환경별 API origin을 허용 목록과 HTTPS 정책으로 검증합니다.",
      "빌드 시 값이 고정되는지 runtime 설정인지 배포 방식을 문서화합니다."
    ],
    "mistake": "VITE_SECRET 같은 이름으로 바꿔도 클라이언트 번들에 들어가면 비밀이 아닙니다.",
    "practice": "development와 production의 공개 API 주소 선택 규칙을 추가하세요.",
    "code": "<script setup>\nconst mode=import.meta.env.MODE\nconst publicConfig={mode,apiBase:import.meta.env.VITE_API_BASE??\"/api\"}\n</script>\n<template><main><h1>공개 빌드 설정</h1><pre>{{ publicConfig }}</pre><p>비밀 키는 서버에서만 보관합니다.</p></main></template>"
  },
  {
    "track": "NEXTJS",
    "group": "실무 Next.js",
    "title": "정적 Metadata",
    "description": "Server Component 페이지의 검색·탭 제목 계약을 정의합니다.",
    "explanation": "page나 layout에서 metadata를 export하면 Next가 head 요소를 생성합니다. 페이지 내용과 일치하는 고유 title과 description을 제공합니다.",
    "details": [
      "동적 데이터는 generateMetadata에서 조회하되 페이지 요청과 중복 비용을 확인합니다.",
      "robots, canonical과 Open Graph는 공개 정책과 실제 URL을 기준으로 설정합니다."
    ],
    "mistake": "use client 파일에서는 metadata를 export할 수 없습니다.",
    "practice": "openGraph title과 description을 추가하세요.",
    "code": "export const metadata={title:\"Next.js 실무 강좌\",description:\"App Router 서버 렌더링과 데이터 흐름\"};\nexport default function Page(){return <main><h1>Next.js 실무 강좌</h1><p>{metadata.description}</p></main>}"
  },
  {
    "track": "NEXTJS",
    "group": "실무 Next.js",
    "title": "Server Component 계약 테스트",
    "description": "서버 데이터 변환을 순수 함수로 분리해 경계값을 검증합니다.",
    "explanation": "Server Component 자체보다 업무 DTO 변환과 권한 정책을 순수 함수로 분리하면 빠른 단위 테스트가 가능합니다. 실제 프로젝트에서는 Vitest나 Jest에서 실행합니다.",
    "details": [
      "빈 데이터, 권한 없음, 잘못된 값과 정상값을 포함합니다.",
      "렌더 테스트는 사용자에게 보이는 role과 text를 중심으로 검사합니다."
    ],
    "mistake": "DB mock 호출 횟수만 검사하면 실제 업무 결과 회귀를 놓칩니다.",
    "practice": "done이 total보다 큰 입력을 거절하는 테스트를 추가하세요.",
    "code": "function toSummary(course){if(course.total<=0)throw new RangeError(\"total\");return {title:course.title,percent:Math.round(course.done/course.total*100)}}\nconst cases=[{name:\"50%\",run:()=>toSummary({title:\"Next\",done:5,total:10}).percent===50},{name:\"0 거절\",run:()=>{try{toSummary({title:\"X\",done:0,total:0});return false}catch{return true}}}];\nexport default function Page(){return <main><h1>서버 계약 테스트</h1><ul>{cases.map(c=><li key={c.name}>{c.run()?\"PASS\":\"FAIL\"} {c.name}</li>)}</ul></main>}"
  },
  {
    "track": "NEXTJS",
    "group": "실무 Next.js",
    "title": "관측 가능한 요청 결과",
    "description": "사용자 오류 코드와 서버 관측 맥락을 분리합니다.",
    "explanation": "운영 오류는 request id와 안정적인 code를 사용자에게 제공하고 서버 로그에는 route, release, duration과 stack을 남깁니다.",
    "details": [
      "개인정보와 cookie, token을 로그에서 제거합니다.",
      "오류 경계, Route Handler와 Server Action에서 동일한 code 정책을 사용합니다."
    ],
    "mistake": "서버 Error message를 그대로 JSX에 출력하면 내부 정보가 노출될 수 있습니다.",
    "practice": "VALIDATION과 FORBIDDEN 결과에 다른 복구 행동을 연결하세요.",
    "code": "async function load(){return {ok:false,code:\"UPSTREAM_TIMEOUT\",requestId:\"req-next-42\"}}\nexport default async function Page(){const result=await load();return <main><h1>강좌 조회</h1>{result.ok?<p>성공</p>:<section><p role=\"alert\">일시적으로 조회하지 못했습니다.</p><small>문의 코드 {result.requestId}</small></section>}</main>}"
  },
  {
    "track": "NEXTJS",
    "group": "실무 Next.js",
    "title": "배포 런타임 선택",
    "description": "Node.js와 Edge 런타임의 기능 차이를 요구사항으로 판단합니다.",
    "explanation": "배포 runtime은 DB driver, native module, 지역 지연, 실행 시간과 플랫폼 지원을 기준으로 선택합니다. 단순히 Edge가 항상 빠르다고 가정하지 않습니다.",
    "details": [
      "선택한 runtime에서 사용하는 라이브러리와 API가 지원되는지 build와 통합 테스트로 확인합니다.",
      "환경변수, 파일 시스템, connection pooling과 cold start 정책이 플랫폼마다 다릅니다."
    ],
    "mistake": "로컬 Node에서 성공한 native addon이 Edge에서도 동작한다고 가정하지 마세요.",
    "practice": "이미지 처리와 DB transaction 기능에 적합한 runtime을 표에 추가하세요.",
    "code": "const decisions=[{need:\"긴 DB 트랜잭션\",runtime:\"Node.js\",reason:\"driver와 연결 관리\"},{need:\"짧은 지역별 개인화\",runtime:\"Edge 검토\",reason:\"지원 API 확인\"}];\nexport default function Page(){return <main><h1>런타임 선택 기록</h1><table><thead><tr><th>요구</th><th>선택</th><th>근거</th></tr></thead><tbody>{decisions.map(x=><tr key={x.need}><td>{x.need}</td><td>{x.runtime}</td><td>{x.reason}</td></tr>)}</tbody></table></main>}"
  },
  {
    "track": "NUXTJS",
    "group": "실무 Nuxt",
    "title": "NuxtErrorBoundary 오류 격리",
    "description": "하위 렌더 오류를 페이지 일부에서 복구합니다.",
    "explanation": "NuxtErrorBoundary는 client-side 자식 오류를 포착하고 #error slot에 오류와 clearError를 제공합니다. 서버 전체 오류 처리와 적용 범위를 구분합니다.",
    "details": [
      "오류가 난 위젯만 경계로 감싸 나머지 화면을 유지합니다.",
      "오류를 관측 시스템에 기록하고 사용자에게 내부 stack을 노출하지 않습니다."
    ],
    "mistake": "clearError 뒤 같은 원인이 유지되면 즉시 다시 실패하므로 상태 복구가 필요합니다.",
    "practice": "실패 원인을 끄는 상태와 다시 시도 버튼을 연결하세요.",
    "code": "<script setup>\nconst broken=ref(false)\nconst Broken={setup(){return()=>{if(broken.value)throw new Error(\"실패\");return h(\"p\",\"정상 위젯\")}}}\n</script>\n<template><main><button @click=\"broken=true\">오류 발생</button><NuxtErrorBoundary><Broken/><template #error=\"{clearError}\"><p role=\"alert\">위젯 오류</p><button @click=\"broken=false;clearError()\">복구</button></template></NuxtErrorBoundary></main></template>"
  },
  {
    "track": "NUXTJS",
    "group": "실무 Nuxt",
    "title": "ClientOnly 브라우저 기능",
    "description": "SSR할 수 없는 브라우저 전용 UI에 명시적 경계를 둡니다.",
    "explanation": "ClientOnly은 자식을 서버 build에서 제외하고 브라우저에서만 렌더합니다. SEO와 초기 화면에 필요한 콘텐츠에는 사용하지 않습니다.",
    "details": [
      "fallback으로 크기와 의미가 비슷한 서버 UI를 제공해 레이아웃 이동을 줄입니다.",
      "가능하면 컴포넌트 전체보다 실제 브라우저 의존 부분만 작게 감쌉니다."
    ],
    "mistake": "SSR 오류를 숨기기 위해 페이지 전체를 ClientOnly으로 만들면 Nuxt의 서버 렌더 장점을 잃습니다.",
    "practice": "브라우저 timezone을 mounted 후 표시하세요.",
    "code": "<script setup>\nconst width=ref(0)\nonMounted(()=>width.value=window.innerWidth)\n</script>\n<template><main><h1>브라우저 정보</h1><ClientOnly fallback-tag=\"p\" fallback=\"브라우저 준비 중...\"><p>viewport {{ width }}px</p></ClientOnly></main></template>"
  },
  {
    "track": "NUXTJS",
    "group": "실무 Nuxt",
    "title": "데이터 변환 계약 테스트",
    "description": "useAsyncData handler의 DTO 변환을 순수 함수로 검증합니다.",
    "explanation": "API 원본을 화면 DTO로 바꾸는 함수를 분리하면 Nuxt runtime 없이 경계값을 테스트할 수 있습니다. 실제 프로젝트에서는 Vitest에서 자동화합니다.",
    "details": [
      "누락 필드, 빈 배열, 범위 밖 숫자와 정상값을 검사합니다.",
      "서버와 클라이언트가 같은 schema를 공유하더라도 외부 입력은 런타임 검증합니다."
    ],
    "mistake": "snapshot 하나만 크게 저장하면 중요한 업무 규칙 회귀 원인을 찾기 어렵습니다.",
    "practice": "done이 total보다 크면 오류가 나는 테스트를 추가하세요.",
    "code": "<script setup>\nfunction toProgress(value){if(!Number.isInteger(value.done)||value.total<1)throw new RangeError(\"invalid progress\");return Math.round(value.done/value.total*100)}\nconst tests=[{name:\"절반\",passed:toProgress({done:5,total:10})===50},{name:\"0 거절\",passed:(()=>{try{toProgress({done:0,total:0});return false}catch{return true}})()}]\n</script>\n<template><main><h1>DTO 변환 테스트</h1><ul><li v-for=\"t in tests\" :key=\"t.name\">{{ t.passed?\"PASS\":\"FAIL\" }} {{ t.name }}</li></ul></main></template>"
  },
  {
    "track": "NUXTJS",
    "group": "실무 Nuxt",
    "title": "Nitro 배포 요청 정보",
    "description": "배포 proxy 뒤의 요청 origin과 header 신뢰 경계를 이해합니다.",
    "explanation": "useRequestURL은 SSR 요청 URL을 제공합니다. proxy가 전달하는 host와 protocol은 신뢰할 proxy 설정과 플랫폼 문서를 기준으로 해석합니다.",
    "details": [
      "canonical과 redirect URL은 허용된 origin에서 만들고 임의 Host header를 신뢰하지 않습니다.",
      "Nitro preset별 환경변수, storage, cold start와 지원 API를 통합 테스트합니다."
    ],
    "mistake": "요청 Host를 검증 없이 비밀번호 재설정 링크에 사용하면 host header 공격이 가능합니다.",
    "practice": "허용된 host 목록과 fallback origin 정책을 추가하세요.",
    "code": "<script setup>\nconst url=useRequestURL()\nconst safeOrigin=computed(()=>[\"localhost\",\"hohyeon.dev\"].includes(url.hostname)?url.origin:\"https://hohyeon.dev\")\n</script>\n<template><main><h1>Nitro 요청 정보</h1><p>현재 host {{ url.hostname }}</p><p>안전한 기준 origin {{ safeOrigin }}</p></main></template>"
  },
  {
    "track": "NESTJS",
    "group": "실무 Nest",
    "title": "Repository Adapter 경계",
    "description": "Service가 DB 구현 대신 업무 저장소 계약에 의존하게 합니다.",
    "explanation": "Repository interface와 token으로 업무 계층을 특정 ORM에서 분리합니다. adapter가 DB row와 domain 데이터를 변환합니다.",
    "details": [
      "트랜잭션 context가 필요한 작업은 계약에 명시적으로 전달하거나 unit of work를 설계합니다.",
      "ORM entity를 Controller 응답에 그대로 노출하지 않습니다."
    ],
    "mistake": "범용 repository 하나에 모든 query를 넣으면 업무 의도가 사라집니다.",
    "practice": "findById와 중복 title 검사 메서드를 추가하세요.",
    "code": "import \"reflect-metadata\";\nimport {Controller,Get,Inject,Injectable,Module} from \"@nestjs/common\";\nimport {NestFactory} from \"@nestjs/core\";\nconst REPO=Symbol(\"CourseRepository\");\nclass MemoryRepo{findPublished(){return [{id:1,title:\"Nest Adapter\"}]}}\n@Injectable() class CourseService{constructor(@Inject(REPO) private readonly repo:MemoryRepo){}list(){return this.repo.findPublished()}}\n@Controller() class AppController{constructor(private readonly service:CourseService){}@Get() home(){return this.service.list()}}\n@Module({controllers:[AppController],providers:[CourseService,{provide:REPO,useClass:MemoryRepo}]}) class AppModule{}\nasync function bootstrap(){const app=await NestFactory.create(AppModule);await app.listen(4173,\"0.0.0.0\")}bootstrap();"
  },
  {
    "track": "NESTJS",
    "group": "실무 Nest",
    "title": "Idempotency Key 중복 요청 방지",
    "description": "재시도된 생성 요청이 같은 업무 결과를 반환하게 설계합니다.",
    "explanation": "네트워크 재시도와 중복 클릭은 같은 명령을 여러 번 보낼 수 있습니다. 사용자·작업 범위의 idempotency key와 결과를 원자적으로 저장합니다.",
    "details": [
      "key 만료와 payload 불일치 정책을 정하고 DB unique constraint로 race를 막습니다.",
      "GET의 멱등성과 POST 명령의 중복 방지 요구를 구분합니다."
    ],
    "mistake": "프로세스 메모리 Map만 운영 중복 방지 저장소로 사용하면 재시작과 다중 instance에서 깨집니다.",
    "practice": "같은 key에 다른 title이 오면 409를 반환하세요.",
    "code": "import \"reflect-metadata\";\nimport {Controller,Get,Headers,Module,Post} from \"@nestjs/common\";\nimport {NestFactory} from \"@nestjs/core\";\n@Controller() class AppController{private readonly results=new Map<string,object>();@Get() home(){return {hint:\"POST /courses with idempotency-key header\"}}@Post(\"courses\") create(@Headers(\"idempotency-key\") key=\"demo\"){if(this.results.has(key))return this.results.get(key);const result={id:crypto.randomUUID(),created:true};this.results.set(key,result);return result}}\n@Module({controllers:[AppController]}) class AppModule{}\nasync function bootstrap(){const app=await NestFactory.create(AppModule);await app.listen(4173,\"0.0.0.0\")}bootstrap();"
  },
  {
    "track": "NESTJS",
    "group": "실무 Nest",
    "title": "Graceful Shutdown",
    "description": "종료 signal에서 진행 요청과 자원을 안전하게 정리합니다.",
    "explanation": "enableShutdownHooks는 종료 signal을 Nest 생명주기 Hook과 연결합니다. DB pool, queue consumer와 telemetry flush를 제한 시간 안에 정리합니다.",
    "details": [
      "orchestrator의 termination grace period와 애플리케이션 최대 처리 시간을 맞춥니다.",
      "readiness를 먼저 내려 새 요청을 막고 진행 중 작업을 완료합니다."
    ],
    "mistake": "종료 Hook에서 무기한 대기하면 배포가 강제 종료로 끝납니다.",
    "practice": "OnApplicationShutdown provider에서 정리 로그를 남기세요.",
    "code": "import \"reflect-metadata\";\nimport {Controller,Get,Injectable,Module,OnApplicationShutdown} from \"@nestjs/common\";\nimport {NestFactory} from \"@nestjs/core\";\n@Injectable() class ResourceService implements OnApplicationShutdown{onApplicationShutdown(signal?:string){console.log(\"자원 정리\",signal??\"manual\")}}\n@Controller() class AppController{@Get() home(){return {status:\"running\",shutdownHooks:true}}}\n@Module({controllers:[AppController],providers:[ResourceService]}) class AppModule{}\nasync function bootstrap(){const app=await NestFactory.create(AppModule);app.enableShutdownHooks();await app.listen(4173,\"0.0.0.0\")}bootstrap();"
  },
  {
    "track": "NESTJS",
    "group": "실무 Nest",
    "title": "CORS 허용 목록",
    "description": "허용된 브라우저 origin만 API 응답을 읽게 설정합니다.",
    "explanation": "CORS는 브라우저의 cross-origin 응답 읽기 정책이며 인증을 대체하지 않습니다. 정확한 origin 허용 목록과 credentials 요구를 설정합니다.",
    "details": [
      "credentials true와 wildcard origin을 함께 사용하지 않습니다.",
      "서버 간 요청은 CORS 영향을 받지 않으므로 모든 API에 인증·인가가 필요합니다."
    ],
    "mistake": "CORS를 공격 방지 인증 기능으로 오해하지 마세요.",
    "practice": "development origin과 production origin을 환경 설정으로 분리하세요.",
    "code": "import \"reflect-metadata\";\nimport {Controller,Get,Module} from \"@nestjs/common\";\nimport {NestFactory} from \"@nestjs/core\";\n@Controller() class AppController{@Get() home(){return {cors:\"allowlist\",authentication:\"still required\"}}}\n@Module({controllers:[AppController]}) class AppModule{}\nasync function bootstrap(){const app=await NestFactory.create(AppModule);const allowed=new Set([\"http://localhost:3000\",\"https://hohyeon.dev\"]);app.enableCors({origin(origin,callback){callback(null,!origin||allowed.has(origin))},credentials:true});await app.listen(4173,\"0.0.0.0\")}bootstrap();"
  }
] as const;

export const frameworkAdvancedLessons = [...new Set(rows.map((row) => row.track))].flatMap((track) => frameworkLessons(
  track,
  rows.filter((row) => row.track === track).map((row): FrameworkTopic => ({
    group: row.group,
    title: row.title,
    description: row.description,
    explanation: row.explanation,
    details: [...row.details],
    mistake: row.mistake,
    practice: row.practice,
    code: row.code,
  })),
));
