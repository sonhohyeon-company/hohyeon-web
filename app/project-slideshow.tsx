import Image, { type StaticImageData } from "next/image";

export type ProjectScreen = {
  src: StaticImageData;
  alt: string;
  label?: string;
  url?: string;
  sources?: readonly StaticImageData[];
};

export function ProjectSlideshow({
  id,
  title,
  presentation,
  images,
}: {
  id: string;
  title: string;
  presentation: "feature" | "screens" | "compact";
  images: readonly ProjectScreen[];
}) {
  return (
    <div
      className={`slideshow slideshow--${presentation}`}
      data-slideshow
      role="region"
      aria-roledescription="슬라이드"
      aria-label={`${title} 실제 화면`}
    >
      <div className="slideshow-viewport" id={`${id}-slides`}>
        <div className="slideshow-track">
          {images.map((screen, index) => (
            <div
              className="slideshow-slide"
              key={screen.alt}
              role="group"
              aria-roledescription="슬라이드"
              aria-label={`${images.length}장 중 ${index + 1}번째`}
            >
              <a
                className="image-link"
                href={screen.src.src}
                target="_blank"
                rel="noreferrer"
                aria-label={`${screen.alt} / 크게 보기 (새 탭)`}
                data-gallery-open
              >
                <picture>
                  <source
                    type="image/webp"
                    srcSet={(screen.sources ?? [screen.src])
                      .map((source) => `${source.src} ${source.width}w`)
                      .join(", ")}
                    sizes={
                      presentation === "feature"
                        ? "(max-width: 600px) calc(100vw - 76px), (max-width: 800px) calc(100vw - 120px), 700px"
                        : "(max-width: 600px) 180px, 210px"
                    }
                  />
                  <Image
                    src={screen.src}
                    alt={screen.alt}
                    unoptimized
                    loading={
                      presentation === "feature" && index === 0
                        ? "eager"
                        : "lazy"
                    }
                    fetchPriority={
                      presentation === "feature" && index === 0 ? "high" : "low"
                    }
                  />
                </picture>
              </a>
              <div className="slide-caption">
                <p>{screen.url ? (
                  <a href={screen.url}>
                    {screen.label} <span aria-hidden="true" className="arrow" />
                  </a>
                ) : (
                  (screen.label ?? screen.alt.split(": ")[1])
                )}</p>
                <a
                  className="gallery-expand"
                  href={screen.src.src}
                  target="_blank"
                  rel="noreferrer"
                  data-gallery-open
                  aria-label={`${screen.alt} / 크게 보기 (새 탭)`}
                >
                  크게 보기
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="slideshow-controls" hidden>
        <div className="slide-meta">
          <span className="slide-count" aria-live="off" aria-atomic="true">
            01 / {String(images.length).padStart(2, "0")}
          </span>
          <span className="slide-state" aria-hidden="true">
            자동 재생
          </span>
        </div>
        <div className="slideshow-buttons">
          <button
            type="button"
            data-previous
            aria-label={`${title} 이전 화면`}
            aria-controls={`${id}-slides`}
          >
            <span aria-hidden="true" className="control-arrow control-arrow--previous" />
          </button>
          <button
            type="button"
            data-play
            aria-label={`${title} 자동 넘기기 일시정지`}
            aria-controls={`${id}-slides`}
          >
            <span aria-hidden="true" className="control-play" />
          </button>
          <button
            type="button"
            data-next
            aria-label={`${title} 다음 화면`}
            aria-controls={`${id}-slides`}
          >
            <span aria-hidden="true" className="control-arrow" />
          </button>
        </div>
      </div>
      <noscript>
        <p className="slideshow-fallback">
          옆으로 넘겨 다른 화면을 볼 수 있습니다.
        </p>
      </noscript>
    </div>
  );
}
