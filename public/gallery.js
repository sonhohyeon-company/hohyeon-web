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

  // The record: pressing a track lifts the needle, takes the record off, puts that product's
  // record and afterimage on and drops the needle again. "자세히 듣기" follows the track.
  document.querySelectorAll("[data-deck]").forEach((deck) => {
    const tracks = [...document.querySelectorAll("[data-track]")];
    const more = document.querySelector("[data-track-more]");
    const record = deck.querySelector(".record");
    const echoes = [...deck.querySelectorAll(".deck-echo img")];
    const src = (name) => `/images/${name}.webp`;
    let timer;
    function play(track) {
      tracks.forEach((item) => {
        if (item === track) item.setAttribute("aria-current", "true");
        else item.removeAttribute("aria-current");
      });
      more.href = track.getAttribute("href");
      more.querySelector(".track-more-no").textContent = track.dataset.label.split(" · ").pop();
      more.querySelector("[data-track-more-name]").textContent = track.dataset.track;
      clearTimeout(timer);
      deck.classList.add("is-switching");
      timer = setTimeout(() => {
        record.dataset.tone = track.dataset.tone;
        record.querySelector("img").src = track.dataset.icon;
        record.querySelector(".record-label span").textContent = track.dataset.label;
        track.dataset.echo.split(" ").forEach((name, index) => { if (echoes[index]) echoes[index].src = src(name); });
        deck.classList.remove("is-switching");
      }, 450);
    }
    tracks.forEach((track) => {
      track.addEventListener("click", (event) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        if (track.getAttribute("aria-current") !== "true") play(track);
      });
      // Fetch the afterimage while the pointer is on its way
      track.addEventListener("pointerenter", () => {
        track.dataset.echo.split(" ").forEach((name) => { new Image().src = src(name); });
      }, { once: true });
    });
    document.querySelectorAll("[data-replay]").forEach((link) => link.addEventListener("click", () => play(tracks[0])));
  });

  // Now playing bar: out of the way while the record or the contact is on screen; names the
  // section in the middle of the screen and shows how far down the page you are.
  document.querySelectorAll("[data-player]").forEach((player) => {
    if (typeof IntersectionObserver !== "function") return;
    const title = player.querySelector("[data-player-title]");
    const disc = player.querySelector("[data-player-disc]");
    const bar = player.querySelector("[data-player-bar]");
    const seen = new Set();
    player.hidden = false;
    const ends = new IntersectionObserver((entries) => {
      entries.forEach((entry) => (entry.isIntersecting ? seen.add(entry.target) : seen.delete(entry.target)));
      player.classList.toggle("is-on", seen.size === 0);
    });
    ends.observe(document.querySelector(".hero"));
    ends.observe(document.querySelector("#contact"));
    const sections = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        title.textContent = entry.target.dataset.now;
        disc.dataset.tone = entry.target.dataset.tone || "";
      });
    }, { rootMargin: "-50% 0px -50% 0px" });
    document.querySelectorAll("[data-now]").forEach((section) => sections.observe(section));
    const progress = () => {
      const room = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${room > 0 ? Math.min(1, scrollY / room) : 0})`;
    };
    addEventListener("scroll", progress, { passive: true });
    progress();
  });
})();
