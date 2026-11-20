// The 3D devices behind hohyeon.dev: every product's real captures on phones and browser windows,
// arranged in three groups on a slow ring. Scrolling turns the ring so the product being read
// faces the camera; the page text never depends on it. Loaded by public/scene.js only where it
// will be drawn; bundled with three.js into public/scene-3d.js (scripts/build-scene.mjs).
import {
  ACESFilmicToneMapping, AdditiveBlending, BufferGeometry, CanvasTexture, CircleGeometry, Color,
  DirectionalLight, ExtrudeGeometry, Float32BufferAttribute, Fog, Group, HemisphereLight, Mesh,
  MeshBasicMaterial, MeshStandardMaterial, PerspectiveCamera, PointLight, Points, PointsMaterial,
  Scene, Shape, ShapeGeometry, Sprite, SpriteMaterial, SRGBColorSpace, TextureLoader, WebGLRenderer,
} from "three";

const host = document.querySelector("[data-scene]");
const heroVisual = document.querySelector("[data-scene-small]");
const small = matchMedia("(max-width: 900px)");
const root = document.documentElement;
const night = new Color("#0a0e1a");
const RING = 6.5;
const TAU = Math.PI * 2;

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const ease = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;

// ---------- Devices ----------

function roundedRect(width, height, radius) {
  const shape = new Shape();
  const x = -width / 2, y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

function slab(width, height, radius, depth) {
  const bevel = Math.min(0.025, depth / 3);
  const geometry = new ExtrudeGeometry(roundedRect(width - bevel * 2, height - bevel * 2, Math.max(0.01, radius - bevel)), {
    depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 4, curveSegments: 10,
  });
  geometry.translate(0, 0, -depth / 2);
  return geometry;
}

/** A flat rounded screen whose texture fills it edge to edge */
function glass(width, height, radius) {
  const geometry = new ShapeGeometry(roundedRect(width, height, radius), 10);
  const position = geometry.attributes.position, uv = geometry.attributes.uv;
  for (let i = 0; i < position.count; i++) uv.setXY(i, position.getX(i) / width + 0.5, position.getY(i) / height + 0.5);
  return geometry;
}

const shell = new MeshStandardMaterial({ color: "#2a3349", metalness: 0.45, roughness: 0.34 });
const loader = new TextureLoader();
const screens = []; // materials fading in as their captures arrive
let loaded = 0;

function screenMaterial(src) {
  const material = new MeshBasicMaterial({ color: "#000000", toneMapped: false });
  material.userData.fade = 0;
  loader.load(src, (texture) => {
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = 8;
    material.map = texture;
    material.needsUpdate = true;
    material.userData.ready = true;
    if (++loaded === screens.length) run(); // nothing is drawn until every screen has arrived
  }, undefined, () => stop()); // a device without its screen is worse than the still captures
  screens.push(material);
  return material;
}

function phone(screen, wide) {
  const ratio = screen.h / screen.w[0];
  const width = 1, height = width * ratio, depth = 0.09;
  const group = new Group();
  group.add(new Mesh(slab(width + 0.1, height + 0.1, 0.16, depth), shell));
  const face = new Mesh(glass(width, height, 0.11), screenMaterial(`${screen.src}-${screen.w[wide ? 1 : 0]}.webp`));
  face.position.z = depth / 2 + 0.027;
  group.add(face);
  return group;
}

function browser(screen, wide) {
  const width = 3.2, height = 2, bar = 0.17, depth = 0.06;
  const group = new Group();
  group.add(new Mesh(slab(width + 0.06, height + bar + 0.06, 0.08, depth), shell));
  const face = new Mesh(glass(width, height, 0.04), screenMaterial(`${screen.src}-${screen.w[wide ? 1 : 0]}.webp`));
  face.position.set(0, -bar / 2, depth / 2 + 0.027);
  group.add(face);
  ["#ff5f57", "#febc2e", "#28c840"].forEach((color, index) => {
    const dot = new Mesh(new CircleGeometry(0.03, 16), new MeshBasicMaterial({ color, toneMapped: false }));
    dot.position.set(-width / 2 + 0.1 + index * 0.09, height / 2 - bar / 2 + 0.03, depth / 2 + 0.028);
    group.add(dot);
  });
  return group;
}

/** A soft round light in the product's colour behind its devices (no post-processing) */
function halo(color) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const context = canvas.getContext("2d");
  const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, "rgba(255,255,255,0.9)");
  gradient.addColorStop(0.35, "rgba(255,255,255,0.25)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 128, 128);
  const sprite = new Sprite(new SpriteMaterial({ map: new CanvasTexture(canvas), color, blending: AdditiveBlending, transparent: true, opacity: 0.32, depthWrite: false }));
  sprite.scale.set(7.5, 7.5, 1);
  return sprite;
}

// Where each device sits in its group, front one first: [x, y, z, turn, size]
const PHONES = [[0, 0, 0.7, 0, 1], [-1.4, 0.3, -0.3, 0.38, 0.92], [1.4, -0.25, -0.3, -0.38, 0.92]];
const WEB = [[-0.2, 0.25, 0.2, 0.08, 1], [-1.6, 1.25, -1.5, 0.32, 0.78], [1.7, -1.05, -1.3, -0.3, 0.78], [1.85, -0.45, 1.0, -0.22, 0.95]];

const products = [...document.querySelectorAll("[data-scene-screens]")].map((section) => ({
  id: section.id,
  tone: getComputedStyle(section).getPropertyValue("--tone-mark").trim() || "#ff6b5e",
  screens: JSON.parse(section.dataset.sceneScreens),
}));

// ---------- Scene ----------

const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
renderer.setClearColor(night, 0);
renderer.outputColorSpace = SRGBColorSpace;
renderer.toneMapping = ACESFilmicToneMapping;
const canvas = renderer.domElement;
canvas.className = "scene-canvas";

const scene = new Scene();
scene.fog = new Fog(night, 12, 34);
const camera = new PerspectiveCamera(34, 1, 0.1, 80);
scene.add(new HemisphereLight("#a9b8ff", "#0a0e1a", 1.1));
const key = new DirectionalLight("#ffffff", 2.2);
key.position.set(-5, 7, 10);
scene.add(key);

const devices = [];
// One group per product. Where each sits is worked out every frame (frame()): on a ring that
// turns with the scroll, always facing the camera, sinking away while another product is read.
const groups = products.map((product, index) => {
  const group = new Group();
  const wide = !small.matches;
  const browsers = product.screens[0].device === "browser";
  const places = browsers ? WEB : PHONES;
  product.screens.forEach((screen, order) => {
    const [x, y, z, turn, size] = places[order] || places[places.length - 1];
    const device = screen.device === "browser" ? browser(screen, wide) : phone(screen, wide);
    device.position.set(x, y, z);
    device.rotation.y = turn;
    device.scale.setScalar(size);
    device.userData = { base: device.position.clone(), turn, size, phase: index * 2.1 + order * 1.3, delay: index * 0.18 + order * 0.09 };
    devices.push(device);
    group.add(device);
  });
  const glow = halo(new Color(product.tone));
  glow.position.set(0, 0.2, -1.6);
  group.add(glow);
  const rim = new PointLight(product.tone, 30, 9, 2);
  rim.position.set(0, 1.4, -1.6);
  group.add(rim);
  scene.add(group);
  return { group, glow, rim, browsers, angle: (index / products.length) * TAU };
});

// A faint field of dust for depth
{
  const count = 520, positions = [];
  for (let i = 0; i < count; i++) {
    const r = 12 + Math.random() * 18, theta = Math.random() * TAU, phi = Math.acos(2 * Math.random() - 1);
    positions.push(r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi) * 0.55, r * Math.sin(phi) * Math.sin(theta));
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  const dust = new Points(geometry, new PointsMaterial({ color: "#8fa0c8", size: 0.05, transparent: true, opacity: 0.6, depthWrite: false }));
  dust.name = "dust";
  scene.add(dust);
}

// ---------- Where the camera is for each part of the page ----------
// angle: how far the ring has turned (product i faces the camera at -i/3 of a turn); look: the
// point the camera looks at; dist: how far back it stands; lift: how high; dim: how strongly the
// canvas shows behind the text; idle: how much the ring sways on its own.

// spread: the ring's size; present: how far each product's group has risen into view (0 sinks it).
const turn = (index) => -(index / products.length) * TAU;
const all = products.map(() => 1);
const only = (index) => products.map((_, i) => (i === index ? 1 : 0));
// The group being read sits right of centre beside the text; browser windows need more room
const facing = (index) => groups[index].browsers
  ? { angle: turn(index), look: [-2.7, 0.2, RING], dist: 12.8, lift: 0.6, dim: 1, idle: 0.15, spread: 1, present: only(index) }
  : { angle: turn(index), look: [-1.85, 0.1, RING], dist: 9.6, lift: 0.5, dim: 1, idle: 0.15, spread: 1, present: only(index) };
const lastTurn = turn(products.length - 1);
// Long reading below the products: the devices fade out entirely so nothing sits behind the text
const resting = (angle) => ({ angle, look: [0, 2.6, 0], dist: 19, lift: 3.4, dim: 0, idle: 0.6, spread: 1, present: all });
const STATES = {
  hero: { angle: 0.5, look: [-4.4, 0.1, 0], dist: 20.5, lift: 1.4, dim: 1, idle: 1, spread: 0.42, present: all },
  how: resting(lastTurn - 0.9),
  work: resting(lastTurn - 1.5),
  about: resting(lastTurn - 2.1),
  contact: { angle: lastTurn - 2.8, look: [0, 0.6, 0], dist: 19, lift: 1.6, dim: 0, idle: 1, spread: 0.6, present: all },
};
products.forEach((product, index) => { STATES[product.id] = facing(index); });
// Phones draw only inside the hero picture: the groups circle on their own, close together
const SMALL = { angle: 0, look: [0, 0.1, 0], dist: 13.5, lift: 1, dim: 1, idle: 0, spread: 0.46, present: all };

const mix = (a, b, t) => ({
  angle: lerp(a.angle, b.angle, t), look: a.look.map((value, i) => lerp(value, b.look[i], t)),
  dist: lerp(a.dist, b.dist, t), lift: lerp(a.lift, b.lift, t), dim: lerp(a.dim, b.dim, t), idle: lerp(a.idle, b.idle, t),
  spread: lerp(a.spread, b.spread, t), present: a.present.map((value, i) => lerp(value, b.present[i], t)),
});

let stops = [];
function measure() {
  stops = [...document.querySelectorAll("[data-scene-stop]")]
    .filter((element) => element.dataset.sceneStop === "rest" || STATES[element.dataset.sceneStop])
    .map((element) => {
      const box = element.getBoundingClientRect();
      return { top: box.top + scrollY, bottom: box.bottom + scrollY, name: element.dataset.sceneStop, state: STATES[element.dataset.sceneStop] };
    });
  // "rest": while a product's screens and specs are read, the groups pull back halfway to the next view and fade out
  stops.forEach((stop, i) => {
    if (stop.name !== "rest") return;
    const before = stops[i - 1]?.state, after = stops.slice(i + 1).find((next) => next.state)?.state;
    const between = before && after ? mix(before, after, 0.5) : before || after;
    stop.state = { ...between, dim: 0, present: all, dist: between.dist + 6, lift: between.lift + 2 };
  });
}

/** Hold a part's view while it is read; move to the next as it comes up */
function target() {
  if (small.matches) return SMALL;
  const p = scrollY + innerHeight * 0.5;
  let i = 0;
  while (i < stops.length - 1 && stops[i + 1].top - innerHeight * 0.2 <= p) i++;
  const here = stops[i], next = stops[i + 1];
  if (!next) return here.state;
  const start = Math.min(here.bottom - innerHeight * 0.6, next.top - innerHeight * 0.2 - 1);
  const t = clamp((p - start) / (next.top - innerHeight * 0.2 - start));
  return mix(here.state, next.state, ease(t));
}

// ---------- Placement and loop ----------

let width = 0, height = 0;
function place() {
  const parent = small.matches ? heroVisual : host;
  if (canvas.parentNode !== parent) parent.append(canvas);
  const box = parent.getBoundingClientRect();
  width = Math.max(1, Math.round(box.width));
  height = Math.max(1, Math.round(small.matches ? box.height : innerHeight));
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, small.matches ? 1.25 : 1.75));
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  measure();
}

const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
addEventListener("pointermove", (event) => {
  if (event.pointerType !== "mouse") return;
  pointer.tx = event.clientX / innerWidth - 0.5;
  pointer.ty = event.clientY / innerHeight - 0.5;
}, { passive: true });

let view = null, opacity = -1, started = 0, previous = 0, heroInView = true, shown = false, asleep = false, stopped = false;
const dust = scene.getObjectByName("dust");

function frame(now) {
  const time = now / 1000;
  if (!started) started = time;
  const dt = Math.min(0.05, previous ? time - previous : 0.016);
  previous = time;
  const age = time - started;
  const goal = target();
  if (!view) view = goal;
  const k = 1 - Math.exp(-dt * 3.2);
  view = mix(view, goal, k);
  pointer.x += (pointer.tx - pointer.x) * k;
  pointer.y += (pointer.ty - pointer.y) * k;

  const sway = Math.sin(age * 0.23) * 0.16 * view.idle + (small.matches ? -age * 0.16 : 0);
  groups.forEach(({ group, glow, rim, angle }, index) => {
    const around = angle + view.angle + sway;
    const present = view.present[index];
    const radius = RING * view.spread;
    group.position.set(Math.sin(around) * radius, -(1 - present) * 13, Math.cos(around) * radius - (1 - present) * 5);
    group.rotation.y = -Math.sin(around) * 0.4; // face the camera, turned a little toward the middle
    group.scale.setScalar(0.72 + 0.28 * present);
    glow.material.opacity = 0.24 * present;
    rim.intensity = 30 * present;
  });
  const [lx, ly, lz] = view.look;
  camera.position.set(lx + pointer.x * 0.9, ly + view.lift - pointer.y * 0.5, lz + view.dist);
  camera.lookAt(lx, ly, lz);
  scene.fog.near = view.dist - 1;
  scene.fog.far = view.dist + 16;
  dust.rotation.y = age * 0.012;

  for (const device of devices) {
    const { base, turn: yaw, size, phase, delay } = device.userData;
    const arrive = ease(clamp((age - 0.15 - delay) / 1.3));
    device.position.set(base.x, base.y + Math.sin(age * 0.7 + phase) * 0.07, base.z - (1 - arrive) * 2.5);
    device.rotation.set(Math.sin(age * 0.5 + phase) * 0.035, yaw + Math.sin(age * 0.33 + phase) * 0.05, Math.sin(age * 0.4 + phase) * 0.012);
    device.scale.setScalar(size * (0.86 + 0.14 * arrive));
  }
  for (const material of screens) {
    if (!material.userData.ready || material.userData.fade >= 1) continue;
    material.userData.fade = Math.min(1, material.userData.fade + dt * 1.8);
    material.color.setScalar(material.userData.fade);
  }

  const dim = Math.round(view.dim * 100) / 100;
  if (dim !== opacity) {
    opacity = dim;
    canvas.style.setProperty("--dim", dim);
  }
  if (dim > 0) renderer.render(scene, camera);
  // The still captures stay until the devices, every screen in place, have been drawn once
  if (!shown && dim > 0) {
    shown = true;
    root.classList.add("has-scene");
  }
  // Faded out for long reading: stop the loop until the scroll needs the devices again
  if (goal.dim === 0 && view.dim < 0.005) {
    asleep = true;
    run();
  }
}

function run() {
  const drawing = !stopped && !asleep && loaded === screens.length && (heroInView || !small.matches) && !document.hidden;
  renderer.setAnimationLoop(drawing ? frame : null);
  if (!drawing) previous = 0;
}

/** Give the page back to the still captures for good */
function stop() {
  stopped = true;
  run();
  root.classList.remove("has-scene");
}

function wake() {
  if (asleep && target().dim > 0) {
    asleep = false;
    run();
  }
}

place();
addEventListener("resize", () => { place(); wake(); });
addEventListener("scroll", wake, { passive: true });
small.addEventListener("change", () => { asleep = false; place(); run(); });
// Reduced motion turned on while reading: back to the still captures
const still = matchMedia("(prefers-reduced-motion: reduce)");
still.addEventListener("change", () => { if (still.matches) stop(); });
if (still.matches) stop(); // turned on while this bundle was downloading
// Sections change height as images and the font arrive
new ResizeObserver(() => { measure(); wake(); }).observe(document.body);
// On phones the canvas lives in the hero: stop drawing once it has scrolled away
new IntersectionObserver(([entry]) => {
  heroInView = entry.isIntersecting;
  run();
}).observe(heroVisual);
document.addEventListener("visibilitychange", run);
canvas.addEventListener("webglcontextlost", stop);
run();
