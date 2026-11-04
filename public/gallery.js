// Native enhancement for a static page. Without it, highlights scroll natively, their dots
// jump by anchor and every shot opens its full image in a new tab.
(() => {
  const dialog = document.querySelector(".viewer");
  const canView = dialog && typeof dialog.showModal === "function";
  let items = [], index = 0, touch = null;

  function show() {
    const link = items[index];
    const alt = link.querySelector("img").alt;
    const stage = dialog.querySelector(".viewer-stage");
    const error = dialog.querySelector(".viewer-error");
    const img = document.createElement("img");
    img.className = "viewer-image";
    img.alt = alt;
    img.decoding = "async";
    img.onerror = () => {
      if (!img.isConnected) return;
      img.remove();
      error.hidden = false;
    };
    stage.querySelector("img")?.remove();
    error.hidden = true;
    error.querySelector("a").href = link.href;
    stage.prepend(img);
    img.src = link.href;
    dialog.querySelector(".viewer-caption").textContent = `${index + 1} / ${items.length}  ${alt}`;
  }
  function move(step) {
    index = (index + step + items.length) % items.length;
    show();
  }

  if (canView) {
    dialog.querySelector("[data-viewer-close]").addEventListener("click", () => dialog.close());
    dialog.querySelector("[data-viewer-prev]").addEventListener("click", () => move(-1));
    dialog.querySelector("[data-viewer-next]").addEventListener("click", () => move(1));
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("keydown", (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        move(event.key === "ArrowLeft" ? -1 : 1);
      }
    });
    dialog.addEventListener("touchstart", (event) => {
      touch = { x: event.touches[0].clientX, y: event.touches[0].clientY };
    }, { passive: true });
    dialog.addEventListener("touchend", (event) => {
      if (!touch) return;
      const x = event.changedTouches[0].clientX - touch.x;
      const y = event.changedTouches[0].clientY - touch.y;
      touch = null;
      if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y)) move(x < 0 ? 1 : -1);
    }, { passive: true });
    dialog.addEventListener("touchcancel", () => { touch = null; });
    dialog.addEventListener("close", () => document.documentElement.classList.remove("viewer-open"));
  }

  document.querySelectorAll("[data-gallery]").forEach((group) => {
    if (group.dataset.ready) return;
    group.dataset.ready = "true";
    const links = [...group.querySelectorAll("[data-gallery-open]")];
    if (canView) {
      links.forEach((link, position) => {
        link.setAttribute("aria-haspopup", "dialog");
        link.setAttribute("aria-label", link.getAttribute("aria-label").replace(" (새 탭)", ""));
        link.addEventListener("click", (event) => {
          if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          items = links;
          index = position;
          show();
          document.documentElement.classList.add("viewer-open");
          dialog.showModal();
        });
      });
    }

    // Highlights: dots follow the card in view; while visible the gallery plays by itself
    // (5 s a card, the active dot fills), unless the viewer prefers reduced motion.
    const track = group.querySelector(".hl-track");
    if (!track) return;
    const cards = [...track.children];
    const tabs = [...group.querySelectorAll("[data-show-to]")];
    const toggle = group.querySelector("[data-hl-play]");
    const still = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
    let current = -1, frame = 0, settle = 0, timer = 0, visible = false, auto = !still;
    function mark(index) {
      if (index === current) return;
      current = index;
      tabs.forEach((tab) => tab.setAttribute("aria-current", String(+tab.dataset.showTo === index)));
      cards.forEach((card, position) => card.classList.toggle("is-active", position === index));
      schedule();
    }
    function schedule() {
      clearTimeout(timer);
      const playing = auto && visible;
      group.toggleAttribute("data-playing", playing);
      if (playing) timer = setTimeout(() => go((current + 1) % cards.length), 5000);
    }
    function go(index) {
      // Safari can snap a programmatic scroll straight back; let it travel, then snap again.
      track.style.scrollSnapType = "none";
      track.scrollTo({ left: cards[index].offsetLeft - cards[0].offsetLeft });
      clearTimeout(settle);
      settle = setTimeout(() => { track.style.scrollSnapType = ""; }, 700);
      mark(index);
    }
    function nearest() {
      const distance = (card) => Math.abs(card.offsetLeft - cards[0].offsetLeft - track.scrollLeft);
      return cards.reduce((best, card, index) => (distance(card) < distance(cards[best]) ? index : best), 0);
    }
    tabs.forEach((tab) => tab.addEventListener("click", (event) => {
      event.preventDefault();
      go(+tab.dataset.showTo);
    }));
    track.addEventListener("scroll", () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => mark(nearest()));
    }, { passive: true });
    if (toggle && !still) {
      toggle.hidden = false;
      group.toggleAttribute("data-auto", auto);
      toggle.addEventListener("click", () => {
        auto = !auto;
        group.toggleAttribute("data-auto", auto);
        toggle.setAttribute("aria-label", auto ? "자동 넘김 멈추기" : "자동 넘김 켜기");
        schedule();
      });
    }
    if (typeof IntersectionObserver === "function") {
      new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule(); }, { threshold: 0.5 }).observe(track);
    }
    mark(0);
  });
})();
