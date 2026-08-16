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
import { noteTopicFacts } from "../data/note-topic-facts";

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
  const focuses = new Set<string>();
  const categoryCounts = new Map<string, number>();
  const angleCounts = new Map<string, number>();
  const headingPatterns = new Map<string, Set<string>>();
  const dateCounts = new Map<string, number>();
  const day = 24 * 60 * 60 * 1_000;
  const startTime = utcArticleDate(CONTENT_START_DATE);
  const endTime = utcArticleDate(CONTENT_END_DATE);
  let previousTime = Number.POSITIVE_INFINITY;
  let benchmarkCount = 0;
  const officialReferenceHosts = new Set([
    "developer.mozilla.org",
    "docs.aws.amazon.com",
    "docs.docker.com",
    "docs.github.com",
    "docs.gitlab.com",
    "docs.nestjs.com",
    "docs.oracle.com",
    "docs.python.org",
    "docs.spring.io",
    "git-scm.com",
    "html.spec.whatwg.org",
    "kubernetes.io",
    "mariadb.com",
    "nextjs.org",
    "nginx.org",
    "nodejs.org",
    "nuxt.com",
    "openjdk.org",
    "opentelemetry.io",
    "react.dev",
    "vuejs.org",
    "www.postgresql.org",
  ]);

  if (noteArticles.length !== CONTENT_ARTICLE_COUNT || noteArticles.length < 1_000) {
    problems.push(`글 수는 ${CONTENT_ARTICLE_COUNT}편이며 최소 1,000편 이상이어야 합니다 (${noteArticles.length}편).`);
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
    focuses.add(`${article.category}\u0000${article.focus}`);
    categoryCounts.set(article.category, (categoryCounts.get(article.category) ?? 0) + 1);
    angleCounts.set(article.angle, (angleCounts.get(article.angle) ?? 0) + 1);
    const headingPattern = article.body.map((section) => section.split("\n", 1)[0]).join(" | ");
    if (!headingPatterns.has(article.angle)) headingPatterns.set(article.angle, new Set());
    headingPatterns.get(article.angle)?.add(headingPattern);
    dateCounts.set(article.date, (dateCounts.get(article.date) ?? 0) + 1);

    if (article.title.length < 10 || article.title.length > 90) problems.push(`${label}: 제목이 지나치게 짧거나 깁니다.`);
    if (article.summary.length < 45 || article.summary.length > 180) problems.push(`${label}: 요약이 충분히 구체적이지 않습니다.`);
    if (article.minutes < 3 || article.minutes > 12) problems.push(`${label}: 읽기 시간이 범위를 벗어납니다.`);
    if (article.tags.length < 4 || new Set(article.tags).size !== article.tags.length) problems.push(`${label}: tag가 부족하거나 중복됩니다.`);
    const topLevelHeadings = markdown.match(/^## .+$/gm) ?? [];
    if (article.body.length !== 3 || topLevelHeadings.length !== 3 || markdown.length < 500 || markdown.length > 4_000) {
      problems.push(`${label}: 개발 노트는 3개 핵심 절과 필요한 설명 길이로 작성해야 합니다.`);
    }
    if (!/```|^\|.+\|$|예를 들어|예시|`[^`]+`/m.test(markdown)) {
      problems.push(`${label}: 독자가 따라갈 수 있는 예시, 표 또는 코드가 없습니다.`);
    }
    const focusTerms = article.focus.split(/\s+/).filter((term) => term.length >= 3);
    if (!article.title.includes(article.focus) && !focusTerms.some((term) => article.title.includes(term))) {
      problems.push(`${label}: 제목에서 글의 핵심 주제를 확인할 수 없습니다.`);
    }
    if (!markdown.includes(article.focus) && !focusTerms.some((term) => markdown.includes(term))) {
      problems.push(`${label}: 본문이 제목의 핵심 주제를 직접 설명하지 않습니다.`);
    }
    const prohibitedMetadata = ["편집" + " 기준", "콘텐츠 " + "편성일"];
    if (prohibitedMetadata.some((text) => markdown.includes(text))) problems.push(`${label}: 요청에서 제외한 내부 메타 문구가 남아 있습니다.`);
    const awkwardTechnicalTerms = ["서버 컴포넌트 waterfall", "Transactional self invocation", "SELECT star", "write 반환값"];
    const publicText = `${article.title}\n${article.summary}\n${markdown}`;
    if (awkwardTechnicalTerms.some((text) => publicText.includes(text))) {
      problems.push(`${label}: 표준 영문 표기가 필요한 기술 용어가 어색하게 혼용됐습니다.`);
    }
    if (/[가-힣](?:한다|본다|된다|있다|없다|합니다|봅니다|됩니다|있습니다|없습니다)\s+[A-Za-z@`]/.test(markdown)) {
      problems.push(`${label}: 문장 부호 없이 한국어 문장과 영문 기술 용어가 이어집니다.`);
    }
    if (/## (?:문제를 한 문장으로 고정합니다|재현 조건|첫 번째 증거|원인 후보를 줄이는 순서|수정 범위|수정 확인|재발 방지)/.test(markdown)) {
      problems.push(`${label}: 삭제하기로 한 8단계 문제 해결 template 제목이 남아 있습니다.`);
    }
    const referenceUrls = [...markdown.matchAll(/\]\((https:\/\/[^)]+)\)/g)].map((match) => match[1]);
    if (referenceUrls.length === 0) {
      problems.push(`${label}: 공식 HTTPS 참고 문서가 없습니다.`);
    } else {
      for (const referenceUrl of referenceUrls) {
        const host = new URL(referenceUrl).hostname;
        if (!officialReferenceHosts.has(host)) problems.push(`${label}: 공식 문서로 확인되지 않은 출처입니다 (${host}).`);
      }
    }

    const angleRequirements: Record<string, Array<[RegExp, string]>> = {
      concept: [[/확인|자료|점검|기준|결정/, "실제 확인 범위"], [/오해|기억|선택|일반화|경계|조건|memory leak/, "적용 경계"]],
      diagnosis: [[/문제|상황|증상|어긋나는/, "문제 상황"], [/확인|원인|자료|판정/, "원인 확인"], [/수정|바꾼|정상|다시 시작|해결/, "수정과 검증"]],
      practice: [[/문제|목표|바꾸려는|사용|대응|준비|계약/, "작업 목적"], [/순서|흐름|변경|준비|적용|실행|자료|확인/, "작업 흐름"]],
      verification: [[/검증|판정|비교 질문|첫 bad|기능과 비용/, "검증 대상"], [/기준|결정|완료|통과|결과/, "판정 기준"]],
    };
    const requirements = angleRequirements[article.angle];
    const isGitBisect = article.category === "Git" && article.focus === "bisect 회귀 탐색";
    const isSelectStar = article.category === "SQL" && article.focus === "SELECT star 비용";
    const topicFact = noteTopicFacts[article.category]?.[article.focus];
    if (!topicFact) {
      problems.push(`${label}: 검토된 주제별 핵심 사실이 없습니다.`);
    } else if (!isGitBisect && !isSelectStar && !markdown.includes(topicFact)) {
      problems.push(`${label}: 본문에 검토된 주제별 핵심 사실이 없습니다.`);
    }
    if (!requirements) {
      problems.push(`${label}: 알 수 없는 글 관점입니다 (${article.angle}).`);
    } else if (!isGitBisect && !isSelectStar) {
      for (const [pattern, requirement] of requirements) {
        if (!pattern.test(markdown)) problems.push(`${label}: ${article.angle} 글에 ${requirement}이(가) 없습니다.`);
      }
    }

    const paragraphs = markdown
      .split(/\n{2,}/)
      .map((paragraph) => paragraph.replace(/\s+/g, " ").trim())
      .filter((paragraph) => paragraph.length >= 80 && !paragraph.startsWith("## 공식 문서"));
    if (new Set(paragraphs).size !== paragraphs.length) problems.push(`${label}: 같은 문단이 본문 안에서 반복됩니다.`);

    if (article.tags.includes("Benchmark")) {
      benchmarkCount += 1;
      const benchmarkRequirements: Array<[RegExp, string]> = isSelectStar
        ? [
          [/## 비교할 계약/, "애플리케이션 결과 계약"],
          [/PostgreSQL 17 이상/, "SERIALIZE version 범위"],
          [/warm cache|warm-cache/, "cache 상태 분리"],
          [/median/, "반복 측정 해석"],
          [/Index Only Scan|index-only scan/, "index-only scan 조건"],
          [/```sql/, "재현 SQL"],
        ]
        : [
          [/## 비교할 문제/, "동일한 결과 계약"],
          [/## 원인 분석과 재현/, "입력과 환경 조건"],
          [/## 해결 방안과 판정/, "결과 판정 기준"],
          [/warm-up|timeit\.repeat|JMH/i, "runtime에 맞는 반복 측정"],
          [/median|p95|최솟값|min/, "측정값 해석 기준"],
          [/runtime version/, "runtime version"],
          [/```(?:js|python|java|sql|tsx|ts|bash|sh)/, "재현 코드"],
        ];
      for (const [pattern, requirement] of benchmarkRequirements) {
        if (!pattern.test(markdown)) problems.push(`${label}: 성능 비교에 ${requirement}이(가) 없습니다.`);
      }
    }
  });

  const counts = [...categoryCounts.values()];
  if (counts.length !== 23 || new Set(counts).size < 10 || Math.max(...counts) - Math.min(...counts) < 20) {
    problems.push("23개 기술 분야가 지나치게 균등하거나 일부 분야가 빠졌습니다.");
  }
  if (focuses.size !== 381) problems.push(`구체적인 주제가 381개여야 합니다 (${focuses.size}개).`);
  const reviewedFacts = new Set(
    Object.entries(noteTopicFacts).flatMap(([category, facts]) =>
      Object.keys(facts).map((focus) => `${category}\u0000${focus}`),
    ),
  );
  if (reviewedFacts.size !== 381 || [...focuses].some((focus) => !reviewedFacts.has(focus)) || [...reviewedFacts].some((focus) => !focuses.has(focus))) {
    problems.push(`개발 노트 381개 세부 주제와 검토된 핵심 사실 목록이 정확히 일치해야 합니다 (${reviewedFacts.size}개).`);
  }
  for (const angle of ["concept", "diagnosis", "practice", "verification"]) {
    if ((angleCounts.get(angle) ?? 0) < 150) problems.push(`${angle} 관점의 글이 지나치게 적습니다.`);
    if ((headingPatterns.get(angle)?.size ?? 0) < 3) problems.push(`${angle} 글의 제목 구조가 하나의 template처럼 반복됩니다.`);
  }

  const rangeDayCount = Math.round((endTime - startTime) / day) + 1;
  const dailyCounts = [...dateCounts.values()];
  const emptyDayCount = rangeDayCount - dateCounts.size;
  const multipleDayCount = dailyCounts.filter((count) => count > 1).length;
  if (emptyDayCount < 300 || multipleDayCount < 150 || Math.max(...dailyCounts) > 5) {
    problems.push("게시일에는 충분히 많은 빈 날과 여러 편인 날이 함께 있어야 하며 하루 최대 5편이어야 합니다.");
  }
  if (dateCounts.get("2026.08.13") !== 5 || dateCounts.get("2026.08.14") !== 5 || dateCounts.get("2026.08.15") !== 5 || dateCounts.get("2026.08.16") !== 3) {
    problems.push("최근 개발 노트는 2026.08.13~2026.08.15에 날짜별 5편, 2026.08.16에 3편이어야 합니다.");
  }
  if (benchmarkCount < 20) {
    problems.push(`언어·프레임워크별 성능 비교 글이 부족합니다 (${benchmarkCount}편).`);
  }

  const bisectArticles = noteArticles.filter((article) => article.category === "Git" && article.focus === "bisect 회귀 탐색");
  const expectedBisectTitles = new Set([
    "Git bisect는 어떤 커밋 범위를 탐색할까",
    "Git bisect가 엉뚱한 커밋을 가리킬 때 확인할 것",
    "git bisect run으로 회귀 커밋 자동 탐색하기",
    "Git bisect 결과가 진짜 원인 커밋인지 검증하는 법",
  ]);
  if (bisectArticles.length !== 4 || bisectArticles.some((article) => !expectedBisectTitles.has(article.title))) {
    problems.push("Git bisect는 개념·진단·자동화·결과 검증 네 편으로 정확히 분리되어야 합니다.");
  }
  const bisectMarkdown = bisectArticles.map(toMarkdown).join("\n");
  for (const [pattern, requirement] of [
    [/git bisect start/, "탐색 시작"],
    [/git bisect good/, "good 판정"],
    [/git bisect bad/, "bad 판정"],
    [/git bisect run/, "자동 탐색"],
    [/125/, "검사 불가 종료 코드"],
    [/git bisect reset/, "탐색 종료"],
    [/첫 bad|first bad/, "후보 재검증"],
  ] as Array<[RegExp, string]>) {
    if (!pattern.test(bisectMarkdown)) problems.push(`Git bisect 글에 ${requirement}이(가) 없습니다.`);
  }
  if (/thermal|canary|production rollout|commit graph, index, working tree와 remote reference|log --graph|reflog/i.test(bisectMarkdown)) {
    problems.push("Git bisect 글에 일반 benchmark·배포·저장소 복구 절차가 다시 섞였습니다.");
  }

  const selectStarArticles = noteArticles.filter((article) => article.category === "SQL" && article.focus === "SELECT star 비용");
  const expectedSelectStarTitles = new Set([
    "SQL SELECT *가 항상 느린 것은 아닌 이유",
    "SQL SELECT * 비용이 어디에서 생기는지 확인하는 법",
    "SQL SELECT * 비용, 같은 조건에서 직접 비교하는 법",
    "SQL SELECT * 비교 결과를 해석하는 기준",
  ]);
  if (selectStarArticles.length !== 4 || selectStarArticles.some((article) => !expectedSelectStarTitles.has(article.title))) {
    problems.push("SELECT * 비용은 개념·진단·직접 비교·결과 해석 네 편으로 정확히 분리되어야 합니다.");
  }
  const selectStarMarkdown = selectStarArticles.map(toMarkdown).join("\n");
  for (const [pattern, requirement] of [
    [/항상 느린 문법이 아닙니다/, "SELECT *가 항상 느리지는 않다는 범위"],
    [/Index Only Scan|index-only scan/, "index-only scan 조건"],
    [/visibility map/, "heap fetch 예외"],
    [/SERIALIZE/, "출력 변환 측정"],
    [/network.*포함하지|network.*측정하지|network 전송.*포함하지/, "network 시간 분리"],
    [/warm-cache|warm cache/, "warm cache 실험군"],
    [/pg_stat_statements/, "실제 workload 대조"],
    [/PostgreSQL 17 이상/, "version 범위"],
  ] as Array<[RegExp, string]>) {
    if (!pattern.test(selectStarMarkdown)) problems.push(`SELECT * 글에 ${requirement}이(가) 없습니다.`);
  }
  if (/checksum|thermal|dependency lockfile|commit SHA|성공 화면 한 번|SELECT \*는 무조건 느리/i.test(selectStarMarkdown)) {
    problems.push("SELECT * 글에 SQL 비교와 무관하거나 잘못 일반화한 측정 문구가 다시 섞였습니다.");
  }

  const outOfMemoryArticles = noteArticles.filter((article) => article.category === "Java" && article.focus === "OutOfMemoryError");
  const expectedOutOfMemoryTitles = new Set([
    "Java OutOfMemoryError가 모두 메모리 누수는 아닌 이유",
    "Java OutOfMemoryError 문제, 어디부터 확인할까",
    "Java OutOfMemoryError 진단 자료를 미리 준비하는 법",
    "Java OutOfMemoryError 수정 결과를 확인하는 기준",
  ]);
  if (outOfMemoryArticles.length !== 4 || outOfMemoryArticles.some((article) => !expectedOutOfMemoryTitles.has(article.title))) {
    problems.push("Java OutOfMemoryError는 개념·진단 자료 준비·문제 확인·수정 검증 네 편으로 정확히 분리되어야 합니다.");
  }
  const outOfMemoryMarkdown = outOfMemoryArticles.map(toMarkdown).join("\n");
  for (const [pattern, requirement] of [
    [/detail message/, "오류 detail message 확인"],
    [/memory leak.*단정하지|모두 memory leak은 아닙니다/, "OOME와 memory leak 구분"],
    [/Metaspace/, "Metaspace 구분"],
    [/Direct buffer memory/, "direct buffer 구분"],
    [/unable to create native thread/, "thread 생성 실패 구분"],
    [/thread는 memory 영역이 아니라/, "thread를 메모리 영역으로 보지 않는 설명"],
    [/HeapDumpOnOutOfMemoryError/, "heap OOME 자료 준비"],
    [/Native Memory Tracking/, "JVM native memory 자료 준비"],
  ] as Array<[RegExp, string]>) {
    if (!pattern.test(outOfMemoryMarkdown)) problems.push(`Java OutOfMemoryError 글에 ${requirement}이(가) 없습니다.`);
  }
  if (/native thread 같은 서로 다른 영역|native thread.*메모리 영역|message와 native memory를 구분/.test(outOfMemoryMarkdown)) {
    problems.push("Java OutOfMemoryError 글이 thread 생성 실패를 메모리 영역처럼 다시 설명합니다.");
  }

  const rollbackArticles = noteArticles.filter((article) => article.category === "Spring Boot" && article.focus === "트랜잭션 rollback 오해");
  const rollbackMarkdown = rollbackArticles.map(toMarkdown).join("\n");
  for (const [pattern, requirement] of [
    [/RuntimeException/, "기본 unchecked exception 규칙"],
    [/`Error`/, "기본 Error rollback 규칙"],
    [/checked exception/, "checked exception 기본 동작"],
    [/6\.2 이상/, "전역 기본 rollback 규칙의 version 범위"],
  ] as Array<[RegExp, string]>) {
    if (!pattern.test(rollbackMarkdown)) problems.push(`Spring rollback 글에 ${requirement}이(가) 없습니다.`);
  }
  if (/lost update|idempotency key|retry 폭풍/.test(rollbackMarkdown)) {
    problems.push("Spring rollback 규칙 글에 일반 동시성 문제 해결 문구가 섞였습니다.");
  }

  const recentArticleContracts: Array<{
    category: string;
    focus: string;
    title: string;
    required: RegExp[];
  }> = [
    {
      category: "Next.js",
      focus: "useLinkStatus 이동 상태",
      title: "Next.js useLinkStatus로 느린 링크에만 진행 상태 보여주기",
      required: [/descendant component/, /prefetch된 route/, /loading\.tsx/, /role="status"/, /100ms/],
    },
    {
      category: "SQL",
      focus: "PostgreSQL NULLS NOT DISTINCT unique",
      title: "PostgreSQL UNIQUE인데 NULL이 여러 행에 들어가는 이유",
      required: [/PostgreSQL 15 이상/, /UNIQUE NULLS NOT DISTINCT/, /SQLSTATE 23505/, /unique B-tree index/, /다른 DB 제품/],
    },
    {
      category: "HTML",
      focus: "popover와 modal dialog 경계",
      title: "HTML popover를 modal dialog처럼 사용하면 안 되는 이유",
      required: [/항상 non-modal/, /popover="auto"/, /light dismiss/, /popover="manual"/, /dialog\.showModal\(\)/],
    },
  ];
  for (const contract of recentArticleContracts) {
    const matches = noteArticles.filter((article) => article.category === contract.category && article.focus === contract.focus);
    if (matches.length !== 1 || matches[0]?.title !== contract.title) {
      problems.push(`${contract.category} / ${contract.focus}: 중복 없는 직접 작성 글 한 편과 정확한 제목이 필요합니다.`);
      continue;
    }
    const markdown = toMarkdown(matches[0]);
    for (const pattern of contract.required) {
      if (!pattern.test(markdown)) problems.push(`${contract.title}: 공식 문서로 확인한 핵심 내용이 빠졌습니다 (${pattern}).`);
    }
  }

  const benchmarkContracts: Array<{
    category: string;
    focus: string;
    required: RegExp[];
    forbidden?: RegExp[];
  }> = [
    { category: "JavaScript", focus: "Array 메서드 성능 측정", required: [/forLoop/, /forOf/, /reduce\(\)/] },
    { category: "JavaScript", focus: "함수 호출 방식별 속도 비교", required: [/direct\(\)/, /arrow\(\)/, /bound\(\)/] },
    { category: "JavaScript", focus: "Map과 Object 선택", required: [/new Map/, /Object\.fromEntries/] },
    { category: "JavaScript", focus: "async 반복문의 직렬 실행", required: [/sequential/, /allAtOnce/, /limited/] },
    { category: "JavaScript", focus: "JSON 직렬화 병목", required: [/JSON\.stringify/, /bytes/] },
    { category: "Python", focus: "for문과 comprehension 속도", required: [/for_append/, /comprehension/, /list\(map/] },
    { category: "Python", focus: "generator와 list 메모리 비교", required: [/tracemalloc/, /generator/, /peak_bytes/] },
    { category: "Python", focus: "GIL과 CPU 병렬 처리", required: [/ThreadPoolExecutor/, /ProcessPoolExecutor/, /cpu_work/] },
    { category: "Python", focus: "multiprocessing 직렬화 비용", required: [/payload_size/, /10 \* 1024 \* 1024/, /ProcessPoolExecutor/] },
    { category: "Python", focus: "예외 처리 성능", required: [/with_exception/, /with_get/, /KeyError/] },
    { category: "Java", focus: "Stream과 반복문 속도 비교", required: [/@Benchmark/, /long loop\(\)/, /long stream\(\)/] },
    { category: "Java", focus: "String 결합 성능", required: [/@Benchmark/, /plusInLoop/, /StringBuilder/] },
    { category: "SQL", focus: "COUNT 성능", required: [/MariaDB/, /COUNT\(\*\)/, /EXISTS/, /ANALYZE FORMAT=JSON/] },
    { category: "SQL", focus: "OFFSET 페이지네이션", required: [/MariaDB/, /OFFSET 100000/, /WHERE id < 900000/] },
    { category: "SQL", focus: "서브쿼리와 JOIN 비교", required: [/MariaDB/, /SELECT c\.id, \(SELECT COUNT/, /LEFT JOIN/] },
    { category: "SQL", focus: "대량 INSERT", required: [/MariaDB/, /START TRANSACTION/, /ROLLBACK/, /multi-row batch/] },
    { category: "Node.js", focus: "stream backpressure", required: [/new Writable/, /await pipeline/, /createReadStream/], forbidden: [/new Transform/] },
    { category: "Node.js", focus: "대형 JSON 병목", required: [/JSON\.stringify/, /별도의 HTTP 부하 테스트/], forbidden: [/monitorEventLoopDelay/] },
    { category: "React", focus: "memo 오용", required: [/prop 비교 비용/, /<Profiler/, /stable prop/] },
    { category: "React", focus: "Context 광범위 재렌더", required: [/consumer/, /ThemeContext\.Provider/, /SessionContext\.Provider/] },
    { category: "React", focus: "대형 목록 성능", required: [/DOM node 수/, /visibleRows/, /virtualization/] },
    { category: "Vue", focus: "deep watcher 비용", required: [/특정 getter watch/, /watch\(\(\) => state\.settings\.theme/], forbidden: [/virtualized list|virtualization/] },
    { category: "Vue", focus: "대형 목록 렌더링", required: [/virtualization/, /visibleRows/, /DOM node/] , forbidden: [/deep watcher/] },
    { category: "SQL", focus: "SELECT star 비용", required: [/Index Only Scan/, /SERIALIZE TEXT/, /실제 driver/] },
  ];
  const benchmarkArticles = noteArticles.filter((article) => article.tags.includes("Benchmark"));
  if (benchmarkArticles.length !== benchmarkContracts.length) {
    problems.push(`Benchmark 글과 주제별 측정 계약 수가 다릅니다 (${benchmarkArticles.length}/${benchmarkContracts.length}).`);
  }
  for (const contract of benchmarkContracts) {
    const article = benchmarkArticles.find((candidate) => candidate.category === contract.category && candidate.focus === contract.focus);
    if (!article) {
      problems.push(`${contract.category} / ${contract.focus}: Benchmark 글이 없습니다.`);
      continue;
    }
    const markdown = toMarkdown(article);
    for (const pattern of contract.required) {
      if (!pattern.test(markdown)) problems.push(`${article.title}: 제목과 같은 비교 대상 또는 재현 코드가 빠졌습니다 (${pattern}).`);
    }
    for (const pattern of contract.forbidden ?? []) {
      if (pattern.test(markdown)) problems.push(`${article.title}: 다른 성능 주제의 내용이 섞였습니다 (${pattern}).`);
    }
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
