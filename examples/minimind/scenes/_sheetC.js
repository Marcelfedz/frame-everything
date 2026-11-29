// Sheet C · "in use" (6000 × 3375) — private helper of author pair C (05-use + 06-verdict), minimind. Kit: blueprint.
// drawUse:     top row — step 1 clone + install (+ requirements.txt, torch commented out) · step 2 ./dataset/ (the two mini
//              files drawn to scale) · steps 3–5 train, train, chat (commands → .pth docs → the brick stack "your model" →
//              the 💬 prompt) · the hardware (the README's 3090, more cards, cpu / mps) · NOTE 2 on the train commands.
//              use draws it on its clock; verdict passes { done: true }.
// drawVerdict: bottom rows — what you get · how capable (the README's own words) · NOTE 1 resolved (the README's note and
//              its cost table side by side) · who it's for · licence box; from the pull-out: frame, general note, title block.
// Every repo string comes from D (scenes/_data.js). The brick stack and the NOTE flag are copied (not imported) from
// ./_sheetA.js so the recurring objects keep the same drawing. Nothing is imported from another video.
import * as B from '/engine/styles/blueprint.js';
import { D } from './_data.js';
const { INK } = B;
const IO = B.ease.inOut, L = B.ease.linear, OUT = B.ease.out;
const C01 = B.clamp;

export const SHEET = { w: D.sheets.C.w, h: D.sheets.C.h };
export const PULL = B.W / SHEET.w;

// ── cameras (sheet px) ──────────────────────────────────────────────────────────────────────────────────────────────
export const CAM = {
  open0: { x: 830, y: 470, zoom: 1.15 },   // close on the empty step-1 region
  clone: { x: 1100, y: 590, zoom: 0.9 },
  data:  { x: 1120, y: 1420, zoom: 0.9 },
  train: { x: 3290, y: 700, zoom: 0.78 },
  eval:  { x: 3300, y: 1118, zoom: 0.78 },
  gpu:   { x: 5250, y: 720, zoom: 0.9 },
  cpu:   { x: 5300, y: 970, zoom: 0.8 },     // out and down: the whole hardware column
  end:   { x: 3180, y: 700, zoom: 0.9 },   // use's last frame = verdict's first (NOTE 2 on the train commands)
  gets:  { x: 1060, y: 2252, zoom: 1.0 },
  cap:   { x: 3010, y: 2265, zoom: 0.9 },
  n1:    { x: 4960, y: 2175, zoom: 0.9 },
  who:   { x: 5045, y: 2460, zoom: 0.85 },
  lic:   { x: 3190, y: 3025, zoom: 0.85 },
};

// ── small helpers (technique copied from the earlier blueprint productions and ./_sheetA.js, not imported) ──────────
/** source tags on a schedule: [[from, to, text], …] with soft edges */
export function sources(ctx, t, list, f = 0.22) {
  for (const [a, b, text] of list) { if (t < a || t > b) continue; B.source(ctx, text, { alpha: B.smooth(B.prog(t, a, f)) * (1 - B.smooth(B.prog(t, b - f, f))) }); }
}
/** meta.json via the kit (falls back to D so the end card always has its fields) */
export async function loadMeta(env) {
  try { const r = await B.loadRepo(env); if (r?.meta?.repo) return r.meta; } catch { /* fall back */ }
  return { repo: D.repo, url: D.url, license: D.license, stars: D.stars, checked: D.checked, commit: { sha: D.sha } };
}
/** a zoom hop during a long pan: out a little, then back in (k = depth) */
export function hop(cam, t, a, d, k) {
  const u = B.prog(t, a, d);
  return u > 0 && u < 1 ? { ...cam, zoom: cam.zoom * (1 - k * Math.sin(Math.PI * B.smooth(u))) } : cam;
}
/** rounded rectangle outline (clockwise from the top-left corner), for B.path(..., { close: true }) */
function rrect(x, y, w, h, r, n = 6) {
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  const pts = [], arc = (cx, cy, a0) => { for (let k = 0; k <= n; k++) { const a = a0 + (k / n) * (Math.PI / 2); pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } };
  arc(x + r, y + r, Math.PI); arc(x + w - r, y + r, -Math.PI / 2); arc(x + w - r, y + h - r, 0); arc(x + r, y + h - r, Math.PI / 2);
  return pts;
}
/** Catmull-Rom spline through P (n samples per span) */
function catmull(P, n = 14) {
  const out = [];
  for (let i = 0; i < P.length - 1; i++) {
    const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)];
    for (let k = i ? 1 : 0; k <= n; k++) {
      const u = k / n, u2 = u * u, u3 = u2 * u, f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * u + (2 * a - 5 * b + 4 * c - d) * u2 + (-a + 3 * b - 3 * c + d) * u3);
      out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  return out;
}
/** pencil points in orange, cross-fading to a quiet dim stroke as `settle` goes 0 → 1 (the camera has left the shot) */
function mark(ctx, pts, o = {}, settle = 0) {
  const s = C01(settle);
  if (s < 1) B.pencil.path(ctx, pts, { ...o, alpha: (o.alpha ?? 1) * (1 - s) });
  if (s > 0) B.path(ctx, pts, { p: o.p ?? 1, w: 2.6, color: INK.dim, wob: 1.2, seed: (o.seed ?? 11) + 40, tip: false, alpha: s, close: o.close, bow: 0 });
}
/** the kit's pencil loop as points (so it can settle like mark()) */
function loopPts(cx, cy, rx, ry, { tilt = -0.08, start = 2.3, seed = 4 } = {}) {
  const pts = [], n = 64;
  for (let i = 0; i <= n; i++) {
    const a = start + (i / n) * Math.PI * 2 * 1.1, k = 1 + B.noise(i * 0.35, seed) * 0.05, x = Math.cos(a) * rx * k, y = Math.sin(a) * ry * k;
    pts.push([cx + x * Math.cos(tilt) - y * Math.sin(tilt), cy + x * Math.sin(tilt) + y * Math.cos(tilt)]);
  }
  return pts;
}
const ulPts = (x, y, w) => [[x, y], [x + w * 0.55, y + 3], [x + w, y - 3]];
/** pencil lettering that settles to dim ink (same rotation as B.pencil.note) */
function noteSettle(ctx, text, x, y, o, settle) {
  const p = o.p ?? 1; if (p <= 0) return;
  const mono = o.font === 'mono';   // mono keeps the exact case (flags, code)
  const draw = (color, alpha) => { ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -0.035); B.letter(ctx, text, 0, 0, { size: o.size ?? 44, font: o.font, color, p, align: o.align, tracking: mono ? 0 : (o.tracking ?? 3), alpha, upper: mono ? false : undefined }); ctx.restore(); };
  if (settle < 1) draw(INK.pencil, 1 - settle);
  if (settle > 0) draw(INK.dim, settle);
}
/** the NOTE flag (D.obj.flag): a pencil triangle, point up, the number inside — the same drawing as on sheet A */
function flag(ctx, fx, fb, n, p, seed, settle = 0) {
  if (p <= 0) return;
  const side = D.obj.flag.side, fh = (side * Math.sqrt(3)) / 2;
  mark(ctx, [[fx, fb], [fx + side, fb], [fx + side / 2, fb - fh]], { p: C01(p / 0.75), close: true, w: 5.5, seed, bow: 0 }, settle);
  B.letter(ctx, String(n), fx + side / 2, fb - 11, { size: 34, color: settle >= 1 ? INK.dim : INK.pencil, align: 'center', p: C01((p - 0.72) / 0.28) });
}
/** several lines lettered one after another by one p (shared by character count) */
function letterLines(ctx, lines, x, y0, lh, o, p) {
  const tot = lines.reduce((s, l) => s + l.length, 0); let left = C01(p) * tot;
  lines.forEach((l, i) => { const q = C01(left / Math.max(1, l.length)); left -= l.length; if (q > 0) B.letter(ctx, l, x, y0 + i * lh, { ...o, p: q }); });
}
// measure / wrap, memoised (pure: same text and options → same width)
const MW = new Map();
function mw(ctx, text, o) { const k = `${text}|${o.size}|${o.font ?? 'title'}`; let v = MW.get(k); if (v == null) { v = B.measure(ctx, text, o); MW.set(k, v); } return v; }
const WR = new Map();
function wrap(ctx, text, maxW, o) {
  const k = `${text}|${maxW}|${o.size}|${o.font ?? 'title'}`; if (WR.has(k)) return WR.get(k);
  const words = String(text).split(' '), lines = []; let cur = '';
  for (const w of words) { const next = cur ? cur + ' ' + w : w; if (cur && mw(ctx, next, o) > maxW) { lines.push(cur); cur = w; } else cur = next; }
  if (cur) lines.push(cur);
  WR.set(k, lines); return lines;
}

// ── recurring object: the brick and the stack (D.obj.brick, D.obj.stack) — copied from ./_sheetA.js ─────────────────
function drawBrick(ctx, x, y, s, o = {}) {
  const K = D.obj.brick, w = K.w * s, h = K.h * s, sw = K.stud[0] * s, sh = K.stud[1] * s;
  const p = C01(o.p ?? 1); if (p <= 0) return;
  const col = o.color ?? INK.line, lw = o.w ?? Math.max(1.6, 3 * Math.sqrt(s)), seed = o.seed ?? 900;
  B.path(ctx, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], { p: C01(p / 0.7), close: true, w: lw, color: col, seed, bow: 0, wob: 0.5, tip: o.tip ?? true });
  for (let i = 0; i < K.studs; i++) {
    const cx = x + (w * (i + 0.5)) / K.studs, k = C01((p - 0.55 - i * 0.08) / 0.2);
    if (k > 0) B.path(ctx, [[cx - sw / 2, y], [cx - sw / 2, y - sh], [cx + sw / 2, y - sh], [cx + sw / 2, y]], { p: k, w: lw * 0.8, color: col, seed: seed + 3 + i, bow: 0, wob: 0.3, tip: false });
  }
}
function stackGeom(x, yb, s) {
  const K = D.obj.brick, w = K.w * s, cell = 100 * s, pitch = w / 8;
  const tok = { x, y: yb - cell, w, h: cell, cells: Array.from({ length: 8 }, (_, i) => ({ x: x + i * pitch + (pitch - cell) / 2, y: yb - cell, w: cell, h: cell })) };
  const embed = { x, y: tok.y - 44 * s - 125 * s, w, h: 125 * s };
  const bricks = []; let bottom = embed.y - 50 * s;
  for (let i = 0; i < D.obj.stack.bricks; i++) { const y = bottom - K.h * s; bricks.push({ x, y, w, h: K.h * s, top: y - K.stud[1] * s }); bottom = y - K.stud[1] * s - K.gap * s; }
  const norm = { x, y: bricks[bricks.length - 1].top - 44 * s - 44 * s, w, h: 44 * s };
  const head = { x, y: norm.y - 40 * s - 125 * s, w, h: 125 * s };
  return { s, x, w, tok, embed, bricks, norm, head, top: head.y, bottom: yb, cx: x + w / 2 };
}
function smallPlate(ctx, r, p, s, seed, col = INK.line) {
  if (p <= 0) return;
  const lw = Math.max(1.6, 3 * Math.sqrt(s)), th = Math.max(4, 16 * s);
  B.path(ctx, [[r.x, r.y], [r.x + r.w, r.y], [r.x + r.w, r.y + r.h], [r.x, r.y + r.h]], { p: C01(p / 0.8), close: true, w: lw, color: col, seed, bow: 0, wob: 0.5 });
  B.path(ctx, [[r.x + 6, r.y + r.h], [r.x + 6, r.y + r.h + th], [r.x + r.w - 6, r.y + r.h + th], [r.x + r.w - 6, r.y + r.h]], { p: C01((p - 0.6) / 0.4), w: 1.6, color: INK.soft, seed: seed + 5, tip: false, bow: 0 });
}
/** the stack built bottom → top by one p (token row, embed_tokens, eight bricks, norm, lm_head) */
function stackBuild(ctx, g, p) {
  if (p <= 0) return;
  const s = g.s, lw = Math.max(1.6, 3 * Math.sqrt(s)), k = (a, d) => C01((p - a) / d);
  const pt = k(0, 0.12);
  g.tok.cells.forEach((cl, i) => { const q = C01(pt * 1.6 - i * 0.075); if (q > 0) B.path(ctx, [[cl.x, cl.y], [cl.x + cl.w, cl.y], [cl.x + cl.w, cl.y + cl.h], [cl.x, cl.y + cl.h]], { p: q, close: true, w: lw * 0.75, color: INK.soft, seed: 950 + i, bow: 0, wob: 0.3, tip: false }); });
  smallPlate(ctx, g.embed, k(0.1, 0.12), s, 960);
  const pb = k(0.2, 0.62), n = g.bricks.length;
  g.bricks.forEach((b, i) => drawBrick(ctx, b.x, b.y, s, { p: C01(pb * (n + 1.5) - i), seed: 1000 + i * 7, w: lw }));
  smallPlate(ctx, g.norm, k(0.8, 0.1), s, 970);
  smallPlate(ctx, g.head, k(0.86, 0.14), s, 980);
}

// ── drawings of this sheet ──────────────────────────────────────────────────────────────────────────────────────────
/** a document with a folded corner and greeked rows (rows: [[dy, widthFraction], …] relative to the top-left) */
function sheetDoc(ctx, x, y, w, h, p, seed, rows, o = {}) {
  if (p <= 0) return;
  const fold = o.fold ?? 44, col = o.color ?? INK.line;
  B.path(ctx, [[x, y], [x + w - fold, y], [x + w, y + fold], [x + w, y + h], [x, y + h]], { p: C01(p / 0.45), close: true, w: o.w ?? 3, seed, color: col });
  B.path(ctx, [[x + w - fold, y], [x + w - fold, y + fold], [x + w, y + fold]], { p: C01((p - 0.35) / 0.15), w: 2, seed: seed + 1, tip: false, color: col });
  const pr = C01((p - 0.4) / 0.6), n = rows.length, inner = w - 64;
  rows.forEach(([dy, f], i) => { const k = C01(pr * n * 1.2 - i); if (k > 0) B.path(ctx, [[x + 32, y + dy], [x + 32 + inner * f, y + dy]], { p: k, w: o.rowW ?? 4, color: o.rowColor ?? INK.faint, wob: 0.5, seed: seed + 10 + i, tip: false, bow: 0 }); });
}
/** a folder outline: a tab on the top-left, then the body (closed) */
function folder(ctx, F, p, seed) {
  const { x, y, w, h, tw, th } = F;
  B.path(ctx, [[x, y + h], [x, y - th], [x + tw - 34, y - th], [x + tw, y], [x + w, y], [x + w, y + h]], { p, close: true, w: 3, seed, bow: 0, wob: 0.6 });
}
/** the weights file (D.obj.pth): a doc with a `.pth` tab and a few rows of numbers, greeked */
function pthDoc(ctx, P, p, seed) {
  if (p <= 0) return;
  const { x, y, w, h } = P, fold = 40;
  B.path(ctx, [[x + 14, y], [x + 14, y - 42], [x + 128, y - 42], [x + 142, y]], { p: C01((p - 0.32) / 0.22), w: 2.2, seed: seed + 2, bow: 0, tip: false });
  B.letter(ctx, '.pth', x + 28, y - 11, { size: 34, font: 'mono', color: INK.cyan, p: C01((p - 0.5) / 0.25) });
  B.path(ctx, [[x, y], [x + w - fold, y], [x + w, y + fold], [x + w, y + h], [x, y + h]], { p: C01(p / 0.45), close: true, w: 3, seed });
  B.path(ctx, [[x + w - fold, y], [x + w - fold, y + fold], [x + w, y + fold]], { p: C01((p - 0.35) / 0.15), w: 2, seed: seed + 1, tip: false });
  const pr = C01((p - 0.45) / 0.55), R = B.rnd(seed);
  for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++) {
    const k = C01(pr * 18 * 1.2 - (r * 3 + c)); if (k <= 0) continue;
    const yy = y + 76 + r * 32, xx = x + 30 + c * 56, len = 26 + R() * 18;
    B.path(ctx, [[xx, yy], [xx + len, yy]], { p: k, w: 4, color: INK.faint, wob: 0.3, seed: seed + 20 + r * 3 + c, tip: false, bow: 0 });
  }
}
/** a balloon (item number in a circle), as on a drawing's procedure list */
function balloon(ctx, x, y, n, p, seed) {
  if (p <= 0) return;
  B.circle(ctx, x, y, 30, { p: C01(p / 0.7), mark: false, w: 2.4, seed });
  B.letter(ctx, String(n), x, y + 13, { size: 36, align: 'center', p: C01((p - 0.6) / 0.4) });
}
/** the GPU card (D.obj.gpu): board, bracket with two screws, edge connector, two fans whose blades turn once drawn */
function gpuCard(ctx, G, t, pr, spin0, seed) {
  const { x, y, w, h } = G, r = D.obj.gpu.fanR, cy = y + h / 2;
  B.box(ctx, x, y, w, h, { p: pr.board, w: 3, seed });
  B.path(ctx, [[x, y - 26], [x - 30, y - 26], [x - 30, y + h + 42], [x, y + h + 42]], { p: pr.bracket, w: 2.6, seed: seed + 1, bow: 0 });
  [y - 4, y + h + 22].forEach((yy, i) => B.circle(ctx, x - 15, yy, 6, { p: C01((pr.bracket - 0.6) / 0.4), mark: false, w: 1.6, color: INK.soft, seed: seed + 3 + i, tip: false }));
  const ex0 = x + 96, ex1 = x + 430, ey = y + h;
  B.path(ctx, [[ex0, ey], [ex0, ey + 26], [ex1, ey + 26], [ex1, ey]], { p: pr.edge, w: 2.2, seed: seed + 5, bow: 0, tip: false });
  const nt = Math.floor((ex1 - ex0 - 20) / 14);
  for (let k = 0; k < nt; k++) { const q = C01(pr.edge * 1.4 * nt - k * 1.2); if (q > 0) B.path(ctx, [[ex0 + 14 + k * 14, ey + 6], [ex0 + 14 + k * 14, ey + 22]], { p: q, w: 1.4, color: INK.dim, wob: 0, seed: seed + 6, tip: false, bow: 0 }); }
  // the shroud around the fans
  B.path(ctx, rrect(x + 44, y + 26, w - 88, h - 52, 30), { p: C01((pr.fans - 0.1) / 0.5), close: true, w: 1.8, color: INK.soft, seed: seed + 7, bow: 0, tip: false });
  [x + 175, x + 445].forEach((fx, i) => {
    B.circle(ctx, fx, cy, r, { p: C01(pr.fans / 0.6), w: 2.6, seed: seed + 10 + i });
    B.circle(ctx, fx, cy, 18, { p: C01((pr.fans - 0.35) / 0.3), mark: false, w: 2, seed: seed + 12 + i, tip: false });
    const kb = C01((pr.fans - 0.5) / 0.5); if (kb <= 0) return;
    const d = Math.max(0, t - spin0), ang = 1.7 * (d < 1 ? (d * d) / 2 : d - 0.5) * (i ? 1 : -1) + i * 0.4;   // spins up, then turns steadily
    for (let j = 0; j < 7; j++) {
      const a = ang + (j * Math.PI * 2) / 7, s = i ? 1 : -1;
      const pts = B.curve([fx + Math.cos(a) * 22, cy + Math.sin(a) * 22], [fx + Math.cos(a + 0.75 * s) * 62, cy + Math.sin(a + 0.75 * s) * 62], 0.18 * s, 10);
      B.path(ctx, pts, { p: kb, w: 1.8, color: INK.soft, wob: 0.2, seed: seed + 20 + j, tip: false, bow: 0 });
    }
  });
}
/** a card seen behind another, offset (dx, dy): only its visible edges, dim */
function ghostCard(ctx, G, k, p, seed) {
  if (p <= 0) return;
  const dx = 40 * k, dy = -40 * k, { x, y, w, h } = G, px = 40 * (k - 1), py = -40 * (k - 1);
  B.path(ctx, [[x + dx, y + py], [x + dx, y + dy], [x + w + dx, y + dy], [x + w + dx, y + h + dy], [x + w + px, y + h + dy]], { p, w: 2.2, color: INK.dim, seed, bow: 0, wob: 0.5 });
}
/** a chip seen from above: package, die, six pins per side */
function chip(ctx, x, y, s, p, seed) {
  if (p <= 0) return;
  B.box(ctx, x, y, s, s, { p: C01(p / 0.5), w: 2.6, color: INK.dim, seed, construct: false });
  B.box(ctx, x + s * 0.27, y + s * 0.27, s * 0.46, s * 0.46, { p: C01((p - 0.35) / 0.35), w: 1.8, color: INK.dim, seed: seed + 1, construct: false });
  const pp = C01((p - 0.3) / 0.7);
  for (let i = 0; i < 6; i++) {
    const u = (i + 0.5) / 6, q = C01(pp * 7 - i);
    if (q <= 0) continue;
    const o = { p: q, w: 2, color: INK.dim, wob: 0, seed: seed + 10 + i, tip: false, bow: 0 };
    B.path(ctx, [[x + s * u, y], [x + s * u, y - 18]], o); B.path(ctx, [[x + s * u, y + s], [x + s * u, y + s + 18]], o);
    B.path(ctx, [[x, y + s * u], [x - 18, y + s * u]], o); B.path(ctx, [[x + s, y + s * u], [x + s + 18, y + s * u]], o);
  }
}

// ── geometry: top row (05-use) ──────────────────────────────────────────────────────────────────────────────────────
const CL = { title: [240, 300], box: { x: 240, y: 360, h: 200 }, l: [412, 470, 520], foot: 610, rd: [702, 744], rdSrc: 838, rq: { x: 1580, y: 360, w: 360, h: 500 }, rqNote: [1760, 922] };
const INSTALL = (() => { const s = D.ex.install.text, i = s.indexOf(' -i '); return [s.slice(0, i), '    ' + s.slice(i + 1)]; })();   // soft-wrapped at a space
console.assert(INSTALL[0] + ' ' + INSTALL[1].trim() === D.ex.install.text);
const RQ_ROWS = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => [60 + i * 34, 0.35 + B.hash(i * 3.1 + 7) * 0.45]);
const RQ_TAIL = [[430, 0.55], [462, 0.38]];                                      // the commented lines after torch (requirements.txt:35-37)
const DT = { title: [240, 1090], fold: { x: 240, y: 1180, w: 1000, h: 520, tw: 300, th: 50 }, scale: 200,   // 200 px = 1 GB
  A: { cx: 480, w: 200 }, Bd: { cx: 980, w: 200 }, base: 1560, name: 1612, size: 1662,
  brace: { x: 1268, y0: 1192, y1: 1690 }, gx: [1680, 1810, 1940], gy: [1270, 1480], gw: 100, gh: 130, glab: [1192, 1230] };
const GHOSTS = D.ex.dataFiles.text.split('\n').map((l) => l.match(/── (\S+) \(([\d.]+)(MB|GB)/)).filter((m) => m && !m[1].includes('_mini'))
  .map((m) => ({ name: m[1], size: `${m[2]} ${m[3]}` }));
console.assert(GHOSTS.length === 6);
const TR = { title: [2240, 270], fold: { x: 2330, y: 380, w: 990, h: 480, tw: 270, th: 52 }, cx: 2372, y: [470, 800, 1400], ball: 2272,
  pth1: { x: 3500, y: 290, w: 220, h: 280 }, pth2: { x: 3500, y: 720, w: 220, h: 280 }, fw: [2420, 630],
  term: { x: 2372, y: 1450, w: 900, h: 200 }, chat: [3330, 1570], n2: { fx: 2340, fb: 1012, tx: 2440, l: [1000, 1048], c: [1110, 1150], src: 1192 } };
const STK = stackGeom(3850, 1000, 0.22);
const EPOCH_CODE = (() => { const s = D.code.epochsPre.text.trim(), i = s.indexOf(' help='); return [s.slice(0, i), '    ' + s.slice(i + 1)]; })();
console.assert(D.code.epochsPre.text.trim() === D.code.epochsSft.text.trim());   // the same line in both scripts
const HW = { title: [4680, 270], card: { x: 4780, y: 420, w: 620, h: 240 }, lab: [4760, 790], sub: [4760, 842], xN: [5502, 470],
  tr: [4760, 950], trNote: [4760, 1010], chips: [[4800, 1090, 'cpu'], [5100, 1090, 'mps · apple']], cs: 170, clab: 1332, words: [1425, 1475], wsrc: 1520 };
const CPU_WORDS = (() => { const s = D.ex.cpu.text, m = 'training speed and compatibility will differ significantly'; console.assert(s.includes(m)); return ['“…training speed and compatibility', 'will differ significantly”']; })();

// ── 05-use ──────────────────────────────────────────────────────────────────────────────────────────────────────────
/** cue times of 05-use (fallbacks = the audio of 2026-11-28) */
export function useTimes(c) {
  const w = (s, n, fb) => c.word(s, n) ?? fb;
  return {
    s1: c.s(1), s2: c.s(2), s3: c.s(3), s4: c.s(4), s5: c.s(5), s6: c.s(6), s7: c.s(7), s8: c.s(8), s9: c.s(9), s10: c.s(10),
    clone: w('clone', 1, 0), install: w('install', 1, 0.9), reqs: w('requirements', 1, 1.47),
    pytorch: w('pytorch', 1, 2.54), file: w('file', 1, 4.17), gpu: w('gpu', 1, 5.3),
    two: w('two', 1, 8.48), pre1: w('pretraining', 1, 10.75), fine1: w('finetuning', 1, 11.58), sets: w('sets', 1, 12.2), gb: w('gigabytes', 1, 13.13),
    trainer: w('trainer', 1, 15.26), pre2: w('pretraining', 2, 16.37), fine2: w('finetuning', 2, 17.7),
    weights: w('weights', 1, 20.11), saved: w('saved', 1, 21.02),
    eval: w('eval', 1, 22.18), chat: w('chat', 1, 23.11), model: w('model', 1, 23.82), terminal: w('terminal', 1, 24.76),
    nvidia: w('nvidia', 1, 26.91), single: w('single', 1, 29.02), cards: w('cards', 1, 30.5), share: w('share', 1, 31.02),
    cpu: w('cpu', 1, 32.1), apple: w('apple', 1, 32.64), warns: w('warns', 1, 34.93),
    catch: w('catch', 1, 38.21), epochs: w('epochs', 1, 40.06), readmes: w('readmes', 1, 42.52),
  };
}

/** everything 05-use draws on sheet C (inside B.view). With done: true every part is complete; settleN2 settles NOTE 2's
 *  pencil lines (the flag itself stays orange). */
export function drawUse(ctx, t, T, { done = false, settleN2 = 0 } = {}) {
  const ep = done ? () => 1 : (a, d, fn = OUT) => B.ep(t, a, d, fn);
  const lp = done ? () => 1 : (a, d) => B.ep(t, a, d, L);
  const at = (k) => (done ? -1e9 : T[k]);
  const cy = INK.cyan, m30 = { size: 30, font: 'mono' }, m32 = { size: 32, font: 'mono' }, m36 = { size: 36, font: 'mono' }, m40 = { size: 40, font: 'mono' };

  // ── step 1 · clone and install ──
  B.letter(ctx, 'step 1 · clone and install', CL.title[0], CL.title[1], { size: 40, p: lp(0.08, 0.7) });
  const BX = CL.box, bw = Math.max(mw(ctx, D.ex.clone.text, m32), mw(ctx, INSTALL[0], m32), mw(ctx, INSTALL[1], m32)) + 64;
  B.box(ctx, BX.x, BX.y, bw, BX.h, { p: ep(0.0, 0.55, IO), w: 2, color: INK.soft, construct: false, fill: 'rgba(8,38,74,0.55)', seed: 7001 });
  B.letter(ctx, D.ex.clone.text, BX.x + 32, CL.l[0], { ...m32, color: cy, p: lp(at('clone') + 0.22, 0.85) });
  B.letter(ctx, INSTALL[0], BX.x + 32, CL.l[1], { ...m32, color: cy, p: lp(at('install') - 0.02, 0.68) });
  B.letter(ctx, INSTALL[1], BX.x + 32, CL.l[2], { ...m32, color: cy, p: lp(at('install') + 0.66, 0.6) });
  B.letter(ctx, '-i … = a package mirror (aliyun)', BX.x, CL.foot, { ...m30, color: INK.dim, p: lp(at('install') + 1.25, 0.6) });
  B.letter(ctx, 'README_en.md:263-264', BX.x + bw, CL.foot, { ...m30, color: cy, align: 'right', p: lp(at('install') + 0.9, 0.5) });
  // requirements.txt: torch is commented out
  const RQ = CL.rq, tq = at('reqs');
  B.arrow(ctx, [[BX.x + bw + 14, CL.l[1] - 10], [RQ.x - 16, CL.l[1] - 10]], { p: ep(tq - 0.05, 0.45, IO), w: 2, head: 18, color: INK.dim, seed: 7002 });
  B.letter(ctx, 'requirements.txt', RQ.x, RQ.y - 22, { ...m30, color: cy, p: lp(tq + 0.2, 0.5) });
  sheetDoc(ctx, RQ.x, RQ.y, RQ.w, RQ.h, lp(tq + 0.05, 0.95), 7010, [...RQ_ROWS, ...RQ_TAIL]);
  const tw = mw(ctx, D.code.torchReq.text, m30), ty = RQ.y + 385;
  B.letter(ctx, D.code.torchReq.text, RQ.x + 32, ty, { ...m30, color: cy, p: lp(at('pytorch') - 0.08, 0.42) });
  const s1 = done ? 1 : B.ep(t, at('s2') + 0.2, 0.8, L);
  mark(ctx, loopPts(RQ.x + 32 + tw / 2, ty - 10, tw / 2 + 34, 34, { seed: 7 }), { p: ep(at('pytorch') + 0.32, 0.6, IO), w: 5, seed: 7020, bow: 0 }, s1);
  noteSettle(ctx, 'pytorch: install it yourself', CL.rqNote[0], CL.rqNote[1], { size: 34, align: 'center', p: lp(at('pytorch') + 0.85, 0.9) }, s1);
  // the README's check, under the commands
  const rd = wrap(ctx, `“${D.ex.torchCheck.text.trim()}”`, 1250, m30);
  letterLines(ctx, rd, BX.x, CL.rd[0], CL.rd[1] - CL.rd[0], { ...m30, color: cy }, lp(at('gpu') - 0.05, 1.5));
  B.letter(ctx, 'README_en.md:315', BX.x, CL.rdSrc, { ...m30, color: INK.dim, p: lp(at('gpu') + 1.5, 0.4) });

  // ── step 2 · data into ./dataset/ ──
  const t2 = at('s2'), F = DT.fold;
  const w2 = B.letter(ctx, 'step 2 · data into', DT.title[0], DT.title[1], { size: 40, p: lp(t2 + 0.15, 0.55) });
  B.letter(ctx, './dataset/', DT.title[0] + w2 + 16, DT.title[1], { size: 38, font: 'mono', color: cy, p: lp(t2 + 0.6, 0.35) });
  folder(ctx, F, ep(t2 + 0.35, 0.85, IO), 7100);
  B.letter(ctx, './dataset/', F.x + 22, F.y - 14, { size: 34, font: 'mono', color: cy, p: lp(t2 + 0.9, 0.35) });
  B.letter(ctx, 'heights to scale', F.x + F.tw + 20, F.y - 14, { size: 30, color: INK.dim, p: lp(at('two') + 1.3, 0.5) });
  const docs = [[DT.A, D.counts.dataGB.pretrain, 'pretrain_t2t_mini.jsonl', at('two') + 0.35, at('pre1')], [DT.Bd, D.counts.dataGB.sft, 'sft_t2t_mini.jsonl', at('two') + 0.55, at('fine1')]];
  docs.forEach(([d, gb, name, a, tn], i) => {
    const h = gb * DT.scale, x = d.cx - d.w / 2, y = DT.base - h, rows = []; for (let r = 60; r < h - 24; r += 40) rows.push([r, 0.55 + B.hash(r + i * 9) * 0.4]);
    sheetDoc(ctx, x, y, d.w, h, lp(a, 0.95), 7120 + i * 20, rows, { fold: 36 });
    B.letter(ctx, name, d.cx, DT.name, { ...m30, color: cy, align: 'center', p: lp(tn - 0.1, 0.5) });
    B.letter(ctx, `${gb} GB`, d.cx, DT.size, { size: 40, align: 'center', p: lp(tn + 0.25, 0.3) });
  });
  B.brace(ctx, DT.brace.x, DT.brace.y0, DT.brace.y1, { p: ep(at('gb') - 0.25, 0.6, IO), dir: 1, depth: 40, seed: 7150 });
  B.letter(ctx, `${D.counts.dataGB.total} together`, DT.brace.x + 58, (DT.brace.y0 + DT.brace.y1) / 2 + 14, { size: 40, p: lp(at('gb') + 0.1, 0.55) });
  B.letter(ctx, 'full sets and rl data', DT.gx[0], DT.glab[0], { size: 30, color: INK.dim, p: lp(at('sets') - 0.1, 0.5) });
  B.letter(ctx, 'optional · not to scale', DT.gx[0], DT.glab[1], { size: 30, color: INK.dim, p: lp(at('sets') + 0.3, 0.5) });
  GHOSTS.forEach((g, i) => {
    const x = DT.gx[i % 3], y = DT.gy[Math.floor(i / 3)], a = at('sets') + 0.1 + i * 0.14;
    sheetDoc(ctx, x, y, DT.gw, DT.gh, lp(a, 0.55), 7160 + i * 7, [[50, 0.8], [76, 0.6], [102, 0.75]], { fold: 26, color: INK.dim, w: 2, rowW: 3, rowColor: INK.ghost });
    B.letter(ctx, g.size, x + DT.gw / 2, y + DT.gh + 42, { ...m30, color: INK.dim, align: 'center', p: lp(a + 0.4, 0.3) });
  });

  // ── steps 3–5 · train, train, chat ──
  const t3 = at('s3'), FT = TR.fold, X = TR.cx, [y1, y2, y3] = TR.y;
  B.letter(ctx, 'steps 3–5 · train, train, chat', TR.title[0], TR.title[1], { size: 48, p: lp(t3 + 0.3, 0.75) });
  folder(ctx, FT, ep(at('trainer') - 0.12, 0.8, IO), 7200);
  B.letter(ctx, 'trainer/', FT.x + 26, FT.y - 13, { ...m40, color: cy, p: lp(at('trainer') + 0.2, 0.4) });
  balloon(ctx, TR.ball, y1 - 14, 3, ep(at('pre2') - 0.3, 0.4), 7210);
  B.letter(ctx, D.ex.trainPretrain.text, X, y1, { ...m40, color: cy, p: lp(at('pre2') - 0.08, 0.85) });
  const P1 = TR.pth1, P2 = TR.pth2, cw1 = mw(ctx, D.ex.trainPretrain.text, m40), cw2 = mw(ctx, D.ex.trainSft.text, m40);
  B.arrow(ctx, [[X + cw1 + 22, y1 - 14], [P1.x - 16, y1 - 14]], { p: ep(at('pre2') + 0.78, 0.32, IO), w: 2.6, head: 22, seed: 7220 });
  pthDoc(ctx, P1, lp(at('pre2') + 0.95, 0.7), 7230);
  B.letter(ctx, D.trainers.main[0].out, P1.x + P1.w / 2, P1.y + P1.h + 50, { ...m36, color: cy, align: 'center', p: lp(at('pre2') + 1.35, 0.5) });
  balloon(ctx, TR.ball, y2 - 14, 4, ep(at('fine2') - 0.25, 0.4), 7240);
  B.letter(ctx, D.ex.trainSft.text, X, y2, { ...m40, color: cy, p: lp(at('fine2') - 0.05, 0.85) });
  // fine-tuning starts from the weights pretraining saved
  const fwPath = catmull([[P1.x - 14, P1.y + 222], [3200, 668], [2640, 708], [X + 50, y2 - 38]]);
  B.arrow(ctx, fwPath, { p: ep(at('weights') - 0.15, 0.7, IO), w: 2.6, head: 22, seed: 7250, bow: 0 });
  B.letter(ctx, '--from_weight pretrain · default', TR.fw[0], TR.fw[1], { ...m36, color: cy, p: lp(at('weights') + 0.2, 0.75) });
  B.arrow(ctx, [[X + cw2 + 22, y2 - 14], [P2.x - 16, y2 - 14]], { p: ep(at('saved') - 0.12, 0.3, IO), w: 2.6, head: 22, seed: 7260 });
  pthDoc(ctx, P2, lp(at('saved') + 0.02, 0.65), 7270);
  B.letter(ctx, D.trainers.main[1].out, P2.x + P2.w / 2, P2.y + P2.h + 50, { ...m36, color: cy, align: 'center', p: lp(at('saved') + 0.4, 0.5) });
  // the weights are the model: projection lines to the brick stack, which builds up fast
  [P2.y + 60, P2.y + P2.h - 20].forEach((yy, i) => B.projection(ctx, P2.x + P2.w + 12, yy, STK.x - 12, yy, { p: ep(at('saved') + 0.5 + i * 0.08, 0.3, IO), seed: 7280 + i }));
  stackBuild(ctx, STK, lp(at('saved') + 0.62, 1.05));
  B.letter(ctx, 'your model', STK.cx, P2.y + P2.h + 50, { size: 44, align: 'center', p: lp(at('saved') + 1.55, 0.45) });
  // step 5: chat
  balloon(ctx, TR.ball, y3 - 14, 5, ep(at('eval') - 0.25, 0.4), 7300);
  B.letter(ctx, D.ex.eval.text, X, y3, { ...m40, color: cy, p: lp(at('eval') - 0.05, 0.85) });
  const TM = TR.term, pt = ep(at('chat') - 0.22, 0.6, IO);
  B.path(ctx, rrect(TM.x, TM.y, TM.w, TM.h, 16), { p: C01(pt / 0.7), close: true, w: 2.8, seed: 7310, bow: 0 });
  B.line(ctx, TM.x, TM.y + 46, TM.x + TM.w, TM.y + 46, { p: C01((pt - 0.5) / 0.5), w: 1.8, color: INK.soft, tip: false, seed: 7311, wob: 0.3 });
  [0, 1, 2].forEach((k) => B.circle(ctx, TM.x + 30 + k * 26, TM.y + 23, 7, { p: C01((pt - 0.6) / 0.4), mark: false, w: 1.6, color: INK.dim, seed: 7312 + k, tip: false }));
  const prompt = D.code.evalPrompt.text.match(/input\('(💬[^']*)'\)/u)[1];   // '💬: ' (eval_llm.py:70) — the real prompt, nothing else
  const pw = B.letter(ctx, prompt, TM.x + 30, TM.y + 118, { ...m40, p: lp(at('chat') + 0.3, 0.25) });
  const tc = at('chat') + 0.6;
  if (done || t > tc) {   // a block cursor, blinking softly
    const u = done ? 0.25 : (t - tc) % 1.0, a = done ? 1 : (u < 0.5 ? B.smooth(u / 0.08) : 1 - B.smooth((u - 0.5) / 0.08));
    ctx.save(); ctx.globalAlpha *= a * 0.9; ctx.fillStyle = INK.line; ctx.fillRect(TM.x + 30 + pw + 4, TM.y + 118 - 32, 22, 40); ctx.restore();
  }
  B.letter(ctx, 'chat in the terminal', TR.chat[0], TR.chat[1], { size: 44, p: lp(at('terminal') - 0.3, 0.55) });
  B.letter(ctx, 'eval_llm.py:70', TR.chat[0], TR.chat[1] + 48, { size: 34, font: 'mono', color: cy, p: lp(at('terminal') + 0.2, 0.4) });
  const fx = X + mw(ctx, 'python eval_llm.py --weight ', m40);
  B.arrow(ctx, catmull([[P2.x + 110, P2.y + P2.h + 72], [P2.x + 60, P2.y + P2.h + 180], [3340, 1310], [fx + 90, y3 - 40]]), { p: ep(at('model') - 0.1, 0.6, IO), w: 1.8, head: 18, color: INK.dim, dash: [12, 9], seed: 7320, bow: 0 });

  // ── the hardware the README assumes ──
  const t6 = at('s6'), G = HW.card;
  B.letter(ctx, 'hardware · what the readme assumes', HW.title[0], HW.title[1], { size: 48, p: lp(t6 + 0.25, 0.8) });
  [2, 1].forEach((k) => ghostCard(ctx, G, k, ep(at('cards') - 0.15 + (2 - k) * 0.18, 0.5, IO), 7400 + k));
  B.letter(ctx, '× N', HW.xN[0], HW.xN[1], { size: 40, color: INK.dim, p: lp(at('cards') + 0.4, 0.3) });
  const tn = at('nvidia');
  gpuCard(ctx, G, t, { board: ep(tn - 0.12, 0.7, IO), bracket: ep(tn + 0.15, 0.45, IO), fans: lp(tn + 0.3, 0.65), edge: lp(tn + 0.6, 0.35) }, done ? -100 : tn + 0.95, 7410);
  const lw = B.letter(ctx, D.obj.gpu.label, HW.lab[0], HW.lab[1], { size: 44, p: lp(tn + 0.7, 0.55) });
  B.letter(ctx, '× 1', HW.lab[0] + lw + 34, HW.lab[1], { size: 44, p: lp(at('single') - 0.05, 0.3) });
  B.letter(ctx, `${D.obj.gpu.sub} · README_en.md:651`, HW.sub[0], HW.sub[1], { ...m36, color: cy, p: lp(tn + 1.1, 0.7) });
  B.letter(ctx, D.ex.torchrun.text, HW.tr[0], HW.tr[1], { ...m36, color: cy, p: lp(at('share') - 0.1, 0.75) });
  B.letter(ctx, 'more cards share the work · ddp', HW.trNote[0], HW.trNote[1], { size: 40, p: lp(at('share') + 0.45, 0.6) });
  HW.chips.forEach(([x, y, name], i) => {
    const a = i ? at('apple') - 0.05 : at('cpu') - 0.05;
    chip(ctx, x, y, HW.cs, lp(a, 0.65), 7450 + i * 30);
    B.letter(ctx, name, x + HW.cs / 2, HW.clab, { size: 40, color: INK.dim, align: 'center', p: lp(a + 0.4, 0.4) });
  });
  letterLines(ctx, CPU_WORDS, HW.tr[0], HW.words[0], HW.words[1] - HW.words[0], { size: 38, font: 'mono', color: cy }, lp(at('warns') - 0.1, 1.5));
  B.letter(ctx, 'README_en.md:316', HW.tr[0], HW.wsrc, { size: 34, font: 'mono', color: INK.dim, p: lp(at('warns') + 1.45, 0.4) });

  // ── NOTE 2 on the train commands: the scripts default to two epochs, the README times one ──
  const N = TR.n2, tf = Math.max(at('catch') + 0.5, at('s9') + 0.7);
  mark(ctx, [[N.fx + 35, N.fb - 66], [N.fx + 35, FT.y + FT.h + 12]], { p: ep(tf - 0.2, 0.28, IO), w: 4.5, seed: 7500, bow: 0 }, settleN2);
  flag(ctx, N.fx, N.fb, 2, ep(tf, 0.55, IO), 7501);
  noteSettle(ctx, D.notes[2].text[0], N.tx, N.l[0], { size: 34, font: 'mono', p: lp(at('epochs') - 0.1, 0.6) }, settleN2);
  noteSettle(ctx, D.notes[2].text[1], N.tx, N.l[1], { size: 34, p: lp(at('readmes') - 0.1, 0.8) }, settleN2);
  letterLines(ctx, EPOCH_CODE, N.fx, N.c[0], N.c[1] - N.c[0], { ...m30, color: cy }, lp(at('epochs') + 0.45, 1.05));
  B.letter(ctx, 'trainer/train_pretrain.py:78 · train_full_sft.py:79', N.fx, N.src, { ...m30, color: INK.dim, p: lp(at('epochs') + 1.5, 0.6) });
}

// ── geometry: bottom rows (06-verdict) ──────────────────────────────────────────────────────────────────────────────
const GT = { head: [240, 1950], x: 240, y: 1990, w: 1640, rh: 230 };
const CP = { head: [2140, 2000], x: 2140, y: 2040, lab: 340, col: 200, rh: 56, src: 2195, chance: [2262, 2302], fun: 2372, lead: 2452, fab: [2510, 2566] };
const N1 = { fx: 4140, fb: 1958, head: [4250, 1950], L: { x: 4140, sub: 2025, l: [2092, 2152, 2212], src: 2260 },
  R: { x: 5000, sub: 2025, top: 2050, rh: 56, cols: [340, 200, 240], rate: [2322, 2362], lab: [2412, 2452] } };
const WHO = { x: 4440, l: [2760, 2822] };
const LC = { head: [2180, 2765], x: 2180, y: 2795, w: 2020, rh: 128, cols: [2210, 2590, 3180] };
const GN = { lab: [240, 2770], note: [240, 2978] };
const BENCH = (() => {   // the README's minimind-3 row (README_en.md:1626) and its column names (:1624), redrawn
  const v = D.ex.bench.text.split('|').map((s) => s.trim()).filter(Boolean), nums = [...v[3].split('/'), ...v[4].split('/')].map((s) => s.trim());
  const names = D.ex.benchHead.text.match(/\(([^)]+)\)/g).flatMap((g) => g.slice(1, -1).split('/').map((s) => s.trim()));
  console.assert(nums.length === 7 && names.length === 7 && v[0] === 'minimind-3' && v[2] === '64M');
  return { label: `${v[0]} · ${v[2]}`, names, nums };
})();
const FUN = { pre: '“…the results are ', hot: 'only for fun', post: '”' };
console.assert(D.ex.forFun.text.includes('the results are only for fun'));
const FAB = (() => { const s = D.ex.fabricating.text, i = s.indexOf(' but '); return [`“${s.slice(0, i + 1).trim()}`, `${s.slice(i + 1)}”`]; })();
const MEANS = ['use', ' · change', ' · ship', ' · keep the notice'];
console.assert(MEANS.join('') === D.licences[0].means);
const NC = { pre: 'apache-2.0 + ', hot: 'cc-by-nc-2.0' };
console.assert(D.licences[2].licence === NC.pre + NC.hot);
const RATE = (() => { const s = D.costTable.rate, i = s.indexOf(' ('); return [s.slice(0, i), s.slice(i + 1)]; })();
const CLAB = (() => { const s = D.costTable.label, i = s.indexOf(' · README'); return [s.slice(0, i), s.slice(i + 3)]; })();

/** cue times of 06-verdict (fallbacks = the audio of 2026-11-28) */
export function verdictTimes(c) {
  const w = (s, n, fb) => c.word(s, n) ?? fb;
  const V = {
    small: w('small', 1, 1.51), every: w('every', 1, 4.06), s2: c.s(2), s3: c.s(3), scores: w('scores', 1, 9.11), guessing: w('guessing', 1, 10.08), calls: w('calls', 1, 10.8), fun: w('fun', 1, 12.23),
    s4: c.s(4), review: w('review', 1, 13.1), able: w('able', 1, 15.2), but: w('but', 1, 17.29),
    s5: c.s(5), small2: w('small', 2, 20.74), s6: c.s(6), hours: w('hours', 1, 22.69), epoch: w('epoch', 1, 23.33), thirty: w('thirtyninety', 1, 24.96), yuan: w('yuan', 1, 26.19),
    s7: c.s(7), table: w('table', 1, 28.42), estimates: w('estimates', 1, 29.28), pre: w('pretraining', 1, 30.1), fine: w('finetuning', 2, 30.96), two2: w('two', 2, 32.89), twenty: w('twenty', 1, 33.4), three2: w('three', 2, 34.47),
    s8: c.s(8), developers: w('developers', 1, 35.91), not: w('not', 1, 38.33),
    s9: c.s(9), apache: w('apache', 1, 40.9), use: w('use', 1, 41.94), change: w('change', 1, 42.34), ship: w('ship', 1, 42.88), keep: w('keep', 1, 43.33),
    s10: c.s(10), weights: w('weights', 1, 44.58), too: w('too', 1, 45.19), dataset: w('dataset', 1, 45.85), lists: w('lists', 1, 46.76), noncomm: w('noncommercial', 1, 47.16), check: w('check', 1, 48.53),
    s11: c.s(11), lego: w('lego', 1, 51.07), brick: w('brick', 1, 54.0),
  };
  V.pull = V.s11 - 0.05; V.endIn = V.brick - 0.4;
  return V;
}

/** everything 06-verdict draws on sheet C (inside B.view), plus the pull-out furniture. V = verdictTimes(c). */
export function drawVerdict(ctx, t, V) {
  const P = (a, d, e = OUT) => B.ep(t, a, d, e), Lp = (a, d) => B.ep(t, a, d, L);
  const cy = INK.cyan, m30 = { size: 30, font: 'mono' }, m32 = { size: 32, font: 'mono' }, m36 = { size: 36, font: 'mono' };

  // ── what you get ──
  B.letter(ctx, 'what you get', GT.head[0], GT.head[1], { size: 44, p: Lp(0.45, 0.6) });
  B.box(ctx, GT.x, GT.y, GT.w, GT.rh * 2, { p: P(0.55, 0.85, IO), w: 3, seed: 8001 });
  B.line(ctx, GT.x, GT.y + GT.rh, GT.x + GT.w, GT.y + GT.rh, { p: P(V.every - 0.35, 0.45, IO), w: 1.4, color: INK.dim, wob: 0.3, tip: false, seed: 8002 });
  B.letter(ctx, 'a small chat model', GT.x + 40, GT.y + 96, { size: 44, p: Lp(V.small - 0.08, 0.5) });
  B.letter(ctx, D.trainers.main[1].out, GT.x + 40, GT.y + 150, { ...m32, color: cy, p: Lp(V.small + 0.35, 0.6) });
  stackBuild(ctx, stackGeom(GT.x + GT.w - 170, GT.y + GT.rh - 16, 0.105), Lp(V.small + 0.5, 0.9));
  B.letter(ctx, "every step, in code you've read", GT.x + 40, GT.y + GT.rh + 96, { size: 44, p: Lp(V.every - 0.08, 0.65) });
  B.letter(ctx, 'model_minimind.py · lm_dataset.py · train_*.py', GT.x + 40, GT.y + GT.rh + 150, { ...m32, color: cy, p: Lp(V.every + 0.45, 0.8) });
  [0, 1, 2].forEach((k) => sheetDoc(ctx, GT.x + GT.w - 380 + k * 104, GT.y + GT.rh + 62, 76, 100, Lp(V.every + 0.6 + k * 0.15, 0.5), 8010 + k * 5, [[44, 0.7], [62, 0.5], [80, 0.65]], { fold: 20, w: 2.2, rowW: 3 }));

  // ── how capable · in the readme's words ──
  B.letter(ctx, "how capable · in the readme's words", CP.head[0], CP.head[1], { size: 44, p: Lp(V.s2 + 0.25, 0.8) });
  const tw = CP.lab + CP.col * 7, pt = P(V.s3 - 0.05, 0.75, IO);
  B.box(ctx, CP.x, CP.y, tw, CP.rh * 2, { p: pt, w: 2.6, construct: false, seed: 8101 });
  B.line(ctx, CP.x, CP.y + CP.rh, CP.x + tw, CP.y + CP.rh, { p: C01(pt * 1.6 - 0.6), w: 1.6, color: INK.dim, tip: false, wob: 0.3, seed: 8102 });
  for (let k = 0; k < 7; k++) B.line(ctx, CP.x + CP.lab + k * CP.col, CP.y, CP.x + CP.lab + k * CP.col, CP.y + CP.rh * 2, { p: C01(pt * 1.6 - 0.6), w: 1.4, color: INK.dim, tip: false, wob: 0.2, seed: 8110 + k });
  B.letter(ctx, 'model', CP.x + 22, CP.y + 38, { size: 30, color: INK.dim, p: Lp(V.s3 + 0.4, 0.3) });
  B.letter(ctx, BENCH.label, CP.x + 22, CP.y + CP.rh + 38, { ...m30, p: Lp(V.s3 + 0.6, 0.5) });
  BENCH.names.forEach((n, k) => {
    const cx = CP.x + CP.lab + (k + 0.5) * CP.col;
    B.letter(ctx, n, cx, CP.y + 38, { ...m30, color: INK.dim, align: 'center', p: Lp(V.s3 + 0.45 + k * 0.07, 0.3) });
    B.letter(ctx, BENCH.nums[k], cx, CP.y + CP.rh + 38, { ...m30, color: cy, align: 'center', p: Lp(V.scores - 0.1 + k * 0.1, 0.3) });
  });
  B.letter(ctx, 'README_en.md:1624-1626 · self-reported', CP.x, CP.src, { ...m30, color: INK.dim, p: Lp(V.scores + 0.65, 0.5) });
  const ch = wrap(ctx, `“${D.ex.chance.text}”`, 1720, m30);
  letterLines(ctx, ch, CP.x, CP.chance[0], CP.chance[1] - CP.chance[0], { ...m30, color: cy }, Lp(V.guessing - 0.08, 1.3));
  const fpw = mw(ctx, FUN.pre, m32), fhw = mw(ctx, FUN.hot, m32);
  letterLines(ctx, [FUN.pre + FUN.hot + FUN.post], CP.x, CP.fun, 0, { ...m32, color: cy }, Lp(V.calls + 0.1, 1.0));
  mark(ctx, ulPts(CP.x + fpw - 6, CP.fun + 14, fhw + 12), { p: P(V.fun - 0.05, 0.5, IO), w: 6, seed: 8150, bow: 0 }, B.ep(t, V.s5 + 0.3, 0.8, L));
  B.letter(ctx, 'its own review of minimind-3 · README_en.md:1561', CP.x, CP.lead, { ...m30, color: INK.dim, p: Lp(V.review - 0.1, 0.7) });
  B.letter(ctx, FAB[0], CP.x, CP.fab[0], { size: 40, font: 'mono', color: cy, p: Lp(V.able - 0.3, 1.7) });
  B.letter(ctx, FAB[1], CP.x, CP.fab[1], { size: 40, font: 'mono', color: cy, p: Lp(V.but - 0.15, 1.8) });

  // ── NOTE 1, resolved: the README's note and its cost table, side by side ──
  flag(ctx, N1.fx, N1.fb, 1, P(V.small2 - 0.05, 0.55, IO), 8201);
  B.letter(ctx, 'note 1 · the small print', N1.head[0], N1.head[1], { size: 44, p: Lp(V.small2 + 0.3, 0.6) });
  const nw = B.letter(ctx, "the readme's note on", N1.L.x, N1.L.sub, { size: 30, color: INK.dim, p: Lp(V.s6 - 0.1, 0.45) });
  B.letter(ctx, D.numbers.claim.shown, N1.L.x + nw + 12, N1.L.sub, { size: 30, color: INK.dim, upper: false, p: Lp(V.s6 + 0.3, 0.35) });
  const NL = D.notes[1].text, lt = [V.hours - 0.25, V.thirty - 0.2, V.yuan - 0.3], ld = [0.62, 0.6, 0.75];
  NL.forEach((s, i) => B.letter(ctx, s, N1.L.x, N1.L.l[i], { size: 40, p: Lp(lt[i], ld[i]) }));
  const epPre = '"2 hours" = ', epw = mw(ctx, epPre, { size: 40 }), ehw = mw(ctx, NL[0].slice(epPre.length), { size: 40 });
  console.assert(NL[0].startsWith(epPre));
  mark(ctx, ulPts(N1.L.x + epw - 6, N1.L.l[0] + 14, ehw + 12), { p: P(Math.max(V.epoch, lt[0] + 0.6) - 0.02, 0.5, IO), w: 6, seed: 8210, bow: 0 }, B.ep(t, V.s8 + 0.3, 0.8, L));
  B.letter(ctx, D.ex.condition.src.split(' · ').pop(), N1.L.x, N1.L.src, { ...m30, color: INK.dim, p: Lp(V.yuan + 0.6, 0.45) });
  const R = N1.R, [c1, c2, c3] = R.cols, rw = c1 + c2 + c3, nr = 4;
  B.letter(ctx, "the readme's cost table", R.x, R.sub, { size: 30, color: INK.dim, p: Lp(V.table - 0.2, 0.55) });
  const pg = P(V.table - 0.05, 0.75, IO);
  B.box(ctx, R.x, R.top, rw, R.rh * nr, { p: pg, w: 2.6, construct: false, seed: 8220 });
  for (let k = 1; k < nr; k++) B.line(ctx, R.x, R.top + k * R.rh, R.x + rw, R.top + k * R.rh, { p: C01(pg * 1.5 - 0.5), w: k === 1 ? 1.8 : 1.3, color: INK.dim, tip: false, wob: 0.3, seed: 8221 + k });
  [c1, c1 + c2].forEach((dx, k) => B.line(ctx, R.x + dx, R.top, R.x + dx, R.top + R.rh * nr, { p: C01(pg * 1.5 - 0.5), w: 1.3, color: INK.dim, tip: false, wob: 0.2, seed: 8230 + k }));
  const colX = [R.x + 18, R.x + c1 + 18, R.x + c1 + c2 + 18];
  ['stage', 'time', 'cost'].forEach((h, k) => B.letter(ctx, h, colX[k], R.top + 38, { size: 30, color: INK.dim, p: Lp(V.table + 0.45 + k * 0.1, 0.3) }));
  const rowT = [V.pre - 0.1, V.fine - 0.1, V.two2 - 0.35];
  D.costTable.rows.forEach((row, i) => row.forEach((cell, k) => B.letter(ctx, cell, colX[k], R.top + (i + 1) * R.rh + 38, { ...m30, color: k ? cy : INK.line, p: Lp(rowT[i] + k * 0.18, 0.35) })));
  B.box(ctx, R.x - 8, R.top + 3 * R.rh - 6, rw + 16, R.rh + 12, { p: P(V.twenty - 0.05, 0.55, IO), w: 3.6, construct: false, seed: 8240 });   // the total re-stroked heavier
  letterLines(ctx, CLAB, R.x, R.lab[0], R.lab[1] - R.lab[0], { ...m30, color: cy }, Lp(V.estimates - 0.1, 0.9));
  letterLines(ctx, RATE, R.x, R.rate[0], R.rate[1] - R.rate[0], { ...m30, color: INK.dim }, Lp(V.three2 - 0.3, 0.8));

  // ── who it's for ──
  B.letter(ctx, 'for: seeing how a model is trained', WHO.x, WHO.l[0], { size: 40, p: Lp(V.developers - 0.1, 0.8) });
  B.letter(ctx, 'not for: a capable assistant', WHO.x, WHO.l[1], { size: 36, color: INK.dim, p: Lp(V.not - 0.05, 0.7) });

  // ── licence ──
  B.letter(ctx, 'licence', LC.head[0], LC.head[1], { size: 44, p: Lp(V.s9 + 0.2, 0.5) });
  const pb = P(V.s9 + 0.25, 0.85, IO);
  B.box(ctx, LC.x, LC.y, LC.w, LC.rh * 3, { p: pb, w: 3, seed: 8301 });
  [1, 2].forEach((k) => B.line(ctx, LC.x, LC.y + k * LC.rh, LC.x + LC.w, LC.y + k * LC.rh, { p: C01(pb * 1.6 - 0.6), w: 1.4, color: INK.dim, tip: false, wob: 0.3, seed: 8302 + k }));
  const rowA = [[V.apache - 0.05, V.apache + 0.15], [V.weights - 0.08, V.weights + 0.25], [V.dataset - 0.05, V.lists - 0.05]];
  D.licences.forEach((lc, i) => {
    const top = LC.y + i * LC.rh, yv = top + 56, [aw, al] = rowA[i];
    B.letter(ctx, lc.what, LC.cols[0], yv, { size: 36, p: Lp(aw, 0.4) });
    B.letter(ctx, lc.licence, LC.cols[1], yv, { ...m36, p: Lp(al, i === 2 ? 0.7 : 0.4) });
    if (i === 0) { let x = LC.cols[2]; const ts = [V.use, V.change, V.ship, V.keep]; MEANS.forEach((s, k) => { B.letter(ctx, s, x, yv, { size: 36, p: Lp(ts[k] - 0.08, 0.06 + s.length * 0.03) }); x += mw(ctx, s, { size: 36 }); }); }
    else B.letter(ctx, lc.means, LC.cols[2], yv, { size: 36, p: Lp(i === 1 ? V.too - 0.05 : V.check - 0.4, i === 1 ? 0.45 : 0.9) });
    const st = i === 0 ? V.keep + 0.5 : i === 1 ? V.too + 0.45 : V.check + 0.55;
    B.letter(ctx, lc.src, LC.cols[0], top + 104, { ...m32, color: cy, p: Lp(st, 0.75) });
  });
  { const yv = LC.y + 2 * LC.rh + 56, x0 = LC.cols[1] + mw(ctx, NC.pre, m36), w = mw(ctx, NC.hot, m36);
    mark(ctx, loopPts(x0 + w / 2, yv - 12, w / 2 + 16, 30, { seed: 9 }), { p: P(V.noncomm + 0.15, 0.6, IO), w: 5, seed: 8350, bow: 0 }, B.ep(t, V.pull + 0.3, 0.8, L)); }

  // ── the pull-out: frame, general note, title block ──
  const RG = D.sheets.C.regions;
  B.frame(ctx, SHEET, { p: Lp(V.pull + 0.15, 1.6) });
  B.letter(ctx, 'general note', GN.lab[0], GN.lab[1], { size: 34, color: INK.dim, p: Lp(V.lego - 0.05, 0.45) });
  B.letter(ctx, D.generalNotes.C, GN.note[0], GN.note[1], { size: 150, p: Lp(V.lego + 0.15, 1.1) });
  B.titleBlock(ctx, RG.titleBlock.r[0] - 30, RG.titleBlock.r[1], RG.titleBlock.r[2] + 60, D.titleBlock(D.sheets.C.n, D.sheets.C.title), { p: Lp(V.pull + 0.5, 1.4), rowH: 86 });   // widened so the scale cell's value fits
}
