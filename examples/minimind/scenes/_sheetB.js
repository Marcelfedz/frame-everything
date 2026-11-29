// Sheet B · exploded view — shared by 03-idea and 04-inside (author pair B, minimind).
// idea draws the left column (the Lego line = the sheet's general note, the brick airplane with first class struck out,
// Fig. 4 the scale 1 : 2700) and the hand-made parts list. inside draws that layer complete (done: true) and the rest of
// the sheet (Fig. 5 the stack, section A–A, the 9-line forward, detail B, Fig. 6 the trainers) in 04-inside.js.
// All sizes are sheet px (world). Kit: blueprint. Nothing here is imported from another video or another author.
//
//   SHEET, PULL, HAND (= idea's last camera = inside's first), Q/PL/SC/HM geometry, ideaTimes(c), drawIdeaLayer(ctx, t, T, o)
//   helpers: knock, ring, mark / markCross / markCircle / markNote (pencil that settles to dim), callout2, wrap, letterLines,
//            route, bigLetter, brick (the recurring studded brick at any scale and angle), miniDoc, sources
import * as B from '/engine/styles/blueprint.js';
import { D } from './_data.js';
const { INK } = B;
const IO = B.ease.inOut, L = B.ease.linear;
const C01 = B.clamp;

export const SHEET = { w: D.sheets.B.w, h: D.sheets.B.h };
export const PULL = B.W / SHEET.w;
export const HAND = { x: 3060, y: 560, zoom: 0.9 };   // idea's last frame = inside's first

// ── small helpers (technique from the earlier blueprint productions, copied, not imported) ──────────────────────────────
export function knock(ctx, x, y, w, h, a = 1) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = INK.paper; ctx.fillRect(x, y, w, h); ctx.restore();
}
export function ring(ctx, x, y, r, a, w = 2.4) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = INK.line; ctx.lineWidth = w; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
}
/** pencil points in orange, cross-fading to a quiet dim stroke as `settle` goes 0 → 1 (the camera has left the shot) */
export function mark(ctx, pts, o = {}, settle = 0) {
  const s = C01(settle);
  if (s < 1) B.pencil.path(ctx, pts, { ...o, alpha: (o.alpha ?? 1) * (1 - s) });
  if (s > 0) B.path(ctx, pts, { p: o.p ?? 1, w: 2.6, color: INK.dim, wob: 1.2, seed: (o.seed ?? 11) + 40, tip: false, alpha: s, close: o.close, bow: 0 });
}
export function markCross(ctx, cx, cy, s, o = {}, settle = 0) {
  const p = C01(o.p ?? 1);
  mark(ctx, [[cx - s, cy - s * 0.9], [cx + s, cy + s * 0.9]], { ...o, p: C01(p * 2) }, settle);
  mark(ctx, [[cx + s * 0.95, cy - s], [cx - s * 0.9, cy + s]], { ...o, p: C01(p * 2 - 1), seed: (o.seed ?? 11) + 7 }, settle);
}
/** a hand loop round something (a little over one turn, tilted), settling like mark() */
export function markCircle(ctx, cx, cy, rx, ry, o = {}, settle = 0) {
  const pts = [], n = 64, tilt = o.tilt ?? -0.12, a0 = o.start ?? 2.3;
  for (let i = 0; i <= n; i++) { const a = a0 + (i / n) * Math.PI * 2 * 1.1, k = 1 + B.noise(i * 0.35, o.seed ?? 4) * 0.05, x = Math.cos(a) * rx * k, y = Math.sin(a) * ry * k; pts.push([cx + x * Math.cos(tilt) - y * Math.sin(tilt), cy + x * Math.sin(tilt) + y * Math.cos(tilt)]); }
  mark(ctx, pts, { ...o, bow: 0 }, settle);
}
/** a hand note: orange letters (B.pencil.note) that settle to dim lettering */
export function markNote(ctx, text, x, y, o = {}, settle = 0) {
  const s = C01(settle);
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -0.035);
  if (s < 1) B.letter(ctx, text, 0, 0, { size: o.size ?? 36, color: INK.pencil, p: o.p ?? 1, align: o.align, tracking: 3, alpha: 1 - s, upper: o.upper });
  if (s > 0) B.letter(ctx, text, 0, 0, { size: o.size ?? 36, color: INK.dim, p: o.p ?? 1, align: o.align, tracking: 3, alpha: s, upper: o.upper });
  ctx.restore();
}
/** callout with a polyline leader (pts[0] = the thing, last = the knee), shelf, lettering and sub-lines */
export function callout2(ctx, pts, text, o = {}) {
  const p = C01(o.p ?? 1); if (p <= 0) return null;
  const at = pts[0], knee = pts[pts.length - 1], dir = o.dir ?? (knee[0] >= at[0] ? 1 : -1), size = o.size ?? 40, font = o.font ?? 'title';
  const subs = o.subs ?? [], ss = o.subSize ?? 36, sf = o.subFont ?? 'mono', color = o.color ?? INK.line, seed = o.seed ?? 71;
  const tw = B.measure(ctx, text, { size, font }), sw = Math.max(0, ...subs.map((s) => B.measure(ctx, s, { size: ss, font: sf })));
  const shelf = Math.max(tw, sw) + 18;
  const pl = C01(p / 0.4), ps = IO(C01((p - 0.3) / 0.3)), pt = C01((p - 0.42) / 0.5), pu = C01((p - 0.6) / 0.4);
  if (o.marker !== 'none') { ctx.save(); ctx.fillStyle = color; ctx.beginPath(); ctx.arc(at[0], at[1], 6 * B.ease.back(C01(pl * 3)), 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
  B.path(ctx, pts, { p: pl, w: 2, color, wob: 0.5, seed, bow: 0 });
  if (ps > 0) B.path(ctx, [knee, [knee[0] + dir * shelf, knee[1]]], { p: ps, w: 2, color, wob: 0.4, seed: seed + 1, tip: false });
  const tx = knee[0] + dir * 8, align = dir > 0 ? 'left' : 'right';
  B.letter(ctx, text, tx, knee[1] - 12, { size, font, color: o.textColor ?? color, p: pt, align });
  const tot = subs.reduce((s, l) => s + l.length, 0); let left = pu * tot;
  subs.forEach((l, i) => { const q = C01(left / Math.max(1, l.length)); left -= l.length; B.letter(ctx, l, tx, knee[1] + ss + 10 + i * ss * 1.22, { size: ss, font: sf, color: o.subColor ?? INK.cyan, p: q, align, upper: o.subUpper }); });
  return { x0: Math.min(knee[0], knee[0] + dir * shelf), x1: Math.max(knee[0], knee[0] + dir * shelf), y: knee[1], tx };
}
/** soft-wrap text at spaces only so each line measures ≤ maxW (continuation lines may carry an indent) */
export function wrap(ctx, text, maxW, o, indent = '') {
  const words = String(text).split(' '), lines = []; let cur = '';
  for (const w of words) {
    const next = cur ? cur + ' ' + w : (lines.length ? indent : '') + w;
    if (cur && B.measure(ctx, next, o) > maxW) { lines.push(cur); cur = indent + w; } else cur = next;
  }
  if (cur) lines.push(cur);
  return lines;
}
/** several lines lettered one after another (progress shared by character count) */
export function letterLines(ctx, lines, x, y0, lh, o, p) {
  const tot = lines.reduce((s, l) => s + Math.max(1, l.length), 0); let left = C01(p) * tot;
  lines.forEach((l, i) => { const q = C01(left / Math.max(1, l.length)); left -= Math.max(1, l.length); if (l) B.letter(ctx, l, x, y0 + i * lh, { ...o, p: q }); });
}
/** polyline with rounded corners (quadratic fillets of radius r) */
export function route(pts, r = 40, n = 8) {
  const out = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const [ax, ay] = pts[i - 1], [bx, by] = pts[i], [cx, cy] = pts[i + 1];
    const d1 = Math.hypot(bx - ax, by - ay) || 1, d2 = Math.hypot(cx - bx, cy - by) || 1, rr = Math.min(r, d1 / 2, d2 / 2);
    const p1 = [bx - ((bx - ax) / d1) * rr, by - ((by - ay) / d1) * rr], p2 = [bx + ((cx - bx) / d2) * rr, by + ((cy - by) / d2) * rr];
    for (let k = 0; k <= n; k++) { const u = k / n; out.push([(1 - u) * (1 - u) * p1[0] + 2 * (1 - u) * u * bx + u * u * p2[0], (1 - u) * (1 - u) * p1[1] + 2 * (1 - u) * u * by + u * u * p2[1]]); }
  }
  out.push(pts[pts.length - 1]);
  return out;
}
function penTip(ctx, x, y) {
  const z = Math.abs(ctx.getTransform().a) || 1, r = 16 / z;
  ctx.save();
  const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(255,255,255,0.85)'); g.addColorStop(0.25, 'rgba(230,246,255,0.35)'); g.addColorStop(1, 'rgba(230,246,255,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}
/** big lettering like B.title (outline wipe, then ink wipe) but without its own guidelines: rule those once, separately */
export function bigLetter(ctx, text, x, y, size, p) {
  const str = String(text).toUpperCase(), tr = size * 0.02;
  ctx.save(); ctx.font = `700 ${size}px ${B.FONT.title}`; try { ctx.letterSpacing = `${tr}px`; } catch { /**/ }
  const w = ctx.measureText(str).width; ctx.restore();
  p = C01(p); if (p <= 0) return w;
  const wipe = (k) => { ctx.beginPath(); ctx.rect(x - 20, y - size * 1.1, (w + 40) * k, size * 1.4); ctx.clip(); };
  const po = C01(p / 0.6), pf = IO(C01((p - 0.3) / 0.7));
  ctx.save(); ctx.font = `700 ${size}px ${B.FONT.title}`; try { ctx.letterSpacing = `${tr}px`; } catch { /**/ } ctx.textBaseline = 'alphabetic';
  if (po > 0) { ctx.save(); wipe(po); ctx.strokeStyle = INK.line; ctx.globalAlpha *= 0.8; ctx.lineWidth = Math.max(1.6, size * 0.008); ctx.strokeText(str, x, y); ctx.restore(); }
  if (pf > 0) { ctx.save(); wipe(pf); ctx.fillStyle = INK.line; ctx.fillText(str, x, y); ctx.restore(); }
  ctx.restore();
  if (po > 0 && po < 1) penTip(ctx, x - 20 + (w + 40) * po, y - size * 0.36);
  return w;
}
/**
 * brick(ctx, cx, cy, s, { ang, p, w, color, fill, studs, len, seed, alpha }) — the recurring studded brick (D.obj.brick):
 * body (len·s or 1000·s) × 120·s centred at (cx, cy), rotated by ang, studs 80 × 26 (scaled) on its top side.
 * Reveal: outline, then studs one after another. fill knocks out what lies behind (paper).
 */
export function brick(ctx, cx, cy, s, o = {}) {
  const K = D.obj.brick, bw = (o.len ?? K.w) * s, bh = K.h * s, sw = K.stud[0] * s, sh = K.stud[1] * s, n = o.studs ?? K.studs;
  const p = C01(o.p ?? 1); if (p <= 0) return;
  const a = o.ang ?? 0, ca = Math.cos(a), sa = Math.sin(a), T = ([x, y]) => [cx + x * ca - y * sa, cy + x * sa + y * ca];
  const body = [[-bw / 2, -bh / 2], [bw / 2, -bh / 2], [bw / 2, bh / 2], [-bw / 2, bh / 2]].map(T);
  const col = o.color ?? INK.line, lw = o.w ?? Math.max(1.8, 3 * Math.sqrt(s)), seed = o.seed ?? 3000;
  if (o.fill) {
    const fa = B.smooth(C01(p * 4)); ctx.save(); ctx.globalAlpha *= fa * (o.alpha ?? 1); ctx.fillStyle = INK.paper; ctx.beginPath();
    const studPts = []; for (let i = 0; i < n; i++) { const x0 = -bw / 2 + (bw * (i + 0.5)) / n; studPts.push([x0 - sw / 2, -bh / 2], [x0 - sw / 2, -bh / 2 - sh], [x0 + sw / 2, -bh / 2 - sh], [x0 + sw / 2, -bh / 2]); }
    [...body].forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fill();
    for (let i = 0; i < n; i++) { ctx.beginPath(); studPts.slice(i * 4, i * 4 + 4).map(T).forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fill(); }
    ctx.restore();
  }
  B.path(ctx, body, { p: C01(p / 0.7), close: true, w: lw, color: col, seed, bow: 0, wob: 0.5, alpha: o.alpha, dash: o.dash, tip: o.tip });
  for (let i = 0; i < n; i++) {
    const x0 = -bw / 2 + (bw * (i + 0.5)) / n, k = C01((p - 0.55 - (i * 0.3) / n) / 0.2);
    if (k > 0) B.path(ctx, [[x0 - sw / 2, -bh / 2], [x0 - sw / 2, -bh / 2 - sh], [x0 + sw / 2, -bh / 2 - sh], [x0 + sw / 2, -bh / 2]].map(T), { p: k, w: lw * 0.8, color: col, seed: seed + 3 + i, bow: 0, wob: 0.3, tip: false, alpha: o.alpha, dash: o.dash });
  }
}
/** a small doc with a folded corner (reveal p), optional greeked rows [[dy, w], …] */
export function miniDoc(ctx, x, y, w, h, p, o = {}) {
  if (p <= 0) return;
  const f = o.fold ?? Math.min(34, w * 0.22), seed = o.seed ?? 5200, col = o.color ?? INK.line;
  if (o.fill) knock(ctx, x, y, w, h, B.smooth(C01(p * 3)) * (o.fillA ?? 1));
  B.path(ctx, [[x, y], [x + w - f, y], [x + w, y + f], [x + w, y + h], [x, y + h]], { p: C01(p / 0.8), close: true, w: o.w ?? 2.6, seed, color: col, bow: 0, dash: o.dash, alpha: o.alpha });
  B.path(ctx, [[x + w - f, y], [x + w - f, y + f], [x + w, y + f]], { p: C01((p - 0.6) / 0.3), w: 1.8, seed: seed + 1, color: col, tip: false, bow: 0, dash: o.dash, alpha: o.alpha });
  if (o.rows) o.rows.forEach(([ry, rw], i) => B.path(ctx, [[x + 16, y + ry], [x + 16 + rw, y + ry]], { p: C01(p * 2 - 1 - i * 0.12), w: 3, color: INK.faint, wob: 0.3, seed: seed + 3 + i, tip: false, bow: 0, alpha: o.alpha }));
}
/** one source tag at a time: list = [[t0, t1, text], …] (fades 0.25 s in and out) */
export function sources(ctx, t, list, k = 0.25) {
  for (const [a, b, text] of list) {
    const al = B.smooth(B.prog(t, a, k)) * (1 - B.smooth(B.prog(t, b - k, k)));
    if (al > 0) B.source(ctx, text, { alpha: al });
  }
}

// ── geometry of the idea layer (sheet px) ───────────────────────────────────────────────────────────────────────────────
export const Q = { x: 250, ys: [380, 525, 670], size: 120, attr: [254, 760] };                 // the Lego line, 3 lines
export const PL = { fx: 520, fy: 1110, s: 0.6, label: [520, 1458], seat: { x: 1730, y: 1010 }, note: [1700, 1316] };
export const SC = { big: [410, 1640, 1500], mini: [430, 1660, D.obj.scale.mini], zoomPt: [444, 1674], fig: [410, 1598] };
export const HM = {
  gpu: { x: 2340, y: 214, s: 0.8 }, doc: { x: 2930, y: 196, w: 220, h: 300 }, docLabel: [3180, 250],
  list: { x: 2320, y: 600, w: 1280, head: 56, row: 58, nameW: 430, title: [2320, 574] }, readme: { x: 2320, y: 932, w: 1280, lh: 40 },
};

/** cue times for the idea layer (idea's narration); fallbacks are the 2026-11-28 audio */
export function ideaTimes(c) {
  const w = (s, n, fb) => c.word(s, n) ?? fb;
  return {
    s1: c.s(1), s2: c.s(2), s3: c.s(3), s4: c.s(4), s5: c.s(5),
    building: w('building', 1, 1.87), airplane: w('airplane', 1, 2.46), lego: w('lego', 1, 3.15), yourself: w('yourself', 1, 3.74), flying: w('flying', 1, 5.46),
    first: w('first', 1, 5.95), cls: w('class', 1, 6.25), small1: w('small', 1, 9.06), sixtyfour: w('sixtyfour', 1, 9.61),
    readme: w('readme', 1, 11.82), tsh: w('twentysevenhundredth', 1, 13.17), gpt3: w('gpt3', 1, 15.05),
    card: w('card', 1, 17.8), read: w('read', 1, 19.11), part: w('part', 1, 19.66),
    layers: w('layers', 1, 22.22), loops: w('loops', 1, 23.31), generation: w('generation', 1, 24.4), pytorch: w('pytorch', 1, 26.22), hidden: w('hidden', 1, 26.89),
  };
}

// ── the idea layer ──────────────────────────────────────────────────────────────────────────────────────────────────────
const NATIVE = D.ex.native.text.replace(/^\* /, '');   // README_en.md:38, markdown bullet dropped
const GPU_SRC = 'README_en.md:35 · :677';

/** a generic graphics card in elevation (D.obj.gpu scaled): board, bracket, two fans, edge connector. Our line art, no logo */
function gpuCard(ctx, x, y, s, p, seed = 4400) {
  const G = D.obj.gpu, w = G.w * s, h = G.h * s, r = G.fanR * s;
  if (p <= 0) return { w, h };
  B.box(ctx, x, y, w, h, { p: C01(p / 0.6), w: 3, seed });
  B.path(ctx, [[x, y - 14], [x - 22, y - 14], [x - 22, y + h + 14], [x, y + h + 14]], { p: C01((p - 0.35) / 0.3), w: 2.4, seed: seed + 1, bow: 0, tip: false });
  [0.3, 0.68].forEach((fx, i) => {
    const cx = x + w * fx, cy = y + h * 0.48, k = C01((p - 0.45 - i * 0.12) / 0.3);
    B.circle(ctx, cx, cy, r, { p: k, w: 2.4, seed: seed + 5 + i * 3 });
    B.circle(ctx, cx, cy, r * 0.28, { p: C01(k * 1.4 - 0.4), w: 1.8, mark: false, seed: seed + 6 + i * 3, tip: false });
  });
  for (let k = 0; k < 14; k++) { const fx = x + w * 0.3 + k * 16, q = C01((p - 0.75) * 6 - k * 0.08); if (q > 0) B.line(ctx, fx, y + h, fx, y + h + 14, { p: q, w: 2, wob: 0, seed: seed + 20 + k, tip: false, color: INK.soft }); }
  return { w, h };
}

/** the brick airplane (an illustration of README_en.md:112): generic studded bricks, no logo */
function plane(ctx, t, P, at) {
  const s = PL.s, bh = D.obj.brick.h * s, x0 = PL.fx, top = PL.fy, cy = top + bh / 2, bl = 360, a0 = at('airplane') - 0.1;
  const piv = x0 + 650, da = 0.44, wl = 460, ca = Math.cos(da), sa = Math.sin(da);
  // construction: the fuselage axis, the two wing axes, the fin axis
  B.construct(ctx, x0 - 60, cy, x0 + 3 * bl + 60, cy, { p: P(a0, 0.5, L), seed: 4101 });
  B.construct(ctx, piv, top, piv - ca * wl, top - sa * wl, { p: P(a0 + 0.15, 0.45, L), seed: 4102 });
  B.construct(ctx, piv, top + bh, piv - ca * wl, top + bh + sa * wl, { p: P(a0 + 0.25, 0.45, L), seed: 4104 });
  B.construct(ctx, x0 + 36, top - 260, x0 + 36, top + 20, { p: P(a0 + 0.35, 0.4, L), seed: 4103 });
  // far wing and fin behind; the fuselage knocks them out; the near wing and the stabiliser in front
  brick(ctx, piv - ca * wl / 2, top - sa * wl / 2, 0.5, { ang: da, len: wl / 0.5, p: P(a0 + 0.95, 0.6, L), fill: true, seed: 4120 });
  brick(ctx, x0 + 36, top - 114, s, { ang: -Math.PI / 2, len: 380, studs: 2, p: P(a0 + 1.4, 0.55, L), fill: true, seed: 4130 });
  for (let i = 0; i < 3; i++) brick(ctx, x0 + bl / 2 + i * bl, cy, s, { len: bl / s, p: P(a0 + 0.45 + i * 0.16, 0.6, L), fill: true, seed: 4110 + i * 4 });
  brick(ctx, piv - ca * wl / 2, top + bh + sa * wl / 2, 0.5, { ang: -da, len: wl / 0.5, p: P(a0 + 1.15, 0.6, L), fill: true, seed: 4125 });
  brick(ctx, x0 + 70, top - 60, 0.4, { len: 650, studs: 2, p: P(a0 + 1.7, 0.5, L), fill: true, seed: 4135 });
  B.letter(ctx, 'illustration · README_en.md:112', PL.label[0], PL.label[1], { size: 36, color: INK.dim, p: P(a0 + 2.1, 0.8, L) });
}

/** an airline seat, generic line art: back, cushion, armrest, legs */
function seat(ctx, x, y, p) {
  if (p <= 0) return;
  const parts = [
    [[x + 30, y + 10], [x + 82, y], [x + 118, y + 236], [x + 62, y + 248]],
    [[x + 50, y + 244], [x + 190, y + 244], [x + 196, y + 290], [x + 56, y + 296]],
    [[x + 92, y + 186], [x + 186, y + 186], [x + 186, y + 244]],
    [[x + 72, y + 296], [x + 62, y + 352]], [[x + 176, y + 292], [x + 186, y + 352]], [[x + 40, y + 352], [x + 210, y + 352]],
  ];
  parts.forEach((pts, i) => B.path(ctx, pts, { p: C01(p * (parts.length + 1) / 2 - i * 0.5), close: i < 2, w: 2.6, seed: 4200 + i * 3, bow: 0, wob: 0.6 }));
}

/**
 * drawIdeaLayer(ctx, t, T, { done, settle: { seat, scale, gen } }) — inside B.view. T = ideaTimes(c) (ignored when done).
 * settle values 0..1 turn the orange marks still standing to dim ink (the camera has left them).
 */
export function drawIdeaLayer(ctx, t, T, { done = false, settle = {} } = {}) {
  const P = done ? () => 1 : (a, d, fn = B.ease.out) => B.ep(t, a, d, fn);
  const at = (k) => (done ? -1e9 : T[k]);
  const st = { seat: settle.seat ?? 0, scale: settle.scale ?? 0, gen: settle.gen ?? 0 };

  // ── the Lego line (README_en.md:112): guidelines ruled first, then three lines of big lettering ──
  const NL = D.generalNotes.B;
  NL.forEach((l, i) => {
    const w = bigLetter(ctx, l, Q.x, Q.ys[i], Q.size, 0);
    B.guides(ctx, Q.x, Q.ys[i], w, Q.size, { p: P(0.2 + i * 0.3, 1.0, L) });
  });
  bigLetter(ctx, NL[0], Q.x, Q.ys[0], Q.size, P(at('building') - 0.05, 1.75, L));
  bigLetter(ctx, NL[1], Q.x, Q.ys[1], Q.size, P(at('yourself') - 0.05, 1.6, L));
  bigLetter(ctx, NL[2], Q.x, Q.ys[2], Q.size, P(at('flying') - 0.05, 1.0, L));
  B.letter(ctx, '— README_en.md:112', Q.attr[0], Q.attr[1], { size: 36, font: 'mono', color: INK.cyan, p: P(at('cls') + 0.35, 0.6, L) });

  // ── the brick airplane, and first class struck out ──
  plane(ctx, t, P, at);
  seat(ctx, PL.seat.x, PL.seat.y, P(at('flying') + 0.2, 0.6, L));
  markCross(ctx, PL.seat.x + 112, PL.seat.y + 176, 100, { p: P(at('cls') + 0.05, 0.45, IO), w: 6, seed: 4250 }, st.seat);
  markNote(ctx, 'first class · not included', PL.note[0], PL.note[1], { size: 36, align: 'right', p: P(at('cls') + 0.3, 0.75, L) }, st.seat);

  // ── Fig. 4 · scale 1 : 2700 by parameter count: the tiny square first, then GPT-3's square drawn round it ──
  const [mx, my, ms] = SC.mini, [bx, by, bs] = SC.big;
  const pm = P(at('small1') - 0.5, 0.6, L);
  B.construct(ctx, mx, my, mx + ms, my, { p: C01(pm * 2), over: 8, w: 0.6, seed: 4301 });
  B.construct(ctx, mx, my, mx, my + ms, { p: C01(pm * 2 - 0.2), over: 8, w: 0.6, seed: 4302 });
  B.path(ctx, [[mx, my], [mx + ms, my], [mx + ms, my + ms], [mx, my + ms]], { p: C01(pm * 1.6 - 0.5), close: true, w: 1.3, wob: 0.15, bow: 0, seed: 4303 });
  B.letter(ctx, 'minimind-3 · 64M', mx + ms + 8, my + ms * 0.66, { size: 13, font: 'mono', color: INK.cyan, p: P(at('small1') - 0.3, 0.5, L) });
  B.box(ctx, bx, by, bs, bs, { p: P(at('sixtyfour') + 0.05, 2.5, L), w: 3.2, seed: 4310 });
  B.letter(ctx, 'fig. 4 · scale 1 : 2700', SC.fig[0], SC.fig[1], { size: 48, p: P(at('readme') - 0.1, 0.8, L) });
  callout2(ctx, [[mx + ms + 4, my + ms + 4], [mx + 210, my + 236]], 'minimind-3 · 64M', { p: P(at('tsh') - 0.1, 1.5), size: 48, subs: ['scale 1 : 2700 · by parameter count', 'README_en.md:35'], subSize: 48, dir: 1, marker: 'none', seed: 4320 });
  markCircle(ctx, mx + ms / 2, my + ms / 2, 56, 50, { p: P(at('tsh') + 0.55, 0.6, IO), w: 7, seed: 4330 }, st.scale);
  const gx = bx + bs / 2;
  B.letter(ctx, 'GPT-3 · 175 billion parameters', gx, by + 760, { size: 60, align: 'center', p: P(at('gpt3') - 0.4, 0.75, L) });
  B.letter(ctx, 'arXiv:2005.14165', gx, by + 832, { size: 48, font: 'mono', color: INK.cyan, align: 'center', p: P(at('gpt3') + 0.05, 0.45, L) });
  B.letter(ctx, '175e9 / 63.9e6 = 2,738 · computed', gx, by + 900, { size: 40, font: 'mono', color: INK.dim, align: 'center', p: P(at('gpt3') + 0.3, 0.55, L) });

  // ── the hand-made parts: one graphics card, one readable file, the list ──
  const g = gpuCard(ctx, HM.gpu.x, HM.gpu.y, HM.gpu.s, P(at('card') - 0.6, 0.9, L));
  B.letter(ctx, 'one graphics card', HM.gpu.x, HM.gpu.y + g.h + 58, { size: 36, p: P(at('card') + 0.05, 0.55, L) });
  B.letter(ctx, GPU_SRC, HM.gpu.x, HM.gpu.y + g.h + 98, { size: 30, font: 'mono', color: INK.cyan, p: P(at('card') + 0.45, 0.6, L) });
  const dc = HM.doc, rows = B.doc(ctx, dc.x, dc.y, dc.w, dc.h, { p: P(at('read') - 0.45, 0.8, L), rows: 7, gap: 31, seed: 4410, fold: 40 });
  B.letter(ctx, 'model/model_minimind.py', HM.docLabel[0], HM.docLabel[1], { size: 32, font: 'mono', color: INK.cyan, p: P(at('read') - 0.05, 0.55, L) });
  B.letter(ctx, `${D.counts.modelLines} lines · counted`, HM.docLabel[0], HM.docLabel[1] + 48, { size: 30, color: INK.cyan, p: P(at('read') + 0.4, 0.4, L) });
  const rw = Math.max(rows[2].w, rows[3].w, rows[4].w);
  B.box(ctx, rows[2].x - 10, rows[2].y - 14, rw + 20, rows[4].y - rows[2].y + 28, { p: P(at('part') - 0.05, 0.45, IO), w: 2.2, construct: false, seed: 4420 });

  const Lt = HM.list, Lx = Lt.x, Ly = Lt.y, nx = Lx + Lt.nameW, rowY = (i) => Ly + Lt.head + (i + 1) * Lt.row, bot = rowY(3);
  const pB = P(at('s4') - 0.05, 0.75, IO);
  B.letter(ctx, 'hand-made in pytorch', Lt.title[0], Lt.title[1], { size: 40, p: P(at('s4') - 0.05, 0.6, L) });
  B.box(ctx, Lx, Ly, Lt.w, bot - Ly, { p: pB, w: 3, seed: 4430 });
  const pH = C01(pB * 1.6 - 0.6);
  B.line(ctx, Lx, Ly + Lt.head, Lx + Lt.w, Ly + Lt.head, { p: pH, w: 2, seed: 4431, tip: false, wob: 0.4 });
  B.line(ctx, nx, Ly, nx, bot, { p: pH, w: 1.6, seed: 4432, tip: false, wob: 0.3, color: INK.soft });
  [['part', Lx + 22], ['where', nx + 22]].forEach(([s, x], i) => B.letter(ctx, s, x, Ly + 39, { size: 30, color: INK.dim, tracking: 3, p: P(at('s4') + 0.45 + i * 0.12, 0.35, L) }));
  const tRow = [at('layers'), at('loops'), at('generation'), at('pytorch')];
  D.handmade.forEach((r, i) => {
    const yy = rowY(i), k = P(tRow[i] - 0.12, 0.5, L);
    if (i < 3) B.line(ctx, Lx, yy, Lx + Lt.w, yy, { p: k, w: 1.3, color: INK.dim, tip: false, seed: 4440 + i, wob: 0.3 });
    B.letter(ctx, r.part, Lx + 22, yy - 18, { size: 32, p: k });
    B.letter(ctx, r.path, nx + 22, yy - 18, { size: 30, font: 'mono', color: INK.cyan, p: P(tRow[i] + 0.05, 0.55, L) });
    if (i === 2) {
      const w = B.measure(ctx, r.part, { size: 32 }), x0 = Lx + 22, y = yy - 6;
      mark(ctx, [[x0 - 6, y], [x0 + w * 0.55, y + 3], [x0 + w + 8, y - 3]], { p: P(at('generation') + 0.45, 0.5, IO), w: 5.5, seed: 4450 }, st.gen);
    }
  });
  const R = HM.readme, rl = wrap(ctx, NATIVE, R.w, { size: 30, font: 'mono' });
  letterLines(ctx, rl, R.x, R.y, R.lh, { size: 30, font: 'mono' }, P(at('hidden') - 0.2, 1.15, L));
  const lastW = B.measure(ctx, rl[rl.length - 1], { size: 30, font: 'mono' }), srcW = B.measure(ctx, 'README_en.md:38', { size: 30, font: 'mono' });
  const sx = lastW + srcW + 60 <= R.w ? R.x + R.w : R.x + srcW, sy = lastW + srcW + 60 <= R.w ? R.y + (rl.length - 1) * R.lh : R.y + rl.length * R.lh;
  B.letter(ctx, 'README_en.md:38', sx, sy, { size: 30, font: 'mono', color: INK.cyan, align: 'right', p: P(at('hidden') + 0.85, 0.5, L) });
}
