# Verification: 2026-09-29 launchpad redesign

Verified from the actual repository as a local static production export at http://localhost:4178 and Next development at http://localhost:3000. No deployment was performed.

## What changed

- Instagram companion maker hub, not a hiring or agency page. Pretendard, verified projects, production URLs and existing deep-link anchors retained.
- New project directory puts all three direct destinations near the top. At 390 px, all three links end within the first 538 px of the document; at 320 px, within 527 px.
- Cool light/dark palette, redesigned product presentations, clearer service descriptions, compact biography and a clearly labeled Instagram connection. Career stays collapsed.
- Real product screens retained without fabricating app interfaces. Screenshots may show older app releases.
- Open Graph, Twitter and favicon use the new blue palette and a build-time static Pretendard subset.
- Native touch navigation now distinguishes a horizontal swipe from vertical page scrolling; cancelled touches do not change slides, and swiping does not open the image accidentally.

## Current checks

- Production build, TypeScript, lint and git whitespace checks passed.
- 17 integration tests passed, including the three direct destinations, metadata/schema, source assets, static export, caching/font budgets, playback preferences, and touch regression cases.
- Browser screenshots: 320, 390, 768, 1024 and 1440 px light; 390 and 1440 px dark. No document overflow or broken images.
- Axe WCAG 2 / 2.1 A/AA: zero automated violations across those seven configurations. Not a full accessibility certification.
- Eight playback combinations passed: Chromium/WebKit × 390/1440 px × static/development. Both galleries advance after five seconds, including while hovered. Explicit pause/resume, keyboard focus pause and reduced-motion changes passed.
- No page or console errors in the playback matrix.
- No-JavaScript checks at 320, 390 and 1440 px: all three direct destinations and 11 full-image links remain available; galleries scroll horizontally, controls remain hidden, and the page does not overflow.
- Social image inspected visually: correct Korean glyphs, Pretendard and blue palette.
- Impeccable markup detector returned no findings. Independent finish review returned **ship**, with no material findings across the seven supplied screenshots, associated code and browser report. This is a scoped review, not a claim of perfection or complete accessibility certification.

Evidence: [browser report](qa/launchpad-browser-report.json), [no-JavaScript report](qa/launchpad-no-js.json), [desktop](qa/launchpad-1440-light.png), [mobile](qa/launchpad-390-light.png), [dark mobile](qa/launchpad-390-dark.png).

## Runtime and payload

- Homepage with inlined CSS: 40,606 bytes; 9,713 bytes gzip.
- Native gallery script: 4,284 bytes. Static export contains no framework hydration runtime.
- Local variable Pretendard subset: 56,976 bytes. Social-image WOFF is used only at build time.
- Development enhances galleries after hydration. Static export injects exactly one deferred gallery script after removing framework scripts.

## Local mobile Lighthouse

Performance 100; accessibility 100; best practices 100; SEO 100.
LCP 1.6 s; CLS 0; TBT 0 ms.

[Measured summary](qa/launchpad-lighthouse-summary.json). Local synthetic measurements are not a design rating, real-device Instagram test or production field Core Web Vitals. TBT is not INP.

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

Optional browser audits use local Playwright, Chromium, WebKit and axe outside production dependencies. Browser screenshots freeze motion for stable comparison; playback is tested separately with motion enabled.

## Boundaries and history

No deployment, CI trigger or Docker/Nginx container run. Physical Instagram in-app browsing, assistive-technology reading and deployed sharing caches remain device/deployment checks. Employment dates were preserved, not independently verified.

The older redesign-* QA files describe the previous warm editorial layout from 2026-09-28. browser-report.json and lighthouse-summary.json without the launchpad prefix describe earlier work, not this redesign.
