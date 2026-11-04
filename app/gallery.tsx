import Image from "next/image";
import type { CSSProperties } from "react";
import type { Screen, Shot } from "./things";

// Static markup works without JavaScript: highlights scroll natively, their dots are anchors
// and every shot opens its full image in a new tab. public/gallery.js plays the highlights,
// syncs the dots with the swiped card and adds the viewer dialog.

const store = { widths: [360, 720], full: 1080, width: 360, height: 640 };
const app = { widths: [360, 720], full: 1080, width: 360, height: 620 };
const site = { widths: [360, 720], full: 1080, width: 360, height: 730 };
const web = { widths: [800, 1600], full: 1600, width: 800, height: 500 };
type Kind = typeof store;

function Picture({ screen, kind, sizes, eager }: { screen: Screen; kind: Kind; sizes: string; eager?: boolean }) {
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
        loading={eager ? "eager" : "lazy"}
        unoptimized
      />
    </picture>
  );
}

function Open({ screen, kind, children }: { screen: Screen; kind: Kind; children: React.ReactNode }) {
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

// A phone body drawn in CSS. Every capture starts below its own status bar, so the drawn
// status bar (in the capture's top colour) never collides with the island or the corners.
function PhoneBody({ screen, kind, sizes, eager }: { screen: Screen; kind: Kind; sizes: string; eager?: boolean }) {
  return (
    <span className="phone-screen" style={screen.bar ? ({ "--bar": screen.bar } as CSSProperties) : undefined}>
      <span className={`phone-status${screen.dark ? " phone-status--light" : ""}`} aria-hidden="true">
        <span>9:41</span>
        <span className="phone-battery" />
      </span>
      <Picture screen={screen} kind={kind} sizes={sizes} eager={eager} />
    </span>
  );
}

export function Phone({ screen, sizes, eager, app: isApp = false, className = "" }: { screen: Screen; sizes: string; eager?: boolean; app?: boolean; className?: string }) {
  return (
    <span className={`phone ${className}`}>
      <PhoneBody screen={screen} kind={isApp ? app : site} sizes={sizes} eager={eager} />
    </span>
  );
}

// Highlights, as on Apple's product pages: large cards with a title and the screen rising from
// the bottom, a glass pill of dots whose active dot fills while the gallery plays by itself.
export function Showcase({ id, title, shots, framed = false }: { id: string; title: string; shots: readonly Shot[]; framed?: boolean }) {
  const kind = framed ? app : store;
  const target = (index: number) => `${id}-shot-${index + 1}`;
  return (
    <div className={`hl${framed ? " hl--framed" : ""}`} data-gallery role="region" aria-roledescription="carousel" aria-label={`${title} 화면`}>
      <ul className="hl-track">
        {shots.map((shot, index) => (
          <li key={shot.name} id={target(index)} className="hl-card" aria-roledescription="slide" aria-label={`${index + 1} / ${shots.length}`}>
            <div className="hl-copy">
              <h3 className="hl-title">{shot.title}</h3>
              <p className="hl-text">{shot.text}</p>
            </div>
            <Open screen={shot} kind={kind}>
              {framed ? (
                <span className="phone"><PhoneBody screen={shot} kind={kind} sizes="(max-width: 760px) 62vw, 300px" /></span>
              ) : (
                <Picture screen={shot} kind={kind} sizes="(max-width: 760px) 66vw, 330px" />
              )}
            </Open>
          </li>
        ))}
      </ul>
      <div className="hl-controls">
        <p className="hl-dots">
          {shots.map((shot, index) => (
            <a key={shot.name} href={`#${target(index)}`} data-show-to={index} aria-current={index === 0} aria-label={`${index + 1}번째 화면: ${shot.title}`} />
          ))}
        </p>
        <button type="button" className="hl-play" data-hl-play aria-label="자동 넘김 멈추기" hidden />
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
