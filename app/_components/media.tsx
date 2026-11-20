import type { CSSProperties, ReactNode } from "react";
import type { SceneScreen, Screen } from "../_data/products";

/** The still picture the 3D scene replaces: the same real captures, leaning in a shallow stack.
 *  It is what visitors see without WebGL, with reduced motion, and while the scene loads. */
export function Stack({ screens, className, eager }: { screens: readonly SceneScreen[]; className: string; eager?: boolean }) {
  return (
    <div className={`stack ${className}`} aria-hidden="true">
      {screens.map((screen, index) => (
        // eslint-disable-next-line @next/next/no-img-element -- prebuilt WebP, decoration beside the real gallery
        <img
          key={screen.src}
          className={`stack-${screen.device}`}
          style={{ "--i": index } as CSSProperties}
          src={`${screen.src}-${screen.w[0]}.webp`}
          alt=""
          width={screen.w[0]}
          height={screen.h}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
      ))}
    </div>
  );
}

// Real captures. Static markup works without JavaScript: every screen opens its
// full image in a new tab; public/gallery.js turns that into the full-screen viewer.

/** Image sets in public/images: the widths on disk, the one opened full size, and the box ratio */
export const kinds = {
  android: { widths: [300, 600], full: 600, width: 300, height: 615 }, // 랜픽 Android app screens (docs/screenshots)
  app: { widths: [360, 720], full: 1080, width: 360, height: 620 }, // app screens below the status bar
  web: { widths: [800, 1600], full: 1600, width: 800, height: 500 }, // desktop web captures
} as const;
type Kind = (typeof kinds)[keyof typeof kinds];

export function Picture({ screen, kind, sizes, eager, copy }: { screen: Screen; kind: Kind; sizes: string; eager?: boolean; copy?: boolean }) {
  // A repeat in a looping row: one small decorative <img>, nothing to choose between
  if (copy) {
    // eslint-disable-next-line @next/next/no-img-element -- a lighter repeat of an image already on the page
    return <img src={`/images/${screen.name}-${kind.widths[0]}.webp`} alt="" width={kind.width} height={kind.height} loading="lazy" decoding="async" />;
  }
  // Every capture is already WebP, so a plain srcset says it all (no <picture>/<source> wrapper)
  return (
    // eslint-disable-next-line @next/next/no-img-element -- prebuilt WebP sizes, no runtime optimizer
    <img
      src={`/images/${screen.name}-${kind.widths[0]}.webp`}
      srcSet={kind.widths.map((w) => `/images/${screen.name}-${w}.webp ${w}w`).join(", ")}
      sizes={sizes}
      alt={screen.alt}
      width={kind.width}
      height={kind.height}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}

/** Opens the full-size capture; the viewer takes over when the script runs.
 *  A copy (a repeat in a looping row) stays clickable but out of the tab order. */
export function ScreenLink({ screen, kind, copy, children }: { screen: Screen; kind: Kind; copy?: boolean; children: ReactNode }) {
  return (
    <a
      className="shot"
      href={`/images/${screen.name}-${kind.full}.webp`}
      target="_blank"
      rel="noreferrer"
      data-gallery-open
      {...(copy ? { tabIndex: -1, "data-gallery-copy": "" } : { "aria-label": `${screen.alt} / 크게 보기 (새 탭)` })}
    >
      {children}
    </a>
  );
}

export function Viewer() {
  return (
    <dialog className="viewer" aria-labelledby="viewer-title">
      <div className="viewer-bar">
        <h2 id="viewer-title" className="viewer-title">화면 크게 보기</h2>
        <button type="button" className="viewer-close" data-viewer-close>
          닫기
        </button>
      </div>
      <div className="viewer-stage">
        <p className="viewer-error" role="alert" hidden>
          화면을 불러오지 못했어요. <a href="/" target="_blank" rel="noreferrer">원본 이미지를 새 탭에서 열기</a>
        </p>
      </div>
      <div className="viewer-bar">
        <button type="button" data-viewer-prev aria-label="이전 화면">
          <span className="chevron chevron--left" aria-hidden="true" />
        </button>
        <p className="viewer-caption" aria-live="polite" />
        <button type="button" data-viewer-next aria-label="다음 화면">
          <span className="chevron" aria-hidden="true" />
        </button>
      </div>
    </dialog>
  );
}
