# Hohyeon maker hub

## Platform
web

## Product Purpose
The companion site for Instagram @hohyeon.dev and, since 2026-11-04, the builder's brand page. Visitors recognize the same maker, explore real work, see how he builds, and are moved to commission work or make a hiring offer (user request 2026-11-04: "스카웃 제안할까? 의뢰 좀 넣어볼까?").

## Users
People arriving from the Instagram profile link, especially on phones; recruiters and clients judging whether to hire or commission.

## Positioning
Retain the confirmed identity: "Hohyeon | Builder" and "I build things." The user makes web, apps, embedded projects and emoticons. Only verified projects receive project entries; broader interests belong in the biography.

## Brand Commitments
The user requested Pretendard and, on 2026-11-01, a full rebrand: present each product in its own brand. On 2026-11-04: ignore the previous design rules, a flashy Apple iPhone page style is welcome, refresh images from meokko.com, make it look like the work of a capable developer. On 2026-11-09: a refined turntable concept ("엘피판이 회전하면서 과거 추억기록들이 잔상처럼 감성적인 분위기"): the three products are the records he made, shown as side A with afterimages of their screens, the person and career as side B; all copy may be rewritten to fit ("굳이 기존문구 안써도돼"), while "I build things." stays as the identity line. Direct, personal, product-first presentation. Evidence: user messages and the previous "인스타 링크 분석" task; public Instagram profile metadata. Do not imply access to Instagram posts. On 2026-11-21 the turntable was retired for a full redesign ("다른 사람이 내가 개발을 정말 좋아하구나 생각나는 디자인", "세련된 디자인, 가독성", "문구도 싹 다 고치고 디자인 전면 개편해도 좋아", "쓰리js 써서 화려한 결과물로 만들어도 좋아", "다른 사람들이 나한테 의뢰나 스카웃 제의를 할 정도로"): a night studio where the three products float as devices with their real screens (three.js), no record metaphors in the copy, plain readable Korean, a section for what clients can commission. The user chose not to show commit counts and not to add sha-pass. Later the same day the user said the site was too slow and asked for something more refined and original, "너무 흔한 거 말고"; from three concepts they chose **만져 보는 제품**: three.js was removed (it froze phones for up to 0.86 s), and the page became a paper poster where each product has a full-bleed field in its colour and a working toy (a lottery drum, posts gathering into one app, meokko.com's blank answered by 꽥꼬), with I build things. spelled in blocks. On 2026-11-23 and 24 the user found that still not original or flashy enough ("독창성도 화려함이나 세련됨도 없어", then "조금 창의적인 거 없어? three.js까지 써서 전체적으로 다시 전면 리뉴얼해, 최고의 마케팅과 최고의 디자이너의 결과물로"): three.js came back for one idea, **the same box of bricks builds everything** (the wall I build things. is rebuilt by scrolling into lottery balls, a phone showing the real app, the duck 꽥꼬, and last I build yours. with the visitor's own words), set up in short tasks this time so phones do not freeze, with the details on pages that cover the world. The same day, after it went live: scroll a page at a time ("한 페이지씩 넘어가는 걸로"), remove the gathering toy ("쓸모없는 화면이야"), give what each product is built with its own animated page so that one page shows one thing, and make it feel like Apple ("애플처럼 그렇게 해"): light and black studio pages, large centred type, one blue, tiles.

## Capabilities and Constraints
- Three verified products: 랜픽 (ranpick.com, Android app `com.ranpicklotto` and iOS app (App Store id6833778720, released 2026-11-21), run on Google Play since 2016 and rebuilt as 랜픽 (the old name stays off the home page): lotto and pension lottery results, statistics, saved numbers, number generation, winning stores; renewed 2026-11-15 as Android 8.0.38), 올인원 커뮤니티 (community reader for Android and iOS, App Store id6826845139 since 2026-11-10), 머꼬 (meokko.com hub with 개발 머꼬 at dev.meokko.com, 여행 머꼬 at travel.meokko.com and 영화 머꼬 at movie.meokko.com).
- Stacks come from the product repositories (ranpick-web/aos/ios, aioc-aos/ios, meokko-web). The "how he works" section (2026-11-16, user requests "유저입장에서 이사람 개발 좋아하고 잘한다 느낌" and "몇 개 버전 이런 거 빼, 쓸모없어 … 개발을 정말 좋아하고 잘할 것 같은 인상") state only problems, fixes and measurements written in those repositories' commits, READMEs and DESIGN notes; no version counters or changelog. The record follows the scroll into a small now playing chip in the top bar, on desktop and mobile alike (2026-11-16: the earlier one-step switch at 40px read as choppy, "탁탁 끊기면서", so the flight is tied to the scroll and eased). The per-product "Making of" notes were removed on 2026-11-21 at the user's request ("어떻게 만들었나 내용은 필요없어 빼").
- Actual screenshots and official icon only, with provenance in public/images/SOURCES.md.
- Project destinations first; then career and contact (commission and hiring mail with prefilled subjects), Instagram. No legal links on the home page; the apps link their own terms.
- Preserve career dates without guessing, including overlapping periods. Shown open as a timeline.
- No fabricated metrics, testimonials, posting cadence, availability status or lottery predictions.
- Static export; no React hydration in production. Native scripts are injected after export (development loads the same after hydration): public/gallery.js (viewer, copy address), public/toys.js (turning a page at a time, the asking toy and the last wall's blank) and the module public/world.js (the brick world, bundled from world/ with three.js). Without them every scene shows a still picture and every toy a useful state.
- Preserve production URLs, local font loading and navigation anchors.

## Accessibility & Inclusion
Korean-first readable copy, visible focus, keyboard and touch support, reduced motion, semantic landmarks and useful no-JavaScript galleries.
