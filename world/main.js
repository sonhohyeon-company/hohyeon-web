// The world behind the home page: one set of toy bricks on a studded plate, built into a different
// thing for every scene. Scrolling carries the bricks from one build to the next (they leave from the
// top, fly over, and land from the ground up); the page's own layout says where each build stands
// (a [data-spot] box per [data-scene] section), so the canvas never needs its own breakpoints.
// three.js draws it: real shadows, plastic that catches the room. Nothing moves, nothing is drawn.
// Bundled to public/world.js by scripts/build-world.mjs.
import {
  BoxGeometry, CanvasTexture, Color, CylinderGeometry, DataTexture, DirectionalLight, Fog, HemisphereLight, InstancedBufferAttribute,
  InstancedMesh, LinearFilter, LinearMipmapLinearFilter, Mesh, MeshBasicMaterial, MeshStandardMaterial, NeutralToneMapping, PCFShadowMap,
  PerspectiveCamera, Plane, PlaneGeometry, PMREMGenerator, Raycaster, RepeatWrapping, RGBAFormat, Scene, SRGBColorSpace,
  Vector2, Vector3, WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { balls, draw, duck, phone, wall, yours } from "./shapes.js";

const N = 1900; // bricks in the box: the largest build (twelve typed letters) and a few to spare
const FOV = 30, PIXELS = 1.8e6, ATLAS = 2048, CELL = 192, TRIP = 1300; // TRIP: the least a whole rebuild takes, ms // PIXELS: more than this is drawn smaller and stretched (integrated graphics keep 60 frames)
const root = document.documentElement;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const canvas = document.querySelector("canvas[data-world]");
const sections = [...document.querySelectorAll("[data-scene]")];

if (canvas && sections.length) start().catch(() => root.classList.add("no-world"));

// Setting up is a handful of short tasks, not one long one: the page stays responsive meanwhile
function breathe() { return new Promise((resolve) => setTimeout(resolve)); }

async function start() {
  // No graphics card behind WebGL (software drawing): the still pictures serve better than a
  // world at a few frames a second, so this throws and the page keeps them
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance", failIfMajorPerformanceCaveat: true });
  if (!renderer.capabilities.isWebGL2) throw new Error("WebGL2");
  await breathe();
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.toneMapping = NeutralToneMapping;
  renderer.toneMappingExposure = 1.08;

  const world = new Scene();
  world.background = new Color();
  world.fog = new Fog(0, 1, 2);
  // The room the plastic reflects (made on the graphics card, so made again if its memory is lost)
  const furnish = () => {
    const room = new PMREMGenerator(renderer);
    if (world.environment) world.environment.dispose();
    world.environment = room.fromScene(new RoomEnvironment(), 0.04).texture;
    room.dispose();
  };
  furnish();
  world.environmentIntensity = 0.55;
  const camera = new PerspectiveCamera(FOV, 1, 1, 900);
  await breathe();

  const sun = new DirectionalLight(0xffffff, 2.5);
  sun.position.set(-24, 44, 34);
  sun.castShadow = true;
  const coarse = matchMedia("(pointer: coarse)").matches;
  sun.shadow.mapSize.set(coarse ? 1024 : 2048, coarse ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -36, right: 36, top: 38, bottom: -22, near: 1, far: 150 });
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.04;
  sun.shadow.radius = 2.5;
  world.add(sun, new HemisphereLight(0xffffff, 0x8892a6, 0.9));

  // The plate: studs as a bump and a shade, tiled once per unit (the bricks carry real studs)
  const plate = new MeshStandardMaterial({ roughness: 0.42, map: studs(false), normalMap: studs(true) });
  plate.normalScale = new Vector2(1.1, 1.1);
  for (const map of [plate.map, plate.normalMap]) {
    map.wrapS = map.wrapT = RepeatWrapping;
    map.repeat.set(600, 600);
    map.anisotropy = renderer.capabilities.getMaxAnisotropy();
  }
  const floor = new Mesh(new PlaneGeometry(600, 600), plate);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  world.add(floor);

  // The pictures printed on bricks: letters, numbers and lines as masks (the brick's ink colours
  // them), the app's capture as it is. One sheet, a cell per picture, drawn when first needed.
  const sheet = document.createElement("canvas");
  sheet.width = sheet.height = ATLAS;
  const pen = sheet.getContext("2d");
  pen.fillStyle = "#000";
  pen.fillRect(0, 0, ATLAS, ATLAS);
  const atlas = new CanvasTexture(sheet);
  atlas.minFilter = LinearMipmapLinearFilter;
  atlas.magFilter = LinearFilter;
  atlas.anisotropy = 4;
  const family = getComputedStyle(document.body).fontFamily;
  // The capture takes the left; the small cells fill the rest row by row
  const SHOT = [8, 8, 576, 1008];
  let cells = new Map(), next = 0;
  const shot = new Image();
  function cellRect(name) {
    let cell = cells.get(name);
    if (cell) return cell;
    if (name === "shot") {
      cell = SHOT;
      pen.fillStyle = "#fff";
      pen.fillRect(...cell);
    } else {
      const columns = Math.floor((ATLAS - 600) / (CELL + 8)), rows = Math.floor(ATLAS / (CELL + 8));
      // Full (a visitor typed a great many different letters): start the small cells over
      if (next >= columns * rows) { next = 0; cells = new Map(cells.has("shot") ? [["shot", SHOT]] : []); stale = true; }
      cell = [600 + (next % columns) * (CELL + 8), 4 + Math.floor(next / columns) * (CELL + 8), CELL, CELL];
      next++;
      const [x, y, w, h] = cell;
      pen.fillStyle = "#000";
      pen.fillRect(x - 4, y - 4, w + 8, h + 8);
      pen.fillStyle = "#fff";
      if (name === "lines") {
        pen.beginPath();
        pen.roundRect(x + w * 0.16, y + h * 0.24, w * 0.68, h * 0.17, h * 0.08);
        pen.roundRect(x + w * 0.16, y + h * 0.58, w * 0.44, h * 0.17, h * 0.08);
        pen.fill();
      } else {
        const text = name.slice(1), number = name[0] === "N";
        pen.font = `800 ${Math.round(h * (number ? (text.length > 1 ? 0.5 : 0.58) : 0.74))}px ${family}`;
        pen.textAlign = "center";
        pen.textBaseline = "alphabetic";
        const box = pen.measureText(text);
        // Centred on the ink for numbers and capitals; letters share one baseline as in a line of type
        const y0 = number ? y + h / 2 + (box.actualBoundingBoxAscent - box.actualBoundingBoxDescent) / 2 : y + h * 0.76;
        pen.fillText(text, x + w / 2, y0, w * 0.9);
      }
    }
    cells.set(name, cell);
    atlas.needsUpdate = true;
    return cell;
  }
  let stale = false; // the sheet started over: every pose must look its cells up again

  // One brick: a rounded cube with a stud, drawn N times
  const stud = new CylinderGeometry(0.3, 0.3, 0.19, 12);
  stud.translate(0, 0.5 + 0.095, 0);
  const brick = mergeGeometries([new RoundedBoxGeometry(1, 1, 1, 1, 0.075), stud.toNonIndexed()]);
  const plastic = new MeshStandardMaterial({ roughness: 0.3 });
  plastic.onBeforeCompile = (shader) => {
    shader.uniforms.uAtlas = { value: atlas };
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", `#include <common>
attribute vec4 aPrintA; attribute vec4 aPrintB; attribute vec3 aInkA; attribute vec3 aInkB; attribute float aU;
varying vec4 vPrint; varying vec3 vInkA; varying vec3 vInkB; varying vec2 vShow;`)
      .replace("#include <begin_vertex>", `#include <begin_vertex>
vec2 face = position.xy + 0.5;
vPrint = vec4(aPrintA.xy + face * aPrintA.zw, aPrintB.xy + face * aPrintB.zw);
vInkA = aInkA; vInkB = aInkB;
// Only on the front face of the cube (not its stud), fading as the brick leaves and once it lands
float front = smoothstep(0.55, 0.9, normal.z) * step(position.y, 0.5);
vShow = front * vec2((1.0 - smoothstep(0.0, 0.18, aU)) * step(1e-5, aPrintA.z), smoothstep(0.82, 1.0, aU) * step(1e-5, aPrintB.z));`);
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `#include <common>
uniform sampler2D uAtlas; varying vec4 vPrint; varying vec3 vInkA; varying vec3 vInkB; varying vec2 vShow;
vec4 printed(vec2 uv, vec3 ink) {
  vec4 p = texture2D(uAtlas, uv);
  return ink.r < 0.0 ? vec4(pow(p.rgb, vec3(2.2)), 1.0) : vec4(ink, p.r);
}`)
      .replace("#include <color_fragment>", `#include <color_fragment>
vec4 pa = printed(vPrint.xy, vInkA), pb = printed(vPrint.zw, vInkB);
diffuseColor.rgb = mix(diffuseColor.rgb, pa.rgb, pa.a * vShow.x);
diffuseColor.rgb = mix(diffuseColor.rgb, pb.rgb, pb.a * vShow.y);`);
  };
  const bricks = new InstancedMesh(brick, plastic, N);
  bricks.frustumCulled = false;
  bricks.receiveShadow = true;
  bricks.instanceColor = new InstancedBufferAttribute(new Float32Array(N * 3), 3);
  const attribute = (name, size) => {
    const item = new InstancedBufferAttribute(new Float32Array(N * size), size);
    brick.setAttribute(name, item);
    return item;
  };
  const aPrintA = attribute("aPrintA", 4), aPrintB = attribute("aPrintB", 4), aInkA = attribute("aInkA", 3), aInkB = attribute("aInkB", 3), aU = attribute("aU", 1);
  // Their shadows are cast by plain boxes in the same places (a twelfth of the triangles; the
  // difference is a rounded edge and a stud nobody can see in a shadow)
  const shades = new InstancedMesh(new BoxGeometry(1, 1, 1), new MeshBasicMaterial({ colorWrite: false, depthWrite: false }), N);
  shades.instanceMatrix = bricks.instanceMatrix;
  shades.frustumCulled = false;
  shades.castShadow = true;
  world.add(bricks, shades);

  // Every brick's own habits, the same on every visit
  let seed = 20151;
  const random = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const park = new Float32Array(N * 3), axis = new Float32Array(N * 3), sway = new Float32Array(N * 2), dice = new Float32Array(N * 2);
  for (let i = 0; i < N; i++) {
    park.set([(random() - 0.5) * 56, 34 + random() * 14, (random() - 0.5) * 14], i * 3);
    const a = random() * Math.PI * 2, h = random() * 2 - 1, r = Math.sqrt(1 - h * h);
    axis.set([r * Math.cos(a), h, r * Math.sin(a)], i * 3);
    sway.set([(random() - 0.5) * 7, (random() - 0.5) * 9], i * 2);
    dice.set([random(), random()], i * 2);
  }

  // The scenes, in page order
  const tint = new Color();
  const build = { wall: () => wall(["I", "build", "things."]), balls: () => balls(draw(Math.random)), phone, duck, yours: () => yours(typed()) };
  const field = document.querySelector("[data-build]");
  const typed = () => field ? field.value : "";
  const scenes = sections.map((el) => {
    const style = getComputedStyle(el), shape = build[el.dataset.scene]();
    return {
      el, spot: el.querySelector("[data-spot]"), shape, size: [...shape.size], map: null, pose: null,
      yaw: Number(el.dataset.yaw || 8) * Math.PI / 180, pitch: Number(el.dataset.pitch || 9) * Math.PI / 180,
      sky: new Color(style.getPropertyValue("--sky").trim()), plate: new Color(style.getPropertyValue("--plate").trim()),
    };
  });
  const last = scenes.length - 1;
  await breathe();

  // Which brick takes which place in a build. A brick whose place keeps its id stays; the others
  // keep their left-to-right order (or are shuffled), and bricks from the box fill what is left.
  function assign(before, shape, shuffle) {
    const map = new Int32Array(N).fill(-1), slots = shape.bricks;
    if (!before) {
      for (let i = 0; i < Math.min(N, slots.length); i++) map[i] = i;
      return map;
    }
    const byId = new Map(slots.map((slot, s) => [slot.id, s])), taken = new Uint8Array(slots.length), movers = [], spare = [];
    for (let i = 0; i < N; i++) {
      const s = before.map[i];
      if (s < 0) { spare.push(i); continue; }
      const same = byId.get(before.shape.bricks[s].id);
      if (!shuffle && same !== undefined && !taken[same]) { map[i] = same; taken[same] = 1; } else movers.push(i);
    }
    const open = [];
    for (let s = 0; s < slots.length; s++) if (!taken[s]) open.push(s);
    if (shuffle) {
      for (const list of [movers, open]) for (let i = list.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [list[i], list[j]] = [list[j], list[i]];
      }
    } else {
      const key = (b) => b.x + b.y * 0.03;
      movers.sort((a, b) => key(before.shape.bricks[before.map[a]]) - key(before.shape.bricks[before.map[b]]));
      open.sort((a, b) => key(slots[a]) - key(slots[b]));
    }
    const m = movers.length, o = open.length;
    if (m >= o) for (let j = 0; j < o; j++) map[movers[Math.floor((j + 0.5) * m / o)]] = open[j];
    else {
      const used = new Uint8Array(o);
      for (let j = 0; j < m; j++) { const s = Math.floor((j + 0.5) * o / m); map[movers[j]] = open[s]; used[s] = 1; }
      for (let s = 0, f = 0; s < o && f < spare.length; s++) if (!used[s]) map[spare[f++]] = open[s];
    }
    return map;
  }

  // A build as every brick sees it: where it stands, how it is turned, its colour and its print
  const blank = () => ({ pos: new Float32Array(N * 3), quat: new Float32Array(N * 4), col: new Float32Array(N * 3), scl: new Float32Array(N), prt: new Float32Array(N * 4), ink: new Float32Array(N * 3) });
  function pose(map, shape) {
    const p = blank();
    for (let i = 0; i < N; i++) {
      const s = map[i], i3 = i * 3, i4 = i * 4;
      if (s < 0) {
        p.pos.set(park.subarray(i3, i3 + 3), i3);
        p.quat[i4 + 3] = 1;
        p.col.fill(1, i3, i3 + 3);
        continue;
      }
      const b = shape.bricks[s];
      p.pos.set([b.x, b.y, b.z], i3);
      p.quat.set(b.q || [0, 0, 0, 1], i4);
      p.scl[i] = 1;
      tint.setHex(b.c);
      p.col.set([tint.r, tint.g, tint.b], i3);
      if (!b.cell) continue;
      const [x, y, w, h] = cellRect(b.cell);
      // Sheet rows run down, texture rows run up
      p.prt.set([(x + b.r[0] * w) / ATLAS, 1 - (y + h - b.r[1] * h) / ATLAS, b.r[2] * w / ATLAS, b.r[3] * h / ATLAS], i4);
      if (b.ink < 0) p.ink[i3] = -1;
      else { tint.setHex(b.ink); p.ink.set([tint.r, tint.g, tint.b], i3); }
    }
    return p;
  }

  // The trip from one pose to another: when each brick leaves and lands (the top leaves first, the
  // ground lands first), how high it arcs and whether it tumbles on the way
  function link(A, B, quick) {
    const a = new Float32Array(N), b = new Float32Array(N), lift = new Float32Array(N), wide = new Float32Array(N), turns = new Int8Array(N);
    let topA = 1, topB = 1;
    for (let i = 0; i < N; i++) {
      if (A.scl[i]) topA = Math.max(topA, A.pos[i * 3 + 1]);
      if (B.scl[i]) topB = Math.max(topB, B.pos[i * 3 + 1]);
    }
    for (let i = 0; i < N; i++) {
      const i3 = i * 3, from = A.scl[i] > 0, to = B.scl[i] > 0;
      b[i] = 1;
      if (!from && !to) continue;
      const far = Math.hypot(B.pos[i3] - A.pos[i3], B.pos[i3 + 1] - A.pos[i3 + 1], B.pos[i3 + 2] - A.pos[i3 + 2]);
      if (far < 0.01) { a[i] = 0.3; b[i] = 0.7; continue; }
      a[i] = from ? 0.34 * (1 - A.pos[i3 + 1] / topA) + 0.05 * dice[i * 2] : 0.04 + 0.3 * dice[i * 2];
      b[i] = to ? 0.62 + 0.32 * (B.pos[i3 + 1] / topB) + 0.06 * dice[i * 2 + 1] : a[i] + 0.5;
      if (quick) { a[i] *= 0.6; b[i] = 0.55 + (b[i] - 0.62) * 1.1; }
      // A short slide stays low and straight; a long trip arcs, swings wide and tumbles
      wide[i] = Math.min(1, far / 14);
      if (from && to) {
        lift[i] = Math.min(10, far * 0.45) * (0.6 + 0.8 * dice[i * 2 + 1]);
        turns[i] = far > 6 ? (dice[i * 2] < 0.5 ? 1 : -1) : 0;
      } else turns[i] = 1;
    }
    return { A, B, a, b, lift, wide, turns };
  }

  let links = [], intro = null, still = null;
  function relink(from = 0) {
    for (let k = from; k <= last; k++) {
      const scene = scenes[k];
      if (k > from || !scene.map) scene.map = assign(k ? scenes[k - 1] : null, scene.shape);
      scene.pose = pose(scene.map, scene.shape);
    }
    if (stale) { stale = false; for (const scene of scenes) scene.pose = pose(scene.map, scene.shape); }
    links = scenes.slice(0, -1).map((scene, k) => link(scene.pose, scenes[k + 1].pose));
  }
  // Letters are drawn in the page's own font, so the poses wait for it
  await document.fonts.ready;
  relink();
  await breathe();
  const boxed = pose(new Int32Array(N).fill(-1), scenes[0].shape);

  // Where things are now (what the last frame drew), so a rebuild can start from mid-air
  const now = blank();
  const matrices = bricks.instanceMatrix.array, colours = bricks.instanceColor.array;
  let pokes = [], shown = null;

  function draw3(trip, t, time) {
    const { A, B } = trip;
    if (shown !== trip) {
      shown = trip;
      aPrintA.array.set(A.prt); aPrintB.array.set(B.prt); aInkA.array.set(A.ink); aInkB.array.set(B.ink);
      aPrintA.needsUpdate = aPrintB.needsUpdate = aInkA.needsUpdate = aInkB.needsUpdate = true;
    }
    pokes = pokes.filter((poke) => time - poke.at < 2600);
    for (let i = 0; i < N; i++) {
      const i3 = i * 3, i4 = i * 4, m = i * 16;
      let u = (t - trip.a[i]) / (trip.b[i] - trip.a[i]);
      u = u < 0 ? 0 : u > 1 ? 1 : u;
      const e = u * u * u * (u * (u * 6 - 15) + 10);
      let x, y, z, s, qx, qy, qz, qw;
      if (u === 0 || u === 1) {
        const P = u ? B : A;
        x = P.pos[i3]; y = P.pos[i3 + 1]; z = P.pos[i3 + 2]; s = P.scl[i];
        qx = P.quat[i4]; qy = P.quat[i4 + 1]; qz = P.quat[i4 + 2]; qw = P.quat[i4 + 3];
      } else {
        // Over its place a little early, then down onto it
        const v = u / 0.86, f = v >= 1 ? 1 : v * v * v * (v * (v * 6 - 15) + 10), arc = Math.sin(Math.PI * u) * trip.wide[i];
        x = A.pos[i3] + (B.pos[i3] - A.pos[i3]) * f + sway[i * 2] * arc;
        z = A.pos[i3 + 2] + (B.pos[i3 + 2] - A.pos[i3 + 2]) * f + sway[i * 2 + 1] * arc;
        y = A.pos[i3 + 1] + (B.pos[i3 + 1] - A.pos[i3 + 1]) * e + trip.lift[i] * 4 * u * (1 - u);
        s = A.scl[i] + (B.scl[i] - A.scl[i]) * e;
        qx = A.quat[i4] + (B.quat[i4] - A.quat[i4]) * e; qy = A.quat[i4 + 1] + (B.quat[i4 + 1] - A.quat[i4 + 1]) * e;
        qz = A.quat[i4 + 2] + (B.quat[i4 + 2] - A.quat[i4 + 2]) * e; qw = A.quat[i4 + 3] + (B.quat[i4 + 3] - A.quat[i4 + 3]) * e;
        if (trip.turns[i]) {
          // Whole turns about its own axis, so it lands square
          const half = Math.PI * trip.turns[i] * e, sn = Math.sin(half), cs = Math.cos(half);
          const ax = axis[i3] * sn, ay = axis[i3 + 1] * sn, az = axis[i3 + 2] * sn;
          const nx = qw * ax + qx * cs + qy * az - qz * ay, ny = qw * ay - qx * az + qy * cs + qz * ax;
          const nz = qw * az + qx * ay - qy * ax + qz * cs, nw = qw * cs - qx * ax - qy * ay - qz * az;
          qx = nx; qy = ny; qz = nz; qw = nw;
        }
        const length = Math.hypot(qx, qy, qz, qw) || 1;
        qx /= length; qy /= length; qz /= length; qw /= length;
      }
      now.pos[i3] = x; now.pos[i3 + 1] = y; now.pos[i3 + 2] = z; now.scl[i] = s;
      now.quat[i4] = qx; now.quat[i4 + 1] = qy; now.quat[i4 + 2] = qz; now.quat[i4 + 3] = qw;
      // A poke: a hop that spreads out from where it landed
      for (const poke of pokes) {
        const far = Math.hypot(x - poke.x, y - poke.y, z - poke.z), phase = (time - poke.at) / 1000 - far * 0.03;
        if (phase > 0 && phase < 0.5) y += 2.6 * Math.sin(Math.PI * phase / 0.5) * Math.exp(-far / 18) * s;
      }
      aU.array[i] = u;
      for (let c = 0; c < 3; c++) colours[i3 + c] = now.col[i3 + c] = A.col[i3 + c] + (B.col[i3 + c] - A.col[i3 + c]) * e;
      const x2 = qx + qx, y2 = qy + qy, z2 = qz + qz, xx = qx * x2, xy = qx * y2, xz = qx * z2, yy = qy * y2, yz = qy * z2, zz = qz * z2, wx = qw * x2, wy = qw * y2, wz = qw * z2;
      matrices[m] = (1 - yy - zz) * s; matrices[m + 1] = (xy + wz) * s; matrices[m + 2] = (xz - wy) * s; matrices[m + 3] = 0;
      matrices[m + 4] = (xy - wz) * s; matrices[m + 5] = (1 - xx - zz) * s; matrices[m + 6] = (yz + wx) * s; matrices[m + 7] = 0;
      matrices[m + 8] = (xz + wy) * s; matrices[m + 9] = (yz - wx) * s; matrices[m + 10] = (1 - xx - yy) * s; matrices[m + 11] = 0;
      matrices[m + 12] = x; matrices[m + 13] = y; matrices[m + 14] = z; matrices[m + 15] = 1;
    }
    bricks.instanceMatrix.needsUpdate = bricks.instanceColor.needsUpdate = aU.needsUpdate = true;
  }

  // How far the page has come. The trip to scene k starts three quarters of a screen before its
  // section reaches the top (a whole screen when it comes right under the scene before it, no
  // paper between) and ends as it gets there, where scrolling stops.
  function progress(height) {
    let p = 0;
    for (let k = 1; k <= last; k++) {
      const top = scenes[k].el.getBoundingClientRect().top;
      scenes[k].joined = Math.abs(scenes[k - 1].el.getBoundingClientRect().bottom - top) < 2;
      const m = scenes[k].joined ? 1 - top / height : 1 - top / (0.75 * height);
      if (m <= 0) break;
      p = k - 1 + Math.min(1, m);
    }
    return calm ? Math.round(p) : p;
  }

  let width = 0, height = 0, wanted = false, at = 0, P = 0, clock = 0;
  let lost = false; // the graphics context is gone: nothing can be drawn, so the still pictures are back
  let ready = false; // the shaders are compiled (a frame before that would compile them on the spot, blocking)
  let began = 0; // the opening: the first wall rains down from the box
  let rebuilt = null; // a build being rebuilt in place: { k, trip, at }
  const look = { x: 0, y: 0, tx: 0, ty: 0 };
  const eye = new Vector3(), aim = new Vector3();
  const ask = () => { if (!wanted) { wanted = true; requestAnimationFrame(frame); } };

  function resize() {
    width = canvas.clientWidth; height = canvas.clientHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2, Math.sqrt(PIXELS / (width * height))));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
  }

  // How many pixels a unit must be for a scene's build to fill its spot, seen from its own angle
  function fit(scene, box) {
    const [w, h, d] = scene.size, cy = Math.cos(scene.yaw), sy = Math.abs(Math.sin(scene.yaw));
    const wide = w * cy + d * sy, tall = h * Math.cos(scene.pitch) + (w * sy + d * cy) * Math.sin(scene.pitch);
    return Math.max(0.5, Math.min(box.width / wide, box.height / tall) * 0.94);
  }

  function frame(time) {
    wanted = false;
    if (!ready || lost) return;
    const dt = Math.min(64, time - at || 16);
    at = time;
    if (canvas.clientWidth !== width || canvas.clientHeight !== height) resize();
    const view = innerHeight;
    // Under a sheet of paper no scene shows, so nothing is drawn
    const seen = scenes.some((scene) => { const box = scene.el.getBoundingClientRect(); return box.bottom > 0 && box.top < view; });
    const goal = progress(view);
    let moving = false;
    // The bricks follow the page, but take their time: a page turns in a moment (scrolling stops on
    // every scene), and a build worth watching takes over a second, however fast the page got there
    if (Math.abs(goal - P) < 0.0004 || !seen || !clock || calm) P = goal;
    else {
      const gap = Math.max(-1, Math.min(1, goal - P)), pace = dt / TRIP;
      P = goal - gap + Math.max(-pace, Math.min(pace, gap * (1 - Math.exp(-dt / 110))));
      moving = true;
    }
    clock = time;
    if (!seen) return;

    // The builds a scene's size follows (typing adds a storey: the camera eases back)
    for (const scene of scenes) for (let c = 0; c < 3; c++) {
      const gap = scene.shape.size[c] - scene.size[c];
      if (Math.abs(gap) < 0.01) scene.size[c] = scene.shape.size[c];
      else { scene.size[c] += gap * (1 - Math.exp(-dt / 140)); moving = true; }
    }

    const k = Math.min(Math.floor(P), last - 1 < 0 ? 0 : last - 1), t = last ? P - k : 0;
    let trip = links[k], along = t;
    if (began && P < 0.02) {
      const u = (time - began) / 2100;
      if (u >= 1) began = 0; else { trip = intro; along = u; moving = true; }
    } else began = 0;
    if (rebuilt) {
      const u = (time - rebuilt.at) / 1000;
      if (u >= 1 || Math.abs(P - rebuilt.k) > 0.02) rebuilt = null;
      else { trip = rebuilt.trip; along = u; moving = true; }
    }
    if (pokes.length) moving = true;
    if (!trip) trip = still || (still = link(scenes[0].pose, scenes[0].pose)); // a page with one scene
    draw3(trip, along, time);

    // The camera: each scene's own angle and spot, blended on the way between two
    const a = scenes[k], b = scenes[Math.min(k + 1, last)], g = t * t * (3 - 2 * t);
    // Where the page itself is on this trip. The bricks lag behind it (they take their time), but
    // where they are drawn and in which colours goes with the page: what is on screen is the scene
    // the page shows, never a spot that has already scrolled away.
    const s = Math.max(0, Math.min(1, goal - k));
    // With paper between two scenes, the old build is already standing in the new scene (in its
    // spot and its colours) when the paper lifts off it, and is rebuilt there. The switch happens
    // while the paper hides the world.
    const apart = b !== a && !b.joined && (s > 0 || a.el.getBoundingClientRect().bottom <= 0);
    const boxB = b.spot.getBoundingClientRect(), boxA = apart ? boxB : a.spot.getBoundingClientRect();
    const ax = boxA.left + boxA.width / 2, ay = boxA.top + boxA.height / 2, bx = boxB.left + boxB.width / 2, by = boxB.top + boxB.height / 2;
    // The build stays in its own spot for the first third of the page's way, then crosses over,
    // shrinking or growing to fit the spot it is going to (so it never lies across the words there)
    const v = Math.max(0, (s - 0.3) / 0.7), across = v * v * (3 - 2 * v), shade = apart ? 1 : s * s * (3 - 2 * s);
    const old = Math.log(fit(a, boxA)) * (1 - across) + Math.log(fit(a, boxB)) * across;
    const unit = Math.exp(old * (1 - g) + Math.log(fit(b, boxB)) * g);
    look.x += (look.tx - look.x) * (1 - Math.exp(-dt / 180));
    look.y += (look.ty - look.y) * (1 - Math.exp(-dt / 180));
    if (Math.abs(look.tx - look.x) + Math.abs(look.ty - look.y) > 0.002) moving = true;
    const yaw = a.yaw + (b.yaw - a.yaw) * g + look.x * 0.09, pitch = a.pitch + (b.pitch - a.pitch) * g + look.y * 0.04;
    const far = height / (2 * Math.tan(FOV * Math.PI / 360) * unit);
    aim.set(0, (a.size[1] + (b.size[1] - a.size[1]) * g) / 2, 0);
    eye.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)).multiplyScalar(far).add(aim);
    camera.position.copy(eye);
    camera.lookAt(aim);
    camera.near = Math.max(1, far * 0.2);
    camera.far = far * 8;
    camera.setViewOffset(width, height, width / 2 - (ax + (bx - ax) * across), height / 2 - (ay + (by - ay) * across), width, height);
    world.background.copy(a.sky).lerp(b.sky, shade);
    world.fog.color.copy(world.background);
    world.fog.near = far * 1.05;
    world.fog.far = far * 3.4;
    plate.color.copy(a.plate).lerp(b.plate, shade);
    renderer.render(world, camera);
    // Only now that a frame is drawn do the still pictures go (the first time, and after a lost context came back)
    if (!root.classList.contains("has-world")) { root.classList.add("has-world"); root.classList.remove("no-world"); }
    if (moving) ask();
  }

  // Rebuild scene k into another shape where it stands (new numbers, a typed word)
  function rebuild(k, shape, shuffle) {
    const scene = scenes[k], before = { map: scene.map, shape: scene.shape }, old = scene.pose;
    scene.shape = shape;
    scene.map = assign(before, shape, shuffle);
    relink(k);
    if (Math.abs(P - k) < 0.02 && !calm && !began) {
      const from = blank();
      for (const key of ["pos", "quat", "col", "scl"]) from[key].set(now[key]);
      from.prt.set(old.prt); from.ink.set(old.ink);
      rebuilt = { k, trip: link(from, scene.pose, true), at: performance.now() };
    }
    shown = null;
    ask();
  }

  // 랜픽: new numbers, the balls rebuilt from the same bricks
  const tray = document.querySelector("[data-tray]");
  for (const button of document.querySelectorAll("[data-draw]")) {
    const k = scenes.findIndex((scene) => scene.el.dataset.scene === "balls");
    if (k < 0) break;
    button.hidden = false;
    button.addEventListener("click", () => {
      const pick = new Uint32Array(1);
      const numbers = draw(() => (crypto.getRandomValues(pick), pick[0] / 4294967296));
      rebuild(k, balls(numbers), true);
      if (tray) tray.textContent = `이번 번호: ${numbers.join(", ")}`;
    });
  }
  // The last wall spells what the visitor types
  if (field) {
    const k = scenes.findIndex((scene) => scene.el.dataset.scene === "yours");
    if (k >= 0) field.addEventListener("input", () => rebuild(k, yours(typed())));
  }

  // The app's capture arrives when it arrives
  const from = scenes.find((scene) => scene.el.dataset.shot);
  if (from) {
    shot.onload = () => {
      cellRect("shot");
      // Fill the cell from the top of the capture
      const [x, y, w, h] = SHOT, part = Math.min(shot.naturalHeight, shot.naturalWidth * h / w);
      pen.drawImage(shot, 0, 0, shot.naturalWidth, part, x, y, w, h);
      atlas.needsUpdate = true;
      ask();
    };
    shot.src = from.el.dataset.shot;
  }

  // The pointer leans the camera; a press on a build sends a hop through its bricks
  if (!calm) {
    if (matchMedia("(hover: hover)").matches) addEventListener("pointermove", (event) => {
      look.tx = event.clientX / innerWidth * 2 - 1;
      look.ty = event.clientY / innerHeight * 2 - 1;
      ask();
    }, { passive: true });
    const ray = new Raycaster(), ground = new Plane(new Vector3(0, 0, 1), 0), point = new Vector2(), hit = new Vector3();
    addEventListener("pointerdown", (event) => {
      if (!(event.target instanceof Element) || !event.target.closest("[data-scene]") || event.target.closest("a, button, input, label")) return;
      point.set(event.clientX / width * 2 - 1, 1 - event.clientY / height * 2);
      ray.setFromCamera(point, camera);
      if (!ray.ray.intersectPlane(ground, hit) || Math.abs(hit.x) > 40 || hit.y < -4 || hit.y > 40) return;
      pokes.push({ x: hit.x, y: hit.y, z: hit.z, at: performance.now() });
      ask();
    });
  }

  addEventListener("scroll", ask, { passive: true });
  addEventListener("resize", ask);
  new ResizeObserver(ask).observe(document.body);
  canvas.addEventListener("webglcontextlost", (event) => {
    event.preventDefault(); // so it can come back
    lost = true;
    root.classList.remove("has-world");
    root.classList.add("no-world");
  });
  // Back: the next frame draws, and only then do the still pictures go again
  canvas.addEventListener("webglcontextrestored", () => {
    lost = false;
    shown = null;
    furnish();
    ask();
  });

  intro = link(boxed, scenes[0].pose);
  resize();
  await breathe();
  await renderer.compileAsync(world, camera);
  ready = true;
  if (!calm && scrollY < 8) began = performance.now();
  ask();
}

// The plate's studs, one per tile: the bump (a normal map) or the shade around each stud's foot
function studs(bump) {
  const size = 64, data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const dx = (x + 0.5) / size - 0.5, dy = (y + 0.5) / size - 0.5, d = Math.hypot(dx, dy) || 1e-6, i = (y * size + x) * 4;
    const edge = Math.exp(-(((d - 0.3) / 0.03) ** 2)); // the stud's wall, a ring
    if (bump) {
      data[i] = 128 + 120 * edge * dx / d; data[i + 1] = 128 + 120 * edge * dy / d; data[i + 2] = 255;
    } else {
      // Lit top, a soft dark foot on the side away from the light
      const foot = Math.exp(-(((d - 0.36) / 0.05) ** 2)) * (0.55 + 0.45 * (dx - dy) / d / Math.SQRT2);
      const v = 255 * Math.min(1, (d < 0.3 ? 1 : 0.93) - 0.3 * Math.max(0, foot));
      data[i] = data[i + 1] = data[i + 2] = v;
    }
    data[i + 3] = 255;
  }
  const texture = new DataTexture(data, size, size, RGBAFormat);
  if (!bump) texture.colorSpace = SRGBColorSpace;
  texture.generateMipmaps = true;
  texture.minFilter = LinearMipmapLinearFilter;
  texture.magFilter = LinearFilter;
  texture.needsUpdate = true;
  return texture;
}
