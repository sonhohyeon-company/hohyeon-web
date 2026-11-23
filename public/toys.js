// The home page toys: letter blocks, the draw, gathering posts, asking 꽥꼬. Without this script
// each shows a still state. Transforms and opacity only; nothing animates off screen or once
// settled; reduced motion skips the motion.

/** Six different numbers from 1 to 45, sorted, from a random source in [0, 1) */
function drawNumbers(random) {
  const pool = Array.from({ length: 45 }, (_, i) => i + 1);
  const picked = [];
  while (picked.length < 6) picked.push(pool.splice(Math.min(pool.length - 1, Math.floor(random() * pool.length)), 1)[0]);
  return picked.sort((a, b) => a - b);
}

/** The colour of a real lottery ball */
function ballColor(n) {
  return n <= 10 ? "yellow" : n <= 20 ? "blue" : n <= 30 ? "red" : n <= 40 ? "grey" : "green";
}

/** The asking toy's words as the page writes them: "dev=코드,에러;travel=여행,…" */
function parseRoutes(text) {
  if (text.startsWith("{")) return JSON.parse(text); // a page cached from before this format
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

/** Where the rolling full stop is, in page coordinates, for a scroll position. It leaves the first
 *  screen's dot (waiting for it to reach the line when it starts lower), rides the side lane at that
 *  screen line, and rolls into the contact's dot as that comes up to the line, or by the last
 *  scroll offset if the dot never gets that high. home: "start", "end", or "" in between. */
function rollPath(scroll, line, start, end, lane, last) {
  const ease = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
  const from = Math.min(start[1], line), low = Math.max(line, end[1] - last);
  const at = from + (line - from) * ease(scroll / 320) + (low - line) * ease(1 - (last - scroll) / 600);
  let y = Math.min(end[1], Math.max(start[1], scroll + at));
  if (end[1] - y < 2) y = end[1]; // zoom can stop the last scroll a fraction short
  const out = ease((y - start[1]) / 260), back = ease(1 - (end[1] - y) / 420);
  const x = start[0] + (lane - start[0]) * out + (end[0] - lane) * back + Math.sin(y / 140) * 6 * out * (1 - back);
  return { x, y, home: y <= start[1] ? "start" : y >= end[1] ? "end" : "" };
}

if (typeof document !== "undefined") {
  const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const random = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32;
  const BALL = { yellow: "#fbc400", blue: "#69c8f2", red: "#ff7272", grey: "#aaaaaa", green: "#b0d840" };

  // ---------- Letter blocks: a tap knocks them down, they stack again ----------
  for (const word of document.querySelectorAll('[data-toy="blocks"]')) {
    const blocks = [...word.querySelectorAll(".block")];
    const hint = word.nextElementSibling && word.nextElementSibling.matches("[data-blocks-hint]") ? word.nextElementSibling : null;
    let busy = false;
    const tumble = () => {
      if (busy || still() || word.dataset.stage) return; // on a stage, public/stage.js throws them
      busy = true;
      const box = word.getBoundingClientRect();
      const parts = blocks.map((block) => {
        const r = block.getBoundingClientRect();
        return {
          block, x: 0, y: 0, a: 0,
          vx: (random() - 0.5) * 900, vy: -300 - random() * 600, va: (random() - 0.5) * 900,
          floor: box.bottom - r.bottom, left: box.left - r.left, right: box.right - r.right,
        };
      });
      word.classList.add("is-tumbling");
      let last = performance.now(), age = 0;
      const step = (now) => {
        const dt = Math.min(0.033, (now - last) / 1000);
        last = now;
        age += dt;
        for (const [i, p] of parts.entries()) {
          if (age < 1.5) {
            p.vy += 2600 * dt;
            p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.va * dt;
            if (p.y > p.floor) { p.y = p.floor; p.vy *= -0.38; p.vx *= 0.75; p.va *= 0.6; }
            if (p.x < p.left || p.x > p.right) { p.x = Math.max(p.left, Math.min(p.right, p.x)); p.vx *= -0.6; }
            p.from = [p.x, p.y, p.a];
          } else {
            // Back home one after another, with a little overshoot
            const t = Math.min(1, Math.max(0, (age - 1.5 - i * 0.045) / 0.6));
            const k = -(2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2); // 1 - easeOutBack(t)
            [p.x, p.y, p.a] = p.from.map((v) => v * k);
          }
          p.block.style.transform = `translate(${p.x}px, ${p.y}px) rotate(${p.a}deg)`;
        }
        if (age < 1.5 + parts.length * 0.045 + 0.6) requestAnimationFrame(step);
        else {
          for (const p of parts) p.block.style.transform = "";
          word.classList.remove("is-tumbling");
          busy = false;
        }
      };
      requestAnimationFrame(step);
    };
    word.addEventListener("click", tumble);
    if (hint) {
      // Shown only while tumbling is on, following the motion setting as it changes
      const motion = matchMedia("(prefers-reduced-motion: reduce)");
      const sync = () => { hint.hidden = motion.matches; };
      hint.addEventListener("click", tumble);
      if (motion.addEventListener) motion.addEventListener("change", sync);
      else motion.addListener(sync); // Safari 13
      sync();
    }
  }

  // ---------- The full stop of I build things. rolls down into Let's build. ----------
  const startDot = document.querySelector("#hero-title .block--dot");
  const endDot = document.querySelector("#contact-title .block--dot");
  if (startDot && endDot) {
    const ball = Object.assign(document.createElement("span"), { className: "roller", hidden: true });
    ball.setAttribute("aria-hidden", "true");
    ball.append(document.createElement("i"));
    document.body.append(ball);
    let from, to, lane, line, last, size, small, queued = false;
    // Layout positions (offsets ignore the blocks' own drop and tumble transforms)
    const centre = (el) => {
      let x = el.offsetWidth / 2, y = el.offsetHeight / 2;
      for (let n = el; n; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
      return [x, y];
    };
    const measure = () => {
      from = centre(startDot); to = centre(endDot);
      small = startDot.offsetWidth; size = endDot.offsetWidth;
      const shell = document.querySelector(".hero .shell").getBoundingClientRect();
      lane = Math.min(innerWidth - size * 0.6, (innerWidth + shell.right) / 2);
      line = innerHeight * 0.6;
      last = document.documentElement.scrollHeight - innerHeight;
      ball.style.width = ball.style.height = `${size}px`;
      place();
    };
    const place = () => {
      queued = false;
      // The page grew or shrank (a toy's layout) without a resize: measure again
      if (document.documentElement.scrollHeight - innerHeight !== last) return measure();
      const off = still(), p = rollPath(scrollY, line, from, to, lane, last);
      startDot.classList.toggle("is-away", !off && p.home !== "start");
      endDot.classList.toggle("is-away", !off && p.home !== "end");
      ball.hidden = off || p.home !== "";
      if (ball.hidden) return;
      const k = (p.y - from[1]) / (to[1] - from[1]), d = small + (size - small) * k;
      ball.style.transform = `translate(${p.x - size / 2}px, ${p.y - scrollY - size / 2}px) scale(${d / size})`;
      ball.firstChild.style.rotate = `${(p.y - from[1]) / (d / 2)}rad`; // it rolls
      // coral to ink over the last stretch, to land as the dark dot on the coral field
      const ink = Math.round(100 * Math.min(1, Math.max(0, 1 - (to[1] - p.y) / 700)));
      ball.style.setProperty("--ball", `color-mix(in srgb, var(--coral), var(--ink) ${ink}%)`);
    };
    addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(place); } }, { passive: true });
    addEventListener("resize", measure);
    addEventListener("load", measure);
    // The observer reports once the first layout is done, so nothing forces one early
    if (window.ResizeObserver) new ResizeObserver(measure).observe(document.body);
    else measure();
  }

  // ---------- 랜픽: an air-mixed lottery machine ----------
  // Drum, tube and rail on one canvas. In view the balls swirl, resting within 4.8 s (self-started
  // motion < 5 s); a draw sends each out the top hole, down the tube onto the rail, then sorts them.
  const lotto = document.querySelector('[data-toy="lotto"]');
  if (lotto) {
    const canvas = lotto.querySelector("canvas");
    const context = canvas.getContext("2d");
    const button = lotto.querySelector("[data-draw]");
    const tray = lotto.querySelector("[data-tray]");
    const TAU = Math.PI * 2;
    let W = 0, H = 0, R = 0, r = 0, cx = 0, cy = 0, half = 0, path = [], railFrom = 0, slot = () => 0;
    let balls = [], movers = [], rail = [], running = false, seen = false, visible = false;
    let clock = 0, draw = null, bubbles = [], power = 0, seek = null, seekFrom = 0, calmAt = 0, stopBy = Infinity, rested = false, fell = 0;

    const fit = () => {
      const before = R;
      W = canvas.clientWidth; H = Math.round(W * 1.03);
      const dpr = Math.min(2, devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      R = W * 0.36; r = R * 0.105; cx = W * 0.43; cy = W * 0.47; half = r + W * 0.008;
      const top = W * 0.05, right = W * 0.92, railY = cy + R + W * 0.12, end = W * 0.06, bend = W * 0.05;
      // Up, over, down, then left along the rail
      path = [];
      const line = (x1, y1, x2, y2) => { const n = Math.ceil(Math.hypot(x2 - x1, y2 - y1) / 1.5); for (let k = 0; k <= n; k++) path.push([x1 + (x2 - x1) * k / n, y1 + (y2 - y1) * k / n]); };
      const arc = (ax, ay, a1, a2) => { const n = Math.ceil(bend * Math.abs(a2 - a1) / 1.5); for (let k = 0; k <= n; k++) { const a = a1 + (a2 - a1) * k / n; path.push([ax + bend * Math.cos(a), ay + bend * Math.sin(a)]); } };
      line(cx, cy - R, cx, top + bend);
      arc(cx + bend, top + bend, Math.PI, Math.PI * 1.5);
      line(cx + bend, top, right - bend, top);
      arc(right - bend, top + bend, -Math.PI / 2, 0);
      line(right, top + bend, right, railY - bend);
      arc(right - bend, railY - bend, 0, Math.PI / 2);
      railFrom = path.length;
      line(right - bend, railY, end, railY);
      // Rail spots from the closed left end, as path indices (balls keep slot numbers across resizes)
      slot = (k) => { const x = end + r + 2 + k * (2 * r + W * 0.012); return railFrom + Math.round((right - bend - x) / ((right - bend - end) / (path.length - 1 - railFrom))); };
      if (before) for (const b of balls) { const k = R / before; b.x *= k; b.y *= k; b.vx *= k; b.vy *= k; }
      bubbles = Array.from({ length: 14 }, () => ({ x: (random() - 0.5) * R, y: R * random(), v: 0.6 + random() }));
    };
    const fill = (numbers) => {
      for (const n of numbers) balls.push({ n, x: (random() - 0.5) * R, y: -R * 0.3 + (random() - 0.5) * R * 0.5, vx: 0, vy: 0, a: random() * TAU });
    };
    const physics = (dt) => {
      const g = W * 2.4;
      for (const b of balls) {
        b.vy += g * dt;
        // Air: a gentle swirl so they circle, gusts so they tumble rather than ride the wall
        const reach = Math.hypot(b.x, b.y) || 1, swirl = W * 2.2 * power;
        b.vx -= b.y / reach * swirl * dt; b.vy += b.x / reach * swirl * dt;
        // (Math.random: visual; numbers come from crypto)
        if (b.y > -R * 0.1) b.vy -= g * 2.4 * power * dt * (0.4 + 1.2 * Math.random());
        b.vx += (Math.random() - 0.5) * W * 14 * power * dt;
        b.vy += (Math.random() - 0.5) * W * 8 * power * dt;
        // The ball whose turn it is is pulled toward the hole, harder over time
        if (b === seek) {
          const hx = -b.x, hy = -(R - r) - b.y, hd = Math.hypot(hx, hy) || 1, pull = W * (3 + 30 * Math.min(1, (clock - seekFrom) / 2));
          b.vx += hx / hd * pull * dt; b.vy += hy / hd * pull * dt;
        }
        b.vx *= 0.995; b.vy *= 0.995;
        b.x += b.vx * dt; b.y += b.vy * dt;
        b.a += b.vx * dt / r; // it rolls, so its number turns
        const d = Math.hypot(b.x, b.y), max = R - r;
        if (d > max) {
          const nx = b.x / d, ny = b.y / d, along = b.vx * nx + b.vy * ny;
          b.x = nx * max; b.y = ny * max;
          if (along > 0) { b.vx -= 1.55 * along * nx; b.vy -= 1.55 * along * ny; }
          b.vx *= 0.97; b.vy *= 0.97;
        }
      }
      for (let i = 0; i < balls.length; i++) {
        for (let j = i + 1; j < balls.length; j++) {
          const a = balls[i], b = balls[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 0.01;
          if (d >= 2 * r) continue;
          const nx = dx / d, ny = dy / d, push = (2 * r - d) / 2;
          a.x -= nx * push; a.y -= ny * push; b.x += nx * push; b.y += ny * push;
          const closing = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
          if (closing < 0) {
            const j2 = -0.75 * closing;
            a.vx -= j2 * nx; a.vy -= j2 * ny; b.vx += j2 * nx; b.vy += j2 * ny;
          }
        }
      }
    };

    const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
    const at = (index) => path[Math.max(0, Math.min(path.length - 1, Math.round(index)))];
    // The draw, run by the clock: release balls, move them along the tube, sort
    const advance = () => {
      if (!draw) return;
      if (draw.next < 6) {
        if (!seek && clock >= draw.seekAt) { seek = balls.find((ball) => ball.n === draw.order[draw.next]); seekFrom = clock; }
        // Out as it passes the hole; if blocked, suction pulls it out
        const passing = seek && Math.abs(seek.x) < r * 2 && seek.y < -(R - r * 3);
        if (seek && (passing || clock - seekFrom > 0.9)) {
          balls = balls.filter((ball) => ball !== seek);
          movers.push({ n: seek.n, from: [cx + seek.x, cy + seek.y], born: clock, k: draw.next, a: seek.a, rise: passing ? 0.12 : 0.35 });
          seek = null;
          draw.seekAt = clock + 0.55;
          if (++draw.next === 6) power = 0.6;
        }
      }
      for (const m of movers) {
        const to = slot(m.k), age = clock - m.born, rise = m.rise, travel = 0.9 + to / path.length * 0.6;
        if (age < rise) {
          const k = (age / rise) ** 2;
          m.x = m.from[0] + (path[0][0] - m.from[0]) * k; m.y = m.from[1] + (path[0][1] - m.from[1]) * k; m.spin = m.a;
        } else {
          const k = Math.min(1, (age - rise) / travel), i = to * ease(k);
          [m.x, m.y] = at(i); m.spin = m.a + i * 1.5 / r;
          if (k === 1) { m.done = true; rail.push({ n: m.n, k: m.k, spin: m.spin }); }
        }
      }
      movers = movers.filter((m) => !m.done);
      if (draw.next === 6 && !movers.length && rail.length === 6) {
        if (draw.sortAt == null) draw.sortAt = clock + 0.4;
        const k = Math.min(1, Math.max(0, (clock - draw.sortAt) / 0.6));
        if (k > 0) {
          const sorted = rail.slice().sort((a, b) => a.n - b.n);
          for (const b of rail) {
            if (b.to == null) { b.to = sorted.indexOf(b); b.turn = b.spin; }
            b.t = ease(k);
            // and rolls upright, so every number reads at the end
            b.spin = b.turn + (Math.round(b.turn / TAU) * TAU - b.turn) * ease(k);
            b.hop = Math.sin(Math.PI * k) * (b.k === b.to ? 0 : r * 1.6);
          }
        }
        if (k === 1) { for (const b of rail) { b.k = b.to; b.to = null; b.t = 0; b.hop = 0; } finish(); }
      }
    };
    const finish = () => {
      const numbers = rail.map((b) => b.n).sort((a, b) => a - b);
      draw = null;
      tray.textContent = `뽑은 번호 ${numbers.join(", ")}`;
      power = 0.6; calmAt = performance.now() + 3000; stopBy = Infinity; // turn a moment, then settle
      button.disabled = false;
      button.textContent = "다시 뽑기";
    };

    const ballAt = (x, y, n, spin) => {
      context.fillStyle = BALL[ballColor(n)];
      context.beginPath(); context.arc(x, y, r, 0, TAU); context.fill();
      context.fillStyle = "rgba(255,255,255,0.45)";
      context.beginPath(); context.arc(x - r * 0.35, y - r * 0.38, r * 0.32, 0, TAU); context.fill();
      context.save(); context.translate(x, y); context.rotate(spin);
      context.fillStyle = "#1b1a17"; context.fillText(n, 0, r * 0.06);
      context.restore();
    };
    const tube = () => {
      context.beginPath();
      context.moveTo(...path[0]);
      for (let k = 1; k < path.length; k += 2) context.lineTo(...path[k]);
      context.lineTo(...path[path.length - 1]);
    };
    const paint = () => {
      context.clearRect(0, 0, W, H);
      context.font = `800 ${Math.round(r * 1.05)}px ${getComputedStyle(canvas).fontFamily}`;
      context.textAlign = "center";
      context.textBaseline = "middle";
      // The tube and rail: a gold rim around tinted glass
      context.lineCap = "round"; context.lineJoin = "round";
      tube(); context.lineWidth = 2 * half + 5; context.strokeStyle = "rgba(245,195,68,0.7)"; context.stroke();
      context.lineWidth = 2 * half; context.strokeStyle = "#0b2a55"; context.stroke();
      // The drum: glass, bubbles, balls, rim, glint
      context.save();
      context.beginPath(); context.arc(cx, cy, R, 0, TAU); context.fillStyle = "rgba(255,255,255,0.05)"; context.fill(); context.clip();
      if (power) {
        context.fillStyle = "rgba(255,255,255,0.16)";
        for (const bubble of bubbles) { context.beginPath(); context.arc(cx + bubble.x, cy + bubble.y, r * 0.22, 0, TAU); context.fill(); }
      }
      for (const b of balls) ballAt(cx + b.x, cy + b.y, b.n, b.a);
      context.restore();
      // The rim, open at the top where the tube takes the balls out
      const gap = Math.asin(Math.min(1, half / R));
      context.beginPath(); context.arc(cx, cy, R, -Math.PI / 2 + gap, Math.PI * 1.5 - gap); context.lineWidth = 3; context.strokeStyle = "rgba(245,195,68,0.8)"; context.stroke();
      context.beginPath(); context.arc(cx, cy, R * 0.88, Math.PI * 1.1, Math.PI * 1.45); context.lineWidth = 4; context.strokeStyle = "rgba(255,255,255,0.18)"; context.stroke();
      // Balls in the tube and on the rail, inside the glass
      for (const m of movers) ballAt(m.x, m.y, m.n, m.spin);
      for (const b of rail) {
        const i = b.to == null ? slot(b.k) : slot(b.k) + (slot(b.to) - slot(b.k)) * b.t;
        const [x, y] = at(i);
        ballAt(x, y - (b.hop || 0), b.n, b.spin);
      }
    };
    const loop = () => {
      running = true;
      let last = performance.now();
      const tick = (now) => {
        // Reduced motion on since the last frame: finish, rest once
        if (still()) { running = false; if (draw) skip(); if (!rested) settle(); return; }
        const dt = Math.min(0.03, (now - last) / 1000);
        last = now;
        clock += dt;
        physics(dt / 2); physics(dt / 2);
        rested = false;
        for (const bubble of bubbles) { bubble.y -= bubble.v * R * 1.6 * power * dt; if (bubble.y < -R) { bubble.y = R; bubble.x = (Math.random() - 0.5) * R; } }
        if (!draw && now > calmAt) power = 0; // air stops (real time)
        fell = power || draw ? 0 : fell + dt; // simulated fall time: slow devices finish the fall
        advance();
        paint();
        // Run while something moves; self-started motion ends by stopBy
        const timeUp = !draw && now > stopBy;
        if (timeUp) { stopBy = Infinity; settle(); }
        if (visible && !timeUp && (draw || power || fell < 1.8)) requestAnimationFrame(tick);
        else running = false;
      };
      requestAnimationFrame(tick);
    };
    const resume = () => {
      if (running || !visible) return;
      // Reduced motion: finish a draw and rest; otherwise show it as it is
      if (still()) { if (draw) { skip(); settle(); } else paint(); return; }
      loop();
    };
    // Blow a while: on coming into view and after a draw
    const wake = (seconds, by) => {
      if (!draw) power = 0.6;
      calmAt = performance.now() + seconds * 1000;
      stopBy = by ? performance.now() + by * 1000 : Infinity;
      fell = 0;
      resume();
    };
    // A packed heap at the bottom, at once (no simulation to wait for)
    const settle = () => {
      const spots = [], step = 2 * r + 0.5, rise = step * 0.87;
      for (let row = 0; spots.length < balls.length && row < 20; row++) {
        const y = R - r - row * rise;
        for (let x = -R + r + (row % 2) * step / 2; x <= R - r; x += step) if (Math.hypot(x, y) <= R - r) spots.push([x, y]);
      }
      spots.sort((a, b) => b[1] - a[1] || Math.abs(a[0]) - Math.abs(b[0]));
      balls.slice().sort(() => random() - 0.5).forEach((b, i) => { [b.x, b.y] = spots[i]; b.vx = b.vy = 0; });
      rested = true;
      paint();
    };
    // No motion: the six go straight to the rail
    const skip = () => {
      const numbers = draw ? draw.order.slice() : [];
      balls = balls.filter((b) => !numbers.includes(b.n));
      movers = []; seek = null; power = 0;
      rail = numbers.sort((a, b) => a - b).map((n, k) => ({ n, k, spin: 0 }));
      finish();
    };

    button.addEventListener("click", () => {
      button.disabled = true;
      fill(rail.map((b) => b.n));
      rail = []; movers = [];
      tray.textContent = "";
      draw = { order: drawNumbers(random).sort(() => random() - 0.5), next: 0, seekAt: clock + 1 };
      if (still()) { skip(); settle(); return; }
      power = 1; // blow harder for the draw
      calmAt = performance.now(); stopBy = Infinity; rested = false;
      resume();
    });
    const start = () => {
      lotto.classList.add("is-live"); // shown first, so fit() can measure it
      fit(); fill(Array.from({ length: 45 }, (_, i) => i + 1));
      button.hidden = false;
    };
    // Only on screen; coming back blows again
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && seen) { wake(2.6, 4.8); if (!running) paint(); }
    }).observe(lotto); // the canvas itself stays display: none until the machine is live
    new IntersectionObserver(([entry], observer) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      seen = true;
      start();
      if (still()) settle();
      else { balls.forEach((b) => { b.vy = -W * (0.5 + random()); b.vx = (random() - 0.5) * W; }); wake(2.6, 4.8); }
    }, { rootMargin: "200px" }).observe(lotto);
    // Reduced motion on (even off screen): finish and rest; off, in view: blow again
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const changed = () => {
      if (!seen) return;
      if (motion.matches) { if (draw) skip(); if (!rested) settle(); } else if (visible) wake(2.6, 4.8);
    };
    if (motion.addEventListener) motion.addEventListener("change", changed);
    else motion.addListener(changed); // Safari 13
    addEventListener("resize", () => { if (seen && canvas.clientWidth !== W) { fit(); paint(); } });
  }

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
}
