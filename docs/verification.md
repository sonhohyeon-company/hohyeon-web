# Verification: 2026-09-29 release polish

Verified the static production export at http://localhost:4178, Next development at http://localhost:4179, and the final export served read-only by the production Nginx configuration at http://localhost:4180. Publication is a separate Git push / CI action; these are local verification results.

## What changed

- Kept the Instagram companion maker hub and local Pretendard. Real project destinations remain primary, Instagram secondary, career collapsed.
- Added the actual app icons to the first-screen directory and Lotto heading. All three project links remain within the first 538 px at 390 px width.
- Reduced duplicated Android-card headlines on phones. The 390 px page is now 2,843 px tall, down from the prior launchpad's 3,067 px, with all project information retained.
- Added a focused full-resolution image viewer: explicit open action, previous/next, arrow keys, Tab/Shift+Tab focus cycling, Escape, focus restoration, scroll unlocking, loading and error recovery. Original-image links remain available without JavaScript.
- Fixed clipped gallery-link focus outlines and removed hover padding that shifted directory content.
- Added a Korean maker/title description, one consistent WebSite identity, a linked project ItemList, actual project images and a 180 px Apple icon. The favicon is now 96 px. No fabricated ratings, pricing or business claims.
- Kept canonical URLs, sitemap, robots, Open Graph and Twitter previews. Every initial-HTML anchor has a real destination, including the image-error recovery link.

## Checks

- Production build, lint, TypeScript and whitespace checks passed.
- 19 integration tests passed against the static preview and production Nginx configuration, including metadata, crawlable anchors, image routes, no-framework export, cache/font budgets, playback preferences and swipe regressions.
- Docker multi-stage build completed and Nginx configuration test passed. The final export was mounted read-only into that local image to test the last metadata/link correction; CI rebuilds the immutable deployed image from the commit.
- Seven responsive captures: 320, 390, 768, 1024 and 1440 px light; 390 and 1440 px dark. No horizontal document overflow or broken images.
- Axe WCAG 2 / 2.1 / 2.2 A/AA: zero automated violations in those seven page states, four open-dialog light/dark states and the simulated image-error state. This is not a full accessibility certification.
- Eight Chromium/WebKit × 390/1440 px × static/development interaction combinations passed: both galleries auto-advance every five seconds, pause/resume, keyboard focus pause, reduced motion, viewer navigation, forward/reverse focus cycling, Escape and focus restoration. No page or console errors in this matrix.
- No-JavaScript checks at 320, 390 and 1440 px: 22 image/open links remain usable, dialog and enhanced controls are hidden, and there is no page overflow.
- Simulated full-image request failure shows a useful message and a working original-image destination; the viewer still closes normally.
- Bounded visual review covered desktop, tablet, narrow/mobile and light/dark screenshots. Impeccable's markup scan found no markup issues; CSS pause-icon strokes triggered its side-border heuristic, and responsive type variants triggered advisory size notices. These narrow intentional cases are documented in DESIGN.md, not treated as visual defects.

Evidence: [browser report](qa/release-browser-report.json), [desktop](qa/release-1440-light.png), [mobile](qa/release-390-light.png), [dark mobile](qa/release-390-dark.png), [image viewer](qa/release-viewer-1440-light.png).

## Lighthouse

| Local profile | Performance | Accessibility | Best practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| Mobile | 98 | 100 | 100 | 100 |
| Desktop | 100 | 100 | 100 | 100 |

Mobile: LCP 2.0 s, CLS 0, TBT 60 ms. Desktop: LCP 0.4 s, CLS 0.001, TBT 0 ms.

[Measured summary](qa/release-lighthouse-summary.json). These synthetic results are not a 10/10 design rating, a search-ranking guarantee, a physical Instagram browser test or production field Core Web Vitals. TBT is not INP.

## Runtime and payload

- Homepage including inlined CSS: 50,007 bytes; 11,015 bytes gzip.
- Native gallery and viewer: 8,368 bytes, under the deliberately revised 10 KB interaction budget. No framework hydration runtime in production.
- Local Pretendard variable subset: 57,512 bytes. Social-image WOFF is build-time only.
- Development enhancement runs after hydration; the static export contains exactly one deferred native script.

## Reproduce

```sh
npm ci
npm run build
npm run typecheck
npm run lint
PORT=4178 npm start
# In another terminal:
TEST_BASE_URL=http://localhost:4178 npm test
```

Browser evidence uses local Playwright, Chromium, WebKit and axe outside runtime dependencies. Captures freeze reduced-motion playback for stable comparison; interaction tests enable motion separately.

## Search implementation references and limits

Google's [title guidance](https://developers.google.com/search/docs/appearance/title-link), [site names](https://developers.google.com/search/docs/appearance/site-names), [favicon requirements](https://developers.google.com/search/docs/appearance/favicon-in-search) and [structured-data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) informed the metadata. Carousel controls follow the [W3C carousel guidance](https://www.w3.org/WAI/tutorials/carousels/).

Search Console ownership, indexing, physical Instagram in-app browsing, assistive-technology reading and deployed social caches have not been verified. Employment dates are preserved, not independently verified. Earlier launchpad-* and redesign-* files document earlier revisions; release-* files are this revision's evidence.
