# Verification — 2026-09-26

Final compact layout tested as a static export on Windows at http://localhost:3001. No production deployment was performed.

## Layout and content

- Desktop: the large learning/notes preview sits beside the community icon and mobile lotto preview. At 1440 px, every project title is above y=685; all three previews are visible within a 900 px-high viewport.
- Page height at 1440 px: 1105 px, down from the preceding 2971 px design (approximately 63% shorter).
- Page height at 390 px: 1687 px, down from 3214 px (approximately 48% shorter). Mobile keeps readable type and normal scrolling instead of forcing a fixed-height screen.
- Removed repeated introductory, notes and contact paragraphs. Descriptions state actual functions. Work remains the primary content; career details are collapsed.
- Meokko shows learning, development notes and home. Lotto shows eight mobile images only. Community uses its official icon.
- Both galleries advance automatically every 5 seconds, including while the pointer is over them. A thin progress line shows timing. Previous/next, pause/resume, full-image links and touch swipe are available.
- Keyboard focus pauses rotation; explicit play resumes it. Reduced motion starts paused. Timers stop outside the viewport and in hidden tabs.

## Implementation

- Next.js exports HTML and assets into `out/`. Production Nginx serves files with no Node.js runtime, SSR, API calls or runtime image processing.
- React hydration and RSC payloads are removed; only the small native slideshow script executes. JSON-LD stays present.
- Local subsetted Pretendard font; responsive WebP; inlined CSS; precompressed text assets; immutable caching of hashed assets.

## Checks

- Build, lint and TypeScript passed, with zero lint warnings.
- 11 integration tests passed: content/navigation, metadata/schema, project links, robots/sitemap, sharing PNGs, 404, static-runtime contract, mobile-only screenshots, image links, gzip/ETag and font caching.
- Chromium at 320, 360, 375, 390, 430, 768, 1024, 1440 and 1920 px: no page overflow or page/console errors; active images loaded; CLS 0 in viewport checks.
- axe WCAG 2/2.1/2.2 A/AA: zero automated violations in all nine viewports and with experience expanded. This does not establish full WCAG conformance.
- All 11 gallery images loaded when navigated; next/previous wrapping, 5-second autoplay under the pointer, pause/resume and reduced-motion behavior passed.
- Emulated mobile touch swipe changed the active slide without opening the image link accidentally.
- Skip link, keyboard-operated details, and no-JavaScript content/native gallery scrolling passed. Visible interactive targets had at least 44 px height.
- Desktop 1440 px and mobile 390 px final screenshots were visually reviewed; 320 px was also captured.

[Browser measurements](qa/browser-report.json). Browser/axe/Lighthouse dependencies are in a temporary QA directory, outside production dependencies.

## Performance

| Local lab run | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Mobile | 99 | 100 | 100 | 100 | 1.7 s | 0 | 70 ms |
| Desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 | 0 ms |

See [Lighthouse summary](qa/lighthouse-summary.json) for local mobile/desktop lab results. These are technical measurements, not design ratings or field Core Web Vitals. TBT is not INP. No production/CDN latency claim is made.

## Reproduce

```bash
npm ci
npm run lint
npm run typecheck
npm run build
PORT=3001 npm start
# Separate terminal
TEST_BASE_URL=http://localhost:3001 npm test
```

PowerShell uses `$env:PORT` and `$env:TEST_BASE_URL`. CI also builds the Nginx image and runs the same integration tests against it.

## Deployment verification limit

The earlier Nginx configuration passed a local syntax check. Automatic approval review blocked starting the downloaded Nginx executable in the background; Docker is unavailable locally. The final Linux container runtime remains unverified here, with execution checks added to CI. CI was not triggered in this session.

Physical Instagram in-app browsing, assistive-technology reading and post-deployment sharing caches remain device/deployment checks. Store screenshots are genuine published assets and may show an older release. Existing employment facts were retained without independent verification.

