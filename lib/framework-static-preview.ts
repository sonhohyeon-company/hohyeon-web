import type { FrameworkTrack } from "@/lib/framework-tracks";

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]!);
}

function visibleSourceText(source: string) {
  const values = [
    ...source.matchAll(/>([^<>{}\n][^<>{}]*)</g),
    ...source.matchAll(/(["'`])([^\n"'`]*[가-힣][^\n"'`]*)\1/g),
  ]
    .map((match) => (match[2] ?? match[1] ?? "").replace(/\\n/g, " ").replace(/\s+/g, " ").trim())
    .filter((value) => value.length >= 2 && value.length <= 100 && !value.startsWith("@"));
  return [...new Set(values)].slice(0, 6);
}

export function createFrameworkPreviewFragment(track: FrameworkTrack, source: string, title: string, description: string) {
  const texts = visibleSourceText(source);
  if (track === "NESTJS") {
    const payload = {
      statusCode: 200,
      lesson: title,
      result: texts[0] ?? "요청이 정상적으로 처리되었습니다.",
    };
    return `<main class="api-result"><div class="request"><span>GET</span><code>/</code><b>200 OK</b></div><pre>${escapeHtml(JSON.stringify(payload, null, 2))}</pre></main>`;
  }

  const heading = texts[0] ?? title;
  const body = texts.slice(1);
  return `<main class="framework-result"><span class="framework-label">${escapeHtml(track)}</span><h1>${escapeHtml(heading)}</h1>${body.map((text) => `<p>${escapeHtml(text)}</p>`).join("")}<small>${escapeHtml(description)}</small></main>`;
}

export function frameworkPreviewDocument(track: FrameworkTrack, source: string, title: string, description: string, previewHtml: string) {
  const content = previewHtml.trim() || createFrameworkPreviewFragment(track, source, title, description);
  return `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:;"><style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;padding:28px;background:#f4f7f5;color:#17231c;font:15px/1.65 system-ui,sans-serif}.framework-result,.api-result{width:min(680px,100%);margin:auto}.framework-label{display:inline-block;margin-bottom:18px;color:#176b45;font-size:12px;font-weight:800}.framework-result h1{margin:0 0 14px;font-size:28px;letter-spacing:0}.framework-result p{margin:9px 0}.framework-result small{display:block;margin-top:24px;padding-top:16px;border-top:1px solid #d6dfd9;color:#617067}.request{display:flex;align-items:center;gap:10px;margin-bottom:14px;padding:12px 14px;background:white;border:1px solid #d6dfd9}.request span{color:#176b45;font-weight:900}.request code{flex:1}.request b{font-size:12px}.api-result pre{margin:0;padding:20px;overflow:auto;background:#17231c;color:#dff5e8;font:13px/1.7 ui-monospace,monospace;white-space:pre-wrap}
</style></head><body>${content}</body></html>`;
}
