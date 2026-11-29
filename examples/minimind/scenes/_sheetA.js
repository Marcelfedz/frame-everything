// Sheet A · general arrangement — shared by 01-hook and 02-problem (author pair A, minimind).
// hook draws the top row (title corner · Fig. 1 general arrangement); problem draws that layer complete (done: true) and
// works down the sheet (Fig. 2 the usual way, Fig. 3 the big ones, general note and title block live in 02-problem.js).
// All sizes are sheet px (world). Kit: blueprint. Nothing here is imported from another video.
//
//   SHEET, PULL, HAND (= hook's last camera = problem's first), G (geometry), hookTimes(c), drawHookLayer(ctx, t, c, { done })
//   drawBrick / stackGeom / drawStack: the recurring brick and stack (D.obj.brick, D.obj.stack), at any scale.
//   small helpers: rrect, route, knock, ring, mark / markCross (pencil that settles to dim), callout2, wrap, letterLines.
import * as B from '/engine/styles/blueprint.js';
import { D } from './_data.js';
const { INK } = B;
const IO = B.ease.inOut, L = B.ease.linear;
const C01 = B.clamp;

export const SHEET = { w: D.sheets.A.w, h: D.sheets.A.h };
export const PULL = B.W / SHEET.w;

// ── small helpers (technique from the earlier blueprint productions, copied, not imported) ──────────────────────────────
/** rounded rectangle outline (clockwise from the top-left corner), for B.path(..., { close: true }) */
export function rrect(x, y, w, h, r, n = 6) {
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  const pts = [], arc = (cx, cy, a0) => { for (let k = 0; k <= n; k++) { const a = a0 + (k / n) * (Math.PI / 2); pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } };
  arc(x + r, y + r, Math.PI); arc(x + w - r, y + r, -Math.PI / 2); arc(x + w - r, y + h - r, 0); arc(x + r, y + h - r, Math.PI / 2);
  return pts;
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
/** knock-out: a patch of paper behind lettering so faint lines never run through it */
export function knock(ctx, x, y, w, h, a = 1) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = INK.paper; ctx.fillRect(x, y, w, h); ctx.restore();
}
/** a single white ring expanding and fading (something acting) */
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
/** a pencil cross (not this one) that settles like mark() */
export function markCross(ctx, cx, cy, s, o = {}, settle = 0) {
  const p = C01(o.p ?? 1);
  mark(ctx, [[cx - s, cy - s * 0.9], [cx + s, cy + s * 0.9]], { ...o, p: C01(p * 2) }, settle);
  mark(ctx, [[cx + s * 0.95, cy - s], [cx - s * 0.9, cy + s]], { ...o, p: C01(p * 2 - 1), seed: (o.seed ?? 11) + 7 }, settle);
}
/**
 * callout2(ctx, pts, text, { p, dir, size = 40, font, color, textColor, subs: [..], subSize = 36, subFont = 'mono', subColor, seed })
 * A callout whose leader is a polyline (pts[0] = the thing, last = the knee), then a shelf, the lettering on it and any
 * number of sub-lines under it. Reveal order as B.callout: leader → shelf → lettering → sub-lines. Returns the shelf.
 */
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
/** soft-wrap text at spaces only so each line measures ≤ maxW with the lettering options o */
export function wrap(ctx, text, maxW, o) {
  const words = String(text).split(' '), lines = []; let cur = '';
  for (const w of words) { const next = cur ? cur + ' ' + w : w; if (cur && B.measure(ctx, next, o) > maxW) { lines.push(cur); cur = w; } else cur = next; }
  if (cur) lines.push(cur);
  return lines;
}
/** several lines lettered one after another (progress shared by character count) */
export function letterLines(ctx, lines, x, y0, lh, o, p) {
  const tot = lines.reduce((s, l) => s + l.length, 0); let left = C01(p) * tot;
  lines.forEach((l, i) => { const q = C01(left / Math.max(1, l.length)); left -= l.length; B.letter(ctx, l, x, y0 + i * lh, { ...o, p: q }); });
}

// ── recurring object: the brick and the stack (D.obj.brick, D.obj.stack) ─────────────────────────────────────────────────
// Full size (s = 1): brick 1000 × 120 with four studs 80 × 26 on top; the stack bottom → top: a row of 8 token cells
// (100 × 100), embed_tokens plate (125), eight bricks (gap 30), norm (44), lm_head plate (125). Hook scale s = 0.32.
/** one brick: body top-left at (x, y); studs stand above y. o.p reveal (outline, then studs left → right) */
export function drawBrick(ctx, x, y, s, o = {}) {
  const K = D.obj.brick, w = K.w * s, h = K.h * s, sw = K.stud[0] * s, sh = K.stud[1] * s;
  const g = { x, y, w, h, top: y - sh };
  const p = C01(o.p ?? 1); if (p <= 0) return g;
  const col = o.color ?? INK.line, lw = o.w ?? Math.max(1.6, 3 * Math.sqrt(s)), seed = o.seed ?? 900;
  B.path(ctx, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], { p: C01(p / 0.7), close: true, w: lw, color: col, seed, bow: 0, wob: 0.5, dash: o.dash, tip: o.tip ?? true, alpha: o.alpha });
  for (let i = 0; i < K.studs; i++) {
    const cx = x + (w * (i + 0.5)) / K.studs, k = C01((p - 0.55 - i * 0.08) / 0.2);
    if (k > 0) B.path(ctx, [[cx - sw / 2, y], [cx - sw / 2, y - sh], [cx + sw / 2, y - sh], [cx + sw / 2, y]], { p: k, w: lw * 0.8, color: col, seed: seed + 3 + i, bow: 0, wob: 0.3, tip: false, dash: o.dash, alpha: o.alpha });
  }
  return g;
}
/** stack geometry: x = left, yb = bottom of the token row, s = scale */
export function stackGeom(x, yb, s) {
  const K = D.obj.brick, w = K.w * s, cell = 100 * s, pitch = w / 8;
  const tok = { x, y: yb - cell, w, h: cell, cells: Array.from({ length: 8 }, (_, i) => ({ x: x + i * pitch + (pitch - cell) / 2, y: yb - cell, w: cell, h: cell })) };
  const embed = { x, y: tok.y - 44 * s - 125 * s, w, h: 125 * s };
  const bricks = []; let bottom = embed.y - 50 * s;
  for (let i = 0; i < D.obj.stack.bricks; i++) { const y = bottom - K.h * s; bricks.push({ x, y, w, h: K.h * s, top: y - K.stud[1] * s }); bottom = y - K.stud[1] * s - K.gap * s; }
  const norm = { x, y: bricks[bricks.length - 1].top - 44 * s - 44 * s, w, h: 44 * s };
  const head = { x, y: norm.y - 40 * s - 125 * s, w, h: 125 * s };
  return { s, x, w, tok, embed, bricks, norm, head, top: head.y, bottom: yb, cx: x + w / 2 };
}
/** a plate in elevation at small scale: outline (no construction lines), thickness line under it */
function smallPlate(ctx, r, p, s, seed, col = INK.line) {
  if (p <= 0) return;
  const lw = Math.max(1.6, 3 * Math.sqrt(s)), th = Math.max(4, 16 * s);
  B.path(ctx, [[r.x, r.y], [r.x + r.w, r.y], [r.x + r.w, r.y + r.h], [r.x, r.y + r.h]], { p: C01(p / 0.8), close: true, w: lw, color: col, seed, bow: 0, wob: 0.5 });
  B.path(ctx, [[r.x + 6, r.y + r.h], [r.x + 6, r.y + r.h + th], [r.x + r.w - 6, r.y + r.h + th], [r.x + r.w - 6, r.y + r.h]], { p: C01((p - 0.6) / 0.4), w: 1.6, color: INK.soft, seed: seed + 5, tip: false, bow: 0 });
}
/**
 * drawStack(ctx, g, { tok, embed, bricks, norm, head, labels }) — each key 0..1 (bricks drives the eight one after another,
 * bottom → top). labels: 0..1 the small names on the plates (texture at the hook's zoom).
 */
export function drawStack(ctx, g, o = {}) {
  const s = g.s, lw = Math.max(1.6, 3 * Math.sqrt(s));
  const pt = C01(o.tok ?? 1);
  g.tok.cells.forEach((cl, i) => { const k = C01(pt * 1.6 - i * 0.075); if (k > 0) B.path(ctx, [[cl.x, cl.y], [cl.x + cl.w, cl.y], [cl.x + cl.w, cl.y + cl.h], [cl.x, cl.y + cl.h]], { p: k, close: true, w: lw * 0.75, color: INK.soft, seed: 950 + i, bow: 0, wob: 0.3, tip: false }); });
  smallPlate(ctx, g.embed, C01(o.embed ?? 1), s, 960);
  const pb = C01(o.bricks ?? 1), n = g.bricks.length;
  g.bricks.forEach((b, i) => drawBrick(ctx, b.x, b.y, s, { p: C01(pb * (n + 1.5) - i), seed: 1000 + i * 7, w: lw }));
  smallPlate(ctx, g.norm, C01(o.norm ?? 1), s, 970);
  smallPlate(ctx, g.head, C01(o.head ?? 1), s, 980);
  const pl = C01(o.labels ?? 1);
  if (pl > 0) {
    const ls = Math.max(20, 76 * s);
    B.letter(ctx, 'embed_tokens', g.x + 14, g.embed.y + g.embed.h / 2 + ls * 0.36, { size: ls, font: 'mono', color: INK.cyan, p: pl });
    B.letter(ctx, 'lm_head', g.x + 14, g.head.y + g.head.h / 2 + ls * 0.36, { size: ls, font: 'mono', color: INK.cyan, p: pl });
  }
}

// ── sheet A geometry ────────────────────────────────────────────────────────────────────────────────────────────────────
export const G = {
  title: { x: 200, y: 480, size: 200 }, dim: { y: 512, off: 48, size: 34 },
  repo: 676, one: [762, 818], claim: 932, claimSrc: 984, meta: 1056,
  // Fig. 1 · general arrangement
  dl: { x: 2060, y: 196, w: 360, h: 150 },
  text: { x: 2080, y: 470, w: 200, h: 260 }, tok: { x: 2460, y: 500, w: 200, h: 200 }, rowY: 600,
  stack: { x: 3160, yb: 920 },
  grid: { x: 2080, y: 950, cw: 80, ch: 44, nx: 6, ny: 4 },
  st1: { x: 2666, y: 990, w: 420, h: 96 }, st2: { x: 3166, y: 990, w: 320, h: 96 },
  next: { x: 3716, s: 56 }, balloon: { x: 3980, y: 234, w: 300, h: 168 },
  fig1: [4560, 1186],
};
export const STACK = stackGeom(G.stack.x, G.stack.yb, D.obj.stack.hookScale);
export const CLAIM = D.numbers.claim.shown;                      // '≈ RMB 3 · 2 h' (never without the NOTE 1 flag)
export const CLAIM_SRC = 'README_en.md:34 · self-reported';
const NOTE1 = 'see note 1 · sheet 3';
const MODEL_FILE = `${D.files[0].path} · ${D.files[0].lines} lines`;

// cameras (sheet px): hook's Fig. 1, the push on the stack, the title corner; HAND = hook's last frame = problem's first
export const F1CAM = { x: 3320, y: 690, zoom: 0.64 };
export const STKCAM = { x: 3385, y: 660, zoom: 0.72 };
export const TCAM = { x: 590, y: 670, zoom: 1.12 };
export const HAND = { x: 560, y: 698, zoom: 1.25 };

// the random-number grid (example): seeded values, one decimal
const GRID_VALS = (() => { const r = B.rnd(64), out = []; for (let i = 0; i < G.grid.nx * G.grid.ny; i++) { let v = Math.round((r() * 2 - 1) * 9) / 10; if (v === 0) v = 0.1; out.push((v < 0 ? '−' : '') + Math.abs(v).toFixed(1)); } return out; })();

/** speech balloon outline: a rounded box with a tail off its bottom edge (closed path) */
function balloonPts(x, y, w, h, r = 34) {
  const pts = [], arc = (cx, cy, a0, n = 6) => { for (let k = 0; k <= n; k++) { const a = a0 + (k / n) * (Math.PI / 2); pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } };
  arc(x + r, y + r, Math.PI); arc(x + w - r, y + r, -Math.PI / 2); arc(x + w - r, y + h - r, 0);
  pts.push([x + w * 0.36, y + h], [x + w * 0.16, y + h + 54], [x + w * 0.22, y + h]);
  arc(x + r, y + h - r, Math.PI / 2);
  return pts;
}

/** cue times for the hook layer; fallbacks are the 2026-11-28 audio */
export function hookTimes(c) {
  const w = (s, n, fb) => c.word(s, n) ?? fb;
  return {
    repository: w('repository', 1, 1.0), scratch: w('scratch', 1, 3.97),
    s1: c.s(1), download: w('download', 1, 6.11),
    s2: c.s(2), train2: w('train', 2, 7.27), random: w('random', 1, 8.09), numbers: w('numbers', 1, 8.45), model2: w('model', 2, 9.11),
    chat: w('chat', 1, 9.82), about1: w('about', 1, 10.39), parameters: w('parameters', 1, 11.66),
    s3: c.s(3), file: w('file', 1, 13.9),
    s4: c.s(4), november: w('november', 1, 17.0), seventytwo: w('seventytwo', 1, 19.97), stars: w('stars', 1, 21.08),
    s5: c.s(5), opening: w('opening', 1, 22.06), three2: w('three', 2, 23.25), hours: w('hours', 1, 24.19),
    s6: c.s(6), small: w('small', 1, 25.18), s7: c.s(7),
  };
}

/**
 * drawHookLayer(ctx, t, c, { done }) — everything hook draws on sheet A, inside B.view. c = hook's cues.
 * With done: true (problem) every part is complete, Fig. 1's pencil cross has settled to dim, the NOTE 1 flag stays orange.
 */
export function drawHookLayer(ctx, t, c, { done = false } = {}) {
  const T = done ? null : hookTimes(c);
  const ep = done ? () => 1 : (a, d, fn = B.ease.out) => B.ep(t, a, d, fn);
  const lp = done ? () => 1 : (a, d) => B.ep(t, a, d, L);
  const at = (k) => (done ? -1e9 : T[k]);

  // ── title corner ──
  const { x: tx, y: ty, size } = G.title, lx = tx + 4;
  const tw = B.title(ctx, D.name, tx, ty, { size, p: lp(0.12, 1.9) });
  B.letter(ctx, D.repo, lx, G.repo, { size: 36, font: 'mono', color: INK.cyan, p: lp(at('repository') - 0.05, 0.8) });
  B.letter(ctx, D.oneLine[0], lx, G.one[0], { size: 44, p: lp(at('scratch') - 0.12, 0.6) });
  B.letter(ctx, D.oneLine[1], lx, G.one[1], { size: 44, p: lp(at('scratch') + 0.42, 0.75) });
  // the repo dimensioned by its stars: the lines grow on 'november', the value letters while the number is said
  B.dim(ctx, [tx, G.dim.y], [tx + tw, G.dim.y], '', { off: G.dim.off, p: ep(at('november') - 0.05, 1.5, L) });
  B.letter(ctx, D.numbers.stars.dim, tx + tw / 2, G.dim.y + G.dim.off + 14 + G.dim.size * 0.8, { size: G.dim.size, font: 'mono', color: INK.cyan, align: 'center', p: lp(at('seventytwo') - 0.45, 1.6) });
  // the claim: guidelines on 'opening' (with the flag's place already constructed beside it, so the claim is never
  // lettered without its NOTE 1), the lettering on 'three yuan', its source as the claim completes
  const cw = B.measure(ctx, CLAIM, { size: 60, upper: false });
  const side = D.obj.flag.side, fh = (side * Math.sqrt(3)) / 2, fx = lx + cw + 66, fb = G.claim + 2;
  const pg = ep(at('opening'), 0.9, L);
  if (pg > 0) {
    B.guides(ctx, lx, G.claim, cw, 60, { p: pg, over: 30 });
    B.path(ctx, [[fx - 6, fb + 4], [fx + side + 6, fb + 4], [fx + side / 2, fb - fh - 8]], { p: C01(pg * 1.4 - 0.4), close: true, w: 1.2, color: INK.faint, wob: 0.4, bow: 0, tip: false, seed: 1200 });
  }
  B.letter(ctx, CLAIM, lx, G.claim, { size: 60, upper: false, p: lp(at('three2') - 0.3, 1.1) });
  B.letter(ctx, CLAIM_SRC, lx, G.claimSrc, { size: 30, font: 'mono', color: INK.cyan, p: lp(at('three2') + 0.55, 0.8) });
  // NOTE 1: the pencil flag lands beside the claim on 'small' (stays orange all of sheet A)
  B.pencil.path(ctx, [[lx + cw + 16, fb - 22], [fx - 10, fb - 21]], { p: ep(at('small') - 0.14, 0.28, IO), w: 4.5, seed: 1201, bow: 0 });
  B.pencil.path(ctx, [[fx, fb], [fx + side, fb], [fx + side / 2, fb - fh]], { p: ep(at('small') + 0.04, 0.5, IO), close: true, w: 5.5, seed: 1202, bow: 0 });
  B.letter(ctx, '1', fx + side / 2, fb - 11, { size: 34, color: INK.pencil, align: 'center', p: lp(at('small') + 0.42, 0.18) });
  B.pencil.note(ctx, NOTE1, fx + side + 30, fb - 6, { size: 34, p: lp(at('small') + 0.55, 0.9) });
  B.letter(ctx, D.meta, lx, G.meta, { size: 32, color: INK.dim, p: lp(at('s7') + 0.25, 0.85) });

  // ── Fig. 1 · general arrangement ──
  const tD = at('download'), tA = at('train2'), tR = at('random'), tM = at('model2'), tC = at('chat'), tAb = at('about1'), tP = at('parameters');
  // download a trained model: dashed, then crossed out in pencil on 'train'
  const dl = G.dl, dlc = [dl.x + dl.w / 2, dl.y + dl.h / 2];
  B.box(ctx, dl.x, dl.y, dl.w, dl.h, { p: ep(tD - 0.12, 0.55, IO), construct: false, dash: [16, 11], color: INK.dim, w: 2.4, seed: 1101 });
  B.letter(ctx, 'download a', dlc[0], dlc[1] - 8, { size: 44, color: INK.dim, align: 'center', p: lp(tD + 0.12, 0.4) });
  B.letter(ctx, 'trained model', dlc[0], dlc[1] + 46, { size: 44, color: INK.dim, align: 'center', p: lp(tD + 0.35, 0.45) });
  B.arrow(ctx, [[dl.x + dl.w + 16, dlc[1]], [2990, dlc[1]]], { p: ep(tD + 0.42, 0.55, IO), dash: [16, 11], color: INK.dim, w: 2.2, head: 22, seed: 1102 });
  markCross(ctx, dlc[0], dlc[1], 112, { p: ep(tA - 0.02, 0.45, IO), w: 7, seed: 1110 }, done ? 1 : B.ep(t, at('s4') + 0.1, 0.9, L));

  // the main row: text → tokenizer → the stack → next token → chat
  const Y = G.rowY, tx1 = G.text, tk = G.tok;
  B.doc(ctx, tx1.x, tx1.y, tx1.w, tx1.h, { p: lp(tA + 0.15, 0.65), rows: 5, gap: 36, seed: 1301 });
  B.letter(ctx, 'text', tx1.x + tx1.w / 2, tx1.y + tx1.h + 66, { size: 44, align: 'center', p: lp(tA + 0.55, 0.3) });
  B.arrow(ctx, [[tx1.x + tx1.w + 16, Y], [tk.x - 16, Y]], { p: ep(tA + 0.6, 0.25, IO), w: 2.6, head: 22, seed: 1302 });
  B.doc(ctx, tk.x, tk.y, tk.w, tk.h, { p: lp(tA + 0.72, 0.5), rows: 3, gap: 36, seed: 1303 });
  B.letter(ctx, 'tokenizer', tk.x + tk.w / 2, tk.y + tk.h + 66, { size: 44, align: 'center', p: lp(tA + 0.98, 0.3) });
  B.letter(ctx, D.files[1].path, tk.x + tk.w / 2, tk.y + tk.h + 108, { size: 30, font: 'mono', color: INK.cyan, align: 'center', p: lp(tA + 1.15, 0.4) });
  const S = STACK, tokY = S.tok.y + S.tok.h / 2;
  B.arrow(ctx, route([[tk.x + tk.w + 20, Y], [2900, Y], [2900, tokY], [S.x - 12, tokY]], 60), { p: ep(tA + 1.1, 0.4, IO), w: 2.6, head: 22, seed: 1304, bow: 0 });
  drawStack(ctx, S, {
    tok: ep(tM - 0.56, 0.3, L), embed: ep(tM - 0.42, 0.28, L), bricks: ep(tM - 0.3, 0.86, L),
    norm: ep(tM + 0.42, 0.15, L), head: ep(tM + 0.47, 0.22, L), labels: lp(tM + 0.55, 0.4),
  });
  const hy = S.head.y + S.head.h / 2, nx = G.next;
  B.arrow(ctx, [[S.x + S.w + 18, hy], [nx.x - 14, hy]], { p: ep(tM + 0.6, 0.22, IO), w: 2.6, head: 22, seed: 1305 });
  B.box(ctx, nx.x, hy - nx.s / 2, nx.s, nx.s, { p: ep(tM + 0.74, 0.24, IO), construct: false, w: 3, seed: 1306 });
  B.letter(ctx, 'next token', nx.x + nx.s / 2, hy + nx.s / 2 + 72, { size: 44, align: 'center', p: lp(tM + 0.86, 0.35) });
  const bl = G.balloon;
  B.arrow(ctx, [[nx.x + nx.s + 14, hy], [bl.x - 16, hy]], { p: ep(tC + 0.02, 0.22, IO), w: 2.6, head: 22, seed: 1307 });
  B.path(ctx, balloonPts(bl.x, bl.y, bl.w, bl.h), { p: ep(tC + 0.16, 0.5, IO), close: true, w: 3, seed: 1308, bow: 0 });
  B.letter(ctx, 'chat', bl.x + bl.w / 2, bl.y + bl.h / 2 + 16, { size: 44, align: 'center', p: lp(tC + 0.45, 0.3) });

  // the training line: random numbers → stage 1 · pretrain → stage 2 · sft → up into the stack
  const gr = G.grid, gw = gr.cw * gr.nx, gh = gr.ch * gr.ny, pgL = ep(tR - 0.1, 0.45, IO);
  B.box(ctx, gr.x, gr.y, gw, gh, { p: pgL, construct: false, w: 2, color: INK.dim, seed: 1401 });
  for (let i = 1; i < gr.nx; i++) B.line(ctx, gr.x + i * gr.cw, gr.y, gr.x + i * gr.cw, gr.y + gh, { p: C01(pgL * 1.4 - 0.4), w: 1.2, color: INK.faint, tip: false, wob: 0.2, seed: 1402 + i });
  for (let j = 1; j < gr.ny; j++) B.line(ctx, gr.x, gr.y + j * gr.ch, gr.x + gw, gr.y + j * gr.ch, { p: C01(pgL * 1.4 - 0.4), w: 1.2, color: INK.faint, tip: false, wob: 0.2, seed: 1410 + j });
  GRID_VALS.forEach((v, i) => {
    const cx = gr.x + (i % gr.nx) * gr.cw + gr.cw / 2, cy = gr.y + Math.floor(i / gr.nx) * gr.ch + gr.ch / 2 + 10;
    B.letter(ctx, v, cx, cy, { size: 28, font: 'mono', color: INK.dim, align: 'center', p: lp(tR + 0.12 + i * 0.024, 0.16) });
  });
  B.letter(ctx, 'random init · example', gr.x, gr.y + gh + 60, { size: 44, color: INK.dim, p: lp(at('numbers'), 0.6) });
  const s1 = G.st1, s2 = G.st2, sy = s1.y + s1.h / 2;
  B.arrow(ctx, [[gr.x + gw + 14, sy], [s1.x - 14, sy]], { p: ep(tAb - 0.42, 0.25, IO), w: 2.6, head: 20, seed: 1420 });
  B.box(ctx, s1.x, s1.y, s1.w, s1.h, { p: ep(tAb - 0.25, 0.5, IO), w: 2.8, seed: 1421 });
  B.letter(ctx, 'stage 1 · pretrain', s1.x + s1.w / 2, sy + 16, { size: 44, align: 'center', p: lp(tAb, 0.45) });
  B.letter(ctx, D.files[3].path.replace('trainer/', ''), s1.x + s1.w / 2, s1.y + s1.h + 48, { size: 36, font: 'mono', color: INK.cyan, align: 'center', p: lp(tAb + 0.3, 0.4) });
  B.arrow(ctx, [[s1.x + s1.w + 12, sy], [s2.x - 12, sy]], { p: ep(tAb + 0.3, 0.2, IO), w: 2.6, head: 20, seed: 1422 });
  B.box(ctx, s2.x, s2.y, s2.w, s2.h, { p: ep(tAb + 0.4, 0.45, IO), w: 2.8, seed: 1423 });
  B.letter(ctx, 'stage 2 · sft', s2.x + s2.w / 2, sy + 16, { size: 44, align: 'center', p: lp(tAb + 0.62, 0.35) });
  B.letter(ctx, D.files[4].path.replace('trainer/', ''), s2.x + s2.w / 2, s2.y + s2.h + 48, { size: 36, font: 'mono', color: INK.cyan, align: 'center', p: lp(tAb + 0.8, 0.4) });
  B.arrow(ctx, [[S.cx, s2.y - 6], [S.cx, S.bottom + 10]], { p: ep(tAb + 0.85, 0.3, IO), w: 2.6, head: 20, seed: 1424 });
  // ≈ 64M parameters: a vertical dimension on the plates and bricks (the token row holds none)
  B.dim(ctx, [S.x, S.embed.y + S.embed.h], [S.x, S.head.y], D.obj.stack.dim, { off: -90, p: ep(tP - 0.75, 1.3, L), size: 44, font: 'title' });
  B.letter(ctx, 'fig. 1 · general arrangement', G.fig1[0], G.fig1[1], { size: 40, color: INK.dim, align: 'right', p: lp(tP + 0.6, 0.7) });
  // the whole model is one file
  callout2(ctx, [[S.x + S.w, 600], [S.x + S.w + 140, 690]], 'the whole model · one file', { p: ep(at('file') - 0.15, 1.0), dir: 1, size: 44, subs: [MODEL_FILE], subSize: 40, seed: 1501 });
  return { tw, cw };
}
