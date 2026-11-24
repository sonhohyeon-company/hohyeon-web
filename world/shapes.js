// What the same bricks get built into, one shape per scene. Pure data: no DOM, no three.js, so it
// runs in node for the tests. A shape is { bricks, size: [w, h, d] }, centred on x and z, standing
// on y = 0. A brick is one unit cube:
//   x, y, z   its centre
//   q         its turn as a quaternion [x, y, z, w] (absent: upright, facing +z)
//   c         its colour (0xrrggbb)
//   cell, r   what is printed on its front face: a named picture and the part of it [u, v, w, h]
//   ink       the print's colour, or -1 when the picture brings its own colours (a capture)
//   id        the same id in the shape before and after a rebuild keeps the brick where it is

export const INK = 0x141414, PAPER = 0xf4f5f7, NAVY = 0x041e3f, GOLD = 0xf5c344, RED = 0xe0352a, SUN = 0xffd23f, WHITE = 0xffffff, CORAL = 0xff6b5e, BLUE = 0x2a5cf0;
// Letter blocks: body and letter (app/globals.css .block--k …)
const TONES = { k: [INK, PAPER], n: [NAVY, GOLD], r: [RED, WHITE], y: [SUN, 0x1b1a17], w: [WHITE, INK] };

const yaw = (angle) => [0, Math.sin(angle / 2), 0, Math.cos(angle / 2)];
const turn = (q, [x, y, z]) => {
  const [a, b, c, w] = q;
  const tx = 2 * (b * z - c * y), ty = 2 * (c * x - a * z), tz = 2 * (a * y - b * x);
  return [x + w * tx + b * tz - c * ty, y + w * ty + c * tx - a * tz, z + w * tz + a * ty - b * tx];
};

// A part built upright around its own origin, then turned and put in place as one piece
function place(out, part, at, q) {
  for (const brick of part) {
    const [x, y, z] = q ? turn(q, [brick.x, brick.y, brick.z]) : [brick.x, brick.y, brick.z];
    out.push({ ...brick, x: x + at[0], y: y + at[1], z: z + at[2], q: q || undefined });
  }
}

function finish(bricks) {
  let x0 = Infinity, x1 = -Infinity, y1 = 0, z0 = Infinity, z1 = -Infinity;
  for (const b of bricks) {
    x0 = Math.min(x0, b.x); x1 = Math.max(x1, b.x); y1 = Math.max(y1, b.y); z0 = Math.min(z0, b.z); z1 = Math.max(z1, b.z);
  }
  const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  for (const b of bricks) { b.x -= cx; b.z -= cz; }
  return { bricks, size: [x1 - x0 + 1, y1 + 0.5, z1 - z0 + 1] };
}

// A hollow letter cube, its letter printed across the bricks of its front
const CUBE = 5;
function cube(body, cell, ink, id) {
  const part = [], S = CUBE, last = S - 1;
  for (let i = 0; i < S; i++) for (let j = 0; j < S; j++) for (let k = 0; k < S; k++) {
    if (i && j && k && i < last && j < last && k < last) continue;
    const brick = { x: i - S / 2 + 0.5, y: j - S / 2 + 0.5, z: k - S / 2 + 0.5, c: body, id: `${id}/${i}${j}${k}` };
    if (k === last && cell) Object.assign(brick, { cell, r: [i / S, j / S, 1 / S, 1 / S], ink });
    part.push(brick);
  }
  return part;
}

// A ball of bricks (only its shell), a number or nothing printed on the front
function ball(radius, colour, cell, ink, id) {
  const part = [], n = Math.floor(radius), inside = (i, j, k) => i * i + j * j + k * k <= radius * radius, d = 2 * n + 1;
  for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) for (let k = -n; k <= n; k++) {
    if (!inside(i, j, k)) continue;
    if (inside(i + 1, j, k) && inside(i - 1, j, k) && inside(i, j + 1, k) && inside(i, j - 1, k) && inside(i, j, k + 1) && inside(i, j, k - 1)) continue;
    const brick = { x: i, y: j, z: k, c: colour, id: `${id}/${i},${j},${k}` };
    if (cell && k >= 0 && !inside(i, j, k + 1)) Object.assign(brick, { cell, r: [(i + n) / d, (j + n) / d, 1 / d, 1 / d], ink });
    part.push(brick);
  }
  return part;
}

/**
 * A wall of letter blocks, one line per storey (the first line on top), a coral ball for the full
 * stop. Each storey sits across the joints of the one under it.
 */
export function wall(lines, tones = "knyrknryknry") {
  const out = [], S = CUBE, step = S + 0.4;
  let under = null;
  const rows = lines.map((line) => [...line]);
  // Only the full stop that ends the last line is the ball; any other is a letter like the rest
  const stop = rows[rows.length - 1][rows[rows.length - 1].length - 1] === "." && rows[rows.length - 1].pop();
  // Colours go in reading order, so the lines above keep theirs whatever is typed under them
  const first = [];
  rows.reduce((count, letters, line) => (first[line] = count) + letters.length, 0);
  rows.reverse().forEach((letters, row) => {
    let index = first[rows.length - 1 - row];
    // Centred, then half a block aside when its joints would line up with the storey below
    let x = -(letters.length - 1) / 2 * step;
    if (under !== null && (letters.length - under) % 2 === 0) x -= step / 2;
    under = letters.length;
    const y = row * S + S / 2;
    letters.forEach((letter, column) => {
      const i = index++, [body, ink] = TONES[tones[i % tones.length]];
      const blank = letter === " ";
      // Named from the top, so the lines above stay themselves when a storey is added under them
      place(out, cube(blank ? WHITE : body, blank ? null : `L${letter}`, ink, `l${rows.length - 1 - row}c${column}`), [x, y, 0], yaw(((i * 37) % 7 - 3) * 0.014));
      x += step;
    });
    if (stop && !row) place(out, ball(1.5, CORAL, null, 0, "dot"), [x - step + S / 2 + 1.9, 1.5, 0.5]);
  });
  return finish(out);
}

// Lotto 6/45 ball colours by number, as on the real balls
const ballTone = (n) => n <= 10 ? [0xfbc400, 0x1b1a17] : n <= 20 ? [0x3f8ef5, WHITE] : n <= 30 ? [0xf0503f, WHITE] : n <= 40 ? [0x9aa1ab, WHITE] : [0x58b947, WHITE];

/** Six numbered balls stacked three, two, one */
export function balls(numbers) {
  const out = [], R = 4.5, d = 9.5;
  const spots = [[-d, 0], [0, 0], [d, 0], [-d / 2, 1], [d / 2, 1], [0, 2]];
  numbers.forEach((number, i) => {
    const [x, level] = spots[i], [colour, ink] = ballTone(number);
    place(out, ball(R, colour, `N${number}`, ink, `b${i}`), [x, R + level * d * 0.84, 0], yaw(((i * 53) % 5 - 2) * 0.06));
  });
  return finish(out);
}

/** Six different numbers from 1 to 45 in rising order; random() returns [0, 1) */
export function draw(random) {
  const pool = Array.from({ length: 45 }, (_, i) => i + 1), picked = [];
  while (picked.length < 6) picked.push(pool.splice(Math.floor(random() * pool.length), 1)[0]);
  return picked.sort((a, b) => a - b);
}

// A speech bubble: a slab with a tail under one corner, two lines of "text" printed on it
function bubble(colour, ink, tailLeft, id) {
  const part = [], W = 7, H = 4;
  for (let i = 0; i < W; i++) for (let j = 0; j < H; j++) {
    if ((i === 0 || i === W - 1) && (j === 0 || j === H - 1)) continue;
    part.push({ x: i - W / 2 + 0.5, y: j - H / 2 + 0.5, z: 0, c: colour, cell: "lines", r: [i / W, j / H, 1 / W, 1 / H], ink, id: `${id}/${i}${j}` });
  }
  part.push({ x: (tailLeft ? 1 : W - 2) - W / 2 + 0.5, y: -H / 2 - 0.5, z: 0, c: colour, id: `${id}/t` });
  return part;
}

/**
 * 올인원 커뮤니티: a phone built of bricks showing the app's real screen, and around it the
 * speech bubbles it gathers (every community in its own colour).
 */
export function phone() {
  const out = [], W = 14, H = 23, body = [];
  for (let i = 0; i < W; i++) for (let j = 0; j < H; j++) for (let k = 0; k < 2; k++) {
    if ((i === 0 || i === W - 1) && (j === 0 || j === H - 1)) continue;
    const brick = { x: i - W / 2 + 0.5, y: j + 0.5, z: k - 0.5, c: 0x1c1d22, id: `p/${i},${j},${k}` };
    if (k === 1 && i > 0 && i < W - 1 && j > 0 && j < H - 1) Object.assign(brick, { c: WHITE, cell: "shot", r: [(i - 1) / (W - 2), (j - 1) / (H - 2), 1 / (W - 2), 1 / (H - 2)], ink: -1 });
    body.push(brick);
  }
  // Leaning back a little, as a phone on a stand does
  const lean = [Math.sin(-0.05), 0, 0, Math.cos(-0.05)];
  place(out, body, [0, 0.05, 0], lean);
  const around = [
    [-14.5, 18.5, 1, 0.34, SUN, 0x1b1a17], [-16.5, 11, 3.5, 0.42, BLUE, WHITE], [-13.5, 4, 5.5, 0.3, 0x35c98b, 0x06301f],
    [14.5, 20, 0.5, -0.36, 0x7cc4ff, 0x06243f], [16.5, 12.5, 3, -0.44, NAVY, GOLD], [13.5, 5, 5.5, -0.3, CORAL, WHITE],
  ];
  around.forEach(([x, y, z, angle, colour, ink], i) => place(out, bubble(colour, ink, x > 0, `s${i}`), [x, y, z], yaw(angle)));
  return finish(out);
}

// 머꼬's mark (a question hook standing on a bar), as it is drawn in its icon
const MARK = [
  "..#####..",
  ".#######.",
  "###...###",
  "##.....##",
  ".......##",
  "......###",
  "....####.",
  "...###...",
  "...##....",
  "...##....",
  "...##....",
  "#########",
  "#########",
];

/** 머꼬: 꽥꼬 the duck with its arms up, beside the question mark it answers */
export function duck() {
  const out = [], body = [], YOLK = 0xffd95e, BEAK = 0xff8a2b;
  const blob = (x, y, z, cx, cy, cz, rx, ry, rz) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 + ((z - cz) / rz) ** 2 <= 1;
  // What colour a point is, or 0 outside the duck (centres of unit cells)
  const at = (x, y, z) => {
    const ax = Math.abs(x);
    if (blob(ax, y, z, 0, 9.3, 5.2, 2.7, 1.1, 1.9)) return BEAK;
    if (y < 1 && ax > 0.9 && ax < 4.1 && z > -0.6 && z < 4.6) return BEAK;
    if (blob(x, y, z, 0, 6, 0, 7.2, 5.6, 5.6) || blob(x, y, z, 0, 11, 0, 6.2, 5.2, 5.2)) return YOLK;
    // Arms up and out
    if (blob(ax - (y - 9) * 0.45, y, z, 7.2, 10.2, 0, 1.7, 3.3, 1.7)) return YOLK;
    return 0;
  };
  for (let i = -11; i <= 11; i++) for (let j = 0; j < 18; j++) for (let k = -7; k <= 8; k++) {
    const x = i, y = j + 0.5, z = k, colour = at(x, y, z);
    if (!colour) continue;
    if (at(x + 1, y, z) && at(x - 1, y, z) && at(x, y + 1, z) && at(x, y - 1, z) && at(x, y, z + 1) && at(x, y, z - 1)) continue;
    // Eyes: two dark bricks on the face
    const eye = Math.abs(i) === 3 && (j === 11 || j === 12) && !at(x, y, z + 1) && k > 0;
    body.push({ x, y, z, c: eye ? 0x1b1a17 : colour, id: `d/${i},${j},${k}` });
  }
  place(out, body, [-6, 0, 0], yaw(0.2));
  const mark = [];
  MARK.forEach((line, row) => [...line].forEach((cell, column) => {
    if (cell !== "#") return;
    for (let k = 0; k < 2; k++) mark.push({ x: column - 4, y: MARK.length - row - 0.5, z: k - 0.5, c: SUN, id: `m/${row},${column},${k}` });
  }));
  place(out, mark, [10.5, 0, 1], yaw(-0.3));
  return finish(out);
}

/**
 * The last wall: "I build" and under it whatever the visitor types (blocks of six), "yours" until
 * they do.
 */
export function yours(text) {
  const letters = [...text.replace(/\s+/g, "")].slice(0, 12);
  const rows = [];
  for (let i = 0; i < letters.length; i += 6) rows.push(letters.slice(i, i + 6).join(""));
  if (!rows.length) rows.push("yours");
  rows[rows.length - 1] += ".";
  return wall(["I", "build", ...rows], "knyrwknrywnk");
}
