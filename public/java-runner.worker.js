const SOURCE_LIMIT = 20_000;
const OUTPUT_LIMIT = 65_536;
const encoder = new TextEncoder();
const output = [];
let outputLength = 0;
let busy = false;
let outputLimitReported = false;

const browserLog = console.log.bind(console);
const browserWarn = console.warn.bind(console);
const browserError = console.error.bind(console);
const browserFetch = fetch.bind(self);
const BrowserXMLHttpRequest = self.XMLHttpRequest;
const BrowserWebSocket = self.WebSocket;

function isAllowedRuntimeUrl(value) {
  const url = new URL(String(value), self.location.href);
  return url.hostname === "cjrtnc.leaningtech.com"
    || (url.origin === self.location.origin && url.pathname === "/tools.jar");
}

self.fetch = (input, init) => {
  const url = input instanceof Request ? input.url : input;
  if (!isAllowedRuntimeUrl(url)) return Promise.reject(new Error("웹 실습에서는 네트워크 요청을 사용할 수 없습니다."));
  return browserFetch(input, { ...init, credentials: "omit" });
};

if (BrowserXMLHttpRequest) {
  self.XMLHttpRequest = class extends BrowserXMLHttpRequest {
    open(method, url, ...rest) {
      if (!isAllowedRuntimeUrl(url)) throw new Error("웹 실습에서는 네트워크 요청을 사용할 수 없습니다.");
      return super.open(method, url, ...rest);
    }
  };
}

if (BrowserWebSocket) {
  self.WebSocket = class extends BrowserWebSocket {
    constructor(url, protocols) {
      if (!isAllowedRuntimeUrl(url)) throw new Error("웹 실습에서는 네트워크 요청을 사용할 수 없습니다.");
      if (protocols === undefined) super(url);
      else super(url, protocols);
    }
  };
}

function appendOutput(values) {
  const line = values.map((value) => typeof value === "string" ? value : String(value)).join(" ");
  output.push(line);
  outputLength += line.length + 1;
  if (!outputLimitReported && outputLength > OUTPUT_LIMIT) {
    outputLimitReported = true;
    postMessage({ type: "java-output-limit" });
  }
}

console.log = (...values) => { appendOutput(values); browserLog(...values); };
console.warn = (...values) => { appendOutput(values); browserWarn(...values); };
console.error = (...values) => { appendOutput(values); browserError(...values); };

function resetOutput() {
  output.length = 0;
  outputLength = 0;
  outputLimitReported = false;
}

async function runJava(source, runId) {
  if (busy) return;
  if (typeof source !== "string" || source.length > SOURCE_LIMIT) {
    postMessage({ type: "java-error", runId, error: "코드는 20,000자까지 실행할 수 있습니다." });
    return;
  }

  busy = true;
  resetOutput();
  try {
    const classPath = "/app/tools.jar:/files/";
    cheerpOSAddStringFile("/str/Main.java", encoder.encode(source));
    postMessage({ type: "java-compiling", runId });
    const compileCode = await cheerpjRunMain(
      "com.sun.tools.javac.Main",
      classPath,
      "/str/Main.java",
      "-encoding",
      "UTF-8",
      "-d",
      "/files/",
      "-Xlint"
    );

    if (compileCode !== 0) {
      postMessage({ type: "java-result", runId, output: output.join("\n").trim() || `컴파일이 종료 코드 ${compileCode}로 실패했습니다.` });
      return;
    }

    postMessage({ type: "java-executing", runId });
    const exitCode = await cheerpjRunMain("Main", classPath);
    const result = output.join("\n").trim();
    postMessage({ type: "java-result", runId, output: result || (exitCode === 0 ? "(출력 없음)" : `프로그램이 종료 코드 ${exitCode}로 끝났습니다.`) });
  } catch (error) {
    postMessage({ type: "java-error", runId, error: error instanceof Error ? error.message : String(error) });
  } finally {
    busy = false;
  }
}

addEventListener("message", (event) => {
  if (event.data?.type === "run-java") void runJava(event.data.source, event.data.runId);
});

(async () => {
  try {
    importScripts("https://cjrtnc.leaningtech.com/4.3/loader.js");
    await cheerpjInit({ version: 8, status: "none", execCallback: () => {} });
    const compilerCheck = await fetch("/tools.jar", { headers: { Range: "bytes=0-15" } });
    if (!compilerCheck.ok) throw new Error("Java 컴파일러 파일을 불러오지 못했습니다.");
    resetOutput();
    postMessage({ type: "java-ready" });
  } catch (error) {
    postMessage({ type: "java-load-error", error: error instanceof Error ? error.message : String(error) });
  }
})();
