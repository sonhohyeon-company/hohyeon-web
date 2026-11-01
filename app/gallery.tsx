import Image from "next/image";
import type { Screen } from "./things";

// Static markup works without JavaScript: rails scroll natively and every shot opens
// its full image in a new tab. public/gallery.js adds rail buttons and the viewer dialog.

const phone = { widths: [360, 720], full: 1080, width: 360, height: 640 };
const web = { widths: [800, 1600], full: 1600, width: 800, height: 500 };

function Picture({ screen, kind, sizes }: { screen: Screen; kind: typeof phone; sizes: string }) {
  return (
    <picture>
      <source
        type="image/webp"
        srcSet={kind.widths.map((w) => `/images/${screen.name}-${w}.webp ${w}w`).join(", ")}
        sizes={sizes}
      />
      <Image
        src={`/images/${screen.name}-${kind.widths[0]}.webp`}
        alt={screen.alt}
        width={kind.width}
        height={kind.height}
        loading="lazy"
        unoptimized
      />
    </picture>
  );
}

function Open({ screen, kind, children }: { screen: Screen; kind: typeof phone; children: React.ReactNode }) {
  return (
    <a
      className="shot"
      href={`/images/${screen.name}-${kind.full}.webp`}
      target="_blank"
      rel="noreferrer"
      aria-label={`${screen.alt} / 크게 보기 (새 탭)`}
      data-gallery-open
    >
      {children}
    </a>
  );
}

export function Rail({ id, title, screens, framed = false }: { id: string; title: string; screens: readonly Screen[]; framed?: boolean }) {
  return (
    <div className={`rail${framed ? " rail--framed" : ""}`} data-gallery role="region" aria-label={`${title} 화면`}>
      <ul className="rail-track" id={`${id}-screens`}>
        {screens.map((screen) => (
          <li className="rail-item" key={screen.name}>
            <Open screen={screen} kind={phone}>
              <Picture screen={screen} kind={phone} sizes="(max-width: 600px) 64vw, 280px" />
            </Open>
            {screen.caption && <p className="rail-caption">{screen.caption}</p>}
          </li>
        ))}
      </ul>
      <div className="rail-controls shell" hidden>
        <button type="button" data-prev aria-controls={`${id}-screens`} aria-label={`${title} 이전 화면`}>
          <span className="chevron chevron--left" aria-hidden="true" />
        </button>
        <button type="button" data-next aria-controls={`${id}-screens`} aria-label={`${title} 다음 화면`}>
          <span className="chevron" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function Browser({ screen, host, sizes }: { screen: Screen; host: string; sizes: string }) {
  return (
    <figure className="browser">
      <div className="browser-bar" aria-hidden="true">
        <span className="browser-dots" />
        <span className="browser-host">{host}</span>
      </div>
      <Open screen={screen} kind={web}>
        <Picture screen={screen} kind={web} sizes={sizes} />
      </Open>
    </figure>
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
