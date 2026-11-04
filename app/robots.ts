import type { MetadataRoute } from "next";
import { site } from "./_data/site";

export const dynamic = "force-static";

// Everything is public, AI answer engines included; the sitemap and /llms.txt describe the site.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
