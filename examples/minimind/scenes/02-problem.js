// 02-problem — minimind · style blueprint · sheet A (general arrangement), bottom row.
// Starts on hook's last frame (everything hook drew, complete), pans down to Fig. 2 the usual way: a dozen greeked lines
// (example) → the housing `transformers / trl / peft` with the README's four ports on its left face; the README lettered
// under it; the pencil stamp INTERNALS NOT SHOWN; a layer, a loss and a training step drawn inside in hidden lines.
// Then Fig. 3 the big ones: a personal GPU (example) beside the model slab that doesn't fit the sheet (break lines both
// ends, its dimension running out through them), a small LoRA patch clamped on top, a phone with the README's ending.
// Ends on the pull-out of the whole sheet A: frame, general note `internals not shown.`, title block.
import * as B from '/engine/styles/blueprint.js';
import { D } from './_data.js';
import { SHEET, PULL, HAND, drawHookLayer, drawBrick, callout2, ring, rrect, knock, wrap, letterLines } from './_sheetA.js';
const { INK } = B;
const IO = B.ease.inOut, L = B.ease.linear;
const C01 = B.clamp;

// ── geometry (sheet px) ──
const DOC = { x: 290, y: 1440, w: 300, h: 460 };                    // the dozen lines (example), 12 greeked rows
const HOUS = { x: 1100, y: 1450, band: 90 };                         // D.obj.housing 900 × 600, wall 60
const ARROW_Y = 1750, PORTS_Y = [1610, 1680, 1820, 1890];
const PORTS = ['load model', 'load dataset', 'inference', 'reinforcement learning'];   // README_en.md:112, its own four
const STAMP = { cx: 1550, cy: 1676, rot: -0.04 };
const HID = { brick: [1180, 1884, 0.22], loss: [1462, 1832, 176, 80], loop: [1810, 1872, 36], labelY: 1976 };
const Q = { x: 290, y: 2140, w: 2070, lh: 48, size: 32 };            // the README under the housing
const GPU = { x: 2650, y: 1460 };                                    // D.obj.gpu 620 × 240 (example)
const SLAB = { x: 2860, y: 1900 };                                   // D.obj.slab 2000 × 180, break lines both ends
const DIMY = 2160, DIMX = [2440, 5010], FAR = [2420, 5090];   // the slab's edges run out to FAR before the breaks cut them
const PATCH = { x: 4120, y: 1840, w: 400, h: 60 };
const PHONE = { x: 4680, y: 1360 };
const NQ = { x: 4630, y: 1440, lh: 48, size: 34 };                   // the README's ending, right-aligned beside the phone
const NEWTON_END = ['“…interesting, but not quite the original goal', 'of understanding the essence of physics.”'];
const SRC110 = 'README_en.md:110';

const CAM = {
  usual: { x: 1210, y: 1835, zoom: 0.85 }, quote: { x: 1260, y: 1880, zoom: 0.83 }, inside: { x: 1268, y: 1815, zoom: 0.85 },
  big: { x: 3750, y: 1885, zoom: 0.78 }, patch: { x: 3770, y: 1885, zoom: 0.79 }, phone: { x: 3780, y: 1872, zoom: 0.8 },
};

let QL = null;   // wrapped README lines (built in setup)

// ── drawings ──
function drawHousing(ctx, p, o = {}) {
  const K = D.obj.housing, { x, y, band } = HOUS, w = K.w, h = K.h, wall = K.wall, seed = 2100;
  if (p <= 0) return;
  B.box(ctx, x, y, w, h, { p: C01(p / 0.5), w: 3.2, seed });
  const pb = C01((p - 0.34) / 0.2);
  B.line(ctx, x, y + band, x + w, y + band, { p: pb, w: 2.4, seed: seed + 1, tip: false, wob: 0.5 });
  B.line(ctx, x + wall, y + band, x + wall, y + h, { p: C01(pb * 1.3 - 0.1), w: 2.4, seed: seed + 2, tip: false, wob: 0.5 });
  B.line(ctx, x + w - wall, y + band, x + w - wall, y + h, { p: C01(pb * 1.3 - 0.3), w: 2.4, seed: seed + 3, tip: false, wob: 0.5 });
  const ph = C01((p - 0.5) / 0.28);
  B.hatch(ctx, x, y + band, wall, h - band, { p: ph, gap: 15, color: INK.dim, w: 1.5 });
  B.hatch(ctx, x + w - wall, y + band, wall, h - band, { p: ph, gap: 15, color: INK.dim, w: 1.5 });
  B.path(ctx, [[x + 12, y + h], [x + 12, y + h + 16], [x + w - 12, y + h + 16], [x + w - 12, y + h]], { p: C01((p - 0.6) / 0.25), w: 2, color: INK.soft, seed: seed + 4, tip: false, bow: 0 });
  B.letter(ctx, K.title, x + w / 2, y + band / 2 + 13, { size: 36, font: 'mono', color: INK.cyan, align: 'center', p: C01((p - 0.72) / 0.28) });
  // the title band re-stroked on 'transformers': an inner rule round the band
  const pr = C01(o.restroke ?? 0);
  if (pr > 0) B.path(ctx, [[x + 9, y + 9], [x + w - 9, y + 9], [x + w - 9, y + band - 9], [x + 9, y + band - 9]], { p: pr, close: true, w: 2, color: INK.line, seed: seed + 9, bow: 0, wob: 0.4 });
}
function drawStamp(ctx, text, pBox, pText) {
  const size = 40, tw = B.measure(ctx, text, { size, tracking: 3 }), w = tw + 60, h = size + 46;
  ctx.save(); ctx.translate(STAMP.cx, STAMP.cy); ctx.rotate(STAMP.rot);
  if (pBox > 0) {
    knock(ctx, -w / 2 + 4, -h / 2 + 4, w - 8, h - 8, C01(pBox * 3));
    B.pencil.path(ctx, [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], { p: pBox, close: true, w: 5.5, seed: 2301, bow: 0 });
    B.pencil.path(ctx, [[-w / 2 + 9, -h / 2 + 9], [w / 2 - 9, -h / 2 + 9], [w / 2 - 9, h / 2 - 9], [-w / 2 + 9, h / 2 - 9]], { p: C01(pBox * 1.4 - 0.4), close: true, w: 2.6, seed: 2305, bow: 0 });
  }
  B.letter(ctx, text, 0, size * 0.36, { size, color: INK.pencil, align: 'center', p: pText, tracking: 3 });
  ctx.restore();
}
function drawGpu(ctx, p) {
  const K = D.obj.gpu, { x, y } = GPU, w = K.w, h = K.h, r = K.fanR, seed = 2600;
  if (p <= 0) return;
  B.box(ctx, x, y, w, h, { p: C01(p / 0.45), w: 3, seed });
  // the bracket on the left edge, taller than the board, with its foot
  B.path(ctx, [[x, y - 22], [x - 30, y - 22], [x - 30, y + h + 26], [x - 6, y + h + 40]], { p: C01((p - 0.25) / 0.3), w: 2.6, seed: seed + 1, bow: 0, tip: false });
  // the edge connector under the board
  const pe = C01((p - 0.4) / 0.25), cx0 = x + 150, cx1 = x + 430;
  B.path(ctx, [[cx0, y + h], [cx0, y + h + 22], [cx1, y + h + 22], [cx1, y + h]], { p: pe, w: 2, color: INK.soft, seed: seed + 2, bow: 0, tip: false });
  for (let i = 0; i < 18; i++) { const fx = cx0 + 10 + i * 15.2, k = C01(pe * 20 - i); if (k > 0) B.line(ctx, fx, y + h + 4, fx, y + h + 18, { p: k, w: 1.2, color: INK.faint, tip: false, wob: 0, seed: seed + 10 + i }); }
  // two fans: rim, hub, seven blades
  [x + 200, x + 440].forEach((fx, j) => {
    const fy = y + h / 2, q = C01((p - 0.35 - j * 0.12) / 0.4);
    B.circle(ctx, fx, fy, r, { p: q, w: 2.6, seed: seed + 40 + j * 9 });
    B.circle(ctx, fx, fy, 16, { p: C01(q * 1.4 - 0.4), mark: false, w: 2, seed: seed + 41 + j * 9, tip: false });
    for (let b = 0; b < 7; b++) {
      const a0 = (b / 7) * Math.PI * 2 + j * 0.3, pts = [];
      for (let k = 0; k <= 8; k++) { const u = k / 8, rr = 20 + u * (r - 26), a = a0 + u * 0.9; pts.push([fx + Math.cos(a) * rr, fy + Math.sin(a) * rr]); }
      B.path(ctx, pts, { p: C01(q * 2 - 1 - b * 0.05), w: 1.4, color: INK.soft, seed: seed + 50 + j * 9 + b, tip: false, bow: 0, wob: 0.2 });
    }
  });
}
/**
 * the slab that doesn't fit: its edges run out from the middle past both frame edges (g), the break lines cut it (b),
 * the overshoot is pulled back to the breaks (r), then the thickness line and thin layer lines inside (texture, th)
 */
function drawSlab(ctx, g, b, r, th) {
  const K = D.obj.slab, { x, y } = SLAB, w = K.w, h = K.h, seed = 2700, x1 = x + w, mx = x + w / 2;
  const o = { w: 3.2, wob: 0.6, bow: 0 };
  [[y, 0], [y + h, 1]].forEach(([ey, k]) => {
    const gk = C01(g * 1.12 - k * 0.12);
    if (r <= 0) {
      B.path(ctx, [[mx, ey], [FAR[0], ey]], { ...o, p: gk, seed: seed + k * 2 });
      B.path(ctx, [[mx, ey], [FAR[1], ey]], { ...o, p: gk, seed: seed + k * 2 + 1 });
    } else {
      B.path(ctx, [[mx, ey], [B.lerp(FAR[0], x, r), ey]], { ...o, p: 1, seed: seed + k * 2, tip: false });
      B.path(ctx, [[mx, ey], [B.lerp(FAR[1], x1, r), ey]], { ...o, p: 1, seed: seed + k * 2 + 1, tip: false });
    }
  });
  const brk = (bx) => { const m = y + h / 2, ov = 38; return [[bx, y - ov], [bx, m - 34], [bx + 24, m - 12], [bx - 24, m + 12], [bx, m + 34], [bx, y + h + ov]]; };
  B.path(ctx, brk(x), { p: b, w: 2.8, seed: seed + 5, bow: 0, wob: 0.4 });
  B.path(ctx, brk(x1), { p: C01(b * 1.15 - 0.15), w: 2.8, seed: seed + 6, bow: 0, wob: 0.4 });
  if (th <= 0) return;
  B.path(ctx, [[x + 10, y + h + 16], [x1 - 10, y + h + 16]], { p: C01(th * 1.6), w: 2, color: INK.soft, seed: seed + 7, tip: false, bow: 0 });
  const n = Math.floor((w - 60) / 20);
  for (let i = 0; i < n; i++) { const lx = x + 30 + i * 20, q = C01(th * (n + 8) - i); if (q > 0) B.line(ctx, lx, y + 14, lx, y + h - 14, { p: q, w: 1.2, color: INK.ghost, tip: false, wob: 0.2, seed: seed + 20 + i }); }
}
function drawPhone(ctx, p) {
  const K = D.obj.phone, { x, y } = PHONE, w = K.w, h = K.h;
  if (p <= 0) return;
  B.path(ctx, rrect(x, y, w, h, 24), { p: C01(p / 0.6), close: true, w: 3, seed: 2801, bow: 0 });
  B.path(ctx, rrect(x + 11, y + 30, w - 22, h - 66, 8), { p: C01((p - 0.45) / 0.4), close: true, w: 1.8, color: INK.soft, seed: 2802, bow: 0, tip: false });
  B.line(ctx, x + w / 2 - 18, y + 16, x + w / 2 + 18, y + 16, { p: C01((p - 0.75) / 0.2), w: 3, color: INK.soft, tip: false, wob: 0, seed: 2803 });
}

export default {
  async setup() {
    const cv = new OffscreenCanvas(8, 8), cx = cv.getContext('2d'), o = { size: Q.size, font: 'mono', upper: false };
    QL = { dozen: wrap(cx, D.ex.dozen.text, Q.w, o), conv: wrap(cx, D.ex.convenient.text, Q.w, o) };
  },

  draw(ctx, t, env) {
    const c = B.cues(env), end = env.dur, w = (s, n, fb) => c.word(s, n) ?? fb;
    const T = {
      framework: w('framework', 1, 1.4), dozen: w('dozen', 1, 2.38), loads1: w('loads', 1, 3.41), loads2: w('loads', 2, 4.18), trains: w('trains', 1, 4.96),
      s1: c.s(1), readme1: w('readme', 1, 5.99), transformers: w('transformers', 1, 8.01), convenient: w('convenient', 1, 9.61), underneath: w('underneath', 1, 12.04),
      s2: c.s(2), layer: w('layer', 1, 13.75), loss: w('loss', 1, 14.19), training: w('training', 1, 14.67), step: w('step', 1, 15.11),
      s3: c.s(3), big: w('big', 1, 16.99), s4: c.s(4), models: w('models', 1, 17.59), billions: w('billions', 1, 19.3), parameters: w('parameters', 1, 19.95),
      hard1: w('hard', 1, 20.75), hard2: w('hard', 2, 23.27),
      s5: c.s(5), finetuning: w('finetuning', 1, 26.7), s6: c.s(6), smartphone: w('smartphone', 1, 30.73), physics: w('physics', 1, 33.09),
    };
    const tPull = T.physics - 0.6;
    const cam = B.camera(t, [
      { t: 0, ...HAND },                                                                  // = hook's last frame
      { t: 0.12, ...HAND },
      { t: 1.45, ...CAM.usual },                                                          // down to Fig. 2
      { t: T.s1, x: CAM.usual.x + 6, y: CAM.usual.y + 6, zoom: CAM.usual.zoom * 1.006, ease: 'smooth' },
      { t: T.s1 + 1.2, ...CAM.quote },                                                    // take in the README under it
      { t: T.s2, x: CAM.quote.x + 6, y: CAM.quote.y - 4, zoom: CAM.quote.zoom * 1.006, ease: 'smooth' },
      { t: T.s2 + 0.95, ...CAM.inside, ease: 'smooth' },                                  // lean into the housing
      { t: T.s3, x: CAM.inside.x + 6, y: CAM.inside.y + 4, zoom: CAM.inside.zoom * 1.006, ease: 'smooth' },
      { t: T.s3 + 1.2, ...CAM.big },                                                      // Fig. 3
      { t: T.s5, x: CAM.big.x + 10, y: CAM.big.y + 4, zoom: CAM.big.zoom * 1.01, ease: 'smooth' },
      { t: T.s5 + 1.1, ...CAM.patch, ease: 'smooth' },
      { t: T.s6, x: CAM.patch.x + 6, y: CAM.patch.y - 4, zoom: CAM.patch.zoom * 1.004, ease: 'smooth' },
      { t: T.s6 + 1.1, ...CAM.phone, ease: 'smooth' },
      { t: tPull, x: CAM.phone.x + 8, y: CAM.phone.y + 4, zoom: CAM.phone.zoom * 1.008, ease: 'smooth' },
      { t: tPull + 1.8, x: SHEET.w / 2, y: SHEET.h / 2, zoom: PULL, ease: 'smooth' },    // the whole sheet
      { t: end, x: SHEET.w / 2 + 6, y: SHEET.h / 2, zoom: PULL * 1.006, ease: 'smooth' },
    ]);
    const ep = (a, d, fn = B.ease.out) => B.ep(t, a, d, fn), lp = (a, d) => B.ep(t, a, d, L);

    B.paper(ctx, cam, { sheet: SHEET });
    B.view(ctx, cam, () => {
      B.frame(ctx, SHEET, { p: ep(tPull + 0.1, 1.6, L) });
      drawHookLayer(ctx, t, c, { done: true });

      // ── Fig. 2 · the usual way ──
      B.letter(ctx, 'fig. 2 · the usual way', DOC.x, 1384, { size: 40, color: INK.dim, p: lp(0.85, 0.7) });
      const rows = B.doc(ctx, DOC.x, DOC.y, DOC.w, DOC.h, { p: lp(T.framework - 0.45, 2.0), rows: D.example.dozenLines.rows, gap: 30, rowColor: INK.dim, rowW: 4, seed: 2001 });
      const r0 = rows[0].y, r1 = rows[rows.length - 1].y;
      B.dim(ctx, [DOC.x, r1 + 12], [DOC.x, r0 - 12], '≈ 12 lines', { off: -44, p: ep(T.dozen + 0.45, 0.9, L), size: 32 });
      B.letter(ctx, 'a dozen lines · example,', DOC.x, DOC.y + DOC.h + 56, { size: 32, color: INK.dim, p: lp(T.dozen + 0.5, 0.6) });
      B.letter(ctx, 'not from this repo', DOC.x, DOC.y + DOC.h + 98, { size: 32, color: INK.dim, p: lp(T.dozen + 0.95, 0.5) });
      B.arrow(ctx, [[DOC.x + DOC.w + 16, ARROW_Y], [HOUS.x - 6, ARROW_Y]], { p: ep(T.loads1 - 0.35, 0.45, IO), w: 2.8, head: 26, seed: 2010 });
      drawHousing(ctx, lp(T.framework - 0.05, 2.1), { restroke: ep(T.transformers - 0.05, 0.6, IO) });
      // the four ports on the left face: the README's own four, the only part you touch
      const tPorts = [T.loads1 + 0.25, T.loads2, T.loads2 + 0.42, T.trains - 0.08];
      PORTS.forEach((s, i) => {
        const py = PORTS_Y[i], k = ep(tPorts[i], 0.25, IO);
        B.line(ctx, HOUS.x - 24, py, HOUS.x + 34, py, { p: k, w: 2.4, seed: 2020 + i, tip: false, wob: 0.3 });
        B.circle(ctx, HOUS.x - 31, py, 7, { p: C01(k * 2 - 1), mark: false, w: 2, seed: 2030 + i, tip: false });
        B.letter(ctx, s, HOUS.x - 50, py + 11, { size: 32, font: 'mono', color: INK.cyan, align: 'right', p: lp(tPorts[i] + 0.05, 0.4) });
      });
      // out comes a trained model: the output arrow, one ring on 'trains'
      const ox = HOUS.x + D.obj.housing.w;
      B.arrow(ctx, [[ox + 16, ARROW_Y], [ox + 196, ARROW_Y]], { p: ep(T.trains - 0.3, 0.35, IO), w: 2.8, head: 26, seed: 2040 });
      { const age = t - (T.trains + 0.08); if (age > 0 && age < 0.95) ring(ctx, ox + 196, ARROW_Y, 18 + (age / 0.95) * 70, (1 - age / 0.95) * 0.85); }

      // the README, lettered under the housing
      const qo = { size: Q.size, font: 'mono', color: INK.cyan, upper: false };
      letterLines(ctx, QL.dozen, Q.x, Q.y, Q.lh, qo, lp(T.readme1 + 0.05, 1.7));
      letterLines(ctx, QL.conv, Q.x, Q.y + QL.dozen.length * Q.lh + 14, Q.lh, qo, lp(T.convenient - 0.1, 2.3));
      // the stamp lands on 'underneath' (the orange mark of this shot; it stays on the sheet)
      drawStamp(ctx, D.obj.housing.stamp, ep(T.underneath - 0.06, 0.34, IO), lp(T.underneath + 0.14, 0.42));
      // hidden lines: they exist, the drawing just doesn't show them (our framing; the libraries are open source)
      const hd = { color: INK.dim, dash: [9, 7], w: 2, tip: false };
      drawBrick(ctx, HID.brick[0], HID.brick[1], HID.brick[2], { ...hd, p: ep(T.layer - 0.1, 0.45, L), seed: 2401 });
      B.letter(ctx, 'layer', HID.brick[0] + D.obj.brick.w * HID.brick[2] / 2, HID.labelY, { size: 32, color: INK.dim, align: 'center', p: lp(T.layer + 0.12, 0.3) });
      const [lx, ly, lw, lh] = HID.loss, curve = Array.from({ length: 25 }, (_, i) => { const u = i / 24; return [lx + u * lw, ly + (1 - Math.exp(-4 * u)) / (1 - Math.exp(-4)) * lh]; });
      B.path(ctx, curve, { ...hd, p: ep(T.loss - 0.1, 0.45, L), seed: 2410, bow: 0 });
      B.path(ctx, [[lx - 12, ly - 14], [lx - 12, ly + lh + 12], [lx + lw + 10, ly + lh + 12]], { ...hd, color: INK.faint, p: ep(T.loss - 0.2, 0.4, L), seed: 2411, bow: 0 });
      B.letter(ctx, 'loss', lx + lw / 2, HID.labelY, { size: 32, color: INK.dim, align: 'center', p: lp(T.loss + 0.12, 0.3) });
      const [cx0, cy0, cr] = HID.loop, loop = Array.from({ length: 33 }, (_, i) => { const a = -Math.PI * 0.35 + (i / 32) * Math.PI * 1.75; return [cx0 + Math.cos(a) * cr, cy0 + Math.sin(a) * cr]; });
      B.arrow(ctx, loop, { ...hd, p: ep(T.training - 0.12, 0.5, IO), head: 16, seed: 2420, bow: 0 });
      B.letter(ctx, 'training step', cx0, HID.labelY, { size: 32, color: INK.dim, align: 'center', p: lp(T.step - 0.15, 0.45) });

      // ── Fig. 3 · the big ones ──
      B.letter(ctx, 'fig. 3 · the big ones', 2640, 1384, { size: 40, color: INK.dim, p: lp(T.s3 + 0.45, 0.7) });
      drawGpu(ctx, lp(T.big - 0.15, 1.1));
      B.letter(ctx, D.example.personalGpu, GPU.x, GPU.y + D.obj.gpu.h + 80, { size: 36, color: INK.dim, p: lp(T.big + 0.55, 0.6) });
      // the slab that doesn't fit: edges, break lines, layers
      drawSlab(ctx, ep(T.models - 0.05, 0.85, IO), ep(T.models + 0.7, 0.4, IO), ep(T.models + 1.02, 0.36, IO), lp(T.models + 1.3, 0.9));
      // its dimension runs out through the break lines: no ends on this sheet
      const pd = ep(T.models + 1.2, 0.9, IO), mx = SLAB.x + D.obj.slab.w / 2;
      if (pd > 0) {
        // the dimension line is broken where the view is broken (a small zigzag under each break line)
        const zig = (bx) => [[bx - 22, DIMY], [bx - 8, DIMY - 13], [bx + 8, DIMY + 13], [bx + 22, DIMY]];
        const x0 = SLAB.x, x1 = SLAB.x + D.obj.slab.w;
        B.path(ctx, [[mx, DIMY], ...zig(x0).reverse(), [DIMX[0], DIMY]], { p: pd, w: 2, color: INK.cyan, wob: 0.3, tip: false, bow: 0, seed: 2750 });
        B.path(ctx, [[mx, DIMY], ...zig(x1), [DIMX[1], DIMY]], { p: pd, w: 2, color: INK.cyan, wob: 0.3, tip: false, bow: 0, seed: 2752 });
        const hs = 20 * B.smooth((pd - 0.85) / 0.15);
        B.arrowhead(ctx, DIMX[0], DIMY, Math.PI, { size: hs, color: INK.cyan }); B.arrowhead(ctx, DIMX[1], DIMY, 0, { size: hs, color: INK.cyan });
      }
      B.letter(ctx, D.obj.slab.label, mx, DIMY + 62, { size: 40, color: INK.cyan, align: 'center', p: lp(T.billions - 0.25, 1.0) });
      B.letter(ctx, SRC110, mx, DIMY + 112, { size: 34, font: 'mono', color: INK.cyan, align: 'center', p: lp(T.parameters + 0.25, 0.5) });
      // hard to train, often hard even to run: a callout between the GPU and the slab, its second line on 'hard' (2)
      const hc = callout2(ctx, [[GPU.x + D.obj.gpu.w, 1640], [GPU.x + D.obj.gpu.w + 80, 1782]], 'hard to train on a personal machine', { p: ep(T.hard1 - 0.18, 1.0), dir: 1, size: 36, seed: 2760 });
      if (hc) B.letter(ctx, 'often hard even to run', hc.tx, 1782 + 46, { size: 36, p: lp(T.hard2 - 0.05, 0.7) });
      // most attempts stop here: a small LoRA patch clamped onto the slab's top edge
      const pp = ep(T.finetuning - 0.1, 0.45, IO), P = PATCH;
      B.box(ctx, P.x, P.y, P.w, P.h, { p: pp, construct: false, w: 2.6, seed: 2770, fill: INK.paper });
      [P.x + 26, P.x + P.w - 26].forEach((cx, k) => B.path(ctx, [[cx - 12, P.y + P.h - 14], [cx, P.y + P.h + 34], [cx + 12, P.y + P.h - 14]], { p: ep(T.finetuning + 0.22 + k * 0.08, 0.28, IO), w: 2.2, seed: 2771 + k, bow: 0, tip: false }));
      B.letter(ctx, 'lora · fine-tune', P.x + P.w / 2, P.y + 42, { size: 34, font: 'mono', color: INK.cyan, align: 'center', p: lp(T.finetuning + 0.25, 0.5) });
      callout2(ctx, [[P.x + P.w / 2 + 40, P.y - 2], [P.x + P.w / 2 + 120, 1730]], 'most attempts stop here', { p: ep(T.finetuning + 0.5, 1.0), dir: 1, size: 36, subs: [SRC110], subSize: 34, seed: 2780 });
      // the smartphone, and the README's ending beside it (the name stays in the narration, never on the sheet)
      drawPhone(ctx, ep(T.smartphone - 0.15, 0.7, L));
      const nq = { size: NQ.size, font: 'mono', color: INK.cyan, upper: false, align: 'right' };
      letterLines(ctx, NEWTON_END, NQ.x, NQ.y, NQ.lh, nq, lp(T.smartphone + 0.35, 1.4));
      B.letter(ctx, SRC110, NQ.x, NQ.y + NQ.lh * 2, { size: 34, font: 'mono', color: INK.cyan, align: 'right', upper: false, p: lp(T.smartphone + 1.5, 0.45) });

      // ── the pull-out: general note, title block ──
      const R = D.sheets.A.regions;
      B.letter(ctx, 'general note', R.note.r[0] + 20, R.note.r[1] + 60, { size: 34, color: INK.dim, p: lp(tPull + 0.55, 0.45) });
      B.letter(ctx, D.generalNotes.A, R.note.r[0] + 20, R.note.r[1] + 236, { size: 150, p: lp(tPull + 0.75, 0.95) });
      B.titleBlock(ctx, R.titleBlock.r[0] - 40, R.titleBlock.r[1] + 8, R.titleBlock.r[2] + 60, D.titleBlock(D.sheets.A.n, D.sheets.A.title), { p: ep(tPull + 0.8, 1.2, L), rowH: 94 });
    });

    const fade = (a, b, k = 0.4) => B.smooth(B.prog(t, a, k)) * (1 - B.smooth(B.prog(t, b, k)));
    B.source(ctx, D.ex.convenient.src, { alpha: fade(T.loads1 - 0.3, T.s3 + 0.3) });
    B.source(ctx, D.ex.bigModels.src, { alpha: fade(T.models - 0.1, tPull + 0.3) });   // gone before the pull-out (it would sit on the title block)
    B.finish(ctx, t, { dur: end });
  },
};
