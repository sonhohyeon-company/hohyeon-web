// The home page's small scripts: turning a page at a time, asking 꽥꼬, and the blank on the last
// wall. Without this script the page scrolls plainly and each shows a still state.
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

/** Where the page may rest, from each page's top and height (document offsets, in order): its top,
 *  and for a page taller than the screen also where its bottom meets the screen's (in between it
 *  scrolls freely); never past the end of the last page. Sorted, without repeats. */
function restingPlaces(pages, screen) {
  const places = new Set(), [top, height] = pages[pages.length - 1], end = Math.max(0, top + height - screen);
  for (const [top, height] of pages) {
    places.add(Math.min(end, Math.round(top)));
    if (height > screen + 1) places.add(Math.min(end, Math.round(top + height - screen)));
  }
  return [...places].sort((a, b) => a - b);
}

/** Where a turn of the wheel takes the page from scroll offset y (direction 1 down, -1 up): null
 *  inside a tall page with room left that way (plain scrolling), else the next resting place that
 *  way, or y itself when there is none. */
function turnPage(pages, screen, y, direction) {
  for (const [top, height] of pages) {
    if (top <= y + 1 && top + height >= y + screen - 1 && (direction > 0 ? top + height - (y + screen) : y - top) > 2) return null;
  }
  const places = restingPlaces(pages, screen);
  const next = direction > 0 ? places.find((place) => place > y + 2) : places.reverse().find((place) => place < y - 2);
  return next === undefined ? y : next;
}

/** Is this wheel event a new push, not more of the swipe before it? 2, surely: after a pause, a
 *  notch of a mouse wheel (it counts in lines or pages, or repeats the size of the one before
 *  exactly and not at the pace of screen frames, as a swipe's events come), or turned the other way. 1, perhaps: clearly stronger than the one before (a swipe
 *  begun again in the last one's tail, or the same swipe still rising). 0: no.
 *  gap: ms since the last event; mode: its deltaMode; size, before: this delta and the last, signed. */
function newPush(gap, mode, size, before) {
  const now = Math.abs(size), was = Math.abs(before);
  return gap > 160 || mode !== 0 || (now >= 50 && now === was && gap > 40) || size * before < 0 ? 2 : now > was * 1.4 + 4 ? 1 : 0;
}

if (typeof document !== "undefined") {
  const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- A page at a time ----------
  // The page already stops on every scene by itself (CSS scroll snapping: touch, keys). A wheel
  // needs help: one notch moves 100px and Chrome snaps it straight back. So one turn of the wheel
  // (or one swipe on a trackpad) turns one page; inside a
  // page taller than the screen the wheel scrolls as always. A turn needs a new push (newPush): the
  // rest of the swipe that turned the last page is ignored, and for a moment after a turn so is a
  // push that is only stronger (the same swipe is still rising then). The page snaps only once this
  // is listening, so without it the wheel scrolls plainly.
  const pages = [...document.querySelectorAll(".scene, .page, .footer")];
  if (pages.length) {
    let moving = false, tail = false, last = 0, before = 0, held = 0, timer;
    document.documentElement.classList.add("paged");
    const done = () => { moving = false; clearTimeout(timer); };
    addEventListener("scrollend", done);
    addEventListener("wheel", (event) => {
      if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY) || !event.deltaY || document.querySelector("dialog[open]")) return;
      const push = newPush(event.timeStamp - last, event.deltaMode, event.deltaY, before);
      // Turning: the page is on its way, or only just set off and this may be the same swipe still rising
      const turning = moving || (push < 2 && event.timeStamp < held);
      last = event.timeStamp;
      before = event.deltaY;
      // The rest of the swipe that turned the page does nothing more (it would drift on into a taller page)
      if (push && !turning) tail = false;
      else if (tail) { event.preventDefault(); return; }
      const boxes = pages.map((page) => { const box = page.getBoundingClientRect(); return [box.top + scrollY, box.height]; });
      const to = turnPage(boxes, innerHeight, scrollY, Math.sign(event.deltaY));
      if (to === null && !turning) return;
      event.preventDefault();
      if (to === null || turning || !push || Math.abs(to - scrollY) < 2) return;
      moving = tail = true;
      held = event.timeStamp + 400;
      timer = setTimeout(done, 1200); // where there is no scrollend event
      scrollTo({ top: to, behavior: still() ? "instant" : "smooth" });
    }, { passive: false });
    // What is on a page comes up into place the first time the page arrives (app/globals.css [data-rise])
    const arrive = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add("is-in"); arrive.unobserve(entry.target); }
    }, { threshold: 0.3 });
    for (const page of pages) if (page.matches(".page")) arrive.observe(page);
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
