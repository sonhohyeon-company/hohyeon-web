const SQL_JS_BASE = "https://cdn.jsdelivr.net/npm/sql.js@1.14.1/dist/";
const MAX_CODE = 20_000;
const MAX_ROWS = 200;
const MAX_CELL_LENGTH = 2_000;
const send = self.postMessage.bind(self);

function textCell(value) {
  if (value === null) return "NULL";
  if (value instanceof Uint8Array) return `[BLOB ${value.byteLength} bytes]`;
  const text = String(value).replace(/\r?\n/g, " ↵ ");
  return text.length > MAX_CELL_LENGTH ? `${text.slice(0, MAX_CELL_LENGTH)}…` : text;
}

function formatTable(columns, values) {
  const rows = values.slice(0, MAX_ROWS).map((row) => row.map(textCell));
  const widths = columns.map((column, index) => Math.min(40, Math.max(
    String(column).length,
    ...rows.map((row) => (row[index] ?? "").length),
  )));
  const line = `+-${widths.map((width) => "-".repeat(width)).join("-+-")}-+`;
  const renderRow = (row) => `| ${row.map((cell, index) => String(cell ?? "").slice(0, widths[index]).padEnd(widths[index])).join(" | ")} |`;
  const output = [line, renderRow(columns), line, ...rows.map(renderRow), line, `${values.length}개 행`];
  if (values.length > MAX_ROWS) output.push(`처음 ${MAX_ROWS}개 행만 표시했습니다.`);
  return output.join("\n");
}

try {
  importScripts(`${SQL_JS_BASE}sql-wasm.js`);
  initSqlJs({ locateFile: (file) => `${SQL_JS_BASE}${file}` }).then((SQL) => {
    send({ type: "ready" });
    self.addEventListener("message", (event) => {
      if (event.data?.type !== "run" || typeof event.data.code !== "string") return;
      if (event.data.code.length > MAX_CODE) {
        send({ type: "result", error: `SQL은 ${MAX_CODE.toLocaleString()}자까지 실행할 수 있습니다.` });
        return;
      }
      const database = new SQL.Database();
      try {
        database.run("PRAGMA foreign_keys = ON");
        const resultSets = database.exec(event.data.code);
        const output = resultSets.length
          ? resultSets.map((result, index) => `${resultSets.length > 1 ? `[결과 ${index + 1}]\n` : ""}${formatTable(result.columns, result.values)}`).join("\n\n")
          : `실행 완료 · 변경된 행 ${database.getRowsModified()}개`;
        send({ type: "result", output });
      } catch (error) {
        send({ type: "result", error: error instanceof Error ? error.message.slice(0, 12_000) : String(error).slice(0, 12_000) });
      } finally {
        database.close();
      }
    });
  }).catch((error) => send({ type: "load-error", error: error instanceof Error ? error.message : String(error) }));
} catch (error) {
  send({ type: "load-error", error: error instanceof Error ? error.message : String(error) });
}
