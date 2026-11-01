// Native enhancement for a static page. Without it, rails scroll natively and
// every shot opens its full image in a new tab.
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

    const track = group.querySelector(".rail-track");
    const controls = group.querySelector(".rail-controls");
    if (!track || !controls) return;
    const previous = controls.querySelector("[data-prev]");
    const next = controls.querySelector("[data-next]");
    function sync() {
      const end = track.scrollWidth - track.clientWidth;
      previous.disabled = track.scrollLeft <= 4;
      next.disabled = track.scrollLeft >= end - 4;
      controls.hidden = end <= 4;
    }
    function step(direction) {
      const item = track.querySelector(".rail-item");
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const width = item ? item.getBoundingClientRect().width + gap : track.clientWidth;
      const count = Math.max(1, Math.floor((track.clientWidth * 0.9) / width));
      track.scrollBy({ left: direction * count * width });
    }
    previous.addEventListener("click", () => step(-1));
    next.addEventListener("click", () => step(1));
    track.addEventListener("scroll", sync, { passive: true });
    // Keyboard focus turns a panning row back into a scroller (CSS); bring the item into view.
    track.addEventListener("focusin", (event) => requestAnimationFrame(() => event.target.scrollIntoView({ block: "nearest", inline: "nearest" })));
    addEventListener("resize", sync);
    sync();
  });
})();
