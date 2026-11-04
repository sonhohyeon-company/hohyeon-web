// Native enhancement for a static page: a full-screen viewer for the screens. Without it,
// every screen opens its full image in a new tab.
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
    // A looping wall repeats each screen; the viewer steps through each screen once.
    const all = [...group.querySelectorAll("[data-gallery-open]")];
    const links = all.filter((link) => !link.hasAttribute("data-gallery-copy"));
    if (canView) {
      links.forEach((link) => {
        link.setAttribute("aria-haspopup", "dialog");
        link.setAttribute("aria-label", link.getAttribute("aria-label").replace(" (새 탭)", ""));
      });
      all.forEach((link) => {
        link.addEventListener("click", (event) => {
          if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          items = links;
          index = Math.max(0, links.findIndex((item) => item.href === link.href));
          show();
          document.documentElement.classList.add("viewer-open");
          dialog.showModal();
        });
      });
    }
  });

  // A mailto: link does nothing without a mail app, so offer to copy the address instead.
  if (typeof navigator !== "undefined" && navigator.clipboard) {
    document.querySelectorAll("[data-copy]").forEach((button) => {
      const label = button.textContent;
      button.hidden = false;
      button.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(button.dataset.copy);
          button.textContent = "복사했어요";
        } catch {
          button.textContent = "복사하지 못했어요";
        }
        setTimeout(() => { button.textContent = label; }, 2000);
      });
    });
  }

  // Rows like the product shelf scroll sideways by touch or trackpad, but a mouse has no
  // sideways wheel: dragging moves them, and a drag never counts as a click on a card.
  document.querySelectorAll("[data-drag-scroll]").forEach((row) => {
    let start = null, dragged = false;
    row.addEventListener("pointerdown", (event) => {
      if (event.pointerType !== "mouse" || event.button !== 0 || row.scrollWidth <= row.clientWidth) return;
      start = { x: event.clientX, left: row.scrollLeft };
      dragged = false;
    });
    row.addEventListener("pointermove", (event) => {
      if (!start) return;
      const distance = event.clientX - start.x;
      if (!dragged && Math.abs(distance) < 6) return;
      if (!dragged) {
        dragged = true;
        row.setPointerCapture(event.pointerId);
        row.classList.add("is-dragging");
      }
      row.scrollLeft = start.left - distance;
    });
    const end = () => {
      start = null;
      row.classList.remove("is-dragging");
    };
    row.addEventListener("pointerup", end);
    row.addEventListener("pointercancel", end);
    row.addEventListener("click", (event) => {
      if (!dragged) return;
      dragged = false;
      event.preventDefault();
      event.stopPropagation();
    }, true);
    row.addEventListener("dragstart", (event) => event.preventDefault());
  });
})();
