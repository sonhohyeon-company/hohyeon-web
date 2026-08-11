import type { Lesson } from "./lessons";

function completeCareerExample(title: string, code: { html?: string; css?: string; javascript?: string }) {
  if (title === "성능과 리소스 로딩") {
    return {
      ...code,
      html: `<main class="demo"><h1>강좌 표지</h1><img src="https://placehold.co/800x450/e8f3ed/176b45?text=Course" width="800" height="450" fetchpriority="high" alt="SQL 강좌 표지"><p>첫 화면 이미지는 크기와 높은 우선순위를 미리 알립니다.</p><img src="https://placehold.co/800x450/f3f7f4/526159?text=Below" width="800" height="450" loading="lazy" alt="본문 아래에 놓인 지연 로딩 예제"><p>첫 화면 밖 이미지는 필요할 때 받습니다.</p><code>&lt;script src="/app.js" defer&gt;&lt;/script&gt;</code></main>`,
    };
  }

  if (title === "이벤트 루프와 microtask") {
    return {
      ...code,
      javascript: `const output = document.querySelector("#output");
const lines = [];
const write = value => {
  lines.push(value);
  output.textContent = lines.join(" → ");
};

write("동기 1");
setTimeout(() => write("timer"), 0);
Promise.resolve().then(() => write("microtask"));
write("동기 2");`,
    };
  }

  if (title === "테스트 가능한 모듈 설계") {
    return {
      ...code,
      javascript: `${code.javascript?.replace("output.textContent", 'document.querySelector("#output").textContent') ?? ""}`,
    };
  }

  if (title === "실무 프로젝트: 상태와 API") {
    return {
      ...code,
      javascript: `const loadButton = document.querySelector("#load");
const cancelButton = document.querySelector("#cancel");
const statusElement = document.querySelector("#status");
const listElement = document.querySelector("#list");
let activeController = null;

function request(signal) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => resolve({
      ok: true,
      status: 200,
      json: async () => [{ id: 1, title: "SQL" }, { id: 2, title: "Java" }],
    }), 500);
    signal.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(new DOMException("요청 취소", "AbortError"));
    }, { once: true });
  });
}

cancelButton.addEventListener("click", () => activeController?.abort());
loadButton.addEventListener("click", async () => {
  activeController?.abort();
  const controller = new AbortController();
  activeController = controller;
  loadButton.disabled = true;
  cancelButton.disabled = false;
  statusElement.textContent = "불러오는 중";
  listElement.replaceChildren();
  try {
    const response = await request(controller.signal);
    if (!response.ok) throw new Error("HTTP " + response.status);
    const items = await response.json();
    if (!Array.isArray(items) || !items.every(item => Number.isInteger(item.id) && typeof item.title === "string")) {
      throw new TypeError("응답 형식 오류");
    }
    statusElement.textContent = items.length ? "완료" : "결과 없음";
    for (const item of items) {
      const listItem = document.createElement("li");
      listItem.textContent = item.title;
      listElement.append(listItem);
    }
  } catch (error) {
    statusElement.textContent = error.name === "AbortError" ? "요청을 취소했습니다." : "실패: " + error.message;
  } finally {
    if (activeController === controller) {
      activeController = null;
      loadButton.disabled = false;
      cancelButton.disabled = true;
    }
  }
});`,
    };
  }

  return code;
}

function careerLesson(track: string, group: string, title: string, description: string, explanation: string, details: string[], mistake: string, practice: string, code: { html?: string; css?: string; javascript?: string }): Lesson {
  const completedCode = completeCareerExample(title, code);
  return {
    id: `${track.toLowerCase()}-${title.toLowerCase().replace(/[^a-z0-9가-힣]+/g, "-").replace(/^-|-$/g, "")}`,
    track, group, title, description, explanation, details, mistake, practice,
    points: [description, details[0], "작은 정상 사례뿐 아니라 실패·경계 사례까지 검증합니다."],
    html: completedCode.html ?? "",
    css: completedCode.css ?? "",
    javascript: completedCode.javascript ?? "",
  };
}

export const careerLessons: Lesson[] = [
  careerLesson("HTML", "HTML Production", "서버와 연결되는 폼 설계", "브라우저 폼과 서버 요청 계약을 함께 설계합니다.", "실무 폼은 입력 화면만 만드는 일이 아니라 name·method·enctype·검증 오류·중복 제출·접근성을 서버 계약과 맞추는 작업입니다.", ["label과 입력을 연결하고 서버가 기대하는 안정적인 name을 사용합니다.", "클라이언트 검증은 빠른 피드백이고 서버 검증은 신뢰 경계입니다. 두 곳의 규칙이 달라지지 않도록 공통 스키마나 계약 테스트를 둡니다.", "제출 중 버튼 상태, 성공 후 이동, 필드별 오류와 전체 오류, 키보드 포커스 이동까지 한 흐름으로 테스트합니다."], "disabled 입력은 제출되지 않고 checkbox는 선택되지 않으면 값 자체가 없다는 점을 놓치기 쉽습니다.", "이메일 오류 메시지를 aria-describedby로 연결하고 필수 동의 checkbox를 추가하세요.", {html:`<form class="demo"><h1>회원 등록</h1><label for="email">이메일</label><input id="email" name="email" type="email" required aria-describedby="email-help"><small id="email-help">업무용 이메일을 입력하세요.</small><label><input name="terms" type="checkbox" required> 이용약관 동의</label><button>등록</button></form>`,css:`body{font-family:system-ui;background:#f3f7f4}.demo{display:grid;gap:12px;max-width:420px;margin:30px auto;padding:24px;background:white}input{padding:10px;border:1px solid #9aa8a0}button{padding:11px;background:#176b45;color:white;border:0}`}),
  careerLesson("HTML", "HTML Production", "성능과 리소스 로딩", "이미지·스크립트·폰트가 렌더링에 미치는 영향을 줄입니다.", "HTML 성능은 파일 크기뿐 아니라 어떤 리소스를 언제 발견하고 어떤 우선순위로 내려받는지에 좌우됩니다.", ["img의 width·height는 초기 비율을 알려 레이아웃 이동을 줄이고 loading=lazy는 첫 화면 밖 이미지에 사용합니다.", "script defer는 HTML 파싱과 병렬로 받고 DOM 완성 뒤 순서대로 실행합니다. type=module도 기본적으로 지연 실행됩니다.", "preload와 fetchpriority는 정말 중요한 첫 화면 자원에 제한해 네트워크 우선순위 경쟁을 만들지 않습니다."], "첫 화면 핵심 이미지까지 무조건 lazy로 두면 LCP가 늦어질 수 있습니다.", "첫 이미지에는 크기와 높은 우선순위를, 아래 이미지는 lazy를 적용한 이유를 설명하세요.", {html:`<main class="demo"><h1>강좌 표지</h1><img src="https://placehold.co/800x450/e8f3ed/176b45?text=Course" width="800" height="450" fetchpriority="high" alt="SQL 강좌 표지"><p>이미지 크기를 미리 알면 로딩 중에도 문단 위치가 유지됩니다.</p></main>`,css:`body{font-family:system-ui}.demo{max-width:640px;margin:auto}.demo img{display:block;width:100%;height:auto}`}),
  careerLesson("HTML", "HTML Production", "HTML 종합 프로젝트 리뷰", "업무용 상세 페이지를 구조·접근성·검색·성능 기준으로 검수합니다.", "완성된 화면은 태그 수가 아니라 사용자 작업이 가능한지로 평가합니다. landmark, 제목 개요, 키보드 순서, 폼 이름, 이미지 대체 텍스트와 메타데이터를 체크리스트로 리뷰합니다.", ["HTML만 켠 상태에서도 정보 순서와 링크 목적이 이해되어야 합니다.", "자동 검사 도구 결과를 출발점으로 삼고 키보드·화면 읽기·확대·느린 네트워크를 직접 확인합니다.", "검수 결과는 재현 단계와 기대 동작을 포함한 이슈로 남겨 수정 후 회귀 테스트합니다."], "ARIA를 많이 추가하면 접근성이 좋아진다고 생각하지 마세요. 가능한 네이티브 요소를 먼저 사용합니다.", "article 안에 작성자·시간·목차·관련 링크를 의미에 맞게 추가하세요.", {html:`<main><article class="demo"><header><p>SQL · 12분</p><h1>느린 쿼리 분석하기</h1></header><nav aria-label="글 목차"><a href="#plan">실행 계획</a></nav><section id="plan"><h2>실행 계획</h2><p>측정한 뒤 가장 큰 비용부터 줄입니다.</p></section><footer><a href="/learn">SQL 강좌로 돌아가기</a></footer></article></main>`,css:`body{font-family:system-ui;line-height:1.7}.demo{max-width:65ch;margin:auto;padding:24px}a{color:#176b45;text-underline-offset:3px}`}),

  careerLesson("CSS", "CSS Production", "컴포넌트 CSS 구조", "역할·상태·변형을 예측 가능한 이름과 계층으로 관리합니다.", "실무 CSS는 한 화면을 꾸미는 것보다 변경 범위를 통제하는 것이 중요합니다. 낮은 specificity, 명확한 컴포넌트 경계, 토큰과 상태 이름으로 규칙의 소유권을 드러냅니다.", ["reset·base·component·utility의 순서를 cascade layer로 정하고 컴포넌트는 class 하나를 중심으로 작성합니다.", "색·간격·글꼴은 사용자 정의 속성으로 의미 있는 토큰을 만들되 모든 숫자를 변수화하지 않습니다.", "hover뿐 아니라 focus-visible, disabled, loading, error와 긴 번역 문자열 상태를 함께 설계합니다."], "DOM 구조에 깊게 의존한 선택자는 마크업 변경 때 연쇄적으로 깨집니다.", "버튼에 danger 변형과 disabled 상태를 추가하되 !important를 쓰지 마세요.", {html:`<main class="demo"><button class="button">저장</button><button class="button button--danger">삭제</button><button class="button" disabled>처리 중</button></main>`,css:`@layer base,components;@layer base{:root{--action:#176b45;--danger:#b42318}button{font:inherit}}@layer components{.button{padding:10px 14px;border:2px solid transparent;background:var(--action);color:white}.button--danger{background:var(--danger)}.button:focus-visible{outline:3px solid #f2b84b;outline-offset:3px}.button:disabled{opacity:.5;cursor:not-allowed}}`}),
  careerLesson("CSS", "CSS Production", "개발자 도구로 레이아웃 디버깅", "적용값·박스·containing block을 순서대로 확인합니다.", "CSS 오류는 속성을 무작정 바꾸기보다 선택자 일치, cascade에서 진 선언, computed value, 실제 박스 크기와 부모 제약을 차례로 확인해야 빨리 찾을 수 있습니다.", ["잘린 요소는 고정 height, overflow, min-width와 Grid/Flex 자식의 min-size를 확인합니다.", "겹침은 stacking context를 만든 transform·opacity·position과 z-index가 비교되는 범위를 확인합니다.", "브라우저 Grid·Flex overlay와 접근성 트리를 함께 사용하면 배치와 의미 문제를 분리할 수 있습니다."], "z-index 숫자를 계속 키워도 서로 다른 stacking context 사이 순서는 바뀌지 않을 수 있습니다.", ".content가 줄어들 수 있도록 필요한 최소 너비 규칙을 추가하세요.", {html:`<main class="layout"><aside>좁은 메뉴</aside><section class="content"><h1>아주 긴 제목도 컨테이너 밖으로 밀어내지 않습니다</h1><pre>very_long_value_without_a_natural_break_point_2026</pre></section></main>`,css:`*{box-sizing:border-box}body{margin:0;font-family:system-ui}.layout{display:grid;grid-template-columns:180px minmax(0,1fr);gap:16px}.layout>*{padding:18px}.content{min-width:0;background:#e8f3ed}.content pre{max-width:100%;overflow:auto}`}),
  careerLesson("CSS", "CSS Production", "CSS 종합 프로젝트 검수", "반응 상태·브라우저·접근성·성능을 포함해 화면을 인수합니다.", "완성 화면은 대표 데스크톱 한 장이 아니라 지원 viewport와 입력 방식에서 모든 상태가 작동해야 합니다.", ["작은 화면, 200% 확대, 긴 글자, 키보드, touch, reduced motion, dark/forced colors를 점검합니다.", "지원 브라우저 기준은 분석 데이터와 제품 요구로 정하고 새 문법에는 fallback이나 점진적 향상을 적용합니다.", "사용하지 않는 대형 CSS, layout thrashing을 유발하는 애니메이션과 웹폰트 로딩을 성능 도구로 측정합니다."], "픽셀 단위 스크린샷 일치만 통과하고 콘텐츠 증가와 포커스 이동을 놓치지 마세요.", "카드에 긴 제목, focus, disabled, 좁은 컨테이너 상태를 추가해 깨지는 곳을 찾으세요.", {html:`<main class="cards"><article><h1>운영 환경에서 매우 긴 강좌 제목도 안전하게 표시하기</h1><p>상태와 콘텐츠 변화까지 확인합니다.</p><button>열기</button></article><article><h1>비공개 강좌</h1><button disabled>준비 중</button></article></main>`,css:`*{box-sizing:border-box}.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:16px;font-family:system-ui}.cards article{min-width:0;padding:18px;border:1px solid #ccd8d0}.cards h1{overflow-wrap:anywhere;font-size:20px}.cards button{min-height:44px}.cards button:focus-visible{outline:3px solid #176b45}`}),

  careerLesson("JAVASCRIPT", "JS Production", "이벤트 루프와 microtask", "동기 코드·Promise·timer의 실행 순서를 예측합니다.", "JavaScript 한 실행 맥락은 call stack의 동기 작업을 끝낸 뒤 microtask queue를 비우고 다음 task를 처리합니다. Promise 콜백은 microtask, setTimeout 콜백은 task이므로 0ms라도 순서가 다릅니다.", ["긴 동기 계산은 렌더링과 입력을 막으므로 Worker로 옮기거나 작은 작업으로 나눕니다.", "microtask를 끝없이 예약해도 다음 렌더링과 task가 굶을 수 있습니다.", "비동기 오류와 취소를 호출 경계까지 전달하고 UI의 오래된 요청 결과를 무시하도록 request id나 AbortController를 사용합니다."], "await가 브라우저 전체를 멈추는 것이 아니라 현재 async 함수의 나머지를 예약한다는 점을 구분하세요.", "두 번째 Promise와 timer를 추가하고 실행 순서를 먼저 적은 뒤 확인하세요.", {html:`<main class="demo"><h1>실행 순서</h1><pre id="output"></pre></main>`,css:`.demo{font-family:system-ui;padding:24px}`,javascript:`const lines=[];const write=value=>{lines.push(value);output.textContent=lines.join(" → ");};write("동기 1");setTimeout(()=>write("timer"),0);Promise.resolve().then(()=>write("microtask"));write("동기 2");`}),
  careerLesson("JAVASCRIPT", "JS Production", "테스트 가능한 모듈 설계", "순수 로직과 브라우저·네트워크 의존성을 분리합니다.", "테스트하기 쉬운 코드는 계산 로직이 DOM과 fetch를 직접 잡지 않고 입력을 받아 결과를 반환합니다. 부수 효과는 얇은 경계 함수에 모으고 의존성은 매개변수로 전달합니다.", ["정상·경계·실패 사례를 Arrange-Act-Assert 구조로 만들고 구현 세부가 아니라 관찰 가능한 결과를 검증합니다.", "시간·난수·네트워크는 주입하거나 fake로 교체해 테스트를 결정적으로 만듭니다.", "단위 테스트만으로 브라우저 통합을 보장할 수 없어 폼 제출과 주요 사용자 흐름은 통합·E2E 테스트를 추가합니다."], "private 함수 호출 횟수 같은 구현 세부에 묶인 테스트는 리팩터링 때 가치 없이 깨집니다.", "음수 수량이 들어오면 오류가 나는 테스트와 구현을 추가하세요.", {html:`<main class="demo"><h1>테스트 결과</h1><pre id="output"></pre></main>`,javascript:`function total(items){return items.reduce((sum,item)=>sum+item.price*item.quantity,0);}function assertEqual(actual,expected,name){if(actual!==expected)throw new Error(name+": expected "+expected+", got "+actual);return "PASS "+name;}const results=[assertEqual(total([{price:1000,quantity:2}]),2000,"합계"),assertEqual(total([]),0,"빈 장바구니")];output.textContent=results.join("\\n");`}),
  careerLesson("JAVASCRIPT", "JS Production", "실무 프로젝트: 상태와 API", "로딩·성공·빈 결과·실패·취소 상태를 갖춘 목록을 구현합니다.", "API 화면은 성공 데이터만 그리는 코드가 아니라 요청 생명주기를 관리하는 코드입니다. 이전 요청을 취소하고 HTTP 상태와 데이터 구조를 검증하며 모든 UI 상태를 명시합니다.", ["상태를 idle/loading/success/empty/error로 모델링하면 서로 모순되는 spinner와 오류가 동시에 보이는 문제를 줄입니다.", "응답을 신뢰하지 말고 필요한 필드 타입을 검증하며 사용자 문자열은 textContent로 출력합니다.", "재시도는 멱등성, backoff, 네트워크 상태를 고려하고 사용자가 다시 시도할 방법을 제공합니다."], "컴포넌트가 사라진 뒤 완료된 요청이 상태를 갱신하지 않도록 취소와 정리를 구현하세요.", "request의 결과를 빈 배열과 실패로 바꿔 모든 상태를 표시하세요.", {html:`<main class="demo"><button id="load">강좌 불러오기</button><button id="cancel" type="button" disabled>취소</button><p id="status">대기 중</p><ul id="list"></ul></main>`,css:`.demo{font-family:system-ui;padding:24px}button{padding:10px}`,javascript:`let activeController=null;function request(signal){return new Promise((resolve,reject)=>{const timer=setTimeout(()=>resolve([{id:1,title:"SQL"},{id:2,title:"Java"}]),500);signal.addEventListener("abort",()=>{clearTimeout(timer);reject(new DOMException("요청 취소","AbortError"))},{once:true})})}cancel.addEventListener("click",()=>activeController?.abort());load.addEventListener("click",async()=>{activeController?.abort();const controller=new AbortController();activeController=controller;load.disabled=true;cancel.disabled=false;status.textContent="불러오는 중";list.replaceChildren();try{const items=await request(controller.signal);if(!Array.isArray(items)||!items.every(item=>Number.isInteger(item.id)&&typeof item.title==="string"))throw new TypeError("응답 형식 오류");status.textContent=items.length?"완료":"결과 없음";for(const item of items){const li=document.createElement("li");li.textContent=item.title;list.append(li);}}catch(error){status.textContent=error.name==="AbortError"?"요청을 취소했습니다.":"실패: "+error.message;}finally{if(activeController===controller){activeController=null;load.disabled=false;cancel.disabled=true;}}});`}),

  careerLesson("PYTHON", "실무 Python 심화", "타입 검사 가능한 모델", "타입 힌트와 dataclass로 데이터 계약을 표현합니다.", "Python 타입 힌트는 런타임 강제가 아니라 정적 분석과 IDE가 오류를 일찍 찾게 하는 계약입니다. Optional, collection generic, Protocol을 사용하되 외부 입력은 런타임 검증이 필요합니다.", ["도메인 모델은 유효하지 않은 상태를 만들기 어렵게 하고 함수의 입력·반환 타입을 공개 API로 관리합니다.", "mypy나 pyright를 CI에서 같은 설정으로 실행하고 any가 경계를 넘어 퍼지는 지점을 줄입니다.", "dict 남용보다 dataclass·TypedDict·검증 모델을 목적에 맞게 선택합니다."], "타입 힌트만 추가하면 JSON 입력이 자동 검증된다고 생각하지 마세요.", "discount가 0~1 범위를 벗어나면 거부하도록 모델을 보강하세요.", {javascript:`from dataclasses import dataclass
from typing import Optional, Protocol

class Priced(Protocol):
    name: str
    price: int

@dataclass(frozen=True)
class Product:
    name: str
    price: int

def total(products: list[Priced]) -> int:
    return sum(product.price for product in products)

def find_product(products: list[Product], name: str) -> Optional[Product]:
    return next((product for product in products if product.name == name), None)

items = [Product("키보드", 50000), Product("마우스", 30000)]
print("합계:", total(items))
print("검색:", find_product(items, "마우스"))`}),
  careerLesson("PYTHON", "실무 Python 심화", "asyncio 비동기 작업", "I/O 대기 작업을 구조화하고 취소·시간 제한을 처리합니다.", "asyncio는 하나의 event loop에서 coroutine이 I/O 대기 때 실행권을 양보하게 합니다. CPU 계산을 빨라지게 하지 않으며 blocking 함수를 그대로 호출하면 전체 loop를 막습니다.", ["독립 작업은 TaskGroup이나 gather로 구조화하고 timeout과 cancellation을 정상 제어 흐름으로 처리합니다.", "동시 요청 수는 Semaphore와 connection pool로 제한해 상대 서버와 자신의 파일 descriptor를 보호합니다.", "코루틴을 생성만 하고 await하지 않으면 실행 완료와 오류를 잃습니다."], "async 함수 안에서 time.sleep을 호출하지 말고 asyncio.sleep이나 비동기 라이브러리를 사용하세요.", "세 작업을 동시에 실행하고 전체 제한 시간을 적용해보세요.", {javascript:`import asyncio

async def fetch(name: str, delay: float) -> str:
    await asyncio.sleep(delay)
    return f"{name} 완료"

async def main() -> None:
    try:
        results = await asyncio.wait_for(
            asyncio.gather(fetch("A", 0.1), fetch("B", 0.05), fetch("C", 0.08)),
            timeout=0.5,
        )
        print(*results, sep="\\n")
    except asyncio.TimeoutError:
        print("전체 제한 시간을 초과했습니다.")

asyncio.run(main())`}),
  careerLesson("PYTHON", "실무 Python 심화", "DB-API와 트랜잭션", "파라미터 바인딩과 연결 수명 주기로 SQLite를 다룹니다.", "Python DB-API는 연결과 cursor, execute, commit/rollback의 공통 형태를 제공합니다. 값은 placeholder로 바인딩합니다. sqlite3 연결의 with 블록은 성공 시 commit하고 예외 시 rollback하지만 연결 자체는 닫지 않으므로, 바깥쪽 contextlib.closing이 연결 종료를 맡습니다.", ["트랜잭션 경계는 repository 호출 하나가 아니라 업무 작업 전체를 기준으로 서비스 계층에서 정합니다.", "결과를 전부 fetchall하지 말고 데이터 규모에 따라 streaming·pagination을 사용합니다.", "운영에서는 pool 크기, query timeout, 재시도 가능한 오류와 로그의 개인정보 노출을 설정합니다."], "f-string으로 SQL과 사용자 입력을 합치면 인젝션 위험이 생깁니다.", "같은 email 삽입 실패가 전체 트랜잭션을 되돌리는지 확인하세요.", {javascript:`import sqlite3
from contextlib import closing

with closing(sqlite3.connect(":memory:")) as connection:
    connection.execute("CREATE TABLE users(id INTEGER PRIMARY KEY, email TEXT UNIQUE)")
    with connection:
        connection.executemany("INSERT INTO users(email) VALUES (?)", [("a@example.com",), ("b@example.com",)])

    try:
        with connection:
            connection.execute("INSERT INTO users(email) VALUES (?)", ("a@example.com",))
    except sqlite3.IntegrityError:
        print("중복 삽입을 rollback했습니다.")

    rows = connection.execute("SELECT id, email FROM users WHERE email LIKE ?", ("%@example.com",))
    for row in rows:
        print(row)`}),
  careerLesson("PYTHON", "실무 Python 심화", "CLI 인수와 핵심 로직 분리", "argparse 입력 처리와 계산 로직을 분리합니다.", "CLI 진입점은 문자열 인수를 해석하고 도움말과 종료 코드를 제공하며, 실제 계산은 일반 함수에 맡겨 터미널 없이도 테스트할 수 있게 합니다.", ["argparse에서 타입·필수값·선택지를 검증하고 파싱된 값만 핵심 함수에 전달합니다.", "환경 설정 오류와 사용자 입력 오류를 구분해 이해 가능한 메시지와 실패 종료 코드를 반환합니다.", "계산 함수가 print나 전역 argv를 직접 사용하지 않으면 단위 테스트와 다른 인터페이스에서 재사용하기 쉽습니다."], "핵심 함수 안에서 sys.argv를 직접 읽으면 테스트 입력을 주입하기 어렵습니다.", "--limit 인수를 받아 입력 숫자의 앞부분만 집계하도록 확장하세요.", {javascript:`import argparse

def summarize(values: list[int]) -> dict[str, int]:
    return {"count": len(values), "total": sum(values)}

parser = argparse.ArgumentParser()
parser.add_argument("values", nargs="*", type=int, default=[10, 20, 30])
args = parser.parse_args([])  # 웹 실습에서는 빈 인수로 실행
print(summarize(args.values))`}),
  careerLesson("PYTHON", "실무 Python 심화", "종합 프로젝트: 배치 처리", "재실행 가능하고 관측 가능한 데이터 배치를 설계합니다.", "업무 배치는 파일을 한 번 읽고 끝나는 스크립트가 아니라 입력 검증, 부분 실패, 중복 실행, 체크포인트와 운영 지표를 가진 프로그램입니다.", ["입력 한 행의 오류가 전체 작업을 중단할지 별도 오류 파일로 보낼지 업무 정책을 정합니다.", "idempotency key와 upsert를 사용해 같은 입력을 재처리해도 결과가 중복되지 않게 합니다.", "처리 수·성공·실패·소요 시간과 실행 id를 구조화 로그와 metric으로 남깁니다."], "예외를 출력만 하고 성공 종료 코드로 끝내면 스케줄러가 실패를 알 수 없습니다.", "중복 id와 음수 금액을 가진 행을 추가하고 성공·실패 집계를 구현하세요.", {javascript:`from dataclasses import dataclass
from time import perf_counter

@dataclass(frozen=True)
class Row:
    id: int
    amount: int

def process(rows: list[Row]) -> tuple[dict[int, int], list[str], dict[str, object]]:
    started = perf_counter()
    saved: dict[int, int] = {}
    errors: list[str] = []
    checkpoint = 0
    for index, row in enumerate(rows, start=1):
        if row.amount < 0:
            errors.append(f"id={row.id}: 음수 금액")
            checkpoint = index
            continue
        # id를 idempotency key로 사용한 메모리 upsert 예제입니다.
        saved[row.id] = row.amount
        checkpoint = index
    metrics = {
        "run_id": "batch-demo-001",
        "processed": checkpoint,
        "succeeded": checkpoint - len(errors),
        "failed": len(errors),
        "elapsed_ms": round((perf_counter() - started) * 1000, 3),
        "checkpoint": checkpoint,
    }
    return saved, errors, metrics

saved, errors, metrics = process([Row(1, 1000), Row(2, -1), Row(1, 1200)])
print("saved", saved)
print("errors", errors)
print("metrics", metrics)`}),

  careerLesson("JAVA", "실무 Java 심화", "equals와 hashCode 계약", "값 객체의 동등성과 hash 기반 컬렉션 동작을 맞춥니다.", "equals가 같은 두 객체는 반드시 같은 hashCode를 반환해야 HashMap과 HashSet에서 같은 키로 취급됩니다. 식별 엔티티와 값 객체의 동등성 기준을 섞지 않습니다.", ["불변 필드를 기준으로 equals와 hashCode를 만들고 상속 계층에서 대칭성·추이성이 깨지지 않는지 검토합니다.", "IDE 생성 코드나 record를 사용하더라도 어떤 필드가 업무상 동일성을 뜻하는지 먼저 결정합니다.", "컬렉션에 넣은 뒤 hashCode 기준 필드를 바꾸면 객체를 다시 찾지 못할 수 있습니다."], "equals만 재정의하고 hashCode를 빼면 HashSet에 논리적으로 같은 값이 중복될 수 있습니다.", "CourseId 두 개를 HashSet에 넣어 크기가 1인지 확인하세요.", {javascript:`import java.util.*;

public class Main {
  static final class CourseId {
    private final long value;
    CourseId(long value) { this.value = value; }
    public boolean equals(Object other) { return this == other || other instanceof CourseId && value == ((CourseId) other).value; }
    public int hashCode() { return Long.hashCode(value); }
  }
  public static void main(String[] args) {
    Set<CourseId> ids = new HashSet<CourseId>();
    ids.add(new CourseId(10)); ids.add(new CourseId(10));
    System.out.println(ids.size());
  }
}`}),
  careerLesson("JAVA", "실무 Java 심화", "CompletableFuture 비동기 조합", "독립 작업을 조합하고 전용 executor와 오류 경로를 관리합니다.", "CompletableFuture는 비동기 결과를 변환·결합할 수 있지만 기본 common pool을 무분별하게 사용하면 다른 작업과 자원을 경쟁합니다. 업무별 제한된 Executor와 timeout을 둡니다.", ["thenApply는 값을 변환하고 thenCompose는 Future를 반환하는 작업을 평탄화하며 allOf는 독립 작업을 기다립니다.", "예외를 exceptionally로 기본값 처리할지 호출자에게 전달할지 업무 의미에 따라 결정합니다.", "요청 thread에서 join을 남발하면 비동기의 이점을 잃고 thread starvation이 생길 수 있습니다."], "비동기 작업 안에서 MDC 같은 thread-local 문맥이 자동 전달된다고 가정하지 마세요.", "두 계산을 thenCombine으로 합치고 한 작업 실패를 처리하세요.", {javascript:`import java.util.concurrent.*;

public class Main {
  public static void main(String[] args) throws Exception {
    ExecutorService pool = Executors.newFixedThreadPool(2);
    try {
      CompletableFuture<Integer> price = CompletableFuture.supplyAsync(() -> 50000, pool);
      CompletableFuture<Integer> quantity = CompletableFuture.supplyAsync(() -> 2, pool);
      int total = price.thenCombine(quantity, (p, q) -> p * q).get(2, TimeUnit.SECONDS);
      System.out.println(total);
    } finally { pool.shutdown(); }
  }
}`}),
  careerLesson("JAVA", "실무 Java 심화", "트랜잭션 경계와 롤백", "여러 상태 변경을 하나의 작업으로 묶고 실패 시 이전 값으로 되돌립니다.", "트랜잭션은 관련 변경이 전부 성공하거나 전부 취소되도록 경계를 만듭니다. 실습에서는 두 계좌 잔액의 이전 상태를 보관하고 검증 실패가 발생하면 rollback하는 흐름을 직접 실행합니다.", ["업무 작업을 시작하기 전 상태를 확보하고 모든 검증과 변경이 성공한 뒤에만 결과를 확정합니다.", "실제 JDBC에서는 autoCommit을 끄고 성공 시 commit, 예외 시 rollback하며 Connection·PreparedStatement·ResultSet을 닫습니다.", "트랜잭션 내부에 사용자 입력 대기나 외부 API 호출을 두지 않아 잠금 시간을 짧게 유지합니다."], "첫 번째 값만 변경한 뒤 예외를 삼키면 두 계좌의 합계가 깨집니다.", "잔액보다 큰 금액을 전달해 catch의 rollback 이후 두 잔액이 유지되는지 출력하세요.", {javascript:`public class Main {
  static final class Transaction {
    int balanceA = 10000, balanceB = 5000;
    void transfer(int amount) {
      int oldA = balanceA, oldB = balanceB;
      try { if (amount <= 0 || balanceA < amount) throw new IllegalArgumentException("invalid amount"); balanceA -= amount; balanceB += amount; }
      catch (RuntimeException error) { rollback(oldA, oldB); throw error; }
    }
    void rollback(int oldA, int oldB) { balanceA = oldA; balanceB = oldB; }
  }
  public static void main(String[] args) {
    Transaction tx = new Transaction();
    tx.transfer(3000);
    System.out.println("성공: " + tx.balanceA + ", " + tx.balanceB);
    try { tx.transfer(8000); }
    catch (IllegalArgumentException error) { System.out.println("롤백: " + tx.balanceA + ", " + tx.balanceB); }
  }
}`}),
  careerLesson("JAVA", "실무 Java 심화", "단위 테스트와 경계값", "정상값·경계값·잘못된 값을 자동 검증합니다.", "단위 테스트는 입력을 준비하고 함수를 실행한 뒤 반환값이나 예외를 검증합니다. 실습은 외부 라이브러리 없이 assertion helper를 만들어 할인 계산의 0원과 정상 경계를 실행합니다.", ["한 테스트에는 판단 이유가 분명한 사례를 두고 실패 메시지에 기대값과 실제값을 남깁니다.", "0, 최소·최대 허용값과 범위 밖 값처럼 조건이 바뀌는 경계를 우선 검증합니다.", "실제 프로젝트에서는 같은 사례를 JUnit의 @Test와 assertThrows로 옮기고 빌드의 test 단계에서 항상 실행합니다."], "정상 사례 하나만 통과하면 범위 검증과 예외 계약의 오류를 발견할 수 없습니다.", "할인율 100과 101을 추가하고 101에서 예외가 발생하는지 검증하세요.", {javascript:`public class Main {
  static int discount(int price, int rate) {
    if (price < 0 || rate < 0 || rate > 100) throw new IllegalArgumentException();
    return price * (100 - rate) / 100;
  }
  static void assertEquals(int expected, int actual) { if (expected != actual) throw new AssertionError(expected + " != " + actual); }
  public static void main(String[] args) { assertEquals(8000, discount(10000, 20)); assertEquals(0, discount(0, 20)); System.out.println("PASS"); }
}`}),
  careerLesson("JAVA", "실무 Java 심화", "종합 프로젝트: 주문 서비스", "도메인 규칙·오류·트랜잭션·테스트 가능성을 함께 설계합니다.", "실무 서비스는 Controller에 모든 로직을 쓰지 않고 입력 변환, 도메인 규칙, 저장소, 외부 결제를 경계로 나눕니다. 핵심 use case는 프레임워크 없이 테스트 가능해야 합니다.", ["Order가 자신의 상태 전이를 지키게 하고 Service는 여러 객체와 저장소의 작업 순서를 조정합니다.", "중복 요청 id, 재고 부족, 결제 실패, 저장 실패에서 최종 상태와 보상 정책을 명시합니다.", "로그에는 orderId·requestId를 구조화해 남기고 금액·상태 전이 metric과 실패율 alert를 둡니다."], "예외를 모두 RuntimeException 하나로 바꾸면 재시도 가능 오류와 사용자 입력 오류를 구분할 수 없습니다.", "취소된 주문을 다시 결제하지 못하게 하고 테스트를 추가하세요.", {javascript:`import java.util.*;

public class Main {
  enum Status { CREATED, PAID, CANCELLED }
  static final class Order {
    private final long id; private final int amount; private Status status = Status.CREATED;
    Order(long id, int amount) { if (amount <= 0) throw new IllegalArgumentException(); this.id=id; this.amount=amount; }
    void pay() { if (status != Status.CREATED) throw new IllegalStateException("cannot pay " + status); status=Status.PAID; }
    public String toString() { return "Order " + id + ": " + amount + " / " + status; }
  }
  public static void main(String[] args) { Order order=new Order(1,50000); order.pay(); System.out.println(order); }
}`}),
];
