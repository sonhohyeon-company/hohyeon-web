// Local/CI preview only. Production uses deploy/nginx.conf, with no Node runtime.
import { createServer } from "node:http";
import { stat } from "node:fs/promises";
import { createReadStream } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = fileURLToPath(new URL("../out/", import.meta.url));
const port = Number(process.env.PORT || 3000);
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".json": "application/json",
};
const imageRoutes = new Set(["/icon", "/apple-icon", "/opengraph-image", "/twitter-image"]);
await stat(path.join(root, "index.html"));

const server = createServer(async (request, response) => {
  if (!["GET", "HEAD"].includes(request.method)) {
    response.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }
  try {
    const pathname = decodeURIComponent(
      new URL(request.url, "http://localhost").pathname,
    );
    // 약관 대표 주소는 브라우저 첫 언어가 영어면 영어판으로 (deploy/nginx.conf와 같은 규칙)
    if (/^\/legal\/[a-z0-9-]+\/(terms|privacy)$/.test(pathname) && /^\s*en/i.test(request.headers["accept-language"] || "")) {
      response.writeHead(302, { Location: `${pathname}/en`, Vary: "Accept-Language", "Cache-Control": "public, max-age=0, must-revalidate" }).end();
      return;
    }
    const relative = pathname === "/" ? "index.html" : pathname.slice(1);
    let filename = path.resolve(root, relative);
    if (!filename.startsWith(root) || relative.includes("\\")) {
      response.writeHead(400).end();
      return;
    }
    let statusCode = 200;
    let info;
    for (const candidate of [
      filename,
      `${filename}.html`,
      path.join(filename, "index.html"),
    ]) {
      const candidateInfo = await stat(candidate).catch(() => null);
      if (candidateInfo?.isFile()) {
        filename = candidate;
        info = candidateInfo;
        break;
      }
    }
    if (!info) {
      statusCode = 404;
      filename = path.join(root, "404.html");
      info = await stat(filename);
    }
    const etag = `"${info.size.toString(16)}-${Math.trunc(info.mtimeMs).toString(16)}"`;
    const headers = {
      "Content-Type":
        imageRoutes.has(pathname) && statusCode === 200
          ? "image/png"
          : types[path.extname(filename)] || "application/octet-stream",
      "Cache-Control":
        statusCode === 404
          ? "no-store"
          : pathname.startsWith("/_next/static/")
            ? "public, max-age=31536000, immutable"
            : pathname.startsWith("/images/")
              ? "public, max-age=31536000, immutable"
              : "public, max-age=0, must-revalidate",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy":
        "script-src 'self' https://static.cloudflareinsights.com; connect-src 'self' https://cloudflareinsights.com; img-src 'self' data:; object-src 'none'; base-uri 'self'",
      ETag: etag,
      Vary: "Accept-Encoding",
    };
    if (statusCode === 200 && request.headers["if-none-match"] === etag) {
      response.writeHead(304, headers).end();
      return;
    }
    const acceptsGzip = (request.headers["accept-encoding"] || "")
      .split(",")
      .some((part) =>
        /^\s*gzip\s*(?:;\s*q=(?:1(?:\.0*)?|0?\.[0-9]*[1-9][0-9]*))?\s*$/.test(
          part,
        ),
      );
    if (acceptsGzip && (await stat(`${filename}.gz`).catch(() => null))) {
      filename += ".gz";
      info = await stat(filename);
      headers["Content-Encoding"] = "gzip";
    }
    response.writeHead(statusCode, { ...headers, "Content-Length": info.size });
    if (request.method === "HEAD") response.end();
    else
      createReadStream(filename)
        .on("error", () => response.destroy())
        .pipe(response);
  } catch {
    response.writeHead(400).end();
  }
});

server.listen(port, "127.0.0.1", () =>
  console.log(`Static preview: http://localhost:${port}`),
);
