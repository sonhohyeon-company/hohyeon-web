import type { Lesson } from "./lessons";

type PythonTopic = {
  group: string;
  title: string;
  description: string;
  explanation: string;
  syntax: string;
  mechanics: string;
  production: string;
  mistake: string;
  practice: string;
  code: string;
};

function topic(
  group: string,
  title: string,
  description: string,
  explanation: string,
  syntax: string,
  mechanics: string,
  production: string,
  mistake: string,
  practice: string,
  code: string,
): PythonTopic {
  return { group, title, description, explanation, syntax, mechanics, production, mistake, practice, code };
}

const pythonTopics: PythonTopic[] = [
  topic("Python 시작", "Python 소개", "Python이 어떤 언어이고 어디에 쓰이는지 이해합니다.", "Python은 코드를 위에서 아래로 읽어 실행하는 범용 프로그래밍 언어입니다. 문법이 비교적 간결하지만 웹 서버, 자동화, 데이터 분석, 인공지능처럼 실제 서비스에도 널리 사용됩니다. 처음에는 문장을 외우기보다 값이 만들어지고 이름에 저장된 뒤 함수로 전달되는 흐름을 따라가세요.", `print("Hello, Python!")`, "실행기는 소스 코드를 해석해 객체를 만들고 문장을 순서대로 평가합니다. 같은 코드라도 입력과 상태가 달라지면 결과가 달라질 수 있습니다.", "프로젝트에서는 지원할 Python 버전을 먼저 정하고 README와 배포 환경에 기록해야 개발자마다 다른 문법을 사용하는 일을 막을 수 있습니다.", "Python이 쉬워 보인다고 오류 메시지와 자료형을 건너뛰면 뒤에서 문제를 추적하기 어려워집니다.", "출력 문구와 language 변수 값을 바꾸고 실행 순서를 설명해보세요.", `language = "Python"
print("Hello, Python!")
print(language, "학습을 시작합니다.")`),
  topic("Python 시작", "코드 실행 순서", "대입과 함수 호출이 실행되는 순서를 추적합니다.", "Python 파일의 최상위 문장은 첫 줄부터 차례로 실행됩니다. 함수 정의는 함수를 즉시 호출하는 것이 아니라 나중에 사용할 함수 객체를 이름에 연결하는 작업입니다. 코드를 읽을 때 각 줄이 끝난 직후 변수에 어떤 값이 있는지 적어보면 실행 흐름이 선명해집니다.", `값 계산 → 이름에 대입 → 다음 문장 실행`, "오른쪽 표현식을 먼저 계산한 다음 왼쪽 이름에 결과를 연결합니다. 함수 호출은 괄호 안 인수를 먼저 계산한 뒤 함수 본문으로 들어갑니다.", "실무 코드의 최상위 영역에는 설정과 진입점만 두고 중요한 흐름은 작은 함수로 나누면 테스트와 재사용이 쉬워집니다.", "코드의 위아래 위치와 실제 호출 시점을 혼동하지 마세요. 함수 본문은 호출될 때 실행됩니다.", "세 번째 단계 값을 4로 바꾸고 각 출력이 왜 그렇게 되는지 설명하세요.", `step = 1
print("첫 번째:", step)
step = step + 1
print("두 번째:", step)
step = step * 3
print("세 번째:", step)`),
  topic("Python 시작", "들여쓰기와 코드 블록", "공백이 조건문과 함수의 범위를 결정하는 방식을 배웁니다.", "Python은 중괄호 대신 들여쓰기로 코드 블록을 표현합니다. 콜론 다음 줄을 같은 깊이로 들여쓰면 하나의 블록이 되고, 들여쓰기를 되돌리면 블록이 끝납니다. 보통 공백 4칸을 사용하며 탭과 공백을 섞지 않습니다.", `if 조건:\n    실행할 문장`, "if, for, while, def, class처럼 콜론으로 끝나는 문장 다음에는 들여쓴 본문이 필요합니다. 비어 있는 본문을 잠시 만들 때만 pass를 사용합니다.", "포매터와 편집기의 공백 표시 기능을 사용하고 프로젝트 전체에서 공백 4칸 규칙을 유지하면 눈에 잘 보이지 않는 오류를 줄일 수 있습니다.", "모양을 맞추려고 임의의 공백 수를 섞으면 IndentationError가 나거나 문장이 엉뚱한 블록에 들어갑니다.", "temperature를 15와 30으로 각각 바꾸고 어느 문장이 항상 실행되는지 확인하세요.", `temperature = 24

if temperature >= 20:
    print("따뜻한 날입니다.")
    print("가벼운 옷을 준비하세요.")

print("날씨 확인을 마쳤습니다.")`),
  topic("Python 시작", "주석과 읽기 좋은 코드", "주석, 빈 줄, 이름으로 코드의 의도를 전달합니다.", "# 뒤의 내용은 실행되지 않는 주석입니다. 좋은 주석은 코드가 무엇을 하는지 반복하지 않고 왜 이런 선택을 했는지 설명합니다. 짧고 구체적인 이름과 적절한 빈 줄이 대부분의 설명을 대신하도록 작성하세요.", `# 이 줄은 주석입니다`, "주석은 한 줄 끝에도 쓸 수 있지만 너무 길면 코드를 읽기 어렵습니다. 여러 줄 문자열은 문자열 객체이므로 일반 주석과 완전히 같지 않습니다.", "TODO에는 작업 내용뿐 아니라 이슈 번호나 제거 조건을 함께 남겨 영구적인 미완성 메모가 되지 않게 관리합니다.", "비밀번호, 토큰, 개인정보는 주석에도 남기면 안 됩니다. 저장소 기록에 그대로 남을 수 있습니다.", "불필요한 주석 하나를 지우고 discount 이름만으로 계산 의도가 드러나게 바꿔보세요.", `price = 20_000
# 신규 회원에게만 적용하는 첫 구매 할인율
discount_rate = 0.15
final_price = int(price * (1 - discount_rate))
print("결제 금액:", final_price)`),
  topic("Python 시작", "변수와 이름 규칙", "값을 변수에 저장하고 의미 있는 이름을 정합니다.", "변수는 상자가 아니라 객체를 가리키는 이름입니다. 대입하면 이름이 새 객체를 가리키며 자료형을 따로 선언하지 않습니다. 영문 소문자와 밑줄을 사용하는 snake_case가 일반적이고, 대소문자는 서로 다른 이름으로 취급됩니다.", `user_name = "민수"`, "숫자로 시작할 수 없고 공백이나 하이픈을 이름에 넣을 수 없습니다. if, class 같은 예약어도 변수 이름으로 사용할 수 없습니다.", "변수 이름에는 단위와 의미를 포함하세요. timeout_seconds처럼 표현하면 timeout만 쓸 때보다 오해가 줄어듭니다.", "list, str, print 같은 내장 함수 이름을 변수로 덮어쓰면 이후 함수를 호출할 수 없어 혼란을 만듭니다.", "각 변수 이름을 더 구체적으로 바꾸고 사용자 한 명을 추가해 출력하세요.", `user_name = "민수"
completed_lessons = 12
progress_percent = 40.0
print(user_name, completed_lessons, progress_percent)`),
  topic("Python 시작", "출력과 문자열 조합", "print로 여러 값과 출력 형식을 확인합니다.", "print는 학습 결과뿐 아니라 실행 중인 값과 흐름을 확인하는 가장 간단한 도구입니다. 쉼표로 여러 값을 넘기면 기본적으로 공백으로 구분하며 sep와 end로 구분자와 줄 끝을 바꿀 수 있습니다.", `print(value, sep=" ", end="\\n")`, "print는 전달받은 객체를 사람이 읽을 문자열로 바꾼 뒤 표준 출력에 기록합니다. 반환값은 None이므로 출력 결과를 변수에 저장하는 함수가 아닙니다.", "운영 서비스에서는 print 대신 시간, 심각도, 요청 식별자를 남길 수 있는 logging 모듈을 사용하는 편이 추적에 유리합니다.", "print의 반환값을 데이터라고 생각해 변수에 저장하지 마세요. 계산값과 화면 출력은 분리합니다.", "sep를 ' | '로, end를 한 줄 공백으로 바꿔 출력 차이를 확인하세요.", `course = "Python"
lessons = 56
print("강좌", course, lessons, sep=": ")
print("학습", end=" ")
print("시작")`),
  topic("Python 시작", "입력값과 형 변환", "문자열 입력을 필요한 자료형으로 검증해 변환합니다.", "터미널의 input 함수는 사용자가 입력한 값을 항상 문자열로 반환합니다. 이 웹 실습실에서는 반복 가능한 예제를 위해 입력값을 문자열 변수로 준비합니다. 실제 프로그램에서도 외부에서 온 값은 먼저 문자열이라고 생각하고 검증한 뒤 int나 float로 변환하세요.", `age = int(raw_age)`, "int와 float는 올바르지 않은 문자열에서 ValueError를 발생시킵니다. 변환과 범위 검사는 서로 다른 단계이므로 숫자로 바꾼 뒤 허용 범위도 확인해야 합니다.", "API, 폼, 환경변수, CSV 값도 신뢰하지 말고 경계에서 한 번 검증해 내부 코드에는 정제된 값만 전달합니다.", "int('3.5')는 실패합니다. 소수 입력을 허용할지 정책을 먼저 정하고 알맞은 변환을 선택하세요.", "raw_age를 숫자가 아닌 값으로 바꾸고 try/except가 왜 필요한지 예상해보세요.", `raw_age = "24"
age = int(raw_age)
next_age = age + 1
print(f"현재 {age}세, 내년 {next_age}세")`),

  topic("Python 자료형", "자료형과 type", "값마다 다른 자료형과 가능한 연산이 있음을 이해합니다.", "Python의 모든 값은 객체이며 각 객체에는 자료형이 있습니다. int, float, str, bool, list 같은 자료형은 저장 방식과 가능한 연산을 결정합니다. type으로 현재 자료형을 확인할 수 있지만 보통은 값이 제공해야 할 동작을 중심으로 코드를 설계합니다.", `type(value)`, "동적 타입 언어라는 말은 자료형이 없다는 뜻이 아니라 이름이 실행 중 서로 다른 자료형의 객체를 가리킬 수 있다는 뜻입니다.", "한 변수가 중간에 전혀 다른 자료형을 가리키게 만들면 읽기 어렵습니다. 입력 경계에서 변환한 뒤 내부에서는 일관된 타입을 유지하세요.", "숫자 10과 문자열 '10'은 출력 모양은 비슷하지만 더하기 결과와 비교 결과가 다릅니다.", "values에 None과 딕셔너리를 추가하고 자료형 이름을 출력하세요.", `values = [42, 3.14, "Python", True, [1, 2]]
for value in values:
    print(repr(value), "->", type(value).__name__)`),
  topic("Python 자료형", "숫자와 산술 연산", "정수와 실수로 계산하고 나눗셈 연산자를 구분합니다.", "int는 정수, float는 소수점이 있는 실수를 표현합니다. /는 항상 실수 나눗셈, //는 몫, %는 나머지, **는 거듭제곱입니다. 괄호로 계산 순서를 분명하게 표현하세요.", `+  -  *  /  //  %  **`, "큰 정수는 크기 제한 없이 다룰 수 있지만 float는 이진 부동소수점이라 일부 십진수를 정확하게 저장하지 못합니다.", "금액처럼 십진 정확성이 필요하면 Decimal을 고려하고, 비교할 때 float의 단순 동등 비교가 적절한지 판단합니다.", "0.1 + 0.2가 정확히 0.3이라고 가정하지 마세요. 표현 오차가 존재합니다.", "minutes를 바꾸고 시간과 남은 분을 //와 %로 계산하세요.", `minutes = 145
hours = minutes // 60
remaining_minutes = minutes % 60
print(hours, "시간", remaining_minutes, "분")
print("2의 10제곱:", 2 ** 10)`),
  topic("Python 자료형", "Decimal과 정확한 금액", "부동소수점 오차를 피해야 하는 계산을 다룹니다.", "Decimal은 십진 문자열을 기준으로 정확한 십진 계산을 제공합니다. 금액을 만들 때 float를 먼저 거치면 이미 생긴 오차도 함께 전달되므로 문자열에서 Decimal을 생성하는 습관이 중요합니다.", `Decimal("0.1")`, "Decimal과 float를 무심코 섞지 말고 한 계산 흐름에서 숫자 표현 방식을 통일합니다. quantize로 필요한 자릿수와 반올림 규칙을 명시할 수 있습니다.", "결제 시스템에서는 통화별 최소 단위, 세금 반올림 시점, 합계 검증 규칙을 도메인 정책으로 고정해야 합니다.", "Decimal(0.1)과 Decimal('0.1')은 같다고 생각하기 쉽지만 전자는 float의 근삿값을 가져옵니다.", "할인율을 15%로 바꾸고 최종 금액을 소수 둘째 자리로 반올림하세요.", `from decimal import Decimal, ROUND_HALF_UP

price = Decimal("19.90")
quantity = 3
discount_rate = Decimal("0.10")
total = price * quantity * (1 - discount_rate)
print(total.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP))`),
  topic("Python 자료형", "문자열 기초", "문자열을 만들고 길이와 문자를 조회합니다.", "str은 유니코드 문자들의 변경 불가능한 순서입니다. 작은따옴표와 큰따옴표는 같은 역할이며 문자열 안에 포함된 따옴표에 맞춰 선택합니다. len은 문자 수를, 인덱스는 0부터 특정 문자를 조회합니다.", `text = "Python"; text[0]`, "문자열은 불변이라 text[0]에 새 문자를 대입할 수 없습니다. 변경이 필요하면 조각을 합쳐 새 문자열을 만듭니다.", "사용자에게 보이는 글자의 수와 내부 유니코드 코드 포인트 수가 항상 같지는 않으므로 복잡한 길이 제한은 국제화 요구를 검토하세요.", "마지막 문자의 인덱스를 len(text)로 사용하면 범위를 벗어납니다. 마지막은 -1입니다.", "course의 첫 글자, 마지막 글자, 전체 길이를 각각 출력하세요.", `course = "파이썬 Python"
print("첫 글자:", course[0])
print("마지막 글자:", course[-1])
print("문자 수:", len(course))`),
  topic("Python 자료형", "문자열 슬라이싱", "문자열의 일부를 안전하게 잘라냅니다.", "슬라이스는 시작 위치를 포함하고 끝 위치는 포함하지 않습니다. [start:stop:step] 형태이며 값을 생략하면 처음, 끝, 1이 기본입니다. 음수 인덱스는 뒤에서부터 위치를 셉니다.", `text[start:stop:step]`, "슬라이스 범위가 문자열 바깥이어도 가능한 부분까지만 반환하므로 단일 인덱스보다 안전합니다. step이 -1이면 역순 복사에 활용할 수 있습니다.", "식별자나 파일 확장자를 자를 때 고정 인덱스보다 split, partition, pathlib처럼 의도가 드러나는 도구가 더 안전할 수 있습니다.", "끝 위치가 포함된다고 생각하면 한 글자가 빠지거나 더 들어가는 off-by-one 오류가 생깁니다.", "앞 다섯 글자와 마지막 세 글자를 출력하고 문자열을 뒤집어보세요.", `text = "python-course"
print(text[:6])
print(text[7:])
print(text[-6:])
print(text[::-1])`),
  topic("Python 자료형", "문자열 메서드", "문자열을 검색하고 정리하고 나눕니다.", "문자열 메서드는 원본을 바꾸지 않고 새 문자열이나 결과를 반환합니다. strip은 양끝 공백, lower와 upper는 대소문자, split은 구분자로 나눈 목록, replace는 치환 결과를 만듭니다.", `text.strip().lower().split(",")`, "메서드를 연결할 때 각 단계의 반환 자료형을 확인하세요. split 뒤에는 문자열이 아니라 리스트이므로 사용할 수 있는 메서드가 달라집니다.", "검색용 정규화는 언어와 요구사항에 따라 casefold, Unicode 정규화, 공백 정책을 함께 결정해야 합니다.", "replace를 호출했다고 원본 문자열이 바뀌었다고 생각하지 말고 반환값을 저장하세요.", "쉼표 문자열을 정리해 소문자 태그 목록으로 만드세요.", `raw_tags = "  Python, Web, DATA  "
tags = [tag.strip().lower() for tag in raw_tags.split(",")]
print(tags)
print("python" in tags)`),
  topic("Python 자료형", "f-string 문자열 포매팅", "변수와 표현식을 읽기 좋은 문자열로 만듭니다.", "f-string은 문자열 앞에 f를 붙이고 중괄호 안에 변수나 표현식을 넣습니다. 숫자의 소수 자릿수, 천 단위 구분, 정렬도 형식 지정자로 표현할 수 있어 + 연산으로 문자열을 이어 붙이는 것보다 명확합니다.", `f"{name}: {score:.1f}"`, "중괄호 안 표현식도 실제로 실행되므로 복잡한 계산이나 부작용이 있는 함수 호출은 미리 변수로 분리하는 편이 읽기 쉽습니다.", "로그 메시지에는 민감한 정보가 포함되지 않게 하고, 다국어 문장은 코드 조합보다 번역 템플릿을 사용하는 방식을 고려합니다.", "문자열과 숫자를 +로 직접 더하면 TypeError가 발생합니다. f-string은 필요한 문자열 변환을 처리합니다.", "price를 천 단위 쉼표와 소수 둘째 자리까지 출력하세요.", `name = "민수"
completed = 17
total = 24
rate = completed / total
print(f"{name}: {completed}/{total}강 ({rate:.1%})")`),
  topic("Python 자료형", "불리언과 비교", "조건의 참과 거짓을 만드는 비교식을 배웁니다.", "bool 값은 True와 False 두 가지입니다. ==는 값이 같은지, !=는 다른지, <와 >= 등은 순서를 비교합니다. 비교 결과가 조건문과 반복문의 실행 여부를 결정합니다.", `age >= 18 and agreed`, "and는 왼쪽이 거짓이면 오른쪽을 평가하지 않고, or는 왼쪽이 참이면 오른쪽을 평가하지 않는 단락 평가를 사용합니다. not은 참과 거짓을 뒤집습니다.", "조건 이름을 is_active, has_permission처럼 질문 형태로 지으면 복잡한 식을 읽고 테스트하기 쉬워집니다.", "=는 대입이고 ==는 비교입니다. 또한 문자열 숫자와 정수는 같은 값으로 비교되지 않습니다.", "로그인 가능 조건에 계정 잠금 여부를 추가하세요.", `age = 22
email_verified = True
account_locked = False
can_join = age >= 18 and email_verified and not account_locked
print("가입 가능:", can_join)`),
  topic("Python 자료형", "None과 값의 부재", "값이 없음을 표현하고 정확하게 검사합니다.", "None은 아직 값이 없거나 결과가 없음을 나타내는 하나의 특별한 객체입니다. 0, False, 빈 문자열과 의미가 다릅니다. None 비교에는 ==보다 is None과 is not None을 사용합니다.", `value is None`, "함수가 return을 만나지 않고 끝나면 None을 반환합니다. 선택적인 값은 사용하는 쪽에서 None인 경우를 명시적으로 처리해야 합니다.", "없음, 빈 값, 0을 도메인에서 구분해야 데이터 손실과 잘못된 기본값 적용을 막을 수 있습니다.", "if not value는 None뿐 아니라 0과 빈 문자열도 참으로 판단하므로 정확한 구분이 필요할 때 쓰지 마세요.", "discount가 0인 경우와 None인 경우를 각각 출력하도록 바꿔보세요.", `discount = None
if discount is None:
    print("할인 정보가 없습니다.")
else:
    print(f"할인율: {discount:.0%}")`),
  topic("Python 자료형", "리스트 기초", "순서가 있고 변경 가능한 여러 값을 관리합니다.", "list는 여러 값을 순서대로 저장하며 0부터 시작하는 인덱스와 슬라이스를 지원합니다. 서로 다른 자료형도 넣을 수 있지만 한 목록에는 같은 역할의 값을 모으는 편이 코드를 이해하기 쉽습니다.", `items = ["HTML", "CSS"]`, "리스트는 변경 가능하므로 인덱스 대입, append, remove 같은 연산이 원본에 영향을 줍니다. len으로 항목 수를 확인합니다.", "함수 사이에서 리스트를 공유할 때 누가 변경할 수 있는지 명확히 하고 필요하면 복사본이나 튜플을 전달합니다.", "마지막 유효 인덱스는 len(items)-1입니다. 빈 리스트에서 인덱스를 읽으면 IndexError가 납니다.", "Python을 추가하고 CSS를 새 이름으로 바꿔 전체 목록을 출력하세요.", `courses = ["HTML", "CSS", "JavaScript"]
courses.append("Python")
courses[1] = "Modern CSS"
print(courses)
print("강좌 수:", len(courses))`),
  topic("Python 자료형", "리스트 메서드", "항목 추가, 삭제, 검색, 정렬을 구분합니다.", "append는 값 하나를 끝에 추가하고 extend는 반복 가능한 값의 각 항목을 추가합니다. pop은 위치의 항목을 꺼내 반환하고 remove는 첫 번째 일치 값을 삭제합니다. sort는 원본을 정렬하며 sorted는 새 리스트를 반환합니다.", `items.append(value); sorted(items)`, "remove는 값이 없으면 ValueError, index와 pop은 범위를 벗어나면 IndexError를 발생시킵니다. 삭제 전 존재 여부나 예외 정책을 정하세요.", "원본 순서를 보존해야 하는 데이터에서는 sorted를 사용하고 정렬 기준은 key 함수로 명시합니다.", "append([1, 2])와 extend([1, 2])는 결과 구조가 다릅니다. 중첩 목록이 필요한지 확인하세요.", "점수 목록을 내림차순으로 정렬하고 가장 낮은 점수를 pop으로 꺼내세요.", `scores = [82, 95, 71]
scores.extend([88, 90])
highest_first = sorted(scores, reverse=True)
lowest = scores.pop(scores.index(min(scores)))
print("내림차순:", highest_first)
print("제거한 최저점:", lowest)`),
  topic("Python 자료형", "튜플과 언패킹", "변경하지 않을 묶음을 표현하고 여러 값을 나눠 받습니다.", "tuple은 순서가 있지만 항목을 바꿀 수 없는 자료형입니다. 좌표, 색상, 함수의 여러 반환값처럼 개수와 의미가 고정된 묶음에 알맞습니다. 언패킹은 각 위치의 값을 여러 이름에 한 번에 연결합니다.", `x, y = (10, 20)`, "별표 이름을 사용하면 남은 여러 항목을 리스트로 받을 수 있습니다. 항목 수가 맞지 않으면 ValueError가 발생합니다.", "위치만으로 의미를 이해하기 어려운 큰 튜플은 dataclass나 이름 있는 객체로 바꾸는 것이 유지보수에 유리합니다.", "항목 하나의 튜플은 (value,)처럼 쉼표가 필요합니다. 괄호만으로는 튜플이 되지 않습니다.", "첫 값과 마지막 값을 따로 받고 중간 값들은 리스트로 언패킹하세요.", `profile = ("민수", 24, "서울")
name, age, city = profile
print(f"{name} / {age}세 / {city}")

first, *middle, last = [1, 2, 3, 4, 5]
print(first, middle, last)`),
  topic("Python 자료형", "집합 set", "중복 없는 값과 집합 연산을 사용합니다.", "set은 중복을 제거하고 포함 여부를 빠르게 검사하는 자료형입니다. 순서를 전제로 인덱스로 접근할 수 없으며 합집합, 교집합, 차집합으로 두 값 모음을 비교할 수 있습니다.", `a | b; a & b; a - b`, "set의 항목은 hash 가능한 변경 불가능 값이어야 하므로 리스트나 딕셔너리를 직접 넣을 수 없습니다. 출력 순서도 코드의 의미로 사용하지 않습니다.", "권한, 태그, 고유 식별자처럼 순서보다 포함 여부가 중요한 데이터에 사용하고 외부 출력은 sorted로 정렬하면 결과가 안정적입니다.", "중복 제거 후 원래 순서가 필요하다면 단순 set 변환이 아니라 dict.fromkeys 같은 방법을 검토하세요.", "두 사용자의 공통 기술과 한쪽에만 있는 기술을 출력하세요.", `backend = {"Python", "SQL", "Docker"}
frontend = {"JavaScript", "CSS", "Docker"}
print("공통:", sorted(backend & frontend))
print("백엔드만:", sorted(backend - frontend))
print("전체:", sorted(backend | frontend))`),
  topic("Python 자료형", "딕셔너리 기초", "키와 값으로 구조화된 데이터를 표현합니다.", "dict는 고유한 키를 값에 연결합니다. 키로 값을 빠르게 찾으며 추가와 수정이 가능합니다. 문자열 키를 사용하면 JSON 객체와 비슷한 사용자, 설정, 응답 데이터를 자연스럽게 표현할 수 있습니다.", `user["name"]; user.get("email")`, "대괄호 조회는 키가 없으면 KeyError를 내고 get은 기본값을 반환합니다. 키가 반드시 있어야 하는지 선택적인지에 따라 조회 방식을 결정하세요.", "딕셔너리에 서로 관련 없는 필드를 계속 넣기보다 데이터 구조가 안정되면 dataclass나 검증 모델로 계약을 명확히 합니다.", "get 결과가 None이라고 키가 없다고 단정하면 실제 값이 None인 경우와 구분되지 않습니다. 필요하면 in을 사용하세요.", "email을 추가하고 get으로 nickname의 기본값을 출력하세요.", `user = {"name": "민수", "age": 24, "skills": ["Python", "SQL"]}
user["age"] += 1
user["email"] = "minsu@example.com"
print(user)
print("별명:", user.get("nickname", "미설정"))`),
  topic("Python 자료형", "중첩 자료 구조", "리스트와 딕셔너리를 조합해 현실 데이터를 다룹니다.", "API와 JSON 데이터는 딕셔너리 안에 리스트, 리스트 안에 딕셔너리가 중첩된 형태가 많습니다. 바깥 구조부터 한 단계씩 자료형과 키를 확인하고 의미 있는 이름에 꺼내면 긴 인덱스 표현을 줄일 수 있습니다.", `courses[0]["lessons"]`, "중첩 값을 직접 바꾸면 원본 전체가 변경됩니다. 복사나 상태 업데이트가 필요한 상황에서는 얕은 복사와 깊은 복사의 차이를 알아야 합니다.", "외부 데이터는 키와 자료형이 예상과 다를 수 있으므로 경계에서 스키마를 검증하고 오류 위치를 구체적으로 알려주세요.", "모든 항목에 같은 키가 있다고 단정한 긴 대괄호 연결은 중간 값 하나만 없어도 실패합니다.", "published가 True인 강좌의 제목과 강의 수 합계를 구하세요.", `courses = [
    {"title": "Python", "lessons": 56, "published": True},
    {"title": "SQL", "lessons": 20, "published": False},
    {"title": "Docker", "lessons": 18, "published": True},
]
published = [course for course in courses if course["published"]]
print([course["title"] for course in published])
print("총 강의:", sum(course["lessons"] for course in published))`),

  topic("흐름 제어", "if 조건문", "조건에 따라 서로 다른 코드를 실행합니다.", "if는 조건이 참일 때, elif는 앞 조건이 거짓이고 자신의 조건이 참일 때, else는 모든 앞 조건이 거짓일 때 실행됩니다. 위에서부터 처음 만족한 블록 하나만 선택됩니다.", `if condition:\n    ...\nelif other:\n    ...\nelse:\n    ...`, "범위 조건은 가장 구체적이거나 높은 기준부터 배치하면 이미 앞에서 잡힌 값 때문에 뒤 조건이 실행되지 않는 문제를 줄일 수 있습니다.", "복잡한 조건은 의미 있는 불리언 변수나 함수로 분리하고 경계값 바로 아래, 같은 값, 바로 위를 테스트합니다.", "score >= 60을 먼저 검사하면 90점도 그 블록에서 끝납니다. 조건 순서가 결과를 바꿉니다.", "점수 59, 60, 89, 90에서 각각 어떤 등급인지 확인하세요.", `score = 87
if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
else:
    grade = "D"
print("등급:", grade)`),
  topic("흐름 제어", "논리 연산과 조건 설계", "여러 조건을 and, or, not으로 조합합니다.", "and는 모든 조건이 참이어야 하고 or는 하나 이상 참이면 됩니다. not은 조건을 뒤집습니다. 괄호를 사용해 평가 의도를 명확히 하고 긴 식은 이름 있는 중간 조건으로 나눕니다.", `eligible = age >= 18 and not blocked`, "and와 or는 bool만 반환하는 것이 아니라 결과를 결정한 피연산자 자체를 반환할 수 있습니다. 기본값 패턴에서 편리하지만 0과 빈 문자열 처리에 주의합니다.", "권한 검사는 허용 조건과 거부 조건을 분리하고 서버에서도 반드시 다시 검사해야 합니다.", "and가 or보다 먼저 평가됩니다. 우선순위를 기억에 의존하지 말고 괄호로 표현하세요.", "관리자이거나 본인이면서 계정이 활성 상태인 조건을 작성하세요.", `age = 21
has_ticket = True
is_blocked = False
can_enter = age >= 18 and has_ticket and not is_blocked
print("입장 가능:", can_enter)`),
  topic("흐름 제어", "for 반복문", "반복 가능한 값의 각 항목을 순서대로 처리합니다.", "for는 리스트, 문자열, 딕셔너리 같은 iterable에서 항목을 하나씩 꺼냅니다. 인덱스만 증가시키는 코드보다 항목 자체를 순회하면 범위 오류가 줄고 의도가 잘 드러납니다.", `for item in items:\n    ...`, "딕셔너리를 그대로 순회하면 키가 나오며 items는 키와 값 쌍을 제공합니다. 반복 중 같은 리스트의 길이를 바꾸면 항목을 건너뛸 수 있습니다.", "반복문 본문이 길어지면 항목 하나를 처리하는 함수로 추출해 독립적으로 테스트합니다.", "for item in items에서 item을 바꿔도 리스트의 원소가 자동으로 교체되는 것은 아닙니다.", "각 점수를 합격 또는 재학습으로 분류해 출력하세요.", `scores = [72, 91, 84]
for score in scores:
    status = "합격" if score >= 80 else "재학습"
    print(score, status)`),
  topic("흐름 제어", "range와 enumerate", "횟수와 위치가 필요한 반복을 작성합니다.", "range는 시작부터 끝 직전까지 정수 흐름을 만들며 큰 범위도 값을 한꺼번에 저장하지 않습니다. enumerate는 항목과 인덱스를 함께 제공하므로 직접 숫자 변수를 증가시키는 코드를 대신합니다.", `range(start, stop, step); enumerate(items, start=1)`, "range의 stop은 포함되지 않습니다. 역순에서는 음수 step과 시작·끝 위치를 함께 확인해야 합니다.", "화면에 표시할 번호는 1부터, 내부 인덱스는 0부터인 경우가 많으므로 enumerate의 start로 의도를 드러냅니다.", "range(len(items))는 인덱스가 꼭 필요할 때만 사용하고 값만 필요하면 리스트를 직접 순회하세요.", "강좌 번호를 1부터 출력하고 5부터 1까지 카운트다운하세요.", `courses = ["HTML", "CSS", "Python"]
for number, course in enumerate(courses, start=1):
    print(f"{number}. {course}")

print(list(range(5, 0, -1)))`),
  topic("흐름 제어", "zip으로 함께 순회하기", "여러 반복 자료를 같은 위치끼리 묶습니다.", "zip은 여러 iterable에서 같은 위치의 값을 튜플로 묶습니다. 이름과 점수처럼 나란히 관리된 데이터를 함께 순회할 때 유용하지만 가장 짧은 입력이 끝나면 기본 zip도 끝납니다.", `for name, score in zip(names, scores):`, "길이가 반드시 같아야 한다면 Python 3.10 이상의 zip(..., strict=True)을 사용해 조용한 데이터 누락을 오류로 바꿀 수 있습니다.", "서로 강하게 연결된 필드를 별도 리스트로 오래 관리하기보다 딕셔너리나 dataclass 객체 하나로 묶는 설계를 고려합니다.", "두 리스트 길이가 달라도 기본 zip은 알려주지 않습니다. 중요한 데이터라면 길이 정책을 명시하세요.", "세 번째 학생을 추가하고 평균 점수도 계산하세요.", `names = ["민수", "지영", "서준"]
scores = [88, 93, 79]
if len(names) != len(scores):
    raise ValueError("이름과 점수 개수가 다릅니다.")
for name, score in zip(names, scores):
    print(f"{name}: {score}점")
print("평균:", sum(scores) / len(scores))`),
  topic("흐름 제어", "while 반복문", "조건이 참인 동안 반복하고 종료 상태를 관리합니다.", "while은 반복 횟수보다 종료 조건이 중요한 작업에 사용합니다. 본문에서 조건에 영향을 주는 상태가 반드시 변해야 하며 시작값, 계속 조건, 갱신 위치를 함께 검토해야 합니다.", `while condition:\n    update_state()`, "조건을 검사하기 전에 최소 한 번 실행해야 하는 경우 Python에는 do-while이 없으므로 while True와 명시적인 break를 사용할 수 있습니다.", "재시도 반복에는 최대 횟수, 시간 제한, 대기 전략을 둬 외부 장애가 무한 작업으로 번지지 않게 합니다.", "상태 갱신을 빼거나 방향을 반대로 쓰면 무한 루프가 됩니다. 이 실습실은 3초 뒤 해당 실행을 종료합니다.", "countdown을 10에서 시작하고 짝수만 출력하도록 바꿔보세요.", `countdown = 5
while countdown > 0:
    print(countdown)
    countdown -= 1
print("시작!")`),
  topic("흐름 제어", "break, continue와 반복문 else", "반복 흐름을 중단하거나 건너뛰고 검색 성공 여부를 처리합니다.", "break는 가장 가까운 반복문을 즉시 끝내고 continue는 현재 회차의 나머지를 건너뜁니다. 반복문의 else는 break 없이 정상적으로 끝났을 때만 실행되어 검색 실패 처리를 표현할 수 있습니다.", `for item in items:\n    if found: break\nelse:\n    ...`, "continue 앞에서 필요한 상태 갱신을 빠뜨리면 while이 같은 상태에 머물 수 있습니다. 중첩 반복에서는 어느 반복문을 끝내는지도 확인하세요.", "제어문이 여러 겹이면 조건을 뒤집어 일찍 continue하거나 함수의 return으로 흐름을 단순화합니다.", "반복문의 else를 if문의 else로 오해하기 쉽습니다. break가 실행됐는지가 기준입니다.", "target을 없는 값으로 바꿔 else가 실행되는지 확인하세요.", `numbers = [3, 7, 11, 14, 19]
target = 14
for number in numbers:
    if number % 2 != 0:
        continue
    if number == target:
        print("찾음:", number)
        break
else:
    print("찾지 못했습니다.")`),
  topic("흐름 제어", "match 패턴 매칭", "값의 구조에 따라 분기하는 match 문을 배웁니다.", "match는 단순 값뿐 아니라 리스트와 딕셔너리의 구조를 패턴으로 분해해 분기합니다. 위에서부터 첫 패턴 하나가 실행되며 case _는 어떤 패턴에도 맞지 않은 기본 경우입니다.", `match value:\n    case pattern:\n        ...`, "case에서 |는 여러 패턴 중 하나를 뜻하고 if guard를 붙여 추가 조건을 검사할 수 있습니다. 변수 이름 패턴은 값을 비교하는 대신 새 이름으로 캡처합니다.", "명령, 이벤트, 파싱 결과처럼 형태가 제한된 데이터를 처리할 때 유용하며 공개 입력은 match 전에 기본 검증도 수행합니다.", "case name은 문자열 'name' 비교가 아니라 모든 값을 name에 담는 캡처 패턴이므로 뒤 case를 가릴 수 있습니다.", "delete 명령과 알 수 없는 명령을 추가해보세요.", `command = ("move", 3, 5)
match command:
    case ("move", x, y):
        print(f"({x}, {y})로 이동")
    case ("quit",):
        print("종료")
    case _:
        print("알 수 없는 명령")`),
  topic("흐름 제어", "컴프리헨션", "변환과 필터가 있는 새 컬렉션을 간결하게 만듭니다.", "리스트 컴프리헨션은 반복 가능한 값에서 새 리스트를 만드는 표현식입니다. 앞부분은 결과로 넣을 값, 뒤 for는 반복, 선택적인 if는 필터입니다. 딕셔너리와 집합도 비슷한 형태로 만들 수 있습니다.", `[expression for item in items if condition]`, "컴프리헨션은 새 컬렉션을 만들며 원본을 바꾸지 않습니다. 중첩이 많거나 부작용이 있으면 일반 반복문이 더 읽기 쉽습니다.", "간단한 변환과 필터에만 사용하고 오류 처리나 여러 상태 변경이 필요하면 명시적인 반복문으로 작성합니다.", "if가 앞에 있는 조건 표현식과 뒤에 있는 필터의 역할을 혼동하지 마세요.", "홀수의 제곱 목록과 단어 길이 딕셔너리를 만들어보세요.", `numbers = range(1, 11)
even_squares = [number ** 2 for number in numbers if number % 2 == 0]
word_lengths = {word: len(word) for word in ["python", "web", "data"]}
print(even_squares)
print(word_lengths)`),

  topic("함수", "함수 정의와 호출", "반복되는 작업에 이름을 붙여 재사용합니다.", "def는 함수 객체를 만들고 이름에 연결합니다. 매개변수는 호출할 때 전달된 값을 받는 지역 이름입니다. 함수는 한 가지 책임을 갖고 입력과 결과가 명확할수록 이해하고 테스트하기 쉽습니다.", `def function_name(parameter):\n    ...`, "함수 본문은 호출될 때마다 새 지역 스코프에서 실행됩니다. 정의만 하고 호출하지 않으면 아무 출력도 생기지 않습니다.", "함수 이름은 동사로 시작하고 화면 출력, 데이터 저장, 계산을 한 함수에 모두 섞지 않도록 역할을 나눕니다.", "괄호 없는 greet는 함수 객체이고 greet()가 실제 호출입니다.", "두 사람에게 서로 다른 인사말을 반환하도록 매개변수를 추가하세요.", `def greet(name):
    message = f"안녕하세요, {name}님!"
    print(message)

greet("민수")
greet("지영")`),
  topic("함수", "return과 반환값", "계산 결과를 호출한 곳으로 돌려보냅니다.", "return은 함수를 즉시 끝내고 값을 호출 지점으로 전달합니다. print는 보여주기 위한 동작이고 return은 다음 계산에 사용할 데이터를 만드는 동작입니다. 여러 값은 튜플 하나로 묶여 반환됩니다.", `return result`, "return 뒤 문장은 실행되지 않습니다. 반환값을 명시하지 않으면 None이므로 호출하는 쪽에서 기대하는 계약을 일정하게 유지합니다.", "핵심 로직은 값을 반환하게 만들고 사용자 인터페이스 계층에서 출력하면 테스트와 재사용이 쉬워집니다.", "함수 안에서 print한 값을 바깥 계산에 사용할 수 있다고 생각하지 마세요.", "세금률을 매개변수로 받고 금액과 세금을 함께 반환하세요.", `def calculate_total(price, quantity):
    subtotal = price * quantity
    tax = subtotal * 0.1
    return subtotal + tax

total = calculate_total(12_000, 3)
print(f"합계: {total:,.0f}원")`),
  topic("함수", "위치·키워드 인수", "호출할 때 값을 연결하는 두 방식을 구분합니다.", "위치 인수는 순서로, 키워드 인수는 매개변수 이름으로 값을 연결합니다. 의미가 비슷한 값이 여러 개이거나 boolean 옵션이 있으면 키워드 호출이 의도를 더 잘 보여줍니다.", `create_user(name="민수", active=True)`, "위치 인수는 키워드 인수보다 앞에 와야 합니다. /와 *를 함수 서명에 사용하면 위치 전용과 키워드 전용 매개변수를 설계할 수 있습니다.", "공개 함수의 매개변수 이름은 호출 코드의 일부이므로 함부로 바꾸지 말고 옵션이 늘어나면 설정 객체도 고려합니다.", "create_card('초급', 'Python')처럼 같은 타입 위치 인수는 순서를 바꿔도 오류 없이 잘못된 결과가 납니다.", "width와 color를 키워드 인수로 바꿔 호출을 더 명확하게 만드세요.", `def create_card(title, width=320, color="green"):
    return f"{title} / {width}px / {color}"

print(create_card("Python", color="blue"))
print(create_card(title="SQL", width=400, color="gray"))`),
  topic("함수", "기본값과 None", "선택 매개변수의 안전한 기본값을 설계합니다.", "기본값은 함수가 정의될 때 한 번 평가됩니다. 숫자, 문자열, None 같은 변경 불가능 값은 안전하지만 리스트와 딕셔너리를 기본값으로 두면 여러 호출이 같은 객체를 공유합니다.", `def add(item, items=None):`, "None을 기본값으로 받고 함수 안에서 새 리스트를 만들면 호출마다 독립적인 객체를 얻습니다. None 자체가 유효한 입력이라면 별도 sentinel 객체를 사용합니다.", "기본값은 대부분의 호출에 자연스러운 동작이어야 하며 숨겨진 시간, 환경, 전역 상태에 의존하지 않게 합니다.", "def add(item, items=[])는 이전 호출의 항목이 다음 호출에 남는 대표적인 버그입니다.", "options 딕셔너리를 선택적으로 받아 복사한 뒤 수정하는 함수를 만들어보세요.", `def add_course(title, courses=None):
    if courses is None:
        courses = []
    courses.append(title)
    return courses

print(add_course("Python"))
print(add_course("SQL"))`),
  topic("함수", "*args와 **kwargs", "개수가 가변적인 인수를 모아 받습니다.", "*args는 남은 위치 인수를 튜플로, **kwargs는 남은 키워드 인수를 딕셔너리로 받습니다. 전달할 때의 *와 **는 컬렉션을 개별 인수로 펼칩니다.", `def function(*args, **kwargs):`, "가변 인수는 유연하지만 허용되는 값이 무엇인지 숨길 수 있습니다. 고정된 핵심 매개변수는 서명에 명시하고 정말 가변적인 부분만 모읍니다.", "래퍼 함수가 kwargs를 전달할 때 오타와 지원하지 않는 옵션을 조기에 검증하면 깊은 내부에서 발생하는 오류를 줄일 수 있습니다.", "args와 kwargs의 자료형은 각각 튜플과 딕셔너리이며 이름 자체에는 별표가 포함되지 않습니다.", "평균 함수에 소수 자릿수 digits 키워드 옵션을 추가하세요.", `def summarize(*scores, **options):
    label = options.get("label", "평균")
    digits = options.get("digits", 1)
    average = sum(scores) / len(scores)
    return f"{label}: {average:.{digits}f}"

print(summarize(80, 95, 87, label="Python", digits=2))`),
  topic("함수", "스코프와 전역 상태", "이름을 찾는 범위와 지역 변수의 장점을 이해합니다.", "Python은 Local, Enclosing, Global, Built-in 순서로 이름을 찾습니다. 함수 안 대입은 기본적으로 지역 이름을 만들며 바깥 값을 읽을 수는 있어도 대입하려면 별도 선언이 필요합니다.", `local → enclosing → global → built-in`, "global과 nonlocal은 바깥 상태를 직접 변경하지만 데이터 흐름을 추적하기 어렵게 만들 수 있습니다. 가능하면 매개변수로 받고 반환값으로 돌려줍니다.", "설정과 의존성을 전역에서 읽는 대신 함수나 객체에 주입하면 테스트마다 독립적인 환경을 만들기 쉽습니다.", "지역 변수와 같은 이름의 전역 변수가 있을 때 둘이 자동으로 연결된다고 생각하지 마세요.", "tax_rate를 함수 매개변수로 옮겨 전역 의존성을 없애보세요.", `tax_rate = 0.1

def calculate_tax(price, rate):
    tax = price * rate
    return tax

print(calculate_tax(50_000, tax_rate))`),
  topic("함수", "람다와 고차 함수", "짧은 함수를 값처럼 전달합니다.", "lambda는 표현식 하나로 익명 함수를 만듭니다. sorted의 key처럼 동작을 잠깐 전달할 때 유용합니다. 함수도 객체이므로 변수에 저장하거나 인수로 전달하고 반환할 수 있습니다.", `sorted(items, key=lambda item: item["score"])`, "lambda에는 문장을 여러 개 넣을 수 없습니다. 로직이 복잡하거나 재사용되면 이름 있는 def 함수가 오류 메시지와 테스트에 더 유리합니다.", "정렬 기준, 필터 규칙처럼 정책을 함수 인수로 받으면 핵심 알고리즘을 바꾸지 않고 동작을 교체할 수 있습니다.", "map과 filter를 무조건 중첩하면 컴프리헨션보다 읽기 어려울 수 있습니다. 팀의 가독성을 기준으로 선택하세요.", "점수가 같을 때 이름으로도 정렬되도록 key를 튜플로 반환하세요.", `students = [
    {"name": "민수", "score": 82},
    {"name": "지영", "score": 95},
    {"name": "서준", "score": 88},
]
ranked = sorted(students, key=lambda student: student["score"], reverse=True)
print([student["name"] for student in ranked])`),
  topic("함수", "재귀 함수", "함수가 자신을 호출하는 문제 구조를 이해합니다.", "재귀는 큰 문제를 같은 형태의 더 작은 문제로 줄입니다. 반드시 종료 조건이 있어야 하며 각 호출이 종료 조건에 가까워져야 합니다. 트리 탐색처럼 구조 자체가 재귀적인 문제에서 자연스럽습니다.", `def solve(value):\n    if base_case: return ...\n    return solve(smaller_value)`, "호출마다 스택 프레임을 사용하므로 깊은 데이터에서는 RecursionError가 발생할 수 있습니다. 단순 반복 계산은 for나 while이 더 안전합니다.", "재귀 입력의 최대 깊이를 제한하고 외부에서 들어오는 중첩 데이터가 서비스 자원을 과도하게 사용하지 않도록 방어합니다.", "종료 조건을 빼거나 입력이 줄지 않으면 무한 재귀가 됩니다.", "factorial(0)의 결과가 1인 이유를 설명하고 6의 결과를 구하세요.", `def factorial(number):
    if number < 0:
        raise ValueError("0 이상의 정수가 필요합니다.")
    if number <= 1:
        return 1
    return number * factorial(number - 1)

print(factorial(5))`),
  topic("함수", "문서 문자열과 타입 힌트", "함수의 사용 계약을 코드에 기록합니다.", "docstring은 함수 바로 아래 문자열로 목적과 중요한 규칙을 설명합니다. 타입 힌트는 매개변수와 반환값의 예상 타입을 표시해 편집기와 정적 검사기가 오류를 일찍 찾도록 돕지만 런타임에서 자동 검증하지는 않습니다.", `def add(a: int, b: int) -> int:`, "list[str], dict[str, int], str | None처럼 복합 타입도 표현할 수 있습니다. 타입은 구현 세부보다 호출자가 알아야 하는 계약을 나타냅니다.", "공개 함수에는 이름, 타입, 문서, 예외를 함께 관리하고 pyright나 mypy 같은 정적 검사 도구를 CI에 연결할 수 있습니다.", "힌트를 적었다고 잘못된 타입 입력이 자동 차단된다고 믿지 마세요. 외부 입력 검증은 별도입니다.", "반환 타입을 tuple[int, float]로 갖는 통계 함수를 작성하세요.", `def completion_rate(done: int, total: int) -> float:
    """전체 강좌 중 완료한 강좌의 비율을 반환합니다."""
    if total <= 0:
        raise ValueError("total은 1 이상이어야 합니다.")
    return done / total

print(f"진도: {completion_rate(18, 24):.1%}")`),

  topic("오류와 데이터", "예외 처리", "실패할 수 있는 코드와 복구 범위를 구분합니다.", "try에는 실제로 실패할 수 있는 최소 범위만 넣고 except에서 예상한 예외를 구체적으로 잡습니다. 예외 객체의 메시지는 원인을 설명하며 처리할 수 없다면 상위 호출자에게 전파합니다.", `try:\n    ...\nexcept ValueError as error:\n    ...`, "여러 예외는 각기 다른 안내와 복구가 필요하면 except를 나눕니다. else는 예외가 없을 때, finally는 성공 여부와 무관하게 실행됩니다.", "사용자에게는 이해할 수 있는 메시지를 보여주되 내부 로그에는 원래 예외와 문맥을 남겨 원인을 추적할 수 있게 합니다.", "except Exception으로 모든 오류를 잡고 무시하면 프로그래밍 버그까지 숨깁니다.", "0으로 나누는 경우도 별도 except로 처리해보세요.", `raw_values = ["42", "hello", "17"]
for raw_value in raw_values:
    try:
        number = int(raw_value)
    except ValueError as error:
        print(f"{raw_value!r} 변환 실패: {error}")
    else:
        print("변환 성공:", number)
    finally:
        print(f"{raw_value!r} 처리 종료")`),
  topic("오류와 데이터", "raise와 사용자 정의 예외", "잘못된 상태를 발견한 위치에서 명확히 알립니다.", "raise는 함수가 유효한 결과를 만들 수 없음을 호출자에게 알립니다. ValueError와 TypeError 같은 표준 예외를 우선 사용하고 도메인 실패를 구분해야 할 때 Exception을 상속한 사용자 정의 예외를 만듭니다.", `raise ValueError("구체적인 이유")`, "원래 예외를 다른 예외로 바꿀 때 raise NewError(...) from error를 사용하면 원인 연결을 보존할 수 있습니다.", "예외 메시지에는 실패한 규칙과 안전한 식별 정보를 담되 비밀번호나 전체 개인정보를 포함하지 않습니다.", "오류 대신 None을 반환하면 정상적인 값 없음과 실패를 호출자가 구분하기 어려울 수 있습니다.", "재고보다 큰 수량을 요청했을 때 OutOfStockError를 발생시키세요.", `class InvalidScoreError(ValueError):
    pass

def validate_score(score):
    if not 0 <= score <= 100:
        raise InvalidScoreError(f"점수 범위 오류: {score}")
    return score

try:
    print(validate_score(120))
except InvalidScoreError as error:
    print(error)`),
  topic("오류와 데이터", "파일과 pathlib", "경로를 안전하게 만들고 텍스트 파일을 읽고 씁니다.", "Path는 운영체제별 경로 차이를 처리하고 경로 결합, 존재 확인, 읽기와 쓰기를 제공합니다. with 블록을 사용하면 작업 중 오류가 나도 파일이 닫힙니다. 이 웹 실습의 파일은 실행마다 초기화되는 가상 파일 시스템에 저장됩니다.", `with path.open("r", encoding="utf-8") as file:`, "텍스트 인코딩을 명시하고 파일이 없거나 권한이 없는 경우의 OSError를 처리합니다. resolve 결과가 허용된 디렉터리 안인지 확인하면 경로 탈출을 막을 수 있습니다.", "실제 서버에서는 업로드 파일명으로 직접 경로를 만들지 말고 크기 제한, 확장자와 실제 형식 검사, 무작위 저장 이름을 적용합니다.", "현재 작업 디렉터리가 항상 프로젝트 루트라고 가정한 상대 경로는 실행 위치에 따라 실패합니다.", "두 번째 학습 기록을 추가한 뒤 줄 단위로 읽어 출력하세요.", `from pathlib import Path

path = Path("/tmp/python-study.txt")
try:
    with path.open("w", encoding="utf-8") as file:
        file.write("1일차: 변수\\n2일차: 리스트\\n")

    with path.open("r", encoding="utf-8") as file:
        for line in file:
            print(line.rstrip())

    print("파일 크기:", path.stat().st_size)
finally:
    path.unlink(missing_ok=True)`),
  topic("오류와 데이터", "JSON 데이터", "Python 객체와 JSON 문자열을 변환합니다.", "json.dumps는 Python 값을 JSON 문자열로 직렬화하고 json.loads는 문자열을 Python 값으로 역직렬화합니다. 딕셔너리, 리스트, 문자열, 숫자, bool, None은 대응되지만 set, datetime, 사용자 객체는 변환 방법을 정해야 합니다.", `json.dumps(data); json.loads(text)`, "ensure_ascii=False를 사용하면 한글을 읽기 좋게 유지하고 indent로 개발용 들여쓰기를 적용할 수 있습니다. 외부 JSON은 파싱 성공 뒤에도 필수 키와 타입을 검증합니다.", "API 계약에서는 날짜, 큰 숫자, null, 알 수 없는 필드 처리 규칙을 문서화하고 버전 호환성을 관리합니다.", "JSON 문자열의 true, false, null은 Python 코드의 True, False, None과 표기가 다릅니다.", "tags 배열을 추가하고 복원한 데이터에서 첫 태그를 출력하세요.", `import json

course = {"title": "Python", "lessons": 56, "published": True}
text = json.dumps(course, ensure_ascii=False, indent=2)
restored = json.loads(text)
print(text)
print("복원:", restored["title"])`),
  topic("오류와 데이터", "CSV 데이터", "표 형태의 텍스트 데이터를 안전하게 읽고 씁니다.", "csv 모듈은 쉼표 안의 따옴표와 줄바꿈 규칙을 직접 split하는 실수 없이 처리합니다. DictReader와 DictWriter를 사용하면 열 위치 대신 헤더 이름으로 데이터를 읽을 수 있습니다.", `csv.DictReader(file); csv.DictWriter(file, fieldnames=...)`, "파일을 열 때 newline=''를 사용하면 플랫폼별 빈 줄 문제를 피할 수 있습니다. 숫자는 읽은 뒤 문자열이므로 명시적으로 변환하고 잘못된 행을 처리합니다.", "대용량 CSV는 전체를 리스트로 만들지 말고 행 단위로 처리하며 열 수, 파일 크기, 수식 삽입 같은 입력 위험도 제한합니다.", "line.split(',')는 값 자체에 쉼표나 따옴표가 있을 때 올바르게 파싱하지 못합니다.", "각 행에 pass 여부를 계산하고 합격자 이름만 출력하세요.", `import csv
from io import StringIO

source = StringIO("name,score\\n민수,88\\n지영,95\\n서준,72\\n")
rows = list(csv.DictReader(source))
average = sum(int(row["score"]) for row in rows) / len(rows)
print("학생:", [row["name"] for row in rows])
print("평균:", average)`),
  topic("오류와 데이터", "정규 표현식", "문자열에서 제한된 패턴을 검사하고 추출합니다.", "re 모듈은 문자열 패턴 검색, 추출, 치환을 제공합니다. fullmatch는 전체 문자열, search는 일부 위치, findall은 모든 일치를 찾습니다. raw 문자열 r''을 사용하면 역슬래시를 읽기 쉽게 표현할 수 있습니다.", `re.fullmatch(r"pattern", text)`, "^와 $, 문자 클래스, 수량자를 작은 단위로 익히고 복잡한 형식은 정규식 하나보다 파서나 여러 검증 단계로 나눕니다.", "사용자 입력으로 정규식을 직접 만들거나 catastrophic backtracking 가능한 패턴을 쓰면 CPU를 오래 점유할 수 있으므로 패턴을 통제합니다.", "이메일 형식을 정규식 하나로 완벽하게 판정하려 하지 말고 실제 확인 메일 같은 검증 절차를 함께 사용하세요.", "허용되는 사용자 이름 길이를 3~12자로 바꾸고 여러 값을 검사하세요.", `import re

pattern = re.compile(r"^[a-z][a-z0-9_]{2,15}$")
usernames = ["python_dev", "2fast", "ab", "valid_name"]
for username in usernames:
    print(username, bool(pattern.fullmatch(username)))

message = "신청 번호는 course-17, 재시도는 course-24입니다."
first = re.search(r"course-(\\d+)", message)
print("첫 번호:", first.group(1) if first else "없음")
print("모든 번호:", re.findall(r"course-(\\d+)", message))`),
  topic("오류와 데이터", "날짜와 시간", "시점, 기간, 시간대를 구분합니다.", "datetime은 날짜와 시각, timedelta는 기간을 표현합니다. 실제 시점을 저장할 때는 timezone 정보가 있는 aware datetime을 사용하고 보통 UTC로 저장한 뒤 사용자 화면에서 지역 시간대로 변환합니다.", `datetime.now(timezone.utc)`, "strftime은 datetime을 문자열로 만들고 strptime은 정해진 형식의 문자열을 파싱합니다. 월별 일수 계산을 고정 초로 대신하지 않습니다.", "서버, 데이터베이스, API의 시간대 기준을 통일하고 예약 작업과 일광절약시간이 있는 지역의 변환을 테스트합니다.", "시간대 없는 datetime과 있는 datetime을 섞어 비교하면 오류가 나거나 의미가 모호해집니다.", "마감일까지 남은 일수와 ISO 8601 문자열을 출력하세요.", `from datetime import datetime, timedelta, timezone

created_at = datetime(2026, 8, 5, 9, 0, tzinfo=timezone.utc)
expires_at = created_at + timedelta(days=7)
print("생성:", created_at.isoformat())
print("만료:", expires_at.isoformat())
print("기간:", expires_at - created_at)`),
  topic("오류와 데이터", "모듈과 import", "표준 라이브러리와 자신의 코드를 파일 단위로 나눕니다.", "모듈은 Python 코드가 들어 있는 파일이며 import하면 한 번 실행된 뒤 모듈 객체를 사용할 수 있습니다. from import는 필요한 이름을 가져오고 as는 충돌을 피하거나 관례적인 별칭을 만듭니다.", `import math; from statistics import mean`, "Python은 sys.path의 디렉터리에서 모듈을 찾습니다. 같은 이름의 로컬 파일이 표준 라이브러리를 가리는 문제를 피하도록 파일 이름을 정합니다.", "공개 API는 __all__보다 명확한 모듈 구조와 문서로 관리하고 import 시 데이터베이스 연결 같은 큰 부작용을 일으키지 않습니다.", "from module import *는 어떤 이름이 들어왔는지 알기 어렵고 충돌을 만들 수 있습니다.", "statistics의 median과 math의 ceil을 사용해 결과를 추가하세요.", `import math
from statistics import mean

scores = [82, 95, 88, 73]
print("평균:", mean(scores))
print("제곱근:", math.sqrt(81))
print("올림:", math.ceil(mean(scores)))`),

  topic("객체지향", "클래스와 인스턴스", "데이터와 동작을 하나의 객체로 묶습니다.", "class는 같은 구조와 행동을 가진 객체를 만드는 설계도입니다. __init__은 새 인스턴스가 만들어진 뒤 초기 상태를 설정하고 self는 현재 인스턴스를 가리킵니다.", `class Course:\n    def __init__(self, title):\n        self.title = title`, "인스턴스마다 self.title 같은 속성이 따로 존재하고 메서드는 class에 공유됩니다. 클래스 이름은 CapWords 관례를 사용합니다.", "단순 데이터 묶음에는 dataclass가 더 간결할 수 있고, 클래스는 상태와 그 상태를 지키는 규칙이 함께 있을 때 특히 유용합니다.", "메서드를 호출할 때 self를 직접 넘기지 않습니다. instance.method()가 자동으로 인스턴스를 전달합니다.", "total과 completed를 받아 진도율을 반환하는 메서드를 추가하세요.", `class Course:
    def __init__(self, title, lessons):
        self.title = title
        self.lessons = lessons

    def summary(self):
        return f"{self.title}: {self.lessons}강"

python = Course("Python", 56)
print(python.summary())`),
  topic("객체지향", "캡슐화와 프로퍼티", "객체의 유효한 상태를 메서드와 property로 보호합니다.", "property는 메서드를 속성처럼 읽고 쓰게 하면서 검증이나 계산을 넣습니다. 밑줄 하나로 시작하는 이름은 클래스 내부용이라는 관례이며 완전한 보안 장벽은 아닙니다.", `@property\ndef progress(self):`, "setter가 필요하지 않은 계산 속성은 읽기 전용으로 두고 상태 변경은 의미 있는 메서드를 통해 수행하면 불가능한 상태를 막기 쉽습니다.", "객체가 항상 지켜야 하는 불변 조건은 생성자와 모든 변경 경로에서 확인하고 실패하면 즉시 예외를 발생시킵니다.", "모든 속성에 기계적으로 getter와 setter를 만들면 Python의 단순한 속성 접근 장점을 잃습니다.", "complete가 전체 강의 수를 넘지 않도록 메서드를 추가하세요.", `class Progress:
    def __init__(self, completed, total):
        if not 0 <= completed <= total:
            raise ValueError("진도 값이 올바르지 않습니다.")
        self._completed = completed
        self._total = total

    @property
    def rate(self):
        return self._completed / self._total

progress = Progress(18, 24)
print(f"진도율: {progress.rate:.1%}")`),
  topic("객체지향", "클래스·정적 메서드", "인스턴스, 클래스, 독립 도우미의 역할을 구분합니다.", "인스턴스 메서드는 self, classmethod는 cls를 받고 클래스 전체와 관련된 대체 생성자에 자주 사용합니다. staticmethod는 인스턴스나 클래스 상태가 필요 없는 관련 도우미를 클래스 이름 공간에 둡니다.", `@classmethod; @staticmethod`, "classmethod는 상속된 하위 클래스를 cls로 받아 확장에 유리합니다. 단순 유틸리티가 특정 클래스와 관련 없다면 모듈 함수가 더 자연스럽습니다.", "생성 방식이 여러 개일 때 대체 생성자 이름을 from_string처럼 입력 형식이 드러나게 정합니다.", "모든 함수를 클래스 안 staticmethod로 모으는 것은 객체지향 설계가 아니라 이름 공간만 복잡하게 만들 수 있습니다.", "from_dict 대체 생성자를 추가해 딕셔너리에서 강좌를 만드세요.", `class Course:
    platform = "hohyeon.dev"

    def __init__(self, title, lessons):
        self.title = title
        self.lessons = lessons

    @classmethod
    def from_text(cls, text):
        title, lessons = text.split(":")
        return cls(cls.normalize_title(title), int(lessons))

    @staticmethod
    def normalize_title(title):
        value = title.strip()
        if not value:
            raise ValueError("제목이 필요합니다.")
        return value

course = Course.from_text("Python:56")
print(course.platform, course.title, course.lessons)`),
  topic("객체지향", "상속과 super", "기존 타입의 계약을 확장하고 재사용합니다.", "상속은 하위 클래스가 상위 클래스의 메서드를 이어받고 일부 동작을 바꾸게 합니다. super는 현재 클래스 다음의 메서드 구현을 호출해 초기화와 협력 동작을 보존합니다.", `class Child(Parent):\n    def __init__(...):\n        super().__init__(...)`, "하위 클래스는 상위 클래스 대신 사용해도 기대한 계약을 지켜야 합니다. 단지 코드 몇 줄을 재사용하려고 의미 없는 is-a 관계를 만들지 않습니다.", "상속 계층은 얕게 유지하고 변경 가능한 기능 조합에는 구성이나 전략 객체를 우선 검토합니다.", "부모 __init__ 호출을 빼면 부모가 보장하던 속성이 없어 나중 메서드에서 오류가 납니다.", "VideoCourse에 duration_minutes를 추가하고 summary를 확장하세요.", `class Content:
    def __init__(self, title):
        self.title = title

    def describe(self):
        return self.title

class Course(Content):
    def __init__(self, title, lessons):
        super().__init__(title)
        self.lessons = lessons

    def describe(self):
        return f"{super().describe()} ({self.lessons}강)"

print(Course("Python", 56).describe())`),
  topic("객체지향", "구성과 의존성 주입", "작은 객체를 조합해 동작을 교체하기 쉽게 만듭니다.", "구성은 객체가 필요한 다른 객체를 속성으로 보관하는 has-a 관계입니다. 의존성을 생성자에서 받으면 실제 구현 대신 테스트용 구현을 전달할 수 있어 결합도가 낮아집니다.", `class Service:\n    def __init__(self, repository):\n        self.repository = repository`, "서비스가 내부에서 구체적인 저장소를 직접 만들지 않으면 파일, 메모리, 데이터베이스 구현을 호출 코드에서 선택할 수 있습니다.", "의존성의 전체 클래스보다 실제로 필요한 작은 메서드 계약에 맞춰 설계하면 대체 구현이 단순해집니다.", "전역 데이터베이스나 숨은 싱글톤을 함수 안에서 직접 읽으면 테스트 순서와 환경에 영향을 받기 쉽습니다.", "MemoryRepository에 find_by_title을 추가하고 서비스에서 사용하세요.", `class MemoryRepository:
    def __init__(self):
        self.items = []

    def save(self, item):
        self.items.append(item)

class CourseService:
    def __init__(self, repository):
        self.repository = repository

    def create(self, title):
        self.repository.save({"title": title})

repository = MemoryRepository()
service = CourseService(repository)
service.create("Python")
print(repository.items)`),
  topic("객체지향", "dataclass", "데이터 중심 클래스를 간결하고 안전하게 작성합니다.", "@dataclass는 타입 힌트가 있는 필드에서 __init__, __repr__, __eq__ 같은 반복 코드를 생성합니다. frozen=True는 속성 재대입을 막아 값 객체를 표현하고 field로 기본 생성 규칙을 지정합니다.", `@dataclass(frozen=True)`, "리스트 기본값은 field(default_factory=list)를 사용해야 인스턴스마다 새 리스트가 생깁니다. __post_init__에서 여러 필드에 걸친 검증을 수행할 수 있습니다.", "API 요청과 도메인 모델의 요구사항이 다르면 하나의 dataclass를 모든 계층에서 재사용하지 말고 경계별 모델을 구분합니다.", "created_at=datetime.now() 같은 기본값도 정의 시 한 번 평가되므로 default_factory를 사용합니다.", "level이 허용된 값인지 __post_init__에서 검증하세요.", `from dataclasses import dataclass, field

@dataclass(frozen=True)
class Course:
    title: str
    level: str = "입문"
    tags: tuple[str, ...] = field(default_factory=tuple)

python = Course("Python", tags=("backend", "data"))
print(python)
print(python == Course("Python", tags=("backend", "data")))`),
  topic("객체지향", "특수 메서드", "Python 연산과 출력에 맞는 객체 인터페이스를 만듭니다.", "__repr__, __len__, __eq__, __iter__ 같은 double underscore 메서드는 내장 함수와 연산자가 객체를 다루는 방법을 정합니다. Python 데이터 모델을 따르면 사용자 객체도 기본 자료형처럼 자연스럽게 사용할 수 있습니다.", `def __len__(self): return ...`, "__repr__은 가능하면 개발자가 객체 상태를 재현하거나 진단할 수 있는 문자열을 반환합니다. 지원하지 않는 비교는 NotImplemented를 반환합니다.", "놀라운 부작용이 있는 연산자 오버로딩을 피하고 해당 도메인에서 자연스러운 의미가 있을 때만 구현합니다.", "__str__과 __repr__의 목적을 섞어 민감한 정보를 로그용 repr에 노출하지 마세요.", "CourseCollection에 __contains__를 추가해 제목 포함 여부를 검사하세요.", `class CourseCollection:
    def __init__(self, titles):
        self._titles = list(titles)

    def __len__(self):
        return len(self._titles)

    def __iter__(self):
        return iter(self._titles)

    def __repr__(self):
        return f"CourseCollection({self._titles!r})"

courses = CourseCollection(["HTML", "Python"])
print(courses, len(courses), list(courses))`),

  topic("실무 Python", "이터레이터와 제너레이터", "데이터를 한 번에 모두 만들지 않고 필요할 때 생산합니다.", "iterator는 __next__로 다음 값을 제공하고 끝나면 StopIteration을 발생시킵니다. yield가 있는 함수는 generator가 되어 실행 상태를 기억하며 값 하나씩 생산합니다.", `def generate():\n    yield value`, "제너레이터는 한 번 소비하면 되돌릴 수 없습니다. len이나 인덱스가 필요하지 않으며 큰 파일과 스트림을 순차 처리할 때 메모리를 절약합니다.", "무한 제너레이터나 외부 스트림에는 호출자가 처리량과 종료 조건을 통제할 수 있는 인터페이스를 제공합니다.", "제너레이터를 출력하면 값 목록이 아니라 객체 표현이 보입니다. 반복하거나 list로 소비해야 합니다.", "짝수만 생산하는 제너레이터를 만들고 처음 다섯 값을 출력하세요.", `def lesson_batches(total, size):
    start = 0
    while start < total:
        yield range(start, min(start + size, total))
        start += size

for batch in lesson_batches(10, 3):
    print(list(batch))`),
  topic("실무 Python", "데코레이터", "함수 호출을 감싸 공통 동작을 재사용합니다.", "데코레이터는 함수를 받아 새 함수를 반환하며 @문법으로 적용합니다. 권한 검사, 측정, 재시도처럼 여러 함수 호출 전후에 같은 동작을 넣을 때 사용합니다. functools.wraps로 원래 함수의 이름과 문서를 보존합니다.", `@decorator\ndef function(): ...`, "인수를 받는 데코레이터는 데코레이터 팩토리, 실제 데코레이터, 래퍼의 세 단계가 됩니다. 실행 시점과 감싸는 순서를 천천히 추적하세요.", "비즈니스 로직이 데코레이터에 과도하게 숨지 않게 하고 인증과 트랜잭션 경계는 실패 동작을 명확히 문서화합니다.", "wraps를 빼면 디버깅과 문서 도구에서 모든 함수 이름이 wrapper로 보일 수 있습니다.", "호출 횟수를 세어 출력하는 데코레이터로 확장하세요.", `from functools import wraps

def trace(function):
    @wraps(function)
    def wrapper(*args, **kwargs):
        print(f"{function.__name__} 시작")
        result = function(*args, **kwargs)
        print(f"{function.__name__} 완료")
        return result
    return wrapper

@trace
def add(a, b):
    return a + b

print("결과:", add(3, 4))`),
  topic("실무 Python", "컨텍스트 매니저", "자원의 시작과 정리를 한 블록으로 관리합니다.", "with는 블록 진입과 종료 시점에 정해진 동작을 실행합니다. 파일, 잠금, 데이터베이스 트랜잭션처럼 반드시 정리해야 하는 자원에 사용하며 예외가 발생해도 종료 동작이 호출됩니다.", `with resource() as value:\n    ...`, "클래스의 __enter__/__exit__ 또는 contextlib.contextmanager와 yield로 만들 수 있습니다. __exit__ 반환값이 참이면 예외를 억제하므로 신중해야 합니다.", "트랜잭션 컨텍스트는 성공 시 commit, 실패 시 rollback 규칙을 한곳에 두어 일부만 저장되는 상태를 막습니다.", "정리 코드를 try 뒤에만 쓰면 중간 예외에서 실행되지 않습니다. finally나 with를 사용하세요.", "소요 시간을 재는 컨텍스트 매니저로 바꿔보세요.", `from contextlib import contextmanager

@contextmanager
def managed_task(name):
    print(name, "시작")
    try:
        yield
    finally:
        print(name, "정리")

with managed_task("데이터 처리"):
    print("작업 중")`),
  topic("실무 Python", "테스트와 unittest", "예상 결과를 자동으로 검증하고 회귀를 막습니다.", "테스트는 입력, 실행, 기대 결과 비교를 반복 가능한 코드로 만듭니다. unittest.TestCase의 assertEqual, assertRaises 등을 사용해 정상 경로와 경계·오류 경로를 함께 확인합니다.", `class TestFeature(unittest.TestCase):`, "테스트 이름은 어떤 조건에서 어떤 결과를 기대하는지 드러내고 서로 상태를 공유하지 않게 준비합니다. 한 테스트 실패가 다른 테스트 결과를 바꾸면 원인 찾기가 어렵습니다.", "CI에서 모든 변경마다 빠른 단위 테스트를 실행하고 외부 시스템이 필요한 통합 테스트는 환경과 데이터를 격리합니다.", "구현 내부 호출 횟수만 검사하면 리팩터링 때 기능은 같은데 테스트가 깨질 수 있습니다. 공개 동작을 우선 검증하세요.", "음수와 100을 넘는 점수에서 ValueError가 나는 테스트를 추가하세요.", `import unittest

def grade(score):
    if not 0 <= score <= 100:
        raise ValueError("점수 범위 오류")
    return "PASS" if score >= 80 else "RETRY"

class GradeTest(unittest.TestCase):
    def test_pass_boundary(self):
        self.assertEqual(grade(80), "PASS")

    def test_retry(self):
        self.assertEqual(grade(79), "RETRY")

suite = unittest.defaultTestLoader.loadTestsFromTestCase(GradeTest)
unittest.TextTestRunner(verbosity=2).run(suite)`),
  topic("실무 Python", "로깅", "실행 상태와 오류를 구조적으로 기록합니다.", "logging은 DEBUG부터 CRITICAL까지 심각도를 구분하고 출력 위치와 형식을 설정합니다. 라이브러리는 루트 설정을 바꾸지 않고 모듈 이름 logger를 사용하며 예외 처리 중 logger.exception으로 traceback을 남길 수 있습니다.", `logger = logging.getLogger(__name__)`, "문자열을 미리 조합하기보다 logger.info('user=%s', user_id)처럼 지연 포매팅을 사용합니다. 로그 레벨이 꺼져 있으면 불필요한 문자열 계산도 줄어듭니다.", "요청 ID, 작업 ID 같은 상관관계 필드를 일관되게 남기고 토큰, 비밀번호, 개인정보는 마스킹합니다.", "정상적인 예상 실패를 모두 ERROR로 남기면 경보가 의미를 잃습니다. 운영 대응 필요성에 맞는 레벨을 선택하세요.", "0으로 나누는 예외를 logger.exception으로 기록하는 경로를 추가하세요.", `import logging

logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s")
logger = logging.getLogger("course")

course = "Python"
logger.info("강좌 시작: %s", course)
completed = 18
total = 24
logger.info("진도 completed=%d total=%d", completed, total)`),
  topic("실무 Python", "가상환경과 의존성", "현재 환경의 격리 여부와 고정된 의존성 목록을 확인합니다.", "가상환경은 프로젝트별 Python 실행기와 설치 패키지 공간을 분리합니다. 로컬에서는 python -m venv .venv로 만들고 활성화한 뒤 프로젝트가 선언한 의존성을 설치합니다. 브라우저 실습은 별도 격리 환경에서 실행됩니다.", `sys.prefix != sys.base_prefix`, "requirements.txt나 pyproject.toml에는 직접 사용하는 패키지와 지원 Python 범위를 기록하고, 잠금 파일에는 배포할 정확한 해석 결과를 보존합니다.", "개발·테스트·운영 의존성을 구분하고 깨끗한 환경에서 설치와 테스트를 반복해 재현성을 확인합니다.", "전역 환경에 모든 패키지를 설치하면 프로젝트별 버전 충돌과 누락된 의존성을 알아차리기 어렵습니다.", "requirements의 버전 하나를 바꾸고 왜 범위 또는 정확한 버전을 선택했는지 설명하세요.", `import sys
from pathlib import Path

is_virtual_environment = sys.prefix != sys.base_prefix
requirements = {
    "httpx": "0.27.2",
    "pytest": "8.3.2",
}

print("Python:", sys.version.split()[0])
print("환경 경로:", Path(sys.prefix))
print("가상환경 여부:", is_virtual_environment)
print("고정 의존성:")
for package, version in requirements.items():
    print(f"{package}=={version}")`),
  topic("실무 Python", "종합 프로젝트: 학습 데이터 분석", "검증, 변환, 집계, 출력 단계를 하나의 흐름으로 구성합니다.", "실제 프로그램은 문법 하나가 아니라 여러 작은 함수를 연결해 입력을 검증하고 필요한 형태로 변환한 뒤 결과를 만듭니다. 각 단계가 명확한 입력과 출력을 가지면 오류 위치를 찾고 테스트하기 쉽습니다.", `raw data → validate → transform → aggregate → present`, "아래 예제는 딕셔너리 입력을 검증하고 dataclass로 변환한 뒤 사용자별 완료율을 집계합니다. 잘못된 한 행 때문에 전체 작업을 중단할지 건너뛸지도 정책입니다.", "배치 작업에서는 처리 건수, 실패 건수, 실행 시간과 재처리 기준을 기록하고 같은 입력을 다시 처리해도 결과가 중복되지 않는 멱등성을 고려합니다.", "파싱, 계산, print를 하나의 큰 반복문에 넣으면 어느 단계가 실패했는지 테스트하기 어렵습니다.", "잘못된 행 하나를 추가하고 오류 목록에 이유를 모아 마지막에 출력하세요.", `from dataclasses import dataclass
from collections import defaultdict

@dataclass(frozen=True)
class StudyRecord:
    user: str
    completed: int
    total: int

    @property
    def rate(self):
        return self.completed / self.total

def parse_record(raw):
    completed = int(raw["completed"])
    total = int(raw["total"])
    if total <= 0 or not 0 <= completed <= total:
        raise ValueError("진도 값이 올바르지 않습니다.")
    return StudyRecord(raw["user"], completed, total)

raw_records = [
    {"user": "민수", "completed": "18", "total": "24"},
    {"user": "지영", "completed": "22", "total": "24"},
]
records = [parse_record(raw) for raw in raw_records]
for record in sorted(records, key=lambda item: item.rate, reverse=True):
    print(f"{record.user}: {record.rate:.1%}")`),
];

function lessonId(title: string) {
  return `python-${title.toLowerCase().replace(/[^a-z0-9가-힣]+/g, "-").replace(/^-|-$/g, "")}`;
}

export const pythonLessons: Lesson[] = pythonTopics.map((item) => ({
  id: lessonId(item.title),
  track: "PYTHON",
  group: item.group,
  title: item.title,
  description: item.description,
  explanation: item.explanation,
  details: [
    `예제에서 ${item.syntax} 부분부터 찾으세요. 값을 만드는 표현식과 그 값을 다음 문장으로 넘기는 흐름을 한 줄씩 따라가면 실행 결과를 스스로 설명할 수 있습니다.`,
    item.mechanics,
    item.production,
    `이 코드는 브라우저의 실제 Python에서 실행됩니다. 먼저 현재 결과를 확인한 뒤 ${item.practice}`,
  ],
  mistake: item.mistake,
  practice: item.practice,
  points: [item.description, item.mechanics, item.production],
  html: "",
  css: "",
  javascript: item.code,
}));
