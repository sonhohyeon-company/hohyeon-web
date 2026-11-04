import type { MetadataRoute } from "next";
import { site } from "./_data/site";
import { allLegalPages, legalPath } from "./legal/legal";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, lastModified: new Date() },
    ...allLegalPages().map(({ app, doc, lang }) => ({ url: `${site.url}${legalPath(app, doc, lang)}` })),
  ];
}
