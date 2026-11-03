# Image provenance

All screens are real captures or official assets, not generated mockups. Collected 2026-11-01.
When an image changes, give it a new file name: `/images/` is cached for 7 days (deploy/nginx.conf).

- `ranpick-icon.svg`: 랜픽 app icon, `ranpick-web/app/icon.svg` (same as the Google Play icon).
- `ranpick-wordmark.svg`: `ranpick-web/public/brand/wordmark.svg` recoloured for the navy chapter ("ran" white, "pick" gold #F5C344, per `brand/README.md`).
- `ranpick-01` … `ranpick-07` (360/720/1080 WebP): the seven Korean phone screenshots on the [Google Play listing](https://play.google.com/store/apps/details?id=com.ranpicklotto&hl=ko), in listing order (results, my numbers, statistics, pension lottery, number maker, pattern analysis, winning stores). Same images as `ranpick-aos/distribution/store/ko-KR/phone-*.jpg`.
- `community-icon.webp` (and `app/community-icon.png` for the social card): 올인원 커뮤니티 icon (Σ) from its [Google Play listing](https://play.google.com/store/apps/details?id=com.ic.allinonecommuity&hl=ko).
- `aioc-02` … `aioc-07` (360/720/1080 WebP): six of the seven phone screenshots on that listing, in listing order (board list, post with code, post end, dark list, dark post, dark settings), with the top 60 px (Android status bar) cropped so the drawn phone frame shows its own. The first (community picker) is left out because it shows other communities' names.
- `meokko-icon.svg`: 머꼬 icon, `meokko-web/apps/web/app/icon.svg`. The ? mark drawn inline on the page is `packages/ui` `BrandSymbol`.
- `web-meokko`, `web-dev`, `web-travel`, `web-movie` (800/1600 WebP): headless Chrome captures of https://meokko.com, https://dev.meokko.com, https://travel.meokko.com and https://movie.meokko.com at 1440 × 900, 2026-11-04.
- `phone-rp`, `phone-meokko`, `phone-movie` (360/720/1080 WebP): headless Chrome captures of https://ranpick.com, https://meokko.com and https://movie.meokko.com with iPhone emulation (390 × 844, 3×), top 790 CSS px kept so the drawn status bar fits above it (ranpick.com also without its 5 px top strip), 2026-11-04.
- `meokko-duck.webp`: 여행 머꼬 mascot 꽥꼬, `meokko-web/apps/travel/public/mascot/duck-wave.png`.

- `activity-<date>.svg`: commit grass drawn by `scripts/activity.mjs` from the git history of the seven repositories listed there (one square per day, last 53 weeks).

Cropped and resized with `cwebp`; nothing retouched.
