import { site } from "../_data/site";

export const dynamic = "force-static";

// Everything is public, AI answer engines included; the sitemap and /llms.txt describe the site.
// Plain text rather than Next's robots.ts so the Daum ownership line can sit at the top.
export function GET() {
  const lines = [
    `#DaumWebMasterTool:${site.verification.daum}`,
    "User-agent: *",
    "Allow: /",
    "",
    `Sitemap: ${site.url}/sitemap.xml`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
