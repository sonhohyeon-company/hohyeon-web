# Graph Report - hohyeon-web  (2026-12-15)

## Corpus Check
- 68 files · ~45,749 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 9 file(s) not represented in the graph (top: (none) 4, .css 3, .woff2 1)

## Summary
- 676 nodes · 1005 edges · 49 communities (39 shown, 10 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 69 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `961476ab`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- 화면·브랜드 컴포넌트
- 디자인 시스템과 폰트
- apple-icon.tsx
- 약관 페이지 라우트
- deploy
- 패키지 의존성
- site.test.mjs
- 운영 compose 설정
- 배포 스텝·시크릿
- TypeScript 설정
- 올인원 약관·개인정보
- 머꼬 홈 (웹)
- 배포 스크립트
- hohyeon.dev: 만져 보는 제품 (2026-11-21)
- hohyeon.dev 전면 개편: 떠 있는 기기들 (2026-11-21)
- Review Focus
- 개발 머꼬
- 리포트 페이지 스크립트
- Dependabot
- 올인원 리더 (본문 끝)
- 올인원 설정·백업
- 머꼬 홈 (모바일)
- 랜픽 결과 화면
- hohyeon.dev 휴대폰 중심 재구성: 제품 쇼케이스 카드 (2026-11-21)
- 올인원 피드
- 올인원 피드 (다크)
- 올인원 리더 (다크)
- hohyeon.dev: 블록이 앱이 된다 (2026-11-21)
- 영화 머꼬
- 여행 머꼬
- 올인원 코드 블록 리더
- hohyeon.dev: 진짜 추첨기, AI 티 빼기 (2026-11-21)
- shapes.js
- 랜픽 아이콘
- 에이전트 지침
- 갤러리 스크립트
- 랜픽 워드마크
- 리포트 조회 스크립트
- 올인원 아이콘
- 머꼬 오리 마스코트
- opengraph-image.tsx
- serve-static.mjs
- project.yml
- finalize-static.mjs
- prepare-font.mjs
- world/package.json

## God Nodes (most connected - your core abstractions)
1. `start()` - 19 edges
2. `README.md: Hohyeon | Builder` - 19 edges
3. `DESIGN.md: hohyeon.dev design` - 17 edges
4. `compilerOptions` - 16 edges
5. `hohyeon.dev 전면 개편: 떠 있는 기기들 (2026-11-21)` - 15 edges
6. `next` - 15 edges
7. `web` - 14 edges
8. `Home()` - 13 edges
9. `deploy` - 11 edges
10. `resolve()` - 10 edges

## Surprising Connections (you probably didn't know these)
- `지켜야 하는 것 (기존 규칙 중 유지)` --references--> `mailto()`  [INFERRED]
  docs/superpowers/specs/2026-11-21-site-redesign-design.md → app/_data/site.ts
- `Form: CSS phone bodies, drifting screen walls, full-screen viewer, spec rows; no gradient text, glow or scroll fades` --semantically_similar_to--> `Motion rules: shelf rise, hover lift, wall drift, caret blink; no scroll fades, glow or gradient text; all stop on reduced motion`  [INFERRED] [semantically similar]
  docs/design-contract.txt → DESIGN.md
- `Form: CSS phone bodies, drifting screen walls, full-screen viewer, spec rows; no gradient text, glow or scroll fades` --semantically_similar_to--> `Screen wall: two tilted rows drifting in opposite directions, click for full-screen viewer`  [INFERRED] [semantically similar]
  docs/design-contract.txt → DESIGN.md
- `Own world: black stage, Pretendard 400-800, coral accent, flat per-product colours, duck 꽥꼬` --semantically_similar_to--> `Black stage with per-product brand-colour panels`  [INFERRED] [semantically similar]
  docs/design-contract.txt → DESIGN.md
- `Pretendard OFL.txt served at /fonts/OFL.txt` --semantically_similar_to--> `Pretendard OFL.txt (assets copy)`  [INFERRED] [semantically similar]
  public/fonts/OFL.txt → assets/fonts/OFL.txt

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Ask when stuck, record as note when solved** — public_images_web_dev_1600_hero_section, public_images_web_dev_1600_help_board, public_images_web_dev_1600_dev_notes, public_images_web_dev_1600_learning_tracks [EXTRACTED 1.00]
- **Per-product brand colour panels on the black stage** — design_black_stage, design_ranpick_palette, design_aioc_palette, design_meokko_palette [EXTRACTED 1.00]
- **Meokko Series Topic Services Sharing One Account** — public_images_phone_meokko_720_meokko_series, public_images_phone_meokko_720_dev_meokko, public_images_phone_meokko_720_travel_meokko [EXTRACTED 1.00]
- **Meokko topic sub-services sharing one account** — public_images_web_meokko_1600_dev_meokko, public_images_web_meokko_1600_travel_meokko, public_images_web_meokko_1600_movie_meokko, public_images_web_meokko_1600_single_account [EXTRACTED 1.00]
- **AIOC Reader End-of-Article Actions** — public_images_aioc_06_720_open_original_link, public_images_aioc_06_720_report_broken_display, public_images_aioc_06_720_next_article_nav [INFERRED 0.85]
- **Reader post-footer actions: open original, report rendering problem, next article** — public_images_aioc_04_720_open_original_link, public_images_aioc_04_720_broken_page_report, public_images_aioc_04_720_next_article_nav [INFERRED 0.85]
- **All-in-One Community report intake: app reports to nginx log, viewers, and the policies that disclose it** — readme_allinone_report_endpoint, readme_reports_sh, readme_reports_page, content_legal_all_in_one_community_privacy_operator_received_info, content_legal_all_in_one_community_terms_reporting_and_blocking [INFERRED 0.85]
- **AIOC backup/restore data portability (saved posts, hidden authors, communities; legacy 2.x compatible)** — public_images_aioc_07_720_backup, public_images_aioc_07_720_restore, public_images_aioc_07_720_hidden_authors [INFERRED 0.85]
- **ranpick draw result page layout (hero, tier table, slip grid)** — public_images_phone_rp_720_winning_numbers_hero, public_images_phone_rp_720_prize_tier_table, public_images_phone_rp_720_lotto_slip_grid [INFERRED 0.85]
- **Destination discovery: map, region filter, mascot auto-pick** — public_images_web_travel_1600_destination_map, public_images_web_travel_1600_region_filter, public_images_web_travel_1600_kkwaekko_mascot [INFERRED 0.85]
- **All-in-One Community bilingual legal documents (ko/en terms and privacy)** — content_legal_all_in_one_community_terms, content_legal_all_in_one_community_privacy, content_legal_all_in_one_community_en_terms, content_legal_all_in_one_community_en_privacy [INFERRED 0.95]

## Communities (49 total, 10 thin omitted)

### Community 0 - "화면·브랜드 컴포넌트"
Cohesion: 0.06
Nodes (62): Blocks(), Bento(), MeokkoMark(), Specs(), Kind, kinds, Picture(), ScreenLink() (+54 more)

### Community 1 - "디자인 시스템과 폰트"
Cohesion: 0.06
Nodes (45): Pretendard OFL.txt (assets copy), SIL Open Font License 1.1 (Reserved Font Name Pretendard), assets/fonts/README.md: Local font, scripts/prepare-font.mjs subset to app/fonts/pretendard-subset.woff2 via next/font/local, Pretendard v1.3.9 variable font (Kil Hyung-jin), Information the operator receives: post/comment reports, author blocks, unsupported sites, screen problems, board support requests (+ app version), Reporting and blocking (Art. 8): reports and blocks sent to operator; anonymous-name blocks hide all same-name posts, DESIGN.md: hohyeon.dev design (+37 more)

### Community 2 - "apple-icon.tsx"
Cohesion: 0.21
Nodes (9): AppleIcon(), contentType, dynamic, size, contentType, dynamic, Icon(), size (+1 more)

### Community 3 - "약관 페이지 라우트"
Cohesion: 0.09
Nodes (35): LegalDocument(), legalMetadata(), Params, resolve(), dynamicParams, generateMetadata(), generateStaticParams(), LegalPage() (+27 more)

### Community 4 - "deploy"
Cohesion: 0.06
Nodes (38): cancel-in-progress, group, concurrency, env, environment, if, name, needs (+30 more)

### Community 5 - "패키지 의존성"
Cohesion: 0.07
Nodes (36): dependencies, next@^16.3.6, react@^19.0.0, react-dom@^19.0.0, three@^0.180.0, devDependencies, esbuild@^0.28.2, eslint@^9.39.5 (+28 more)

### Community 6 - "site.test.mjs"
Cohesion: 0.08
Nodes (15): parse5@^8.0.1, parse5, documents, english, korean, pages, text(), attr() (+7 more)

### Community 7 - "운영 compose 설정"
Cohesion: 0.09
Nodes (21): HOSTNAME, NODE_ENV, PORT, name, services, web, volumes, reports (+13 more)

### Community 8 - "배포 스텝·시크릿"
Cohesion: 0.13
Nodes (20): steps, CLOUDFLARE_API_TOKEN, CLOUDFLARE_ZONE_ID, DEPLOY_KNOWN_HOSTS, DEPLOY_SSH_KEY, GHCR_TOKEN, REPORTS_PASSWORD, steps (+12 more)

### Community 9 - "TypeScript 설정"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 10 - "올인원 약관·개인정보"
Cohesion: 0.15
Nodes (16): All-in-One Community Privacy Policy (English, effective 2026-12-05), All-in-One Community Terms of Service (English, effective 2026-11-03), 올인원 커뮤니티 개인정보 처리방침 (effective 2026-12-05), Community login: credentials go only to the source site; login state excluded from backups, Firebase Analytics (usage statistics, 14-month retention), Firebase Crashlytics (crash reports, 90-day retention), Google AdMob (advertising ID, device info, IP, ad records), On-device-only data (communities, saved posts, blocked authors, read marks, settings, login cookies) (+8 more)

### Community 11 - "머꼬 홈 (웹)"
Cohesion: 0.28
Nodes (8): Meokko (머꼬) homepage screenshot, 개발 머꼬 (dev.meokko.com) - dev notes and in-browser runnable lectures, Hero '이거 머꼬?' fill-in-the-blank ask prompt with duck mascot, Meokko (머꼬) service, 머꼬 시리즈 (topic service cards), 영화 머꼬 (movie.meokko.com) - box office, spoiler-hidden reviews, seat views, 여행 머꼬 (travel.meokko.com) - domestic travel map, places, festivals, 지금 머꼬 (most-read posts in last 7 days)

### Community 12 - "배포 스크립트"
Cohesion: 0.36
Nodes (7): compose_file, container_name, issue_pattern, rollback(), deploy.sh script, startup_timeout_seconds, wait_until_running()

### Community 13 - "hohyeon.dev: 만져 보는 제품 (2026-11-21)"
Cohesion: 0.40
Nodes (4): hohyeon.dev: 만져 보는 제품 (2026-11-21), 결정 (내 판단, 사용자는 결과를 보고 고침), 왜, 확인

### Community 14 - "hohyeon.dev 전면 개편: 떠 있는 기기들 (2026-11-21)"
Cohesion: 0.12
Nodes (15): 3D 장면 (`public/scene.js` + three 벤더 파일), hohyeon.dev 전면 개편: 떠 있는 기기들 (2026-11-21), 검사, 만드는 방법 (Approaches), 만드는 사람에게 맡기는 것, 목표 / 하지 않을 것 / 실패로 보는 것, 빌더 확인(Codex)으로 정한 것 — 내 판단, 사용자 결정 (2026-11-21) (+7 more)

### Community 15 - "Review Focus"
Cohesion: 0.25
Nodes (7): Global Constraints, hohyeon.dev 전면 개편 Implementation Plan, Review Focus, Task 1: 문구와 데이터 (app/_data), Task 2: 홈 마크업과 CSS, Task 3: 3D 장면, Task 4: 문서·확인·배포

### Community 16 - "개발 머꼬"
Cohesion: 0.29
Nodes (7): web-dev-1600.webp (개발 머꼬 homepage screenshot), 개발 노트 (455 problem/cause/solution notes), 개발 머꼬 (developer learning site), 도와줘요 (Q&A help board), Hero: 코드가 막히면 묻고, 풀리면 노트로 남깁니다, 트랙별로 배우기 (HTML, CSS, JavaScript, Python, Java, SQL, React, Vue, Next.js, Nuxt.js, NestJS), 답을 기다리는 질문 card (duck mascot)

### Community 17 - "리포트 페이지 스크립트"
Cohesion: 0.40
Nodes (9): BUG_TAGS, copyButton(), decode(), element(), issueRow(), parseIssue(), promptFor(), render() (+1 more)

### Community 18 - "Dependabot"
Cohesion: 0.29
Nodes (6): interval, updates, directory, package-ecosystem, schedule, version

### Community 19 - "올인원 리더 (본문 끝)"
Cohesion: 0.33
Nodes (7): Article Reader View (clean re-rendered post body), 글이 깨져 보이나요? 알려 주기 (Rendering Problem Report), 다음 글 (Next Article Navigation), 원문 열기 (Open Original Source Link), Reader Top Bar (back, truncated title, bookmark, text size, share), All-in-one community app article reader screenshot (720w), setTimeout/setInterval Max Delay Overflow (sample post content)

### Community 20 - "올인원 설정·백업"
Cohesion: 0.43
Nodes (7): AIOC Settings Screen (dark mode, 720w), Backup to File (saved posts, hidden authors, communities), Body Font Size Setting (Small / Normal / Large / Extra Large), Contact via Email (errors and requests), Display Mode Toggle (System / Light / Dark), Hidden Authors (author block list), Restore from Backup (accepts legacy 2.x app backups)

### Community 21 - "머꼬 홈 (모바일)"
Cohesion: 0.33
Nodes (7): Meokko Mobile Homepage Screenshot, '이거 머꼬' Fill-in-the-Blank Ask Hero (물어보기 CTA), 개발 머꼬 (dev.meokko.com: 494 lessons, 455 dev notes), Meokko Duck Mascot, 머꼬 (Meokko) Brand, 머꼬 시리즈 (Meokko Series, One Account for All), 여행 머꼬 (Domestic Travel Map: places, food, stays, festivals)

### Community 22 - "랜픽 결과 화면"
Cohesion: 0.33
Nodes (7): ranpick phone screenshot (720px), Lotto slip number grid (1-45 picker styled as paper slip), 내 번호 (my numbers) header button, 당첨금 계산기 / round detail links, Prize tier table (1-5등 winners, per-person prize, after-tax amount), ranpick (lotto 6/45 app), Round 1248 winning numbers hero (colored balls + bonus, 1st-prize amount)

### Community 24 - "hohyeon.dev 휴대폰 중심 재구성: 제품 쇼케이스 카드 (2026-11-21)"
Cohesion: 0.33
Nodes (5): hohyeon.dev 휴대폰 중심 재구성: 제품 쇼케이스 카드 (2026-11-21), 결정 (모두 내 판단, 사용자는 결과를 보고 고침), 왜, 작업 (한 번에), 지키는 것

### Community 25 - "올인원 피드"
Cohesion: 0.40
Nodes (5): AIOC Screenshot 02: 개발 머꼬 Feed (720w), Board Header: community switcher dropdown + bookmark + settings, Board Tab Bar (개발 노트) with filter control, hohyeon.dev Dev Notes ("...한 이유" bug write-ups), Text-only Post List Feed (title, source, date)

### Community 26 - "올인원 피드 (다크)"
Cohesion: 0.47
Nodes (4): Board tab (개발 노트) with filter/sliders control, Community switcher dropdown in header (개발 머꼬) with bookmark and settings icons, hohyeon.dev dev-note posts listed as feed items (troubleshooting "이유" articles, 10.05), 올인원 커뮤니티 app screenshot: 개발 머꼬 feed (dark mode, 720w)

### Community 27 - "올인원 리더 (다크)"
Cohesion: 0.33
Nodes (6): AIOC Reader View Screenshot (article end, dark mode), 다음 글 (Next Article Navigation), 원문 열기 (Open Original with source domain), Reader Toolbar (back, bookmark, text size, share), 글이 깨져 보이나요? 알려 주기 (Report Broken Display), setTimeout Maximum Delay Overflow (sample article content)

### Community 28 - "hohyeon.dev: 블록이 앱이 된다 (2026-11-21)"
Cohesion: 0.33
Nodes (5): hohyeon.dev: 블록이 앱이 된다 (2026-11-21), 결정 (내 판단, 사용자는 결과를 보고 고침), 왜, 한 줄, 확인

### Community 29 - "영화 머꼬"
Cohesion: 0.40
Nodes (5): 영화머꼬 Homepage Screenshot (web-movie-1600), Box Office #1 Featured Movie Hero (poster, synopsis, 영화 정보 보기 / 후기 쓰기 CTAs), 어제 극장에서 많이 본 영화 (Daily Box Office Poster Carousel), 영화머꼬 (Movie Community Web Service), Top Navigation (영화, 커뮤니티, 영화관, 굿즈 장터, 유저 랭킹, 로그인)

### Community 30 - "여행 머꼬"
Cohesion: 0.33
Nodes (6): 여행 머꼬 travel site screenshot (web-travel-1600.webp), 여행지 지도 (Kakao map of 36 Korean destinations), 꽥꼬 duck mascot / 꽥꼬한테 맡기기 auto-pick CTA, 이번엔 여기 어때요 recommended destinations section, 권역으로 좁히기 region filter chips (수도권·강원·충청·전라·경상·제주), 여행 머꼬 (travel destination web app)

### Community 31 - "올인원 코드 블록 리더"
Cohesion: 0.50
Nodes (5): aioc-03-720.webp: 올인원 커뮤니티 article reader screenshot, Mobile Article Reader View (back, bookmark, text size, share toolbar), Dark Code Block with 복사 (Copy) Button, Sample Post: JSON Korean Escaping (ensure_ascii) and Windows UnicodeDecodeError, Reader Text Size Control (TT icon)

### Community 32 - "hohyeon.dev: 진짜 추첨기, AI 티 빼기 (2026-11-21)"
Cohesion: 0.33
Nodes (5): AI 티로 본 것과 바꾸는 것 (내 판단), hohyeon.dev: 진짜 추첨기, AI 티 빼기 (2026-11-21), 왜, 진짜 추첨기, 확인과 배포

### Community 34 - "shapes.js"
Cohesion: 0.10
Nodes (40): breathe(), canvas, sections, start(), assign(), cellRect(), draw3(), fit() (+32 more)

### Community 35 - "랜픽 아이콘"
Cohesion: 0.67
Nodes (4): Ranpick App Icon (SVG), Gold Ball Accent (shaded sphere at arc end), Navy Radial-Gradient Rounded-Square Background (app icon mask), Stylized 'r' Letterform (white bar + arc)

### Community 43 - "opengraph-image.tsx"
Cohesion: 0.25
Nodes (9): alt, contentType, dataUri(), dynamic, OpenGraphImage(), size, TONES, WALL (+1 more)

### Community 44 - "serve-static.mjs"
Cohesion: 0.29
Nodes (5): imageRoutes, port, root, server, types

### Community 45 - "project.yml"
Cohesion: 0.08
Nodes (25): activation_command, activation_command_timeout, added_modes, agent_interface, default_modes, encoding, excluded_apis, excluded_tools (+17 more)

### Community 46 - "finalize-static.mjs"
Cohesion: 0.20
Nodes (8): clean(), collect(), designContract, filesIn(), inlineStyles(), output, retained, root

### Community 47 - "prepare-font.mjs"
Cohesion: 0.20
Nodes (6): [[, { bytes }]], root, characters, legalCharacters, root, sourceText()

## Ambiguous Edges - Review These
- `scripts/prepare-font.mjs subset to app/fonts/pretendard-subset.woff2 via next/font/local` → `Typography: Pretendard variable 400-800, per-build glyph subset, system monospace labels`  [AMBIGUOUS]
  DESIGN.md · relation: conceptually_related_to

## Knowledge Gaps
- **55 isolated node(s):** `compose_file`, `container_name`, `issue_pattern`, `startup_timeout_seconds`, `Home fixed to dark (:root:has(.home)); legal pages follow light/dark with app/legal/legal.css` (+50 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 304 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `약관 페이지 라우트` to `화면·브랜드 컴포넌트`, `apple-icon.tsx`, `opengraph-image.tsx`, `패키지 의존성`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `start()` (e.g. with `frame()` and `duck()`) actually correct?**
  _`start()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `compose_file`, `container_name`, `issue_pattern` to the rest of the system?**
  _55 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `화면·브랜드 컴포넌트` be split into smaller, more focused modules?**
  _Cohesion score 0.05642080517190714 - nodes in this community are weakly interconnected._
- **Why does `mailto()` connect `화면·브랜드 컴포넌트` to `hohyeon.dev 전면 개편: 떠 있는 기기들 (2026-11-21)`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `README.md: Hohyeon | Builder` (e.g. with `All-in-One Community (올인원 커뮤니티) Android community reader` and `Meokko (meokko.com hub: dev, travel, movie)`) actually correct?**
  _`README.md: Hohyeon | Builder` has 3 INFERRED edges - model-reasoned connections that need verification._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `scripts/prepare-font.mjs subset to app/fonts/pretendard-subset.woff2 via next/font/local` and `Typography: Pretendard variable 400-800, per-build glyph subset, system monospace labels`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._