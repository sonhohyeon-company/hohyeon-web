---
name: Hohyeon maker hub
description: A personal launchpad for real projects, connected to @hohyeon.dev.
colors:
  paper: "#f5f7fb"
  surface: "#ffffff"
  ink: "#18202f"
  muted: "#586477"
  line: "#d8dfe9"
  accent: "#284ddd"
  accent-hover: "#1838b6"
  accent-ink: "#ffffff"
  panel: "#e9eefc"
  soft: "#edf1f7"
  selection: "#cbd7ff"
  paper-dark: "#111824"
  surface-dark: "#1c2635"
  ink-dark: "#eef2fa"
  muted-dark: "#acb9cc"
  line-dark: "#374356"
  accent-dark: "#a1b5ff"
  accent-hover-dark: "#c1ceff"
  accent-ink-dark: "#152443"
  panel-dark: "#23324e"
  soft-dark: "#2a374c"
  selection-dark: "#3e5289"
typography:
  display:
    fontFamily: "var(--font-text), Arial, sans-serif"
    fontSize: "clamp(64px, 6.4vw, 92px)"
    fontWeight: 650
    lineHeight: 0.99
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "var(--font-text), Arial, sans-serif"
    fontSize: "30px"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "-0.035em"
  title:
    fontFamily: "var(--font-text), Arial, sans-serif"
    fontSize: "24px"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  body:
    fontFamily: "var(--font-text), Arial, sans-serif"
    fontSize: "16px"
    lineHeight: 1.65
  label:
    fontFamily: "var(--font-text), Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 550
    lineHeight: 1.65
rounded:
  control: "6px"
  action: "8px"
  radius: "16px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.action}"
    padding: "12px 20px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  button-secondary:
    backgroundColor: "{colors.soft}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.action}"
    padding: "12px 20px"
  button-secondary-hover:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.accent}"
  text-link:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
  navigation:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
  project-directory:
    textColor: "{colors.ink}"
  project-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.radius}"
    padding: "36px"
  feature-labels:
    textColor: "{colors.muted}"
  slideshow-control:
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0"
    width: "44px"
    height: "44px"
  career-disclosure:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
---

# Design System: Hohyeon maker hub

## Overview

**Creative North Star: "A maker's launchpad"**

Cool mist, blue ink and open directory rows make a direct, personal home for the maker behind @hohyeon.dev. Locally served Pretendard carries both the English identity and Korean explanations. Generous rounded product stages give real work room to speak.

The interface stays quiet around actual screenshots and the official app icon. Light and dark appearances share the same shapes and hierarchy; the operating-system preference selects the palette. This is an Instagram maker hub, with project destinations taking precedence over career details.

**Key Characteristics:**

- Open, ruled navigation alongside generous rounded product stages.
- One blue accent family, cool neutral surfaces and automatic dark appearance.
- Real product imagery, readable Korean copy and local Pretendard.
- Static content with accessible, optional slideshow enhancement.

## Colors

The frontmatter records the implemented CSS palette. Unsuffixed entries are the light defaults; each `-dark` entry replaces the matching CSS variable under `prefers-color-scheme: dark`.

### Primary

- **Blue ink — accent:** primary project action, directional arrows, identity punctuation, Instagram handle and visible focus.
- **Deep blue — accent-hover:** primary action hover; its dark counterpart becomes lighter.
- **Accent ink:** foreground on filled actions, switching to dark ink in dark appearance.

### Neutral

- **Cool mist — paper:** page canvas.
- **Clear surface — surface:** community and portrait-screen project containers.
- **Reading ink / secondary ink — ink / muted:** headings and body versus supporting copy, captions and metadata.
- **Quiet rule — line:** directory rows, gallery controls, disclosure and footer separators.
- **Blue mist — panel:** featured web project and social container; secondary action hover.
- **Soft surface — soft:** secondary actions and gallery-control hover.
- **Selection:** selected text background, paired with reading ink.

Screenshots retain their captured colors in both themes. The web-image stage remains white.

## Typography

**Display and body font:** local Pretendard, variable weights (400–700), loaded through `--font-text`; configured fallbacks are Arial, Apple SD Gothic Neo, Malgun Gothic and sans-serif.

The same family provides a compact identity and clear Korean reading text. Headings use balanced wrapping and keep Korean words intact. The title tracking stops at the implemented display value.

### Hierarchy

- **Display:** the frontmatter's large identity style; its desktop measure is narrow (7ch). At widths up to 600px it becomes a single line using `clamp(44px, 11.9vw, 70px)` and line height (1.08); up to 359px it uses (39px).
- **Headline:** project statements use the frontmatter baseline. The featured statement is larger (38px), reducing through tablet (32px) to mobile (29px).
- **Title:** project names use the title role; section headings use the same size and weight with slightly tighter tracking (-0.03em).
- **Body:** the document baseline is in frontmatter. Project descriptions use (15px) with line height (1.8), and desktop measures around (32–37ch).
- **Label:** navigation and actions use the label role; captions, counters and metadata use smaller text (12–13px). Counters and career dates use tabular numerals.

## Layout

The centered shell has a maximum width (1240px), with total horizontal subtraction of (96px). At widths up to 1100px this becomes (64px); up to 600px, (40px); up to 359px, (32px). The header stays in normal document flow.

Desktop pairs identity and project directory (1.25fr / 1fr) with a generous gap (80px). Project containers use a two-column grid (0.9fr / 1.35fr), while the featured web project spans both columns and divides internally (0.8fr / 1.4fr). Container gaps decrease from (24px) to (20px) and then (16px).

At 800px, the project grid and featured container become single columns. At 600px, the hero, portrait-screen project and biography/social area also stack; the directory remains before the showcase. The portrait gallery is centered with a maximum width (280px). The narrowest breakpoint further reduces type and collapses career rows.

Spacing is encoded in component rules rather than a global spacing-token scale. Keep the existing compact controls, generous card padding and larger section separation.

## Elevation & Depth

Depth comes from flat tonal surfaces and fine rules. Rendered components have no box shadows. Hovered project actions move upward slightly (2px). The image viewer uses the native top layer and a dim backdrop; it is not a persistent overlay.

## Shapes

Large project and social containers share the `radius` token. Actions and web-image corners use `action`; gallery controls use `control`. The official app icon has its own rounding (14px desktop, 12px mobile). Directory links remain open rows with bottom rules. Screenshots use contain fitting so their full captured composition remains visible.

## Components

### Actions and navigation

Primary project actions use accent and accent ink, with a minimum height (48px). Secondary project actions use soft surface and reading ink; the portrait card narrows their desktop padding to fit its layout. Hover changes the fill and lifts the action; active returns it to its resting position. State transitions take (180ms).

Header links and text links have a minimum height (44px). Header hover changes to accent; text-link hover also underlines. Mobile hides the header Instagram link while preserving the social destination below. Every link, button and disclosure summary has a visible accent outline (3px) offset by (4px); gallery links use inset offsets so the clipped stage cannot cut off the focus ring.

### Project directory and containers

Directory rows combine a recognizable project marker, project name, short description, optional platform and outward arrow. Official app icons and a text-based 머꼬 marker occupy (48px), reducing to (44px) below 800px. Their desktop minimum height (94px) becomes (78px) on mobile. Hover changes text color and translates only the arrow (2px); the row itself never reflows.

The featured container uses panel fill and a wide web gallery. The compact container uses surface fill and the official app icon. The portrait-screen container uses surface fill and a narrow gallery. Feature labels are underlined text in a wrapping list, not interactive chips. Below 600px, the two Android cards omit redundant headlines and keep their explanatory text. The portrait screenshot stage is (256px) high on phones.

### Verified media and slideshow

Use only the actual screens and official icon documented in `public/images/SOURCES.md`, verified or captured on 2026-09-26. The web gallery has three screens; the Android gallery has eight. Preserve image proportions, meaningful alternative text and links to the full stored image. Captured app screens may show an older release.

Native enhancement advances visible galleries every (5 seconds) on desktop and mobile, with a horizontal transition (450ms, `cubic-bezier(0.22, 0.68, 0, 1)`). Previous, next and pause/resume controls have square touch targets (44px). Horizontal touch swipes advance slides. Keyboard focus pauses playback, and inactive slides are hidden from assistive technology and made inert.

Playback waits while the gallery is offscreen or the document is hidden. Reduced-motion preference starts playback paused and responds to preference changes; an explicit play action can resume it. Reduced motion also disables smooth scrolling and reduces CSS transition duration to (0.01ms). Without JavaScript, all slides remain available in a horizontal scroll-snap gallery and nonfunctional controls stay hidden.

### Image viewer

Image links and the explicit 크게 보기 action open a named native dialog. Its title, live caption, full-resolution image, previous/next controls and close action stay visible in light and dark appearances. Arrow keys change screens; Escape closes, restores focus and unlocks page scrolling. Opening it pauses the associated gallery. The loading state reserves the image area; an error exposes a direct original-image link. Native image links remain usable without JavaScript or dialog support.

The viewer is at most (1200px × 940px), with a (24px) desktop inset and (8px) phone inset. Header/caption sizes are (22px/13px) on desktop and (18px/12px) on phones. Controls remain at least (44px) tall. This focused inspection task is the only modal surface.

The CSS detector's side-border warning refers to the two strokes of the pause icon, not decorated cards. Its responsive type-size advisories describe intentional component variants, not a second font system; these retain the same Pretendard hierarchy and are reviewed in the responsive captures.

### Career disclosure

Career history uses native `details` / `summary`, closed by default, with a bottom rule, a plus/minus mark and a minimum summary height (52px). It remains usable without JavaScript.

## Do's and Don'ts

### Do:

- **Do** use the same semantic palette in both system appearances.
- **Do** preserve actual screenshot colors, proportions and documented provenance.
- **Do** keep project destinations easy to reach on phones.
- **Do** retain visible focus, touch controls, reduced-motion handling and no-JavaScript access.

### Don't:

- **Don't** replace verified product imagery with fabricated or retouched interface mockups.
- **Don't** promote career details above the project experience.
- **Don't** add shadows to imitate depth absent from the implemented system.
- **Don't** conceal content behind scroll-triggered reveals or required playback.
