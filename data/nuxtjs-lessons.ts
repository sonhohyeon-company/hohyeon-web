import { frameworkLessons, type FrameworkTopic } from "./framework-lesson-builder";

const topics = [
  {
    "group": "Nuxt 기초",
    "title": "Nuxt app.vue 진입점",
    "description": "app.vue가 애플리케이션의 최상위 UI와 공통 구조를 정의하는 방식을 배웁니다.",
    "explanation": "Nuxt의 app.vue는 모든 경로를 감싸는 루트 컴포넌트입니다. 작은 앱은 여기서 시작할 수 있고 pages를 사용하면 NuxtPage를 배치합니다.",
    "details": [
      "전역 레이아웃 책임만 두고 개별 기능 상태와 큰 데이터 요청은 하위 페이지와 컴포넌트로 이동합니다.",
      "Nuxt의 auto-import는 Vue API와 Nuxt composable을 import 없이 사용할 수 있지만 출처를 이해해야 합니다."
    ],
    "mistake": "app.vue에 모든 페이지 로직을 누적하면 경로별 코드 분할과 책임 구분이 약해집니다.",
    "practice": "공통 footer와 현재 연도를 추가하세요.",
    "code": "<script setup>\nconst title=\"Nuxt 학습 대시보드\"\n</script>\n<template><main><header><h1>{{ title }}</h1></header><p>app.vue에서 시작합니다.</p></main></template>"
  },
  {
    "group": "Nuxt 기초",
    "title": "Auto Imports",
    "description": "Vue API와 Nuxt composable의 자동 import 범위를 이해합니다.",
    "explanation": "Nuxt는 ref, computed와 useState, useFetch 같은 API를 자동 import합니다. 빌드 도구가 정적으로 추적하므로 지원 디렉터리와 이름 규칙을 지켜야 합니다.",
    "details": [
      "명시적 import가 없어도 전역 변수가 아니라 Nuxt가 생성한 import이며 타입과 tree-shaking이 적용됩니다.",
      "이름 충돌이 생기면 명시적 import나 별칭으로 출처를 분명히 합니다."
    ],
    "mistake": "아무 npm 패키지 함수나 자동 import된다고 가정하지 마세요.",
    "practice": "computed로 남은 강좌 수를 표시하세요.",
    "code": "<script setup>\nconst completed=ref(3)\nconst total=8\nconst percent=computed(()=>Math.round(completed.value/total*100))\n</script>\n<template><main><h1>진도 {{ percent }}%</h1><button @click=\"completed=Math.min(total,completed+1)\">한 강 완료</button></main></template>"
  },
  {
    "group": "Nuxt 기초",
    "title": "SSR과 Hydration",
    "description": "서버 HTML과 클라이언트 hydration이 같은 초기 결과를 가져야 함을 이해합니다.",
    "explanation": "Nuxt는 서버에서 HTML을 만들고 브라우저에서 Vue가 이벤트를 연결합니다. 서버와 클라이언트의 첫 렌더가 다르면 hydration mismatch가 발생합니다.",
    "details": [
      "현재 시간, 난수, 브라우저 전용 저장소는 onMounted 이후 읽거나 서버에서 고정된 값을 전달합니다.",
      "HTML 문법 오류로 브라우저가 구조를 보정해도 mismatch가 생길 수 있습니다."
    ],
    "mistake": "템플릿에서 Math.random이나 Date.now를 직접 호출해 서버와 브라우저 결과를 다르게 만들지 마세요.",
    "practice": "mounted 이후에만 브라우저 시간을 표시하세요.",
    "code": "<script setup>\nconst mounted=ref(false)\nonMounted(()=>mounted.value=true)\n</script>\n<template><main><h1>Hydration 안전 화면</h1><p v-if=\"mounted\">브라우저 상호작용 준비 완료</p><p v-else>서버 렌더링 결과</p></main></template>"
  },
  {
    "group": "상태와 탐색",
    "title": "useState 공유 상태",
    "description": "SSR 요청과 hydration을 고려한 Nuxt 공유 상태를 관리합니다.",
    "explanation": "useState는 고유 key로 Nuxt가 직렬화하고 hydration하는 반응형 상태를 만듭니다. 서버 요청 사이에 모듈 전역 상태를 공유하는 문제를 피합니다.",
    "details": [
      "key는 앱 전체에서 충돌하지 않게 의미 있게 만들고 초기화 함수는 직렬화 가능한 값을 반환합니다.",
      "화면 하나에만 필요한 값은 일반 ref로 두어 공유 범위를 불필요하게 넓히지 않습니다."
    ],
    "mistake": "서버 모듈 최상위의 reactive 객체는 사용자 요청 사이에 데이터가 섞일 수 있습니다.",
    "practice": "reset 함수를 추가해 진도를 초기값으로 되돌리세요.",
    "code": "<script setup>\nconst progress=useState(\"course-progress\",()=>20)\n</script>\n<template><main><h1>공유 진도 {{ progress }}%</h1><button @click=\"progress=Math.min(100,progress+10)\">10% 학습</button></main></template>"
  },
  {
    "group": "상태와 탐색",
    "title": "useRoute로 현재 URL 읽기",
    "description": "현재 경로와 query를 반응형으로 읽고 검증합니다.",
    "explanation": "useRoute는 현재 route의 path, params, query를 제공합니다. 검색과 필터처럼 공유할 상태는 URL에 두고 문자열·배열 가능성을 검증합니다.",
    "details": [
      "route 객체 전체보다 필요한 속성을 computed로 읽어 의존성을 좁힙니다.",
      "민감정보를 query에 넣으면 기록과 로그에 남을 수 있습니다."
    ],
    "mistake": "query 값이 항상 문자열 하나라고 단정하지 마세요.",
    "practice": "page query를 양의 정수로 변환하고 잘못된 값은 1로 처리하세요.",
    "code": "<script setup>\nconst route=useRoute()\nconst query=computed(()=>typeof route.query.q===\"string\"?route.query.q:\"\")\n</script>\n<template><main><h1>현재 경로 {{ route.path }}</h1><p>검색어: {{ query || \"전체\" }}</p></main></template>"
  },
  {
    "group": "상태와 탐색",
    "title": "navigateTo 프로그래밍 탐색",
    "description": "이벤트나 서버 로직 뒤 Nuxt 탐색을 수행합니다.",
    "explanation": "navigateTo는 내부 경로, redirect code, 외부 URL 옵션을 처리하는 Nuxt 유틸리티입니다. 일반 문서 이동은 NuxtLink를 우선하고 로직 결과 이동에 사용합니다.",
    "details": [
      "middleware와 setup에서 Promise를 return 또는 await해 탐색 흐름을 유지합니다.",
      "외부 URL 이동은 external 옵션과 신뢰 가능한 목적지인지 확인합니다."
    ],
    "mistake": "사용자 입력 URL로 검증 없이 redirect하면 open redirect가 됩니다.",
    "practice": "query를 포함한 /?q=nuxt 경로로 이동하세요.",
    "code": "<script setup>\nconst message=ref(\"이동 전\")\nasync function goHome(){await navigateTo(\"/\");message.value=\"루트 경로로 이동했습니다\"}\n</script>\n<template><main><h1>프로그래밍 탐색</h1><button @click=\"goHome\">홈으로</button><p>{{ message }}</p></main></template>"
  },
  {
    "group": "데이터 가져오기",
    "title": "useAsyncData 서버 데이터",
    "description": "서버 렌더와 hydration에 재사용되는 비동기 데이터를 가져옵니다.",
    "explanation": "useAsyncData는 고유 key와 handler를 받아 서버에서 데이터를 해결하고 payload로 전달해 클라이언트 중복 요청을 줄입니다.",
    "details": [
      "handler는 truthy하고 직렬화 가능한 값을 반환하며 key가 같은 호출은 옵션을 일관되게 유지합니다.",
      "pending, error, data와 refresh를 사용해 사용자 상태를 분리합니다."
    ],
    "mistake": "브라우저에서만 가능한 API를 handler에서 환경 검사 없이 사용하지 마세요.",
    "practice": "refresh 버튼과 새 갱신 시간을 추가하세요.",
    "code": "<script setup>\nconst {data,pending,error,refresh}=await useAsyncData(\"course-summary\",async()=>{await new Promise(r=>setTimeout(r,300));return {title:\"Nuxt 데이터\",completed:7,total:12}})\n</script>\n<template><main><p v-if=\"pending\">불러오는 중...</p><p v-else-if=\"error\" role=\"alert\">{{ error.message }}</p><section v-else><h1>{{ data.title }}</h1><p>{{ data.completed }}/{{ data.total }}</p><button @click=\"refresh\">새로고침</button></section></main></template>"
  },
  {
    "group": "데이터 가져오기",
    "title": "useFetch 응답 상태",
    "description": "URL 기반 요청의 데이터·오류·상태를 Nuxt 생명주기와 통합합니다.",
    "explanation": "useFetch는 useAsyncData와 $fetch를 결합해 SSR 요청 결과를 payload로 전달합니다. query, headers와 transform 옵션을 선언적으로 설정할 수 있습니다.",
    "details": [
      "내부 API 호출은 상대 경로를 사용하면 서버 렌더에서 요청 context를 전달할 수 있습니다.",
      "사용자별 응답의 cache key와 인증 header가 다른 사용자와 섞이지 않게 확인합니다."
    ],
    "mistake": "data가 항상 준비됐다고 가정하고 null 가능성을 무시하지 마세요.",
    "practice": "transform 옵션으로 필요한 필드만 남기세요.",
    "code": "<script setup>\nconst source='data:application/json,{\"title\":\"Nuxt useFetch\",\"lessons\":18}'\nconst {data,status,error}=await useFetch(source)\n</script>\n<template><main><p v-if=\"status==='pending'\">요청 중...</p><p v-else-if=\"error\" role=\"alert\">{{ error.message }}</p><h1 v-else>{{ data.title }} · {{ data.lessons }}강</h1></main></template>"
  },
  {
    "group": "데이터 가져오기",
    "title": "$fetch 이벤트 요청",
    "description": "사용자 사건에서 서버 요청을 한 번 실행합니다.",
    "explanation": "$fetch는 ofetch 기반 요청 함수이며 버튼 제출처럼 이벤트 시점 요청에 적합합니다. 자동 SSR payload 중복 방지가 필요한 초기 데이터에는 useFetch를 우선합니다.",
    "details": [
      "pending 상태로 중복 제출을 막고 HTTP 실패를 사용자 메시지와 운영 로그로 분리합니다.",
      "AbortSignal과 timeout, idempotency 요구를 실제 변경 API에 적용합니다."
    ],
    "mistake": "setup 최상위에서 $fetch만 호출하면 hydration 중 같은 요청이 다시 발생할 수 있습니다.",
    "practice": "실패 후 다시 시도 버튼을 추가하세요.",
    "code": "<script setup>\nconst result=ref(null),pending=ref(false),error=ref(\"\")\nasync function load(){pending.value=true;error.value=\"\";try{result.value=await $fetch('data:application/json,{\"saved\":true}')}catch(e){error.value=e.message}finally{pending.value=false}}\n</script>\n<template><main><button :disabled=\"pending\" @click=\"load\">{{ pending?\"처리 중...\":\"요청 실행\" }}</button><p v-if=\"error\" role=\"alert\">{{ error }}</p><pre v-if=\"result\">{{ result }}</pre></main></template>"
  },
  {
    "group": "SEO와 Head",
    "title": "useHead 문서 메타데이터",
    "description": "반응형 title과 meta 정보를 현재 화면에 맞게 설정합니다.",
    "explanation": "useHead는 title, meta, link와 htmlAttrs를 선언하고 SSR HTML head에 반영합니다. 페이지마다 고유하고 구체적인 제목을 제공합니다.",
    "details": [
      "사용자 입력을 head에 반영할 때 Nuxt의 안전한 처리 경계를 유지하고 raw innerHTML을 피합니다.",
      "공통 titleTemplate과 페이지별 title의 책임을 나눕니다."
    ],
    "mistake": "모든 페이지에 같은 제목을 쓰면 검색 결과와 여러 탭을 구분하기 어렵습니다.",
    "practice": "description meta와 lang 속성을 추가하세요.",
    "code": "<script setup>\nconst course=ref(\"Nuxt SEO\")\nuseHead({title:computed(()=>course.value+\" | hohyeon.dev\"),meta:[{name:\"description\",content:\"Nuxt 메타데이터 실습\"}]})\n</script>\n<template><main><h1>{{ course }}</h1><input v-model=\"course\" aria-label=\"페이지 제목\"></main></template>"
  },
  {
    "group": "SEO와 Head",
    "title": "useSeoMeta 소셜 미리보기",
    "description": "검색과 공유에 필요한 SEO meta를 타입 안전한 API로 정의합니다.",
    "explanation": "useSeoMeta는 description, ogTitle, ogImage 같은 SEO 속성을 flat object로 제공합니다. 실제 페이지 내용과 일치하는 절대 URL과 이미지를 사용합니다.",
    "details": [
      "서버에서 고정 가능한 메타는 불필요한 client 반응성을 만들지 않습니다.",
      "canonical, robots와 구조화 데이터는 중복 URL 및 공개 정책과 함께 검토합니다."
    ],
    "mistake": "존재하지 않는 이미지 URL이나 내용과 다른 키워드를 넣으면 신뢰가 떨어집니다.",
    "practice": "ogDescription과 twitterCard를 추가하세요.",
    "code": "<script setup>\nconst title=\"Nuxt 실무 강좌\"\nuseSeoMeta({title,description:\"SSR과 데이터 흐름을 배우는 강좌\",ogTitle:title,ogDescription:\"실행 가능한 Nuxt 강좌\",twitterCard:\"summary\"})\n</script>\n<template><main><h1>{{ title }}</h1><p>페이지 내용과 메타 설명이 일치합니다.</p></main></template>"
  },
  {
    "group": "서버 API",
    "title": "Nitro GET API 응답",
    "description": "server/api 파일에서 실제 GET JSON endpoint를 만듭니다.",
    "explanation": "server/api/courses.get.ts는 /api/courses GET 경로로 자동 등록됩니다. defineEventHandler 반환값은 JSON 응답으로 직렬화됩니다.",
    "details": [
      "입력 query를 검증하고 공개 가능한 DTO만 반환합니다.",
      "DB 연결과 업무 로직은 handler에서 별도 계층으로 분리해 테스트와 재사용성을 높입니다."
    ],
    "mistake": "DB entity와 내부 필드를 필터 없이 그대로 반환하지 마세요.",
    "practice": "published query가 true일 때 공개 강좌만 반환하도록 바꾸세요.",
    "code": "// @file /server/api/courses.get.ts\nexport default defineEventHandler(()=>({items:[{id:\"nuxt\",title:\"Nuxt 실무\",published:true}],count:1}))"
  },
  {
    "group": "서버 API",
    "title": "Nitro query 검증",
    "description": "getQuery 입력을 허용 목록과 범위로 검증합니다.",
    "explanation": "URL query는 신뢰할 수 없는 문자열 입력입니다. 기대 타입으로 변환하고 허용 목록과 숫자 범위를 검사한 뒤 업무 계층에 전달합니다.",
    "details": [
      "검증 실패는 createError로 안정적인 statusCode와 공개 메시지를 반환합니다.",
      "정렬 열과 방향은 SQL 문자열에 직접 붙이지 말고 서버 허용 목록에서 선택합니다."
    ],
    "mistake": "Number(value) 결과의 NaN과 음수, 지나치게 큰 limit을 확인하지 않으면 과도한 조회가 가능합니다.",
    "practice": "sort를 title과 createdAt만 허용하도록 추가하세요.",
    "code": "// @file /server/api/courses.get.ts\nexport default defineEventHandler(event=>{const query=getQuery(event);const raw=Array.isArray(query.limit)?query.limit[0]:query.limit;const limit=Number(raw??10);if(!Number.isInteger(limit)||limit<1||limit>50)throw createError({statusCode:400,statusMessage:\"limit은 1~50 정수여야 합니다.\"});return {limit,items:Array.from({length:Math.min(limit,3)},(_,id)=>({id:id+1,title:\"강좌 \"+(id+1)}))}})"
  },
  {
    "group": "서버 API",
    "title": "Nitro 상태 코드와 오류",
    "description": "성공·검증 실패·부재·충돌을 HTTP 의미에 맞게 구분합니다.",
    "explanation": "createError는 statusCode와 공개 가능한 statusMessage로 요청을 중단합니다. 예기치 않은 내부 오류는 세부 정보를 노출하지 않고 관측 시스템에 기록합니다.",
    "details": [
      "400, 401, 403, 404, 409와 500의 의미를 API 계약에 일관되게 적용합니다.",
      "오류 응답에 안정적인 업무 code가 필요하면 클라이언트가 문자열 문구를 비교하지 않게 합니다."
    ],
    "mistake": "모든 오류를 200과 {success:false}로 반환하면 캐시와 관측 도구가 실패를 놓칩니다.",
    "practice": "id가 2이면 404를 반환하는 조건을 추가하세요.",
    "code": "// @file /server/api/courses.get.ts\nexport default defineEventHandler(event=>{const id=String(getQuery(event).id??\"nuxt\");if(!/^[a-z0-9-]+$/.test(id))throw createError({statusCode:400,statusMessage:\"올바른 id가 아닙니다.\"});return {id,title:\"Nuxt API\",status:\"published\"}})"
  },
  {
    "group": "성능과 보안",
    "title": "SSR 안전한 브라우저 API",
    "description": "서버에 없는 window와 localStorage를 클라이언트 생명주기에서 사용합니다.",
    "explanation": "Nuxt setup은 서버에서도 실행될 수 있으므로 브라우저 전용 API는 onMounted, import.meta.client 또는 ClientOnly 경계에서 접근합니다.",
    "details": [
      "초기 UI에 필요한 값이면 cookie나 서버 세션으로 전달해 hydration 차이를 줄입니다.",
      "mounted 후 값이 나타날 때 레이아웃 이동과 대체 UI를 설계합니다."
    ],
    "mistake": "setup 최상위에서 window를 읽으면 SSR 중 ReferenceError가 발생합니다.",
    "practice": "localStorage에서 theme를 읽되 light와 dark만 허용하세요.",
    "code": "<script setup>\nconst width=ref(null)\nfunction update(){width.value=window.innerWidth}\nonMounted(()=>{update();window.addEventListener(\"resize\",update)})\nonUnmounted(()=>{if(import.meta.client)window.removeEventListener(\"resize\",update)})\n</script>\n<template><main><h1>브라우저 너비</h1><p>{{ width===null?\"서버 렌더링 중\":width+\"px\" }}</p></main></template>"
  },
  {
    "group": "성능과 보안",
    "title": "공개 설정과 비밀 설정",
    "description": "runtimeConfig의 서버 전용 값과 public 값을 구분합니다.",
    "explanation": "useRuntimeConfig는 서버에서 전체 설정을 읽고 클라이언트에서는 public과 app 영역만 노출합니다. 비밀 키는 nuxt.config 소스가 아니라 환경변수로 주입합니다.",
    "details": [
      "NUXT_PUBLIC_ 접두사는 브라우저에 공개되어도 되는 값에만 사용합니다.",
      "클라이언트 번들과 SSR payload에 비밀 값이 포함되지 않는지 배포 결과를 검사합니다."
    ],
    "mistake": "public 설정에 API secret을 넣으면 모든 사용자가 확인할 수 있습니다.",
    "practice": "public API base URL의 기본값과 운영 환경값을 구분해 설명하세요.",
    "code": "<script setup>\nconst config=useRuntimeConfig()\nconst publicKeys=computed(()=>Object.keys(config.public??{}))\n</script>\n<template><main><h1>공개 Runtime Config</h1><p>브라우저에서 읽을 수 있는 키: {{ publicKeys.join(\", \") || \"설정 없음\" }}</p><p>비밀 설정은 서버에서만 사용합니다.</p></main></template>"
  },
  {
    "group": "품질과 프로젝트",
    "title": "오류·빈 결과·재시도 UI",
    "description": "데이터 요청의 모든 사용자 상태와 복구 행동을 구현합니다.",
    "explanation": "pending, error, 빈 배열, 성공을 분리하면 사용자가 기다릴지, 다시 시도할지, 데이터를 추가할지 판단할 수 있습니다.",
    "details": [
      "오류 메시지는 내부 스택이 아니라 사용자가 할 수 있는 행동을 안내합니다.",
      "기존 데이터 재검증 중에는 화면을 지울지 유지할지 제품 요구에 맞게 결정합니다."
    ],
    "mistake": "데이터가 undefined일 때 빈 목록으로만 보여주면 요청 실패가 숨겨집니다.",
    "practice": "빈 결과 상태와 강좌 추가 링크를 구현하세요.",
    "code": "<script setup>\nconst fail=ref(true)\nconst {data,error,status,refresh}=await useAsyncData(\"retry-demo\",async()=>{await new Promise(r=>setTimeout(r,250));if(fail.value){fail.value=false;throw new Error(\"일시적인 실패\")}return [{id:1,title:\"Nuxt\"}]})\n</script>\n<template><main><p v-if=\"status==='pending'\">불러오는 중...</p><section v-else-if=\"error\"><p role=\"alert\">불러오지 못했습니다.</p><button @click=\"refresh\">다시 시도</button></section><ul v-else><li v-for=\"item in data\" :key=\"item.id\">{{ item.title }}</li></ul></main></template>"
  },
  {
    "group": "품질과 프로젝트",
    "title": "SSR 학습 대시보드",
    "description": "useAsyncData·파생 상태·SEO·상태별 UI를 업무형 화면으로 통합합니다.",
    "explanation": "서버에서 필요한 데이터를 준비하고 computed로 파생값을 계산하며 문서 메타와 사용자 상태를 함께 구성합니다.",
    "details": [
      "실제 프로젝트에서는 API 계층, 인증·인가, cache key, 오류 관측과 컴포넌트 테스트를 분리합니다.",
      "목록이 커지면 안정적 정렬과 cursor pagination을 적용합니다."
    ],
    "mistake": "페이지 하나에 데이터 접근, 권한, 변환과 모든 UI 세부 구현을 누적하지 마세요.",
    "practice": "마감 임박 필터와 빈 결과 문구를 추가하세요.",
    "code": "<script setup>\nconst {data:courses,status,error}=await useAsyncData(\"dashboard\",async()=>[{id:\"nuxt\",title:\"Nuxt\",done:12,total:18},{id:\"vue\",title:\"Vue\",done:18,total:18}])\nconst completed=computed(()=>courses.value?.filter(c=>c.done===c.total).length??0)\nuseSeoMeta({title:\"학습 대시보드\",description:\"Nuxt 학습 현황\"})\n</script>\n<template><main><h1>학습 대시보드</h1><p v-if=\"status==='pending'\">준비 중...</p><p v-else-if=\"error\" role=\"alert\">조회 실패</p><section v-else><p>완료 {{ completed }}/{{ courses.length }}</p><ul><li v-for=\"c in courses\" :key=\"c.id\"><b>{{ c.title }}</b> {{ c.done }}/{{ c.total }}</li></ul></section></main></template>"
  }
] satisfies FrameworkTopic[];

export const nuxtLessons = frameworkLessons("NUXTJS", topics);

