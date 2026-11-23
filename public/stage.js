// The stage: a section's blocks ([data-block]: the letters of a heading, the apps' icons) as real
// plastic blocks standing on a studded baseplate, lit, with shadows. Hand-written WebGL2, no
// library. The DOM still lays them out (so it is responsive and keyboard/pointer targets stay real
// elements); each 3D block stands exactly where its DOM block is, seen through an off-axis "window"
// camera whose eye follows the pointer. Frames are drawn only while something moves. Without
// WebGL2 the CSS blocks stay (host gets .no-stage).
(() => {
  if (typeof document === "undefined") return;
  const quiet = matchMedia("(prefers-reduced-motion: reduce)");
  const LIGHT = norm([-0.5, -0.74, 0.5]); // towards the light: left, up (y runs down), front
  const MAX = 16, PIXELS = 2.4e6;

  const PROJECT = `
uniform vec3 uEye; uniform vec2 uRes;
vec4 project(vec3 p) {
  float w = (uEye.z - p.z) / uEye.z;
  return vec4((2.0 * uEye.x / uRes.x - 1.0) * w + 2.0 * (p.x - uEye.x) / uRes.x,
    -((2.0 * uEye.y / uRes.y - 1.0) * w + 2.0 * (p.y - uEye.y) / uRes.y), 1.0253 * w - 0.2025, w);
}`;
  const SHADE = `
uniform vec3 uLight;
float shade(vec3 n) { return 0.3 + 0.36 * (0.5 - 0.5 * n.y) + 0.78 * max(dot(n, uLight), 0.0) + 0.1 * max(dot(n, normalize(vec3(0.8, -0.2, 0.55))), 0.0); }
vec3 lin(vec3 c) { return pow(c, vec3(2.2)); }
vec3 out_(vec3 c) { return pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2)); }`;

  const BLOCK_V = `#version 300 es
in vec3 aSign; in vec3 aDir;
uniform vec3 uInner; uniform float uRadius; uniform vec3 uPos; uniform mat3 uRot;
${PROJECT}
out vec3 vN; out vec3 vW; out vec3 vL; out vec3 vD;
void main() {
  vec3 lp = aSign * uInner + aDir * uRadius;
  vL = lp; vD = aDir; vN = uRot * aDir; vW = uRot * lp + uPos;
  gl_Position = project(vW);
}`;
  const BLOCK_F = `#version 300 es
precision highp float;
in vec3 vN; in vec3 vW; in vec3 vL; in vec3 vD;
uniform vec3 uEye; uniform vec3 uColor; uniform vec3 uInk; uniform vec4 uGlyph; uniform vec3 uInner; uniform float uRadius;
uniform float uFloorY; uniform vec3 uSky; uniform sampler2D uAtlas;
${SHADE}
out vec4 o;
void main() {
  vec3 N = normalize(vN), V = normalize(uEye - vW);
  vec3 base = uColor;
  float gloss = 1.0;
  if (uGlyph.z > 0.0) {
    // The front face's print (premultiplied): a letter in the block's ink, or an icon as it is
    vec2 uv = vL.xy / (2.0 * (uInner.xy + uRadius)) + 0.5;
    vec4 t = texture(uAtlas, uGlyph.xy + uv * uGlyph.zw) * smoothstep(0.75, 0.95, normalize(vD).z);
    base = mix(base, uInk.x < 0.0 ? t.rgb / max(t.a, 1e-3) : uInk, t.a);
  }
  vec3 c = lin(base) * shade(N) / 1.02;
  vec3 H = normalize(uLight + V);
  float nh = max(dot(N, H), 0.0);
  c += vec3(pow(nh, 70.0) * 0.42 + pow(nh, 14.0) * 0.07) * gloss;
  c += lin(uSky) * pow(1.0 - max(dot(N, V), 0.0), 3.0) * 0.16;
  // Darker towards the floor it stands on
  c *= mix(0.74, 1.0, smoothstep(0.0, (uInner.y + uRadius) * 1.1, uFloorY - vW.y));
  o = vec4(out_(c), 1.0);
}`;
  const FLOOR_V = `#version 300 es
in vec3 aPos;
${PROJECT}
out vec3 vW;
void main() { vW = aPos; gl_Position = project(aPos); }`;
  const FLOOR_F = `#version 300 es
precision highp float;
in vec3 vW;
uniform vec3 uEye; uniform vec3 uFloor; uniform vec3 uSky; uniform float uFloorY; uniform float uPitch; uniform vec2 uFog;
uniform vec4 uBox[${MAX}]; uniform vec2 uBoxY[${MAX}]; uniform int uCount;
${SHADE}
out vec4 o;
float sdBox(vec2 p, vec2 b, float r) { vec2 d = abs(p) - b + r; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - r; }
float segment(vec2 p, vec2 a, vec2 b) { vec2 pa = p - a, ba = b - a; return length(pa - ba * clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0)); }
void main() {
  vec2 q = vW.xz;
  float P = uPitch, r = P * 0.3, tall = P * 0.17, aa = length(fwidth(q)) * 0.75 + 1e-4;
  float eh = max(uFloorY - uEye.y, 1.0);
  vec2 D = (uEye.xz - q) * (tall / eh);       // where the view ray is at the studs' top
  vec2 G = uLight.xz / uLight.y;                // shadow shift per unit of height
  float flat_ = shade(vec3(0.0, -1.0, 0.0));
  float lit = 1.0;
  // A stud's top
  vec2 pt = q + D, c1 = (floor(pt / P) + 0.5) * P, c0 = (floor(q / P) + 0.5) * P;
  float top = 1.0 - smoothstep(-aa, aa, length(pt - c1) - r);
  // Its side, where the ray enters the cylinder below the top
  float side = 0.0, sideLit = 1.0;
  for (int i = 0; i < 2; i++) {
    vec2 c = i == 0 ? c0 : c1, m = q - c;
    float a = dot(D, D), b = dot(D, m), cc = dot(m, m) - r * r, disc = b * b - a * cc;
    if (disc > 0.0 && a > 1e-8) {
      float t = (-b + sqrt(disc)) / a;
      if (t >= 0.0 && t <= 1.0) { vec2 n = (m + D * t) / r; side = 1.0; sideLit = shade(vec3(n.x, 0.0, n.y)) / flat_; }
    }
  }
  // The stud's own shadow on the plate
  float own = 0.0;
  for (int i = 0; i < 2; i++) {
    vec2 c = i == 0 ? c0 : (floor((q - G * tall) / P) + 0.5) * P;
    own = max(own, 1.0 - smoothstep(-aa, aa, segment(c, q, q - G * tall) - r));
  }
  lit = mix(mix(1.0 - 0.3 * own, sideLit, side), 1.035, top);
  // Far away the studs blur into the plate; in front of the wall they soften, out of focus
  lit = mix(lit, 0.97, clamp(aa / (P * 0.3), 0.0, 1.0));
  lit = mix(lit, 0.985, 0.55 * smoothstep(0.0, P * 14.0, q.y));
  // The blocks' shadows: contact, then the cast shadow swept along the light
  float thrown = 0.0, contact = 0.0;
  for (int i = 0; i < ${MAX}; i++) {
    if (i >= uCount) break;
    vec4 b = uBox[i]; vec2 y = uBoxY[i];
    // Nothing of this block's shadow reaches here: skip it (most of the plate, most blocks)
    vec2 away = q - b.xy + G * (y.x + y.y) * 0.5;
    float far = length(G) * (y.y - y.x) * 0.5 + max(b.z, b.w) * 1.9 + y.y * 0.25 + 8.0;
    if (dot(away, away) > far * far) continue;
    float rr = min(b.z, b.w) * 0.3;
    contact = max(contact, (1.0 - smoothstep(0.0, b.z * 0.5 + y.x, sdBox(q - b.xy, b.zw, rr))) * (1.0 - smoothstep(0.0, b.z * 1.5, y.x)));
    for (int k = 0; k < 5; k++) {
      float h = mix(y.x, y.y, float(k) / 4.0), blur = 3.0 + h * 0.2;
      thrown = max(thrown, (1.0 - smoothstep(-blur, blur, sdBox(q - b.xy + G * h, b.zw, rr))) * (1.0 - 0.25 * smoothstep(0.0, b.z * 6.0, h)));
    }
  }
  vec3 c = lin(uFloor) * lit;
  c *= 1.0 - 0.5 * thrown;
  c *= 1.0 - 0.42 * contact;
  c = mix(c, lin(uSky), smoothstep(uFog.x, uFog.y, -q.y));
  o = vec4(out_(c), 1.0);
}`;

  function norm(v) { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  // Quaternions [x, y, z, w]
  const qmul = (a, b) => [
    a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0],
    a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2],
  ];
  const qnorm = (q) => { const l = Math.hypot(q[0], q[1], q[2], q[3]) || 1; return [q[0] / l, q[1] / l, q[2] / l, q[3] / l]; };
  const qaxis = (axis, angle) => { const s = Math.sin(angle / 2); return [axis[0] * s, axis[1] * s, axis[2] * s, Math.cos(angle / 2)]; };
  const qmix = (a, b, t) => { const d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3] < 0 ? -1 : 1; return qnorm(a.map((v, i) => v + (b[i] * d - v) * t)); };
  // Column-major mat3
  const qmat = ([x, y, z, w]) => [
    1 - 2 * (y * y + z * z), 2 * (x * y + z * w), 2 * (x * z - y * w),
    2 * (x * y - z * w), 1 - 2 * (x * x + z * z), 2 * (y * z + x * w),
    2 * (x * z + y * w), 2 * (y * z - x * w), 1 - 2 * (x * x + y * y),
  ];
  const rgb = (text) => { const m = text.match(/[\d.]+/g) || [0, 0, 0]; return [m[0] / 255, m[1] / 255, m[2] / 255]; };
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  // One rounded box for every shape: six faces of a cube whose points are pushed out along their
  // direction from an inner box (a sphere when the inner box is nothing). Flat faces stay flat:
  // each axis has two rows at 0, one for either side of the inner box.
  function mesh(steps) {
    const entries = [];
    for (let k = steps; k >= 0; k--) entries.push([-1, k / steps]);
    for (let k = 0; k <= steps; k++) entries.push([1, k / steps]);
    const n = entries.length, sign = [], dir = [], index = [];
    const warp = (x) => Math.tan(x * Math.PI / 4);
    for (let face = 0; face < 6; face++) {
      const w = face >> 1, u = (w + 1) % 3, v = (w + 2) % 3, s = face & 1 ? 1 : -1, start = sign.length / 3;
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
        const c = [0, 0, 0], g = [0, 0, 0];
        c[u] = warp(entries[i][0] * entries[i][1]); c[v] = warp(entries[j][0] * entries[j][1]); c[w] = s;
        g[u] = entries[i][0]; g[v] = entries[j][0]; g[w] = s;
        sign.push(...g); dir.push(...norm(c));
      }
      for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++) {
        const a = start + j * n + i;
        index.push(a, a + 1, a + n, a + 1, a + n + 1, a + n);
      }
    }
    return { sign: new Float32Array(sign), dir: new Float32Array(dir), index: new Uint16Array(index) };
  }

  // Shaders compile off the main thread where the browser can (KHR_parallel_shader_compile):
  // nothing here asks for a status until the driver says it is done, so the page never waits.
  function program(gl, vs, fs) {
    const p = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
      const s = gl.createShader(type);
      gl.shaderSource(s, source); gl.compileShader(s);
      gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    return { p, u: {} };
  }
  const linked = (gl, programs) => new Promise((resolve, reject) => {
    const parallel = gl.getExtension("KHR_parallel_shader_compile");
    const check = () => {
      if (gl.isContextLost()) return reject(new Error("no stage")); // or it would wait for ever
      if (parallel && !programs.every((item) => gl.getProgramParameter(item.p, parallel.COMPLETION_STATUS_KHR))) return setTimeout(check, 40);
      for (const item of programs) {
        if (!gl.getProgramParameter(item.p, gl.LINK_STATUS)) return reject(new Error("no stage"));
        for (let i = 0; i < gl.getProgramParameter(item.p, gl.ACTIVE_UNIFORMS); i++) {
          const name = gl.getActiveUniform(item.p, i).name.replace("[0]", "");
          item.u[name] = gl.getUniformLocation(item.p, name);
        }
      }
      resolve();
    };
    check();
  });

  // Setting a stage up is cut into short tasks, so the page stays responsive while it happens
  const breathe = () => new Promise((resolve) => setTimeout(resolve));

  async function start(canvas) {
    const host = canvas.parentElement, word = host.querySelector(".blocks");
    const els = [...host.querySelectorAll("[data-block]")];
    const gl = canvas.getContext("webgl2", { antialias: true, alpha: false });
    if (!gl || els.length > MAX) throw new Error("no stage");
    // The context can be taken away at any time (GPU reset, too many contexts), also while this
    // is still setting up: the DOM blocks come back and nothing more is drawn
    let dead = false;
    const alive = () => { if (dead) throw new Error("no stage"); };
    canvas.addEventListener("webglcontextlost", () => {
      dead = true;
      host.classList.remove("is-staged"); host.classList.add("no-stage");
      if (word) delete word.dataset.stage;
    });
    const blockP = program(gl, BLOCK_V, BLOCK_F), floorP = program(gl, FLOOR_V, FLOOR_F);
    await linked(gl, [blockP, floorP]);
    const shape = mesh(6);
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    for (const [name, data] of [["aSign", shape.sign], ["aDir", shape.dir]]) {
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      const at = gl.getAttribLocation(blockP.p, name);
      gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 3, gl.FLOAT, false, 0, 0);
    }
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, shape.index, gl.STATIC_DRAW);
    const floorVao = gl.createVertexArray(), floorBuffer = gl.createBuffer();
    gl.bindVertexArray(floorVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, floorBuffer);
    const floorAt = gl.getAttribLocation(floorP.p, "aPos");
    gl.enableVertexAttribArray(floorAt); gl.vertexAttribPointer(floorAt, 3, gl.FLOAT, false, 0, 0);
    gl.enable(gl.DEPTH_TEST);

    // Each front face, drawn once: a letter in the page's own font, or the icon the element shows
    // (cells as wide as the widest face is shown, within 256 to 640, and as tall as its shape)
    const shown = Math.max(...els.map((el) => el.offsetWidth)) || 1, stretch = Math.max(...els.map((el) => el.offsetHeight / (el.offsetWidth || 1)));
    const cell = Math.round(Math.min(640, Math.max(256, shown * Math.min(devicePixelRatio || 1, 2)))), tall = Math.round(cell * stretch);
    const cols = 4, atlas = document.createElement("canvas");
    atlas.width = cell * cols; atlas.height = tall * Math.ceil(els.length / cols);
    const pen = atlas.getContext("2d");
    pen.fillStyle = "#fff"; pen.textAlign = "center";
    const glyph = els.map((el, i) => {
      const x = (i % cols) * cell, y = Math.floor(i / cols) * tall, text = el.textContent.trim(), style = getComputedStyle(el);
      const high = cell * el.offsetHeight / (el.offsetWidth || 1);
      if (el.tagName === "IMG") pen.drawImage(el, x, y, cell, high);
      else if (text && !el.classList.contains("block--dot")) {
        pen.font = `${style.fontWeight} ${cell * parseFloat(style.fontSize) / el.offsetWidth}px ${style.fontFamily}`;
        if ("letterSpacing" in pen) pen.letterSpacing = style.letterSpacing === "normal" ? "0px" : `${parseFloat(style.letterSpacing) * cell / el.offsetWidth}px`;
        const m = pen.measureText(text);
        pen.fillText(text, x + cell / 2, y + high / 2 + (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2);
      } else return [0, 0, 0, 0];
      return [x / atlas.width, y / atlas.height, cell / atlas.width, high / atlas.height];
    });
    await breathe(); alive();
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    await breathe(); alive();

    const blocks = els.map((el, i) => {
      const css = getComputedStyle(el), ball = el.classList.contains("block--dot");
      const yaw = ball ? 0 : (hash(i + 3) - 0.5) * 0.1;
      return {
        el, ball, color: rgb(css.backgroundColor), ink: el.tagName === "IMG" ? [-1, 0, 0] : rgb(css.color), glyph: glyph[i],
        // data-block: how deep it is, in widths (a cube unless said)
        deep: Number(el.dataset.block) || 1, round: parseFloat(css.borderTopLeftRadius) / (el.offsetWidth || 1),
        rest: qaxis([0, 1, 0], yaw), back: ball ? 0 : hash(i + 11) * 0.06,
        home: [0, 0, 0], size: 1, p: [0, 0, 0], v: [0, 0, 0], q: [0, 0, 0, 1], w: [0, 0, 0], push: 0, mode: "off", t: 0,
      };
    });
    const sky = rgb(getComputedStyle(canvas).backgroundColor), floorColor = rgb(getComputedStyle(canvas).color);

    let W = 0, H = 0, floorY = 0, unit = 100, eye = [0, 0, 1400], aim = [0, 0], look = [0, 0], visible = false, running = false, entered = false, hover = -1, asleep = false;

    // Where the DOM put each block (layout offsets, so CSS transforms don't count)
    const measure = () => {
      if (asleep) return;
      const box = canvas.getBoundingClientRect();
      W = box.width; H = box.height;
      // Sharp, but never more pixels to shade than a modest laptop draws at 60 frames a second
      const ratio = Math.min(devicePixelRatio || 1, 2, Math.sqrt(PIXELS / Math.max(1, W * H)));
      canvas.width = Math.round(W * ratio); canvas.height = Math.round(H * ratio);
      const origin = (el) => { let x = 0, y = 0; for (let n = el; n && n !== host; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; } return [x, y]; };
      // Rows (the DOM's lines, bottom first) stand on each other, each as tall as its blocks
      const tops = blocks.map((b) => origin(b.el)[1]);
      const rows = [...new Set(tops.filter((top, i) => !blocks[i].ball))].sort((a, b) => b - a);
      const heights = rows.map((top) => Math.max(...blocks.filter((b, i) => !b.ball && tops[i] === top).map((b) => b.el.offsetHeight)));
      unit = blocks[0].el.offsetWidth;
      floorY = Math.max(...blocks.map((b, i) => tops[i] + b.el.offsetHeight));
      blocks.forEach((b, i) => {
        const [x] = origin(b.el);
        b.size = b.el.offsetWidth;
        const high = b.el.offsetHeight, row = b.ball ? 0 : rows.indexOf(tops[i]);
        b.half = [b.size / 2, high / 2, b.size * b.deep / 2];
        b.radius = b.ball ? b.size / 2 : Math.min(b.size * b.round, b.half[2] * 0.92);
        // A ball rests on the plate
        b.home = [x + b.size / 2, floorY - heights.slice(0, row).reduce((sum, h) => sum + h, 0) - high / 2, -b.half[2] - b.back * unit];
        if (b.mode === "rest") { b.p = [...b.home]; b.q = [...b.rest]; }
      });
      gl.bindBuffer(gl.ARRAY_BUFFER, floorBuffer);
      const far = -9000, near = 1100, x0 = -9000, x1 = W + 9000;
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([x0, floorY, far, x1, floorY, far, x0, floorY, near, x1, floorY, far, x1, floorY, near, x0, floorY, near]), gl.DYNAMIC_DRAW);
      wake();
    };

    // The box's reach along a world axis (row of its rotation), for the floor and its shadow
    const reach = (b, m, row) => b.ball ? b.size / 2 : Math.abs(m[row]) * b.half[0] + Math.abs(m[row + 3]) * b.half[1] + Math.abs(m[row + 6]) * b.half[2];

    // only: "floor" or "blocks" draws just that (the warm-up below); otherwise the whole frame
    const paint = (only) => {
      const top = Math.min(...blocks.map((b) => b.home[1] - b.half[1]));
      // The eye: above the wall, following the pointer and the scroll (fixed for reduced motion)
      const gone = quiet.matches ? 0 : Math.min(1, Math.max(0, -canvas.getBoundingClientRect().top / Math.max(H, 1)));
      eye = [W / 2 + look[0] * W * 0.22, top - unit * (1.5 + gone * 1.6) + look[1] * unit * 0.9, Math.max(900, W * 0.95)];
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(sky[0], sky[1], sky[2], 1);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const boxes = new Float32Array(MAX * 4), heights = new Float32Array(MAX * 2);
      const mats = blocks.map((b) => qmat(b.q));
      let count = 0;
      blocks.forEach((b, i) => {
        if (only || b.mode === "wait" || b.mode === "off" || b.el.classList.contains("is-away")) return;
        const m = mats[i], up = reach(b, m, 1);
        boxes.set([b.p[0], b.p[2], reach(b, m, 0), reach(b, m, 2)], count * 4);
        heights.set([Math.max(0, floorY - (b.p[1] + up)), Math.max(0, floorY - (b.p[1] - up))], count * 2);
        count++;
      });
      gl.useProgram(floorP.p);
      gl.uniform3fv(floorP.u.uEye, eye); gl.uniform2f(floorP.u.uRes, W, H); gl.uniform3fv(floorP.u.uLight, LIGHT);
      gl.uniform3fv(floorP.u.uFloor, floorColor); gl.uniform3fv(floorP.u.uSky, sky);
      gl.uniform1f(floorP.u.uFloorY, floorY); gl.uniform1f(floorP.u.uPitch, unit * 0.21); gl.uniform2f(floorP.u.uFog, unit * 3, unit * 24);
      gl.uniform4fv(floorP.u.uBox, boxes); gl.uniform2fv(floorP.u.uBoxY, heights); gl.uniform1i(floorP.u.uCount, count);
      gl.bindVertexArray(floorVao);
      if (only !== "blocks") gl.drawArrays(gl.TRIANGLES, 0, 6);
      if (only === "floor") return;
      gl.useProgram(blockP.p);
      gl.uniform3fv(blockP.u.uEye, eye); gl.uniform2f(blockP.u.uRes, W, H); gl.uniform3fv(blockP.u.uLight, LIGHT);
      gl.uniform3fv(blockP.u.uSky, sky); gl.uniform1f(blockP.u.uFloorY, floorY); gl.uniform1i(blockP.u.uAtlas, 0);
      gl.bindVertexArray(vao);
      blocks.forEach((b, i) => {
        if (only ? i > 0 : b.mode === "wait" || b.mode === "off" || b.el.classList.contains("is-away")) return;
        gl.uniform3f(blockP.u.uInner, b.half[0] - b.radius, b.half[1] - b.radius, b.half[2] - b.radius); gl.uniform1f(blockP.u.uRadius, b.radius);
        gl.uniform3f(blockP.u.uPos, b.p[0], b.p[1], b.p[2] + b.push); gl.uniformMatrix3fv(blockP.u.uRot, false, mats[i]);
        gl.uniform3fv(blockP.u.uColor, b.color); gl.uniform3fv(blockP.u.uInk, b.ink); gl.uniform4fv(blockP.u.uGlyph, b.glyph);
        gl.drawElements(gl.TRIANGLES, shape.index.length, gl.UNSIGNED_SHORT, 0);
      });
    };

    // Motion. drop: falls from above onto its place. fly: thrown, tumbling, bouncing on the plate.
    // back: lifted home again. rest: still.
    const GRAVITY = 5200;
    const step = (dt, now) => {
      let moving = false;
      for (const [i, b] of blocks.entries()) {
        const want = i === hover && b.mode === "rest" ? unit * 0.16 : 0;
        if (Math.abs(want - b.push) > 0.2) { b.push += (want - b.push) * Math.min(1, dt * 14); moving = true; } else b.push = want;
        if (b.mode === "wait") { if (now >= b.t) { b.mode = "drop"; b.p = [b.home[0], b.home[1] - H - unit * 2, b.home[2]]; b.v = [0, 0, 0]; b.q = qmul(b.rest, qaxis(norm([hash(i) - 0.5, 0.2, hash(i + 5) - 0.5]), 0.5)); } moving = true; continue; }
        if (b.mode === "drop") {
          b.v[1] += GRAVITY * dt; b.p[1] += b.v[1] * dt;
          b.p[0] = b.home[0]; b.p[2] = b.home[2]; // its place may have moved (a resize) while it falls
          b.q = qmix(b.q, b.rest, Math.min(1, dt * 7));
          if (b.p[1] >= b.home[1]) {
            b.p[1] = b.home[1];
            if (b.v[1] < 260) { b.mode = "rest"; b.q = [...b.rest]; b.v = [0, 0, 0]; } else b.v[1] *= -0.24;
          }
          moving = true;
        } else if (b.mode === "fly") {
          b.v[1] += GRAVITY * 0.55 * dt;
          for (let k = 0; k < 3; k++) b.p[k] += b.v[k] * dt;
          b.q = qnorm(qmul(qaxis(norm(b.w), Math.hypot(...b.w) * dt), b.q));
          const m = qmat(b.q), up = reach(b, m, 1);
          if (b.p[1] + up > floorY) {
            b.p[1] = floorY - up;
            if (b.v[1] > 0) b.v[1] *= -0.36;
            b.v[0] *= 0.82; b.v[2] *= 0.82;
            if (!b.ball) {
              // On the plate it turns towards lying flat: the axis nearest to up swings upright
              let best = 0;
              for (let k = 1; k < 3; k++) if (Math.abs(m[k * 3 + 1]) > Math.abs(m[best * 3 + 1])) best = k;
              const axis = [m[best * 3], m[best * 3 + 1], m[best * 3 + 2]], torque = cross(axis, [0, Math.sign(axis[1]) || 1, 0]);
              for (let k = 0; k < 3; k++) b.w[k] = b.w[k] * (1 - Math.min(1, dt * 9)) + torque[k] * 46 * dt;
            } else for (let k = 0; k < 3; k++) b.w[k] *= 1 - Math.min(1, dt * 2);
          }
          if (b.p[0] < unit * 0.5 || b.p[0] > W - unit * 0.5) { b.p[0] = Math.min(W - unit * 0.5, Math.max(unit * 0.5, b.p[0])); b.v[0] *= -0.5; }
          if (b.p[2] > unit * 0.6 || b.p[2] < -unit * 7) { b.p[2] = Math.min(unit * 0.6, Math.max(-unit * 7, b.p[2])); b.v[2] *= -0.5; }
          if (now >= b.t) { b.mode = "back"; b.from = [[...b.p], [...b.q]]; b.t = now; }
          moving = true;
        } else if (b.mode === "back") {
          const t = Math.min(1, (now - b.t) / 620), k = 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2; // easeOutBack
          for (let n = 0; n < 3; n++) b.p[n] = b.from[0][n] + (b.home[n] - b.from[0][n]) * k;
          b.p[1] -= Math.sin(Math.PI * t) * unit * 0.9;
          b.q = qmix(b.from[1], b.rest, Math.min(1, t * 1.15));
          if (t >= 1) { b.mode = "rest"; b.p = [...b.home]; b.q = [...b.rest]; }
          moving = true;
        }
      }
      // Thrown blocks push each other apart a little
      for (let i = 0; i < blocks.length; i++) for (let j = i + 1; j < blocks.length; j++) {
        const a = blocks[i], b = blocks[j];
        if (a.mode !== "fly" || b.mode !== "fly") continue;
        const d = [b.p[0] - a.p[0], b.p[1] - a.p[1], b.p[2] - a.p[2]], gap = Math.hypot(...d) || 1, min = (a.size + b.size) * 0.5;
        if (gap < min) for (let k = 0; k < 3; k++) { const f = d[k] / gap * (min - gap) * 0.5; a.p[k] -= f; b.p[k] += f; a.v[k] -= f * 14; b.v[k] += f * 14; }
      }
      for (let k = 0; k < 2; k++) if (Math.abs(aim[k] - look[k]) > 0.0015) { look[k] += (aim[k] - look[k]) * Math.min(1, dt * 5); moving = true; }
      return moving;
    };

    let last = 0;
    const frame = (now) => {
      if (dead || !visible) { running = false; return; }
      const dt = Math.min(0.033, (now - last) / 1000 || 0.016);
      last = now;
      const moving = step(dt, now);
      paint();
      // Only now, with a frame drawn, do the DOM blocks give way to the stage
      host.classList.add("is-staged");
      if (moving && visible) requestAnimationFrame(frame); else running = false;
    };
    // Off screen nothing is drawn; coming into view draws the frame that was owed
    const wake = () => { if (!running && visible && !dead) { running = true; last = performance.now(); requestAnimationFrame(frame); } };

    // The entrance: the bottom row lands first
    const enter = () => {
      if (entered) return;
      entered = true;
      const now = performance.now();
      // Where the CSS blocks have already started to drop by themselves (the first screen does
      // after a delay, for when this script is slow), the stage takes over standing, not with a
      // second entrance. Asked of the animation itself (its progress, which a timed drop and the
      // contact's scroll-driven one both report), so both use one clock.
      const drop = els[0].getAnimations ? els[0].getAnimations()[0] : null;
      const late = !!drop && drop.effect.getComputedTiming().progress > 0;
      const order = blocks.map((b, i) => i).sort((a, b) => blocks[b].home[1] - blocks[a].home[1] || blocks[a].home[0] - blocks[b].home[0]);
      order.forEach((i, n) => {
        const b = blocks[i];
        if (quiet.matches || late) { b.mode = "rest"; b.p = [...b.home]; b.q = [...b.rest]; } else { b.mode = "wait"; b.t = now + 120 + n * 75; }
      });
      wake();
    };
    // A tap throws them; they stack again
    const scatter = (from) => {
      if (dead || quiet.matches || blocks.some((b) => b.mode !== "rest")) return;
      const now = performance.now(), origin = from ? from.home : [W / 2, floorY, 0];
      blocks.forEach((b, i) => {
        const away = b.p[0] - origin[0] || (hash(i) - 0.5);
        b.mode = "fly"; b.t = now + 2300 + i * 55;
        b.v = [Math.sign(away) * (180 + hash(i + 1) * 560) + (hash(i + 2) - 0.5) * 320, -(900 + hash(i + 7) * 1000), (hash(i + 4) - 0.72) * 1300];
        b.w = [(hash(i + 8) - 0.5) * 16, (hash(i + 9) - 0.5) * 16, (hash(i + 10) - 0.5) * 16];
      });
      wake();
    };

    // A wall of letters can be thrown; other blocks (links) only lift under the pointer
    if (word) {
      word.dataset.stage = "on";
      word.addEventListener("click", (event) => { const el = event.target.closest("[data-block]"); scatter(blocks.find((b) => b.el === el)); });
      const hint = word.nextElementSibling;
      if (hint && hint.matches("[data-blocks-hint]")) { hint.hidden = quiet.matches; hint.addEventListener("click", () => scatter()); }
    }
    host.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;
      const box = canvas.getBoundingClientRect();
      aim = quiet.matches ? [0, 0] : [((event.clientX - box.left) / box.width - 0.5) * 2, ((event.clientY - box.top) / box.height - 0.5) * 2];
      const over = event.target.closest && (event.target.closest("[data-block]") || event.target.closest("a"));
      hover = quiet.matches || !over ? -1 : blocks.findIndex((b) => b.el === over || over.contains(b.el));
      wake();
    });
    host.addEventListener("pointerleave", () => { aim = [0, 0]; hover = -1; wake(); });
    addEventListener("scroll", () => { if (visible && !quiet.matches) wake(); }, { passive: true });
    // The driver builds each program's pipeline at its first draw: one draw each, a task apart,
    // on the still-hidden canvas, before anything can ask for a real frame
    measure();
    paint("floor"); await breathe(); alive();
    paint("blocks"); await breathe(); alive();
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) wake(); }).observe(canvas);
    // A frame is drawn a little before it scrolls in, so the stage is there when it arrives. A
    // screen away or more, the canvas shrinks to a pixel and gives its drawing memory back (a
    // page holds several stages; a phone should pay for the one or two it is near).
    // (The margin is the screen's height in pixels: a percentage is read against its width. It is
    // made again when the height changes by more than a phone's address bar.)
    let far, farAt = 0;
    const watchFar = () => {
      if (far && Math.abs(innerHeight - farAt) < 160) return;
      farAt = innerHeight;
      if (far) far.disconnect();
      far = new IntersectionObserver(([entry]) => {
        if (dead) return;
        if (!entry.isIntersecting) { asleep = true; canvas.width = canvas.height = 1; return; }
        if (asleep) { asleep = false; measure(); }
        if (!running) { paint(); host.classList.add("is-staged"); } // already on screen: its own frame does it
      }, { rootMargin: `${innerHeight}px 0px` });
      far.observe(canvas);
    };
    addEventListener("resize", watchFar);
    watchFar();
    // They drop in once half of them can be seen (all of them together: the heading, or the list
    // they are in, whichever row of it comes into view first)
    new IntersectionObserver(([entry], watch) => { if (entry.isIntersecting) { watch.disconnect(); enter(); } }, { threshold: 0.5 }).observe(word || els[0].closest("ul") || els[0]);
    new ResizeObserver(measure).observe(host);
    // A class on the dot (the rolling full stop leaving or landing) changes what is drawn
    for (const b of blocks) if (b.ball) new MutationObserver(wake).observe(b.el, { attributes: true, attributeFilter: ["class"] });

  }

  // The bar on top is clear over the blue plates. CSS does it with a view timeline; where there is
  // none, this class does (see .masthead in globals.css).
  const bar = document.querySelector(".masthead"), plates = [...document.querySelectorAll(".hero, .home-screen")];
  if (bar && plates.length && !(CSS.supports("animation-timeline: view()") && CSS.supports("timeline-scope: --plate"))) {
    // Only the line at the very top of the screen counts (in pixels: a percentage is not read
    // the same way everywhere), so the observer is made again when the window changes height
    let watch;
    const watchBar = () => {
      if (watch) watch.disconnect();
      const under = new Set();
      watch = new IntersectionObserver((entries) => {
        for (const entry of entries) under[entry.isIntersecting ? "add" : "delete"](entry.target);
        bar.classList.toggle("is-over", under.size > 0);
      }, { rootMargin: `0px 0px -${Math.max(0, innerHeight - 2)}px 0px` });
      for (const plate of plates) watch.observe(plate);
    };
    addEventListener("resize", watchBar);
    watchBar();
  }

  const boot = async (canvas) => {
    try {
      // The faces need the page's font and the icons before they are drawn
      // (a lazy image is asked for now: its stage is about to need it)
      await Promise.all([document.fonts && document.fonts.ready, ...[...canvas.parentElement.querySelectorAll("img[data-block]")].map((img) => { img.loading = "eager"; return img.decode(); })]);
      await start(canvas);
    } catch { canvas.parentElement.classList.add("no-stage"); }
  };
  // Opening the page sets up only the stage on screen. The others wait for the first scroll, and
  // then each for the page to come near it.
  const stages = [...document.querySelectorAll("canvas[data-stage]")], begun = new Set();
  const begin = (canvas) => {
    if (begun.has(canvas)) return;
    begun.add(canvas); first.unobserve(canvas); if (soon) soon.unobserve(canvas);
    boot(canvas);
  };
  // After the first scroll: whatever comes within 0.6 of a screen (in pixels of the screen as it
  // is now, so the observer is made again when its height changes much)
  let soon, soonAt = 0, scrolled = false;
  const watchSoon = () => {
    if (!scrolled || (soon && Math.abs(innerHeight - soonAt) < 160)) return;
    soonAt = innerHeight;
    if (soon) soon.disconnect();
    soon = new IntersectionObserver((entries) => { for (const entry of entries) if (entry.isIntersecting) begin(entry.target); }, { rootMargin: `${Math.round(innerHeight * 0.6)}px 0px` });
    for (const canvas of stages) if (!begun.has(canvas)) soon.observe(canvas);
  };
  // Before any scroll: whatever really shows (an edge that only touches the screen does not).
  // Of several showing as the page opens, the one most on screen first, the rest a moment later.
  let opened = false;
  const first = new IntersectionObserver((entries) => {
    const showing = entries.filter((entry) => entry.intersectionRatio > 0).sort((a, b) => b.intersectionRect.height - a.intersectionRect.height);
    showing.forEach((entry, i) => { if (opened || i === 0) begin(entry.target); else setTimeout(begin, 1500, entry.target); });
    opened = true;
  }, { threshold: [0, 1e-4] }); // the second step tells one visible pixel from a touching edge
  addEventListener("scroll", () => { scrolled = true; watchSoon(); }, { once: true, passive: true });
  addEventListener("resize", watchSoon);
  for (const canvas of stages) first.observe(canvas);
})();
