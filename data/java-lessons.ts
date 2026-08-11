import type { Lesson } from "./lessons";

type Topic = { group:string; title:string; description:string; explanation:string; syntax:string; mechanics:string; production:string; mistake:string; practice:string; code:string };
const t = (group:string,title:string,description:string,explanation:string,syntax:string,mechanics:string,production:string,mistake:string,practice:string,code:string):Topic => ({group,title,description,explanation,syntax,mechanics,production,mistake,practice,code});

const topics: Topic[] = [
  t("Java 시작","Java 소개","Java의 실행 방식과 주요 사용 분야를 이해합니다.","Java는 소스 코드를 바이트코드로 컴파일하고 JVM이 실행하는 정적 타입 언어입니다. 서버, 안드로이드, 기업 시스템과 대규모 백엔드에서 사용되며 명확한 타입과 풍부한 도구 생태계가 장점입니다.","javac Main.java → java Main","javac가 문법과 타입을 검사해 .class 파일을 만들고 JVM은 바이트코드를 검증한 뒤 실행합니다.","프로젝트와 배포 환경에서 같은 LTS JDK 버전을 사용하고 빌드 도구에 toolchain을 고정합니다.","JDK와 JVM, Java 언어를 같은 개념으로 생각하지 마세요. JDK에는 컴파일러와 개발 도구가 포함됩니다.","출력 문구와 language 값을 바꿔 실행하세요.",`public class Main {
    public static void main(String[] args) {
        String language = "Java";
        System.out.println("Hello, " + language + "!");
    }
}`),
  t("Java 시작","프로그램 구조와 main","클래스, main 메서드와 중괄호 구조를 읽습니다.","Java 프로그램은 클래스 안에 필드와 메서드를 둡니다. java Main 명령은 Main 클래스의 public static void main(String[] args)를 진입점으로 호출합니다. 문장은 보통 세미콜론으로 끝나고 중괄호가 블록 범위를 만듭니다.","public static void main(String[] args) { ... }","public은 JVM이 접근할 수 있음을, static은 객체 생성 없이 호출함을, void는 반환값이 없음을 뜻합니다.","파일 하나에 public 최상위 클래스는 하나만 두고 파일 이름을 클래스 이름과 맞추면 빌드 도구와 탐색이 단순합니다.","main의 대소문자나 String[] 서명을 바꾸면 컴파일은 되어도 실행 진입점을 찾지 못할 수 있습니다.","두 번째 메서드를 만들고 main에서 호출하세요.",`public class Main {
    static void printGuide() {
        System.out.println("메서드는 클래스 안에 작성합니다.");
    }

    public static void main(String[] args) {
        System.out.println("main 시작");
        printGuide();
    }
}`),
  t("Java 시작","문장, 블록과 들여쓰기","세미콜론과 중괄호가 코드 구조를 만드는 방식을 배웁니다.","세미콜론은 하나의 문장이 끝났음을 나타내고 중괄호는 클래스, 메서드, 조건문과 반복문의 블록을 만듭니다. 들여쓰기는 컴파일 규칙은 아니지만 블록 구조를 사람이 정확히 읽도록 돕습니다.","statement;  { block }","블록 안에서 선언한 지역 변수는 그 블록을 벗어나면 사용할 수 없습니다. 같은 줄에 여러 문장을 적을 수 있어도 한 줄 한 문장이 일반적입니다.","자동 포매터를 사용하고 팀 전체가 같은 스타일을 적용하면 코드 리뷰가 로직에 집중됩니다.","중괄호를 생략할 수 있는 한 줄 if도 문장을 추가할 때 버그가 생기기 쉬우므로 항상 쓰는 편이 안전합니다.","조건 블록 안에 문장을 하나 더 추가하세요.",`public class Main {
    public static void main(String[] args) {
        int temperature = 24;
        if (temperature >= 20) {
            System.out.println("따뜻한 날입니다.");
            System.out.println("산책하기 좋습니다.");
        }
        System.out.println("확인 완료");
    }
}`),
  t("Java 시작","주석과 이름 규칙","읽기 좋은 이름과 필요한 주석을 작성합니다.","한 줄 주석은 //, 여러 줄 주석은 /* */, API 문서는 /** */ 형식입니다. 클래스는 PascalCase, 변수와 메서드는 camelCase, 상수는 UPPER_SNAKE_CASE 관례를 사용합니다.","// 이유를 설명하는 주석","좋은 이름은 값의 역할과 단위를 드러냅니다. 주석은 코드가 이미 말하는 내용을 반복하지 않고 선택의 이유와 제약을 기록합니다.","Javadoc은 공개 API의 계약, 매개변수, 반환값과 발생 가능한 예외를 문서화할 때 사용합니다.","비밀번호와 토큰을 주석에 남기거나 오래된 코드를 주석 처리한 채 보관하지 마세요.","변수 이름을 더 구체적으로 바꾸고 상수를 추가하세요.",`public class Main {
    private static final double FIRST_ORDER_DISCOUNT_RATE = 0.15;

    public static void main(String[] args) {
        int originalPriceWon = 20_000;
        // 첫 주문에만 적용하는 정책입니다.
        int finalPriceWon = (int) (originalPriceWon * (1 - FIRST_ORDER_DISCOUNT_RATE));
        System.out.println(finalPriceWon);
    }
}`),
  t("Java 시작","출력과 printf","println과 형식 문자열로 값을 확인합니다.","System.out.print는 줄바꿈 없이, println은 줄바꿈과 함께 출력합니다. printf는 %s, %d, %.2f 같은 형식 지정자를 사용하며 %n은 운영체제에 맞는 줄바꿈을 만듭니다.","System.out.printf(\"%s: %d%n\", name, count);","printf의 형식과 인수 타입 또는 개수가 맞지 않으면 실행 중 예외가 발생합니다. 문자열 연결보다 형식이 복잡한 출력에 적합합니다.","운영 서비스에서는 System.out보다 SLF4J 같은 로깅 추상화와 구조화된 필드를 사용합니다.","%d에는 정수, %f에는 실수를 전달해야 합니다. 사용자 입력을 형식 문자열 자체로 사용하지 마세요.","진도율을 백분율 소수 첫째 자리로 출력하세요.",`public class Main {
    public static void main(String[] args) {
        String name = "민수";
        int completed = 18;
        int total = 24;
        double rate = (double) completed / total;
        System.out.printf("%s: %d/%d (%.1f%%)%n", name, completed, total, rate * 100);
    }
}`),
  t("Java 시작","입력과 Scanner","문자열 입력을 읽고 타입 변환 실패를 이해합니다.","Scanner는 입력을 토큰이나 줄 단위로 읽습니다. 웹 실습에서는 반복 가능한 실행을 위해 문자열을 입력 원본으로 사용하지만 터미널에서는 new Scanner(System.in)을 사용합니다.","new Scanner(source).nextInt()","nextInt 뒤 nextLine을 바로 호출하면 남은 줄바꿈을 읽을 수 있습니다. 줄 단위로 읽은 뒤 명시적으로 변환하는 방식이 흐름을 이해하기 쉽습니다.","외부 입력은 길이, 형식, 범위를 검증하고 Scanner처럼 닫아야 하는 자원은 try-with-resources로 관리합니다.","숫자가 아닌 값을 nextInt로 읽으면 InputMismatchException이 발생합니다.","이름과 점수를 읽어 합격 여부를 출력하세요.",`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        String simulatedInput = "민수 88";
        try (Scanner scanner = new Scanner(simulatedInput)) {
            String name = scanner.next();
            int score = scanner.nextInt();
            System.out.println(name + ": " + score);
        }
    }
}`),

  t("타입과 연산","변수와 정적 타입","선언한 타입과 대입 가능한 값의 관계를 배웁니다.","변수 선언은 타입, 이름, 선택적인 초기값으로 구성됩니다. 컴파일러는 변수의 타입을 기준으로 가능한 연산과 메서드를 검사하므로 많은 실수를 실행 전에 발견합니다.","Type variable = value;","지역 변수는 사용하기 전에 반드시 초기화해야 하고 필드는 타입별 기본값을 갖습니다. 한 변수의 선언 타입은 실행 중 바뀌지 않습니다.","구체 구현보다 인터페이스 타입으로 선언하면 대체 구현과 테스트가 쉬워집니다.","String count = 3처럼 호환되지 않는 값은 자동 변환되지 않습니다.","각 값에 적절한 타입을 선택하고 출력하세요.",`public class Main {
    public static void main(String[] args) {
        String courseTitle = "Java";
        int lessonCount = 48;
        double progressRate = 0.375;
        boolean published = true;
        System.out.println(courseTitle + " " + lessonCount + " " + progressRate + " " + published);
    }
}`),
  t("타입과 연산","기본형과 참조형","값을 직접 다루는 기본형과 객체 참조를 구분합니다.","byte, short, int, long, float, double, char, boolean은 기본형입니다. String, 배열, 클래스 인스턴스는 객체를 가리키는 참조값을 저장하며 null일 수 있습니다.","int number = 10; String text = \"10\";","래퍼 타입 Integer, Double 등은 컬렉션과 제네릭에서 기본형을 객체로 다루게 하며 autoboxing이 자동 변환을 제공합니다.","불필요한 boxing은 메모리와 null 위험을 늘릴 수 있으므로 대량 계산은 기본형 특화 API도 고려합니다.","Integer는 null일 수 있어 int로 자동 언박싱할 때 NullPointerException이 발생할 수 있습니다.","char와 문자열 한 글자의 차이를 출력하세요.",`public class Main {
    public static void main(String[] args) {
        int primitive = 42;
        Integer boxed = primitive;
        char initial = 'J';
        String text = "J";
        System.out.println(boxed + " / " + initial + " / " + text);
    }
}`),
  t("타입과 연산","숫자와 산술 연산","정수·실수 계산과 나눗셈 규칙을 배웁니다.","정수끼리 나누면 소수 부분이 버려지고 하나라도 실수면 실수 나눗셈이 됩니다. %는 나머지이며 괄호로 계산 순서를 명확히 합니다.","+ - * / % ++ --","int 연산은 범위를 넘으면 조용히 overflow될 수 있습니다. Math.addExact 같은 메서드는 범위 초과를 예외로 바꿉니다.","금액에는 부동소수점 대신 BigDecimal 또는 가장 작은 화폐 단위의 정수를 고려합니다.","(double)(completed / total)은 이미 정수 나눗셈이 끝난 뒤 변환하므로 비율이 잘못됩니다.","분을 시간과 남은 분으로 바꾸세요.",`public class Main {
    public static void main(String[] args) {
        int minutes = 145;
        int hours = minutes / 60;
        int remaining = minutes % 60;
        System.out.println(hours + "시간 " + remaining + "분");
        System.out.println((double) 18 / 24);
    }
}`),
  t("타입과 연산","형 변환과 범위","자동 확대 변환과 명시적 축소 변환을 이해합니다.","작은 정수형에서 큰 정수형으로는 보통 자동 변환되지만 범위나 정밀도를 잃을 수 있는 변환에는 cast가 필요합니다. 문자열 변환은 parseInt 같은 메서드를 사용합니다.","long wide = value; int narrow = (int) wide;","축소 변환은 상위 비트나 소수 부분을 잃을 수 있습니다. 변환 전에 범위를 검사하거나 Math.toIntExact를 사용합니다.","API 경계에서 숫자 범위와 단위를 검증해 내부에서는 올바른 타입만 사용하게 합니다.","cast는 값을 올바르게 만드는 검증이 아니며 큰 long을 int로 바꾸면 전혀 다른 값이 될 수 있습니다.","문자열 점수를 정수로 변환하고 범위를 검사하세요.",`public class Main {
    public static void main(String[] args) {
        String rawScore = "88";
        int score = Integer.parseInt(rawScore);
        long views = 3_000_000_000L;
        int safe = Math.toIntExact(120L);
        System.out.println(score + " / " + views + " / " + safe);
    }
}`),
  t("타입과 연산","String과 불변성","문자열 비교와 주요 메서드를 올바르게 사용합니다.","String은 변경 불가능한 객체입니다. 메서드는 원본을 바꾸지 않고 새 문자열을 반환합니다. 내용 비교는 equals를 사용하고 ==는 같은 객체 참조인지 비교합니다.","text.equals(other)","문자열 리터럴은 pool에서 공유될 수 있어 ==가 우연히 true가 되기도 하지만 새 객체나 입력값에서는 달라질 수 있습니다.","대소문자·공백 정규화 정책을 정하고 null 가능성이 있으면 Objects.equals를 사용합니다.","문자열 내용을 ==로 비교하지 마세요. 테스트에서는 통과하다 운영 입력에서 실패할 수 있습니다.","공백을 제거하고 소문자로 바꾼 태그를 출력하세요.",`public class Main {
    public static void main(String[] args) {
        String raw = "  Java Web  ";
        String normalized = raw.trim().toLowerCase();
        System.out.println(normalized);
        System.out.println("java".equals(new String("java")));
    }
}`),
  t("타입과 연산","StringBuilder","반복적인 문자열 조합을 효율적으로 처리합니다.","StringBuilder는 변경 가능한 문자 버퍼입니다. 반복문에서 많은 문자열을 +로 이어 붙일 때 생기는 중간 객체를 줄이고 append 뒤 toString으로 최종 문자열을 만듭니다.","new StringBuilder().append(value)","StringBuilder는 thread-safe하지 않습니다. 한 스레드 안의 지역 변수로 사용하고 동시 공유가 필요하면 설계를 다시 검토합니다.","구분자가 있는 단순 목록은 String.join이나 Collectors.joining이 더 명확할 수 있습니다.","작은 한두 번의 +까지 무조건 StringBuilder로 바꾸면 오히려 읽기 어려워집니다.","번호와 강좌명을 여러 줄 문자열로 만드세요.",`public class Main {
    public static void main(String[] args) {
        String[] courses = {"HTML", "Java", "Python"};
        StringBuilder builder = new StringBuilder();
        for (int i = 0; i < courses.length; i++) {
            builder.append(i + 1).append(". ").append(courses[i]).append(System.lineSeparator());
        }
        System.out.print(builder);
    }
}`),
  t("타입과 연산","boolean과 논리 연산","비교식과 논리 연산으로 조건을 만듭니다.","boolean은 true 또는 false이며 비교 연산과 &&, ||, !로 조건을 조합합니다. &&와 ||는 결과가 결정되면 오른쪽을 평가하지 않는 단락 평가를 사용합니다.","conditionA && !conditionB","단락 평가는 null 검사 뒤 메서드 호출처럼 안전한 순서를 만들 수 있지만 부작용이 있는 표현식에 의존하면 읽기 어렵습니다.","권한 조건은 의미 있는 boolean 변수와 작은 정책 메서드로 분리하고 경계값을 테스트합니다.","&와 |도 boolean에 쓸 수 있지만 양쪽을 모두 평가하므로 &&, ||와 동작이 다릅니다.","계정 잠금 조건을 추가하세요.",`public class Main {
    public static void main(String[] args) {
        int age = 22;
        boolean verified = true;
        boolean locked = false;
        boolean canJoin = age >= 18 && verified && !locked;
        System.out.println("가입 가능: " + canJoin);
    }
}`),
  t("타입과 연산","배열","고정 길이의 같은 타입 값을 순서대로 관리합니다.","배열은 생성할 때 길이가 정해지고 0부터 인덱스를 사용합니다. length는 필드이며 Arrays 유틸리티로 출력, 정렬, 복사할 수 있습니다.","Type[] values = {a, b, c};","배열 변수는 배열 객체를 참조하므로 다른 변수에 대입하면 같은 배열을 공유합니다. 독립 사본은 Arrays.copyOf로 만듭니다.","길이가 자주 바뀌는 데이터는 ArrayList가 적합하고 외부에 배열을 반환할 때 변경 가능성을 고려합니다.","마지막 유효 인덱스는 length - 1이며 범위를 벗어나면 ArrayIndexOutOfBoundsException입니다.","점수를 정렬하고 평균을 계산하세요.",`import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] scores = {82, 95, 71, 88};
        int[] copy = Arrays.copyOf(scores, scores.length);
        Arrays.sort(copy);
        System.out.println(Arrays.toString(copy));
        System.out.println("최고점: " + copy[copy.length - 1]);
    }
}`),
  t("타입과 연산","null과 Optional 기초","참조값의 부재를 안전하게 다룹니다.","null은 참조가 어떤 객체도 가리키지 않음을 뜻합니다. null에서 메서드나 필드에 접근하면 NullPointerException이 발생하므로 생성 시 필수값을 검증하고 선택값을 명확히 표현합니다.","value == null; Objects.requireNonNull(value)","Optional은 반환 결과가 없을 수 있음을 API에 표현할 때 유용하지만 필드, 매개변수, 모든 지역 변수에 기계적으로 쓰지는 않습니다.","null 가능성 어노테이션과 정적 분석을 사용하고 공개 메서드의 null 계약을 일관되게 유지합니다.","예외를 피하려고 모든 곳에 null 검사를 흩뿌리기보다 값이 처음 들어오는 경계에서 차단하세요.","별명이 없을 때 기본 이름을 출력하세요.",`import java.util.Optional;

public class Main {
    public static void main(String[] args) {
        String nickname = null;
        String displayName = Optional.ofNullable(nickname).orElse("이름 없음");
        System.out.println(displayName);
    }
}`),

  t("흐름 제어","if와 else","조건 순서와 경계값에 따라 분기합니다.","if, else if, else는 위에서부터 검사해 처음 참인 블록 하나를 실행합니다. 높은 등급처럼 포함 범위가 큰 조건은 가장 높은 기준부터 배치합니다.","if (...) { } else if (...) { } else { }","조건식은 반드시 boolean이어야 하며 숫자를 참과 거짓으로 자동 해석하지 않습니다.","긴 조건은 이름 있는 메서드로 추출하고 경계 바로 아래·같은 값·바로 위를 테스트합니다.","60점 조건을 90점 조건보다 먼저 두면 90점도 앞 블록에서 끝납니다.","59, 60, 89, 90의 결과를 확인하세요.",`public class Main {
    public static void main(String[] args) {
        int score = 87;
        String grade;
        if (score >= 90) grade = "A";
        else if (score >= 80) grade = "B";
        else if (score >= 70) grade = "C";
        else grade = "D";
        System.out.println(grade);
    }
}`),
  t("흐름 제어","switch 문과 fall-through","case 분기와 break가 필요한 이유를 실행으로 확인합니다.","Java 8의 switch 문은 하나의 값을 여러 case와 비교합니다. 일치한 case부터 실행하며 break가 없으면 다음 case까지 이어지는 fall-through가 발생합니다.","switch (value) { case X: ...; break; default: ...; }","여러 case가 같은 동작을 공유할 때만 의도적으로 case를 연달아 배치하고, 그 외에는 break로 분기를 끝냅니다.","도메인의 유한한 상태는 문자열보다 enum으로 모델링하면 오타와 누락을 컴파일러가 더 잘 찾습니다.","break를 빠뜨려 다음 등급의 코드까지 실행되는 오류를 주의하세요.","ADVANCED 경우를 추가하고 break를 제거했을 때 결과를 비교하세요.",`public class Main {
    public static void main(String[] args) {
        String level = "BEGINNER";
        int recommendedHours;
        switch (level) {
            case "BEGINNER": recommendedHours = 10; break;
            case "INTERMEDIATE": recommendedHours = 6; break;
            case "ADVANCED": recommendedHours = 3; break;
            default: recommendedHours = 0;
        }
        System.out.println(recommendedHours);
    }
}`),
  t("흐름 제어","for 반복문","초기화, 조건, 갱신으로 반복 횟수를 제어합니다.","전통 for는 반복 변수의 시작, 계속 조건, 갱신을 한 줄에 모읍니다. 인덱스와 이전·다음 위치가 필요한 배열 처리에 적합합니다.","for (int i = 0; i < size; i++)","i < length가 일반적인 경계이며 반복 변수의 범위는 for 블록 안입니다. 본문에서 i를 임의로 바꾸지 않습니다.","복잡한 본문은 항목 하나를 처리하는 메서드로 추출하고 중첩 반복의 시간 복잡도를 확인합니다.","i <= array.length는 마지막 회차에 범위를 벗어납니다.","역순으로 강좌를 출력하세요.",`public class Main {
    public static void main(String[] args) {
        String[] courses = {"HTML", "CSS", "Java"};
        for (int i = 0; i < courses.length; i++) {
            System.out.printf("%d. %s%n", i + 1, courses[i]);
        }
    }
}`),
  t("흐름 제어","향상된 for","컬렉션과 배열의 값을 직접 순회합니다.","향상된 for는 Iterable이나 배열에서 각 값을 순서대로 꺼냅니다. 인덱스가 필요하지 않을 때 더 간결하고 범위 오류를 막습니다.","for (Type item : items) { ... }","반복 변수에 새 값을 대입해도 원본 배열 항목이 교체되지는 않습니다. 객체 내부를 변경하면 공유 객체에는 영향이 있습니다.","반복 중 컬렉션 구조를 변경하면 ConcurrentModificationException이 날 수 있으므로 removeIf나 Iterator를 사용합니다.","값만 필요한데 for(int i...)를 사용해 불필요한 인덱스 접근을 만들지 마세요.","합격 점수만 새 목록에 모아 차례로 출력하세요.",`public class Main {
    public static void main(String[] args) {
        int[] scores = {72, 91, 84};
        for (int score : scores) {
            if (score >= 80) System.out.println("합격: " + score);
        }
    }
}`),
  t("흐름 제어","while과 do-while","상태 기반 반복과 종료 조건을 설계합니다.","while은 조건을 먼저 검사하고 do-while은 본문을 최소 한 번 실행한 뒤 검사합니다. 반복 상태가 종료 조건에 가까워지도록 갱신되어야 합니다.","while (condition) { update; } do { ... } while (condition);","재시도에는 횟수와 시간 제한을 두고 외부 서비스 호출 사이에는 적절한 대기와 취소 정책을 적용합니다.","종료 조건을 테스트하고 악의적 입력이 무한 작업이나 자원 고갈로 이어지지 않게 제한합니다.","continue 앞에서 상태 갱신을 건너뛰면 같은 값으로 무한 반복할 수 있습니다.","짝수만 출력하는 카운트다운으로 바꾸세요.",`public class Main {
    public static void main(String[] args) {
        int countdown = 5;
        while (countdown > 0) {
            System.out.println(countdown);
            countdown--;
        }
        System.out.println("시작!");

        int attempts = 0;
        do {
            attempts++;
            System.out.println("최소 한 번 실행: " + attempts + "회");
        } while (attempts < 1);
    }
}`),
  t("흐름 제어","break와 continue","반복을 종료하거나 현재 회차를 건너뜁니다.","break는 가장 가까운 반복문을 끝내고 continue는 현재 회차의 나머지를 건너뜁니다. 중첩 반복을 한 번에 빠져나가는 labeled break도 있지만 메서드 추출이 더 읽기 쉬운 경우가 많습니다.","break; continue;","검색 결과는 찾은 값이나 Optional을 반환하는 메서드로 만들면 플래그 변수와 중첩 제어문을 줄일 수 있습니다.","제어 흐름이 여러 곳에서 갑자기 바뀌면 읽기 어려우므로 일찍 continue하는 단순한 guard 용도로 사용합니다.","continue 뒤에 있어야 할 필수 처리를 실수로 건너뛰지 않게 하세요.","첫 번째 짝수를 찾은 뒤 반복을 끝내세요.",`public class Main {
    public static void main(String[] args) {
        int[] numbers = {3, 7, 12, 18};
        for (int number : numbers) {
            if (number % 2 != 0) continue;
            System.out.println("첫 짝수: " + number);
            break;
        }
    }
}`),

  t("메서드와 객체","메서드와 반환값","작업을 작은 단위로 나누고 결과를 반환합니다.","메서드는 접근 제어자, static 여부, 반환 타입, 이름과 매개변수로 선언합니다. return은 값을 호출 지점으로 돌려주고 메서드를 즉시 종료합니다.","static ReturnType name(Parameters) { return value; }","반환 타입이 void가 아니면 모든 정상 경로에서 호환되는 값을 반환해야 합니다. 핵심 계산과 출력은 분리합니다.","메서드는 하나의 책임을 갖고 이름이 구현 방법보다 결과를 설명하도록 작성합니다.","println은 화면 출력일 뿐 반환값이 아닙니다. 계산 결과를 재사용하려면 return하세요.","세금률을 매개변수로 추가하세요.",`public class Main {
    static double calculateTotal(int price, int quantity) {
        double subtotal = (double) price * quantity;
        return subtotal * 1.1;
    }

    public static void main(String[] args) {
        double total = calculateTotal(12_000, 3);
        System.out.printf("%.0f원%n", total);
    }
}`),
  t("메서드와 객체","매개변수와 값 전달","기본형 값과 객체 참조가 전달되는 방식을 이해합니다.","Java는 항상 값을 복사해 전달합니다. 기본형은 실제 값이 복사되고 참조형은 객체를 가리키는 참조값이 복사됩니다. 메서드가 객체 내부를 바꿀 수는 있지만 호출자의 변수가 다른 객체를 가리키게 만들 수는 없습니다.","method(value)","변경 가능한 입력을 수정하는 메서드는 이름과 문서에 드러내거나 방어적 복사로 부작용을 줄입니다.","불변 객체와 반환값 중심 설계는 호출 순서에 따른 예상 밖의 상태 변화를 줄입니다.","참조가 복사된다는 말을 객체 전체가 복사된다고 이해하지 마세요.","원본 배열을 바꾸지 않는 두 배 배열 함수를 만드세요.",`import java.util.Arrays;

public class Main {
    static int[] doubled(int[] source) {
        int[] result = Arrays.copyOf(source, source.length);
        for (int i = 0; i < result.length; i++) result[i] *= 2;
        return result;
    }
    public static void main(String[] args) {
        int[] original = {1, 2, 3};
        System.out.println(Arrays.toString(doubled(original)));
        System.out.println(Arrays.toString(original));
    }
}`),
  t("메서드와 객체","오버로딩과 varargs","같은 의미의 호출 형태를 여러 서명으로 제공합니다.","오버로딩은 이름은 같고 매개변수 목록이 다른 메서드를 정의합니다. varargs는 마지막 매개변수에 Type...을 사용해 개수가 가변적인 인수를 배열로 받습니다.","method(Type... values)","컴파일러는 인수 타입으로 가장 구체적인 오버로드를 선택합니다. null이나 자동 형 변환이 섞이면 호출이 모호해질 수 있습니다.","오버로드마다 의미가 달라지지 않게 하고 선택 옵션이 많아지면 빌더나 설정 객체를 고려합니다.","반환 타입만 다르게 해서는 오버로딩할 수 없습니다.","int와 double 평균 오버로드를 비교하세요.",`public class Main {
    static double average(int... values) {
        if (values.length == 0) throw new IllegalArgumentException("값이 필요합니다.");
        int sum = 0;
        for (int value : values) sum += value;
        return (double) sum / values.length;
    }

    static double average(double first, double second) {
        return (first + second) / 2;
    }

    public static void main(String[] args) {
        System.out.println("varargs 평균: " + average(80, 95, 87));
        System.out.println("double 오버로드 평균: " + average(2.5, 4.0));
    }
}`),
  t("메서드와 객체","클래스와 인스턴스","상태와 동작을 하나의 객체로 묶습니다.","클래스는 필드와 메서드로 객체의 상태와 행동을 정의합니다. new는 인스턴스를 만들고 각 인스턴스는 자신의 필드 값을 가집니다.","ClassName value = new ClassName();","인스턴스 메서드는 this로 현재 객체에 접근합니다. 필드를 public으로 열기보다 유효한 상태 변경 메서드를 제공합니다.","객체는 데이터 묶음이 아니라 지켜야 할 규칙과 동작이 있을 때 특히 가치가 있습니다.","클래스 이름과 객체 변수 이름을 같은 대소문자로 쓰지 말고 역할을 구분하세요.","완료 강의를 증가시키는 메서드를 추가하세요.",`public class Main {
    static class Course {
        String title;
        int lessons;

        String summary() {
            return title + ": " + lessons + "강";
        }
    }
    public static void main(String[] args) {
        Course course = new Course();
        course.title = "Java";
        course.lessons = 48;
        System.out.println(course.summary());
    }
}`),
  t("메서드와 객체","생성자와 유효성","객체가 처음부터 올바른 상태가 되게 합니다.","생성자는 클래스 이름과 같고 반환 타입이 없습니다. new가 호출할 때 필수 필드를 초기화하고 유효하지 않은 인수는 즉시 예외로 거부합니다.","ClassName(parameters) { this.field = parameter; }","this(...)와 super(...) 생성자 호출은 첫 문장이어야 합니다. 중복 초기화는 주 생성자 하나로 모읍니다.","생성 후 setter를 여러 번 호출해야만 유효해지는 객체보다 한 번에 완성되는 객체가 안전합니다.","void를 붙이면 생성자가 아니라 일반 메서드가 되어 필드가 초기화되지 않습니다.","빈 제목을 거부하는 검증을 추가하세요.",`public class Main {
    static class Course {
        private final String title;
        private final int lessons;
        Course(String title, int lessons) {
            if (title == null || title.trim().isEmpty()) throw new IllegalArgumentException("제목이 필요합니다.");
            if (lessons < 1) throw new IllegalArgumentException("강의 수 오류");
            this.title = title;
            this.lessons = lessons;
        }
        String summary() { return title + ": " + lessons + "강"; }
    }
    public static void main(String[] args) {
        System.out.println(new Course("Java", 48).summary());
    }
}`),
  t("메서드와 객체","캡슐화와 접근 제어","객체 내부 상태와 공개 API를 구분합니다.","private은 클래스 내부, package-private은 같은 패키지, protected는 패키지와 하위 클래스, public은 어디서나 접근할 수 있습니다. 필요한 최소 범위만 공개합니다.","private field; public method()","getter와 setter를 기계적으로 만들기보다 completeLesson처럼 도메인 의미가 있는 메서드가 유효성 규칙을 한곳에 모읍니다.","공개 API가 작을수록 내부 구현을 안전하게 바꾸기 쉽고 잘못된 상태를 만드는 경로도 줄어듭니다.","private은 보안 암호화가 아니라 컴파일 수준의 접근 규칙입니다.","진도가 전체 강의 수를 넘지 않게 구현하세요.",`public class Main {
    static class Progress {
        private final int total;
        private int completed;
        Progress(int total) { this.total = total; }
        public void completeLesson() {
            if (completed < total) completed++;
        }
        public double rate() { return (double) completed / total; }
    }
    public static void main(String[] args) {
        Progress progress = new Progress(3);
        progress.completeLesson();
        System.out.printf("%.0f%%%n", progress.rate() * 100);
    }
}`),
  t("메서드와 객체","static과 final","클래스 공유 값과 변경 불가능한 참조를 구분합니다.","static 멤버는 인스턴스가 아니라 클래스에 하나만 존재합니다. final 변수는 한 번만 대입할 수 있고 static final 상수는 클래스 전체에서 공유됩니다.","private static final int LIMIT = 100;","final 참조가 가리키는 변경 가능한 객체 내부는 여전히 바뀔 수 있습니다. 진정한 불변 객체는 상태 자체와 외부 노출을 함께 설계해야 합니다.","공유 static 변경 상태는 테스트와 동시 실행을 어렵게 하므로 상수와 순수한 유틸리티 외에는 신중히 사용합니다.","모든 메서드와 필드를 static으로 만들면 객체별 상태와 다형성을 사용할 수 없습니다.","최대 강의 수 상수로 생성자 입력을 제한하세요.",`public class Main {
    static class Course {
        static final int MAX_LESSONS = 100;
        private static int createdCount;
        Course() { createdCount++; }
        static int createdCount() { return createdCount; }
    }
    public static void main(String[] args) {
        new Course();
        new Course();
        System.out.println(Course.createdCount());
    }
}`),
  t("메서드와 객체","상속과 다형성","상위 타입 계약으로 여러 구현을 다룹니다.","extends로 상속하고 override로 동작을 재정의합니다. 상위 타입 변수는 여러 하위 객체를 가리킬 수 있으며 실제 객체의 메서드가 실행됩니다.","class Child extends Parent; @Override","super는 상위 생성자나 구현을 호출합니다. 하위 타입은 상위 타입의 기대를 깨지 않도록 같은 계약을 지켜야 합니다.","코드 재사용만을 위한 깊은 상속보다 구성과 작은 인터페이스를 우선 검토합니다.","필드와 static 메서드는 인스턴스 메서드처럼 다형적으로 override되지 않습니다.","QuizCourse 구현을 추가하세요.",`public class Main {
    static abstract class Content {
        abstract String describe();
    }
    static class VideoCourse extends Content {
        private final int minutes;
        VideoCourse(int minutes) { this.minutes = minutes; }
        @Override String describe() { return "영상 " + minutes + "분"; }
    }
    public static void main(String[] args) {
        Content content = new VideoCourse(45);
        System.out.println(content.describe());
    }
}`),
  t("메서드와 객체","인터페이스와 구성","바뀔 가능성이 있는 역할의 경계를 정하고 구현을 갈아 끼웁니다.","인터페이스는 서로 다른 코드가 구현 세부를 몰라도 함께 일하게 만드는 약속입니다. 예를 들어 강좌 완료 서비스는 알림이 콘솔인지 이메일인지 알 필요 없이 send만 호출합니다. 운영에서는 이메일 구현을, 로컬에서는 콘솔 구현을, 테스트에서는 기록만 남기는 가짜 구현을 넣을 수 있으므로 서비스 코드를 고치지 않고 실행 환경과 요구에 맞게 선택할 수 있습니다.","interface Notifier { void send(String message); }","인터페이스 타입으로 필드를 선언하고 생성자에서 구현 객체를 받으면 호출하는 쪽과 구현하는 쪽의 변경 이유가 나뉩니다. 결제 수단, 파일 저장소, 외부 API처럼 구현이 둘 이상이거나 테스트에서 대체해야 하는 경계에 특히 잘 맞습니다. 한 클래스 안에서만 쓰고 대체할 이유도 없는 작은 로직까지 무조건 인터페이스로 만들면 파일과 이름만 늘어나므로 먼저 실제 변화 지점이 있는지 확인하세요.","계약은 구현 클래스가 가진 모든 메서드가 아니라 호출자에게 필요한 최소 동작만 담습니다. 반환값, 예외와 부수 효과까지 계약으로 문서화하고, 새 구현에는 같은 계약 테스트를 적용합니다. default 메서드는 기존 구현을 깨지 않고 동작을 보태는 데 쓸 수 있지만 인터페이스가 여러 책임을 떠안는 신호는 아닌지 함께 살펴봅니다.","구현 메서드는 interface 메서드보다 접근 범위를 좁힐 수 없어 public이어야 합니다. 인터페이스 이름을 구현 클래스 이름에서 기계적으로 따기보다 Notifier처럼 역할과 의도가 드러나게 지으세요.","EmailNotifier를 추가해 같은 CourseService에 전달하고, 테스트에서는 RecordingNotifier의 lastMessage를 검사하세요.",`public class Main {
    interface Notifier { void send(String message); }

    static class ConsoleNotifier implements Notifier {
        public void send(String message) { System.out.println("알림: " + message); }
    }

    static class RecordingNotifier implements Notifier {
        private String lastMessage;
        public void send(String message) { lastMessage = message; }
        String getLastMessage() { return lastMessage; }
    }

    static class CourseService {
        private final Notifier notifier;
        CourseService(Notifier notifier) { this.notifier = notifier; }
        void complete() { notifier.send("강좌를 완료했습니다."); }
    }

    public static void main(String[] args) {
        new CourseService(new ConsoleNotifier()).complete();

        RecordingNotifier fake = new RecordingNotifier();
        new CourseService(fake).complete();
        System.out.println("테스트 기록: " + fake.getLastMessage());
    }
}`),
  t("메서드와 객체","불변 값 객체와 enum","Java 8에서 불변 객체와 제한된 상태를 모델링합니다.","enum은 가능한 상태를 컴파일 단계에서 제한합니다. 불변 값 객체는 필드를 private final로 두고 생성자에서 검증하며 값을 바꾸는 setter를 제공하지 않습니다.","final class Course { private final String title; }","값 객체가 컬렉션처럼 변경 가능한 객체를 받는다면 방어적 복사도 필요합니다. final은 참조 교체를 막을 뿐 참조 대상 내부 변경까지 막지는 않습니다.","문자열 상태보다 enum을 사용하면 오타와 허용되지 않은 상태를 줄일 수 있습니다.","getter로 변경 가능한 내부 객체를 그대로 반환하면 불변성이 깨질 수 있습니다.","durationMinutes final 필드를 추가하고 생성자에서 양수인지 검증하세요.",`public class Main {
    enum Level { BEGINNER, INTERMEDIATE, ADVANCED }
    static final class Course {
        private final String title;
        private final Level level;
        Course(String title, Level level) {
            if (title == null || title.trim().isEmpty()) throw new IllegalArgumentException("제목 필요");
            this.title = title;
            this.level = level;
        }
        String getTitle() { return title; }
        public String toString() { return title + " (" + level + ")"; }
    }
    public static void main(String[] args) {
        Course course = new Course("Java", Level.BEGINNER);
        System.out.println(course);
        System.out.println(course.getTitle());
    }
}`),

  t("컬렉션과 오류","예외 처리","예상 가능한 실패를 구체적인 예외별로 처리합니다.","try 블록에는 실패할 수 있는 최소 코드만 두고 catch에서 처리 가능한 예외를 구체적으로 잡습니다. finally는 성공과 실패 모두에서 정리 작업을 수행합니다.","try { } catch (SpecificException e) { } finally { }","checked exception은 호출자가 처리나 전파를 선언해야 하고 RuntimeException 계열은 주로 프로그래밍 계약 위반을 나타냅니다.","사용자 메시지와 내부 로그를 분리하고 원래 stack trace와 문맥을 보존합니다.","catch(Exception)으로 모든 오류를 조용히 무시하면 실제 버그와 중단 원인을 숨깁니다.","0으로 나누는 경우를 별도 처리하세요.",`public class Main {
    public static void main(String[] args) {
        String raw = "hello";
        try {
            int value = Integer.parseInt(raw);
            System.out.println(value);
        } catch (NumberFormatException error) {
            System.out.println("숫자 변환 실패: " + error.getMessage());
        } finally {
            System.out.println("처리 완료");
        }
    }
}`),
  t("컬렉션과 오류","사용자 정의 예외","도메인 규칙 위반을 의미 있는 타입으로 알립니다.","처리 복구를 강제할 필요가 있는지에 따라 Exception 또는 RuntimeException을 상속합니다. 예외 메시지는 실패한 규칙을 구체적으로 설명하고 원인 예외를 생성자에 전달합니다.","throw new DomainException(message)","예외는 드문 실패 경로에 사용하고 정상적인 검색 결과 없음은 Optional 같은 반환 타입이 더 적절할 수 있습니다.","API 계층에서 도메인 예외를 안정적인 오류 코드와 HTTP 상태로 변환합니다.","오류를 알리기 위해 -1이나 null만 반환하면 호출자가 실패 이유를 잃습니다.","재고 부족 예외를 만들어보세요.",`public class Main {
    static class InvalidScoreException extends RuntimeException {
        InvalidScoreException(int score) { super("점수 범위 오류: " + score); }
    }
    static int validate(int score) {
        if (score < 0 || score > 100) throw new InvalidScoreException(score);
        return score;
    }
    public static void main(String[] args) {
        try { System.out.println(validate(120)); }
        catch (InvalidScoreException error) { System.out.println(error.getMessage()); }
    }
}`),
  t("컬렉션과 오류","List와 ArrayList","크기가 변하는 순서 있는 목록을 관리합니다.","List는 인터페이스이고 ArrayList는 배열 기반 구현입니다. add, get, set, remove를 제공하며 인덱스 조회가 빠르고 중간 삽입·삭제는 뒤 항목 이동이 필요합니다.","List<Type> items = new ArrayList<>();","List.of는 변경 불가능한 목록을 만들고 List.copyOf는 외부 변경으로부터 방어적 사본을 만듭니다.","메서드 매개변수와 반환 타입은 구현보다 List 인터페이스를 사용해 결합을 줄입니다.","remove(1)는 인덱스 삭제이고 remove(Integer.valueOf(1))는 값 삭제라서 정수 목록에서 혼동하기 쉽습니다.","합격 점수만 새 리스트에 모으세요.",`import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> courses = new ArrayList<>(Arrays.asList("HTML", "CSS"));
        courses.add("Java");
        courses.set(1, "Modern CSS");
        System.out.println(courses);
        System.out.println(Collections.unmodifiableList(new ArrayList<>(courses)));
    }
}`),
  t("컬렉션과 오류","Set과 중복 제거","고유값과 집합 연산을 사용합니다.","Set은 중복을 허용하지 않습니다. HashSet은 일반적인 빠른 포함 검사, LinkedHashSet은 삽입 순서, TreeSet은 정렬 순서를 제공합니다.","Set<Type> values = new HashSet<>();","중복 판단은 equals와 hashCode 계약을 사용합니다. 사용자 클래스에서 둘을 일관되게 구현하지 않으면 같은 의미의 값이 중복될 수 있습니다.","권한과 태그처럼 순서보다 포함 여부가 중요한 데이터에 사용하고 출력 순서가 필요하면 구현을 명시합니다.","HashSet의 반복 순서를 입력 순서라고 가정하지 마세요.","두 기술 집합의 교집합을 구하세요.",`import java.util.Arrays;
import java.util.HashSet;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        Set<String> backend = new HashSet<>(Arrays.asList("Java", "SQL", "Docker"));
        Set<String> frontend = new HashSet<>(Arrays.asList("JavaScript", "CSS", "Docker"));
        backend.retainAll(frontend);
        System.out.println("공통: " + backend);
    }
}`),
  t("컬렉션과 오류","Map과 키-값 데이터","키로 값을 저장하고 집계합니다.","Map은 고유 키를 값에 연결합니다. get은 없는 키에서 null을 반환하고 getOrDefault, computeIfAbsent, merge는 기본값과 집계를 간결하게 처리합니다.","Map<Key, Value> values = new HashMap<>();","키 객체는 Map에 들어간 동안 equals와 hashCode 결과가 바뀌지 않아야 합니다. 변경 가능한 객체를 키로 쓰지 않는 편이 안전합니다.","동시 변경이 필요한 공유 Map에는 ConcurrentHashMap과 원자적 메서드를 검토합니다.","containsKey 없이 get 결과 null만 보면 키가 없거나 값이 null인 경우를 구분하지 못합니다.","단어 빈도를 merge로 계산하세요.",`import java.util.HashMap;
import java.util.Map;

public class Main {
    public static void main(String[] args) {
        String[] words = {"java", "web", "java", "data"};
        Map<String, Integer> counts = new HashMap<>();
        for (String word : words) counts.merge(word, 1, Integer::sum);
        System.out.println(counts);
    }
}`),
  t("컬렉션과 오류","제네릭","컴파일 단계에서 컬렉션과 API 타입 안전성을 확보합니다.","제네릭은 클래스와 메서드가 다룰 타입을 매개변수화합니다. List<String>은 String만 넣을 수 있어 꺼낼 때 cast가 필요하지 않습니다.","class Box<T> { T value; }","타입 소거로 대부분의 제네릭 타입 정보는 런타임에 사라집니다. 기본형은 타입 인수로 쓸 수 없어 래퍼 타입을 사용합니다.","PECS 원칙에 따라 값을 생산하는 매개변수는 ? extends T, 소비하는 매개변수는 ? super T를 고려합니다.","List<Object>는 List<String>의 상위 타입이 아닙니다. 제네릭은 기본적으로 invariant입니다.","두 값을 바꾸는 제네릭 메서드를 작성하세요.",`public class Main {
    static class Box<T> {
        private final T value;
        Box(T value) { this.value = value; }
        T get() { return value; }
    }
    static <T> T first(T left, T right) { return left; }
    public static void main(String[] args) {
        Box<String> box = new Box<>("Java");
        System.out.println(box.get());
        System.out.println(first(10, 20));
    }
}`),
  t("컬렉션과 오류","정렬과 Comparator","객체의 여러 정렬 기준을 분리합니다.","Comparable은 타입의 자연 순서를, Comparator는 사용 지점의 별도 정렬 정책을 표현합니다. comparing과 thenComparing으로 여러 기준을 조합할 수 있습니다.","Comparator.comparing(Type::property)","비교 함수는 일관되고 추이적이어야 합니다. a-b 방식은 overflow가 가능하므로 Integer.compare나 comparingInt를 사용합니다.","정렬 기준을 도메인 이름으로 상수화하면 여러 화면과 서비스에서 같은 정책을 재사용할 수 있습니다.","Collections.sort는 원본 목록을 바꾸고 stream.sorted는 새 흐름을 만듭니다.","점수가 같을 때 이름 오름차순으로 정렬하세요.",`import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.List;

public class Main {
    static class Student {
        private final String name;
        private final int score;
        Student(String name, int score) { this.name = name; this.score = score; }
        String getName() { return name; }
        int getScore() { return score; }
        public String toString() { return name + "(" + score + ")"; }
    }
    public static void main(String[] args) {
        List<Student> students = new ArrayList<>(Arrays.asList(
            new Student("민수", 88), new Student("지영", 95), new Student("서준", 88)));
        students.sort(Comparator.comparingInt(Student::getScore).reversed().thenComparing(Student::getName));
        System.out.println(students);
    }
}`),
  t("컬렉션과 오류","Stream 기초","컬렉션 변환·필터·집계를 선언적으로 연결합니다.","Stream은 데이터 저장소가 아니라 한 번 소비되는 처리 파이프라인입니다. filter, map은 중간 연산이고 collect, count, reduce 같은 최종 연산이 실행을 시작합니다.","items.stream().filter(...).map(...).collect(toList())","중간 연산은 lazy하며 stream은 재사용할 수 없습니다. checked exception과 상태 변경이 많은 로직은 일반 반복문이 더 명확할 수 있습니다.","대량 데이터에서 무심코 목록으로 모두 수집하지 말고 원본 데이터 접근 방식과 병목을 함께 확인합니다.","forEach의 실행 순서에 의존하거나 parallelStream에서 공유 상태를 변경하지 마세요.","80점 이상 이름과 평균을 구하세요.",`import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

public class Main {
    static class Student {
        private final String name;
        private final int score;
        Student(String name, int score) { this.name = name; this.score = score; }
        String getName() { return name; }
        int getScore() { return score; }
    }
    public static void main(String[] args) {
        List<Student> students = Arrays.asList(
            new Student("민수", 88), new Student("지영", 95), new Student("서준", 72));
        List<String> passed = students.stream()
            .filter(student -> student.getScore() >= 80)
            .map(Student::getName)
            .collect(Collectors.toList());
        int total = students.stream().map(Student::getScore).reduce(0, Integer::sum);
        double average = students.isEmpty() ? 0 : (double) total / students.size();
        System.out.println(passed + " / 합계 " + total + " / 평균 " + average);
    }
}`),
  t("컬렉션과 오류","람다와 메서드 참조","짧은 동작을 값처럼 전달해 정렬·필터·콜백에 사용합니다.","람다는 함수형 인터페이스의 단일 추상 메서드 구현을 간결하게 만듭니다. Predicate, Function, Consumer, Supplier가 대표적이며 Type::method 메서드 참조도 사용할 수 있습니다.","value -> expression; Type::method","람다가 바깥 지역 변수를 캡처하려면 해당 변수는 final 또는 effectively final이어야 합니다.","복잡한 람다는 이름 있는 메서드로 추출해 stack trace, 테스트와 재사용성을 개선합니다.","람다 안에서 공유 변경 상태를 수정하면 병렬 처리와 재시도에서 결과가 불안정해집니다.","문자열 길이 기준 정렬을 메서드 참조와 람다로 작성하세요.",`import java.util.Arrays;
import java.util.List;
import java.util.function.Predicate;

public class Main {
    public static void main(String[] args) {
        List<String> courses = Arrays.asList("Java", "CSS", "JavaScript");
        Predicate<String> longName = name -> name.length() >= 5;
        courses.stream().filter(longName).map(String::toUpperCase).forEach(System.out::println);
    }
}`),

  t("실무 Java","날짜와 시간 API","시점, 지역 날짜, 기간과 시간대를 구분합니다.","LocalDate는 날짜, Instant는 UTC 시점, ZonedDateTime은 시간대가 있는 날짜·시간, Duration과 Period는 기간을 표현합니다. java.time 타입은 대부분 불변입니다.","Instant.parse(text); instant.atZone(zone)","DateTimeFormatter로 명시적인 형식을 사용하고 시스템 기본 시간대에 암묵적으로 의존하지 않습니다.","DB에는 보통 UTC 시점을 저장하고 사용자 경계에서 지역 시간대로 변환하며 DST 전환을 테스트합니다.","LocalDateTime에는 시간대가 없어 전 세계의 한 시점을 단독으로 표현하지 못합니다.","마감일까지 남은 날짜를 계산하세요.",`import java.time.Duration;
import java.time.Instant;
import java.time.LocalDate;
import java.time.Period;
import java.time.ZoneId;
import java.time.ZonedDateTime;

public class Main {
    public static void main(String[] args) {
        LocalDate start = LocalDate.of(2026, 8, 5);
        LocalDate deadline = start.plusDays(14);
        Period calendarPeriod = Period.between(start, deadline);

        Instant openedAt = Instant.parse("2026-08-05T00:00:00Z");
        Instant closedAt = openedAt.plus(Duration.ofMinutes(90));
        ZonedDateTime seoulTime = openedAt.atZone(ZoneId.of("Asia/Seoul"));

        System.out.println("마감일: " + deadline);
        System.out.println("달력 기준: " + calendarPeriod.getDays() + "일");
        System.out.println("서울 시각: " + seoulTime);
        System.out.println("경과 시간: " + Duration.between(openedAt, closedAt).toMinutes() + "분");
    }
}`),
  t("실무 Java","BigDecimal 금액 계산","십진 정확성과 반올림 규칙을 명시합니다.","BigDecimal은 금융 계산처럼 정확한 십진수가 필요할 때 사용합니다. 문자열 생성자를 사용하고 divide에서는 나누어떨어지지 않을 경우 scale과 RoundingMode를 지정합니다.","new BigDecimal(\"19.90\")","equals는 값과 scale을 함께 비교하고 compareTo는 수치 크기를 비교합니다. 연산 결과를 반환하므로 변수에 다시 저장해야 합니다.","통화별 최소 단위, 세금 계산 순서와 반올림 시점을 도메인 정책으로 고정합니다.","new BigDecimal(0.1)은 이미 부정확한 double 값을 가져옵니다.","15% 할인과 소수 둘째 자리 반올림을 적용하세요.",`import java.math.BigDecimal;
import java.math.RoundingMode;

public class Main {
    public static void main(String[] args) {
        BigDecimal price = new BigDecimal("19.90");
        BigDecimal quantity = new BigDecimal("3");
        BigDecimal total = price.multiply(quantity).multiply(new BigDecimal("0.90"));
        System.out.println(total.setScale(2, RoundingMode.HALF_UP));
    }
}`),
  t("실무 Java","파일과 try-with-resources","UTF-8 텍스트 파일을 쓰고 읽으면서 자원이 자동으로 닫히는 흐름을 익힙니다.","Path는 파일의 위치를 나타내고 Files는 파일을 열거나 삭제하는 메서드를 제공합니다. 반면 BufferedWriter와 BufferedReader는 운영체제의 파일 자원과 버퍼를 사용하므로 작업이 끝나면 닫아야 합니다. 두 객체를 try-with-resources 괄호 안에서 만들면 정상 종료뿐 아니라 읽기·쓰기 중 예외가 발생해도 자동으로 닫힙니다. 웹 실습에서 만든 파일은 브라우저 실행 환경의 임시 공간에만 저장됩니다.","try (BufferedReader reader = Files.newBufferedReader(...)) { ... }","첫 번째 try 블록을 벗어날 때 writer가 닫히면서 남은 내용이 파일에 반영됩니다. 그다음 reader가 readLine으로 한 줄씩 읽고 두 번째 블록을 벗어날 때 닫힙니다. Path와 Files 자체는 닫는 자원이 아니며 마지막 finally는 임시 파일을 삭제합니다.","작은 파일은 Files.readAllLines으로 간단히 읽을 수 있지만 전체 내용을 메모리에 올립니다. 크기를 예측하기 어려운 파일은 BufferedReader로 한 줄씩 처리하고, 업로드 파일은 허용 디렉터리·크기·형식을 검증한 뒤 무작위 저장 이름을 사용합니다.","닫기 작업을 정상 흐름의 마지막 줄에만 두면 중간에 IOException이 발생했을 때 실행되지 않습니다. 파일을 닫기 전에 삭제하거나 Path를 try-with-resources에 넣으려고 하지 마세요.","세 번째 학습 기록을 writer로 추가하고, reader가 읽은 줄 수를 마지막에 출력하세요.",`import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;

public class Main {
    public static void main(String[] args) throws IOException {
        Path file = Files.createTempFile("java-study-", ".txt");
        try {
            try (BufferedWriter writer = Files.newBufferedWriter(file, StandardCharsets.UTF_8)) {
                writer.write("1일차: 변수");
                writer.newLine();
                writer.write("2일차: 컬렉션");
            }

            try (BufferedReader reader = Files.newBufferedReader(file, StandardCharsets.UTF_8)) {
                String line;
                while ((line = reader.readLine()) != null) {
                    System.out.println(line);
                }
            }
        } finally {
            Files.deleteIfExists(file);
        }
    }
}`),
  t("실무 Java","정규 표현식","문자열 패턴을 제한적으로 검사하고 추출합니다.","Pattern은 정규식을 컴파일하고 Matcher는 특정 입력에서 검색합니다. matches는 전체 일치, find는 부분 검색을 반복합니다. Java 문자열 안에서는 역슬래시를 한 번 더 이스케이프합니다.","Pattern.compile(\"^[a-z][a-z0-9_]+$\")","반복 사용하는 패턴은 static final로 한 번 컴파일합니다. 복잡한 형식은 여러 검증 단계나 전용 파서를 사용합니다.","사용자 제공 정규식과 과도한 backtracking 패턴은 CPU를 오래 사용할 수 있어 패턴과 입력 길이를 제한합니다.","Java 문자열의 \\d를 정규식에 전달하려면 \"\\\\d\"처럼 작성해야 합니다.","사용자 이름 길이를 3~12자로 제한하세요.",`import java.util.Arrays;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class Main {
    private static final Pattern USERNAME = Pattern.compile("^[a-z][a-z0-9_]{2,15}$");
    private static final Pattern COURSE_NUMBER = Pattern.compile("강좌-(\\\\d+)");
    public static void main(String[] args) {
        for (String value : Arrays.asList("java_dev", "2fast", "ab")) {
            System.out.println(value + ": " + USERNAME.matcher(value).matches());
        }

        Matcher matcher = COURSE_NUMBER.matcher("신청: 강좌-17, 강좌-24");
        while (matcher.find()) {
            System.out.println("찾은 번호: " + matcher.group(1));
        }
    }
}`),
  t("실무 Java","ExecutorService와 Future","작업 실행과 결과 기다리기를 분리합니다.","ExecutorService는 스레드 생성과 작업 큐를 관리하고 submit은 Future를 반환합니다. get은 완료를 기다리며 timeout을 지정할 수 있고 사용 후 shutdown해야 합니다.","Future<T> future = executor.submit(task)","작업 실패는 ExecutionException의 cause로 전달됩니다. 인터럽트를 잡으면 스레드의 interrupt 상태를 복원하는 규칙을 지킵니다.","스레드 풀 크기, 큐 길이, 거부 정책과 요청 시간 제한을 함께 설정해 과부하가 전체 서비스로 퍼지지 않게 합니다.","작업마다 무제한 새 스레드를 만들거나 executor 종료를 빠뜨리지 마세요.","두 계산을 동시에 제출하고 합계를 출력하세요.",`import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
import java.util.concurrent.TimeUnit;

public class Main {
    public static void main(String[] args) throws Exception {
        ExecutorService executor = Executors.newFixedThreadPool(2);
        try {
            Future<Integer> price = executor.submit(() -> 50_000);
            Future<Integer> quantity = executor.submit(() -> 2);
            int total = price.get(1, TimeUnit.SECONDS) * quantity.get(1, TimeUnit.SECONDS);
            System.out.println("합계: " + total);
        } finally {
            executor.shutdownNow();
        }
    }
}`),
  t("실무 Java","Thread와 join","여러 스레드를 시작하고 완료 시점을 안전하게 기다립니다.","Thread는 Runnable 작업을 별도 실행 흐름에서 수행합니다. start는 새 스레드를 시작하고 join은 해당 스레드가 끝날 때까지 현재 흐름을 기다립니다.","Thread thread = new Thread(task); thread.start(); thread.join();","실무에서는 작업마다 Thread를 직접 만들기보다 ExecutorService로 수명과 동시 실행 수를 제한합니다. interrupt를 받으면 정리하고 필요하면 상태를 복원합니다.","공유 상태를 여러 스레드가 바꾸면 가시성과 원자성 문제가 생기므로 불변 데이터나 동시성 도구를 사용합니다.","run을 직접 호출하면 새 스레드가 시작되지 않고 현재 스레드에서 동기 실행됩니다.","세 번째 스레드를 추가하고 세 작업이 끝난 뒤 완료 문구가 출력되게 하세요.",`public class Main {
    public static void main(String[] args) throws Exception {
        Thread first = new Thread(() -> System.out.println("첫 작업"));
        Thread second = new Thread(() -> System.out.println("둘째 작업"));
        first.start();
        second.start();
        first.join();
        second.join();
        System.out.println("모두 완료");
    }
}`),
  t("실무 Java","패키지와 빌드 생명주기","소스 경로와 compile·test·package 단계를 연결합니다.","package 선언은 클래스 이름 공간과 접근 경계를 만들며 소스 디렉터리도 패키지 경로와 맞춥니다. Maven과 Gradle은 compile, test, package 작업과 의존성을 같은 순서로 재현합니다. 웹 실행기는 단일 Main.java만 컴파일하므로 아래에서는 실제 package 줄을 주석으로 보여주고 경로와 단계를 계산합니다.","src/main/java/dev/hohyeon/course/Main.java","빌드 도구 wrapper와 JDK 버전을 저장소에 고정하고 CI도 같은 명령을 실행해야 로컬과 배포 결과가 달라지지 않습니다.","import는 라이브러리를 설치하지 않습니다. 빌드 파일에 선언된 의존성이 classpath에 있어야 합니다.","IDE 실행만 성공하고 wrapper 기반 clean build를 확인하지 않으면 누락된 생성물이나 환경 의존성을 놓칠 수 있습니다.","verify 단계를 추가하고 각 단계에서 무엇을 검사할지 출력하세요.",`// 실제 프로젝트 파일의 첫 줄: package dev.hohyeon.course;
// 웹 실습기는 단일 Main.java를 실행하므로 package 선언은 주석으로 둡니다.
public class Main {
    public static void main(String[] args) {
        String packageName = "dev.hohyeon.course";
        String sourcePath = "src/main/java/" + packageName.replace('.', '/') + "/Main.java";
        String[] lifecycle = {"compile", "test", "package", "verify"};
        System.out.println("소스 경로: " + sourcePath);
        for (String phase : lifecycle) {
            System.out.println("./mvnw " + phase);
        }
    }
}`),
  t("실무 Java","테스트 가능한 설계","입력과 결과가 명확한 코드를 자동 검증합니다.","단위 테스트는 입력을 준비하고 동작을 실행한 뒤 결과와 예외를 검증합니다. 웹 실습에서는 간단한 assertion으로 원리를 확인하고 실제 프로젝트에서는 JUnit 5를 빌드 도구에 연결합니다.","assert expected == actual;","Java assert는 기본 실행에서 비활성화될 수 있으므로 운영 입력 검증에 사용하지 않습니다. 테스트 프레임워크의 assertion은 항상 실행됩니다.","정상 경로, 경계값, 오류 경로를 분리하고 DB와 네트워크 의존성은 테스트 대역 또는 격리 환경을 사용합니다.","구현 내부 메서드 호출만 검증하면 안전한 리팩터링에도 테스트가 깨집니다. 공개 동작을 우선 검사하세요.","79, 80, 100과 범위 밖 점수를 검증하세요.",`public class Main {
    static String grade(int score) {
        if (score < 0 || score > 100) throw new IllegalArgumentException("범위 오류");
        return score >= 80 ? "PASS" : "RETRY";
    }
    static void check(Object expected, Object actual) {
        if (!expected.equals(actual)) throw new AssertionError(expected + " != " + actual);
    }
    public static void main(String[] args) {
        check("PASS", grade(80));
        check("RETRY", grade(79));
        System.out.println("테스트 통과");
    }
}`),
  t("실무 Java","종합 프로젝트: 학습 진도","검증, 객체 모델, 컬렉션과 Stream을 하나의 프로그램으로 연결합니다.","실제 개발에서는 여러 문법을 계층별 책임으로 조합합니다. 입력 검증은 생성자, 데이터 보관은 객체와 컬렉션, 집계는 서비스 메서드, 출력은 진입점이 담당하도록 나눕니다.","input → validate → model → aggregate → present","아래 프로그램은 불변 값 객체로 학습 기록을 검증하고 Stream으로 완료율 순위를 계산합니다. 각 단계는 별도 테스트가 가능합니다.","실무에서는 외부 입력 DTO와 도메인 모델, 저장 모델을 필요에 따라 분리하고 오류를 안정적인 API 응답으로 변환합니다.","파싱, DB 접근, 계산과 출력까지 main의 큰 반복문 하나에 넣지 마세요.","사용자별 여러 기록을 합산하는 서비스로 확장하세요.",`import java.util.Arrays;
import java.util.Comparator;
import java.util.List;

public class Main {
    static final class StudyRecord {
        private final String user;
        private final int completed;
        private final int total;
        StudyRecord(String user, int completed, int total) {
            if (user == null || user.trim().isEmpty()) throw new IllegalArgumentException("사용자 필요");
            if (total < 1 || completed < 0 || completed > total) throw new IllegalArgumentException("진도 오류");
            this.user = user;
            this.completed = completed;
            this.total = total;
        }
        String getUser() { return user; }
        double getRate() { return (double) completed / total; }
    }

    public static void main(String[] args) {
        List<StudyRecord> records = Arrays.asList(
            new StudyRecord("민수", 18, 24),
            new StudyRecord("지영", 22, 24),
            new StudyRecord("서준", 15, 24));
        records.stream()
            .sorted(Comparator.comparingDouble(StudyRecord::getRate).reversed())
            .forEach(record -> System.out.printf("%s: %.1f%%%n", record.getUser(), record.getRate() * 100));
    }
}`),
];

const lessonId = (title:string) => `java-${title.toLowerCase().replace(/[^a-z0-9가-힣]+/g,"-").replace(/^-|-$/g,"")}`;
export const javaLessons: Lesson[] = topics.map((item) => ({
  id:lessonId(item.title), track:"JAVA", group:item.group, title:item.title, description:item.description, explanation:item.explanation,
  details:[`예제에서 ${item.syntax} 부분부터 찾으세요. 선언 타입, 실제 객체와 반환값을 한 줄씩 따라가면서 컴파일 단계에서 잡히는 문제와 실행 중 생기는 문제를 구분하세요.`,item.mechanics,item.production,`현재 코드를 먼저 실행해 출력과 타입 흐름을 확인한 뒤 ${item.practice}`],
  mistake:item.mistake, practice:item.practice, points:[item.description,item.mechanics,item.production], html:"", css:"", javascript:item.code,
}));
