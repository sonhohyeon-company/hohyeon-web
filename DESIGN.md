# Design: a small maker’s workshop

<!-- impeccable:design-schema 1 -->

## Direction
A quiet editorial catalogue attached to @hohyeon.dev. The account identity is the introduction; actual things made are the substance. Avoid agency copy, résumé-first hierarchy, fake social proof and invented projects.

## Information hierarchy
1. Recognizable Hohyeon | Builder / I build things. identity.
2. Real projects with direct website or Google Play actions.
3. Short maker biography, with employment details closed.
4. Instagram connection, with email in the footer.

## Visual system
- Pretendard, locally subsetted and served; no third-party font request.
- Warm paper #f8f7f4, charcoal #252722, muted text #62665e, restrained green #305b37.
- One prominent web preview, an icon-led community app and a distinct portrait-screen Lotto presentation. The images determine the layout.
- Generous but bounded spacing, ruled sections and minimal rounding.
- Korean copy carries meaning. Remove redundant English eyebrows and decorative project numbers.
- Hero tracking stops at -0.04em; small labels never carry essential project descriptions.

## Responsive behavior
Mobile keeps the first project action near the beginning, stacks projects in the same order and makes each screenshot accessible at full size. Desktop gives the web preview more room and pairs the different Android presentations. Career history never competes with project actions.

## Interaction
Simple hover/focus feedback; no scroll-gated content. Static HTML first, then native gallery enhancement after export (after hydration in development). Desktop and mobile share the same 5-second automatic transition. Previous/next, pause/resume, touch swipe, keyboard pause and reduced-motion preference changes. No JavaScript retains horizontal scrolling and native disclosure.

## Verification
See docs/verification.md for the current build and browser checks. The design-taste-frontend audit established the maker-oriented structure; Impeccable finish review removed redundant labels/ordinals and relaxed title tracking. Actual captured product UI may show an older release.
