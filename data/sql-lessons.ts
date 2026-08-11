import type { Lesson } from "./lessons";

type SqlTopic = {
  group: string;
  title: string;
  description: string;
  explanation: string;
  mechanics: string;
  production: string;
  mistake: string;
  practice: string;
  code: string;
};

const topic = (group: string, title: string, description: string, explanation: string, mechanics: string, production: string, mistake: string, practice: string, code: string): SqlTopic =>
  ({ group, title, description, explanation, mechanics, production, mistake, practice, code });

const topics: SqlTopic[] = [
  topic("SQL 시작", "SQL과 관계형 데이터베이스", "SQL이 테이블 데이터를 정의하고 조회·변경하는 언어임을 이해합니다.", "관계형 데이터베이스는 데이터를 행과 열로 된 테이블에 저장하고 키로 테이블 사이 관계를 표현합니다. SQL은 원하는 결과를 선언하면 데이터베이스가 실행 방법을 선택하는 선언형 언어입니다.", "SELECT는 읽기, INSERT·UPDATE·DELETE는 데이터 변경, CREATE·ALTER·DROP은 구조 변경에 사용합니다.", "실무에서는 애플리케이션 계정의 권한을 필요한 명령과 테이블로 제한하고 운영 DB에서 구조 변경을 즉흥적으로 실행하지 않습니다.", "SQL을 특정 제품 하나의 문법이라고 생각하지 마세요. 표준 SQL이 중심이지만 SQLite, MariaDB, PostgreSQL마다 타입·함수·DDL 세부 문법이 다릅니다.", "course 이름을 바꾸고 두 번째 행을 추가한 뒤 다시 조회하세요.", `CREATE TABLE courses (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
INSERT INTO courses (name) VALUES ('SQL 입문');
SELECT id, name FROM courses;`),
  topic("SQL 시작", "테이블·행·열과 스키마", "테이블 구조와 한 행이 나타내는 대상을 구분합니다.", "테이블은 같은 종류의 사실을 모으고, 한 행은 하나의 대상이나 사건, 열은 그 대상의 속성을 나타냅니다. 스키마는 테이블·열·타입·제약조건을 포함한 데이터 구조의 계약입니다.", "courses 한 행은 강좌 하나를, enrollments 한 행은 수강 사건 하나를 표현하도록 한 테이블에 한 종류의 사실만 담습니다.", "열 이름은 의미가 드러나는 snake_case로 정하고 단위와 시간대처럼 해석에 필요한 기준을 문서화합니다.", "course1, course2처럼 반복 열을 만들면 검색과 확장이 어렵습니다. 반복되는 값은 별도 행이나 관계 테이블로 분리합니다.", "status 열을 추가해 공개 상태를 저장하고 공개 강좌만 조회하세요.", `CREATE TABLE courses (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  status TEXT NOT NULL
);
INSERT INTO courses VALUES (1, 'HTML', 'published'), (2, 'SQL', 'draft');
SELECT * FROM courses WHERE status = 'published';`),
  topic("SQL 시작", "SELECT와 실행 순서", "필요한 열을 선택하고 SQL의 논리적 처리 순서를 이해합니다.", "SELECT 문은 작성 순서와 실제 논리 처리 순서가 다릅니다. 개념적으로 FROM에서 행을 모으고 WHERE로 거른 뒤 GROUP BY·HAVING을 거쳐 SELECT 값을 만들고 ORDER BY·LIMIT를 적용합니다.", "SELECT *는 모든 열을 반환하지만 명시적 열 목록은 결과 계약과 전송량을 분명하게 합니다.", "API와 보고서 쿼리는 필요한 열만 조회하고 열 별칭으로 소비자가 이해할 이름을 제공합니다.", "SELECT에 만든 별칭을 같은 SELECT의 다른 식이나 WHERE에서 바로 사용할 수 있다고 가정하지 마세요.", "WHERE의 최소 가격과 HAVING의 최소 상품 수를 바꿔 처리 단계별 결과를 비교하세요.", `CREATE TABLE products (id INTEGER PRIMARY KEY, category TEXT, name TEXT, price INTEGER);
INSERT INTO products VALUES
  (1, 'device', '키보드', 50000),
  (2, 'device', '마우스', 30000),
  (3, 'book', 'SQL 입문', 22000),
  (4, 'book', 'DB 설계', 28000);

SELECT category,
       COUNT(*) AS product_count,
       ROUND(AVG(price * 1.1), 0) AS average_final_price
FROM products
WHERE price >= 20000
GROUP BY category
HAVING COUNT(*) >= 2
ORDER BY average_final_price DESC
LIMIT 2;`),
  topic("SQL 시작", "리터럴·표현식·주석", "문자열·숫자·NULL 리터럴과 계산식을 정확히 작성합니다.", "문자열은 작은따옴표로 감싸고 숫자는 따옴표 없이 씁니다. SQL 주석은 -- 한 줄 또는 /* 여러 줄 */이며 식은 열·리터럴·연산자·함수의 조합입니다.", "문자열 안의 작은따옴표는 두 번 써서 표현합니다. 식의 계산 우선순위가 헷갈리면 괄호로 의도를 명확히 합니다.", "사용자 입력을 따옴표로 직접 이어 붙이지 말고 애플리케이션의 prepared statement 바인딩을 사용합니다.", "식별자용 큰따옴표와 문자열용 작은따옴표를 섞지 마세요. 제품별 SQL 모드에 따라 결과가 달라질 수 있습니다.", "discount를 적용한 금액과 설명 문자열을 함께 출력하세요.", `SELECT
  'SQL''s rule' AS quoted_text,
  (12000 * 3) - 2000 AS discounted_total,
  NULL AS unknown_value;`),
  topic("SQL 시작", "데이터 타입과 SQLite 타입 규칙", "정수·실수·문자·BLOB·NULL과 제품별 타입 차이를 이해합니다.", "SQL 타입은 데이터의 저장 방식과 허용 연산을 설명합니다. SQLite는 INTEGER, REAL, TEXT, BLOB, NULL 저장 클래스를 사용하고 열에는 type affinity를 적용하지만 MariaDB와 PostgreSQL은 더 엄격한 타입 체계를 가집니다.", "날짜를 SQLite에서 ISO 8601 TEXT로 저장하면 정렬하기 쉽지만 운영 DB에서는 DATE, TIMESTAMP와 시간대 정책을 사용합니다.", "금액은 부동소수점 오차를 피하도록 정수 최소 단위나 DECIMAL을 사용하고, 식별자에 계산 의미를 부여하지 않습니다.", "SQLite 실습에서 값이 들어갔다고 운영 DB 타입에서도 허용된다고 결론 내리지 마세요.", "typeof로 각 값의 실제 저장 클래스를 확인하세요.", `CREATE TABLE samples (value);
INSERT INTO samples VALUES (42), (3.14), ('2026-08-05'), (NULL), (x'CAFE');
SELECT value, typeof(value) AS storage_class FROM samples;`),
  topic("SQL 시작", "NULL과 3값 논리", "값이 없음을 나타내는 NULL과 UNKNOWN 조건을 다룹니다.", "NULL은 빈 문자열이나 0이 아니라 알 수 없거나 적용되지 않는 값입니다. NULL과의 일반 비교 결과는 TRUE나 FALSE가 아닌 UNKNOWN이므로 IS NULL과 IS NOT NULL을 사용합니다.", "COALESCE는 왼쪽부터 첫 번째 NULL이 아닌 값을 반환하며 화면 표시용 기본값이나 계산 보호에 유용합니다.", "NULL을 무조건 기본값으로 치환하기 전에 미입력·알 수 없음·해당 없음이 업무상 서로 다른 상태인지 확인합니다.", "WHERE email = NULL은 어떤 행도 찾지 못합니다. 반드시 IS NULL을 사용하세요.", "email이 없는 사용자와 대체 표시 이름을 함께 조회하세요.", `CREATE TABLE users (id INTEGER, name TEXT, email TEXT);
INSERT INTO users VALUES (1, '민수', NULL), (2, '지수', 'ji@example.com');
SELECT id, COALESCE(email, name || ' (이메일 없음)') AS contact
FROM users
WHERE email IS NULL;`),
  topic("SQL 시작", "CREATE TABLE과 제약조건", "타입과 NOT NULL·CHECK·DEFAULT를 사용해 잘못된 데이터를 입구에서 막습니다.", "CREATE TABLE은 열 이름과 타입뿐 아니라 허용 규칙을 정의합니다. NOT NULL은 값 부재를 막고 CHECK는 업무 조건을 검증하며 DEFAULT는 열을 생략했을 때 값을 제공합니다.", "제약조건 이름을 명시하면 운영 오류 메시지와 마이그레이션에서 어떤 규칙이 실패했는지 찾기 쉽습니다.", "검증을 애플리케이션에만 두면 다른 배치나 관리 도구가 잘못된 데이터를 넣을 수 있으므로 DB 제약조건을 함께 둡니다.", "DEFAULT는 명시적으로 넣은 NULL을 대체하지 않습니다. 열을 생략했을 때만 적용됩니다.", "0원 상품을 허용할지 결정하고 CHECK 조건을 바꿔보세요.", `CREATE TABLE products (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  price INTEGER NOT NULL CONSTRAINT ck_price_nonnegative CHECK (price >= 0),
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published'))
);
INSERT INTO products (name, price) VALUES ('SQL 강좌', 0);
SELECT * FROM products;`),
  topic("SQL 시작", "INSERT와 여러 행 입력", "열 목록을 명시해 한 행과 여러 행을 안전하게 추가합니다.", "INSERT INTO 테이블(열...) VALUES(...)로 새 행을 만듭니다. 열 목록을 쓰면 스키마 열 순서가 바뀌거나 기본값 열이 추가되어도 의도가 유지됩니다.", "대량 입력은 한 행씩 왕복하기보다 트랜잭션 안에서 batch 또는 multi-row insert를 사용합니다.", "운영 코드에서 id 값을 임의로 계산하지 말고 DB의 자동 생성 키나 충돌 안전한 식별 전략을 사용합니다.", "VALUES 개수와 열 목록 개수가 다르면 실행되지 않습니다. 날짜·숫자를 문자열 연결로 만들지 마세요.", "세 번째 사용자를 추가하고 생성 순서와 무관하게 name 순으로 조회하세요.", `CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT NOT NULL, role TEXT DEFAULT 'member');
INSERT INTO users (name, role) VALUES
  ('민수', 'admin'),
  ('지수', 'member');
SELECT id, name, role FROM users ORDER BY name;`),

  topic("데이터 조회", "WHERE 조건", "비교 연산자로 필요한 행만 정확히 필터링합니다.", "WHERE는 각 행에 조건을 평가해 TRUE인 행만 남깁니다. =, <>, <, <=, >, >=를 사용하며 문자열 비교와 대소문자 규칙은 DB의 collation 설정에 영향을 받습니다.", "필터 열에 적절한 인덱스가 있으면 전체 테이블을 읽지 않고 후보 행을 빠르게 찾을 수 있습니다.", "업무 조건의 경계를 명확히 하세요. 날짜 종료 조건은 <= 23:59:59보다 다음 날 미만(<)이 정밀도 변화에 안전합니다.", "JavaScript의 ==나 ===를 SQL에 쓰지 않습니다. SQL의 같음은 =입니다.", "재고가 1개 이상이고 가격이 5만원 미만인 상품만 찾으세요.", `CREATE TABLE products (name TEXT, price INTEGER, stock INTEGER);
INSERT INTO products VALUES ('키보드', 70000, 4), ('마우스', 30000, 0), ('케이블', 12000, 8);
SELECT name, price, stock FROM products
WHERE stock > 0 AND price < 50000;`),
  topic("데이터 조회", "AND·OR·NOT과 괄호", "여러 조건의 우선순위를 괄호로 명확하게 구성합니다.", "NOT이 가장 먼저, AND가 OR보다 먼저 평가됩니다. 사람이 읽은 업무 규칙과 DB가 평가하는 조건이 같도록 혼합 조건에는 괄호를 적극 사용합니다.", "복잡한 권한·상태 조건은 진리표나 대표 사례 테스트를 만들어 누락과 과다 조회를 확인합니다.", "조건을 줄이려다 중복 제거보다 의미를 숨기면 장애 시 검증하기 어렵습니다.", "status='open' OR priority='high' AND owner_id=1은 괄호 위치에 따라 전혀 다른 행을 반환합니다.", "담당자가 1이면서 상태가 open 또는 high 우선순위인 행만 조회하세요.", `CREATE TABLE tasks (id INTEGER, owner_id INTEGER, status TEXT, priority TEXT);
INSERT INTO tasks VALUES (1,1,'open','normal'),(2,2,'open','high'),(3,1,'done','high');
SELECT * FROM tasks
WHERE owner_id = 1
  AND NOT status = 'done'
  AND (status = 'open' OR priority = 'high');`),
  topic("데이터 조회", "LIKE와 문자열 검색", "와일드카드로 문자열 패턴을 검색하고 한계를 이해합니다.", "LIKE에서 %는 길이 제한 없는 문자열, _는 문자 하나를 뜻합니다. 접두사 검색은 인덱스를 활용할 수 있지만 앞쪽 %가 있는 포함 검색은 보통 전체 스캔이 됩니다.", "대규모 본문 검색은 LIKE를 무리하게 확장하지 말고 제품의 full-text index와 형태소 분석 요구를 검토합니다.", "사용자 입력의 %와 _를 문자 그대로 찾으려면 escape 처리가 필요합니다.", "LIKE의 대소문자 동작은 DB와 collation마다 다르므로 운영 환경 규칙을 확인하세요.", "이름이 '김'으로 시작하는 사용자와 이메일이 example.com인 사용자를 각각 찾아보세요.", `CREATE TABLE users (name TEXT, email TEXT);
INSERT INTO users VALUES ('김민수','min@example.com'),('이지수','ji@work.dev'),('김하늘','sky@example.com');
SELECT * FROM users WHERE name LIKE '김%';
SELECT * FROM users WHERE email LIKE '%@example.com';`),
  topic("데이터 조회", "IN·BETWEEN과 범위", "값 목록과 포함 범위를 간결하게 표현합니다.", "IN은 여러 = 조건을, BETWEEN은 양 끝을 포함하는 범위를 표현합니다. 날짜·시간 범위에서는 종료 시각의 포함 여부를 피하도록 시작 이상, 다음 구간 미만 패턴이 안전합니다.", "큰 IN 목록은 임시 테이블·조인·배치 전략이 더 적합할 수 있고 빈 목록은 애플리케이션에서 별도 처리합니다.", "BETWEEN 10 AND 20은 10과 20을 모두 포함합니다.", "문자열 날짜 형식이 일정하지 않으면 사전식 범위 비교가 시간 순서를 보장하지 않습니다.", "published와 archived 상태 중 가격이 1만원부터 5만원인 행을 찾으세요.", `CREATE TABLE items (name TEXT, status TEXT, price INTEGER);
INSERT INTO items VALUES ('A','published',10000),('B','draft',30000),('C','archived',50000),('D','published',70000);
SELECT * FROM items
WHERE status IN ('published','archived') AND price BETWEEN 10000 AND 50000;`),
  topic("데이터 조회", "ORDER BY와 안정적인 정렬", "여러 정렬 키와 ASC·DESC를 사용합니다.", "ORDER BY가 없으면 행 순서는 보장되지 않습니다. 같은 값이 많은 열로 페이지를 나눌 때는 id처럼 유일한 보조 키를 추가해야 요청마다 순서가 흔들리지 않습니다.", "NULL의 정렬 위치와 대소문자 collation은 제품별 차이가 있어 요구사항에 맞게 CASE나 NULLS FIRST/LAST를 사용합니다.", "큰 결과를 정렬하면 메모리나 임시 디스크를 사용하므로 필터와 인덱스 순서를 함께 검토합니다.", "LIMIT만 쓰고 ORDER BY를 생략하면 '최신 10개'가 아닙니다.", "점수 내림차순, 같은 점수는 id 오름차순으로 정렬하세요.", `CREATE TABLE scores (id INTEGER, name TEXT, score INTEGER);
INSERT INTO scores VALUES (3,'A',90),(1,'B',100),(2,'C',100),(4,'D',80);
SELECT * FROM scores ORDER BY score DESC, id ASC;`),
  topic("데이터 조회", "LIMIT·OFFSET과 페이지", "조회 개수를 제한하고 OFFSET 방식의 비용을 이해합니다.", "LIMIT은 반환 행 수, OFFSET은 앞에서 건너뛸 행 수입니다. OFFSET이 커지면 DB가 앞 행을 읽고 버리는 비용이 커지고 중간에 데이터가 바뀌면 중복·누락이 생길 수 있습니다.", "대규모 목록은 마지막으로 본 정렬 키 이후를 조회하는 keyset pagination을 사용합니다.", "페이지 순서는 고유하고 안정적인 ORDER BY를 가져야 합니다.", "LIMIT 10 OFFSET 10은 사람이 말하는 2페이지지만 페이지 번호가 0부터인지 1부터인지 API 계약을 명확히 하세요.", "id 2 이후의 다음 두 행을 keyset 방식으로 조회하세요.", `CREATE TABLE posts (id INTEGER PRIMARY KEY, title TEXT);
INSERT INTO posts VALUES (1,'A'),(2,'B'),(3,'C'),(4,'D'),(5,'E');
SELECT id, title FROM posts
ORDER BY id
LIMIT 2 OFFSET 2;

SELECT id, title FROM posts
WHERE id > 2
ORDER BY id
LIMIT 2;`),
  topic("데이터 조회", "DISTINCT와 중복의 원인", "결과 중복을 제거하고 중복이 생긴 구조적 원인을 찾습니다.", "DISTINCT는 SELECT한 열 조합이 같은 행을 하나로 줄입니다. 조인 키가 잘못되어 중복이 생겼다면 DISTINCT로 가리기보다 관계와 조인 조건을 고쳐야 합니다.", "고유성이 업무 규칙이라면 조회 때 제거하는 대신 UNIQUE 제약조건으로 입력 단계에서 보장합니다.", "DISTINCT는 정렬이나 해시 비용을 만들 수 있어 습관적으로 붙이지 않습니다.", "DISTINCT name은 이름이 같은 다른 사람도 합치므로 식별자와 표시값을 구분하세요.", "주문 고객 id의 고유 목록과 도시의 고유 목록을 각각 조회하세요.", `CREATE TABLE orders (id INTEGER, customer_id INTEGER, city TEXT);
INSERT INTO orders VALUES (1,10,'서울'),(2,10,'서울'),(3,20,'부산'),(4,30,'서울');
SELECT DISTINCT customer_id FROM orders ORDER BY customer_id;
SELECT DISTINCT city FROM orders ORDER BY city;`),
  topic("데이터 조회", "CASE 조건식", "행의 값에 따라 분류값을 계산합니다.", "CASE는 첫 번째로 참인 WHEN의 THEN 값을 반환하고 없으면 ELSE를 반환합니다. SELECT, ORDER BY, 집계 함수 안에서 업무 분류를 표현할 수 있습니다.", "분류 규칙이 자주 바뀌거나 여러 서비스가 공유하면 SQL에 하드코딩하지 않고 정책 테이블이나 도메인 코드로 관리하는 방안도 검토합니다.", "경계값이 빠지거나 WHEN 순서가 잘못되면 넓은 조건이 뒤 조건을 가립니다.", "ELSE를 생략하면 일치하지 않는 행은 NULL이 됩니다.", "90·80점 경계를 포함해 A/B/C 등급을 계산하세요.", `CREATE TABLE exams (name TEXT, score INTEGER);
INSERT INTO exams VALUES ('민수',95),('지수',82),('하늘',70);
SELECT name, score,
  CASE WHEN score >= 90 THEN 'A' WHEN score >= 80 THEN 'B' ELSE 'C' END AS grade
FROM exams ORDER BY score DESC;`),
  topic("데이터 조회", "문자·숫자·날짜 함수", "내장 함수로 값을 변환하되 제품별 차이를 구분합니다.", "함수는 입력값을 받아 계산된 값을 반환합니다. SQLite의 length, upper, round, date는 학습에 편하지만 운영 DB의 날짜·문자 함수 이름과 동작은 다를 수 있습니다.", "열에 함수를 씌운 WHERE 조건은 일반 인덱스를 사용하지 못할 수 있으므로 범위 조건이나 함수 기반 인덱스를 검토합니다.", "화면 표시 형식은 애플리케이션이 담당하고 DB는 검색·집계에 필요한 원본 값을 유지하는 편이 역할 분리에 좋습니다.", "현재 시각 함수는 테스트 결과가 매번 달라집니다. 중요한 로직은 기준 시각을 주입하세요.", "이름 길이, 반올림 가격, 날짜에 7일을 더한 값을 조회하세요.", `SELECT
  length('database') AS name_length,
  round(12.345, 2) AS rounded,
  date('2026-08-05', '+7 days') AS next_week;`),

  topic("집계와 조인", "COUNT·SUM·AVG·MIN·MAX", "여러 행을 하나의 요약값으로 집계합니다.", "집계 함수는 행 집합을 요약합니다. COUNT(*)는 행 수, COUNT(column)은 NULL이 아닌 값 수이며 SUM과 AVG는 숫자 값에 사용합니다.", "금액 합계는 통화·취소 상태·세금 포함 여부 같은 업무 기준을 WHERE와 함께 명시합니다.", "빈 집합에서 COUNT는 0이지만 SUM과 AVG는 NULL일 수 있어 COALESCE 필요성을 판단합니다.", "AVG(평균의 평균)는 그룹 크기가 다르면 전체 평균과 다를 수 있습니다.", "주문 수, 결제 금액 합계와 평균을 한 번에 조회하세요.", `CREATE TABLE payments (id INTEGER, amount INTEGER, status TEXT);
INSERT INTO payments VALUES (1,10000,'paid'),(2,20000,'paid'),(3,5000,'cancelled');
SELECT COUNT(*) AS payment_count,
       SUM(amount) AS total,
       ROUND(AVG(amount), 0) AS average,
       MIN(amount) AS minimum,
       MAX(amount) AS maximum
FROM payments WHERE status = 'paid';`),
  topic("집계와 조인", "GROUP BY", "같은 기준값의 행을 그룹으로 묶어 집계합니다.", "GROUP BY는 지정한 열 값이 같은 행을 하나의 그룹으로 만들고 각 그룹에 집계 함수를 계산합니다. SELECT에는 그룹 키나 집계 결과만 두는 것이 표준적입니다.", "일·월 집계는 시간대와 날짜 경계를 먼저 확정하고 원본 이벤트가 중복 수집되지 않았는지 검증합니다.", "SQLite가 허용하더라도 GROUP BY에 없는 일반 열을 SELECT하면 어느 행 값인지 불명확합니다.", "표시 이름이 같은 서로 다른 id를 이름으로만 묶지 마세요.", "카테고리별 주문 수와 매출을 큰 매출부터 정렬하세요.", `CREATE TABLE sales (category TEXT, amount INTEGER);
INSERT INTO sales VALUES ('book',12000),('book',18000),('tool',50000),('tool',10000);
SELECT category, COUNT(*) AS orders, SUM(amount) AS revenue
FROM sales GROUP BY category ORDER BY revenue DESC;`),
  topic("집계와 조인", "HAVING", "그룹 집계 결과를 조건으로 필터링합니다.", "WHERE는 그룹화 전 개별 행을, HAVING은 그룹화 후 집계 결과를 거릅니다. 가능한 행 조건은 WHERE에 먼저 두어 집계할 데이터 양을 줄입니다.", "보고서 조건을 행 조건과 그룹 조건으로 분리해 쿼리 의도를 리뷰할 수 있게 작성합니다.", "집계 함수 조건을 WHERE에 쓰면 아직 그룹이 만들어지지 않아 오류가 납니다.", "HAVING을 일반 행 필터 대용으로 남용하지 마세요.", "paid 주문만 대상으로 총매출 3만원 이상인 고객을 찾으세요.", `CREATE TABLE orders (customer_id INTEGER, amount INTEGER, status TEXT);
INSERT INTO orders VALUES (1,20000,'paid'),(1,15000,'paid'),(2,50000,'cancelled'),(3,40000,'paid');
SELECT customer_id, SUM(amount) AS total
FROM orders WHERE status = 'paid'
GROUP BY customer_id HAVING SUM(amount) >= 30000;`),
  topic("집계와 조인", "INNER JOIN", "양쪽 테이블에서 키가 일치하는 행만 결합합니다.", "INNER JOIN은 ON 조건이 참인 행 조합을 반환합니다. 보통 외래키와 기본키를 연결하며 같은 이름의 열은 테이블 별칭으로 출처를 명시합니다.", "조인 전 각 테이블의 관계가 1:1, 1:N, N:M 중 무엇인지 확인하면 예상 행 수를 판단할 수 있습니다.", "ON 조건을 빠뜨리면 모든 조합인 Cartesian product가 생겨 결과와 부하가 폭증합니다.", "고객 이름으로 조인하지 말고 변하지 않는 customer_id를 사용하세요.", "주문별 고객 이름과 금액을 조회하세요.", `CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, amount INTEGER);
INSERT INTO customers VALUES (1,'민수'),(2,'지수');
INSERT INTO orders VALUES (101,1,20000),(102,1,15000),(103,2,30000);
SELECT o.id, c.name, o.amount
FROM orders AS o JOIN customers AS c ON c.id = o.customer_id
ORDER BY o.id;`),
  topic("집계와 조인", "LEFT JOIN과 누락 찾기", "왼쪽 행을 모두 유지하며 일치하지 않는 관계를 NULL로 확인합니다.", "LEFT JOIN은 왼쪽 테이블의 모든 행을 유지하고 오른쪽에 일치가 없으면 오른쪽 열을 NULL로 채웁니다. 주문이 없는 고객처럼 누락 관계를 찾는 데 유용합니다.", "오른쪽 테이블 필터를 WHERE에 두면 NULL 행이 제거되어 사실상 INNER JOIN이 될 수 있으므로 ON과 WHERE의 의미를 구분합니다.", "COUNT(*)는 왼쪽 행도 세므로 오른쪽 존재 수는 COUNT(right.id)로 계산합니다.", "WHERE o.status='paid'가 주문 없는 고객까지 제거하는지 확인하세요.", "주문이 한 건도 없는 고객만 조회하세요.", `CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER);
INSERT INTO customers VALUES (1,'민수'),(2,'지수'),(3,'하늘');
INSERT INTO orders VALUES (10,1),(11,1),(12,2);
SELECT c.id, c.name
FROM customers AS c LEFT JOIN orders AS o ON o.customer_id = c.id
WHERE o.id IS NULL;`),
  topic("집계와 조인", "다중 JOIN과 행 수 검증", "세 개 이상 테이블을 연결하며 중복 증폭을 통제합니다.", "1:N 관계를 연속으로 조인하면 각 자식 조합만큼 행이 늘어납니다. 원하는 결과 단위가 주문인지 주문 항목인지 먼저 정하고 집계 위치를 결정합니다.", "각 JOIN을 하나씩 추가하면서 COUNT와 대표 id를 확인하면 잘못된 관계를 빠르게 찾을 수 있습니다.", "주문 합계를 주문과 항목을 조인한 뒤 다시 더하면 결제 행이 항목 수만큼 중복될 수 있습니다.", "DISTINCT로 원인을 숨기지 말고 결과 grain을 문서화하세요.", "주문 항목별 고객명·상품명·수량을 조회하세요.", `CREATE TABLE customers(id INTEGER PRIMARY KEY,name TEXT);
CREATE TABLE orders(id INTEGER PRIMARY KEY,customer_id INTEGER);
CREATE TABLE order_items(order_id INTEGER,product TEXT,quantity INTEGER);
INSERT INTO customers VALUES(1,'민수'); INSERT INTO orders VALUES(10,1);
INSERT INTO order_items VALUES(10,'키보드',1),(10,'마우스',2);
SELECT o.id AS order_id,c.name,i.product,i.quantity
FROM orders o JOIN customers c ON c.id=o.customer_id
JOIN order_items i ON i.order_id=o.id;`),
  topic("집계와 조인", "서브쿼리와 EXISTS", "다른 쿼리 결과를 조건이나 값으로 사용합니다.", "EXISTS는 서브쿼리가 한 행이라도 반환하는지만 확인하며 상관 서브쿼리에서는 바깥 행마다 조건을 평가합니다. IN과 JOIN으로도 표현할 수 있지만 중복과 NULL 의미를 비교해야 합니다.", "존재 여부만 필요하면 JOIN 후 DISTINCT보다 EXISTS가 의도를 잘 드러내고 최적화하기 쉽습니다.", "NOT IN 서브쿼리에 NULL이 있으면 UNKNOWN 때문에 기대와 다른 결과가 날 수 있어 NOT EXISTS가 안전한 경우가 많습니다.", "상관 서브쿼리가 큰 테이블에서 반복 평가되지 않도록 실행 계획과 인덱스를 확인하세요.", "paid 주문이 존재하는 고객만 조회하세요.", `CREATE TABLE customers(id INTEGER PRIMARY KEY,name TEXT);
CREATE TABLE orders(id INTEGER,customer_id INTEGER,status TEXT);
INSERT INTO customers VALUES(1,'민수'),(2,'지수');
INSERT INTO orders VALUES(10,1,'paid'),(11,2,'cancelled');
SELECT c.* FROM customers c
WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id=c.id AND o.status='paid');`),
  topic("집계와 조인", "UNION과 UNION ALL", "두 결과 집합을 세로로 결합합니다.", "UNION은 중복을 제거하고 UNION ALL은 모든 행을 유지합니다. 각 SELECT의 열 개수와 대응 타입이 맞아야 하며 최종 ORDER BY는 전체 결합 뒤에 둡니다.", "중복 제거가 업무상 필요하지 않으면 UNION ALL이 의미를 보존하고 정렬·해시 비용도 줄입니다.", "서로 다른 의미의 id를 같은 열로 합칠 때 source 열을 함께 두어 출처를 잃지 않습니다.", "각 SELECT에 따로 ORDER BY를 두면 원하는 전체 순서를 만들지 못합니다.", "현재 사용자와 보관 사용자를 source와 함께 합치세요.", `CREATE TABLE active_users(id INTEGER,name TEXT); CREATE TABLE archived_users(id INTEGER,name TEXT);
INSERT INTO active_users VALUES(1,'민수'); INSERT INTO archived_users VALUES(1,'옛 계정'),(2,'지수');
SELECT 'active' AS source,id,name FROM active_users
UNION ALL
SELECT 'archived',id,name FROM archived_users
ORDER BY source,id;`),
  topic("집계와 조인", "CTE WITH", "복잡한 쿼리를 이름 있는 단계로 나눕니다.", "WITH 공통 테이블 식은 한 문장 안에서 사용할 임시 결과에 이름을 붙입니다. 필터·집계 단계를 분리해 읽기 쉽게 만들지만 항상 물리적으로 한 번만 계산된다는 뜻은 아닙니다.", "CTE 이름은 filtered_orders, customer_totals처럼 결과가 무엇인지 표현하고 각 단계의 행 단위를 유지합니다.", "작은 쿼리를 과도하게 쪼개면 흐름을 따라가기 어려워집니다. 업무 단계가 분명할 때 사용합니다.", "CTE가 성능 경계라고 가정하지 말고 제품 버전별 실행 계획을 확인하세요.", "paid 주문을 먼저 거른 뒤 고객별 합계를 계산하세요.", `CREATE TABLE orders(customer_id INTEGER,amount INTEGER,status TEXT);
INSERT INTO orders VALUES(1,20000,'paid'),(1,9000,'cancelled'),(2,40000,'paid');
WITH paid_orders AS (
  SELECT customer_id,amount FROM orders WHERE status='paid'
), totals AS (
  SELECT customer_id,SUM(amount) AS total FROM paid_orders GROUP BY customer_id
)
SELECT * FROM totals ORDER BY total DESC;`),

  topic("데이터 변경", "UPDATE", "조건에 맞는 기존 행의 값을 변경합니다.", "UPDATE는 SET에 새 값을 지정하고 WHERE로 대상을 제한합니다. 변경 전 같은 WHERE를 SELECT로 확인하고 영향받을 행 수가 예상과 같은지 검증합니다.", "운영의 중요한 변경은 트랜잭션, 감사 로그, 낙관적 잠금 version 열을 함께 고려합니다.", "WHERE 없는 UPDATE는 모든 행을 바꿉니다. 관리 도구의 safe update와 코드 리뷰를 활용하세요.", "값을 읽어 애플리케이션에서 더한 뒤 쓰면 동시 갱신을 잃을 수 있습니다. SET stock=stock-1처럼 원자적으로 변경합니다.", "재고가 있는 상품 하나를 1개 차감하고 결과를 확인하세요.", `CREATE TABLE products(id INTEGER PRIMARY KEY,name TEXT,stock INTEGER CHECK(stock>=0));
INSERT INTO products VALUES(1,'키보드',3),(2,'마우스',0);
UPDATE products SET stock=stock-1 WHERE id=1 AND stock>0;
SELECT * FROM products;`),
  topic("데이터 변경", "DELETE와 안전한 삭제", "행 삭제와 논리 삭제의 장단점을 구분합니다.", "DELETE는 WHERE에 맞는 행을 물리적으로 제거합니다. 복구·감사·참조 요구가 있으면 deleted_at 같은 논리 삭제를 사용할 수 있지만 모든 조회에서 제외 조건과 고유성 정책이 필요합니다.", "대량 삭제는 작은 batch로 나누고 복제 지연, 잠금, 로그 크기와 백업 복구 절차를 확인합니다.", "외래키 연쇄 삭제는 편리하지만 예상보다 넓은 데이터가 지워질 수 있어 관계별 정책을 검토합니다.", "삭제 전에 대상 수와 샘플 id를 확인하지 않는 습관이 가장 위험합니다.", "cancelled이면서 기준일 이전인 행만 삭제하고 남은 행을 확인하세요.", `CREATE TABLE orders(id INTEGER,status TEXT,created_at TEXT);
INSERT INTO orders VALUES(1,'cancelled','2025-01-01'),(2,'paid','2025-01-01'),(3,'cancelled','2026-08-01');
DELETE FROM orders WHERE status='cancelled' AND created_at<'2026-01-01';
SELECT * FROM orders ORDER BY id;`),
  topic("데이터 변경", "트랜잭션과 원자성", "여러 변경을 전부 성공하거나 전부 취소합니다.", "BEGIN과 COMMIT 사이 작업은 하나의 논리 단위가 되며 문제가 생기면 ROLLBACK합니다. 원자성만으로 동시성 문제가 모두 해결되지는 않아 격리 수준과 잠금도 이해해야 합니다.", "트랜잭션은 짧게 유지하고 외부 API 호출이나 사용자 입력 대기를 내부에 두지 않습니다.", "오류를 잡고 ROLLBACK하지 않은 연결을 pool에 반환하면 다음 요청까지 열린 트랜잭션이 남을 수 있습니다.", "각 SQL 문이 자동 커밋된다고 가정하면 송금처럼 두 변경 사이 실패에서 데이터가 어긋납니다.", "두 계좌 사이 3000원을 이체하고 잔액 합계가 유지되는지 확인하세요.", `CREATE TABLE accounts(id INTEGER PRIMARY KEY,balance INTEGER CHECK(balance>=0));
INSERT INTO accounts VALUES(1,10000),(2,5000);
BEGIN;
UPDATE accounts SET balance=balance-3000 WHERE id=1 AND balance>=3000;
UPDATE accounts SET balance=balance+3000 WHERE id=2;

SAVEPOINT cancelled_transfer;
UPDATE accounts SET balance=balance-1000 WHERE id=1;
UPDATE accounts SET balance=balance+1000 WHERE id=2;
ROLLBACK TO cancelled_transfer;
RELEASE cancelled_transfer;

COMMIT;
SELECT *, (SELECT SUM(balance) FROM accounts) AS total_balance FROM accounts;`),
  topic("데이터 변경", "UPSERT와 충돌 처리", "고유키 충돌 시 삽입 또는 갱신을 원자적으로 처리합니다.", "UPSERT는 먼저 존재 여부를 조회한 뒤 INSERT하는 경쟁 조건을 피합니다. SQLite는 ON CONFLICT, MariaDB는 ON DUPLICATE KEY UPDATE 등 제품별 문법이 다릅니다.", "무엇을 충돌로 볼지 UNIQUE 키가 정확해야 하며 갱신 가능한 열과 생성 시에만 정하는 열을 구분합니다.", "모든 열을 덮어쓰면 생성 시각이나 소유자 같은 불변 정보까지 바뀔 수 있습니다.", "UPSERT가 중복 요청의 완전한 멱등성을 자동 보장하지는 않습니다. 요청 id와 업무 상태 전이를 함께 설계하세요.", "같은 email을 다시 넣어 이름만 갱신하세요.", `CREATE TABLE users(id INTEGER PRIMARY KEY,email TEXT UNIQUE,name TEXT);
INSERT INTO users(email,name) VALUES('min@example.com','민수');
INSERT INTO users(email,name) VALUES('min@example.com','김민수')
ON CONFLICT(email) DO UPDATE SET name=excluded.name;
SELECT * FROM users;`),
  topic("데이터 변경", "VIEW", "자주 쓰는 조회 규칙을 이름 있는 가상 테이블로 제공합니다.", "VIEW는 SELECT 정의를 저장하고 조회할 때 기반 테이블에서 결과를 계산합니다. 열·필터 계약을 중앙화하고 민감 열을 숨기는 인터페이스로 사용할 수 있습니다.", "뷰 변경은 소비 쿼리에 영향을 주므로 애플리케이션 API처럼 버전과 의존성을 관리합니다.", "일반 VIEW가 결과를 미리 저장한다고 생각하지 마세요. materialized view는 별도 기능입니다.", "SELECT * 기반 VIEW는 기반 테이블 변경에 취약하므로 공개 열을 명시합니다.", "paid 주문만 제공하는 뷰를 만들고 합계를 조회하세요.", `CREATE TABLE orders(id INTEGER,customer_id INTEGER,amount INTEGER,status TEXT);
INSERT INTO orders VALUES(1,10,20000,'paid'),(2,10,5000,'cancelled'),(3,20,30000,'paid');
CREATE VIEW paid_orders AS SELECT id,customer_id,amount FROM orders WHERE status='paid';
SELECT customer_id,SUM(amount) AS total FROM paid_orders GROUP BY customer_id;`),

  topic("데이터 모델링", "기본키와 자연키", "행을 안정적으로 식별하는 기본키를 설계합니다.", "PRIMARY KEY는 테이블에서 한 행을 유일하게 식별합니다. 이메일 같은 자연키는 업무상 바뀔 수 있어 내부 surrogate key와 UNIQUE 제약을 함께 두는 설계가 흔합니다.", "외부에 노출하는 id는 추측 가능성, 분산 생성, 로그 추적 요구에 따라 정수·UUID·ULID 등을 선택합니다.", "표시 이름이나 전화번호처럼 변경 가능한 값을 다른 테이블의 참조 키로 사용하지 않습니다.", "키가 유일하다는 것과 사용자가 그 행에 접근할 권한이 있다는 것은 별개입니다.", "id 기본키와 email UNIQUE를 가진 users를 만들고 중복을 시험하세요.", `CREATE TABLE users(
  id INTEGER PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  display_name TEXT NOT NULL
);
INSERT INTO users(email,display_name) VALUES('a@example.com','A'),('b@example.com','B');
SELECT * FROM users;`),
  topic("데이터 모델링", "외래키와 참조 무결성", "부모에 존재하는 키만 자식이 참조하도록 보장합니다.", "FOREIGN KEY는 자식 열 값이 부모 키에 존재하도록 보장합니다. ON DELETE RESTRICT, CASCADE, SET NULL 정책은 관계의 수명 주기를 표현합니다.", "SQLite는 연결마다 PRAGMA foreign_keys=ON이 필요하며 이 실습기는 자동으로 활성화합니다.", "CASCADE를 무조건 사용하면 상위 한 행 삭제가 대량 삭제로 이어질 수 있습니다.", "NULL 허용 외래키는 '관계 없음'이 유효한 업무 상태인지 먼저 결정합니다.", "존재하는 고객의 주문을 만들고 JOIN으로 확인하세요.", `PRAGMA foreign_keys=ON;
CREATE TABLE customers(id INTEGER PRIMARY KEY,name TEXT NOT NULL);
CREATE TABLE orders(id INTEGER PRIMARY KEY,customer_id INTEGER NOT NULL REFERENCES customers(id) ON DELETE RESTRICT);
INSERT INTO customers VALUES(1,'민수'); INSERT INTO orders VALUES(10,1);
SELECT o.id,c.name FROM orders o JOIN customers c ON c.id=o.customer_id;`),
  topic("데이터 모델링", "1:N과 N:M 관계", "외래키와 연결 테이블로 관계의 수량을 표현합니다.", "1:N은 N 쪽에 외래키를 두고, N:M은 양쪽 키를 가진 연결 테이블로 분해합니다. 연결 자체의 등록일·역할·수량은 연결 테이블의 속성입니다.", "복합 PRIMARY KEY나 UNIQUE로 같은 관계가 중복 생성되지 않도록 합니다.", "쉼표로 구분한 id 목록을 한 열에 저장하면 조인·무결성·인덱싱이 어렵습니다.", "연결 테이블에도 수정·삭제 주체와 수명 주기 정책이 필요합니다.", "학생과 강좌의 N:M 수강 관계를 조회하세요.", `CREATE TABLE students(id INTEGER PRIMARY KEY,name TEXT);
CREATE TABLE courses(id INTEGER PRIMARY KEY,title TEXT);
CREATE TABLE enrollments(student_id INTEGER REFERENCES students(id),course_id INTEGER REFERENCES courses(id),enrolled_at TEXT,PRIMARY KEY(student_id,course_id));
INSERT INTO students VALUES(1,'민수'); INSERT INTO courses VALUES(10,'SQL'),(20,'Java');
INSERT INTO enrollments VALUES(1,10,'2026-08-05'),(1,20,'2026-08-05');
SELECT s.name,c.title,e.enrolled_at FROM enrollments e JOIN students s ON s.id=e.student_id JOIN courses c ON c.id=e.course_id;`),
  topic("데이터 모델링", "정규화", "중복 사실을 분리해 수정 이상을 줄입니다.", "정규화는 한 셀에 원자 값을 두고 부분·이행 종속을 분리해 같은 사실을 한 곳에 저장하도록 돕습니다. 주문 시점 가격처럼 역사적 사실은 현재 상품 가격과 별도로 보존해야 합니다.", "정규화는 규칙이지 무조건 테이블을 최대한 쪼개는 목표가 아닙니다. 조회 패턴과 일관성 비용을 함께 판단합니다.", "고객 주소를 주문마다 복사하면 주소 변경 의미가 현재 주소인지 배송 당시 주소인지 모호해집니다.", "성능을 위한 비정규화에는 원본, 갱신 책임, 재계산 방법을 명시합니다.", "중복된 category_name 대신 categories 테이블과 category_id로 분리하세요.", `CREATE TABLE categories(id INTEGER PRIMARY KEY,name TEXT UNIQUE);
CREATE TABLE products(id INTEGER PRIMARY KEY,name TEXT,category_id INTEGER REFERENCES categories(id));
INSERT INTO categories VALUES(1,'개발 도서');
INSERT INTO products VALUES(10,'SQL 실무',1),(20,'Java 실무',1);
SELECT p.name,c.name AS category FROM products p JOIN categories c ON c.id=p.category_id;`),
  topic("데이터 모델링", "인덱스", "조회 경로를 빠르게 하는 자료 구조와 쓰기 비용을 이해합니다.", "인덱스는 열 값을 정렬된 구조로 유지해 조건과 정렬에 맞는 행 위치를 빠르게 찾습니다. 대신 INSERT·UPDATE·DELETE마다 인덱스도 갱신되고 저장 공간을 사용합니다.", "복합 인덱스의 열 순서는 자주 쓰는 equality 조건, 범위, 정렬과 선택도를 바탕으로 실행 계획을 확인해 결정합니다.", "모든 열에 인덱스를 만들면 쓰기와 메모리만 늘고 최적화기가 사용하지 않을 수 있습니다.", "함수 적용, 타입 불일치, 앞쪽 와일드카드는 일반 인덱스 활용을 막을 수 있습니다.", "status와 created_at 조건에 맞는 복합 인덱스를 만들고 계획을 확인하세요.", `CREATE TABLE orders(id INTEGER PRIMARY KEY,status TEXT,created_at TEXT,amount INTEGER);
CREATE INDEX ix_orders_status_created ON orders(status,created_at);
INSERT INTO orders VALUES(1,'paid','2026-08-01',10000),(2,'paid','2026-08-03',20000),(3,'cancelled','2026-08-04',5000);
EXPLAIN QUERY PLAN SELECT id,amount FROM orders WHERE status='paid' AND created_at>='2026-08-02' ORDER BY created_at;`),
  topic("데이터 모델링", "EXPLAIN 실행 계획", "DB가 선택한 스캔·인덱스·조인 전략을 읽습니다.", "EXPLAIN QUERY PLAN은 쿼리를 실제로 실행하기 전 SQLite의 접근 경로를 보여줍니다. SCAN은 전체 탐색, SEARCH ... USING INDEX는 인덱스 탐색을 뜻하지만 작은 테이블에서는 전체 스캔이 더 합리적일 수 있습니다.", "느린 쿼리는 실행 시간뿐 아니라 실제 행 수, 추정 행 수, 반복 횟수, 정렬·임시 공간을 운영 데이터 분포에서 확인합니다.", "계획에 인덱스 이름이 보인다고 항상 빠른 것은 아니며 반환 행이 너무 많으면 병목은 전송과 애플리케이션일 수 있습니다.", "개발의 작은 샘플 데이터 계획을 운영 규모에 그대로 일반화하지 마세요.", "인덱스 생성 전후의 plan 문구를 비교하세요.", `CREATE TABLE logs(id INTEGER PRIMARY KEY,level TEXT,message TEXT);
WITH RECURSIVE n(x) AS (SELECT 1 UNION ALL SELECT x+1 FROM n WHERE x<100)
INSERT INTO logs SELECT x,CASE WHEN x%10=0 THEN 'error' ELSE 'info' END,'event-'||x FROM n;
CREATE INDEX ix_logs_level ON logs(level);
EXPLAIN QUERY PLAN SELECT id,message FROM logs WHERE level='error';`),

  topic("고급 SQL", "윈도 함수", "행을 유지하면서 순위·누적값·이전 값을 계산합니다.", "윈도 함수는 GROUP BY처럼 행을 합치지 않고 OVER의 partition과 order 범위에서 계산합니다. ROW_NUMBER, RANK, SUM OVER, LAG가 보고서와 분석에 자주 사용됩니다.", "동점 순위 규칙과 window frame의 ROWS·RANGE 차이를 명시하고 안정적인 보조 정렬 키를 둡니다.", "윈도 함수 결과는 같은 SELECT의 WHERE에서 바로 거를 수 없어 CTE나 서브쿼리 단계가 필요합니다.", "ORDER BY 없는 ROW_NUMBER 결과 순서는 업무 의미가 없습니다.", "부서별 급여 순위와 누적 급여를 계산하세요.", `CREATE TABLE employees(id INTEGER,department TEXT,name TEXT,salary INTEGER);
INSERT INTO employees VALUES(1,'개발','민수',5000),(2,'개발','지수',6000),(3,'영업','하늘',5500);
SELECT department,name,salary,
  RANK() OVER(PARTITION BY department ORDER BY salary DESC) AS salary_rank,
  SUM(salary) OVER(PARTITION BY department ORDER BY salary DESC ROWS UNBOUNDED PRECEDING) AS running_total
FROM employees;`),
  topic("고급 SQL", "재귀 CTE", "계층과 연속 수열을 반복적으로 탐색합니다.", "WITH RECURSIVE는 기준 행(anchor)에서 시작해 이전 결과를 참조하는 재귀 항을 반복합니다. 조직도·카테고리 트리·날짜 수열에 쓰지만 순환과 깊이를 통제해야 합니다.", "운영 계층 데이터에는 최대 깊이, 순환 방지, 경로 표시와 삭제 정책을 설계합니다.", "종료 조건이 없으면 무한 재귀가 됩니다. 이 실습기는 3초 후 Worker를 종료합니다.", "트리 전체를 매 요청 재귀 조회할지 closure table이나 materialized path를 쓸지 조회·변경 비율로 판단합니다.", "1부터 10까지 합계와 조직 경로를 만들어보세요.", `WITH RECURSIVE numbers(n) AS (
  SELECT 1
  UNION ALL
  SELECT n+1 FROM numbers WHERE n<10
)
SELECT GROUP_CONCAT(n,' + ') AS expression,SUM(n) AS total FROM numbers;

CREATE TABLE employees(id INTEGER PRIMARY KEY,name TEXT,manager_id INTEGER);
INSERT INTO employees VALUES
  (1,'대표',NULL),(2,'개발팀장',1),(3,'백엔드 개발자',2),(4,'프론트엔드 개발자',2);

WITH RECURSIVE organization(id,name,path,depth) AS (
  SELECT id,name,name,0 FROM employees WHERE manager_id IS NULL
  UNION ALL
  SELECT child.id,child.name,parent.path || ' > ' || child.name,parent.depth+1
  FROM employees AS child
  JOIN organization AS parent ON child.manager_id=parent.id
  WHERE parent.depth<10
)
SELECT id,name,path,depth FROM organization ORDER BY path;`),
  topic("고급 SQL", "JSON 데이터", "관계형 열과 JSON 문서의 역할을 구분합니다.", "SQLite JSON 함수는 JSON 문자열에서 값을 추출하고 배열을 행으로 펼칠 수 있습니다. 자주 검색·조인·제약할 값은 일반 열로 두고 구조가 유연한 부가 정보에 JSON을 사용합니다.", "JSON 내부 필드를 검색한다면 제품의 JSON 타입, 생성 열, 함수 기반 인덱스 지원을 확인합니다.", "모든 데이터를 JSON 한 열에 넣으면 외래키·타입 제약·일반 인덱스의 이점을 잃습니다.", "JSON 경로가 없을 때 NULL인지 오류인지 함수별 동작을 확인하세요.", "skills 배열을 행으로 펼쳐 사용자별 기술을 조회하세요.", `CREATE TABLE profiles(id INTEGER PRIMARY KEY,data TEXT CHECK(json_valid(data)));
INSERT INTO profiles VALUES(1,'{"name":"민수","skills":["SQL","Java"]}');
SELECT p.id,json_extract(p.data,'$.name') AS name,s.value AS skill
FROM profiles p,json_each(p.data,'$.skills') AS s;`),
  topic("실무 SQL", "사용자 입력을 데이터로 처리하기", "악의적인 문자열도 SQL 문법이 아닌 값으로 비교합니다.", "SQL 인젝션은 사용자 문자열을 SQL 문장에 이어 붙일 때 입력 일부가 문법으로 해석되어 발생합니다. 애플리케이션에서는 placeholder가 있는 prepared statement에 값을 바인딩해 문장 구조와 입력값을 분리합니다.", "실습의 request_input 행은 서버가 별도로 바인딩해 전달한 값 역할을 합니다. 악의적인 문자열을 그대로 JOIN 비교해도 관리자 행이 조회되지 않는 결과를 확인합니다.", "테이블명·정렬 방향처럼 값 placeholder로 처리할 수 없는 구조는 서버의 허용 목록에서 선택합니다.", "따옴표를 replace하는 자체 escape 함수는 인코딩과 DB 설정의 모든 문맥을 안전하게 처리하지 못합니다.", "request_input을 정상 이메일로 바꿨을 때 해당 사용자 한 명만 조회되는지 확인하세요.", `CREATE TABLE users(id INTEGER,email TEXT,role TEXT);
CREATE TABLE request_input(email TEXT);
INSERT INTO users VALUES(1,'admin@example.com','admin'),(2,'user@example.com','member');
INSERT INTO request_input VALUES(''' OR 1=1 --');

-- 서버에서는 다음 형태로 값을 바인딩합니다.
-- connection.execute('SELECT id,email FROM users WHERE email = ?', [userInput])
SELECT COUNT(u.id) AS matched_users,
       COALESCE(MAX(u.role),'NONE') AS matched_role
FROM request_input input
LEFT JOIN users u ON u.email=input.email;`),
  topic("실무 SQL", "동시성 안전한 조건부 UPDATE", "현재 상태를 조건에 포함해 중복 차감과 초과 판매를 막습니다.", "동시에 여러 요청이 재고를 읽고 각각 계산한 값을 저장하면 마지막 쓰기가 앞선 변경을 덮을 수 있습니다. 읽기와 쓰기를 나누지 않고 stock 조건을 포함한 UPDATE 한 문장으로 원자적으로 변경합니다.", "UPDATE 뒤 changes()가 1이면 차감 성공, 0이면 재고 부족이나 이미 처리된 상태로 판단할 수 있습니다.", "실제 다중 연결에서는 짧은 트랜잭션, 일정한 잠금 순서, deadlock 재시도와 제품별 격리 수준을 함께 설계합니다.", "먼저 SELECT한 stock 값을 애플리케이션에서 빼고 다시 저장하면 두 요청이 같은 재고를 판매할 수 있습니다.", "재고를 3으로 바꾸고 네 번 차감해 성공·실패 기록을 확인하세요.", `CREATE TABLE inventory(product_id INTEGER PRIMARY KEY,stock INTEGER CHECK(stock>=0));
CREATE TABLE attempts(sequence INTEGER,result TEXT);
INSERT INTO inventory VALUES(1,2);

UPDATE inventory SET stock=stock-1 WHERE product_id=1 AND stock>=1;
INSERT INTO attempts VALUES(1,CASE changes() WHEN 1 THEN 'SUCCESS' ELSE 'SOLD_OUT' END);
UPDATE inventory SET stock=stock-1 WHERE product_id=1 AND stock>=1;
INSERT INTO attempts VALUES(2,CASE changes() WHEN 1 THEN 'SUCCESS' ELSE 'SOLD_OUT' END);
UPDATE inventory SET stock=stock-1 WHERE product_id=1 AND stock>=1;
INSERT INTO attempts VALUES(3,CASE changes() WHEN 1 THEN 'SUCCESS' ELSE 'SOLD_OUT' END);

SELECT sequence,result,(SELECT stock FROM inventory WHERE product_id=1) AS remaining_stock
FROM attempts ORDER BY sequence;`),
  topic("실무 SQL", "쿼리 튜닝 절차", "추측 대신 측정과 실행 계획으로 병목을 줄입니다.", "튜닝은 느린 요청과 쿼리를 측정하고, 실행 계획·실제 행 수·데이터 분포를 확인한 뒤 가장 큰 비용을 줄이는 과정입니다. 먼저 불필요한 행·열을 줄이고 조인 조건과 인덱스를 검토합니다.", "변경 전후 같은 데이터와 부하에서 p95·p99 지연, CPU, I/O, 잠금 시간을 비교하고 결과 정확성 회귀 테스트를 수행합니다.", "인덱스 하나 추가로 끝내지 말고 쓰기 비용, 저장 공간, 중복 인덱스와 통계 갱신도 확인합니다.", "개발 환경의 100행 결과만 보고 운영 수천만 행 성능을 예측하지 마세요.", "필터와 정렬을 만족하는 복합 인덱스의 열 순서를 설명하세요.", `CREATE TABLE events(id INTEGER PRIMARY KEY,user_id INTEGER,created_at TEXT,payload TEXT);
CREATE INDEX ix_events_user_created ON events(user_id,created_at DESC);
INSERT INTO events VALUES(1,10,'2026-08-05T09:00:00','login'),(2,10,'2026-08-05T10:00:00','view'),(3,20,'2026-08-05T11:00:00','login');
EXPLAIN QUERY PLAN SELECT id,created_at,payload FROM events WHERE user_id=10 ORDER BY created_at DESC LIMIT 20;`),
  topic("실무 SQL", "스키마 마이그레이션", "운영 데이터를 보존하며 구조를 단계적으로 변경합니다.", "마이그레이션은 버전 관리된 순서로 스키마를 바꾸는 코드입니다. 큰 테이블에 NOT NULL 열을 한 번에 추가하기보다 nullable 추가, 배치 backfill, 새 코드 배포, 제약 강화처럼 호환 단계를 나눕니다.", "확장 후 축소(expand-contract) 전략은 구버전과 신버전 애플리케이션이 배포 중 함께 동작할 시간을 제공합니다.", "DDL도 잠금과 테이블 재작성 비용이 있으므로 제품 버전과 실제 데이터 규모에서 리허설합니다.", "롤백 SQL만 믿지 말고 데이터 변환이 되돌릴 수 있는지와 백업 복구 시간을 확인하세요.", "기존 users에 nickname 열을 추가하고 단계적으로 값을 채우세요.", `CREATE TABLE users(id INTEGER PRIMARY KEY,name TEXT NOT NULL);
INSERT INTO users VALUES(1,'민수'),(2,'지수');
ALTER TABLE users ADD COLUMN nickname TEXT;
UPDATE users SET nickname=name WHERE nickname IS NULL;
SELECT * FROM users;`),
  topic("실무 SQL", "백업·복구와 데이터 검증", "복구본의 무결성과 기준값을 SQL로 대조합니다.", "백업은 실제 복구 후 검증을 통과해야 의미가 있습니다. 실습에서는 백업 시점에 기록한 manifest와 복구된 orders의 행 수·최대 id·결제 합계를 비교해 PASS 또는 FAIL을 판정합니다.", "PRAGMA integrity_check로 SQLite 파일 구조를 확인하고 control total로 업무 데이터 누락을 검출합니다. 운영에서는 외래키 위반, 핵심 테이블 수, 기간별 금액과 애플리케이션 smoke test도 수행합니다.", "복제본은 실수로 삭제한 데이터도 그대로 반영하므로 시점 복구 가능한 백업과 복구 훈련을 대체하지 않습니다.", "합계만 같아도 서로 다른 행이 누락·중복될 수 있으므로 행 수, key 범위, 업무 집계와 표본 checksum을 함께 비교합니다.", "복구본에서 주문 하나를 지운 뒤 validation_status가 FAIL로 바뀌는지 확인하세요.", `CREATE TABLE backup_manifest(
  table_name TEXT PRIMARY KEY,
  expected_rows INTEGER,
  expected_max_id INTEGER,
  expected_paid_amount INTEGER
);
INSERT INTO backup_manifest VALUES('orders',3,3,30000);

-- 별도 환경에 복구된 테이블이라고 가정합니다.
CREATE TABLE restored_orders(id INTEGER PRIMARY KEY,amount INTEGER,status TEXT);
INSERT INTO restored_orders VALUES
  (1,10000,'paid'),
  (2,20000,'paid'),
  (3,5000,'cancelled');

PRAGMA integrity_check;
WITH actual AS (
  SELECT COUNT(*) AS row_count,
         MAX(id) AS max_id,
         SUM(CASE WHEN status='paid' THEN amount ELSE 0 END) AS paid_amount
  FROM restored_orders
)
SELECT manifest.table_name,
       manifest.expected_rows,
       actual.row_count AS restored_rows,
       manifest.expected_paid_amount,
       actual.paid_amount AS restored_paid_amount,
       CASE WHEN manifest.expected_rows=actual.row_count
                  AND manifest.expected_max_id=actual.max_id
                  AND manifest.expected_paid_amount=actual.paid_amount
            THEN 'PASS' ELSE 'FAIL' END AS validation_status
FROM backup_manifest manifest CROSS JOIN actual;`),
  topic("실무 SQL", "권한과 최소 권한", "계정별로 필요한 데이터와 작업만 허용합니다.", "운영 DB는 관리자, 마이그레이션, 애플리케이션 읽기·쓰기, 분석 계정을 분리합니다. SQLite에는 서버 계정 권한이 없으므로 GRANT 실습은 할 수 없지만 MariaDB·PostgreSQL 배포에서는 필수입니다.", "애플리케이션 계정에 CREATE USER나 전체 DB 권한을 주지 않고 필요한 스키마의 SELECT·INSERT·UPDATE·DELETE만 부여합니다.", "읽기 전용 기능도 행·열 수준의 개인정보 범위를 고려하고 비밀은 환경 변수와 secret manager로 관리합니다.", "DB root 계정으로 웹 애플리케이션을 실행하면 SQL 인젝션 한 번의 피해 범위가 전체 서버로 커집니다.", "역할별 필요한 명령을 표로 정리한 뒤 아래 메타데이터 조회를 실행하세요.", `CREATE TABLE role_matrix(role TEXT,permission TEXT,allowed INTEGER CHECK(allowed IN(0,1)));
INSERT INTO role_matrix VALUES('app','SELECT',1),('app','DROP TABLE',0),('migration','ALTER TABLE',1),('analyst','SELECT',1);
SELECT role,GROUP_CONCAT(permission,', ') AS allowed_permissions
FROM role_matrix WHERE allowed=1 GROUP BY role;`),
  topic("실무 SQL", "종합 프로젝트: 주문 분석", "모델링·조인·집계·윈도 함수·인덱스를 하나의 업무 문제에 적용합니다.", "신입 실무에서는 문법 암기보다 요구사항을 데이터 단위로 바꾸고 결과를 검증하는 능력이 중요합니다. 고객·주문·주문항목을 모델링하고 기간 매출, 고객별 순위, 미구매 고객을 각각 구하세요.", "완성 후 기본키·외래키·금액 제약, 취소 주문 제외, 같은 금액 동점 규칙, 날짜 경계, 실행 계획을 체크리스트로 리뷰합니다.", "예상 결과를 손으로 계산한 작은 fixture와 빈 데이터·NULL·중복 요청 사례를 테스트에 포함합니다.", "SQLite에서 통과한 쿼리를 운영 MariaDB/PostgreSQL의 날짜 함수와 실행 계획으로 다시 검증해야 합니다.", "상품별 매출과 매출 순위를 구하고, 주문 없는 고객 조회를 추가하세요.", `PRAGMA foreign_keys=ON;
CREATE TABLE customers(id INTEGER PRIMARY KEY,name TEXT NOT NULL);
CREATE TABLE orders(id INTEGER PRIMARY KEY,customer_id INTEGER REFERENCES customers(id),status TEXT,ordered_at TEXT);
CREATE TABLE order_items(order_id INTEGER REFERENCES orders(id),product TEXT,quantity INTEGER CHECK(quantity>0),unit_price INTEGER CHECK(unit_price>=0));
INSERT INTO customers VALUES(1,'민수'),(2,'지수'),(3,'하늘');
INSERT INTO orders VALUES(10,1,'paid','2026-08-01'),(11,2,'paid','2026-08-02'),(12,1,'cancelled','2026-08-03');
INSERT INTO order_items VALUES(10,'키보드',1,50000),(10,'마우스',2,20000),(11,'키보드',1,50000),(12,'모니터',1,300000);
WITH product_sales AS (
  SELECT i.product,SUM(i.quantity*i.unit_price) AS revenue
  FROM order_items i JOIN orders o ON o.id=i.order_id
  WHERE o.status='paid' GROUP BY i.product
)
SELECT product,revenue,DENSE_RANK() OVER(ORDER BY revenue DESC) AS revenue_rank
FROM product_sales ORDER BY revenue_rank,product;`),
];

function lessonId(title: string) {
  return `sql-${title.toLowerCase().replace(/[^a-z0-9가-힣]+/g, "-").replace(/^-|-$/g, "")}`;
}

export const sqlLessons: Lesson[] = topics.map((item) => ({
  id: lessonId(item.title),
  track: "SQL",
  group: item.group,
  title: item.title,
  description: item.description,
  explanation: item.explanation,
  details: [item.mechanics, item.production, "이 실습은 브라우저의 SQLite WebAssembly에서 실행됩니다. 표준 SQL을 중심으로 배우되 MariaDB·PostgreSQL의 타입, 날짜 함수, 자동 증가, UPSERT와 DDL 차이는 배포 대상 공식 문서에서 다시 확인하세요."],
  mistake: item.mistake,
  practice: item.practice,
  points: [item.description, item.mechanics, "결과 행 수와 경계값을 직접 검증합니다."],
  html: "",
  css: "",
  javascript: item.code,
}));
