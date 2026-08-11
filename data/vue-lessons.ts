import { frameworkLessons, type FrameworkTopic } from "./framework-lesson-builder";

const topics = [
  {
    "group": "Vue 기초",
    "title": "Vue의 반응형 렌더링",
    "description": "반응형 상태가 템플릿을 자동으로 갱신하는 흐름을 이해합니다.",
    "explanation": "Vue는 컴포넌트가 렌더 중 읽은 반응형 의존성을 추적하고 값이 바뀌면 필요한 화면을 다시 계산합니다. 템플릿은 현재 상태를 선언합니다.",
    "details": [
      "화면 계산은 순수하게 유지하고 네트워크나 저장소 변경은 이벤트와 생명주기 경계에서 수행합니다.",
      "DOM을 직접 바꾸면 다음 렌더와 충돌하므로 상태를 변경해 화면이 따라오게 합니다."
    ],
    "mistake": "일반 변수는 변경해도 Vue가 추적하지 못합니다.",
    "practice": "count를 감소시키는 버튼을 추가하고 0 미만을 막으세요.",
    "code": "<script setup>\nimport {ref} from \"vue\"\nconst count=ref(0)\n</script>\n<template><main><h1>완료 {{ count }}개</h1><button @click=\"count++\">완료 추가</button></main></template>"
  },
  {
    "group": "Vue 기초",
    "title": "Single-File Component 구조",
    "description": "template·script setup·style의 역할을 한 파일에서 구분합니다.",
    "explanation": "Vue SFC는 화면 구조, 컴포넌트 로직, 범위 스타일을 .vue 파일에 모읍니다. script setup은 Composition API 바인딩을 템플릿에 바로 노출합니다.",
    "details": [
      "컴포넌트의 책임과 함께 바뀌는 코드가 가까이 있어 탐색이 쉬워집니다.",
      "scoped 스타일은 선택자를 변환해 현재 컴포넌트 요소에 적용하지만 전역 디자인 토큰을 대체하지 않습니다."
    ],
    "mistake": "style scoped가 자식 컴포넌트 내부 모든 구현을 안전하게 제어한다고 가정하지 마세요.",
    "practice": "subtitle 상태와 스타일을 추가하세요.",
    "code": "<script setup>\nconst title=\"Vue 강좌\"\n</script>\n<template><main class=\"course\"><h1>{{ title }}</h1><p>하나의 SFC에 구조와 로직을 모았습니다.</p></main></template>\n<style scoped>.course{border-left:4px solid #42b883;padding:16px}h1{margin:0}</style>"
  },
  {
    "group": "Vue 기초",
    "title": "ref와 reactive",
    "description": "원시값과 객체 상태를 반응형으로 관리합니다.",
    "explanation": "ref는 모든 값에 사용할 수 있고 script에서는 .value로 접근합니다. reactive는 객체 proxy를 반환하며 템플릿에서는 둘 다 자동으로 풀립니다.",
    "details": [
      "구조 분해로 reactive 속성을 꺼내면 연결이 끊길 수 있어 toRefs나 getter를 사용합니다.",
      "상태 소유권을 분명히 하고 외부에서 전달된 props를 직접 변경하지 않습니다."
    ],
    "mistake": "script에서 ref 자체에 숫자를 더하면 값이 아니라 ref 객체를 다루게 됩니다.",
    "practice": "course에 completed 속성을 추가하고 버튼으로 전환하세요.",
    "code": "<script setup>\nimport {ref,reactive} from \"vue\"\nconst count=ref(1)\nconst course=reactive({title:\"Vue 상태\",hours:12})\n</script>\n<template><main><h1>{{ course.title }}</h1><p>{{ course.hours }}시간 · {{ count }}회 복습</p><button @click=\"count++\">복습</button></main></template>"
  },
  {
    "group": "Vue 기초",
    "title": "computed 파생 상태",
    "description": "기존 상태에서 계산되는 값을 캐시 가능한 computed로 표현합니다.",
    "explanation": "computed는 getter가 읽은 반응형 값이 바뀔 때만 다시 계산되고 템플릿에서는 값처럼 사용합니다. 원본에서 계산할 수 있는 값을 별도 state로 복제하지 않습니다.",
    "details": [
      "getter는 외부 값을 변경하지 않는 순수 계산이어야 합니다.",
      "매개변수가 필요한 계산이나 이벤트 시점 계산은 일반 함수가 더 적합합니다."
    ],
    "mistake": "watch로 합계를 다시 state에 저장하면 원본과 파생값이 어긋날 수 있습니다.",
    "practice": "완료율이 100이면 완료 문구를 표시하는 computed를 추가하세요.",
    "code": "<script setup>\nimport {ref,computed} from \"vue\"\nconst completed=ref(3),total=ref(8)\nconst percent=computed(()=>Math.round(completed.value/total.value*100))\n</script>\n<template><main><h1>진도 {{ percent }}%</h1><button @click=\"completed=Math.min(total,completed+1)\">한 강 완료</button></main></template>"
  },
  {
    "group": "템플릿",
    "title": "조건부 렌더링",
    "description": "v-if와 v-show를 상태와 전환 비용에 맞게 선택합니다.",
    "explanation": "v-if는 조건이 거짓이면 요소와 자식 컴포넌트를 제거하고 v-show는 display만 바꿉니다. 드물게 전환되는 큰 영역은 v-if, 자주 토글되는 단순 영역은 v-show를 고려합니다.",
    "details": [
      "로딩, 오류, 빈 결과, 성공을 명시적인 상태로 나눕니다.",
      "v-else는 바로 앞의 v-if 또는 v-else-if와 인접해야 합니다."
    ],
    "mistake": "v-if와 v-for를 같은 요소에 함께 써 우선순위를 의존하지 말고 필터를 computed로 분리하세요.",
    "practice": "error 상태를 추가해 실패 화면을 표시하세요.",
    "code": "<script setup>\nimport {ref} from \"vue\"\nconst loading=ref(true)\nsetTimeout(()=>loading.value=false,500)\n</script>\n<template><main><p v-if=\"loading\">불러오는 중...</p><section v-else><h1>Vue 강좌</h1><p>데이터 준비 완료</p></section></main></template>"
  },
  {
    "group": "템플릿",
    "title": "v-for와 안정적인 key",
    "description": "목록을 반복하고 항목 정체성을 유지합니다.",
    "explanation": "v-for는 배열이나 객체를 반복합니다. :key에는 DB id처럼 안정적인 고유값을 사용해 재정렬과 삭제 때 DOM과 컴포넌트 상태가 올바른 항목에 연결되게 합니다.",
    "details": [
      "필터와 정렬은 원본을 직접 바꾸지 않는 computed에서 계산합니다.",
      "index key는 정적인 표시 전용 목록 외에는 입력 상태 이동 문제를 만들 수 있습니다."
    ],
    "mistake": "템플릿 렌더마다 Math.random key를 만들면 모든 항목이 다시 생성됩니다.",
    "practice": "hours가 15 이상인 항목만 보여주는 computed를 추가하세요.",
    "code": "<script setup>\nconst courses=[{id:\"vue\",title:\"Vue\",hours:20},{id:\"nuxt\",title:\"Nuxt\",hours:24}]\n</script>\n<template><main><ul><li v-for=\"course in courses\" :key=\"course.id\"><b>{{ course.title }}</b> {{ course.hours }}시간</li></ul></main></template>"
  },
  {
    "group": "템플릿",
    "title": "이벤트와 수식어",
    "description": "v-on으로 이벤트를 처리하고 의도가 분명한 수식어를 사용합니다.",
    "explanation": "@click은 v-on:click의 축약이며 핸들러에 이벤트나 인수를 전달할 수 있습니다. .prevent, .stop, 키 수식어는 브라우저 동작을 템플릿에서 명시합니다.",
    "details": [
      "업무 로직은 템플릿의 긴 인라인 식보다 이름 있는 함수로 이동합니다.",
      ".stop을 습관적으로 쓰면 상위 이벤트 위임을 막으므로 실제 요구가 있을 때만 사용합니다."
    ],
    "mistake": "@click=\"save()\" 자체는 가능하지만 렌더 시 호출되는 :onClick=\"save()\" 같은 다른 문법과 혼동하지 마세요.",
    "practice": "Enter 키로도 저장되도록 @keyup.enter를 추가하세요.",
    "code": "<script setup>\nimport {ref} from \"vue\"\nconst message=ref(\"저장 전\")\nfunction save(){message.value=\"저장했습니다\"}\n</script>\n<template><main><button @click=\"save\">저장</button><p aria-live=\"polite\">{{ message }}</p></main></template>"
  },
  {
    "group": "템플릿",
    "title": "v-model과 폼 검증",
    "description": "양방향 입력 바인딩을 명시적인 검증 상태와 연결합니다.",
    "explanation": "v-model은 입력의 value와 update 이벤트를 묶습니다. trim, number 같은 수식어를 쓸 수 있지만 서버에서도 타입과 업무 규칙을 다시 검증해야 합니다.",
    "details": [
      "label, 오류 텍스트, disabled 상태를 함께 제공해 입력 계약을 이해하기 쉽게 만듭니다.",
      "큰 폼은 필드 상태와 제출 상태를 분리하고 중복 제출을 막습니다."
    ],
    "mistake": "placeholder를 label 대신 사용하면 입력 후 필드 의미를 확인하기 어렵습니다.",
    "practice": "이메일 필드와 형식 검증을 추가하세요.",
    "code": "<script setup>\nimport {ref,computed} from \"vue\"\nconst title=ref(\"\")\nconst error=computed(()=>title.value.length>0&&title.value.trim().length<3)\n</script>\n<template><main><form @submit.prevent><label>강좌명 <input v-model.trim=\"title\" :aria-invalid=\"error\"></label><p v-if=\"error\" role=\"alert\">세 글자 이상 입력하세요.</p><button :disabled=\"!title||error\">저장</button></form></main></template>"
  },
  {
    "group": "컴포넌트",
    "title": "props 계약과 검증",
    "description": "부모 입력을 읽기 전용 props로 선언합니다.",
    "explanation": "defineProps로 컴포넌트 입력의 이름, 타입, 필수 여부와 기본값을 선언합니다. TypeScript를 쓰면 컴파일 시 계약을 더 정밀하게 검증할 수 있습니다.",
    "details": [
      "props는 단방향이므로 자식에서 직접 변경하지 않고 로컬 초깃값이 필요하면 의도를 문서화합니다.",
      "객체 기본값은 인스턴스 간 공유를 피하도록 factory 함수가 필요한 Options API 규칙을 이해합니다."
    ],
    "mistake": "props를 직접 변경하면 다음 부모 렌더에서 덮이고 데이터 흐름을 추적하기 어렵습니다.",
    "practice": "level prop과 기본값을 추가하세요.",
    "code": "<script setup>\nconst props=defineProps({title:{type:String,required:true},completed:{type:Boolean,default:false}})\n</script>\n<template><main><h1>{{ props.title }}</h1><p>{{ props.completed ? \"완료\" : \"학습 중\" }}</p></main></template>"
  },
  {
    "group": "컴포넌트",
    "title": "emit으로 사건 전달",
    "description": "자식이 부모에 변경 의도를 사용자 정의 이벤트로 알립니다.",
    "explanation": "defineEmits는 자식이 발생시키는 사건의 이름과 payload 계약을 선언합니다. 부모는 @이벤트로 받아 상태 소유권을 유지합니다.",
    "details": [
      "update, submit처럼 무슨 일이 일어났는지 나타내고 부모 구현을 지시하는 이름은 피합니다.",
      "payload는 필요한 최소 데이터로 유지하고 원본 객체를 자식이 변경하지 않습니다."
    ],
    "mistake": "emit과 props 직접 변경을 함께 사용하면 변경 출처가 둘이 됩니다.",
    "practice": "reset 사건과 버튼을 추가하세요.",
    "code": "<script setup>\nimport {ref} from \"vue\"\nconst count=ref(0)\nconst emit=defineEmits([\"changed\"])\nfunction increase(){count.value++;emit(\"changed\",count.value)}\n</script>\n<template><main><button @click=\"increase\">증가</button><p>{{ count }}</p><small>changed 사건 payload도 개발자 도구에서 확인할 수 있습니다.</small></main></template>"
  },
  {
    "group": "컴포넌트",
    "title": "slot으로 UI 합성",
    "description": "부모가 자식 레이아웃의 콘텐츠 영역을 채웁니다.",
    "explanation": "slot은 자식이 구조와 스타일을 제공하면서 부모가 콘텐츠를 전달하는 합성 수단입니다. 이름 있는 slot과 slot props로 여러 영역과 데이터를 노출할 수 있습니다.",
    "details": [
      "상속보다 slot과 props 합성을 우선하면 결합이 낮은 UI API를 만들기 쉽습니다.",
      "slot 기본 콘텐츠는 부모가 아무것도 전달하지 않았을 때만 렌더됩니다."
    ],
    "mistake": "slot props로 자식 내부 상태 전체를 노출하면 캡슐화가 약해집니다.",
    "practice": "footer 이름 slot을 추가하세요.",
    "code": "<script setup>\nimport {defineComponent,h} from \"vue\"\nconst Card=defineComponent({setup(_,ctx){return()=>h(\"article\",{class:\"card\"},[h(\"header\",ctx.slots.header?.()),h(\"section\",ctx.slots.default?.())])}})\n</script>\n<template><main><Card><template #header><h1>Vue 합성</h1></template><p>부모가 본문을 채웁니다.</p></Card></main></template>\n<style>.card{padding:16px;border:1px solid #42b883}</style>"
  },
  {
    "group": "상태와 생명주기",
    "title": "watch와 watchEffect",
    "description": "반응형 값 변경에 따른 부수 효과를 의존성 방식에 맞게 실행합니다.",
    "explanation": "watch는 지정한 source의 이전값과 새값을 받고, watchEffect는 동기 실행 중 읽은 의존성을 자동 추적합니다. 파생값 계산에는 computed를 우선합니다.",
    "details": [
      "검색 요청 같은 비동기 작업은 cleanup으로 오래된 작업을 취소합니다.",
      "deep watch는 큰 객체 전체를 순회할 수 있어 필요한 속성 getter를 source로 지정합니다."
    ],
    "mistake": "watch 안에서 감시 중인 값을 무조건 다시 변경하면 반복 실행이 생깁니다.",
    "practice": "검색어가 비었을 때 기록하지 않도록 조건을 추가하세요.",
    "code": "<script setup>\nimport {ref,watch,watchEffect} from \"vue\"\nconst query=ref(\"\"),history=ref([]),summary=ref(\"현재 검색어: 빈 값\")\nwatch(query,(value,oldValue)=>{history.value.push((oldValue||\"빈 값\")+\" → \"+(value||\"빈 값\"))})\nwatchEffect(()=>{summary.value=\"현재 검색어: \"+(query.value||\"빈 값\")})\n</script>\n<template><main><label>검색 <input v-model=\"query\"></label><p>{{ summary }}</p><ul><li v-for=\"(item,index) in history\" :key=\"index\">{{ item }}</li></ul></main></template>"
  },
  {
    "group": "상태와 생명주기",
    "title": "생명주기와 자원 정리",
    "description": "마운트 후 설정하고 언마운트 전에 외부 자원을 정리합니다.",
    "explanation": "onMounted는 DOM이 연결된 뒤 실행되고 onUnmounted는 컴포넌트 제거 전에 호출됩니다. 타이머와 이벤트 구독은 같은 참조로 정리해야 합니다.",
    "details": [
      "컴포넌트 setup 자체에서 만든 반응형 effect는 보통 자동 정리되지만 외부 API 자원은 직접 해제합니다.",
      "SSR에서는 브라우저 전용 API가 서버에 없으므로 mounted 경계나 환경 검사를 사용합니다."
    ],
    "mistake": "익명 리스너를 등록하고 다른 익명 함수로 removeEventListener하면 제거되지 않습니다.",
    "practice": "visibilitychange 리스너를 등록하고 정리하세요.",
    "code": "<script setup>\nimport {ref,onMounted,onUnmounted} from \"vue\"\nconst seconds=ref(0)\nlet timer\nonMounted(()=>timer=setInterval(()=>seconds.value++,500))\nonUnmounted(()=>clearInterval(timer))\n</script>\n<template><main><h1>학습 시간 {{ seconds }}초</h1></main></template>"
  },
  {
    "group": "재사용과 데이터",
    "title": "composable 설계",
    "description": "반응형 상태 로직을 use 함수로 추출합니다.",
    "explanation": "composable은 ref, computed, 생명주기 Hook을 조합해 재사용 가능한 상태와 동작을 반환합니다. UI 구조가 아니라 로직 계약을 공유합니다.",
    "details": [
      "반환값을 ref로 유지하면 구조 분해해도 반응성이 유지됩니다.",
      "호출마다 독립 상태가 생성되며 전역 공유가 목적이면 별도 store를 사용합니다."
    ],
    "mistake": "composable 모듈 최상위에 상태를 두면 의도치 않게 모든 호출이 상태를 공유합니다.",
    "practice": "step 인수를 추가하고 2씩 증가하는 카운터를 만드세요.",
    "code": "<script setup>\nimport {ref} from \"vue\"\nfunction useCounter(initial=0){const count=ref(initial);const increase=()=>count.value++;const reset=()=>count.value=initial;return{count,increase,reset}}\nconst {count,increase,reset}=useCounter(5)\n</script>\n<template><main><h1>{{ count }}</h1><button @click=\"increase\">증가</button><button @click=\"reset\">초기화</button></main></template>"
  },
  {
    "group": "재사용과 데이터",
    "title": "비동기 요청과 취소",
    "description": "요청의 로딩·오류·성공 상태와 취소를 관리합니다.",
    "explanation": "fetch 요청마다 AbortController를 만들고 새 요청이나 언마운트 때 취소합니다. HTTP 상태와 JSON 구조도 확인해야 합니다.",
    "details": [
      "오래된 응답이 최신 검색 결과를 덮지 않도록 요청 순서나 취소를 관리합니다.",
      "서버 캐시가 필요하면 TanStack Query Vue 같은 검증된 도구의 정책을 검토합니다."
    ],
    "mistake": "catch에서 AbortError까지 사용자 오류로 표시하면 정상 취소가 실패처럼 보입니다.",
    "practice": "다시 시도 버튼과 오류 상태를 추가하세요.",
    "code": "<script setup>\nimport {ref,onMounted,onUnmounted} from \"vue\"\nconst course=ref(null),error=ref(\"\");const controller=new AbortController()\nonMounted(async()=>{try{const r=await fetch('data:application/json,{\"title\":\"Vue 실무\"}',{signal:controller.signal});if(!r.ok)throw new Error(\"HTTP \"+r.status);course.value=await r.json()}catch(e){if(e.name!==\"AbortError\")error.value=e.message}})\nonUnmounted(()=>controller.abort())\n</script>\n<template><main><p v-if=\"error\" role=\"alert\">{{ error }}</p><h1 v-else-if=\"course\">{{ course.title }}</h1><p v-else>불러오는 중...</p></main></template>"
  },
  {
    "group": "실무 Vue",
    "title": "Vue Router의 경로 모델",
    "description": "경로와 화면 컴포넌트의 매핑 및 이동을 이해합니다.",
    "explanation": "Vue Router는 routes 배열로 URL과 컴포넌트를 연결하고 history 구현을 선택합니다. 동적 segment, query, navigation guard의 책임을 구분합니다.",
    "details": [
      "실제 앱에서는 createWebHistory를 사용하고 서버가 모든 경로를 index.html로 돌려주게 배포를 설정합니다.",
      "권한 검사는 클라이언트 guard만 믿지 말고 서버 API에서도 수행합니다."
    ],
    "mistake": "라우트 이름과 path를 섞어 하드코딩하면 경로 변경 영향이 커집니다.",
    "practice": "/courses/:id 동적 경로를 추가하고 params를 확인하세요.",
    "code": "<script setup>\nimport {createRouter,createMemoryHistory} from \"vue-router\"\nimport {ref} from \"vue\"\nconst Home={template:\"<p>홈 화면</p>\"},Course={template:\"<p>강좌 화면</p>\"}\nconst router=createRouter({history:createMemoryHistory(),routes:[{path:\"/\",component:Home},{path:\"/course\",component:Course}]})\nconst path=ref(\"/\")\nasync function move(next){await router.push(next);path.value=router.currentRoute.value.fullPath}\n</script>\n<template><main><h1>현재 경로 {{ path }}</h1><button @click=\"move('/')\">홈</button><button @click=\"move('/course')\">강좌</button></main></template>"
  },
  {
    "group": "실무 Vue",
    "title": "Pinia store와 action",
    "description": "여러 화면이 공유하는 업무 상태와 변경 규칙을 store로 관리합니다.",
    "explanation": "Pinia store는 state, getter, action을 이름 있는 단위로 묶습니다. 컴포넌트 로컬 상태와 서버 캐시까지 모두 store에 넣지 않고 공유 필요성과 수명을 기준으로 선택합니다.",
    "details": [
      "action은 업무 사건을 표현하고 state 직접 변경 경로를 줄여 추적 가능성을 높입니다.",
      "storeToRefs를 사용하면 구조 분해 후에도 state와 getter 반응성이 유지됩니다."
    ],
    "mistake": "API 응답 전체와 임시 폼 입력을 하나의 전역 store에 모으면 수명과 초기화가 복잡해집니다.",
    "practice": "remove action과 남은 항목 getter를 추가하세요.",
    "code": "<script setup>\nimport {createPinia,defineStore,setActivePinia,storeToRefs} from \"pinia\"\nsetActivePinia(createPinia())\nconst useTasks=defineStore(\"tasks\",{state:()=>({items:[]}),getters:{count:s=>s.items.length},actions:{add(title){this.items.push({id:crypto.randomUUID(),title})}}})\nconst store=useTasks();const {items,count}=storeToRefs(store)\n</script>\n<template><main><button @click=\"store.add('Vue 복습')\">추가</button><p>{{ count }}개</p><ul><li v-for=\"item in items\" :key=\"item.id\">{{ item.title }}</li></ul></main></template>"
  },
  {
    "group": "품질과 프로젝트",
    "title": "접근 가능한 Vue 폼",
    "description": "네이티브 HTML과 반응형 오류 상태로 접근 가능한 입력을 만듭니다.",
    "explanation": "label, button, aria-describedby를 올바르게 연결하고 오류를 색뿐 아니라 텍스트로 제공합니다. Vue directive는 접근성 의미를 자동으로 보장하지 않습니다.",
    "details": [
      "조건부 오류가 생길 때 입력의 aria-invalid와 설명 id를 함께 갱신합니다.",
      "제출 후 첫 오류로 포커스를 이동하는 정책도 실제 폼에서 검토합니다."
    ],
    "mistake": "클릭 가능한 div는 키보드와 disabled 동작을 직접 재구현해야 합니다.",
    "practice": "이메일 형식 검증을 추가하세요.",
    "code": "<script setup>\nimport {ref,computed} from \"vue\"\nconst name=ref(\"\");const error=computed(()=>name.value.length>0&&name.value.length<2)\n</script>\n<template><main><label for=\"name\">이름</label><input id=\"name\" v-model=\"name\" :aria-invalid=\"error\" :aria-describedby=\"error?'name-error':undefined\"><p v-if=\"error\" id=\"name-error\" role=\"alert\">두 글자 이상 입력하세요.</p><button :disabled=\"!name||error\">등록</button></main></template>"
  },
  {
    "group": "품질과 프로젝트",
    "title": "학습 업무 보드",
    "description": "반응형 상태·computed·폼·목록 전이를 업무형 화면으로 통합합니다.",
    "explanation": "원본 tasks를 ref로 소유하고 완료 개수는 computed로 계산합니다. 입력 검증과 추가·완료 사건을 함수로 분리합니다.",
    "details": [
      "API를 연결할 때 중복 제출, 실패 복구, 서버 검증과 낙관적 업데이트 정책을 정합니다.",
      "컴포넌트가 커지면 Form, TaskList와 composable/store 경계로 나누고 각 계약을 테스트합니다."
    ],
    "mistake": "완료 개수를 별도 ref로 함께 수정하면 tasks와 쉽게 불일치합니다.",
    "practice": "삭제와 전체·진행·완료 필터를 추가하세요.",
    "code": "<script setup>\nimport {ref,computed} from \"vue\"\nconst title=ref(\"\"),tasks=ref([{id:\"1\",title:\"Vue 복습\",done:false}])\nconst completed=computed(()=>tasks.value.filter(t=>t.done).length)\nfunction add(){const value=title.value.trim();if(!value)return;tasks.value.push({id:crypto.randomUUID(),title:value,done:false});title.value=\"\"}\n</script>\n<template><main><h1>학습 업무</h1><form @submit.prevent=\"add\"><input v-model=\"title\" aria-label=\"새 업무\"><button>추가</button></form><ul><li v-for=\"task in tasks\" :key=\"task.id\"><label><input v-model=\"task.done\" type=\"checkbox\">{{ task.title }}</label></li></ul><p>완료 {{ completed }}/{{ tasks.length }}</p></main></template>"
  }
] satisfies FrameworkTopic[];

export const vueLessons = frameworkLessons("VUE", topics);
