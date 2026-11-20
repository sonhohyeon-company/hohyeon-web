# hohyeon.dev 전면 개편 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** LP 콘셉트를 걷어 내고, 실제 앱 화면이 켜진 3D 기기들이 떠 있는 개발자 포트폴리오로 홈을 다시 만든다.

**Architecture:** 홈은 지금처럼 정적 HTML(React는 빌드에만). 3D는 `public/scene.js`(ES 모듈)가 첫 그리기 뒤 `/vendor/three-<ver>.module.min.js`를 동적 import해 고정 캔버스 하나에 그린다. 3D가 없으면 CSS로 겹친 실제 캡처가 남는다.

**Tech Stack:** Next.js 16 static export, TypeScript, plain CSS, three.js 0.187 (core만, addons 없음), node:test.

**Spec:** `docs/superpowers/specs/2026-11-21-site-redesign-design.md`

## Global Constraints

- 정적 계약: `use client` 금지, 프로덕션 HTML에 프레임워크 스크립트 없음. 스크립트는 ld+json, `/gallery.js`(defer), `/scene.js`(type=module) 셋만.
- 예산: 홈 HTML(CSS 포함) < 80,000 B, 글꼴 < 75,000 B, `gallery.js` < 8,000 B, `scene.js` < 16,000 B.
- 앵커 유지: `#main`, `#ranpick`, `#all-in-one-community`, `#meokko`, `#about`, `#experience`, `#how`, `#contact`. `id="top"` 금지(`#top`은 문서 맨 위).
- 문구는 `app/_data`에만. 특정 커뮤니티 이름 금지("커뮤니티들"). 랜픽 "8,145,060분의 1"과 "당첨을 예측하지 않아요" 유지. iOS 랜픽은 "준비 중"만.
- LP 비유 금지: Side A/B, 트랙, 듣기, Liner notes, Tracklist, Credits, Now playing, 재킷, 판(record) 문구가 홈 HTML에 없어야 함.
- 실제 캡처만. 생성 이미지가 필요하면 Codex가 만듦.
- 각 작업 끝: lint·typecheck·build·test 통과 → `codex exec review --uncommitted` → 고침 → 커밋. 사용량 초과면 기다렸다 재시도.

## Review Focus

1. WebGL 없음/스크립트 꺼짐/동작 줄이기: 첫 화면에 빈칸 없이 CSS 캡처 그림이 보여야 함 → Task 2 테스트(`.hero-stack` 이미지 실제 존재), Task 4 브라우저 확인.
2. 휴대폰(390px, Instagram 인앱): 3D가 글 뒤에 깔리지 않고 첫 화면 안에만, 화면 밖이면 멈춤 → Task 4 확인.
3. 3D 텍스처 경로 오타 → 빈 기기: scene.js가 쓰는 이미지 경로를 HTML의 `data-scene-*` 속성에서만 읽게 하고, 테스트가 그 경로들이 200인지 확인 → Task 3.
4. three 파일 버전과 HTML이 가리키는 경로 불일치 → 3D 조용히 실패: 빌드가 만든 파일 이름을 테스트가 fetch로 확인 → Task 3.
5. 의뢰 mailto 본문 인코딩(한글·줄바꿈) 깨짐 → Task 1 테스트에서 `encodeURIComponent` 결과와 일치 확인.

---

### Task 1: 문구와 데이터 (app/_data)

**Files:** Modify `app/_data/site.ts`, `app/_data/products.ts`, `app/llms.txt/route.ts`, `app/_lib/structured-data.ts`(필드 이름이 바뀌는 경우만). Test `tests/site.test.mjs`.

**Interfaces — Produces:**
- `site.ts`: `hero = { kicker, lead, facts: readonly [label, value][] }`, `services: readonly { title, text, proof: { href, label } }[]`(4개), `about = { title, paragraphs: readonly string[] }`, `contact = { title, lead, brief: string }`, `principles`(4개, 문구 새로), `toolbox`, `career`(그대로), `mailto(subject?: string, body?: string)`.
- `products.ts`: 각 제품 `headline: string`(줄바꿈은 `\n`), `lead`, `making`(그대로, 숫자 유지), `scene: readonly string[]`(3D 기기 화면 이미지 경로, 앞 것이 가장 앞 기기).

- [ ] 테스트: 의뢰 메일 href = `mailto(...)?subject=${encodeURIComponent("[의뢰] ")}&body=${encodeURIComponent(contact.brief)}`, 채용은 subject만. LP 단어 목록(`Side A`, `Side B`, `Liner notes`, `Tracklist`, `Credits`, `Now playing`, `듣기`)이 HTML에 없음.
- [ ] 구현: 문구 초안은 스펙 "페이지 구조와 문구"대로, 해요체, 한 문장 짧게. humanize-korean 수준으로 번역투 없이.
- [ ] llms.txt가 새 필드를 읽게.

### Task 2: 홈 마크업과 CSS

**Files:** Rewrite `app/_sections/{masthead,hero,tracks,about,contact}.tsx`, add `app/_sections/work.tsx`, modify `app/page.tsx`, rewrite home part of `app/globals.css`(약관 쪽 :root 기본값·viewer는 유지), delete `public/images/side-b.svg` if unused. Test `tests/site.test.mjs`.

**Interfaces — Produces (scene.js가 읽음):**
- `<div class="scene" data-scene data-three="/vendor/three-<ver>.module.min.js" aria-hidden="true">` (page.tsx, main 밖). `<ver>`는 `three/package.json`의 version을 빌드 때 읽음.
- 각 섹션 `data-scene-stop="hero|ranpick|all-in-one-community|meokko|how|work|about|contact"`.
- 제품 섹션 `data-scene-screens="/images/a.webp,/images/b.webp"`, `data-tone`.
- 첫 화면 대체 그림 `.hero-stack`(실제 캡처 `<img>` 셋, `aria-hidden`), `html.has-scene`이면 숨김.

- [ ] 테스트 고침: 트랙/덱/칩 테스트 삭제, 새 테스트 — 제품 섹션마다 `data-scene-screens` 경로가 200, `.hero-stack` 이미지 3장 200, 네비에 `#ranpick #about #how #work #contact`, h1 하나, `#experience`에 경력 h3 5개, `#work`에 서비스 4개.
- [ ] 구현. 시각 체계는 스펙 "시각 체계" 값 그대로(본문 17px/1.75, 대비 9:1, 제목 clamp(56px, 9vw, 128px)).
- [ ] `npm run build && npm start` 후 `npm test` 통과.

### Task 3: 3D 장면

**Files:** Create `public/scene.js`, `scripts/prepare-three.mjs`(prebuild·predev에서 `node_modules/three/build/three.module.min.js` → `public/vendor/three-<ver>.module.min.js`), modify `package.json`(three 의존성, pre-scripts), `.gitignore`(`public/vendor/`), `scripts/finalize-static.mjs`(`data-scene` 있으면 `<script type="module" src="/scene.js">`), `app/layout.tsx`(dev에서도 scene.js 로드), `deploy/nginx.conf` + `scripts/serve-static.mjs`(`/vendor/` 1년 immutable). Test `tests/site.test.mjs`.

**Interfaces — Consumes:** Task 2의 data 속성. **Produces:** `html.has-scene` 클래스(3D 그리기 시작 시).

- [ ] 테스트: HTML의 `data-three` 경로가 200 + `immutable`, `scene.js` < 16,000 B이고 `type="module"`로 한 번만, 스크립트 총 3개.
- [ ] 구현 결정: 기기 몸체 = `THREE.Shape` 둥근 사각형 + `ExtrudeGeometry`(bevel), 화면 = `PlaneGeometry` + `TextureLoader`(sRGB). 3D 끔 조건: WebGL 없음, `prefers-reduced-motion: reduce`, `navigator.connection?.saveData`. 섹션 진행도 → 카메라 목표 보간, 프레임마다 감쇠(계수 ~0.06). `document.hidden`이면 멈춤, 휴대폰(≤ 900px)은 캔버스를 첫 화면에만 두고 IntersectionObserver로 화면 밖이면 멈춤. DPR 상한 1.75/1.25.
- [ ] 브라우저 확인(데스크톱 1440, 휴대폰 390, WebGL 끈 상태).

### Task 4: 문서·확인·배포

**Files:** `DESIGN.md`, `PRODUCT.md`, `docs/design-contract.txt`, `README.md`.

- [ ] 문서를 새 구조로. design-contract는 테스트가 HTML 첫 주석과 비교함.
- [ ] 전체 확인: lint, typecheck, build, test. 크롬에서 데스크톱·휴대폰 캡처.
- [ ] Codex 리뷰 → 고침 → 커밋 → `git push origin main` → CI 결과 확인.
