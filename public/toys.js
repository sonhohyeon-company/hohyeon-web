// The home page toys: gathering posts, asking 꽥꼬, and the blank on the last wall. Without this
// script each shows a still state. Transforms and opacity only; reduced motion skips the motion.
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

  // ---------- 올인원 커뮤니티: titles gather into one app ----------
  const merge = document.querySelector('[data-toy="merge"]');
  if (merge) {
    const button = merge.querySelector("[data-gather]");
    let touched = false;
    const gather = (on) => {
      merge.classList.toggle("is-scattered", !on);
      button.setAttribute("aria-pressed", String(on));
    };
    button.hidden = false;
    button.addEventListener("click", () => { touched = true; gather(merge.classList.contains("is-scattered")); });
    if (!still()) {
      gather(false);
      new IntersectionObserver(([entry], observer) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setTimeout(() => { if (!touched) gather(true); }, 700);
      }, { threshold: 0.6 }).observe(merge);
    } else gather(true);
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
