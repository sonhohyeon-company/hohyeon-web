// The home page's small scripts: what is on a page coming up as it arrives, asking 꽥꼬, and the
// blank on the last wall. Without this script everything is simply there, each in a still state.
// (The bricks themselves are world/main.js.)

/** The asking toy's words as the page writes them: "dev=코드,에러;travel=여행,…" */
function parseRoutes(text) {
  return Object.fromEntries(text.split(";").map((part) => { const [id, words] = part.split("="); return [id, words.split(",")]; }));
}

/** Which 머꼬 a question belongs to: the one whose words it uses most, or null */
function routeQuestion(text, routes) {
  const question = String(text).toLowerCase();
  let best = null, most = 0;
  for (const [id, words] of Object.entries(routes)) {
    const hits = words.filter((word) => question.includes(word)).length;
    if (hits > most) { most = hits; best = id; }
  }
  return best;
}

/** The commission mail with what the visitor typed after its "[의뢰] " subject (nothing typed: as it was) */
function mailFor(href, text) {
  const what = String(text).trim();
  return what ? href.replace(/subject=[^&]*/, (subject) => subject + encodeURIComponent(what)) : href;
}

if (typeof document !== "undefined") {
  const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- What is on a page comes up into place the first time the page arrives ----------
  // (app/globals.css [data-rise]; .live says this script is here to mark the arrivals)
  const pages = document.querySelectorAll(".page");
  if (pages.length && "IntersectionObserver" in window) {
    document.documentElement.classList.add("live");
    const arrive = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add("is-in"); arrive.unobserve(entry.target); }
    }, { threshold: 0.25 });
    for (const page of pages) arrive.observe(page);
  }

  // ---------- The real screens drift along by themselves ----------
  // To the end of the strip and back, while the strip is on screen (2026-11-25: it also waited
  // while merely pointed at, and after any turn of the wheel, so with the pointer resting on the
  // page it never moved). It waits only while it is being handled: pressed, touched, holding the
  // keyboard's focus, and for a few seconds after it is swiped or wheeled sideways. Not for reduced
  // motion (even when that is switched on while the page is open), and not when the strip already fits.
  if ("IntersectionObserver" in window && "ResizeObserver" in window) {
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    for (const strip of document.querySelectorAll(".shots")) {
      // pressed, focused: held by the pointer, by the keyboard (each ends on its own)
      let way = 1, pressed = false, focused = false, wait = 0, seen = false, last = 0, at = 0, room = 0, running = false;
      const may = () => seen && !pressed && !focused && !calm.matches && room > 4;
      const step = (time) => {
        running = may();
        if (!running) return; // go() starts it again when that changes
        const dt = Math.min(50, time - last || 16);
        last = time;
        if (time > wait) {
          // How far it can go, as it is now (the screens' entrance shifts them, which lengthens the strip for a moment)
          room = strip.scrollWidth - strip.clientWidth;
          // Moved by hand since the last step: carry on from there
          if (Math.abs(strip.scrollLeft - at) > 2) at = strip.scrollLeft;
          at += way * dt * 0.06;
          if (at >= room) { at = room; way = -1; wait = time + 1200; } else if (at <= 0) { at = 0; way = 1; wait = time + 1200; }
          strip.scrollLeft = at;
        }
        requestAnimationFrame(step);
      };
      const go = () => { if (!running && may()) { running = true; last = 0; at = strip.scrollLeft; requestAnimationFrame(step); } };
      const rest = () => { wait = performance.now() + 3000; go(); };
      strip.addEventListener("pointerdown", () => { pressed = true; });
      for (const event of ["pointerup", "pointercancel", "pointerleave"]) strip.addEventListener(event, () => { if (pressed) { pressed = false; rest(); } });
      strip.addEventListener("focusin", (event) => { if (event.target.matches(":focus-visible")) focused = true; });
      strip.addEventListener("focusout", () => { if (focused) { focused = false; rest(); } });
      strip.addEventListener("wheel", (event) => { if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) wait = performance.now() + 3000; }, { passive: true });
      new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; go(); }, { threshold: 0.2 }).observe(strip);
      // A strip that fits does not run at all; when its size changes it is asked again
      new ResizeObserver(() => { room = strip.scrollWidth - strip.clientWidth; go(); }).observe(strip);
      if (calm.addEventListener) calm.addEventListener("change", go);
      else calm.addListener(go); // Safari 13
    }
  }

  // ---------- 머꼬: 꽥꼬 picks where to go ----------
  const ask = document.querySelector('[data-toy="ask"]');
  if (ask) {
    const routes = parseRoutes(ask.dataset.routes);
    const field = ask.querySelector("input");
    const say = ask.querySelector("[data-say]");
    const links = [...ask.querySelectorAll("[data-route]")];
    const tries = ask.querySelector("[data-try]");
    let timer;
    // The blank grows with its text (never past the line), so nothing is cut off
    const measure = document.createElement("canvas").getContext("2d");
    const grow = () => {
      if (!measure) return; // no canvas: keep the CSS width, answers still work
      const style = getComputedStyle(field);
      measure.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      field.style.width = `calc(${Math.ceil(measure.measureText(field.value || field.placeholder).width)}px + 0.45em)`;
    };
    const answer = () => {
      const text = field.value.trim();
      const id = text ? routeQuestion(text, routes) : null;
      for (const link of links) link.hidden = Boolean(id) && link.dataset.route !== id;
      say.textContent = !text ? "꽥꼬가 갈 곳을 골라 줘요." : id ? `그건 ${links.find((link) => link.dataset.route === id).textContent}에 있어요!` : "음… 셋 중에 골라 봐요.";
      ask.classList.remove("is-answering");
      if (text && !still()) { void ask.offsetWidth; ask.classList.add("is-answering"); }
    };
    field.addEventListener("input", () => { grow(); clearTimeout(timer); timer = setTimeout(answer, 350); });
    addEventListener("resize", grow);
    tries.hidden = false;
    for (const button of tries.querySelectorAll("button")) {
      button.addEventListener("click", () => { field.value = button.textContent; grow(); answer(); });
    }
  }

  // ---------- The last wall's blank: what is typed goes along in the mail's subject ----------
  const what = document.querySelector("[data-build]");
  const mail = document.querySelector("[data-build-mail]");
  if (what && mail) {
    const plain = mail.getAttribute("href");
    const write = () => mail.setAttribute("href", mailFor(plain, what.value));
    what.addEventListener("input", write);
    what.addEventListener("keydown", (event) => { if (event.key === "Enter" && !event.isComposing) mail.click(); });
    write(); // a value the browser kept across a reload
    // Now that what is typed will be sent, show the blank and say so on the button
    what.hidden = false;
    for (const label of what.labels) label.hidden = false;
    mail.textContent = mail.dataset.buildMail;
  }
}
