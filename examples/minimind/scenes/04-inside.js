// 04-inside — minimind · style blueprint · sheet B (exploded view), the rest of the sheet.
// Starts on idea's last frame. Fig. 5 the stack from model/model_minimind.py: text → token cells → embed_tokens → eight
// studded bricks (MiniMindBlock, layer 0…7) → norm → lm_head scoring every next token, tied to the embedding. Section A–A:
// one brick drawn long, split into its two parts (attention looking back only, feed-forward one token at a time), each
// with its RMSNorm in front and a shortcut adding the input back; the 9-line forward; detail B, MoE (four experts, a
// router, one path taken). Fig. 6 the trainer folder: pretrain, then SFT; the striking shot is the overlay — the SFT
// script slides onto the pretraining script, the outlines coincide, 13 of 166 lines tick in pencil; what changes is
// lettered row by row, and which tokens count. The footnote (transformers base), then the pull-out of the whole sheet B.
import * as B from '/engine/styles/blueprint.js';
import { D } from './_data.js';
import { SHEET, PULL, HAND, drawIdeaLayer, sources, knock, ring, mark, markNote, callout2, letterLines, route, brick, miniDoc } from './_sheetB.js';
const { INK } = B;
const IO = B.ease.inOut, L = B.ease.linear;
const C01 = B.clamp;
const R = D.sheets.B.regions;

// ── geometry (sheet px) ─────────────────────────────────────────────────────────────────────────────────────────────────
const SK = { x: 2480, w: 700, s: 0.7, tokY: 2640, tokH: 70, embY: 2495, plH: 88, b0: 2381, pitch: 123.2, normY: 1440, normH: 31, headY: 1320, barBase: 1306 };
SK.cx = SK.x + SK.w / 2; SK.brickY = (i) => SK.b0 - i * SK.pitch; SK.brickH = D.obj.brick.h * SK.s; SK.studH = D.obj.brick.stud[1] * SK.s;
const LANE = { dim: 2470, arrow: 2452, tied: 2400 };
const CUT = 6;                                                       // the brick section A–A cuts (layer 6)
const SEC = { y0: 480, h: 360, cy: 660, att: [3990, 4890], mlp: [5110, 5990], att0: [4090, 4990], mlp0: [4990, 5870], n1: 3885, n2: 5005, nw: 50, p1: 4950, p2: 6050, r: 28, r1y: 392, r2y: 342, title: [3830, 250] };
const CODE = { x: 3790, y: 1300, size: 30, lh: 38, pad: 22, maxW: 1400 };
const MOE = { title: [5360, 1396], env: [5820, 1462, 392, 420], ex: { x: 5852, y0: 1528, h: 62, pitch: 85, w: 330 }, router: [5420, 1640, 270, 76], tok: [5368, 1678], foot: [5340, 2004, 884, 222] };
const TR = { title: [3850, 2298], pre: { x: 4300, y: 2420, w: 440, h: 480 }, sft: { x: 4880, y: 2420, w: 440, h: 480 }, iconY: 2316, pthY: 2930, pthW: 121, pthH: 154,
  tok: { x: 3870, y: 3150 }, table: { x: 4900, y: 2412, lh: 48 }, strip: { x: 4900, y: 2706 }, opt: { x: 5160, y: 2930, lh: 46, col2: 481 } };
const CAM = {
  stackTop: { x: 2960, y: 1260, zoom: 0.72 }, stackLow: { x: 2930, y: 2610, zoom: 1.0 }, section: { x: 5000, y: 650, zoom: 0.75 },
  code: { x: 4520, y: 1720, zoom: 0.9 }, moe: { x: 5790, y: 1700, zoom: 1.05 }, top: { x: 2960, y: 1640, zoom: 0.6 }, params: { x: 2960, y: 2400, zoom: 0.6 },
  train: { x: 5030, y: 2770, zoom: 0.75 }, foot: { x: 5560, y: 1960, zoom: 0.9 },
};

function times(c) {
  const w = (s, n, fb) => c.word(s, n) ?? fb;
  const T = { end: 78.48 };
  for (let i = 0; i <= 18; i++) T['s' + i] = c.s(i);
  Object.assign(T, {
    file: w('file', 1, 2.95), mmpy: w('modelminimindpy', 1, 3.32), text: w('text', 1, 4.95), tokens: w('tokens', 1, 6.05), vocabulary: w('vocabulary', 1, 7.83), vector: w('vector', 1, 9.65),
    eight: w('eight', 1, 11.78), bricks: w('bricks', 1, 13.49), open2: w('open', 2, 14.27), two: w('two', 1, 15.8),
    looks: w('looks', 1, 18.32), matters: w('matters', 1, 20.99), ff1: w('feedforward', 1, 21.99), own: w('own', 1, 24.58),
    norm: w('normalisation', 1, 26.49), shortcut: w('shortcut', 1, 28.94), back2: w('back', 2, 30.45), nine: w('nine', 1, 32.26),
    ff2: w('feedforward', 2, 34.89), experts: w('experts', 1, 36.46), router: w('router', 1, 37.22), visits: w('visits', 1, 38.39),
    output: w('output', 1, 40.42), scores: w('scores', 1, 41.09), nextTok: w('next', 1, 42.21),
    stage: w('stage', 1, 45.85), pretraining: w('pretraining', 1, 46.95), predict: w('predict', 1, 49.67), token5: w('token', 5, 50.52),
    sft: w('sft', 1, 51.55), assistant: w('assistant', 1, 56.41), same: w('same', 1, 59.06), loop: w('loop', 1, 59.95), changes: w('changes', 1, 61.52),
    data: w('data', 1, 62.28), weights: w('weights', 1, 63.24), settings: w('settings', 1, 64.16), replies: w('replies', 1, 66.75), loss: w('loss', 1, 68.02),
    usual: w('usual', 1, 76.84), later: w('later', 1, 68.73), reinforcement: w('reinforcement', 1, 69.69), footnote: w('footnote', 1, 73.08), loads: w('loads', 1, 76.18), tools: w('tools', 1, 77.14),
  });
  return T;
}

/** rotated lettering (vertical labels along a line) */
function letterRot(ctx, text, x, y, ang, o) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); B.letter(ctx, text, 0, 0, o); ctx.restore(); }
/** a thin plate (outline + thickness line), reveal p, alpha for moving copies */
function slab(ctx, x, y, w, h, p, o = {}) {
  if (p <= 0) return;
  const th = o.thick ?? 12, seed = o.seed ?? 6000;
  if (o.fill) knock(ctx, x, y, w, h, B.smooth(C01(p * 3)) * (o.alpha ?? 1));
  B.path(ctx, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], { p: C01(p / 0.75), close: true, w: o.w ?? 2.6, seed, bow: 0, wob: 0.5, alpha: o.alpha, dash: o.dash, color: o.color });
  if (th > 0) B.path(ctx, [[x + 8, y + h], [x + 8, y + h + th], [x + w - 8, y + h + th], [x + w - 8, y + h]], { p: C01((p - 0.55) / 0.35), w: 1.6, color: INK.soft, seed: seed + 5, tip: false, bow: 0, alpha: o.alpha });
}
/** ⊕: a circle with a plus inside */
function plusNode(ctx, cx, cy, r, p, seed) {
  if (p <= 0) return;
  B.circle(ctx, cx, cy, r, { p: C01(p / 0.6), w: 2.6, mark: false, seed, fill: INK.paper });
  B.line(ctx, cx - r * 0.55, cy, cx + r * 0.55, cy, { p: C01((p - 0.5) / 0.25), w: 2.4, wob: 0, seed: seed + 1, tip: false });
  B.line(ctx, cx, cy - r * 0.55, cx, cy + r * 0.55, { p: C01((p - 0.7) / 0.25), w: 2.4, wob: 0, seed: seed + 2, tip: false });
}
/** a double-headed short arrow (one token worked on by itself) */
function dblArrow(ctx, x, y0, y1, p, seed) {
  if (p <= 0) return;
  B.line(ctx, x, y0, x, y1, { p: C01(p / 0.7), w: 2.2, wob: 0.2, seed, tip: false });
  const h = 14 * B.ease.back(C01((p - 0.6) / 0.4));
  if (h > 0) { B.arrowhead(ctx, x, y1, -Math.PI / 2, { size: h }); B.arrowhead(ctx, x, y0, Math.PI / 2, { size: h }); }
}
/** horizontal curly brace from x0 to x1 at y, its point up (d < 0) or down (d > 0); returns the point */
function hbrace(ctx, x0, x1, y, o = {}) {
  const d = o.depth ?? -30, m = (x0 + x1) / 2, q = Math.min(40, (x1 - x0) / 4), pts = [];
  const seg = (a, b, c, n = 10) => { for (let i = 0; i <= n; i++) { const u = i / n; pts.push([(1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * b[0] + u * u * c[0], (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * b[1] + u * u * c[1]]); } };
  seg([x0, y], [x0, y + d * 0.5], [x0 + q, y + d * 0.5]); pts.push([m - q, y + d * 0.5]);
  seg([m - q, y + d * 0.5], [m, y + d * 0.5], [m, y + d]); seg([m, y + d], [m, y + d * 0.5], [m + q, y + d * 0.5]);
  pts.push([x1 - q, y + d * 0.5]); seg([x1 - q, y + d * 0.5], [x1, y + d * 0.5], [x1, y]);
  B.path(ctx, pts, { w: 2.4, wob: 0.5, bow: 0, ...o });
  return [m, y + d];
}

// ── Fig. 5 · the stack ──────────────────────────────────────────────────────────────────────────────────────────────────
const TOK_IDS = ['1', '287', '3605', '412', '1093', '54', '2210', '768'];   // illustrative ids (lettered "example")
function drawStack(ctx, t, T, P) {
  const x = SK.x, w = SK.w;
  // title and the file
  B.letter(ctx, 'fig. 5 · minimind-3 · decoder-only transformer', 2300, 1130, { size: 48, p: P(T.file - 0.35, 0.9, L) });
  B.letter(ctx, `model/model_minimind.py · ${D.counts.modelLines} lines`, 2300, 1192, { size: 44, font: 'mono', color: INK.cyan, p: P(T.mmpy - 0.1, 0.8, L) });

  // construction first: the stack's envelope, its axis and the main levels, ruled while the file is named
  const g0 = T.s1 + 0.15;
  [[x, 1286, x, 2738], [x + w, 1286, x + w, 2738]].forEach(([a1, b1, a2, b2], i) => B.construct(ctx, a1, b1, a2, b2, { p: P(g0 + i * 0.15, 1.6, L), seed: 6050 + i, over: 20, w: 1.6, color: INK.dim, alpha: 0.7 }));
  [SK.headY, SK.brickY(7) - SK.studH, SK.brickY(0) + SK.brickH, SK.embY, SK.tokY, SK.tokY + SK.tokH].forEach((yy, i) => B.construct(ctx, x - 40, yy, x + w + 40, yy, { p: P(g0 + 0.5 + i * 0.12, 0.7, L), seed: 6060 + i, over: 10, w: 1.4, color: INK.dim, alpha: 0.6 }));
  B.centerline(ctx, SK.cx, 1270, SK.cx, 2750, { p: P(g0 + 0.3, 1.4, L), seed: 6070, alpha: 0.55 });

  // text → token cells
  const ty = SK.tokY, th = SK.tokH, pitch = w / 8, cw = 70;
  const pStrip = P(T.text - 0.15, 0.55, IO), pSplit = P(T.tokens - 0.05, 0.6, L);
  if (pSplit < 1) B.path(ctx, [[x, ty], [x + w, ty], [x + w, ty + th], [x, ty + th]], { p: pStrip, close: true, w: 2.4, seed: 6101, bow: 0, alpha: 1 - B.smooth(C01(pSplit * 2.5 - 0.6)) });
  B.letter(ctx, 'text', x - 24, ty + 52, { size: 44, align: 'right', p: P(T.text - 0.05, 0.4, L) });
  for (let i = 0; i < 8; i++) {
    const cx0 = x + i * pitch + (pitch - cw) / 2, k = C01(pSplit * 1.5 - i * 0.06);
    if (k > 0) B.path(ctx, [[cx0, ty], [cx0 + cw, ty], [cx0 + cw, ty + th], [cx0, ty + th]], { p: k, close: true, w: 2.2, seed: 6110 + i, bow: 0, wob: 0.3, tip: false });
    B.letter(ctx, TOK_IDS[i], cx0 + cw / 2, ty + 45, { size: 24, font: 'mono', color: INK.dim, align: 'center', p: P(T.tokens + 0.35 + i * 0.05, 0.3, L) });
  }
  B.letter(ctx, 'token ids · example', x + w + 26, ty + 50, { size: 34, color: INK.dim, p: P(T.tokens + 0.5, 0.6, L) });
  B.letter(ctx, 'vocabulary · 6,400 tokens · model/tokenizer.json', 2300, 2772, { size: 44, font: 'mono', color: INK.cyan, p: P(T.vocabulary - 0.25, 1.1, L) });

  // embed_tokens and one short arrow up per token
  slab(ctx, x, SK.embY, w, SK.plH, P(T.vector - 0.55, 0.7, L), { seed: 6130, fill: true });
  B.letter(ctx, 'embed_tokens · 6400 × 768', x + 24, SK.embY + 60, { size: 44, font: 'mono', color: INK.cyan, p: P(T.vector - 0.15, 0.7, L) });
  for (let i = 0; i < 8; i++) {
    const ax = x + i * pitch + pitch / 2;
    B.arrow(ctx, [[ax, ty - 4], [ax, SK.embY + SK.plH + 16]], { p: P(T.vector + 0.1 + i * 0.04, 0.35, L), w: 2, head: 12, seed: 6140 + i, wob: 0.2 });
  }
  B.letter(ctx, 'each token → 768 numbers', x + w + 26, SK.embY + 62, { size: 44, p: P(T.vector + 0.3, 0.7, L) });

  // eight identical bricks, bottom → top, and the vectors passing up the left side
  for (let i = 0; i < 8; i++) {
    const by = SK.brickY(i), k = P(T.eight - 0.15 + i * 0.27, 0.62, L);
    brick(ctx, SK.cx, by + SK.brickH / 2, SK.s, { p: k, fill: true, seed: 6200 + i * 9 });
    const kt = C01((k - 0.7) / 0.3);
    B.letter(ctx, 'MiniMindBlock', x + 22, by + SK.brickH / 2 + 12, { size: 34, font: 'mono', p: kt });
    B.letter(ctx, `layer ${i}`, x + w - 22, by + SK.brickH / 2 + 12, { size: 30, font: 'mono', color: INK.cyan, align: 'right', p: kt });
  }
  B.arrow(ctx, [[LANE.arrow, SK.embY - 6], [LANE.arrow, SK.normY + SK.normH + 12]], { p: P(T.eight + 0.2, 2.3, L), w: 2.4, head: 20, seed: 6290, wob: 0.3 });
  const tip = B.brace(ctx, x + w + 24, SK.brickY(7) - SK.studH, SK.brickY(0) + SK.brickH, { p: P(T.bricks - 0.2, 0.5, IO), dir: 1, seed: 6295 });
  callout2(ctx, [[tip[0] + 4, tip[1]], [tip[0] + 30, tip[1] + 60], [tip[0] + 30, 2246]], '8 × MiniMindBlock', { p: P(T.bricks, 1.0), size: 44, subs: ['num_hidden_layers=8', ':12, :208'], subSize: 36, dir: 1, marker: 'none', seed: 6296 });
  return tip;
}

/** the top of the stack: norm, lm_head, the score fan, the tied weights, the 64M dimension (s10) */
function drawTop(ctx, t, T, P) {
  const x = SK.x, w = SK.w;
  slab(ctx, x, SK.normY, w, SK.normH, P(T.output - 0.25, 0.5, L), { seed: 6301, thick: 8, fill: true });
  B.letter(ctx, 'norm', x + w + 26, SK.normY + 30, { size: 36, font: 'mono', color: INK.cyan, p: P(T.output, 0.35, L) });
  slab(ctx, x, SK.headY, w, SK.plH, P(T.output - 0.05, 0.6, L), { seed: 6302, fill: true });
  B.letter(ctx, 'lm_head → 6400 scores', x + 24, SK.headY + 60, { size: 44, font: 'mono', color: INK.cyan, p: P(T.output + 0.3, 0.7, L) });
  // a fan of scores (texture): one bar per sampled vocabulary slot, the tallest = the next token
  const r = B.rnd(77), n = 40, bw = (w - 40) / n, best = 23, tb = P(T.scores - 0.1, 0.9, L);
  for (let i = 0; i < n; i++) {
    const hgt = i === best ? 80 : 8 + Math.pow(r(), 2.2) * 46, k = C01(tb * 1.6 - (i / n) * 0.6);
    if (k > 0) B.line(ctx, x + 20 + (i + 0.5) * bw, SK.barBase, x + 20 + (i + 0.5) * bw, SK.barBase - hgt * k, { w: i === best ? 8 : 6, color: i === best ? INK.line : INK.faint, wob: 0, seed: 6310 + i, tip: false, p: 1 });
  }
  const bx = x + 20 + (best + 0.5) * bw;
  B.letter(ctx, 'example', x - 14, SK.barBase - 4, { size: 30, color: INK.dim, align: 'right', p: P(T.scores + 0.3, 0.4, L) });
  callout2(ctx, [[bx + 6, SK.barBase - 74], [x + w - 40, SK.barBase - 74], [x + w + 30, SK.barBase - 36]], 'next token', { p: P(T.nextTok - 0.2, 0.7), size: 44, dir: 1, marker: 'none', seed: 6330 });
  // tied: lm_head and embed_tokens share one weight table (dashed projection down the left side)
  const pt = P(T.nextTok + 0.25, 0.9, L), hy = SK.headY + SK.plH / 2, ey = SK.embY + SK.plH / 2;
  B.path(ctx, [[x - 4, hy], [LANE.tied, hy], [LANE.tied, ey], [x - 4, ey]], { p: pt, w: 2, color: INK.dim, dash: [14, 10], wob: 0.3, bow: 0, tip: false, seed: 6340 });
  letterRot(ctx, 'same weights · tied · :247', LANE.tied - 14, (hy + ey) / 2, -Math.PI / 2, { size: 36, font: 'mono', color: INK.cyan, align: 'center', p: P(T.nextTok + 0.6, 0.7, L) });
}

// ── section A–A: the cutting plane on the stack, then one brick drawn long and opened ─────────────────────────────────────
/** the projection lines from the cut to the section (broken round the brace and the a–a letters) */
function drawCut(ctx, t, T, P, settle) {
  const by = SK.brickY(CUT), ym = by + 15, x0 = SK.x - 14, x1 = SK.x + SK.w + 16;
  const pc = P(T.open2 - 0.05, 0.55, IO);
  B.path(ctx, [[x0, ym], [x1, ym]], { p: pc, w: 2.6, dash: [40, 10, 8, 10], wob: 0.2, bow: 0, seed: 6401, tip: false });
  [x0, x1].forEach((x, i) => {
    const k = C01(pc * 2.2 - 1.2);
    if (k > 0) { B.line(ctx, x, ym, x, ym - 46 * k, { w: 2.6, wob: 0, seed: 6402 + i, tip: false }); B.arrowhead(ctx, x, ym - 46 * k - 2, -Math.PI / 2, { size: 18 * k }); }
  });
  const pa = P(T.open2 + 0.25, 0.35, L);
  if (pa > 0) { knock(ctx, 3248, ym - 6, 80, 40, C01(pa * 3)); B.letter(ctx, 'a–a', 3254, ym + 26, { size: 36, p: pa }); }
  const a = 1 - 0.6 * C01(settle);
  [[by, SEC.y0], [by + SK.brickH, SEC.y0 + SEC.h]].forEach(([y0, y1], i) => {
    const sl = (y1 - y0) / (SEC.att0[0] - x1), ya = y0 + sl * (3340 - x1), yb = y0 + sl * (3780 - x1);
    B.projection(ctx, 3340, ya, 3780, yb, { p: P(T.open2 + 0.3 + i * 0.1, 0.8, L), seed: 6410 + i, alpha: a });
  });
}

function drawSection(ctx, t, T, P, settlePi) {
  const { y0, h, cy } = SEC, sw = 120, sh = 40;
  B.letter(ctx, 'section a–a · one block, opened', SEC.title[0], SEC.title[1], { size: 40, p: P(T.open2 + 0.9, 0.8, L) });
  // the brick drawn long: outline + 4 studs, then it splits into two parts sliding apart along the centreline
  const ts = T.two - 0.05, e = IO(B.prog(t, ts, 0.8)), aWhole = 1 - B.smooth(B.prog(t, ts, 0.18)), aParts = B.smooth(B.prog(t, ts, 0.18));
  const studs = (x0, x1, p, alpha, seed) => [0.25, 0.75].forEach((f, i) => { const sx = B.lerp(x0, x1, f); B.path(ctx, [[sx - sw / 2, y0], [sx - sw / 2, y0 - sh], [sx + sw / 2, y0 - sh], [sx + sw / 2, y0]], { p, w: 2.6, seed: seed + i, bow: 0, wob: 0.4, tip: false, alpha }); });
  if (aWhole > 0) {
    const pw = P(T.open2 + 0.55, 0.9, L), [a0, a1] = [SEC.att0[0], SEC.mlp0[1]];
    B.box(ctx, a0, y0, a1 - a0, h, { p: pw, w: 3, seed: 6500, alpha: aWhole });
    studs(SEC.att0[0], SEC.att0[1], C01((pw - 0.7) / 0.3), aWhole, 6505); studs(SEC.mlp0[0], SEC.mlp0[1], C01((pw - 0.75) / 0.25), aWhole, 6508);
  }
  B.centerline(ctx, 3800, cy, 6220, cy, { p: P(T.two - 0.4, 0.6, L), seed: 6510, alpha: 0.7 });
  const ax = [B.lerp(SEC.att0[0], SEC.att[0], e), B.lerp(SEC.att0[1], SEC.att[1], e)], mx = [B.lerp(SEC.mlp0[0], SEC.mlp[0], e), B.lerp(SEC.mlp0[1], SEC.mlp[1], e)];
  if (aParts > 0) {
    for (const [x0, x1, s] of [[ax[0], ax[1], 6520], [mx[0], mx[1], 6530]]) {
      B.path(ctx, [[x0, y0], [x1, y0], [x1, y0 + h], [x0, y0 + h]], { p: 1, close: true, w: 3, seed: s, bow: 0, wob: 0.5, alpha: aParts });
      studs(x0, x1, 1, aParts, s + 3);
    }
  }
  const [A0, A1] = SEC.att, [M0, M1] = SEC.mlp, tt = T.two + 0.75;
  B.letter(ctx, 'attention · self_attn', A0 + 26, y0 + 58, { size: 40, p: P(tt, 0.5, L) });
  B.letter(ctx, 'feed-forward · mlp', M0 + 26, y0 + 58, { size: 40, p: P(tt + 0.2, 0.5, L) });
  plusNode(ctx, SEC.p1, cy, SEC.r, P(tt + 0.1, 0.5, L), 6540); plusNode(ctx, SEC.p2, cy, SEC.r, P(tt + 0.3, 0.5, L), 6545);

  // attention: six tokens, each looks back only
  const cyT = 712, rT = 24, xa = (i) => A0 + 80 + i * 148, xm = (i) => M0 + 80 + i * 148;
  for (let i = 0; i < 6; i++) B.circle(ctx, xa(i), cyT, rT, { p: P(T.s5 + 0.25 + i * 0.08, 0.35, L), w: 2.4, mark: false, fill: INK.paper, seed: 6550 + i });
  B.letter(ctx, '6 tokens · example', A1 - 24, y0 + 58, { size: 34, color: INK.dim, align: 'right', p: P(T.s5 + 0.6, 0.5, L) });
  const arcPts = (i) => { const a = [xa(5) - 6, cyT - rT - 2], b = [xa(i) + 4, cyT - rT - 2], dx = Math.abs(b[0] - a[0]); return B.curve(a, b, (2 * (22 + 0.09 * dx)) / dx, 28); };
  for (let i = 4; i >= 0; i--) B.arrow(ctx, arcPts(i), { p: P(T.looks - 0.1 + (4 - i) * 0.12, 0.5, IO), w: 2, head: 14, seed: 6560 + i });
  [1, 3].forEach((i, k) => { const p = P(T.matters - 0.1 + k * 0.12, 0.4, IO); if (p > 0) B.path(ctx, arcPts(i), { p, w: 5.5, seed: 6570 + i, tip: false, bow: 0 }); });
  B.letter(ctx, 'q 8 heads · k/v 4 heads · rope', A0 + 26, y0 + h - 26, { size: 36, font: 'mono', color: INK.cyan, p: P(T.looks + 0.85, 0.8, L) });
  B.letter(ctx, 'looks back only · is_causal = True · :99', A0, 926, { size: 34, font: 'mono', color: INK.cyan, p: P(T.matters - 0.55, 0.85, L) });

  // feed-forward: the same six tokens, each worked on by itself
  for (let j = 0; j < 6; j++) {
    B.circle(ctx, xm(j), cyT, rT, { p: P(T.ff1 - 0.1 + j * 0.07, 0.35, L), w: 2.4, mark: false, fill: INK.paper, seed: 6580 + j });
    dblArrow(ctx, xm(j), cyT - rT - 8, cyT - rT - 74, P(T.ff1 + 0.4 + j * 0.09, 0.35, L), 6590 + j);
  }
  B.letter(ctx, 'gate · up · down · silu', M0 + 26, y0 + h - 26, { size: 36, font: 'mono', color: INK.cyan, p: P(T.ff1 + 0.95, 0.7, L) });
  B.dim(ctx, [M0, y0 + h + 16], [M1, y0 + h + 16], 'width 2432 = ⌈768·π/64⌉·64 · :26', { off: 44, size: 34, p: P(T.own - 1.05, 1.0, L) });
  markNote(ctx, 'YES, π', M1 + 24, 972, { upper: false, size: 38, p: P(T.own - 0.05, 0.45, L) }, settlePi);

  // a normalisation step in front of each part, and the shortcuts that add the input back
  [[SEC.n1, 'input_layernorm', 0], [SEC.n2, 'post_attention_layernorm', 1]].forEach(([nx, name, k]) => {
    const p = P(T.norm - 0.1 + k * 0.18, 0.55, L);
    B.box(ctx, nx, y0 + 30, SEC.nw, h - 60, { p, w: 2.6, construct: false, seed: 6600 + k * 3 });
    letterRotC(ctx, 'RMSNorm', nx + SEC.nw / 2 + 11, cy, { size: 30, color: INK.soft, p: C01(p * 2 - 1) });
    B.line(ctx, nx + SEC.nw / 2, y0 + h - 22, nx + SEC.nw / 2, 994, { p: P(T.norm + 0.3 + k * 0.2, 0.4, L), w: 1.8, color: INK.soft, wob: 0.2, seed: 6605 + k, tip: false });
    B.letter(ctx, name, nx - 15, 1032, { size: 36, font: 'mono', color: INK.cyan, p: P(T.norm + 0.45 + k * 0.25, 0.65, L) });
  });
  const pc = P(T.norm + 0.3, 0.5, L);
  [[SEC.n1 + SEC.nw, A0], [A1, SEC.p1 - SEC.r], [SEC.p1 + SEC.r, SEC.n2], [SEC.n2 + SEC.nw, M0], [M1, SEC.p2 - SEC.r]].forEach(([a, b], i) =>
    B.arrow(ctx, [[a + 2, cy], [b - 2, cy]], { p: C01(pc * 1.5 - i * 0.12), w: 2.4, head: 14, seed: 6610 + i, wob: 0 }));
  const r1 = route([[3860, cy], [3860, SEC.r1y], [SEC.p1, SEC.r1y], [SEC.p1, cy - SEC.r - 2]], 36);
  const r2 = route([[4990, cy], [4990, SEC.r2y], [SEC.p2, SEC.r2y], [SEC.p2, cy - SEC.r - 2]], 36);
  B.arrow(ctx, r1, { p: P(T.shortcut - 0.1, 0.7, IO), w: 2.6, head: 18, seed: 6620 });
  B.arrow(ctx, r2, { p: P(T.shortcut + 0.15, 0.7, IO), w: 2.6, head: 18, seed: 6621 });
  B.letter(ctx, '+ residual', (3860 + SEC.p1) / 2, SEC.r1y - 16, { size: 36, align: 'center', p: P(T.shortcut + 0.45, 0.5, L) });
  B.letter(ctx, '+ residual', (4990 + SEC.p2) / 2, SEC.r2y - 16, { size: 36, align: 'center', p: P(T.shortcut + 0.7, 0.5, L) });
  B.arrow(ctx, [[3800, cy], [SEC.n1 - 2, cy]], { p: P(T.back2 - 0.45, 0.4, IO), w: 2.6, head: 16, seed: 6625, wob: 0 });
  B.arrow(ctx, [[SEC.p2 + SEC.r + 2, cy], [6200, cy]], { p: P(T.back2 - 0.25, 0.4, IO), w: 2.6, head: 16, seed: 6626, wob: 0 });
}
function letterRotC(ctx, text, x, y, o) { ctx.save(); ctx.translate(x, y); ctx.rotate(-Math.PI / 2); B.letter(ctx, text, 0, 0, { ...o, align: 'center' }); ctx.restore(); }

// ── the 9-line forward: MiniMindBlock (model_minimind.py:183-199), soft-wrapped at spaces ────────────────────────────────
let _code = null;
function codeLines(ctx) {
  if (_code) return _code;
  const cw = B.measure(ctx, 'MMMMMMMMMM', { size: CODE.size, font: 'mono' }) / 10, maxC = Math.floor((CODE.maxW - CODE.pad * 2) / cw);
  const out = [];
  D.code.block.text.split('\n').forEach((l, oi) => {
    const ind = l.match(/^ */)[0], cont = ind + '    ';
    let rest = l, first = true;
    while (rest.length > maxC) {
      const cut = rest.lastIndexOf(' ', maxC);
      if (cut <= (first ? ind.length : cont.length)) break;
      out.push({ s: rest.slice(0, cut), oi }); rest = cont + rest.slice(cut + 1); first = false;
    }
    out.push({ s: rest, oi });
  });
  const wmax = Math.max(...out.map((o) => B.measure(ctx, o.s, { size: CODE.size, font: 'mono' })));
  _code = { lines: out, w: wmax + CODE.pad * 2, cw };
  return _code;
}
function drawCode(ctx, t, T, P, settle) {
  const C = codeLines(ctx), { x, y, size, lh, pad } = CODE, n = C.lines.length, h = n * lh + pad * 1.6;
  B.letter(ctx, 'model/model_minimind.py:183-199', x, y - 18, { size: 30, font: 'mono', color: INK.cyan, p: P(T.nine - 0.9, 0.5, L) });
  B.box(ctx, x, y, C.w, h, { p: P(T.nine - 0.85, 0.45, L), w: 2, color: INK.soft, construct: false, fill: 'rgba(8,38,74,0.55)', seed: 6700 });
  const pc = P(T.nine - 0.55, 2.1, L), tot = C.lines.reduce((s, l) => s + l.s.length, 0);
  let left = pc * tot;
  const yl = (i) => y + pad * 0.8 + (i + 0.78) * lh, done = [];
  C.lines.forEach((l, i) => { const k = l.s.length ? C01(left / l.s.length) : 1; left -= l.s.length; done.push(k); B.letter(ctx, l.s, x + pad, yl(i), { size, font: 'mono', p: k, upper: false }); });
  // white highlights follow the parts named in the narration: input_layernorm · self_attn · += residual · mlp
  const fwd0 = C.lines.findIndex((l) => l.oi === 8);
  [['self.input_layernorm', 0], ['self.self_attn', 0], ['+= residual', 0], ['self.mlp', 0]].forEach(([tok], k) => {
    const i = C.lines.findIndex((l, j) => j >= fwd0 && l.s.includes(tok)); if (i < 0) return;
    const c0 = C.lines[i].s.indexOf(tok), xs = x + pad + c0 * C.cw, xe = xs + tok.length * C.cw;
    const reach = (c0 + tok.length) / C.lines[i].s.length;
    if (done[i] >= reach) B.line(ctx, xs, yl(i) + 9, xe, yl(i) + 9, { p: C01((done[i] - reach) * 6 + 0.001) , w: 2.6, wob: 0.3, seed: 6710 + k, tip: false });
  });
  // the pencil bracket along lines 191-199
  const i0 = fwd0, i1 = C.lines.length - 1, ya = yl(i0) - lh * 0.72, yb = yl(i1) + lh * 0.3, bx = x - 16;
  mark(ctx, [[bx + 12, ya], [bx, ya], [bx - 2, (ya + yb) / 2], [bx, yb], [bx + 12, yb]], { p: P(T.nine + 0.2, 0.55, IO), w: 5.5, seed: 6720 }, settle);
  markNote(ctx, '9 lines', bx - 22, (ya + yb) / 2 - 8, { size: 38, align: 'right', p: P(T.nine + 0.55, 0.4, L) }, settle);
  markNote(ctx, ':191-199', bx - 22, (ya + yb) / 2 + 40, { size: 34, align: 'right', p: P(T.nine + 0.8, 0.4, L) }, settle);
}

// ── detail B · use_moe=True: the feed-forward becomes four experts behind a router; each token takes one path ──────────
function cubic(a, b, n = 24) {
  const out = [], c1 = [a[0] + (b[0] - a[0]) * 0.5, a[1]], c2 = [b[0] - (b[0] - a[0]) * 0.5, b[1]];
  for (let i = 0; i <= n; i++) { const u = i / n, v = 1 - u; out.push([v * v * v * a[0] + 3 * v * v * u * c1[0] + 3 * v * u * u * c2[0] + u * u * u * b[0], v * v * v * a[1] + 3 * v * v * u * c1[1] + 3 * v * u * u * c2[1] + u * u * u * b[1]]); }
  return out;
}
function drawMoe(ctx, t, T, P) {
  const [ex, ey, ew, eh] = MOE.env, X = MOE.ex, [rx, ry, rw, rh] = MOE.router, pick = 2;
  const tw = B.letter(ctx, 'detail b · use_moe=True', MOE.title[0], MOE.title[1], { size: 36, p: P(T.s9 + 0.25, 0.7, L) });
  B.letter(ctx, ':189', MOE.title[0] + tw + 16, MOE.title[1], { size: 30, font: 'mono', color: INK.cyan, p: P(T.s9 + 0.8, 0.3, L) });
  // the mlp, copied here; it turns into a dashed envelope round four experts
  const pm = P(T.ff2 - 0.15, 0.6, L), dsh = B.smooth(B.prog(t, T.experts - 0.15, 0.4));
  if (dsh < 1) B.box(ctx, ex, ey, ew, eh, { p: pm, w: 3, seed: 6800, alpha: 1 - dsh, construct: false });
  if (dsh > 0) B.box(ctx, ex, ey, ew, eh, { p: 1, w: 2, seed: 6801, alpha: dsh, construct: false, dash: [14, 10], color: INK.soft });
  const mw = B.letter(ctx, 'mlp', ex, ey - 16, { size: 30, font: 'mono', p: P(T.ff2 + 0.2, 0.3, L) });
  B.letter(ctx, ' → MOEFeedForward', ex + mw, ey - 16, { size: 30, font: 'mono', color: INK.cyan, p: P(T.experts + 0.1, 0.6, L) });
  const eyk = (k) => X.y0 + k * X.pitch;
  for (let k = 0; k < 4; k++) {
    const p = P(T.experts - 0.05 + k * 0.12, 0.45, L);
    B.box(ctx, X.x, eyk(k), X.w, X.h, { p, w: 2.6, construct: false, seed: 6810 + k * 3 });
    B.letter(ctx, `expert ${k}`, X.x + 22, eyk(k) + 42, { size: 30, font: 'mono', p: C01(p * 2 - 1) });
  }
  // the router: a small gate in front, one thin path to each expert
  B.box(ctx, rx, ry, rw, rh, { p: P(T.router - 0.2, 0.45, L), w: 2.6, construct: false, seed: 6830 });
  B.letter(ctx, 'gate · router', rx + 18, ry + 50, { size: 30, font: 'mono', p: P(T.router + 0.05, 0.4, L) });
  const visit = B.smooth(B.prog(t, T.visits + 0.1, 0.35));
  for (let k = 0; k < 4; k++) {
    const pts = cubic([rx + rw + 2, ry + rh / 2], [X.x - 4, eyk(k) + X.h / 2]), p = P(T.router + 0.2 + k * 0.08, 0.4, L);
    if (k === pick) { B.path(ctx, pts, { p, w: 2, color: INK.soft, seed: 6840 + k, tip: false }); B.path(ctx, pts, { p: P(T.visits - 0.05, 0.45, IO), w: 4.5, seed: 6850, tip: true }); continue; }
    if (visit < 1) B.path(ctx, pts, { p, w: 2, color: INK.soft, seed: 6840 + k, tip: false, alpha: 1 - visit });
    if (visit > 0) B.path(ctx, pts, { p: 1, w: 2, color: INK.dim, seed: 6845 + k, tip: false, dash: [10, 9], alpha: visit });
  }
  // one token comes in, takes one path
  B.circle(ctx, MOE.tok[0] - 4, MOE.tok[1], 16, { p: P(T.visits - 0.5, 0.35, L), w: 2.4, mark: false, seed: 6860 });
  B.arrow(ctx, [[MOE.tok[0] + 14, MOE.tok[1]], [rx - 4, MOE.tok[1]]], { p: P(T.visits - 0.25, 0.25, L), w: 2.4, head: 12, seed: 6861, wob: 0 });
  { const age = t - (T.visits + 0.4); if (age > 0 && age < 1.0) ring(ctx, X.x + X.w / 2, eyk(pick) + X.h / 2, 30 + age * 120, (1 - age) * 0.9); }
  B.letter(ctx, 'top-1 · :42', rx, ry + rh + 44, { size: 30, font: 'mono', color: INK.cyan, p: P(T.visits + 0.3, 0.45, L) });
  B.letter(ctx, '198M total · ≈ 64M active · README_en.md:610', MOE.title[0], 1950, { size: 30, font: 'mono', color: INK.cyan, p: P(T.visits + 0.6, 0.8, L) });
}

// ── the 64M dimension and where it lives (on screen only) ───────────────────────────────────────────────────────────────
function drawParams(ctx, t, T, P) {
  const t0 = T.nextTok + 0.85;
  B.dim(ctx, [LANE.dim, SK.embY + SK.plH + 12], [LANE.dim, SK.headY], '≈ 64M parameters', { off: -150, size: 44, font: 'title', upper: true, p: P(t0, 0.9, L) });
  const [rx0, ry0] = R.params.r, x = rx0 + 40, y = ry0 + 46;
  B.letter(ctx, `where the 64M live · computed at ${D.sha7}`, x, y, { size: 44, p: P(t0 + 0.1, 0.6, L) });
  const mx = Math.max(...D.paramParts.map((r) => r.n));
  D.paramParts.forEach((r, i) => {
    const yy = y + 66 + i * 62, k = P(t0 + 0.3 + i * 0.16, 0.45, L), name = r.part.replace(' (mlp)', '').replace(' (self_attn)', '');
    B.letter(ctx, name, x, yy, { size: 44, p: k });
    B.letter(ctx, `${r.shown}${r.pct ? ` · ${r.pct} %` : ''}`, x + 640, yy, { size: 44, font: 'mono', color: INK.cyan, p: k });
    if (r.pct) B.line(ctx, x + 1040, yy - 14, x + 1040 + (r.n / mx) * 250, yy - 14, { p: C01(k * 1.4 - 0.3), w: 14, color: INK.soft, wob: 0, seed: 6900 + i, tip: false });
  });
}

// ── Fig. 6 · the trainer folder: pretrain → sft, the overlay, what changes, the optional stages ──────────────────────────
const DD = Object.fromEntries(D.diff.map((d) => [d.what, d]));
const pad = (s, n) => s + ' '.repeat(Math.max(1, n - s.length));
const TABLE = [
  `${pad('--data_path', 15)}${DD['--data_path'].pre} → ${DD['--data_path'].sft}`,
  `${pad('--from_weight', 15)}${DD['--from_weight'].pre} → ${DD['--from_weight'].sft}`,
  `--learning_rate ${DD['--learning_rate'].pre} → ${DD['--learning_rate'].sft} · --batch_size ${DD['--batch_size'].pre} → ${DD['--batch_size'].sft} · …`,
  `${pad('dataset', 15)}${DD['dataset class'].pre} → ${DD['dataset class'].sft}`,
];
const DIFF_LINES = [...new Set(D.diff.flatMap((d) => d.lines))].sort((a, b) => a - b);   // 13 pretraining-side lines
const STRIP = [['user', ['what', 'is', 'a', 'token', '?'], false], ['assistant', ['a', 'small', 'piece', 'of', 'text', '.'], true]];   // D.example.sftRow, split into word cells
const lineY = (n) => TR.pre.y + 80 + ((n - 1) / 165) * (TR.pre.h - 90);

function trainDoc(ctx, d, p, rowsP, o = {}) {
  const { x, y, w, h } = d, seed = o.seed ?? 7000;
  if (o.fill) knock(ctx, x, y, w, h, (o.alpha ?? 1) * B.smooth(C01(p * 3)));
  miniDoc(ctx, x, y, w, h, p, { fold: 46, w: 3, seed, alpha: o.alpha });
  const r = B.rnd(seed), rows = o.rows ?? [y + 168, 24, 6];
  for (let i = 0; i < rows[2]; i++) { const rw = 230 + r() * 120, k = C01(rowsP * rows[2] - i); if (k > 0) B.path(ctx, [[x + 50, rows[0] + i * rows[1]], [x + 50 + rw, rows[0] + i * rows[1]]], { p: k, w: 4, color: INK.faint, wob: 0.4, seed: seed + 10 + i, tip: false, bow: 0, alpha: o.alpha }); }
}
function drawTrain(ctx, t, T, P) {
  const pre = TR.pre, sft = TR.sft;
  const tw = B.letter(ctx, 'fig. 6 · the trainer folder, in order', TR.title[0], TR.title[1], { size: 40, p: P(T.stage - 0.75, 0.8, L) });
  B.letter(ctx, 'trainer/', TR.title[0] + tw + 24, TR.title[1], { size: 36, font: 'mono', color: INK.cyan, p: P(T.stage - 0.1, 0.4, L) });
  // the tokenizer, dashed: it ships ready-made
  const tk = TR.tok, ptk = P(T.stage + 0.7, 0.7, L);
  miniDoc(ctx, tk.x, tk.y, 84, 104, ptk, { fold: 22, dash: [9, 7], seed: 7010, rows: [[34, 40], [52, 30]] });
  B.letter(ctx, 'train_tokenizer.py', tk.x + 106, tk.y + 34, { size: 35, font: 'mono', color: INK.dim, p: P(T.stage + 0.95, 0.6, L) });
  B.path(ctx, [[tk.x + 106, tk.y + 66], [tk.x + 150, tk.y + 66]], { p: P(T.stage + 1.3, 0.3, L), w: 2, dash: [8, 6], color: INK.dim, seed: 7011, tip: false, bow: 0 });
  B.arrowhead(ctx, tk.x + 156, tk.y + 66, 0, { size: 14 * C01((t - T.stage - 1.5) / 0.15), color: INK.dim });
  B.letter(ctx, 'model/tokenizer.json', tk.x + 170, tk.y + 78, { size: 35, font: 'mono', color: INK.cyan, p: P(T.stage + 1.45, 0.6, L) });
  B.letter(ctx, 'optional · ships ready-made', tk.x + 106, tk.y + 126, { size: 36, color: INK.dim, p: P(T.stage + 1.8, 0.7, L) });

  // the main line: two script docs, the weights each one saves, the arrow from one to the next
  const ps = P(T.stage - 0.25, 0.8, L);
  const eS = IO(B.prog(t, T.same - 0.1, 0.9)), sx = B.lerp(sft.x, pre.x, eS), sA = 1 - B.smooth(C01(eS * 2.5));
  trainDoc(ctx, pre, ps, P(T.pretraining + 0.2, 1.1, L), { seed: 7020 });
  [[pre, 'train_pretrain.py', T.stage], [{ ...sft, x: sx }, 'train_full_sft.py', T.stage + 0.25]].forEach(([d, name, a], k) =>
    B.letter(ctx, name, d.x + 50, d.y + 66, { size: 35, font: 'mono', color: INK.cyan, p: P(a + 0.1, 0.6, L), alpha: k ? sA : 1 }));
  B.letter(ctx, 'from: none · random', pre.x + 50, pre.y + 124, { size: 36, p: P(T.pretraining + 0.6, 0.6, L) });
  // data feeding each script
  [[pre, DD['--data_path'].pre, T.pretraining - 0.15], [sft, DD['--data_path'].sft, T.sft + 0.2]].forEach(([d, name, a], k) => {
    miniDoc(ctx, d.x, TR.iconY, 56, 70, P(a, 0.4, L), { fold: 16, seed: 7030 + k * 3, rows: [[28, 22], [42, 18]] });
    B.letter(ctx, name, d.x + 72, TR.iconY + 54, { size: 35, font: 'mono', color: INK.cyan, p: P(a + 0.2, 0.8, L) });
    B.arrow(ctx, [[d.x + 28, TR.iconY + 74], [d.x + 28, d.y - 4]], { p: P(a + 0.3, 0.3, L), w: 2.2, head: 12, seed: 7036 + k, wob: 0 });
  });
  // pretraining: plain text, predict the next token; labels = the same tokens, one step ahead (example cells)
  const ks = P(T.token5 - 0.3, 0.8, L), sy = pre.y + 300;
  if (ks > 0) {
    knock(ctx, pre.x + 40, sy, 360, 96, C01(ks * 3));
    for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) {
      const cx0 = pre.x + 50 + (i + r) * 74, cy0 = sy + 8 + r * 46, k = C01(ks * 2.2 - (r * 4 + i) * 0.1);
      if (k > 0) { B.box(ctx, cx0, cy0, 64, 36, { p: k, w: 2, construct: false, seed: 7040 + r * 4 + i, tip: false }); B.letter(ctx, `t${i + 1 + r}`, cx0 + 32, cy0 + 27, { size: 24, font: 'mono', color: r ? INK.line : INK.dim, align: 'center', p: C01(k * 2 - 1) }); }
    }
    B.letter(ctx, 'labels', pre.x + 52, sy + 46 + 30, { size: 22, color: INK.dim, p: C01(ks * 2 - 1.2) });
  }
  letterLines(ctx, ['read text ·', 'predict the next token'], pre.x + 50, pre.y + 432, 36, { size: 36 }, P(T.predict - 0.45, 1.0, L));
  // sft (moves onto the pretraining doc on "same"; its lettering stays behind as it leaves)
  trainDoc(ctx, { ...sft, x: sx }, P(T.stage - 0.05, 0.8, L), P(T.sft + 0.1, 1.2, L) * sA, { seed: 7060, rows: [sft.y + 120, 24, 11] });
  letterLines(ctx, ['conversations ·', 'answer like an assistant'], sx + 50, sft.y + 432, 36, { size: 36, alpha: sA }, P(T.assistant - 0.9, 1.0, L));
  const pr = P(T.same + 0.7, 0.45, L);
  [pre.y, pre.y + pre.h].forEach((yy, i) => B.projection(ctx, sft.x, yy, pre.x + pre.w + 6, yy, { p: pr, seed: 7070 + i, alpha: 0.8 }));
  // the weights files and the arrow from pretrain's weights into sft
  const pth = (x, p, s) => miniDoc(ctx, x, TR.pthY, TR.pthW, TR.pthH, p, { fold: 26, seed: s, rows: [[48, 50], [70, 70], [92, 40]] });
  pth(pre.x, P(T.stage + 0.15, 0.5, L), 7080); pth(sft.x, P(T.stage + 0.35, 0.5, L), 7083);
  B.letter(ctx, D.trainers.main[0].out, pre.x, TR.pthY + TR.pthH + 44, { size: 35, font: 'mono', color: INK.cyan, p: P(T.token5 + 0.4, 0.6, L) });
  B.letter(ctx, D.trainers.main[1].out, sft.x, TR.pthY + TR.pthH + 44, { size: 35, font: 'mono', color: INK.cyan, p: P(T.assistant + 0.2, 0.6, L) });
  const ghost = 1 - 0.7 * B.smooth(B.prog(t, T.same + 0.3, 0.6));
  B.arrow(ctx, route([[pre.x + TR.pthW + 6, 3004], [4810, 3004], [4810, 2800], [sft.x - 6, 2800]], 30), { p: P(T.stage + 0.3, 0.7, IO), w: 2.6, head: 18, seed: 7090, alpha: ghost });
  B.letter(ctx, 'from: pretrain', pre.x + TR.pthW + 40, 2990, { size: 36, p: P(T.sft + 1.6, 0.6, L), alpha: ghost });

  // the loop doesn't change: a brace along train_epoch() (lines 24-71)
  const y24 = lineY(24), y71 = lineY(71), bt = B.brace(ctx, pre.x - 10, y24, y71, { p: P(T.loop - 0.2, 0.45, IO), dir: -1, seed: 7100 });
  const lx = bt[0] - 10;
  B.letter(ctx, 'same loop', lx, bt[1] - 8, { size: 40, align: 'right', p: P(T.loop, 0.45, L) });
  letterLines(ctx, ['train_epoch()', 'lines 24-71'], lx - B.measure(ctx, 'train_epoch()', { size: 34, font: 'mono' }), bt[1] + 34, 38, { size: 34, font: 'mono', color: INK.cyan }, P(T.loop + 0.3, 0.7, L));
  B.letter(ctx, ':67 · formatting', lx, bt[1] + 114, { size: 34, font: 'mono', color: INK.dim, align: 'right', p: P(T.loop + 0.9, 0.6, L) });
  // 13 of 166 lines differ: pencil ticks at their real heights, on the left edge
  DIFF_LINES.forEach((n, i) => mark(ctx, [[pre.x + 8, lineY(n)], [pre.x + 40, lineY(n) + 1]], { p: P(T.changes - 0.2 + i * 0.06, 0.25, L), w: 5, seed: 7110 + i }, 0));
  markNote(ctx, `${D.counts.diffLines} of ${D.counts.trainerLines.pretrain} lines differ`, pre.x - 50, 2790, { size: 34, align: 'right', p: P(T.changes + 0.3, 0.7, L) }, 0);
  B.letter(ctx, `diff at ${D.sha7}`, pre.x - 50, 2836, { size: 35, font: 'mono', color: INK.cyan, align: 'right', p: P(T.changes + 0.8, 0.5, L) });

  // what changes, row by row (D.diff, pretraining → sft)
  const tb = TR.table;
  B.letter(ctx, 'what changes · pretraining → sft', tb.x, tb.y + 28, { size: 35, color: INK.dim, tracking: 3, p: P(T.changes + 0.1, 0.6, L) });
  B.line(ctx, tb.x, tb.y + 44, tb.x + 1280, tb.y + 44, { p: P(T.changes + 0.2, 0.5, L), w: 1.6, color: INK.soft, wob: 0.3, seed: 7130, tip: false });
  [T.data, T.weights, T.settings, T.replies - 0.45].forEach((a, i) => B.letter(ctx, TABLE[i], tb.x, tb.y + 92 + i * tb.lh, { size: 35, font: 'mono', p: P(a - 0.15, 0.8, L) }));
  // which tokens count: one conversation as cells (example words), user cells ignored, assistant cells counted
  const st = TR.strip, cwid = (s) => B.measure(ctx, s, { size: 30, font: 'mono' }) + 22;
  let cx = st.x; const spans = [];
  STRIP.forEach(([role, words, counts], g) => {
    const x0 = cx, a = T.s16 + 3.6 + g * 0.35;
    B.letter(ctx, role, x0, st.y, { size: 36, p: P(a, 0.4, L) });
    words.forEach((wd, i) => {
      const w = cwid(wd), k = P(a + 0.15 + i * 0.07, 0.35, L);
      if (!counts) B.hatch(ctx, cx, st.y + 16, w, 52, { p: k, gap: 12, alpha: 0.6 });
      B.box(ctx, cx, st.y + 16, w, 52, { p: k, w: 2, construct: false, seed: 7140 + g * 10 + i, tip: false, color: counts ? INK.line : INK.dim });
      B.letter(ctx, wd, cx + 11, st.y + 52, { size: 30, font: 'mono', color: counts ? INK.line : INK.dim, p: C01(k * 2 - 1) });
      cx += w + 6;
    });
    spans.push([x0, cx - 6]); cx += 34;
  });
  B.letter(ctx, '-100 · ignored', spans[0][0], st.y + 118, { size: 36, color: INK.dim, p: P(T.s16 + 4.4, 0.5, L) });
  B.letter(ctx, 'counted', spans[1][0], st.y + 118, { size: 36, p: P(T.replies + 0.25, 0.4, L) });
  mark(ctx, [[spans[1][0] - 4, st.y + 82], [(spans[1][0] + spans[1][1]) / 2, st.y + 85], [spans[1][1] + 6, st.y + 79]], { p: P(T.loss - 0.1, 0.5, IO), w: 6, seed: 7160 }, 0);
  const ew = B.letter(ctx, 'example ·', st.x, st.y + 164, { size: 35, color: INK.dim, p: P(T.replies + 0.5, 0.4, L) });
  B.letter(ctx, 'dataset/lm_dataset.py:68, :91-107', st.x + ew + 14, st.y + 164, { size: 35, font: 'mono', color: INK.cyan, p: P(T.replies + 0.7, 0.6, L) });

  // later stages: six optional scripts, one brace, one arrow from full_sft
  const op = TR.opt, opt = D.trainers.optional;
  B.letter(ctx, D.trainers.optionalNote, op.x, op.y, { size: 36, p: P(T.later + 0.35, 0.8, L) });
  opt.forEach((name, i) => {
    const col = Math.floor(i / 3), row = i % 3, x = op.x + col * op.col2, y = op.y + 54 + row * op.lh;
    B.letter(ctx, name, x, y, { size: 35, font: 'mono', color: INK.cyan, p: P(T.later - 0.05 + i * 0.12, 0.45, L) });
    if (['train_dpo.py', 'train_ppo.py', 'train_grpo.py', 'train_agent.py'].includes(name)) B.line(ctx, x, y + 10, x + B.measure(ctx, name, { size: 35, font: 'mono' }), y + 10, { p: P(T.reinforcement - 0.1 + i * 0.08, 0.4, IO), w: 2.2, color: INK.soft, wob: 0.3, seed: 7170 + i, tip: false });
  });
  const ob = B.brace(ctx, op.x - 24, op.y + 22, op.y + 54 + 2 * op.lh + 12, { p: P(T.later + 0.55, 0.45, IO), dir: -1, seed: 7180 });
  B.arrow(ctx, [[sft.x + TR.pthW + 6, TR.pthY + 80], [ob[0] - 6, ob[1]]], { p: P(T.later + 0.85, 0.45, IO), w: 2.6, head: 16, seed: 7181, wob: 0.2 });
}

// ── the footnote: the model class sits on a transformers base ───────────────────────────────────────────────────────────
function drawFoot(ctx, t, T, P) {
  const [x, y, w, h] = MOE.foot, head = D.code.head.text.split('\n')[0], cut = head.indexOf(' GenerationMixin');
  B.box(ctx, x, y, w, h, { p: P(T.footnote - 0.1, 0.5, L), w: 2.4, construct: false, seed: 7200, fill: 'rgba(8,38,74,0.55)' });
  letterLines(ctx, [head.slice(0, cut), '    ' + head.slice(cut + 1)], x + 22, y + 46, 40, { size: 30, font: 'mono' }, P(T.footnote + 0.25, 1.0, L));
  B.letter(ctx, 'transformers base · model_minimind.py:4, :239', x + 22, y + 142, { size: 30, font: 'mono', color: INK.cyan, p: P(T.footnote + 1.4, 0.8, L) });
  B.letter(ctx, 'loads in the usual tools', x + 22, y + 194, { size: 36, p: P(T.loads - 0.35, 0.6, L) });
}

export default {
  async setup() {},

  draw(ctx, t, env) {
    const c = B.cues(env), end = env.dur, T = times(c);
    const P = (a, d, fn = B.ease.out) => B.ep(t, a, d, fn);
    const tPull = Math.min(T.loads, end - 2.6);
    const k = (o, dx = 0, dy = 0, dz = 1) => ({ x: o.x + dx, y: o.y + dy, zoom: o.zoom * dz });
    let cam = B.camera(t, [
      { t: 0, ...HAND }, { t: 0.15, ...HAND },
      { t: 1.6, ...CAM.stackTop },                                                    // down to Fig. 5: its title and construction
      { t: T.s2 - 0.15, ...k(CAM.stackTop, 6, 30, 1.01), ease: 'smooth' },
      { t: T.s2 + 1.0, ...CAM.stackLow },                                             // the bottom: text → tokens → vectors
      { t: T.s3 - 0.1, ...k(CAM.stackLow, 4, 4, 1.004), ease: 'smooth' },
      { t: T.s3 + 1.1, x: 2960, y: 1900, zoom: 0.6 },                                 // eight bricks build
      { t: T.open2 + 0.25, x: 2966, y: 1894, zoom: 0.604, ease: 'smooth' },
      { t: T.open2 + 1.55, ...CAM.section },                                          // section A–A
      { t: T.s8 + 0.05, ...k(CAM.section, 30, 6, 1.02), ease: 'smooth' },
      { t: T.s8 + 1.25, ...CAM.code },                                                // the nine lines
      { t: T.s9 + 0.05, ...k(CAM.code, 8, 4, 1.006), ease: 'smooth' },
      { t: T.s9 + 1.2, ...CAM.moe },                                                  // detail B
      { t: T.s10 - 0.2, ...k(CAM.moe, 6, 4, 1.006), ease: 'smooth' },
      { t: T.s10 + 1.1, ...CAM.top },                                                 // back to the top of the stack
      { t: T.nextTok + 0.8, ...k(CAM.top, 4, 6, 1.004), ease: 'smooth' },
      { t: T.nextTok + 1.7, ...CAM.params },                                          // the dimension and the parts list
      { t: T.nextTok + 2.55, ...k(CAM.params, 4, 4, 1.004), ease: 'smooth' },
      { t: T.nextTok + 3.8, ...CAM.train },                                               // Fig. 6
      { t: T.s16, ...k(CAM.train, 20, 4, 1.012), ease: 'smooth' },
      { t: T.s17 + 0.5, ...k(CAM.train, 30, 40, 1.01), ease: 'smooth' },
      { t: T.s18 + 0.05, ...k(CAM.train, 34, 44, 1.012), ease: 'smooth' },
      { t: T.s18 + 1.2, ...CAM.foot },                                                // the footnote
      { t: tPull, ...k(CAM.foot, 8, 4, 1.01), ease: 'smooth' },
      { t: tPull + 1.6, x: SHEET.w / 2, y: SHEET.h / 2, zoom: PULL, ease: 'smooth' }, // the whole sheet B
      { t: end, x: SHEET.w / 2 + 4, y: SHEET.h / 2, zoom: PULL * 1.004, ease: 'smooth' },
    ]);
    for (const [a, d] of [[T.s10 - 0.2, 1.3]]) { const u = B.prog(t, a, d); if (u > 0 && u < 1) cam = { ...cam, zoom: cam.zoom * (1 - 0.25 * Math.sin(Math.PI * B.smooth(u))) }; }   // a hop on the long move

    B.paper(ctx, cam, { sheet: SHEET });
    B.view(ctx, cam, () => {
      B.frame(ctx, SHEET, { p: P(tPull + 0.1, 1.5, L) });
      drawIdeaLayer(ctx, t, null, { done: true, settle: { seat: 1, scale: 1, gen: B.ep(t, 0.4, 0.9, L) } });
      drawStack(ctx, t, T, P);
      drawCut(ctx, t, T, P, B.ep(t, T.s8, 0.8, L));
      drawSection(ctx, t, T, P, B.ep(t, T.s8 + 0.3, 0.8, L));
      drawCode(ctx, t, T, P, B.ep(t, T.s9 + 0.4, 0.8, L));
      drawMoe(ctx, t, T, P);
      drawTop(ctx, t, T, P);
      drawParams(ctx, t, T, P);
      drawTrain(ctx, t, T, P);
      drawFoot(ctx, t, T, P);
      const TB = R.titleBlock.r;
      B.titleBlock(ctx, TB[0] - 50, TB[1], TB[2] + 80, D.titleBlock(D.sheets.B.n, D.sheets.B.title), { p: P(tPull + 0.5, 1.2, L), rowH: 80 });
    });

    sources(ctx, t, [
      [1.6, T.s2 + 0.1, D.srcTag('model/model_minimind.py')],
      [T.s2 + 0.2, T.s3 + 0.1, D.srcTag('model/tokenizer.json · model/model_minimind.py:18, :206')],
      [T.s3 + 0.2, T.open2 + 0.4, D.srcTag('model/model_minimind.py:12, :183-199, :208')],
      [T.open2 + 0.5, T.s6, D.srcTag('model/model_minimind.py:22-23, :80-84, :99')],
      [T.s6 + 0.05, T.s7, D.srcTag('model/model_minimind.py:26, :136-146')],
      [T.s7 + 0.05, T.s8 + 0.3, D.srcTag('model/model_minimind.py:50-60, :186-198')],
      [T.s8 + 0.4, T.s9 + 0.2, D.code.block.src],
      [T.s9 + 0.3, T.s10 + 0.2, D.srcTag('model/model_minimind.py:41-42, :148-160, :189 · README_en.md:610')],
      [T.s10 + 0.3, T.nextTok + 2.8, D.srcTag('model/model_minimind.py:246-247 · parameters computed at 96de892')],
      [T.nextTok + 2.9, T.s12 + 0.2, D.srcTag('trainer/ · README_en.md:403')],
      [T.s12 + 0.3, T.s13, D.srcTag('trainer/train_pretrain.py:95 · dataset/lm_dataset.py:56-57 · model_minimind.py:255-257')],
      [T.s13 + 0.1, T.s14, D.srcTag('trainer/train_full_sft.py:96 · README_en.md:736')],
      [T.s14 + 0.1, T.s16 + 3.5, D.srcTag('diff trainer/train_pretrain.py trainer/train_full_sft.py · computed')],
      [T.s16 + 3.6, T.s17, D.code.labelsSft.src],
      [T.s17 + 0.1, T.s18, D.srcTag('trainer/ · README_en.md:764, :920')],
      [T.s18 + 0.1, tPull + 0.35, D.srcTag('model/model_minimind.py:4, :239')],
    ]);
    B.finish(ctx, t, { dur: end });
  },
};
