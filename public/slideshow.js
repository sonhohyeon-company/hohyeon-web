// Native enhancement for an otherwise static document. No framework or requests.
document.querySelectorAll("[data-slideshow]").forEach((root) => {
  if (root.dataset.ready) return;
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const track = root.querySelector(".slideshow-track");
  const viewport = root.querySelector(".slideshow-viewport");
  const slides = [...root.querySelectorAll(".slideshow-slide")];
  const count = root.querySelector(".slide-count");
  const play = root.querySelector("[data-play]");
  const title = root.getAttribute("aria-label").replace(" 실제 화면", "");
  let index = 0,
    paused = false,
    motionPaused = reducedMotion.matches,
    visible = false,
    keyboardPaused = false,
    timer;
  function update() {
    track.style.transform = `translateX(-${index * 100}%)`;
    slides.forEach((slide, position) => {
      slide.inert = position !== index;
      slide.setAttribute("aria-hidden", String(position !== index));
    });
    if (visible) slides[index].querySelector("img").loading = "eager";
    count.textContent = `${String(index + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
  }
  function schedule() {
    clearInterval(timer);
    root.dataset.playing = "false";
    const stopped = paused || keyboardPaused || motionPaused;
    play.setAttribute(
      "aria-label",
      `${title} 자동 넘기기 ${stopped ? "재생" : "일시정지"}`,
    );
    play.setAttribute("aria-pressed", String(stopped));
    root.querySelector(".slide-state").textContent = stopped
      ? "일시정지"
      : "자동 재생";
    count.setAttribute("aria-live", stopped ? "polite" : "off");
    if (!stopped && visible && !document.hidden) {
      root.dataset.playing = "true";
      timer = setInterval(() => {
        index = (index + 1) % slides.length;
        update();
      }, 5000);
    }
  }
  function setPlayback() {
    schedule();
  }
  function step(direction) {
    index = (index + direction + slides.length) % slides.length;
    update();
    setPlayback();
  }
  root
    .querySelector("[data-previous]")
    .addEventListener("click", () => step(-1));
  root.querySelector("[data-next]").addEventListener("click", () => step(1));
  play.addEventListener("click", () => {
    paused = !(paused || keyboardPaused || motionPaused);
    keyboardPaused = false;
    motionPaused = false;
    setPlayback();
  });
  reducedMotion.addEventListener("change", (event) => {
    motionPaused = event.matches;
    schedule();
  });
  root.addEventListener("pointerdown", () => {
    keyboardPaused = false;
    schedule();
  });
  root.addEventListener("focusin", (event) => {
    keyboardPaused = event.target.matches(":focus-visible");
    schedule();
  });
  root.addEventListener("focusout", () =>
    queueMicrotask(() => {
      if (!root.contains(document.activeElement)) keyboardPaused = false;
      schedule();
    }),
  );
  document.addEventListener("visibilitychange", schedule);
  let touchStart = null,
    swiped = false;
  viewport.addEventListener(
    "touchstart",
    (event) => {
      touchStart = {
        x: event.touches[0].clientX,
        y: event.touches[0].clientY,
      };
      swiped = false;
    },
    { passive: true },
  );
  viewport.addEventListener(
    "touchend",
    (event) => {
      const touch = event.changedTouches[0];
      const x = touchStart === null ? 0 : touch.clientX - touchStart.x;
      const y = touchStart === null ? 0 : touch.clientY - touchStart.y;
      if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y)) {
        step(x < 0 ? 1 : -1);
        swiped = true;
      }
      touchStart = null;
    },
    { passive: true },
  );
  viewport.addEventListener("touchcancel", () => {
    touchStart = null;
    swiped = false;
  });
  viewport.addEventListener(
    "click",
    (event) => {
      if (swiped) {
        event.preventDefault();
        swiped = false;
      }
    },
    true,
  );
  new IntersectionObserver(
    (entries) => {
      visible = entries[0].isIntersecting && entries[0].intersectionRatio > 0;
      schedule();
    },
    { threshold: 0.01 },
  ).observe(viewport);
  root.dataset.ready = "true";
  root.querySelector(".slideshow-controls").hidden = false;
  update();
  setPlayback();
});
