# Image provenance

All screens are real captures or official assets, not generated mockups. Collected 2026-11-01, renewed 2026-11-16.
When an image changes, give it a new file name: `/images/` is cached for a year as immutable (deploy/nginx.conf).

- `ranpick-icon.svg`: 랜픽 app icon, `ranpick-web/app/icon.svg` (same as the Google Play icon).
- `ranpick-wordmark.svg`: `ranpick-web/public/brand/wordmark.svg` recoloured for the navy chapter ("ran" white, "pick" gold #F5C344, per `brand/README.md`).
- `ranpick-home`, `-mine`, `-generate`, `-results`, `-insight`, `-stats`, `-stores`, `-result` (300/600 WebP): the Android app 8.0.38 screens in `ranpick-aos/docs/screenshots/*.png` (600 × 1231, committed 2026-11-15 with the renewed number maker), cropped to 600 × 1230. They replace the Google Play listing images (`ranpick-01` … `ranpick-07`, 2026-11-01), which still showed the screens before the renewal.
- `community-icon.webp` (and `app/community-icon.png` for the social card): 올인원 커뮤니티 icon (Σ) from its [Google Play listing](https://play.google.com/store/apps/details?id=com.ic.allinonecommuity&hl=ko).
- `aioc-02` … `aioc-07` (360/720/1080 WebP): six of the seven phone screenshots on that listing, in listing order (board list, post with code, post end, dark list, dark post, dark settings), with the top 60 px (Android status bar) cropped. The first (community picker) is left out because it shows other communities' names. `aioc-08` (360/720/1080 WebP) is the saved-posts screen `aioc-aos/store/ko/06_scraps.png`, cropped the same way, added 2026-11-16.
- `meokko-home-icon.svg`: 머꼬 home icon, `meokko-web/apps/web/app/icon.svg` (the ? in 햇살 `#FFD23F` since the service colours of 2026-11-04; it replaces the lime `meokko-icon.svg`). The ? mark drawn inline on the page is `packages/ui` `BrandSymbol`.
- `web-meokko`, `web-dev`, `web-travel`, `web-movie` (800/1600 WebP): headless Chrome captures of https://meokko.com, https://dev.meokko.com, https://travel.meokko.com and https://movie.meokko.com at 1440 × 900, 2026-11-04.
- `phone-rp`, `phone-meokko` (360/720/1080 WebP): headless Chrome captures of https://ranpick.com and https://meokko.com with iPhone emulation (390 × 844, 3×), top 790 CSS px kept so the drawn status bar fits above it (ranpick.com also without its 5 px top strip), 2026-11-04.
- `meokko-duck.webp`: 여행 머꼬 mascot 꽥꼬, `meokko-web/apps/travel/public/mascot/duck-wave.png`.

Cropped and resized with `cwebp`; nothing retouched.
