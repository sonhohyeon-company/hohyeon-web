import { frameworkLessons, type FrameworkTopic } from "./framework-lesson-builder";

const topics = [
  {
    "group": "React 기초",
    "title": "React의 렌더링 모델",
    "description": "상태로부터 화면을 계산하는 선언적 UI 모델을 이해합니다.",
    "explanation": "컴포넌트는 현재 props와 state를 입력으로 JSX를 반환합니다. DOM 수정 명령을 나열하기보다 상태가 뜻하는 화면을 선언하면 React가 변경을 반영합니다.",
    "details": [
      "렌더 함수는 같은 입력에 같은 JSX를 반환하도록 순수하게 유지하고 네트워크 요청과 저장소 변경은 이벤트 또는 Effect 경계에 둡니다.",
      "개발 모드 StrictMode의 추가 실행에서도 문제가 없도록 렌더 중 외부 값을 변경하지 않습니다."
    ],
    "mistake": "렌더링 중 배열을 수정하거나 fetch를 호출하면 재렌더마다 부수 효과가 반복됩니다.",
    "practice": "loggedIn을 false로 바꿔 화면이 데이터에서 다시 계산되는지 확인하세요.",
    "code": "const session={loggedIn:true,name:\"민수\"};\nexport default function App(){return <main><h1>{session.loggedIn?session.name+\"님, 반갑습니다\":\"로그인이 필요합니다\"}</h1><p>화면은 현재 데이터의 함수입니다.</p></main>}"
  },
  {
    "group": "React 기초",
    "title": "함수 컴포넌트와 합성",
    "description": "UI를 책임이 분명한 함수 컴포넌트로 나누고 조합합니다.",
    "explanation": "컴포넌트는 대문자로 시작하는 함수이며 JSX를 반환합니다. 페이지를 의미 있는 단위로 나누면 각 부분을 독립적으로 읽고 검증할 수 있습니다.",
    "details": [
      "분리 기준은 줄 수보다 책임과 변경 이유이며 함께 바뀌는 마크업은 가까이 둡니다.",
      "컴포넌트를 일반 함수처럼 호출하지 말고 <CourseCard />로 렌더링해야 Hook 규칙과 생명주기가 유지됩니다."
    ],
    "mistake": "모든 태그를 컴포넌트로 쪼개면 이동 비용만 늘고 책임은 보이지 않습니다.",
    "practice": "CourseCard에 level 입력을 추가해 서로 다른 카드 두 개를 표시하세요.",
    "code": "function CourseCard({title,level}){return <article><h2>{title}</h2><p>{level}</p></article>}\nexport default function App(){return <main><h1>학습 대시보드</h1><CourseCard title=\"React\" level=\"기초\"/><CourseCard title=\"Next.js\" level=\"실무\"/></main>}"
  },
  {
    "group": "React 기초",
    "title": "JSX와 표현식",
    "description": "JSX에서 JavaScript 값과 HTML 구조를 안전하게 조합합니다.",
    "explanation": "JSX의 중괄호에는 표현식을 넣으며 className처럼 DOM과 이름이 다른 속성이 있습니다. 문자열은 기본적으로 escape되어 일반 사용자 텍스트가 HTML로 실행되지 않습니다.",
    "details": [
      "문은 중괄호 안에 직접 넣지 말고 렌더 전에 값을 계산하거나 조건식과 map 같은 표현식을 사용합니다.",
      "여러 형제 요소는 의미 있는 부모나 Fragment 하나로 감쌉니다."
    ],
    "mistake": "검증하지 않은 입력을 dangerouslySetInnerHTML에 전달하면 XSS가 발생할 수 있습니다.",
    "practice": "quantity를 바꿔 합계가 표현식으로 다시 계산되는지 확인하세요.",
    "code": "export default function App(){\n  const product=\"키보드\",price=72000,quantity=2;\n  const options=[\"무선\",\"한글 배열\"];\n  return <main><h1>{product}</h1><p>{price.toLocaleString()}원 × {quantity}개</p><ul>{options.map(option=><li key={option}>{option}</li>)}</ul><strong>합계 {(price*quantity).toLocaleString()}원</strong></main>;\n}"
  },
  {
    "group": "React 기초",
    "title": "props와 단방향 데이터 흐름",
    "description": "부모가 자식에게 읽기 전용 입력을 전달합니다.",
    "explanation": "props는 부모가 자식의 표시와 동작을 설정하는 입력입니다. 자식은 props를 바꾸지 않고 변경 의도를 콜백으로 부모에 알립니다.",
    "details": [
      "구조 분해와 기본값으로 필요한 입력을 명확히 하고 boolean 이름은 completed처럼 의미가 드러나게 작성합니다.",
      "객체와 배열 props도 내부를 수정하지 말고 소유자인 부모가 새 값을 만들어 갱신합니다."
    ],
    "mistake": "props를 state에 무조건 복사하면 두 값의 동기화 기준이 모호해집니다.",
    "practice": "featured prop을 추가해 대표 강좌에만 별표를 표시하세요.",
    "code": "function Course({title,level=\"입문\",completed=false}){return <article><h2>{title}</h2><p>{level} · {completed?\"완료\":\"학습 중\"}</p></article>}\nexport default function App(){return <main><Course title=\"React 상태\" level=\"기초\"/><Course title=\"React 배포\" completed/></main>}"
  },
  {
    "group": "React 기초",
    "title": "조건부 렌더링",
    "description": "로딩·실패·빈 결과·성공 상태를 구분해 표시합니다.",
    "explanation": "일반 if, 삼항 연산자, &&로 상태에 맞는 UI를 선택합니다. 업무 상태를 명시적으로 모델링하면 사용자가 현재 상황과 다음 행동을 이해할 수 있습니다.",
    "details": [
      "복잡한 조건은 중첩 JSX보다 상태별 조기 반환이나 이름 있는 변수로 분리합니다.",
      "count && 요소는 count가 0일 때 0을 출력할 수 있으므로 count > 0처럼 boolean을 만듭니다."
    ],
    "mistake": "오류와 빈 목록을 같은 화면으로 처리하면 요청 실패인지 데이터 부재인지 구분할 수 없습니다.",
    "practice": "status를 loading과 error로 바꿔 각 화면을 확인하세요.",
    "code": "function Result({status,items}){if(status===\"loading\")return <p>불러오는 중...</p>;if(status===\"error\")return <p role=\"alert\">요청 실패</p>;if(!items.length)return <p>강좌가 없습니다.</p>;return <ul>{items.map(x=><li key={x.id}>{x.title}</li>)}</ul>}\nexport default function App(){return <main><h1>강좌</h1><Result status=\"success\" items={[{id:1,title:\"React\"}]}/></main>}"
  },
  {
    "group": "React 기초",
    "title": "목록과 안정적인 key",
    "description": "배열을 요소 목록으로 바꾸고 항목 정체성을 보존합니다.",
    "explanation": "map은 데이터 배열을 JSX 배열로 변환합니다. key는 추가·삭제·정렬 때 기존 컴포넌트 상태를 올바른 데이터와 연결합니다.",
    "details": [
      "DB id처럼 형제 사이에서 안정적이고 고유한 값을 key로 사용합니다.",
      "정렬 가능한 목록에서 index key를 쓰면 입력과 포커스가 다른 행에 붙을 수 있습니다."
    ],
    "mistake": "Math.random으로 key를 만들면 매번 모든 항목이 새 컴포넌트로 교체됩니다.",
    "practice": "세 번째 강좌를 추가하고 hours 순으로 정렬하세요.",
    "code": "const courses=[{id:\"react\",title:\"React\",hours:24},{id:\"vue\",title:\"Vue\",hours:20}];\nexport default function App(){return <main><ul>{courses.map(course=><li key={course.id}><b>{course.title}</b> {course.hours}시간</li>)}</ul></main>}"
  },
  {
    "group": "상태와 이벤트",
    "title": "이벤트 처리",
    "description": "사용자 행동을 핸들러로 받아 상태 변경 의도를 표현합니다.",
    "explanation": "onClick에는 호출 결과가 아니라 함수를 전달합니다. 핸들러는 이벤트 객체를 받을 수 있고 브라우저 기본 동작을 막아야 할 때만 preventDefault를 사용합니다.",
    "details": [
      "구현 함수는 handleSave, 자식에 전달하는 prop은 onSave처럼 사건 중심으로 이름 붙입니다.",
      "렌더 중 handleSave()를 호출하면 반복 렌더의 원인이 되므로 함수 참조를 전달합니다."
    ],
    "mistake": "stopPropagation을 습관적으로 사용하면 상위 이벤트 위임과 분석 처리를 막습니다.",
    "practice": "초기화 버튼과 handleReset을 추가하세요.",
    "code": "import {useState} from \"react\";\nexport default function App(){const [message,setMessage]=useState(\"저장 전\");return <main><button onClick={()=>setMessage(\"저장했습니다\")}>저장</button><p aria-live=\"polite\">{message}</p></main>}"
  },
  {
    "group": "상태와 이벤트",
    "title": "useState와 상태 스냅샷",
    "description": "컴포넌트가 렌더 사이에 기억할 값을 state로 관리합니다.",
    "explanation": "useState는 현재 렌더의 값과 다음 렌더를 요청하는 setter를 반환합니다. setter 직후 현재 함수의 값은 바뀌지 않으며 각 렌더는 자신의 스냅샷을 봅니다.",
    "details": [
      "화면에 영향을 주고 렌더 사이에 유지되어야 하는 값만 state로 둡니다.",
      "객체와 배열은 직접 수정하지 않고 새 값으로 교체합니다."
    ],
    "mistake": "지역 변수는 재렌더 때 초기화되고 바꿔도 렌더를 요청하지 않습니다.",
    "practice": "값이 0 아래로 내려가지 않는 감소 버튼을 추가하세요.",
    "code": "import {useState} from \"react\";\nexport default function App(){const [count,setCount]=useState(0);return <main><h1>완료 {count}개</h1><button onClick={()=>setCount(count+1)}>완료 추가</button></main>}"
  },
  {
    "group": "상태와 이벤트",
    "title": "함수형 상태 업데이트",
    "description": "이전 상태에 의존하는 연속 업데이트를 정확하게 처리합니다.",
    "explanation": "React는 이벤트의 상태 업데이트를 모아 처리합니다. 다음 값이 이전 값에 의존하면 setter에 업데이터 함수를 전달해 대기열의 최신 값을 받습니다.",
    "details": [
      "업데이터는 current를 변경하지 않고 다음 값을 반환하는 순수 함수여야 합니다.",
      "항상 함께 바뀌는 상태가 많다면 객체나 reducer로 전이를 모델링합니다."
    ],
    "mistake": "setCount(count+1)을 세 번 호출하면 같은 스냅샷을 사용해 3 증가하지 않을 수 있습니다.",
    "practice": "한 번 클릭에 5가 증가하도록 바꾸세요.",
    "code": "import {useState} from \"react\";\nexport default function App(){const [count,setCount]=useState(0);function addThree(){setCount(v=>v+1);setCount(v=>v+1);setCount(v=>v+1)}return <main><h1>{count}</h1><button onClick={addThree}>3 증가</button></main>}"
  },
  {
    "group": "상태와 이벤트",
    "title": "제어 컴포넌트 폼",
    "description": "입력값을 state에 연결하고 제출 경계에서 검증합니다.",
    "explanation": "제어 입력은 value를 state에서 받고 onChange로 갱신합니다. 표시와 제출의 출처가 하나라 검증과 초기화가 예측 가능합니다.",
    "details": [
      "label을 연결하고 서버에서도 같은 업무 규칙을 다시 검증합니다.",
      "큰 상위 트리의 재렌더를 피하려면 폼 상태를 필요한 하위 컴포넌트 가까이에 둡니다."
    ],
    "mistake": "value만 지정하고 onChange를 빠뜨리면 수정할 수 없는 입력이 됩니다.",
    "practice": "제목이 3자 미만이면 제출을 막고 오류 문구를 표시하세요.",
    "code": "import {useState} from \"react\";\nexport default function App(){const [title,setTitle]=useState(\"\");const [saved,setSaved]=useState(\"\");function submit(e){e.preventDefault();setSaved(title.trim())}return <main><form onSubmit={submit}><label>강좌명 <input value={title} onChange={e=>setTitle(e.target.value)}/></label><button>저장</button></form><p>{saved&&\"저장: \"+saved}</p></main>}"
  },
  {
    "group": "상태 설계",
    "title": "상태 끌어올리기",
    "description": "여러 컴포넌트가 공유하는 상태를 가장 가까운 공통 부모에 둡니다.",
    "explanation": "두 자식이 같은 값을 표시하거나 변경해야 하면 공통 부모가 상태를 소유하고 값과 콜백을 내려줍니다.",
    "details": [
      "실제로 공유하는 가장 가까운 부모를 선택해 불필요한 렌더 범위를 줄입니다.",
      "같은 정보를 여러 state에 중복 저장하지 않고 하나를 원본으로 둡니다."
    ],
    "mistake": "각 자식이 복사 상태를 가지면 어느 값이 최신인지 결정하기 어렵습니다.",
    "practice": "두 번째 Summary 컴포넌트에서 남은 진도를 표시하세요.",
    "code": "import {useState} from \"react\";\nfunction Slider({value,onChange}){return <input type=\"range\" min=\"0\" max=\"100\" value={value} onChange={e=>onChange(Number(e.target.value))}/>}\nfunction Summary({value}){return <p>{value}% · {value===100?\"완료\":\"학습 중\"}</p>}\nexport default function App(){const [progress,setProgress]=useState(35);return <main><Slider value={progress} onChange={setProgress}/><Summary value={progress}/></main>}"
  },
  {
    "group": "상태 설계",
    "title": "useReducer로 상태 전이 모델링",
    "description": "복잡한 변경 규칙을 action과 reducer로 모읍니다.",
    "explanation": "useReducer는 현재 상태와 action으로 다음 상태를 계산합니다. 가능한 사건을 명시하면 여러 핸들러에 흩어진 규칙을 한곳에서 검토할 수 있습니다.",
    "details": [
      "reducer는 외부 값을 바꾸지 않는 순수 함수로 작성합니다.",
      "action에는 사건 type과 전이에 필요한 최소 데이터만 넣습니다."
    ],
    "mistake": "reducer 안에서 API를 호출하면 재실행과 단위 테스트가 어려워집니다.",
    "practice": "remove action과 삭제 버튼을 추가하세요.",
    "code": "import {useReducer} from \"react\";\nfunction reducer(state,action){switch(action.type){case \"add\":return [...state,{id:crypto.randomUUID(),title:action.title}];default:return state}}\nexport default function App(){const [items,dispatch]=useReducer(reducer,[]);return <main><button onClick={()=>dispatch({type:\"add\",title:\"React 복습\"})}>추가</button><ul>{items.map(x=><li key={x.id}>{x.title}</li>)}</ul></main>}"
  },
  {
    "group": "상태 설계",
    "title": "Context의 범위와 책임",
    "description": "멀리 떨어진 자식에 공통 설정을 전달합니다.",
    "explanation": "Context는 theme, locale, 인증 정보처럼 넓은 범위에서 읽는 값을 중간 props 없이 제공합니다. Provider 값이 바뀌면 소비자가 재렌더됩니다.",
    "details": [
      "모든 상태를 하나의 Context에 넣지 말고 변경 빈도와 소비 범위로 나눕니다.",
      "Provider 값으로 매 렌더 새 객체를 만들 때 소비 범위를 점검합니다."
    ],
    "mistake": "의미 있는 Provider 없이 기본값만 사용하면 설정 누락이 조용히 숨을 수 있습니다.",
    "practice": "언어 Context를 추가해 버튼 문구를 바꾸세요.",
    "code": "import {createContext,useContext,useState} from \"react\";\nconst ThemeContext=createContext(\"light\");\nfunction Panel(){const theme=useContext(ThemeContext);return <p>현재 테마: {theme}</p>}\nexport default function App(){const [theme,setTheme]=useState(\"light\");return <ThemeContext.Provider value={theme}><main><button onClick={()=>setTheme(v=>v===\"light\"?\"dark\":\"light\")}>전환</button><Panel/></main></ThemeContext.Provider>}"
  },
  {
    "group": "Effect와 재사용",
    "title": "Effect와 정리 함수",
    "description": "외부 시스템을 상태와 동기화하고 구독을 정리합니다.",
    "explanation": "useEffect는 렌더가 반영된 뒤 브라우저 API, 네트워크, 타이머 같은 외부 시스템과 동기화합니다. 반환 함수는 다음 실행 전과 제거 시 자원을 정리합니다.",
    "details": [
      "Effect가 읽는 반응형 값은 dependency에 포함하고 단순 계산은 렌더 중 처리합니다.",
      "설정과 정리를 대칭으로 만들어 StrictMode의 setup-cleanup-setup에서도 문제가 없게 합니다."
    ],
    "mistake": "타이머를 만들고 clearInterval하지 않으면 다시 마운트할 때 중복됩니다.",
    "practice": "document.title도 seconds 값과 함께 갱신하세요.",
    "code": "import {useEffect,useState} from \"react\";\nexport default function App(){const [seconds,setSeconds]=useState(0);useEffect(()=>{const id=setInterval(()=>setSeconds(v=>v+1),500);return()=>clearInterval(id)},[]);return <main><h1>학습 시간</h1><p>{seconds}초</p></main>}"
  },
  {
    "group": "Effect와 재사용",
    "title": "커스텀 Hook",
    "description": "상태ful 로직을 이름 있는 Hook으로 재사용합니다.",
    "explanation": "커스텀 Hook은 use로 시작하며 다른 Hook을 조합해 상태와 동작을 반환합니다. UI가 아니라 상태 로직의 계약을 공유합니다.",
    "details": [
      "각 Hook 호출은 독립 상태를 가지며 공유가 필요하면 Context 같은 명시적 수단을 사용합니다.",
      "Hook은 컴포넌트나 다른 Hook의 최상위에서만 호출합니다."
    ],
    "mistake": "조건문 안에서 Hook을 호출하면 호출 순서가 렌더마다 달라집니다.",
    "practice": "step 인수를 받아 원하는 크기로 증가하도록 확장하세요.",
    "code": "import {useState} from \"react\";\nfunction useCounter(initial=0){const [value,setValue]=useState(initial);return {value,increase:()=>setValue(v=>v+1),reset:()=>setValue(initial)}}\nexport default function App(){const counter=useCounter(3);return <main><h1>{counter.value}</h1><button onClick={counter.increase}>증가</button><button onClick={counter.reset}>초기화</button></main>}"
  },
  {
    "group": "데이터와 품질",
    "title": "데이터 요청과 취소",
    "description": "로딩·실패·성공 상태와 오래된 요청 취소를 처리합니다.",
    "explanation": "Effect에서 AbortController를 만들고 정리 시 취소하면 화면이 바뀐 뒤 늦게 온 응답이 이전 상태를 덮는 일을 줄일 수 있습니다.",
    "details": [
      "response.ok와 응답 구조를 확인하고 오류, 빈 데이터, 재시도 UI를 분리합니다.",
      "서버 데이터 캐시가 필요하면 검증된 라이브러리나 프레임워크 기능으로 중복 요청과 재검증을 관리합니다."
    ],
    "mistake": "fetch가 resolve됐다는 이유만으로 404와 500을 성공 처리하지 마세요.",
    "practice": "다시 시도 버튼과 실패 상태를 추가하세요.",
    "code": "import {useEffect,useState} from \"react\";\nexport default function App(){const [course,setCourse]=useState(null);const [error,setError]=useState(\"\");useEffect(()=>{const controller=new AbortController();fetch('data:application/json,{\"title\":\"React 실무\",\"lessons\":18}',{signal:controller.signal}).then(r=>{if(!r.ok)throw new Error(\"HTTP \"+r.status);return r.json()}).then(setCourse).catch(e=>{if(e.name!==\"AbortError\")setError(e.message)});return()=>controller.abort()},[]);return <main>{error?<p role=\"alert\">{error}</p>:course?<h1>{course.title}: {course.lessons}강</h1>:<p>불러오는 중...</p>}</main>}"
  },
  {
    "group": "데이터와 품질",
    "title": "접근 가능한 폼",
    "description": "의미 있는 HTML과 오류 연결로 키보드·보조기기 사용을 지원합니다.",
    "explanation": "React에서도 접근성의 출발점은 label, button, fieldset 같은 올바른 HTML입니다. 오류 메시지를 입력과 연결하고 색 외의 정보로 상태를 전달합니다.",
    "details": [
      "클릭 가능한 div보다 button을 사용해 키보드, 이름, disabled 동작을 기본 제공받습니다.",
      "검증 실패 시 aria-invalid와 aria-describedby로 원인을 연결합니다."
    ],
    "mistake": "ARIA를 많이 붙이는 것이 네이티브 HTML보다 자동으로 더 접근 가능한 것은 아닙니다.",
    "practice": "이메일 입력과 형식 오류를 추가하세요.",
    "code": "import {useId,useState} from \"react\";\nexport default function App(){const id=useId();const [name,setName]=useState(\"\");const error=name.length>0&&name.length<2;return <main><label htmlFor={id}>이름</label><input id={id} value={name} onChange={e=>setName(e.target.value)} aria-invalid={error} aria-describedby={error?id+\"-error\":undefined}/>{error&&<p id={id+\"-error\"} role=\"alert\">두 글자 이상 입력하세요.</p>}<button disabled={!name||error}>등록</button></main>}"
  },
  {
    "group": "실무 프로젝트",
    "title": "학습 업무 보드",
    "description": "컴포넌트·reducer·폼·파생 상태를 업무형 화면으로 통합합니다.",
    "explanation": "입력, 도메인 상태 전이, 파생 목록과 빈 상태를 함께 다룹니다. reducer는 업무 규칙을 소유하고 컴포넌트는 action을 전달합니다.",
    "details": [
      "완료 개수는 tasks에서 계산하고 같은 정보를 별도 state로 중복 저장하지 않습니다.",
      "API 저장을 붙일 때 중복 제출 방지, 실패 복구, 서버 검증과 낙관적 업데이트 정책을 설계합니다."
    ],
    "mistake": "입력, API, 필터와 렌더를 큰 컴포넌트 하나에 쌓으면 테스트와 변경 영향이 커집니다.",
    "practice": "삭제 action과 진행 중 항목 필터를 추가하세요.",
    "code": "import {useReducer,useState} from \"react\";\nfunction reducer(tasks,a){if(a.type===\"add\")return [...tasks,{id:crypto.randomUUID(),title:a.title,done:false}];if(a.type===\"toggle\")return tasks.map(t=>t.id===a.id?{...t,done:!t.done}:t);return tasks}\nexport default function App(){const [tasks,dispatch]=useReducer(reducer,[{id:\"1\",title:\"React 복습\",done:false}]);const [title,setTitle]=useState(\"\");function submit(e){e.preventDefault();if(!title.trim())return;dispatch({type:\"add\",title:title.trim()});setTitle(\"\")}return <main><h1>학습 업무</h1><form onSubmit={submit}><input value={title} onChange={e=>setTitle(e.target.value)} aria-label=\"새 업무\"/><button>추가</button></form><ul>{tasks.map(t=><li key={t.id}><label><input type=\"checkbox\" checked={t.done} onChange={()=>dispatch({type:\"toggle\",id:t.id})}/>{t.title}</label></li>)}</ul><p>완료 {tasks.filter(t=>t.done).length}/{tasks.length}</p></main>}"
  }
] satisfies FrameworkTopic[];

export const reactLessons = frameworkLessons("REACT", topics);
