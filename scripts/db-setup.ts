import { readFile } from "node:fs/promises";
import path from "node:path";
import { parse } from "@babel/parser";
import { config } from "dotenv";
import mysql, { type Connection, type ResultSetHeader, type RowDataPacket } from "mysql2/promise";
import { lessons } from "../data/lessons";
import {
  CONTENT_ARTICLE_COUNT,
  CONTENT_END_DATE,
  CONTENT_START_DATE,
  noteArticles,
  type Article,
} from "../data/articles";
import { isFrameworkTrack } from "../lib/framework-tracks";
import { inferLessonRuntime } from "../lib/lesson-runtime";

function required(name: string) {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`${name} 환경변수가 필요합니다.`);
  return value;
}

function identifier(value: string, name: string) {
  if (!/^[a-zA-Z0-9_]+$/.test(value)) throw new Error(`${name}에는 영문, 숫자, 밑줄만 사용할 수 있습니다.`);
  return `\`${value}\``;
}

function trackColor(track: string) {
  return ({ CSS: "#2874bd", JAVASCRIPT: "#d2a817", PYTHON: "#3776ab", SQL: "#336791", REACT: "#149eca", VUE: "#42b883", NEXTJS: "#111111", NUXTJS: "#00a155", NESTJS: "#e0234e" } as Record<string, string>)[track] ?? "#e45b3e";
}

function validateLessonSource() {
  const problems: string[] = [];
  const seenIds = new Set<string>();
  const seenTrackTitles = new Set<string>();
  const sourceContracts: Array<{
    track: string;
    title: string;
    requirements: Array<[RegExp, string]>;
  }> = [
    { track: "HTML", title: "미디어", requirements: [[/<video\b/, "video 요소"], [/<audio\b/, "audio 요소"], [/<img\b/, "img 요소"]] },
    { track: "HTML", title: "성능과 리소스 로딩", requirements: [[/fetchpriority="high"/, "첫 화면 우선순위"], [/loading="lazy"/, "첫 화면 밖 이미지 지연 로딩"], [/\bdefer\b/, "스크립트 지연 실행"]] },
    { track: "CSS", title: "CSS 적용 방법", requirements: [[/style=/, "인라인 style 예제"], [/&lt;link rel="stylesheet"/, "외부 스타일시트 연결 예제"]] },
    { track: "JAVASCRIPT", title: "배열 순회 메서드", requirements: [[/\.map\(/, "map"], [/\.filter\(/, "filter"], [/\.find\(/, "find"], [/\.some\(/, "some"], [/\.every\(/, "every"], [/\.reduce\(/, "reduce"]] },
    { track: "JAVASCRIPT", title: "오류 처리", requirements: [[/\bthrow\b/, "throw"], [/\bcatch\b/, "catch"], [/\bfinally\b/, "finally"]] },
    { track: "JAVASCRIPT", title: "정규 표현식", requirements: [[/\.test\(/, "test"], [/\.match\(/, "match"], [/\.replace\(/, "replace"]] },
    { track: "JAVASCRIPT", title: "타이머와 작업 큐", requirements: [[/setTimeout\(/, "setTimeout"], [/clearTimeout\(/, "clearTimeout"]] },
    { track: "JAVASCRIPT", title: "Promise", requirements: [[/\.then\(/, "then"], [/\.catch\(/, "catch"], [/\.finally\(/, "finally"]] },
    { track: "JAVASCRIPT", title: "fetch와 HTTP", requirements: [[/AbortController/, "AbortController"], [/response\.ok/, "HTTP 상태 확인"], [/Array\.isArray/, "응답 구조 검증"]] },
    { track: "JAVASCRIPT", title: "이벤트 루프와 microtask", requirements: [[/document\.querySelector\("#output"\)/, "출력 요소 명시적 조회"], [/Promise\.resolve/, "microtask"], [/setTimeout\(/, "task"]] },
    { track: "JAVASCRIPT", title: "테스트 가능한 모듈 설계", requirements: [[/document\.querySelector\("#output"\)/, "테스트 결과 출력 요소"]] },
    { track: "JAVASCRIPT", title: "실무 프로젝트: 상태와 API", requirements: [[/AbortController/, "이전 요청 취소"], [/response\.ok/, "HTTP 상태 확인"], [/Array\.isArray/, "응답 구조 검증"], [/AbortError/, "취소 상태 처리"], [/statusElement/, "충돌 없는 상태 요소 참조"]] },
    { track: "PYTHON", title: "파일과 pathlib", requirements: [[/with path\.open\(/, "with로 여는 파일"], [/encoding="utf-8"/, "UTF-8 인코딩"], [/unlink\(/, "임시 파일 정리"]] },
    { track: "PYTHON", title: "예외 처리", requirements: [[/\btry:/, "try"], [/\bexcept\b/, "except"], [/\belse:/, "else"], [/\bfinally:/, "finally"]] },
    { track: "PYTHON", title: "정규 표현식", requirements: [[/\.fullmatch\(/, "fullmatch"], [/re\.search\(/, "search"], [/re\.findall\(/, "findall"]] },
    { track: "PYTHON", title: "클래스·정적 메서드", requirements: [[/@classmethod/, "classmethod"], [/@staticmethod/, "staticmethod"]] },
    { track: "PYTHON", title: "타입 검사 가능한 모델", requirements: [[/\bProtocol\b/, "Protocol"], [/\bOptional\b/, "Optional"], [/@dataclass/, "dataclass"]] },
    { track: "PYTHON", title: "asyncio 비동기 작업", requirements: [[/asyncio\.gather/, "동시 작업"], [/asyncio\.wait_for/, "전체 시간 제한"], [/TimeoutError/, "시간 초과 처리"]] },
    { track: "PYTHON", title: "DB-API와 트랜잭션", requirements: [[/closing\(sqlite3\.connect/, "연결 종료"], [/with connection:/, "commit·rollback 경계"], [/IntegrityError/, "rollback 확인"]] },
    { track: "PYTHON", title: "종합 프로젝트: 배치 처리", requirements: [[/checkpoint/, "체크포인트"], [/idempotency key/, "중복 실행 기준"], [/elapsed_ms/, "운영 지표"]] },
    { track: "JAVA", title: "while과 do-while", requirements: [[/\bwhile\s*\(/, "while"], [/\bdo\s*\{/, "do-while"]] },
    { track: "JAVA", title: "오버로딩과 varargs", requirements: [[/average\(int\.\.\./, "varargs"], [/average\(double/, "오버로드"]] },
    { track: "JAVA", title: "날짜와 시간 API", requirements: [[/\bInstant\b/, "Instant"], [/\bZonedDateTime\b/, "ZonedDateTime"], [/\bDuration\b/, "Duration"], [/\bPeriod\b/, "Period"]] },
    { track: "JAVA", title: "정규 표현식", requirements: [[/\.matches\(\)/, "matches"], [/\.find\(\)/, "find"]] },
    { track: "JAVA", title: "Stream 기초", requirements: [[/\.filter\(/, "filter"], [/\.map\(/, "map"], [/\.reduce\(/, "reduce"]] },
    { track: "JAVA", title: "트랜잭션 경계와 롤백", requirements: [[/rollback\(/, "rollback"], [/catch \(IllegalArgumentException/, "롤백 결과 확인"]] },
    { track: "JAVA", title: "패키지와 빌드 생명주기", requirements: [[/package dev\.hohyeon\.course/, "package 선언 예시"], [/"compile"/, "compile 단계"], [/"test"/, "test 단계"], [/"package"/, "package 단계"], [/"verify"/, "verify 단계"]] },
    { track: "JAVA", title: "ExecutorService와 Future", requirements: [[/Future<Integer> price/, "첫 번째 Future"], [/Future<Integer> quantity/, "두 번째 Future"], [/shutdownNow\(/, "executor 정리"]] },
    { track: "SQL", title: "SELECT와 실행 순서", requirements: [[/\bFROM\b/i, "FROM"], [/\bWHERE\b/i, "WHERE"], [/\bGROUP BY\b/i, "GROUP BY"], [/\bHAVING\b/i, "HAVING"], [/\bORDER BY\b/i, "ORDER BY"], [/\bLIMIT\b/i, "LIMIT"]] },
    { track: "SQL", title: "AND·OR·NOT과 괄호", requirements: [[/\bAND\b/i, "AND"], [/\bOR\b/i, "OR"], [/\bNOT\b/i, "NOT"]] },
    { track: "SQL", title: "LIMIT·OFFSET과 페이지", requirements: [[/\bOFFSET\b/i, "OFFSET 페이지"], [/WHERE id > 2/i, "keyset 페이지"]] },
    { track: "SQL", title: "COUNT·SUM·AVG·MIN·MAX", requirements: [[/COUNT\(/i, "COUNT"], [/SUM\(/i, "SUM"], [/AVG\(/i, "AVG"], [/MIN\(/i, "MIN"], [/MAX\(/i, "MAX"]] },
    { track: "SQL", title: "트랜잭션과 원자성", requirements: [[/\bBEGIN\b/i, "BEGIN"], [/\bCOMMIT\b/i, "COMMIT"], [/\bROLLBACK\b/i, "ROLLBACK"]] },
    { track: "SQL", title: "재귀 CTE", requirements: [[/WITH RECURSIVE numbers/i, "수열 재귀"], [/WITH RECURSIVE organization/i, "조직도 재귀"], [/parent\.depth<10/, "최대 깊이"]] },
    { track: "VUE", title: "watch와 watchEffect", requirements: [[/\bwatch\(/, "watch"], [/\bwatchEffect\(/, "watchEffect"]] },
    { track: "REACT", title: "JSX와 표현식", requirements: [[/\.map\(/, "JSX에서의 map"], [/key=\{/, "반복 항목 key"]] },
  ];
  const report = (lesson: (typeof lessons)[number], message: string) => {
    problems.push(`${lesson.track} / ${lesson.title}: ${message}`);
  };

  for (const lesson of lessons) {
    if (seenIds.has(lesson.id)) report(lesson, `id가 중복됩니다 (${lesson.id})`);
    seenIds.add(lesson.id);

    const titleKey = `${lesson.track}\u0000${lesson.title}`;
    if (seenTrackTitles.has(titleKey)) report(lesson, "같은 기술 안에서 제목이 중복됩니다.");
    seenTrackTitles.add(titleKey);

    if (lesson.description.trim().length < 15) report(lesson, "한 줄 소개가 지나치게 짧습니다.");
    if (lesson.explanation.trim().length < 50) report(lesson, "개념 설명이 지나치게 짧습니다.");
    if (lesson.details.length < 2 || lesson.details.some((detail) => detail.trim().length < 20)) {
      report(lesson, "언제·어떻게 쓰는지 설명하는 상세 문단이 부족합니다.");
    }
    if (lesson.mistake.trim().length < 20) report(lesson, "실수 안내가 지나치게 짧습니다.");
    if (lesson.practice.trim().length < 15) report(lesson, "직접 해볼 과제가 지나치게 짧습니다.");
    if (lesson.points.length < 3 || lesson.points.some((point) => point.trim().length < 10)) {
      report(lesson, "학습 목표가 세 가지 이상 구체적으로 작성되지 않았습니다.");
    }

    const contract = sourceContracts.find((item) => item.track === lesson.track && item.title === lesson.title);
    for (const [pattern, concept] of contract?.requirements ?? []) {
      if (!pattern.test(`${lesson.html}\n${lesson.css}\n${lesson.javascript}`)) {
        report(lesson, `설명에 포함된 ${concept} 개념이 예제 코드에 없습니다.`);
      }
    }

    if (lesson.track === "JAVASCRIPT") {
      try {
        parse(lesson.javascript, { sourceType: "script", allowAwaitOutsideFunction: true });
      } catch (error) {
        report(lesson, `JavaScript 문법을 해석하지 못합니다 (${error instanceof Error ? error.message : String(error)})`);
      }
    }

    if (lesson.track === "REACT" || lesson.track === "NEXTJS") {
      try {
        parse(lesson.javascript, {
          sourceType: "unambiguous",
          allowAwaitOutsideFunction: true,
          plugins: ["jsx", "typescript", "decorators-legacy"],
        });
      } catch (error) {
        report(lesson, `JSX 문법을 해석하지 못합니다 (${error instanceof Error ? error.message : String(error)})`);
      }
    }

    if ((lesson.track === "VUE" || lesson.track === "NUXTJS") && /<template>/.test(lesson.javascript)) {
      if (!/<\/template>/.test(lesson.javascript)) report(lesson, "Vue template 닫는 태그가 없습니다.");
      if (/<script\b/.test(lesson.javascript) && !/<\/script>/.test(lesson.javascript)) {
        report(lesson, "Vue script 닫는 태그가 없습니다.");
      }
    }

    if (/try-with-resources/i.test(lesson.title)) {
      if (!/try\s*\([^)]*(?:BufferedReader|BufferedWriter)/.test(lesson.javascript)) {
        report(lesson, "제목과 달리 닫아야 할 파일 자원이 try-with-resources에 선언되지 않았습니다.");
      }
      if (!/Files\.newBufferedReader/.test(lesson.javascript) || !/Files\.newBufferedWriter/.test(lesson.javascript)) {
        report(lesson, "설명에 맞는 파일 reader와 writer 예제가 모두 필요합니다.");
      }
    }

    if (isFrameworkTrack(lesson.track)) {
      if (/<button\b/i.test(lesson.javascript) && !/<button\b/i.test(lesson.html)) {
        report(lesson, "예제 코드의 버튼이 결과 화면에 없습니다.");
      }
      if (!/<main class="(?:example-result|api-result)"/.test(lesson.html)) {
        report(lesson, "프레임워크 결과 화면의 최상위 구조가 없습니다.");
      }
      if (/(?:&lt;\/|=&gt;|\breturn\b|\.value\b|clearInterval\(|setTimeout\()/.test(lesson.html)) {
        report(lesson, "결과 화면에 실행 코드 조각이 본문처럼 노출됩니다.");
      }
    }
  }

  for (const track of [...new Set(lessons.map((lesson) => lesson.track))]) {
    const finishedGroups = new Set<string>();
    let currentGroup = "";
    for (const lesson of lessons.filter((item) => item.track === track)) {
      if (lesson.group === currentGroup) continue;
      if (currentGroup) finishedGroups.add(currentGroup);
      if (finishedGroups.has(lesson.group)) report(lesson, "같은 섹션이 떨어져 있어 강좌 정렬이 끊깁니다.");
      currentGroup = lesson.group;
    }
  }

  if (problems.length > 0) {
    throw new Error(`강좌 원본 검사에서 ${problems.length}개 문제를 찾았습니다.\n- ${problems.join("\n- ")}`);
  }
}

function utcArticleDate(value: string) {
  const match = /^(\d{4})\.(\d{2})\.(\d{2})$/.exec(value);
  if (!match) return Number.NaN;
  return Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
}

function validateArticleSource() {
  const problems: string[] = [];
  const slugs = new Set<string>();
  const titles = new Set<string>();
  const bodies = new Set<string>();
  const categoryCounts = new Map<string, number>();
  const dateCounts = new Map<string, number>();
  const day = 24 * 60 * 60 * 1_000;
  const startTime = utcArticleDate(CONTENT_START_DATE);
  const endTime = utcArticleDate(CONTENT_END_DATE);
  let previousTime = Number.POSITIVE_INFINITY;
  let benchmarkCount = 0;

  if (noteArticles.length !== CONTENT_ARTICLE_COUNT || noteArticles.length < 300) {
    problems.push(`글 수는 ${CONTENT_ARTICLE_COUNT}편이며 최소 300편 이상이어야 합니다 (${noteArticles.length}편).`);
  }
  if (noteArticles[0]?.date !== CONTENT_END_DATE || noteArticles.at(-1)?.date !== CONTENT_START_DATE) {
    problems.push(`날짜 범위는 ${CONTENT_START_DATE}~${CONTENT_END_DATE}여야 합니다.`);
  }

  noteArticles.forEach((article) => {
    const label = `${article.date} / ${article.category} / ${article.title}`;
    const markdown = toMarkdown(article);
    const articleTime = utcArticleDate(article.date);

    if (!Number.isFinite(articleTime) || articleTime < startTime || articleTime > endTime) problems.push(`${label}: 날짜가 3년 범위를 벗어납니다.`);
    if (articleTime > previousTime) problems.push(`${label}: 날짜가 최신순으로 정렬되지 않았습니다.`);
    previousTime = articleTime;
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.code) || article.code.length > 160) problems.push(`${label}: slug 형식이나 길이가 잘못됐습니다.`);
    if (slugs.has(article.code)) problems.push(`${label}: slug가 중복됩니다.`);
    if (titles.has(article.title)) problems.push(`${label}: 제목이 중복됩니다.`);
    if (bodies.has(markdown)) problems.push(`${label}: 본문 전체가 다른 글과 같습니다.`);
    slugs.add(article.code);
    titles.add(article.title);
    bodies.add(markdown);
    categoryCounts.set(article.category, (categoryCounts.get(article.category) ?? 0) + 1);
    dateCounts.set(article.date, (dateCounts.get(article.date) ?? 0) + 1);

    if (article.title.length < 18 || article.title.length > 220) problems.push(`${label}: 제목이 지나치게 짧거나 깁니다.`);
    if (article.summary.length < 70 || article.summary.length > 3000) problems.push(`${label}: 요약이 충분히 구체적이지 않습니다.`);
    if (article.minutes < 5 || article.minutes > 30) problems.push(`${label}: 읽기 시간이 범위를 벗어납니다.`);
    if (article.tags.length < 4 || new Set(article.tags).size !== article.tags.length) problems.push(`${label}: tag가 부족하거나 중복됩니다.`);
    if (article.body.length < 10 || markdown.length < 2_000) problems.push(`${label}: 문제 해결 과정을 설명하기에 본문이 짧습니다.`);
    const prohibitedMetadata = ["편집" + " 기준", "콘텐츠 " + "편성일"];
    if (prohibitedMetadata.some((text) => markdown.includes(text))) problems.push(`${label}: 요청에서 제외한 내부 메타 문구가 남아 있습니다.`);
    if (!/## .*문제|## 처음 보인 문제|## 비교 전에 질문|## 문제가 끝난 뒤/.test(markdown)) problems.push(`${label}: 문제 상황이 없습니다.`);
    if (!/증거|자료|재현 환경/.test(markdown)) problems.push(`${label}: 증거 수집 과정이 없습니다.`);
    if (!/원인|가설/.test(markdown)) problems.push(`${label}: 원인 분리 과정이 없습니다.`);
    if (!/수정|최종 결정|선택 기준/.test(markdown)) problems.push(`${label}: 해결 또는 결정 과정이 없습니다.`);
    if (!/후보|대안|선택하지 않은/.test(markdown)) problems.push(`${label}: 대안 비교가 없습니다.`);
    if (!/검증|통과 기준/.test(markdown)) problems.push(`${label}: 검증 기준이 없습니다.`);
    if (!/재발 방지|다음 당직자|재현 체크리스트/.test(markdown)) problems.push(`${label}: 재발 방지 항목이 없습니다.`);
    if (!/\]\(https:\/\//.test(markdown)) problems.push(`${label}: 공식 HTTPS 참고 문서가 없습니다.`);

    if (article.tags.includes("Benchmark")) {
      benchmarkCount += 1;
      const requirements: Array<[RegExp, string]> = [
        [/\*\*결과 계약:\*\*/, "동일한 결과 계약"],
        [/\*\*측정 조건:\*\*/, "입력과 환경 조건"],
        [/warm-up/i, "warm-up 분리"],
        [/median/, "중앙값"],
        [/p95/, "긴 꼬리 지연"],
        [/runtime version/, "runtime version"],
        [/```(?:js|python|java|sql|tsx|ts)/, "재현 코드"],
      ];
      for (const [pattern, requirement] of requirements) {
        if (!pattern.test(markdown)) problems.push(`${label}: 성능 비교에 ${requirement}이(가) 없습니다.`);
      }
    }
  });

  const counts = [...categoryCounts.values()];
  if (counts.length !== 23 || new Set(counts).size < 5 || Math.max(...counts) - Math.min(...counts) < 5) {
    problems.push("23개 기술 분야가 지나치게 균등하거나 일부 분야가 빠졌습니다.");
  }

  const rangeDayCount = Math.round((endTime - startTime) / day) + 1;
  const dailyCounts = [...dateCounts.values()];
  if (dateCounts.size >= rangeDayCount || !dailyCounts.some((count) => count > 1) || Math.max(...dailyCounts) > 3) {
    problems.push("게시일에는 글이 없는 날과 여러 편인 날이 함께 있어야 하며 하루 최대 3편이어야 합니다.");
  }
  if (benchmarkCount < 20) {
    problems.push(`언어·프레임워크별 성능 비교 글이 부족합니다 (${benchmarkCount}편).`);
  }

  if (problems.length > 0) {
    throw new Error(`개발 노트 원본 검사에서 ${problems.length}개 문제를 찾았습니다.\n- ${problems.join("\n- ")}`);
  }
}

function toMarkdown(article: Article) {
  return article.body.join("\n\n");
}

async function replaceSeedContent(connection: Connection) {
  await connection.beginTransaction();
  try {
    await connection.execute("DELETE FROM learning_categories");
    await connection.execute("DELETE FROM blog_articles");

    const tracks = [...new Set(lessons.map((lesson) => lesson.track))];
    let lessonNumber = 0;
    for (const [trackIndex, track] of tracks.entries()) {
      const [categoryResult] = await connection.execute<ResultSetHeader>(
        "INSERT INTO learning_categories (slug, name, color, runtime_type, sort_order, is_published) VALUES (?, ?, ?, ?, ?, TRUE)",
        [track.toLowerCase(), track, trackColor(track), inferLessonRuntime(track), trackIndex],
      );
      const trackLessons = lessons.filter((lesson) => lesson.track === track);
      const groups = [...new Set(trackLessons.map((lesson) => lesson.group))];
      for (const [groupIndex, group] of groups.entries()) {
        const [sectionResult] = await connection.execute<ResultSetHeader>(
          "INSERT INTO lesson_sections (category_id, name, sort_order) VALUES (?, ?, ?)",
          [categoryResult.insertId, group, groupIndex],
        );
        const groupLessons = trackLessons.filter((lesson) => lesson.group === group);
        for (const [index, lesson] of groupLessons.entries()) {
          lessonNumber += 1;
          await connection.execute(
            `INSERT INTO lessons
             (section_id, slug, title, description, explanation, details, mistake, practice, points,
              html_code, css_code, javascript_code, sort_order, is_published)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, TRUE)`,
            [sectionResult.insertId, `lesson-${lessonNumber}`, lesson.title, lesson.description, lesson.explanation,
             JSON.stringify(lesson.details), lesson.mistake, lesson.practice, JSON.stringify(lesson.points),
             lesson.html, lesson.css, lesson.javascript, index],
          );
        }
      }
    }

    for (const [index, article] of noteArticles.entries()) {
      await connection.execute(
        `INSERT INTO blog_articles
         (kind, slug, title, summary, category, tags, markdown_body, reading_minutes,
          is_featured, is_published, published_at)
         VALUES ('notes', ?, ?, ?, ?, ?, ?, ?, ?, TRUE, STR_TO_DATE(?, '%Y.%m.%d'))`,
        [article.code, article.title, article.summary, article.category, JSON.stringify(article.tags),
         toMarkdown(article), article.minutes, index === 0, article.date],
      );
    }

    await connection.commit();
  } catch (error) {
    await connection.rollback();
    throw error;
  }
}

async function main() {
  config({ path: path.resolve(process.cwd(), ".env.setup.local"), quiet: true });
  config({ path: path.resolve(process.cwd(), ".env.local"), quiet: true });
  config({ path: path.resolve(process.cwd(), ".env"), quiet: true });

  const host = required("DATABASE_HOST");
  const port = Number(process.env.DATABASE_PORT ?? 3306);
  const databaseName = required("DATABASE_NAME");
  const appUser = required("DATABASE_USER");
  const appPassword = required("DATABASE_PASSWORD");
  const adminUser = required("DATABASE_ADMIN_USER");
  const adminPassword = required("DATABASE_ADMIN_PASSWORD");

  validateLessonSource();
  console.log(`강좌 원본 ${lessons.length}개 검사를 통과했습니다.`);
  validateArticleSource();
  console.log(`개발 노트 원본 ${noteArticles.length}편 검사를 통과했습니다 (${CONTENT_START_DATE}~${CONTENT_END_DATE}).`);

  identifier(appUser, "DATABASE_USER");
  const database = identifier(databaseName, "DATABASE_NAME");
  const admin = await mysql.createConnection({ host, port, user: adminUser, password: adminPassword, multipleStatements: true });

  try {
    await admin.query(`CREATE DATABASE IF NOT EXISTS ${database} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
    const account = `${admin.escape(appUser)}@'%'`;
    await admin.query(`CREATE USER IF NOT EXISTS ${account} IDENTIFIED BY ${admin.escape(appPassword)}`);
    await admin.query(`ALTER USER ${account} IDENTIFIED BY ${admin.escape(appPassword)}`);
    await admin.query(`GRANT SELECT, INSERT, UPDATE, DELETE ON ${database}.* TO ${account}`);
    await admin.query("FLUSH PRIVILEGES");
    await admin.changeUser({ database: databaseName });
    const schema = await readFile(path.resolve(process.cwd(), "database/schema.sql"), "utf8");
    await admin.query(schema);
    const [runtimeColumns] = await admin.query<(RowDataPacket & { count: number })[]>(
      `SELECT COUNT(*) count FROM information_schema.columns
       WHERE table_schema = ? AND table_name = 'learning_categories' AND column_name = 'runtime_type'`,
      [databaseName],
    );
    if (Number(runtimeColumns[0]?.count ?? 0) === 0) {
      await admin.query("ALTER TABLE learning_categories ADD COLUMN runtime_type ENUM('web','static','python','java','sql','none') NOT NULL DEFAULT 'web' AFTER color");
      await admin.query(`UPDATE learning_categories SET runtime_type = CASE
        WHEN LOWER(slug) IN ('react','vue','nextjs','nuxtjs','nestjs') OR LOWER(name) IN ('react','vue','nextjs','next.js','nuxtjs','nuxt.js','nestjs','nest.js') THEN 'static'
        WHEN LOWER(slug) = 'python' OR LOWER(name) IN ('python','파이썬') THEN 'python'
        WHEN LOWER(slug) = 'java' OR LOWER(name) IN ('java','자바') THEN 'java'
        WHEN LOWER(slug) IN ('sql','sqlite') OR LOWER(name) IN ('sql','sqlite','데이터베이스') THEN 'sql'
        WHEN LOWER(slug) IN ('html','css','javascript','js','web') THEN 'web'
        ELSE 'none' END`);
    }
    await admin.query("ALTER TABLE learning_categories MODIFY runtime_type ENUM('web','static','python','java','sql','none') NOT NULL DEFAULT 'web'");
    await admin.query("UPDATE learning_categories SET runtime_type = 'static' WHERE LOWER(slug) IN ('react','vue','nextjs','nuxtjs','nestjs') OR LOWER(name) IN ('react','vue','nextjs','next.js','nuxtjs','nuxt.js','nestjs','nest.js')");
  } finally {
    await admin.end();
  }

  const connection = await mysql.createConnection({ host, port, database: databaseName, user: appUser, password: appPassword });
  try {
    await replaceSeedContent(connection);
    console.log(`강좌 ${lessons.length}개와 개발 노트 ${noteArticles.length}편을 파일 원본으로 교체했습니다.`);
  } finally {
    await connection.end();
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
