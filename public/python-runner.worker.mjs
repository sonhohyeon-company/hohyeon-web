import { loadPyodide } from "https://cdn.jsdelivr.net/pyodide/v314.0.2/full/pyodide.mjs";

const MAX_OUTPUT = 64 * 1024;
const MAX_CODE = 20_000;
const send = self.postMessage.bind(self);

function disableNetworkAndWorkerControls() {
  for (const name of ["fetch", "XMLHttpRequest", "WebSocket", "EventSource", "importScripts", "close", "postMessage"]) {
    try {
      Object.defineProperty(self, name, { value: undefined, configurable: false, writable: false });
    } catch {}
  }
}

try {
  const pyodide = await loadPyodide({ indexURL: "https://cdn.jsdelivr.net/pyodide/v314.0.2/full/" });
  disableNetworkAndWorkerControls();
  send({ type: "ready" });

  self.addEventListener("message", (event) => {
    if (event.data?.type !== "run" || typeof event.data.code !== "string") return;
    if (event.data.code.length > MAX_CODE) {
      send({ type: "result", error: `코드는 ${MAX_CODE.toLocaleString()}자까지 실행할 수 있습니다.` });
      return;
    }
    let output = "";
    let truncated = false;
    const append = (value) => {
      if (truncated) return;
      const next = String(value);
      const remaining = MAX_OUTPUT - output.length;
      if (next.length > remaining) {
        output += next.slice(0, Math.max(0, remaining));
        truncated = true;
      } else {
        output += next;
      }
    };

    pyodide.setStdout({ batched: (value) => append(`${value}\n`) });
    pyodide.setStderr({ batched: (value) => append(`${value}\n`) });
    const globals = pyodide.globals.get("dict")();
    globals.set("__name__", "__main__");

    try {
      pyodide.runPython(event.data.code, { globals });
      if (truncated) output += "\n\n[출력이 64KB를 넘어 중단되었습니다.]";
      send({ type: "result", output: output || "(출력 없음)" });
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      send({ type: "result", output, error: message.slice(0, 12_000) });
    } finally {
      globals.destroy();
    }
  });
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  send({ type: "load-error", error: message.slice(0, 2_000) });
}
