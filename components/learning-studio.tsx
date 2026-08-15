"use client";

import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronDown, Code2, Menu, MessageSquareWarning, Play, RotateCcw, X } from "lucide-react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Lesson } from "@/data/lessons";
import type { PublicCategory, PublicCategoryLessons } from "@/lib/catalog";
import { CATALOG_UPDATED_STORAGE_KEY } from "@/lib/catalog-events";
import { SiteHeader } from "@/components/site-header";
import { LessonReportDialog } from "@/components/lesson-report-dialog";
import { inferLessonRuntime, type LessonRuntime } from "@/lib/lesson-runtime";
import { frameworkSourceMeta, isFrameworkTrack } from "@/lib/framework-tracks";
import { frameworkPreviewDocument } from "@/lib/framework-static-preview";
import { StaticCodeBlock } from "@/components/static-code-block";

type FileType = "html" | "css" | "javascript" | "python" | "java" | "sql";

const PYTHON_CODE_LIMIT = 20_000;
const PYTHON_EXECUTION_LIMIT_MS = 3_000;
const PYTHON_STARTUP_LIMIT_MS = 45_000;
const JAVA_CODE_LIMIT = 20_000;
const JAVA_EXECUTION_LIMIT_MS = 3_000;
const JAVA_COMPILE_LIMIT_MS = 90_000;
const JAVA_STARTUP_LIMIT_MS = 75_000;
const SQL_CODE_LIMIT = 20_000;
const SQL_EXECUTION_LIMIT_MS = 3_000;
const SQL_STARTUP_LIMIT_MS = 30_000;
const CATEGORY_CLIENT_CACHE_MS = 5 * 60 * 1_000;
const DEFAULT_RUNTIME_OUTPUT = "실행 버튼을 누르면 결과가 여기에 표시됩니다.";
const PYTHON_STARTER_CODE = `name = "Python"
print(f"안녕하세요, {name}!")

for number in range(1, 4):
    print(f"{number}번째 실행")`;

function fileForRuntime(runtime: LessonRuntime): FileType {
  if (runtime === "python") return "python";
  if (runtime === "java") return "java";
  if (runtime === "sql") return "sql";
  return "html";
}

const CodeEditor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => <div className="editor-loading">편집기를 불러오는 중...</div>,
});

const EMPTY_CODE = { html: "", css: "", javascript: "" };

type CategoryRequestCacheEntry = {
  expiresAt: number;
  request: Promise<PublicCategoryLessons>;
};

const categoryRequestCache = new Map<string, CategoryRequestCacheEntry>();

function loadCategoryLessons(slug: string) {
  const now = Date.now();
  const cached = categoryRequestCache.get(slug);
  if (cached && cached.expiresAt > now) return cached.request;
  if (cached) categoryRequestCache.delete(slug);

  const request = fetch(`/api/learning/categories/${encodeURIComponent(slug)}`, {
    headers: { Accept: "application/json" },
  }).then(async (response) => {
    if (!response.ok) throw new Error(`강좌 요청 실패 (${response.status})`);
    return response.json() as Promise<PublicCategoryLessons>;
  });
  categoryRequestCache.set(slug, { expiresAt: now + CATEGORY_CLIENT_CACHE_MS, request });
  void request.catch(() => {
    if (categoryRequestCache.get(slug)?.request === request) categoryRequestCache.delete(slug);
  });
  return request;
}

export function LearningStudio({ categories }: { categories: PublicCategory[] }) {
  const router = useRouter();
  const learningTracks = categories.map((category) => category.name);
  const firstTrack = learningTracks[0] ?? "HTML";
  const firstRuntime = categories[0]?.runtimeType ?? inferLessonRuntime(firstTrack);
  const [lessonsByTrack, setLessonsByTrack] = useState<Record<string, Lesson[]>>({});
  const lessonsByTrackRef = useRef<Record<string, Lesson[]>>({});
  const [lessonId, setLessonId] = useState("");
  const [activeTrack, setActiveTrack] = useState(firstTrack);
  const [displayTrack, setDisplayTrack] = useState(firstTrack);
  const [catalogState, setCatalogState] = useState<"loading" | "ready" | "error">("loading");
  const [pendingTrack, setPendingTrack] = useState<string | null>(null);
  const [pendingIndicatorVisible, setPendingIndicatorVisible] = useState(false);
  const [trackLoadError, setTrackLoadError] = useState<{ track: string } | null>(null);
  const [reloadRequest, setReloadRequest] = useState(0);
  const activeTrackRef = useRef(firstTrack);
  const displayTrackRef = useRef(firstTrack);
  const trackLessons = lessonsByTrack[displayTrack] ?? [];
  const lesson = trackLessons.find((item) => item.id === lessonId) ?? trackLessons[0];
  const groups = Array.from(new Set(trackLessons.map((item) => item.group)));
  const [activeFile, setActiveFile] = useState<FileType>(fileForRuntime(firstRuntime));
  const [code, setCode] = useState(EMPTY_CODE);
  const [preview, setPreview] = useState(EMPTY_CODE);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [compactLayout, setCompactLayout] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [runtimeOutput, setRuntimeOutput] = useState(DEFAULT_RUNTIME_OUTPUT);
  const [runtimeState, setRuntimeState] = useState<"idle" | "loading" | "running">("idle");
  const pythonWorkerRef = useRef<Worker | null>(null);
  const javaWorkerRef = useRef<Worker | null>(null);
  const sqlWorkerRef = useRef<Worker | null>(null);
  const javaReadyRef = useRef(false);
  const runtimeExecutionIdRef = useRef(0);
  const lessonMenuRef = useRef<HTMLButtonElement>(null);
  const sidebarCloseRef = useRef<HTMLButtonElement>(null);
  const sidebarScrollRef = useRef<HTMLDivElement>(null);
  const lessonIndex = lesson ? trackLessons.findIndex((item) => item.id === lesson.id) : -1;
  const runtimeType = categories.find((category) => category.name === displayTrack)?.runtimeType ?? inferLessonRuntime(displayTrack);
  const pythonRuntime = runtimeType === "python";
  const javaRuntime = runtimeType === "java";
  const sqlRuntime = runtimeType === "sql";
  const frameworkTrack = isFrameworkTrack(displayTrack) ? displayTrack : null;
  const frameworkFile = frameworkTrack ? frameworkSourceMeta(frameworkTrack, code.javascript).file : "source";
  const lessonPoints = frameworkTrack && lesson
    ? lesson.points.map((point) => point.startsWith("편집기의 ") ? `${lesson.title} 코드와 브라우저용 결과를 나란히 확인합니다.` : point)
    : lesson?.points ?? [];
  const executableRuntime = pythonRuntime || javaRuntime || sqlRuntime;
  const showLab = catalogState === "ready" && runtimeType !== "none" && (trackLessons.length > 0 || pythonRuntime);
  const webPreviewDocument = useMemo(() => {
    const javascript = JSON.stringify(preview.javascript).replace(/</g, "\\u003c");
    const needsButtonFeedback = preview.javascript.trim().length === 0;
    return `<!doctype html><html><head><meta charset="utf-8"><style>${preview.css}</style></head><body>${preview.html}<script>
      const reportRuntimeError = (reason) => {
        const error = reason instanceof Error ? reason : new Error(String(reason));
        let panel = document.querySelector("[data-runtime-error]");
        if (!panel) {
          panel = document.createElement("pre");
          panel.dataset.runtimeError = "true";
          panel.style.cssText = "margin:16px;padding:14px;white-space:pre-wrap;color:#8b1e18;background:#fff0ee;border:1px solid #e6b8b3;border-radius:6px;font:12px/1.6 ui-monospace,monospace";
          document.body.append(panel);
        }
        panel.textContent = "JavaScript 오류\\n" + error.name + ": " + error.message;
      };
      addEventListener("error", (event) => reportRuntimeError(event.error ?? event.message));
      addEventListener("unhandledrejection", (event) => reportRuntimeError(event.reason));
      if (${needsButtonFeedback}) {
        document.addEventListener("click", (event) => {
          const button = event.target instanceof Element ? event.target.closest("button") : null;
          if (!button) return;
          if (button.type === "submit") event.preventDefault();
          let feedback = document.querySelector("[data-button-feedback]");
          if (!feedback) {
            feedback = document.createElement("p");
            feedback.dataset.buttonFeedback = "true";
            feedback.setAttribute("role", "status");
            feedback.style.cssText = "margin:14px 0 0;padding:10px 12px;color:#176b45;background:#e8f3ed;border-left:3px solid #176b45;font:14px/1.5 system-ui,sans-serif";
            (button.closest("main,article,section,form") ?? document.body).append(feedback);
          }
          feedback.textContent = "‘" + button.textContent.trim() + "’ 버튼을 눌렀습니다.";
        });
      }
      try { new Function(${javascript})(); } catch (error) { reportRuntimeError(error); }
    <\/script></body></html>`;
  }, [preview]);

  useEffect(() => {
    function refreshWhenCatalogChanges(event: StorageEvent) {
      if (event.key === CATALOG_UPDATED_STORAGE_KEY) {
        categoryRequestCache.clear();
        lessonsByTrackRef.current = {};
        setLessonsByTrack({});
        setReloadRequest((request) => request + 1);
        router.refresh();
      }
    }
    window.addEventListener("storage", refreshWhenCatalogChanges);
    return () => window.removeEventListener("storage", refreshWhenCatalogChanges);
  }, [router]);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 1199px)");
    const updateLayout = () => setCompactLayout(media.matches);
    updateLayout();
    media.addEventListener("change", updateLayout);
    return () => media.removeEventListener("change", updateLayout);
  }, []);

  useEffect(() => {
    if (!compactLayout || !sidebarOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    sidebarCloseRef.current?.focus();
    const closeOnEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setSidebarOpen(false);
        lessonMenuRef.current?.focus();
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [compactLayout, sidebarOpen]);

  useEffect(() => {
    if (!pendingTrack) return;
    const timer = window.setTimeout(() => setPendingIndicatorVisible(true), 160);
    return () => window.clearTimeout(timer);
  }, [pendingTrack]);

  const cancelRuntime = useCallback(() => {
    runtimeExecutionIdRef.current += 1;
    pythonWorkerRef.current?.terminate();
    javaWorkerRef.current?.terminate();
    sqlWorkerRef.current?.terminate();
    pythonWorkerRef.current = null;
    javaWorkerRef.current = null;
    sqlWorkerRef.current = null;
    javaReadyRef.current = false;
    setRuntimeState("idle");
  }, []);

  useEffect(() => {
    const category = categories.find((item) => item.name === activeTrack);
    if (!category) return;
    const cached = lessonsByTrackRef.current[activeTrack];
    if (!cached && displayTrackRef.current === activeTrack) setCatalogState("loading");

    let cancelled = false;
    void loadCategoryLessons(category.slug)
      .then((result) => {
        if (cancelled) return;
        lessonsByTrackRef.current = { ...lessonsByTrackRef.current, [activeTrack]: result.lessons };
        setLessonsByTrack(lessonsByTrackRef.current);
        if (activeTrackRef.current !== activeTrack) return;
        if (cached) {
          setPendingTrack(null);
          setCatalogState("ready");
          return;
        }
        const first = result.lessons[0];
        if (first) {
          const nextCode = { html: first.html, css: first.css, javascript: first.javascript };
          setLessonId(first.id);
          setCode(nextCode);
          setPreview(nextCode);
          setActiveFile(isFrameworkTrack(first.track) ? "javascript" : fileForRuntime(category.runtimeType));
        } else if (category.runtimeType === "python") {
          const starter = { html: "", css: "", javascript: PYTHON_STARTER_CODE };
          setLessonId("");
          setCode(starter);
          setPreview(starter);
          setActiveFile("python");
        } else {
          setLessonId("");
          setCode(EMPTY_CODE);
          setPreview(EMPTY_CODE);
          setActiveFile(fileForRuntime(category.runtimeType));
        }
        displayTrackRef.current = activeTrack;
        setDisplayTrack(activeTrack);
        setPendingTrack(null);
        setTrackLoadError(null);
        setRuntimeOutput(DEFAULT_RUNTIME_OUTPUT);
        setCatalogState("ready");
      })
      .catch((error: unknown) => {
        if (cancelled || activeTrackRef.current !== activeTrack) return;
        console.error(error);
        if (!cached && displayTrackRef.current !== activeTrack && lessonsByTrackRef.current[displayTrackRef.current]) {
          const previousTrack = displayTrackRef.current;
          activeTrackRef.current = previousTrack;
          setActiveTrack(previousTrack);
          setPendingTrack(null);
          setTrackLoadError({ track: activeTrack });
          setCatalogState("ready");
          return;
        }
        if (!cached) setCatalogState("error");
      });

    return () => {
      cancelled = true;
    };
  }, [activeTrack, categories, reloadRequest]);

  useEffect(() => () => {
    runtimeExecutionIdRef.current += 1;
    pythonWorkerRef.current?.terminate();
    javaWorkerRef.current?.terminate();
    sqlWorkerRef.current?.terminate();
  }, []);

  function activateLesson(next: Lesson, focusContent = false) {
    cancelRuntime();
    const nextCode = { html: next.html, css: next.css, javascript: next.javascript };
    const nextRuntime = categories.find((category) => category.name === next.track)?.runtimeType ?? inferLessonRuntime(next.track);
    setLessonId(next.id);
    setCode(nextCode);
    setPreview(nextCode);
    setActiveFile(isFrameworkTrack(next.track) ? "javascript" : fileForRuntime(nextRuntime));
    setRuntimeOutput(DEFAULT_RUNTIME_OUTPUT);
    setSidebarOpen(false);
    if (focusContent) {
      window.requestAnimationFrame(() => {
        const content = document.getElementById("lesson-main");
        if (!content) return;

        if (compactLayout) {
          window.scrollTo({ top: 0, behavior: "auto" });
          content.focus({ preventScroll: true });
          return;
        }

        content.scrollTo({ top: 0, behavior: "auto" });
      });
    }
  }
  function selectLesson(id: string) {
    const next = trackLessons.find((item) => item.id === id);
    if (next) activateLesson(next, true);
  }
  function selectTrack(track: string) {
    if (track === activeTrack) return;
    cancelRuntime();
    setPendingIndicatorVisible(false);
    activeTrackRef.current = track;
    setActiveTrack(track);
    sidebarScrollRef.current?.scrollTo({ top: 0 });
    const cachedLessons = lessonsByTrackRef.current[track];
    if (cachedLessons) {
      setCatalogState("ready");
      displayTrackRef.current = track;
      setDisplayTrack(track);
      setPendingTrack(null);
      setTrackLoadError(null);
      const first = cachedLessons[0];
      if (first) {
        activateLesson(first);
      } else {
        const nextRuntime = categories.find((category) => category.name === track)?.runtimeType ?? inferLessonRuntime(track);
        const starter = nextRuntime === "python" ? { html: "", css: "", javascript: PYTHON_STARTER_CODE } : EMPTY_CODE;
        setLessonId("");
        setCode(starter);
        setPreview(starter);
        setActiveFile(fileForRuntime(nextRuntime));
        setRuntimeOutput(DEFAULT_RUNTIME_OUTPUT);
        setSidebarOpen(false);
      }
      return;
    }

    if (catalogState === "ready") setPendingTrack(track);
    setTrackLoadError(null);
    setSidebarOpen(false);
  }
  function reset() {
    const initial = pythonRuntime && trackLessons.length === 0
      ? { html: "", css: "", javascript: PYTHON_STARTER_CODE }
      : lesson
        ? { html: lesson.html, css: lesson.css, javascript: lesson.javascript }
        : EMPTY_CODE;
    setCode(initial);
    setPreview(initial);
    setRuntimeOutput(DEFAULT_RUNTIME_OUTPUT);
  }

  function runPython(source: string) {
    if (runtimeState !== "idle") return;
    if (source.length > PYTHON_CODE_LIMIT) {
      setRuntimeOutput(`코드는 ${PYTHON_CODE_LIMIT.toLocaleString()}자까지 실행할 수 있습니다.`);
      return;
    }

    const executionId = ++runtimeExecutionIdRef.current;
    setRuntimeState("loading");
    setRuntimeOutput("Python 실행 환경을 준비하고 있습니다. 첫 실행은 잠시 걸릴 수 있습니다.");
    const worker = new Worker("/python-runner.worker.mjs", { type: "module" });
    pythonWorkerRef.current = worker;
    let executionTimer: number | undefined;
    const startupTimer = window.setTimeout(() => finish("Python 실행 환경을 불러오지 못했습니다. 네트워크 상태를 확인해주세요."), PYTHON_STARTUP_LIMIT_MS);

    function finish(message?: string) {
      window.clearTimeout(startupTimer);
      if (executionTimer) window.clearTimeout(executionTimer);
      worker.terminate();
      if (pythonWorkerRef.current === worker) pythonWorkerRef.current = null;
      if (executionId !== runtimeExecutionIdRef.current) return;
      if (message) setRuntimeOutput(message);
      window.setTimeout(() => setRuntimeState("idle"), 450);
    }

    worker.addEventListener("message", (event: MessageEvent<{ type?: string; output?: string; error?: string }>) => {
      if (executionId !== runtimeExecutionIdRef.current) return;
      if (event.data.type === "ready") {
        window.clearTimeout(startupTimer);
        setRuntimeState("running");
        setRuntimeOutput("코드를 실행하고 있습니다...");
        executionTimer = window.setTimeout(() => finish("실행 시간이 3초를 초과해 안전하게 중단했습니다. 무한 반복이나 너무 큰 작업이 없는지 확인해주세요."), PYTHON_EXECUTION_LIMIT_MS);
        worker.postMessage({ type: "run", code: source });
        return;
      }
      if (event.data.type === "load-error") {
        finish(`Python 실행 환경 오류\n${event.data.error ?? "알 수 없는 오류"}`);
        return;
      }
      if (event.data.type === "result") {
        const result = [event.data.output, event.data.error].filter(Boolean).join("\n");
        finish(result || "(출력 없음)");
      }
    });
    worker.addEventListener("error", (event) => finish(`Python 실행기 오류\n${event.message || "실행 환경을 시작하지 못했습니다."}`));
  }

  function runJava(source: string) {
    if (runtimeState !== "idle") return;
    if (source.length > JAVA_CODE_LIMIT) {
      setRuntimeOutput(`코드는 ${JAVA_CODE_LIMIT.toLocaleString()}자까지 실행할 수 있습니다.`);
      return;
    }
    const runId = ++runtimeExecutionIdRef.current;
    let worker = javaWorkerRef.current;
    let timer: number | undefined;

    function stopWorker(message: string) {
      if (timer) window.clearTimeout(timer);
      worker?.terminate();
      if (runId !== runtimeExecutionIdRef.current) return;
      if (javaWorkerRef.current === worker) javaWorkerRef.current = null;
      javaReadyRef.current = false;
      setRuntimeOutput(message);
      window.setTimeout(() => setRuntimeState("idle"), 450);
    }

    function startCompile() {
      if (!worker || runId !== runtimeExecutionIdRef.current) return;
      setRuntimeState("running");
      setRuntimeOutput("Java 코드를 컴파일하고 있습니다...");
      timer = window.setTimeout(
        () => stopWorker("컴파일 시간이 제한을 초과해 실행기를 중단했습니다. 코드의 크기와 복잡도를 확인해주세요."),
        JAVA_COMPILE_LIMIT_MS,
      );
      worker.postMessage({ type: "run-java", runId, source });
    }

    if (!worker) {
      setRuntimeState("loading");
      setRuntimeOutput("브라우저 Java 실행 환경을 준비하고 있습니다. 첫 실행은 잠시 걸릴 수 있습니다.");
      worker = new Worker("/java-runner.worker.js");
      javaWorkerRef.current = worker;
      javaReadyRef.current = false;
      timer = window.setTimeout(
        () => stopWorker("Java 실행 환경을 불러오지 못했습니다. 네트워크 상태를 확인해주세요."),
        JAVA_STARTUP_LIMIT_MS,
      );

      worker.addEventListener("message", (event: MessageEvent<{ type?: string; runId?: number; output?: string; error?: string }>) => {
        if (runId !== runtimeExecutionIdRef.current) return;
        const message = event.data;
        if (message.type === "java-ready") {
          if (timer) window.clearTimeout(timer);
          javaReadyRef.current = true;
          startCompile();
          return;
        }
        if (message.type === "java-load-error") {
          stopWorker(`Java 실행 환경 오류\n${message.error ?? "알 수 없는 오류"}`);
          return;
        }
        if (message.type === "java-output-limit") {
          stopWorker("출력이 64KB를 초과해 안전하게 중단했습니다. 반복 출력이 없는지 확인해주세요.");
          return;
        }
        if (message.runId !== runId) return;
        if (message.type === "java-compiling") {
          setRuntimeOutput("Java 코드를 컴파일하고 있습니다...");
          return;
        }
        if (message.type === "java-executing") {
          if (timer) window.clearTimeout(timer);
          setRuntimeOutput("Java 프로그램을 실행하고 있습니다...");
          timer = window.setTimeout(
            () => stopWorker("실행 시간이 3초를 초과해 안전하게 중단했습니다. 무한 반복이나 너무 큰 작업이 없는지 확인해주세요."),
            JAVA_EXECUTION_LIMIT_MS,
          );
          return;
        }
        if (message.type === "java-result" || message.type === "java-error") {
          stopWorker(message.output || (message.error ? `Java 실행 오류\n${message.error}` : "(출력 없음)"));
        }
      });
      worker.addEventListener("error", (event) => stopWorker(`Java 실행기 오류\n${event.message || "실행 환경을 시작하지 못했습니다."}`));
      return;
    }

    if (javaReadyRef.current) startCompile();
  }

  function runSql(source: string) {
    if (runtimeState !== "idle") return;
    if (source.length > SQL_CODE_LIMIT) {
      setRuntimeOutput(`SQL은 ${SQL_CODE_LIMIT.toLocaleString()}자까지 실행할 수 있습니다.`);
      return;
    }
    const executionId = ++runtimeExecutionIdRef.current;
    setRuntimeState("loading");
    setRuntimeOutput("SQLite WebAssembly 실행 환경을 준비하고 있습니다...");
    const worker = new Worker("/sql-runner.worker.js");
    sqlWorkerRef.current = worker;
    let executionTimer: number | undefined;
    const startupTimer = window.setTimeout(() => finish("SQL 실행 환경을 불러오지 못했습니다. 네트워크 상태를 확인해주세요."), SQL_STARTUP_LIMIT_MS);

    function finish(message: string) {
      window.clearTimeout(startupTimer);
      if (executionTimer) window.clearTimeout(executionTimer);
      worker.terminate();
      if (sqlWorkerRef.current === worker) sqlWorkerRef.current = null;
      if (executionId !== runtimeExecutionIdRef.current) return;
      setRuntimeOutput(message);
      window.setTimeout(() => setRuntimeState("idle"), 450);
    }

    worker.addEventListener("message", (event: MessageEvent<{ type?: string; output?: string; error?: string }>) => {
      if (executionId !== runtimeExecutionIdRef.current) return;
      if (event.data.type === "ready") {
        window.clearTimeout(startupTimer);
        setRuntimeState("running");
        setRuntimeOutput("SQL을 실행하고 있습니다...");
        executionTimer = window.setTimeout(() => finish("실행 시간이 3초를 초과해 안전하게 중단했습니다. 과도한 재귀나 대량 연산이 없는지 확인해주세요."), SQL_EXECUTION_LIMIT_MS);
        worker.postMessage({ type: "run", code: source });
        return;
      }
      if (event.data.type === "load-error") {
        finish(`SQL 실행 환경 오류\n${event.data.error ?? "알 수 없는 오류"}`);
        return;
      }
      if (event.data.type === "result") finish(event.data.error ? `SQL 오류\n${event.data.error}` : event.data.output || "(결과 없음)");
    });
    worker.addEventListener("error", (event) => finish(`SQL 실행기 오류\n${event.message || "실행 환경을 시작하지 못했습니다."}`));
  }

  function runCode() {
    if (pythonRuntime) runPython(code.javascript);
    else if (javaRuntime) runJava(code.javascript);
    else if (sqlRuntime) runSql(code.javascript);
    else setPreview(code);
  }

  return <div className="app-shell">
    <a className="skip-link" href="#lesson-main">본문으로 바로가기</a>
    <SiteHeader active="learn"/>
    <nav className="learn-track-bar" aria-label="학습 주제">
      {learningTracks.map((track) => <button key={track} className={activeTrack === track ? "active" : ""} aria-pressed={activeTrack === track} onClick={() => selectTrack(track)}>{track}</button>)}
    </nav>
    <div className="lesson-mobile-bar"><button ref={lessonMenuRef} className="lesson-menu-button" aria-expanded={sidebarOpen} aria-controls="lesson-sidebar" onClick={() => setSidebarOpen(true)}><Menu aria-hidden="true" size={18}/>강좌 목록</button><b>{catalogState === "loading" ? `${activeTrack} 준비 중` : pythonRuntime && trackLessons.length === 0 ? "Python 실습실" : lesson?.title ?? displayTrack}</b></div>
    <div className="workspace" aria-busy={catalogState === "loading" || Boolean(pendingTrack)}>
      {pendingTrack && <>
        <span className="sr-only" role="status" aria-live="polite">{pendingTrack} 강좌를 준비하는 동안 현재 강좌를 유지합니다.</span>
        <div className={`lesson-transition-layer ${pendingIndicatorVisible ? "visible" : ""}`} aria-hidden="true"><div><span>{pendingTrack} 강좌 준비 중</span><i/></div></div>
      </>}
      {trackLoadError && <div className="lesson-load-error" role="alert"><span>{trackLoadError.track} 강좌를 불러오지 못했습니다.</span><button type="button" onClick={() => selectTrack(trackLoadError.track)}>다시 시도</button><button type="button" aria-label="알림 닫기" onClick={() => setTrackLoadError(null)}><X aria-hidden="true" size={15}/></button></div>}
      <aside id="lesson-sidebar" className={`sidebar ${sidebarOpen ? "open" : ""}`} aria-label={`${displayTrack} 강좌 목록`} aria-hidden={compactLayout && !sidebarOpen ? true : undefined} inert={compactLayout && !sidebarOpen ? true : undefined}>
        <div className="sidebar-scroll" ref={sidebarScrollRef}>
          <div className="sidebar-heading"><div><small>학습 경로</small><h2>{catalogState === "loading" ? activeTrack : displayTrack}</h2></div><button ref={sidebarCloseRef} className="icon-button mobile-only" onClick={() => { setSidebarOpen(false); lessonMenuRef.current?.focus(); }} aria-label="강좌 목록 닫기"><X aria-hidden="true" size={19}/></button></div>
          {catalogState === "loading" && <div className="lesson-sidebar-skeleton" aria-hidden="true">{Array.from({ length: 8 }, (_, index) => <span className="loading-block" key={index}/>)}</div>}
          {catalogState === "error" && <div className="track-empty lesson-fetch-state" role="alert"><b>강좌를 불러오지 못했습니다</b><p>잠시 후 다시 시도해주세요.</p><button type="button" onClick={() => setReloadRequest((request) => request + 1)}>다시 시도</button></div>}
          {catalogState === "ready" && trackLessons.length === 0 && <div className="track-empty"><b>{displayTrack}</b><p>{pythonRuntime ? "관리자에서 강좌를 추가하면 이곳에 학습 순서가 표시됩니다." : "강좌와 실행 환경을 추가할 예정입니다."}</p></div>}
          {groups.map((group) => <section className="lesson-group" key={group}>
            <div className="group-title"><span className={`language-dot ${displayTrack.toLowerCase()}`}/>{group}<ChevronDown size={15}/></div>
            {trackLessons.filter((item) => item.group === group).map((item, index) => <button className={`lesson-link ${item.id === lessonId ? "selected" : ""}`} aria-pressed={item.id === lessonId} key={item.id} onClick={() => selectLesson(item.id)}><span>{index + 1}</span>{item.title}{item.id === lessonId && <Check aria-hidden="true" size={15}/>}</button>)}
          </section>)}
        </div>
        <div className="progress"><div><span>{displayTrack} 진도</span><b>{trackLessons.length ? `${Math.max(1, trackLessons.findIndex((item) => item.id === lessonId) + 1)} / ${trackLessons.length}` : "0 / 0"}</b></div><div className="progress-track" role="progressbar" aria-label={`${displayTrack} 강좌 진도`} aria-valuemin={0} aria-valuemax={trackLessons.length} aria-valuenow={trackLessons.length ? Math.max(1, trackLessons.findIndex((item) => item.id === lessonId) + 1) : 0}><i style={{width: trackLessons.length ? `${((trackLessons.findIndex((item) => item.id === lessonId) + 1) / trackLessons.length) * 100}%` : "0%"}}/></div></div>
      </aside>
      {sidebarOpen && <button className="backdrop" onClick={() => { setSidebarOpen(false); lessonMenuRef.current?.focus(); }} aria-label="강좌 목록 닫기"/>}
      {catalogState === "loading" ? <main className="lesson-content lesson-catalog-skeleton" id="lesson-main" tabIndex={-1}><span className="sr-only" role="status">{activeTrack} 첫 강좌를 불러오는 중입니다.</span><div className="loading-block loading-reading-label"/><div className="loading-block loading-reading-title"/><div className="loading-block loading-reading-copy"/><div className="loading-block loading-reading-copy short"/><div className="loading-block loading-reading-panel"/></main> : catalogState === "error" ? <main className="lesson-content lesson-fetch-main" id="lesson-main" tabIndex={-1}><BookOpen aria-hidden="true" size={24}/><small>{activeTrack}</small><h1>강좌를 불러오지 못했습니다</h1><p>네트워크 상태를 확인한 뒤 다시 시도해주세요.</p><button type="button" onClick={() => setReloadRequest((request) => request + 1)}>다시 시도</button></main> : trackLessons.length > 0 && lesson ? <main className="lesson-content" id="lesson-main" tabIndex={-1}>
        <div className="breadcrumb"><BookOpen size={15}/> {lesson.track} <span>/</span> {lesson.group}</div>
        <div className="lesson-number">LESSON {String(Math.max(1, lessonIndex + 1)).padStart(2, "0")}</div>
        <h1>{lesson.title}</h1><p className="lesson-description">{lesson.description}</p>
        <section className="lesson-reading"><h2>개념 이해하기</h2><p>{lesson.explanation}</p>{lesson.details.map((detail) => <p key={detail}>{detail}</p>)}</section>
        <div className="concept-box"><b>이번 강좌에서</b>{lessonPoints.map((point) => <div key={point}><Check size={16}/>{point}</div>)}</div>
        <div className="lesson-warning"><b>처음에 자주 헷갈리는 부분</b><p>{lesson.mistake}</p></div>
        <div className="tip"><Code2 size={18}/><p><b>{frameworkTrack ? "로컬 프로젝트에서 확인해보세요" : "직접 바꿔보세요"}</b>{lesson.practice}</p></div>
        {lesson.databaseId&&<button className="lesson-report-button" onClick={()=>setReportOpen(true)}><MessageSquareWarning size={15}/>설명이나 예제에 문제가 있나요? 정정 제보</button>}
        <div className="lesson-footer">
          <button disabled={lessonIndex <= 0} onClick={() => lessonIndex > 0 && selectLesson(trackLessons[lessonIndex - 1].id)}><ArrowLeft size={16}/><span><small>이전 강좌</small>{lessonIndex > 0 ? trackLessons[lessonIndex - 1].title : "처음입니다"}</span></button>
          <button disabled={lessonIndex < 0 || lessonIndex >= trackLessons.length - 1} onClick={() => lessonIndex >= 0 && lessonIndex < trackLessons.length - 1 && selectLesson(trackLessons[lessonIndex + 1].id)}><span><small>다음 강좌</small>{lessonIndex >= 0 && lessonIndex < trackLessons.length - 1 ? trackLessons[lessonIndex + 1].title : "완료"}</span><ArrowRight size={16}/></button>
        </div>
      </main> : <main className={`lesson-content track-empty-main ${pythonRuntime ? "with-lab" : ""}`} id="lesson-main" tabIndex={-1}><BookOpen aria-hidden="true" size={24}/><small>{displayTrack}</small><h1>{pythonRuntime ? "Python을 바로 실행해보세요" : "강좌를 준비하고 있습니다"}</h1><p>{pythonRuntime ? "오른쪽 실습실에서 코드를 바꾸고 실행 결과를 확인할 수 있습니다." : "관리자 화면에서 섹션과 공개 강좌를 추가하면 이곳에 바로 표시됩니다."}</p></main>}
      {catalogState === "loading" ? <section className="lab lesson-lab-skeleton" aria-hidden="true"><div className="loading-block loading-lab-toolbar"/><div className="loading-block loading-editor"/><div className="loading-block loading-result"/></section> : showLab && (frameworkTrack ? <section className="lab framework-static-lab" aria-label={`${displayTrack} 코드와 예제 결과`}>
        <div className="lab-toolbar"><div><Code2 size={15}/>{frameworkFile}</div><span className="static-preview-badge">브라우저용 예제 결과</span></div>
        <StaticCodeBlock source={code.javascript} label={`${displayTrack} 예제 코드`}/>
        <div className="preview-heading"><span>결과</span><span className="preview-status"><i/> 설치와 빌드 없이 바로 표시</span></div>
        <iframe className="preview-frame framework-static-preview" title={`${displayTrack} 정적 결과`} sandbox="allow-scripts" srcDoc={frameworkPreviewDocument(frameworkTrack, code.javascript, lesson?.title ?? displayTrack, lesson?.description ?? "", code.html)}/>
      </section> : <section className="lab" aria-label="코드 실습실">
        <div className="lab-toolbar"><div><span className="live-dot"/>실습실</div><div className="lab-actions"><button className="icon-text-button" onClick={reset} disabled={runtimeState !== "idle"}><RotateCcw size={16}/>초기화</button><button className="run-button" onClick={runCode} disabled={runtimeState !== "idle"}><Play size={16} fill="currentColor"/>{runtimeState === "loading" ? "준비 중" : runtimeState === "running" ? "실행 중" : "실행"}</button></div></div>
        <div className="file-tabs" role="tablist" aria-label="편집할 파일">{(pythonRuntime ? ["python"] as FileType[] : javaRuntime ? ["java"] as FileType[] : sqlRuntime ? ["sql"] as FileType[] : ["html", "css", "javascript"] as FileType[]).map((file) => <button id={`file-tab-${file}`} role="tab" aria-selected={activeFile === file} aria-controls="code-editor-panel" tabIndex={activeFile === file ? 0 : -1} key={file} className={activeFile === file ? "active" : ""} onClick={() => setActiveFile(file)}>{file === "javascript" ? "JavaScript" : file.toUpperCase()}</button>)}</div>
        <div id="code-editor-panel" className="editor-wrap" role="tabpanel" aria-labelledby={`file-tab-${activeFile}`}><CodeEditor height="100%" language={activeFile} value={activeFile === "python" || activeFile === "java" || activeFile === "sql" ? code.javascript : code[activeFile]} onChange={(value) => { const key = activeFile === "python" || activeFile === "java" || activeFile === "sql" ? "javascript" : activeFile; setCode((current) => ({...current, [key]: value ?? ""})); }} theme="vs-dark" options={{ minimap: { enabled: false }, fontSize: 14, lineHeight: 23, padding: { top: 16 }, scrollBeyondLastLine: false, tabSize: 2, insertSpaces: true, detectIndentation: false, autoIndent: "full", formatOnPaste: true, formatOnType: true, automaticLayout: true }}/></div>
        <div className="preview-heading"><span>실행 결과</span><span className="preview-status"><i/> {pythonRuntime ? "격리된 Python 환경" : javaRuntime ? <>브라우저 Java 8 · <a href="https://cheerpj.com/" target="_blank" rel="noreferrer">CheerpJ</a></> : sqlRuntime ? "브라우저 SQLite WebAssembly" : "안전한 브라우저 환경"}</span></div>
        {executableRuntime ? <pre className={`python-output ${runtimeState !== "idle" ? "running" : ""}`} aria-live="polite">{runtimeOutput}</pre> : <iframe className="preview-frame" title="코드 실행 결과" sandbox="allow-scripts" srcDoc={webPreviewDocument}/>} 
      </section>)}
    </div>
    {reportOpen&&lesson?.databaseId&&<LessonReportDialog lessonId={lesson.databaseId} lessonTitle={lesson.title} onClose={()=>setReportOpen(false)}/>}
  </div>;
}
