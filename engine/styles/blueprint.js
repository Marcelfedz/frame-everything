// blueprint — a Gitframe style: the repository as an engineer's drawing that draws itself.
// Deep blueprint-blue paper with a fine grid, white line art revealed stroke by stroke, construction lines,
// dimensions, callouts with leaders, one warm accent (orange pencil) for the important bit, and a 2D camera
// that pans and zooms across ONE large sheet. Pure Canvas 2D, no three.js. Guide: docs/styles/blueprint.md.
//
// Contract: draw(ctx, t, env) is a pure function of t. Every primitive takes a reveal `p` (0..1) computed from t;
// nothing is remembered between frames. World units are sheet pixels (1 world px = 1 screen px at zoom 1).
//
//   import * as B from '/engine/styles/blueprint.js';
//   const cam = B.camera(t, [{ t: 0, x: 960, y: 540, zoom: 1 }, { t: 6, x: 2400, y: 1200, zoom: 0.5 }]);
//   B.paper(ctx, cam);
//   B.view(ctx, cam, () => { B.box(ctx, 200, 200, 400, 240, { p }); B.callout(ctx, [400, 320], [700, 180], 'graph builder', { p }); });
//   B.finish(ctx, t, { dur: env.dur });
import { noise as vnoise } from '/engine/runtime.js';

export const W = globalThis.__W ?? 1920, H = globalThis.__H ?? 1080;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, p) => a + (b - a) * p;
export const smooth = (p) => { p = clamp(p); return p * p * (3 - 2 * p); };
export const prog = (t, a, d) => clamp((t - a) / d);
export const ease = {
  linear: (p) => clamp(p),
  in: (p) => { p = clamp(p); return p * p * p; },
  out: (p) => 1 - Math.pow(1 - clamp(p), 3),
  inOut: (p) => { p = clamp(p); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; },
  back: (p, s = 1.5) => { p = clamp(p); return p <= 0 ? 0 : 1 + (s + 1) * Math.pow(p - 1, 3) + s * Math.pow(p - 1, 2); },
  spring: (p, k = 9, z = 0.45) => (p <= 0 ? 0 : 1 - Math.exp(-z * k * p) * Math.cos(k * Math.sqrt(1 - z * z) * p)),
};
/** eased progress through [a, a + d] */
export const ep = (t, a, d, fn = ease.out) => fn(prog(t, a, d));
export function rnd(seed) { let s = (seed * 9301 + 49297) % 233280; return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
export const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const noise = vnoise;

// ── palette and type ────────────────────────────────────────────────────────
/** Colour has ONE job each. White = the drawing. Cyan = secondary lines and code. Orange pencil = the one thing
 *  that matters in this shot (max one or two marks on screen). Faint/ghost = construction, grid, guides. */
export const INK = {
  paper: '#113f72', paperLo: '#0a2f5e', paperHi: '#1c5590', night: '#04152b',
  line: '#f2f9ff', soft: 'rgba(228,243,255,0.80)', dim: 'rgba(214,236,255,0.62)', faint: 'rgba(205,232,255,0.30)', ghost: 'rgba(205,232,255,0.15)',
  cyan: '#a9e2ff', pencil: '#ff9a45',
};
export const FONT = {
  title: '"DIN Condensed", "DIN Alternate", "Avenir Next Condensed", "Arial Narrow", sans-serif',   // lettering: labels, titles (UPPERCASE)
  mono: '"SF Mono", Menlo, ui-monospace, monospace',                                                  // file paths, code, values (exact case)
  sans: 'system-ui, "Helvetica Neue", Helvetica, sans-serif',
};
/** default sheet: 2.5 frames wide. Lay a whole video segment out on one sheet; pass your own to paper() and frame(). */
export const SHEET = { w: 4800, h: 2700 };

// ── narration cues and repo data (same contract as gitkit) ──────────────────
export function cues(env) {
  const S = env.timing.sentences, words = S.flatMap((s) => s.words);
  const norm = (w) => String(w).toLowerCase().replace(/[^a-z0-9]/g, '');
  return {
    list: S,
    s: (i) => S[Math.min(i, S.length - 1)].start,
    e: (i) => S[Math.min(i, S.length - 1)].end,
    word(match, nth = 1) { const m = norm(match); let k = 0; for (const w of words) if (norm(w.w) === m && ++k === nth) return w.start; return null; },
    at(t) { let idx = 0; S.forEach((s, i) => { if (t >= s.start) idx = i; }); return idx; },
  };
}
export async function loadRepo(env) {
  const base = `/${env.ep}/repo`;
  const [meta, tree, readme] = await Promise.all([fetch(`${base}/meta.json`).then((r) => r.json()), fetch(`${base}/tree.txt`).then((r) => r.text()), fetch(`${base}/README.md`).then((r) => (r.ok ? r.text() : ''))]);
  return { meta, paths: tree.split('\n').map((l) => l.trim().replace(/^\d+\s+/, '')).filter(Boolean), readme, file: (p) => fetch(`${base}/src/${p}`).then((r) => r.text()) };
}

// ── camera: one sheet, a 2D camera that pans and zooms ─────────────────────
/** the view of the current frame (set by view(); read by primitives for pen tips and hairlines) */
const VIEW = { zoom: 1 };
/**
 * camera(t, keys) → { x, y, zoom, rot }. keys = [{ t, x, y, zoom = 1, rot = 0, ease = 'inOut'|'smooth'|'out'|'linear', cut }]
 * x, y = the sheet point at the centre of the frame. Zoom interpolates in log space (even-feeling zooms).
 * `ease` and `cut` belong to the destination key. A slow drift keeps the frame alive (drift: 0 to switch off).
 */
export function camera(t, keys, { drift = 1 } = {}) {
  let i = 0;
  while (i < keys.length - 1 && t >= keys[i + 1].t) i++;
  const a = keys[i], b = keys[i + 1];
  let x = a.x, y = a.y, z = a.zoom ?? 1, r = a.rot ?? 0;
  if (b && !b.cut && t > a.t) {
    const raw = clamp((t - a.t) / (b.t - a.t));
    const fn = b.ease === 'smooth' ? smooth : b.ease === 'linear' ? clamp : b.ease === 'out' ? ease.out : ease.inOut;
    const p = fn(raw);
    x = lerp(a.x, b.x, p); y = lerp(a.y, b.y, p); r = lerp(r, b.rot ?? 0, p);
    z = Math.exp(lerp(Math.log(z), Math.log(b.zoom ?? 1), p));
  }
  const d = (6 * drift) / z;
  return { x: x + vnoise(t * 0.23, 3) * d, y: y + vnoise(t * 0.19, 7) * d * 0.7, zoom: z * (1 + vnoise(t * 0.17, 11) * 0.004 * drift), rot: r + vnoise(t * 0.13, 5) * 0.002 * drift };
}
/** run fn with the sheet transform of `cam` (draw world-space things inside) */
export function view(ctx, cam, fn) {
  ctx.save();
  ctx.translate(W / 2, H / 2); ctx.rotate(cam.rot || 0); ctx.scale(cam.zoom, cam.zoom); ctx.translate(-cam.x, -cam.y);
  const z0 = VIEW.zoom; VIEW.zoom = cam.zoom;
  try { fn(); } finally { VIEW.zoom = z0; ctx.restore(); }
}
/** sheet point → screen px (for screen-space overlays aimed at the drawing) */
export function toScreen(cam, x, y) {
  const c = Math.cos(cam.rot || 0), s = Math.sin(cam.rot || 0), dx = (x - cam.x) * cam.zoom, dy = (y - cam.y) * cam.zoom;
  return { x: W / 2 + dx * c - dy * s, y: H / 2 + dx * s + dy * c };
}
/** the sheet rectangle visible through cam (axis-aligned, with margin) */
export function visible(cam, m = 0) {
  const hw = (W / 2) / cam.zoom + m, hh = (H / 2) / cam.zoom + m, r = Math.abs(cam.rot || 0) * Math.max(hw, hh);
  return { x0: cam.x - hw - r, y0: cam.y - hh - r, x1: cam.x + hw + r, y1: cam.y + hh + r };
}

// ── the paper ───────────────────────────────────────────────────────────────
let _mott = null, _fibre = null, _pencilPat = null, _grain = null;
function mottle() {   // low-res colour field, scaled up across the sheet: the uneven wash of a real print
  if (_mott) return _mott;
  const w = 96, h = 54, c = new OffscreenCanvas(w, h), g = c.getContext('2d'), img = g.createImageData(w, h);
  const lo = [10, 47, 94], hi = [30, 88, 146];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const n = 0.5 + 0.32 * vnoise(x * 0.11 + vnoise(y * 0.07, 4) * 2, 1) + 0.18 * vnoise(y * 0.13 + x * 0.05, 2) + 0.08 * vnoise(x * 0.5 + y * 0.31, 3);
    const k = clamp(n), i = (y * w + x) * 4;
    img.data[i] = lerp(lo[0], hi[0], k); img.data[i + 1] = lerp(lo[1], hi[1], k); img.data[i + 2] = lerp(lo[2], hi[2], k); img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0); _mott = c; return c;
}
function fibre() {    // tileable paper tooth + a few fibres (world-space pattern: moves and scales with the sheet)
  if (_fibre) return _fibre;
  const s = 384, c = new OffscreenCanvas(s, s), g = c.getContext('2d'), img = g.createImageData(s, s), r = rnd(77);
  for (let i = 0; i < img.data.length; i += 4) { const v = r(); const on = v > 0.5; img.data[i] = img.data[i + 1] = img.data[i + 2] = on ? 255 : 0; img.data[i + 3] = Math.floor(Math.abs(v - 0.5) * 34); }
  g.putImageData(img, 0, 0);
  g.lineCap = 'round';
  for (let k = 0; k < 70; k++) {
    const x = r() * s, y = r() * s, a = r() * Math.PI, l = 6 + r() * 22;
    g.strokeStyle = r() > 0.5 ? 'rgba(255,255,255,0.10)' : 'rgba(0,10,30,0.12)'; g.lineWidth = 0.8;
    for (const ox of [-s, 0, s]) for (const oy of [-s, 0, s]) { g.beginPath(); g.moveTo(x + ox, y + oy); g.quadraticCurveTo(x + ox + Math.cos(a) * l * 0.5 + 3, y + oy + Math.sin(a) * l * 0.5, x + ox + Math.cos(a) * l, y + oy + Math.sin(a) * l); g.stroke(); }
  }
  _fibre = c; return c;
}
function pencilPattern(ctx) {   // orange graphite tooth: strokes drawn with this pattern look like coloured pencil
  if (_pencilPat) return _pencilPat;
  const s = 64, c = new OffscreenCanvas(s, s), g = c.getContext('2d'), img = g.createImageData(s, s), r = rnd(31);
  for (let i = 0; i < img.data.length; i += 4) { const v = r(); img.data[i] = 255; img.data[i + 1] = 150 + Math.floor(v * 22); img.data[i + 2] = 60 + Math.floor(v * 20); img.data[i + 3] = v < 0.16 ? 70 : 205 + Math.floor(v * 50); }
  g.putImageData(img, 0, 0); _pencilPat = ctx.createPattern(c, 'repeat'); return _pencilPat;
}

/**
 * paper(ctx, cam, { sheet, grid = 40, major = 5, folds = true }) — the sheet: blue wash, paper tooth, fine grid
 * (1 screen px hairlines, major line every `major` cells), fold creases. Draw it first, every frame.
 */
export function paper(ctx, cam, o = {}) {
  const sheet = o.sheet ?? SHEET, grid = o.grid ?? 40, major = o.major ?? 5;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = INK.paper; ctx.fillRect(0, 0, W, H); ctx.restore();
  view(ctx, cam, () => {
    const v = visible(cam, 40), z = cam.zoom;
    ctx.save();
    ctx.globalAlpha = 0.85; ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(mottle(), -sheet.w * 0.25, -sheet.h * 0.25, sheet.w * 1.5, sheet.h * 1.5);
    ctx.globalAlpha = 1; ctx.fillStyle = ctx.createPattern(fibre(), 'repeat'); ctx.fillRect(v.x0, v.y0, v.x1 - v.x0, v.y1 - v.y0);
    // grid: hairlines stay ~1 screen px at any zoom; the minor grid fades out when it gets too dense
    const minorA = 0.085 * smooth((grid * z - 9) / 10);
    for (const [step, a, lw] of [[grid, minorA, 1], [grid * major, 0.17, 1.5]]) {
      if (a <= 0.003) continue;
      ctx.beginPath();
      for (let x = Math.ceil(v.x0 / step) * step; x <= v.x1; x += step) { if (step === grid && Math.round(x / grid) % major === 0) continue; ctx.moveTo(x, v.y0); ctx.lineTo(x, v.y1); }
      for (let y = Math.ceil(v.y0 / step) * step; y <= v.y1; y += step) { if (step === grid && Math.round(y / grid) % major === 0) continue; ctx.moveTo(v.x0, y); ctx.lineTo(v.x1, y); }
      ctx.strokeStyle = `rgba(214,238,255,${a})`; ctx.lineWidth = lw / z; ctx.stroke();
    }
    if (o.folds !== false) {   // creases where the sheet was folded: a light ridge beside a dark valley
      const folds = [[sheet.w / 3, 0, sheet.w / 3, sheet.h], [(2 * sheet.w) / 3, 0, (2 * sheet.w) / 3, sheet.h], [0, sheet.h / 2, sheet.w, sheet.h / 2]];
      for (const [x1, y1, x2, y2] of folds) {
        const vx = x1 === x2;
        ctx.strokeStyle = 'rgba(0,12,32,0.16)'; ctx.lineWidth = 3 / z; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        ctx.strokeStyle = 'rgba(220,240,255,0.07)'; ctx.lineWidth = 6 / z; ctx.beginPath(); ctx.moveTo(x1 + (vx ? 4 / z : 0), y1 + (vx ? 0 : 4 / z)); ctx.lineTo(x2 + (vx ? 4 / z : 0), y2 + (vx ? 0 : 4 / z)); ctx.stroke();
      }
    }
    ctx.restore();
  });
}

/** frame(ctx, sheet, { p, zones = [6, 4] }) — the drawing border: double rule with zone letters/numbers in the margin (world space) */
export function frame(ctx, sheet = SHEET, o = {}) {
  const p = o.p ?? 1, [nx, ny] = o.zones ?? [8, 4], m1 = 44, m2 = 92;
  box(ctx, m1, m1, sheet.w - m1 * 2, sheet.h - m1 * 2, { p, w: 2, color: INK.dim, construct: false, wob: 0.6, seed: 901 });
  box(ctx, m2, m2, sheet.w - m2 * 2, sheet.h - m2 * 2, { p, w: 4, construct: false, wob: 0.6, seed: 902 });
  const a = smooth((p - 0.5) / 0.5); if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = INK.dim; ctx.font = `700 34px ${FONT.title}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.strokeStyle = INK.dim; ctx.lineWidth = 2;
  for (let i = 0; i < nx; i++) {
    const x0 = m2 + ((sheet.w - m2 * 2) * i) / nx, x1 = m2 + ((sheet.w - m2 * 2) * (i + 1)) / nx;
    if (i) for (const [ya, yb] of [[m1, m2], [sheet.h - m2, sheet.h - m1]]) { ctx.beginPath(); ctx.moveTo(x0, ya); ctx.lineTo(x0, yb); ctx.stroke(); }
    ctx.fillText(String(i + 1), (x0 + x1) / 2, (m1 + m2) / 2 + 2); ctx.fillText(String(i + 1), (x0 + x1) / 2, sheet.h - (m1 + m2) / 2 + 2);
  }
  for (let j = 0; j < ny; j++) {
    const y0 = m2 + ((sheet.h - m2 * 2) * j) / ny, y1 = m2 + ((sheet.h - m2 * 2) * (j + 1)) / ny;
    if (j) for (const [xa, xb] of [[m1, m2], [sheet.w - m2, sheet.w - m1]]) { ctx.beginPath(); ctx.moveTo(xa, y0); ctx.lineTo(xb, y0); ctx.stroke(); }
    const L = String.fromCharCode(65 + j); ctx.fillText(L, (m1 + m2) / 2, (y0 + y1) / 2 + 2); ctx.fillText(L, sheet.w - (m1 + m2) / 2, (y0 + y1) / 2 + 2);
  }
  ctx.restore();
}

// ── strokes that draw themselves ────────────────────────────────────────────
// Every line is densified, given a slight hand wobble (seeded, static: it never boils) and revealed along its
// length by p. A pen tip glows at the leading end while it draws.
function dens(pts, close) {
  const P = close ? [...pts, pts[0]] : pts, out = [];
  let s = 0;
  for (let i = 0; i < P.length - 1; i++) {
    const [x1, y1] = P[i], [x2, y2] = P[i + 1], d = Math.hypot(x2 - x1, y2 - y1), k = Math.max(1, Math.ceil(d / 9));
    for (let j = 0; j < k; j++) { out.push([lerp(x1, x2, j / k), lerp(y1, y2, j / k), s + (d * j) / k, i, j / k]); }
    s += d;
  }
  const l = P[P.length - 1]; out.push([l[0], l[1], s, P.length - 2, 1]);
  return { pts: out, len: s };
}
function wobble(D, wob, seed, bow) {
  const n = D.pts.length, segBow = (i) => (hash(seed * 7.7 + i) - 0.5) * 2;
  return D.pts.map(([x, y, s, seg, u], i) => {
    const a = D.pts[Math.max(0, i - 1)], b = D.pts[Math.min(n - 1, i + 1)];
    let nx = -(b[1] - a[1]), ny = b[0] - a[0]; const nl = Math.hypot(nx, ny) || 1; nx /= nl; ny /= nl;
    const off = vnoise(s / 64 + seed * 13.1, seed) * wob + Math.sin(Math.PI * u) * bow * segBow(seg);
    return [x + nx * off, y + ny * off, s];
  });
}
function penTip(ctx, x, y, color) {
  const z = VIEW.zoom, r = 16 / z;
  ctx.save();
  const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(255,255,255,0.85)'); g.addColorStop(0.25, 'rgba(230,246,255,0.35)'); g.addColorStop(1, 'rgba(230,246,255,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, 2.6 / z, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
/**
 * path(ctx, pts, { p = 1, w = 3, color = INK.line, wob = 1.1, seed = 1, close, dash, alpha = 1, tip = true, bow }) —
 * a hand-drawn polyline revealed along its length. Returns the point where the reveal currently is.
 */
export function path(ctx, pts, o = {}) {
  let p = clamp(o.p ?? 1); if (p <= 0 || pts.length < 2) return null;
  if (p > 0.999) p = 1;   // float residue from staggered reveals must not leave a pen tip on a finished line
  const D = dens(pts, o.close), seed = o.seed ?? 1;
  const bow = o.bow ?? Math.min(2.4, D.len * 0.0025);
  const Q = wobble(D, o.wob ?? 1.1, seed, bow), target = D.len * p;
  ctx.save(); ctx.globalAlpha *= o.alpha ?? 1;
  ctx.strokeStyle = o.color ?? INK.line; ctx.lineWidth = Math.max(o.w ?? 3, 1.1 / VIEW.zoom); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (o.dash) ctx.setLineDash(o.dash);
  ctx.beginPath(); ctx.moveTo(Q[0][0], Q[0][1]);
  let end = Q[0];
  for (let i = 1; i < Q.length; i++) {
    if (Q[i][2] <= target) { ctx.lineTo(Q[i][0], Q[i][1]); end = Q[i]; continue; }
    const a = Q[i - 1], u = (target - a[2]) / Math.max(1e-6, Q[i][2] - a[2]);
    end = [lerp(a[0], Q[i][0], u), lerp(a[1], Q[i][1], u)]; ctx.lineTo(end[0], end[1]); break;
  }
  ctx.stroke(); ctx.restore();
  if (p < 1 && (o.tip ?? true)) penTip(ctx, end[0], end[1], o.color ?? INK.line);
  return end;
}
/** line(ctx, x1, y1, x2, y2, o) — a straight stroke; o.over extends it past both ends (construction overshoot) */
export function line(ctx, x1, y1, x2, y2, o = {}) {
  if (o.over) { const d = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / d, uy = (y2 - y1) / d; x1 -= ux * o.over; y1 -= uy * o.over; x2 += ux * o.over; y2 += uy * o.over; }
  return path(ctx, [[x1, y1], [x2, y2]], o);
}
/** construction line: faint, thin, overshooting (the draftsman's guide that stays visible under the ink) */
export const construct = (ctx, x1, y1, x2, y2, o = {}) => line(ctx, x1, y1, x2, y2, { w: 1.2, color: INK.faint, wob: 0.4, over: 34, tip: false, ...o });
/** quadratic curve points from a to b, bent sideways by `bend` (fraction of the length) */
export function curve(a, b, bend = 0.2, n = 24) {
  const mx = (a[0] + b[0]) / 2 - (b[1] - a[1]) * bend, my = (a[1] + b[1]) / 2 + (b[0] - a[0]) * bend, out = [];
  for (let i = 0; i <= n; i++) { const u = i / n; out.push([(1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * mx + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * my + u * u * b[1]]); }
  return out;
}
/** drafting arrowhead: a narrow filled triangle whose tip is at (x, y), pointing along `ang` */
export function arrowhead(ctx, x, y, ang, { size = 24, color = INK.line, alpha = 1 } = {}) {
  if (size <= 0.5) return;
  const wdt = size * 0.3;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.fillStyle = color; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x - Math.cos(ang) * size - Math.sin(ang) * wdt, y - Math.sin(ang) * size + Math.cos(ang) * wdt);
  ctx.lineTo(x - Math.cos(ang) * size + Math.sin(ang) * wdt, y - Math.sin(ang) * size - Math.cos(ang) * wdt); ctx.closePath(); ctx.fill(); ctx.restore();
}
/** arrow(ctx, pts, o) — a path whose arrowhead lands when the stroke arrives. o.head = size (24) */
export function arrow(ctx, pts, o = {}) {
  const p = clamp(o.p ?? 1); if (p <= 0) return;
  path(ctx, pts, { ...o, p: clamp(p / 0.9) });
  const hp = ease.back(prog(p, 0.86, 0.14));
  if (hp > 0) { const a = pts[pts.length - 2], b = pts[pts.length - 1]; arrowhead(ctx, b[0], b[1], Math.atan2(b[1] - a[1], b[0] - a[0]), { size: (o.head ?? 24) * hp, color: o.color ?? INK.line, alpha: o.alpha ?? 1 }); }
}
/** box(ctx, x, y, w, h, { p, w: stroke, construct = true, fill, r }) — construction lines first, then the outline, then an optional wash */
export function box(ctx, x, y, w, h, o = {}) {
  const p = clamp(o.p ?? 1); if (p <= 0) return;
  const seed = o.seed ?? Math.round(x * 0.37 + y * 0.71);
  if (o.construct !== false) {
    const pc = clamp(p / 0.45);
    construct(ctx, x, y, x + w, y, { p: clamp(pc * 1.6), seed: seed + 1 }); construct(ctx, x, y + h, x + w, y + h, { p: clamp(pc * 1.6 - 0.3), seed: seed + 2 });
    construct(ctx, x, y, x, y + h, { p: clamp(pc * 1.6 - 0.15), seed: seed + 3 }); construct(ctx, x + w, y, x + w, y + h, { p: clamp(pc * 1.6 - 0.45), seed: seed + 4 });
  }
  const po = o.construct === false ? p : clamp((p - 0.25) / 0.75);
  if (o.fill && po > 0) { ctx.save(); ctx.globalAlpha *= smooth(po) * (o.fillAlpha ?? 1); ctx.fillStyle = o.fill; ctx.fillRect(x, y, w, h); ctx.restore(); }
  path(ctx, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], { ...o, p: po, close: true, seed });
}
/** circle(ctx, cx, cy, r, { p, mark = true }) — centre mark first (a small cross), then the circle from 12 o'clock */
export function circle(ctx, cx, cy, r, o = {}) {
  const p = clamp(o.p ?? 1); if (p <= 0) return;
  const seed = o.seed ?? Math.round(cx * 0.3 + cy * 0.5);
  if (o.mark !== false) { const m = Math.min(r * 0.45, 16), pm = clamp(p / 0.3); construct(ctx, cx - m, cy, cx + m, cy, { p: pm, over: 0, seed }); construct(ctx, cx, cy - m, cx, cy + m, { p: pm, over: 0, seed: seed + 1 }); }
  if (o.fill) { ctx.save(); ctx.globalAlpha *= smooth((p - 0.3) / 0.7) * (o.fillAlpha ?? 1); ctx.fillStyle = o.fill; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
  const n = Math.max(24, Math.round(r / 4)), pts = [];
  for (let i = 0; i <= n; i++) { const a = -Math.PI / 2 + (i / n) * Math.PI * 2; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
  path(ctx, pts, { ...o, p: o.mark === false ? p : clamp((p - 0.15) / 0.85), seed, bow: 0 });
}
/**
 * brace(ctx, x, y0, y1, { p, dir = 1, depth = 34 }) — a curly brace grouping a vertical stretch (y0..y1) at x,
 * its point facing dir (+1 right, -1 left). Returns the point's [x, y] (start an arrow there).
 */
export function brace(ctx, x, y0, y1, o = {}) {
  const d = (o.depth ?? 34) * (o.dir ?? 1), m = (y0 + y1) / 2, q = Math.min(40, (y1 - y0) / 4), pts = [];
  const seg = (a, b, c, n = 10) => { for (let i = 0; i <= n; i++) { const u = i / n; pts.push([(1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * b[0] + u * u * c[0], (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * b[1] + u * u * c[1]]); } };
  seg([x, y0], [x + d * 0.5, y0], [x + d * 0.5, y0 + q]); pts.push([x + d * 0.5, m - q]);
  seg([x + d * 0.5, m - q], [x + d * 0.5, m], [x + d, m]); seg([x + d, m], [x + d * 0.5, m], [x + d * 0.5, m + q]);
  pts.push([x + d * 0.5, y1 - q]); seg([x + d * 0.5, y1 - q], [x + d * 0.5, y1], [x, y1]);
  path(ctx, pts, { w: 2.4, wob: 0.5, bow: 0, ...o });
  return [x + d, m];
}
/** centreline (long dash, short dash): axes of symmetry and assembly */
export const centerline = (ctx, x1, y1, x2, y2, o = {}) => line(ctx, x1, y1, x2, y2, { w: 1.6, color: INK.dim, dash: [34, 9, 6, 9], wob: 0.3, tip: false, ...o });
/** projection line (dashed): the same thing seen in two views */
export const projection = (ctx, x1, y1, x2, y2, o = {}) => line(ctx, x1, y1, x2, y2, { w: 1.6, color: INK.dim, dash: [12, 9], wob: 0.3, tip: false, ...o });
/** hatch(ctx, x, y, w, h, { p, gap = 16, angle = π/4 }) — section hatching inside a rectangle, laid line by line */
export function hatch(ctx, x, y, w, h, o = {}) {
  const p = clamp(o.p ?? 1); if (p <= 0) return;
  const gap = o.gap ?? 16, a = o.angle ?? Math.PI / 4, c = Math.cos(a), s = Math.sin(a), L = Math.hypot(w, h);
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.strokeStyle = o.color ?? INK.dim; ctx.lineWidth = o.w ?? 1.5; ctx.globalAlpha *= o.alpha ?? 1;
  const n = Math.ceil((w + h) / gap), shown = n * p; ctx.beginPath();
  for (let i = 0; i < shown; i++) { const k = -L + i * gap * 1.42, cx = x + w / 2 + k * s, cy = y + h / 2 - k * c; ctx.moveTo(cx - c * L, cy - s * L); ctx.lineTo(cx + c * L, cy + s * L); }
  ctx.stroke(); ctx.restore();
}

// ── lettering ───────────────────────────────────────────────────────────────
function font(o) { const f = o.font ?? 'title'; return `${o.weight ?? (f === 'title' ? 700 : f === 'mono' ? 500 : 600)} ${o.size ?? 32}px ${FONT[f] ?? f}`; }
const isTitle = (o) => (o.font ?? 'title') === 'title';
const tracking = (o) => (o.tracking != null ? o.tracking : isTitle(o) ? 2 : 0);
const caseOf = (o, text) => ((o.upper != null ? o.upper : isTitle(o)) ? String(text).toUpperCase() : String(text));
/** measure(ctx, text, o) — width of lettering with the same options as letter() */
export function measure(ctx, text, o = {}) {
  ctx.save(); ctx.font = font(o); try { ctx.letterSpacing = `${tracking(o)}px`; } catch { /**/ }
  const w = ctx.measureText(caseOf(o, text)).width; ctx.restore(); return w;
}
/**
 * letter(ctx, text, x, y, { size = 32, font = 'title'|'mono'|'sans', align, color, p = 1, tracking, upper }) —
 * lettering that appears character by character (a plotter lettering the sheet). 'title' is UPPERCASE by default;
 * mono keeps the exact case (paths, code). Returns the full width.
 */
export function letter(ctx, text, x, y, o = {}) {
  const str = caseOf(o, text), p = clamp(o.p ?? 1);
  ctx.save(); ctx.font = font(o); try { ctx.letterSpacing = `${tracking(o)}px`; } catch { /**/ }
  ctx.textBaseline = o.baseline ?? 'alphabetic'; ctx.textAlign = 'left';
  const full = ctx.measureText(str).width, x0 = o.align === 'center' ? x - full / 2 : o.align === 'right' ? x - full : x;
  if (p > 0) {
    const nf = str.length * p, n = Math.floor(nf);
    ctx.globalAlpha *= o.alpha ?? 1; ctx.fillStyle = o.color ?? INK.line;
    ctx.fillText(str.slice(0, n), x0, y);
    if (n < str.length) { const wpre = ctx.measureText(str.slice(0, n)).width; ctx.globalAlpha *= nf - n; ctx.fillText(str[n], x0 + wpre, y); }
  }
  ctx.restore(); return full;
}
/** guides(ctx, x, y, w, size, { p }) — lettering guidelines (baseline, cap line) drawn before a title */
export function guides(ctx, x, y, w, size, o = {}) {
  const p = clamp(o.p ?? 1), cap = size * (o.cap ?? 0.72);
  construct(ctx, x, y, x + w, y, { p, over: 50, seed: 41, ...o });
  construct(ctx, x, y - cap, x + w, y - cap, { p: clamp(p * 1.2 - 0.2), over: 50, seed: 42, ...o });
  construct(ctx, x, y - cap * 0.5, x + w, y - cap * 0.5, { p: clamp(p * 1.3 - 0.3), over: 20, seed: 43, color: INK.ghost, ...o });
}
/**
 * title(ctx, text, x, y, { size = 200, p }) — big lettering in three passes: guidelines, outline, ink.
 * The repo's name in our own type. Returns the width.
 */
export function title(ctx, text, x, y, o = {}) {
  const p = clamp(o.p ?? 1), size = o.size ?? 200, str = String(text).toUpperCase();
  ctx.save(); ctx.font = `700 ${size}px ${FONT.title}`; try { ctx.letterSpacing = `${o.tracking ?? size * 0.02}px`; } catch { /**/ }
  const w = ctx.measureText(str).width; ctx.restore();
  if (p <= 0) return w;
  guides(ctx, x, y, w, size, { p: clamp(p / 0.35) });
  const wipe = (k) => { ctx.beginPath(); ctx.rect(x - 20, y - size * 1.1, (w + 40) * k, size * 1.4); ctx.clip(); };
  const po = clamp((p - 0.18) / 0.5), pf = ease.inOut(clamp((p - 0.45) / 0.55));
  ctx.save(); ctx.font = `700 ${size}px ${FONT.title}`; try { ctx.letterSpacing = `${o.tracking ?? size * 0.02}px`; } catch { /**/ } ctx.textBaseline = 'alphabetic';
  if (po > 0) { ctx.save(); wipe(po); ctx.strokeStyle = o.color ?? INK.line; ctx.globalAlpha *= 0.8; ctx.lineWidth = Math.max(1.6, size * 0.008); ctx.strokeText(str, x, y); ctx.restore(); }
  if (pf > 0) { ctx.save(); wipe(pf); ctx.fillStyle = o.color ?? INK.line; ctx.fillText(str, x, y); ctx.restore(); }
  ctx.restore();
  if (po > 0 && po < 1) penTip(ctx, x - 20 + (w + 40) * po, y - size * 0.36, INK.line);
  return w;
}

// ── drawing furniture ───────────────────────────────────────────────────────
/**
 * dim(ctx, [x1,y1], [x2,y2], text, { off = -56, p, size = 30, font = 'mono' }) — a dimension: extension lines,
 * a dimension line that grows from its middle out to both arrowheads, the value lettered above it.
 * off < 0 puts it above (for a left-to-right measure) / left (top-to-bottom).
 */
export function dim(ctx, a, b, text, o = {}) {
  const p = clamp(o.p ?? 1); if (p <= 0) return;
  const off = o.off ?? -56, ang = Math.atan2(b[1] - a[1], b[0] - a[0]), nx = -Math.sin(ang), ny = Math.cos(ang), sg = Math.sign(off) || -1, color = o.color ?? INK.cyan;
  const pe = clamp(p / 0.35), pl = ease.inOut(clamp((p - 0.2) / 0.5)), pt = clamp((p - 0.6) / 0.4);
  for (const [k, q] of [[0, a], [1, b]]) line(ctx, q[0] + nx * 8 * sg, q[1] + ny * 8 * sg, q[0] + nx * (off + 14 * sg), q[1] + ny * (off + 14 * sg), { p: pe, w: 1.5, color, wob: 0.3, tip: false, seed: 61 + k });
  const A = [a[0] + nx * off, a[1] + ny * off], B2 = [b[0] + nx * off, b[1] + ny * off], M = [(A[0] + B2[0]) / 2, (A[1] + B2[1]) / 2];
  if (pl > 0) {
    const ea = [lerp(M[0], A[0], pl), lerp(M[1], A[1], pl)], eb = [lerp(M[0], B2[0], pl), lerp(M[1], B2[1], pl)];
    line(ctx, ea[0], ea[1], eb[0], eb[1], { w: 1.8, color, wob: 0.3, tip: false, seed: 63 });
    const hs = 20 * smooth((pl - 0.85) / 0.15); arrowhead(ctx, A[0], A[1], ang + Math.PI, { size: hs, color }); arrowhead(ctx, B2[0], B2[1], ang, { size: hs, color });
  }
  if (pt > 0) {
    let ta = ang; if (ta > Math.PI / 2 || ta < -Math.PI / 2) ta += Math.PI;
    ctx.save(); ctx.translate(M[0] + nx * 14 * sg, M[1] + ny * 14 * sg); ctx.rotate(ta);
    letter(ctx, text, 0, sg < 0 ? -2 : (o.size ?? 30) * 0.8, { size: o.size ?? 30, font: o.font ?? 'mono', align: 'center', color, p: pt, upper: o.upper });
    ctx.restore();
  }
}
/**
 * callout(ctx, at, knee, text, { p, size = 34, font = 'title', sub, subSize = 28, subFont = 'mono', marker = 'dot'|'arrow'|'none', color })
 * A leader from the thing (`at`) to a knee, then a shelf the lettering sits on. The shelf runs away from `at`.
 * Returns { x, y, w } of the shelf.
 */
export function callout(ctx, at, knee, text, o = {}) {
  const p = clamp(o.p ?? 1); if (p <= 0) return null;
  const dir = o.dir ?? (knee[0] >= at[0] ? 1 : -1), size = o.size ?? 34, color = o.color ?? INK.line;
  const tw = measure(ctx, text, { size, font: o.font ?? 'title' }), sw = o.sub ? measure(ctx, o.sub, { size: o.subSize ?? 28, font: o.subFont ?? 'mono' }) : 0;
  const shelf = Math.max(tw, sw) + 18;
  const pl = clamp(p / 0.4), ps = ease.inOut(clamp((p - 0.3) / 0.3)), pt = clamp((p - 0.42) / 0.5), pu = clamp((p - 0.6) / 0.4);
  if (o.marker !== 'none') {
    if (o.marker === 'arrow') { const ang = Math.atan2(at[1] - knee[1], at[0] - knee[0]); arrowhead(ctx, at[0], at[1], ang, { size: 20 * ease.back(clamp(pl * 3)), color }); }
    else { ctx.save(); ctx.fillStyle = color; ctx.beginPath(); ctx.arc(at[0], at[1], 6 * ease.back(clamp(pl * 3)), 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
  }
  path(ctx, [at, knee], { p: pl, w: 2, color, wob: 0.5, seed: o.seed ?? 71 });
  if (ps > 0) path(ctx, [knee, [knee[0] + dir * shelf, knee[1]]], { p: ps, w: 2, color, wob: 0.4, seed: (o.seed ?? 71) + 1, tip: false });
  const tx = dir > 0 ? knee[0] + 8 : knee[0] - 8;
  const align = dir > 0 ? 'left' : 'right';
  letter(ctx, text, tx, knee[1] - 12, { size, font: o.font ?? 'title', color, p: pt, align });
  if (o.sub) letter(ctx, o.sub, tx, knee[1] + (o.subSize ?? 28) + 10, { size: o.subSize ?? 28, font: o.subFont ?? 'mono', color: o.subColor ?? INK.cyan, p: pu, align, upper: o.subUpper });
  return { x: knee[0], y: knee[1], w: shelf * dir };
}
/**
 * doc(ctx, x, y, w, h, { p, fold = 48, rows = 9, title, seed }) — a document: outline with a folded corner,
 * greeked text rows drawn one after another. Returns the rows [{ x, y, w }] so you can box spans of "text".
 */
export function doc(ctx, x, y, w, h, o = {}) {
  const p = clamp(o.p ?? 1), fold = o.fold ?? 48, seed = o.seed ?? 5, top = o.title ? 96 : 60, gap = o.gap ?? 40;
  const rows = []; const r = rnd(seed);
  const n = o.rows ?? Math.floor((h - top - 30) / gap);
  for (let i = 0; i < n; i++) { const full = i % 4 !== 3; rows.push({ x: x + 36, y: y + top + i * gap, w: (w - 72) * (full ? 0.82 + r() * 0.18 : 0.35 + r() * 0.3) }); }
  if (p <= 0) return rows;
  const po = clamp(p / 0.45);
  path(ctx, [[x, y], [x + w - fold, y], [x + w, y + fold], [x + w, y + h], [x, y + h]], { p: po, close: true, w: o.w ?? 3, seed, color: o.color });
  path(ctx, [[x + w - fold, y], [x + w - fold, y + fold], [x + w, y + fold]], { p: clamp((p - 0.35) / 0.15), w: 2, seed: seed + 1, color: o.color, tip: false });
  if (o.title) letter(ctx, o.title, x + 36, y + 62, { size: o.titleSize ?? 34, p: clamp((p - 0.3) / 0.25), color: o.color });
  const pr = clamp((p - 0.4) / 0.6);
  rows.forEach((row, i) => { const k = clamp(pr * n - i); if (k > 0) path(ctx, [[row.x, row.y], [row.x + row.w, row.y]], { p: k, w: o.rowW ?? 5, color: o.rowColor ?? INK.faint, wob: 0.6, seed: seed + 10 + i, tip: false }); });
  return rows;
}
/** span(ctx, row, from, to, { p }) — box a stretch of a doc row (from/to = 0..1 of the row) as "found here" */
export function span(ctx, row, from, to, o = {}) {
  const x0 = row.x + row.w * from - 6, x1 = row.x + row.w * to + 6;
  box(ctx, x0, row.y - 15, x1 - x0, 30, { construct: false, w: 2.2, wob: 0.6, ...o });
  return { x: x0, y: row.y - 15, w: x1 - x0, h: 30, cx: (x0 + x1) / 2, cy: row.y };
}
/**
 * plate(ctx, x, y, w, h, { p, pText, alpha, thick = 16, title, sub }) — a slab seen in elevation: outline, a thickness
 * line under it, an optional title lettered inside the top-left (pText = its own reveal, defaults to p). Stack and
 * separate plates for exploded views: draw the moving copy whole (p 1, alpha ramp) and letter it once it has left.
 */
export function plate(ctx, x, y, w, h, o = {}) {
  const p = clamp(o.p ?? 1); if (p <= 0) return;
  const th = o.thick ?? 16, seed = o.seed ?? Math.round(x + y), pt = o.pText ?? p;
  ctx.save(); ctx.globalAlpha *= o.alpha ?? 1;
  box(ctx, x, y, w, h, { ...o, alpha: 1, p: clamp(p / 0.75), seed });
  path(ctx, [[x + 10, y + h], [x + 10, y + h + th], [x + w - 10, y + h + th], [x + w - 10, y + h]], { p: clamp((p - 0.55) / 0.3), w: 2, color: INK.soft, seed: seed + 5, tip: false });
  ctx.restore();
  if (o.title) letter(ctx, o.title, x + 26, y + 50, { size: o.titleSize ?? 34, p: clamp((pt - 0.6) / 0.3) });
  if (o.sub) letter(ctx, o.sub, x + 26, y + 50 + (o.subSize ?? 28) + 12, { size: o.subSize ?? 28, font: 'mono', color: INK.cyan, p: clamp((pt - 0.7) / 0.3), upper: false });
}
/** explode(i, n, p, { gap }) → offset along the assembly axis for part i of n: 0 when assembled (p 0), i·gap when exploded (p 1) */
export const explode = (i, n, p, { gap = 300, stagger = 0.25 } = {}) => gap * i * ease.inOut(clamp(p * (1 + stagger) - stagger * (i / Math.max(1, n - 1))));
/** network(ctx, nodes [{x,y,r}], edges [[i,j]], { p, seed }) — nodes appear in order, each edge when both ends exist */
export function network(ctx, nodes, edges, o = {}) {
  const p = clamp(o.p ?? 1); if (p <= 0) return;
  const n = nodes.length, at = (i) => clamp(p * (n + 3) - i - 1) ;
  edges.forEach(([i, j], k) => { const q = clamp(Math.min(at(i), at(j)) * 1.4 - 0.3); if (q > 0) line(ctx, nodes[i].x, nodes[i].y, nodes[j].x, nodes[j].y, { p: q, w: o.edgeW ?? 1.8, color: o.edgeColor ?? INK.dim, wob: 0.5, seed: (o.seed ?? 3) + k, tip: false }); });
  nodes.forEach((nd, i) => { const q = at(i); if (q > 0) circle(ctx, nd.x, nd.y, nd.r ?? 14, { p: q, w: o.w ?? 2.6, mark: false, fill: o.fill ?? INK.paper, seed: (o.seed ?? 3) + 50 + i, color: nd.color }); });
}
/**
 * code(ctx, x, y, text, { p, size = 28, label, w, hl: [lineIdx], pad = 24 }) — real code lettered in a ruled box.
 * label = the source path, lettered small above the box. hl lines get an orange pencil underline (the one thing).
 */
export function code(ctx, x, y, text, o = {}) {
  const p = clamp(o.p ?? 1); if (p <= 0) return;
  const lines = String(text).split('\n'), size = o.size ?? 28, lh = size * 1.5, pad = o.pad ?? 24;
  const wmax = o.w ?? Math.max(...lines.map((l) => measure(ctx, l, { size, font: 'mono' }))) + pad * 2, h = lines.length * lh + pad * 1.4;
  box(ctx, x, y, wmax, h, { p: clamp(p / 0.4), w: 2, color: INK.soft, construct: false, fill: 'rgba(8,38,74,0.55)', seed: o.seed ?? 81 });
  if (o.label) letter(ctx, o.label, x, y - 16, { size: o.labelSize ?? 26, font: 'mono', color: INK.cyan, p: clamp((p - 0.1) / 0.3), upper: false });
  const pc = clamp((p - 0.3) / 0.7), total = lines.reduce((s, l) => s + l.length, 0); let left = pc * total;
  lines.forEach((l, i) => {
    const k = l.length ? clamp(left / l.length) : 1; left -= l.length;
    letter(ctx, l, x + pad, y + pad * 0.7 + (i + 0.78) * lh, { size, font: 'mono', color: INK.line, p: k, upper: false });
  });
  for (const i of o.hl ?? []) { const lw = measure(ctx, lines[i], { size, font: 'mono' }); pencil.underline(ctx, x + pad - 4, y + pad * 0.7 + (i + 0.78) * lh + 12, lw + 8, { p: o.hlP ?? clamp((p - 0.85) / 0.15), seed: 90 + i }); }
  return { x, y, w: wmax, h };
}
/**
 * titleBlock(ctx, x, y, w, rows, { p, rowH = 70 }) — the drawing's title block (bottom right of a sheet).
 * rows = [[[label, value, frac], …], …]: each cell has a tiny label and a lettered value; frac = share of the row width.
 */
export function titleBlock(ctx, x, y, w, rows, o = {}) {
  const p = clamp(o.p ?? 1); if (p <= 0) return;
  const rh = o.rowH ?? 74, hgt = rows.length * rh;
  box(ctx, x, y, w, hgt, { p: clamp(p / 0.4), w: 3.5, construct: false, seed: 501 });
  rows.forEach((row, ri) => {
    const yy = y + ri * rh, pr = clamp((p - 0.25 - ri * 0.08) / 0.4);
    if (ri) line(ctx, x, yy, x + w, yy, { p: pr, w: 2, wob: 0.3, tip: false, seed: 510 + ri });
    let xx = x;
    row.forEach(([lab, val, frac, big], ci) => {
      const cw = w * frac;
      if (ci) line(ctx, xx, yy, xx, yy + rh, { p: pr, w: 2, wob: 0.3, tip: false, seed: 530 + ri * 9 + ci });
      letter(ctx, lab, xx + 14, yy + 24, { size: 18, color: INK.dim, p: pr, tracking: 3 });
      letter(ctx, val, xx + 14, yy + rh - 14, { size: big ? 46 : 30, font: big ? 'title' : 'mono', p: clamp(pr * 1.4 - 0.3), upper: big ? true : false });
      xx += cw;
    });
  });
}

// ── the orange pencil (the one thing that matters) ──────────────────────────
function pencilPath(ctx, pts, o = {}) {
  const p = clamp(o.p ?? 1); if (p <= 0) return;
  const pat = pencilPattern(ctx), seed = o.seed ?? 11;
  for (const [k, dx, dy, wmul, a] of [[0, 0, 0, 1, 1], [1, 0.9, -0.7, 0.45, 0.75], [2, -0.8, 0.8, 0.4, 0.6]]) {
    const P = pts.map(([x, y]) => [x + dx, y + dy]);
    path(ctx, P, { p, w: (o.w ?? 5) * wmul, color: pat, wob: o.wob ?? 1.6, seed: seed + k * 3, alpha: (o.alpha ?? 1) * a, tip: false, close: o.close, bow: o.bow });
  }
}
export const pencil = {
  /** a free pencil stroke through pts */
  path: pencilPath,
  /** loop around something: slightly more than one turn, a little tilted (like a hand circling it) */
  circle(ctx, cx, cy, rx, ry, o = {}) {
    const pts = [], n = 64, tilt = o.tilt ?? -0.12, a0 = o.start ?? 2.3;
    for (let i = 0; i <= n; i++) { const a = a0 + (i / n) * Math.PI * 2 * 1.1, k = 1 + vnoise(i * 0.35, o.seed ?? 4) * 0.05, x = Math.cos(a) * rx * k, y = Math.sin(a) * ry * k; pts.push([cx + x * Math.cos(tilt) - y * Math.sin(tilt), cy + x * Math.sin(tilt) + y * Math.cos(tilt)]); }
    pencilPath(ctx, pts, { ...o, bow: 0 });
  },
  underline(ctx, x, y, w, o = {}) { pencilPath(ctx, [[x, y], [x + w * 0.55, y + 3], [x + w, y - 3]], { w: 4.5, ...o }); },
  /** a cross through something (not included, not this) */
  cross(ctx, cx, cy, s, o = {}) { const p = clamp(o.p ?? 1); pencilPath(ctx, [[cx - s, cy - s * 0.9], [cx + s, cy + s * 0.9]], { ...o, p: clamp(p * 2) }); pencilPath(ctx, [[cx + s * 0.95, cy - s], [cx - s * 0.9, cy + s]], { ...o, p: clamp(p * 2 - 1), seed: (o.seed ?? 11) + 7 }); },
  tick(ctx, x, y, s, o = {}) { pencilPath(ctx, [[x - s * 0.5, y], [x - s * 0.1, y + s * 0.45], [x + s * 0.6, y - s * 0.55]], { w: 5, ...o, bow: 0 }); },
  arrow(ctx, a, b, o = {}) {
    const p = clamp(o.p ?? 1), pts = curve(a, b, o.bend ?? 0.18);
    pencilPath(ctx, pts, { ...o, p: clamp(p / 0.85) });
    const hp = clamp((p - 0.85) / 0.15); if (hp <= 0) return;
    const e = pts[pts.length - 1], d = pts[pts.length - 4], ang = Math.atan2(e[1] - d[1], e[0] - d[0]), L = 26 * hp;
    pencilPath(ctx, [[e[0] - Math.cos(ang - 0.45) * L, e[1] - Math.sin(ang - 0.45) * L], e, [e[0] - Math.cos(ang + 0.45) * L, e[1] - Math.sin(ang + 0.45) * L]], { ...o, p: 1, bow: 0, seed: (o.seed ?? 11) + 5 });
  },
  /** a note added by hand: orange lettering, slightly rotated, appearing letter by letter */
  note(ctx, text, x, y, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -0.035);
    const w = letter(ctx, text, 0, 0, { size: o.size ?? 44, color: INK.pencil, p: o.p ?? 1, align: o.align, tracking: o.tracking ?? 3 });
    ctx.restore(); return w;
  },
};

// ── screen-space overlays ───────────────────────────────────────────────────
/** source tag, bottom right: owner/repo @ sha7 · path (whenever repo content is on screen) */
export function source(ctx, text, { alpha = 1 } = {}) {
  if (alpha <= 0) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = alpha; ctx.font = `500 22px ${FONT.mono}`; ctx.textAlign = 'right';
  const tw = ctx.measureText(text).width; ctx.fillStyle = 'rgba(14,52,96,0.85)'; ctx.fillRect(W - 64 - tw - 14, H - 50 - 24, tw + 28, 36);   // knock-out: the tag never sits on a line
  ctx.globalAlpha = alpha * 0.9; ctx.fillStyle = INK.dim; ctx.fillText(text, W - 64, H - 50); ctx.restore();
}
/** caption: the line to keep, lower left, as a NOTE on the sheet — a solid patch of paper with a hairline frame (all four sides) */
export function caption(ctx, text, { kicker = 'note', p = 1, alpha = 1, x = 110, y = H - 120, size = 52 } = {}) {
  const a = smooth(p) * alpha; if (a <= 0) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
  const str = String(text).toUpperCase(); ctx.font = `700 ${size}px ${FONT.title}`; try { ctx.letterSpacing = '2px'; } catch { /**/ }
  const tw = ctx.measureText(str).width, kh = kicker ? 34 : 0, bx = x - 28, by = y - size - kh - 22, bw = tw + 56, bh = size + kh + 44;
  ctx.fillStyle = 'rgba(10,44,86,0.94)'; ctx.fillRect(bx, by, bw, bh);
  ctx.strokeStyle = INK.soft; ctx.lineWidth = 2; ctx.strokeRect(bx + 6, by + 6, bw - 12, bh - 12);
  if (kicker) { ctx.font = `700 26px ${FONT.title}`; try { ctx.letterSpacing = '5px'; } catch { /**/ } ctx.fillStyle = INK.pencil; ctx.fillText(kicker.toUpperCase(), x, by + 44); }
  ctx.font = `700 ${size}px ${FONT.title}`; try { ctx.letterSpacing = '2px'; } catch { /**/ } ctx.fillStyle = INK.line;
  ctx.fillText(str, x, y + (1 - smooth(p)) * 10);
  ctx.restore();
}
/** the gitframe wordmark, lettered (hook opening) */
export function brand(ctx, { alpha = 1, x = 120, y = 110, size = 34 } = {}) {
  if (alpha <= 0) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = alpha;
  ctx.strokeStyle = INK.pencil; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x + size * 0.32, y - size * 0.34, size * 0.24, 0, Math.PI * 2); ctx.stroke();
  ctx.font = `700 ${size}px ${FONT.title}`; try { ctx.letterSpacing = '4px'; } catch { /**/ } ctx.fillStyle = INK.line; ctx.fillText('GITFRAME', x + size * 0.85, y);
  ctx.restore();
}
/**
 * endCard(ctx, meta, { p, line }) — the closing card of a blueprint video: the sheet's title block, full screen.
 * owner/name, URL, licence, stars as of the check date, pinned commit, "explained by gitframe".
 */
export function endCard(ctx, meta, { p = 1, alpha = 1, line: tag = '' } = {}) {
  const a = smooth(p) * alpha; if (a <= 0) return;
  const [owner, name] = meta.repo.split('/');
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a * 0.9; ctx.fillStyle = INK.paperLo; ctx.fillRect(0, 0, W, H); ctx.restore();
  const cam = { x: W / 2, y: H / 2, zoom: 1, rot: 0 }, dy = (1 - smooth(p)) * 18;
  ctx.save(); ctx.globalAlpha = a;
  view(ctx, cam, () => {
    const x = 160, w = W - 320, y = 300 + dy;
    title(ctx, name, x, y + 150, { size: 170, p: clamp(p * 1.4) });
    letter(ctx, `${owner} / ${name}`, x + 4, y + 220, { size: 40, font: 'mono', color: INK.cyan, upper: false, p: clamp(p * 1.6 - 0.3) });
    if (tag) letter(ctx, tag, x + 4, y + 290, { size: 40, font: 'sans', color: INK.line, upper: false, p: clamp(p * 1.6 - 0.4) });
    const d = new Date(meta.checked + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
    titleBlock(ctx, x, y + 340, w, [
      [['repository', meta.url.replace(/^https?:\/\//, ''), 0.5], ['licence', meta.license, 0.2], ['commit', meta.commit.sha.slice(0, 7), 0.3]],
      [['stars', `★ ${Number(meta.stars).toLocaleString('en-US')} as of ${d}`, 0.5], ['drawn by', 'gitframe', 0.2], ['', 'explained in a short film', 0.3]],
    ], { p: clamp(p * 1.3 - 0.2), rowH: 84 });
  });
  ctx.restore();
}
/**
 * finish(ctx, t, { dur, fadeIn = 0.4, fadeOut = 0.4, vignette = 0.45, grain = 0.04 }) — last call of every draw:
 * deep-blue vignette, a breath of scan grain, fades from/to the night blue at the segment edges.
 */
export function finish(ctx, t, { dur = 0, fadeIn = 0.4, fadeOut = 0.4, vignette = 0.45, grain = 0.04 } = {}) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = ctx.createRadialGradient(W / 2, H * 0.46, H * 0.5, W / 2, H / 2, H * 1.15);
  g.addColorStop(0, 'rgba(2,10,26,0)'); g.addColorStop(1, `rgba(2,10,26,${vignette})`);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (grain > 0) { const r = rnd(Math.floor(t * 30) + 3); ctx.globalAlpha = grain; for (let i = 0; i < 1800; i++) { ctx.fillStyle = r() > 0.5 ? '#dff1ff' : '#00081a'; ctx.fillRect(r() * W, r() * H, 2, 2); } }
  const k = Math.max(fadeIn ? 1 - smooth(prog(t, 0, fadeIn)) : 0, fadeOut && dur ? smooth(prog(t, dur - fadeOut, fadeOut)) : 0);
  if (k > 0) { ctx.globalAlpha = k; ctx.fillStyle = INK.night; ctx.fillRect(0, 0, W, H); }
  ctx.restore();
}
