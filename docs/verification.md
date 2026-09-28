# Verification — 2026-09-28

The Instagram companion redesign was verified from the actual repository as a local production static export at http://localhost:4178. No production deployment was performed.

## Content and design

- The confirmed identity, Hohyeon | Builder / I build things., connects this site to Instagram. This is a maker hub, not an agency sales or hiring page.
- Three verified projects use real web captures and the official community app icon. No invented products, testimonials, download counts or publishing schedules.
- Direct project destinations are primary. Instagram is secondary; email and closed career history are supplementary.
- Desktop, 390 px and 320 px screenshots were manually reviewed. Independent finish review approved the final removal of redundant English eyebrows and decorative project ordinals, plus the more readable title tracking.
- Pretendard is served locally. Captured product interfaces may depict older releases.

## Final checks

- Production build, TypeScript, lint and git whitespace checks passed.
- 16 integration tests passed: content and anchors, metadata/schema, links, image assets, 404, static runtime, local font/cache budgets, export-only gallery injection and reduced-motion behavior.
- Browser widths 320, 360, 375, 390, 430, 768, 1024, 1440 and 1920 px: no document overflow.
- All 11 gallery images loaded. Previous/next wrapping, inert inactive slides, explicit play/pause, timed playback, keyboard pause, live reduced-motion changes and an emulated touch swipe passed.
- Skip link and native career disclosure work with the keyboard.
- Without JavaScript, all content and 11 full-image links remain available and galleries scroll horizontally without page overflow.
- Axe WCAG 2 / 2.1 A/AA: zero automated violations at 390 and 1440 px. This is not a full WCAG conformance certification.
- No page or console errors.

Evidence: [browser report](qa/redesign-browser-report.json), [desktop](qa/redesign-1440.png), [mobile](qa/redesign-390.png), [narrow mobile](qa/redesign-320.png).

## Runtime and payload

- The native gallery script is injected after React hydration scripts are removed from the static export. Development loads the same script after hydration, so automatic playback is available there too.
- Homepage with inline CSS: 40,229 bytes; 9,558 bytes gzip.
- Native gallery script: 3,990 bytes. No production framework runtime.
- Local subsetted Pretendard: 57,396 bytes.
- Responsive WebP, gzip and immutable hashed-asset caching are retained.

## Final local Lighthouse

| Local lab | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Mobile | 100 | 100 | 100 | 100 | 1.4 s | 0 | 30 ms |
| Desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 | 0 ms |

[Measured summary](qa/redesign-lighthouse-summary.json). These are local synthetic measurements, not design ratings, production latency or field Core Web Vitals. TBT is not INP.

Older qa/browser-report.json and qa/lighthouse-summary.json describe the pre-redesign layout from 2026-09-26.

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

The optional browser audit used local Playwright/Chromium and axe, outside production dependencies.

## Verification boundaries

No live deployment, CI trigger or Docker/Nginx container run in this turn. Physical Instagram in-app browsing, assistive-technology reading and deployed social-sharing caches remain device/deployment checks. Employment dates were preserved, not independently verified.
