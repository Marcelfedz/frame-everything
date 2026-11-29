// Private helpers for 05-use and 06-verdict (kajisho5/ffmpeg-skill, style phosphor). Same author, both segments.
// Pure drawing: every function is a function of t, nothing persists between frames.
import * as T from '/engine/styles/phosphor.js';
import { D } from './_data.js';
import { flash } from './_01-hook-parts.js';

// Not in _data.js: SKILL.md:84, verbatim with the backticks stripped (the sentence ends in ':' before the example).
export const NUMBERS_LINE = 'Numbers come from --json or a probe';
// Not in _data.js: README.md:623-624 (D.readme.noTracking) split into two screen lines at the comma, verbatim.
export const NO_TRACKING = ['fit.py --fit crop keeps one fixed window, centred unless you pass --crop-x and --crop-y,', 'and nothing follows a face or a subject.'];

/** first word matching `match` at or after t0 (so a repeated word cues its later use); fb when none */
export function at(c, match, t0 = 0, fb = null) {
  const m = String(match).toLowerCase().replace(/[^a-z0-9]/g, '');
  for (const s of c.list) for (const w of s.words) if (w.start >= t0 - 1e-6 && String(w.w).toLowerCase().replace(/[^a-z0-9]/g, '') === m) return w.start;
  return fb;
}

/** centre column for a string on the grid (scale 1 or 2) */
export const cx = (S, str, scale = 1) => Math.floor((S.cols - str.length * scale) / 2);

/** screen px → fractional cell for T.path (which goes through cell centres) */
const pc = (S, x, y) => [(x - S.x0) / S.cw - 0.5, (y - S.y0) / S.ch - 0.5];
/** a rectangle in screen px, drawn as a box-drawing line that reveals itself clockwise (p) */
export function rectPx(S, x0, y0, x1, y1, o = {}) {
  T.path(S, [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]].map(([x, y]) => pc(S, x, y)), o);
}

// ── the crop diagram: a 16:9 frame of block glyphs and its 9:16 window (README.md:465,560-561) ─────────
let BB = null;
const metrics = (S) => {
  if (!BB) { const g = S.g; g.save(); g.font = `500 ${S.size}px ${T.FONT.mono}`; const m = g.measureText('█'); BB = { asc: m.actualBoundingBoxAscent, h: m.actualBoundingBoxAscent + m.actualBoundingBoxDescent, adv: m.width }; g.restore(); }
  return BB;
};
const inkOf = (S, k) => (k === 'bright' ? S.col.bright : k === 'dim' ? S.col.dim : k === 'faint' ? S.col.faint : k === 'bg' ? S.col.bg : S.col.fg);

/**
 * the picture inside the frame (schematic, no figures): a sky, a horizon of low hills, and a sun disc left of
 * centre, so the centred 9:16 window cuts it in half and an off-centre window can keep it. aspect = w / h.
 */
const SUN = { u: 0.3, v: 0.33, r: 0.165 };
function texel(u, v, i, j, ny, aspect) {
  const d = Math.hypot((u - SUN.u) * aspect, v - SUN.v);
  if (d < SUN.r - 0.035) return ['█', 'bright'];
  if (d < SUN.r) return ['▓', 'bright'];
  const hz = 0.67 + 0.045 * Math.sin(u * 5.2 + 2.4) + 0.02 * Math.sin(u * 13 + 1);    // low rolling hills, no dip under the sun
  if (v < hz) return ['░', 'dim'];
  if (v < hz + 1 / ny) return ['▓', 'fg'];
  return T.hash(i * 7.13 + j * 31.7) > 0.7 ? ['▓', 'dim'] : ['▒', 'fg'];
}

/**
 * cropDiagram(S, box, o) — box = { x, y, w, h } in screen px (16:9).
 * o: p (frame draw-in), reveal (0…1 texture rows, top-down), win (window centre, fraction of the frame width),
 *    winP (window outline draw-in), flash (0…1 inverse fill on the window), discard (0…1: the sides turn to
 *    faint ░ from the outside in), ghost (0…1 dashed outline left at the centred window), nx (texture columns).
 */
export function cropDiagram(S, box, o = {}) {
  const { x, y, w, h } = box, p = o.p ?? 1; if (p <= 0) return;
  const frac = D.layout.crop.windowFrac, win = o.win ?? 0.5, L = win - frac / 2, R = win + frac / 2;
  const nx = o.nx ?? 64, ny = Math.max(4, Math.round(nx * (h / w) * 0.41)), cw = w / nx, chh = h / ny;   // terminal-cell aspect
  const B = metrics(S), g = S.g, reveal = o.reveal ?? 1, disc = o.discard ?? 0, fl = o.flash ?? 0;
  const L0 = 0.5 - frac / 2, R0 = 0.5 + frac / 2;
  // inverse video on the window: amber behind, glyphs in screen black
  if (fl > 0) { g.save(); g.globalAlpha = 0.92 * fl; g.fillStyle = S.col.fg; g.fillRect(x + L * w, y, frac * w, h); g.restore(); }
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  g.translate(x, y); g.scale(cw / B.adv, chh / B.h); g.font = `500 ${S.size}px ${T.FONT.mono}`; g.textBaseline = 'alphabetic';
  for (let j = 0; j < ny; j++) {
    const ra = T.clamp(reveal * (ny + 2) - j); if (ra <= 0) continue;
    const v = (j + 0.5) / ny;
    for (let i = 0; i < nx; i++) {
      const u = (i + 0.5) / nx, [chr, tone] = texel(u, v, i, j, ny, w / h);
      const ins = T.clamp(Math.min(u - L, R - u) * nx + 0.5);                  // 1 inside the window, soft over one cell
      const need = u < L0 ? u / L0 : u > R0 ? (1 - u) / (1 - R0) : 1;          // outside-in order of the sweep
      const sweep = T.clamp((disc * 1.25 - need) / 0.25);
      const f = (1 - ins) * sweep, k = fl * ins;
      const X = i * B.adv, Y = j * B.h + B.asc;
      const a0 = ra * (1 - f);
      if (a0 > 0.01) {
        if (k < 0.99) { g.globalAlpha = a0 * (1 - k); g.fillStyle = inkOf(S, tone); g.fillText(chr, X, Y); }
        if (k > 0.01) { g.globalAlpha = a0 * k * 0.55; g.fillStyle = S.col.bg; g.fillText(chr, X, Y); }
      }
      if (f > 0.01) { g.globalAlpha = ra * f; g.fillStyle = S.col.faint; g.fillText('░', X, Y); }
    }
  }
  g.restore();
  // the frame, then the window (a little taller than the frame, like crop marks over the picture)
  rectPx(S, x, y, x + w, y + h, { p, tone: 'fg', lw: 2.6 });
  const gh = o.ghost ?? 0, pad = Math.max(6, h * 0.016);
  if (gh > 0) rectPx(S, x + L0 * w, y - pad, x + R0 * w, y + h + pad, { tone: 'dim', lw: 2, dash: [10, 8], alpha: gh });
  const wp = o.winP ?? 1;
  if (wp > 0) rectPx(S, x + L * w, y - pad, x + R * w, y + h + pad, { p: wp, tone: 'bright', lw: 3.4 });
}

// use's warning and verdict's first frame. Smaller than D.layout.crop.big so README.md:623-624 fits on rows 0–1
// above it and README.md:465 on row 17.3 below it.
export const BIG = { x: 416, y: 214, w: 1088, h: 612 };

/** the use segment's last screen: the big crop diagram, the warning, no tracking, the window moved (--crop-x, example) */
export function warnScreen(S, t, k) {
  const move = T.ease.inOut(T.prog(t, k.tPicks, 0.8)), win = T.lerp(0.5, 0.3, move);
  cropDiagram(S, BIG, {
    p: T.ep(t, k.tFrame, 0.6, T.ease.inOut), reveal: T.prog(t, k.tFrame + 0.25, 0.55), win,
    winP: T.ep(t, k.tFrame + 0.55, 0.5, T.ease.inOut), flash: flash(t, k.tCrop) ? 1 - T.smooth(T.prog(t, k.tCrop + 0.5, 0.2)) : 0,
    discard: T.prog(t, k.tThrows, 1.1), ghost: T.smooth(T.prog(t, k.tPicks + 0.15, 0.4)), nx: 62,
  });
  // README.md:465 under the frame, the payoff of the shot
  const warn = D.readme.cropWarn;
  T.text(S, cx(S, warn), 17.3, warn, { tone: 'bright', n: T.typed(t, k.tThrows + 0.2, 45) });
  // README.md:623-624 above the frame, on "faces"
  NO_TRACKING.forEach((s, i) => T.text(S, cx(S, s), i, s, { tone: 'dim', n: T.typed(t, k.tFaces + i * 0.5, 110) }));
  // the move is an example of --crop-x: a faint tag sitting over the moved window
  const tag = 'example: --crop-x', ta = T.smooth(T.prog(t, k.tPicks + 0.55, 0.3));
  if (ta > 0) {
    const wx = BIG.x + win * BIG.w, col = Math.round((wx - S.x0) / S.cw - tag.length / 2), p0 = T.xy(S, col, 3.2);
    S.g.save(); S.g.globalAlpha = ta; S.g.fillStyle = S.col.bg; S.g.fillRect(p0.x - 8, p0.y + 4, tag.length * S.cw + 16, S.ch - 8); S.g.restore();
    T.text(S, col, 3.2, tag, { tone: 'faint', alpha: ta, weight: 700 });
  }
}

/** the README result line and the SKILL.md report lines, wrapped to fit a box (hanging indent) */
export function wrapReport(line, max, indent = 7) {
  if (line.length <= max) return [line];
  const cut = line.lastIndexOf(' -> ', max);
  return [line.slice(0, cut), ' '.repeat(indent) + line.slice(cut + 1)];
}

/**
 * keyPresses(ctx, cam, t, t0, cps, stream, k) — the room's keyboard picks up a little light under each character
 * as it types (same letter → same key, spaces on a long bar in the front row). Room coordinates through cam.
 */
export function keyPresses(ctx, cam, t, t0, cps, stream, k = 1) {
  const n = Math.floor((t - t0) * cps); if (n < 0 || k <= 0) return;
  ctx.save(); ctx.translate(T.W / 2, T.H / 2); ctx.scale(cam.zoom, cam.zoom); ctx.translate(-cam.x, -cam.y);
  for (let i = Math.max(0, n - 8); i <= Math.min(n, stream.length - 1); i++) {
    const age = t - (t0 + i / cps); if (age < 0 || age > 0.3) continue;
    const a = T.smooth(age / 0.035) * (1 - T.smooth((age - 0.04) / 0.24)) * k;
    const code = stream.charCodeAt(i);
    let x, y, wk;
    if (stream[i] === ' ') { wk = 300; x = 960 - wk / 2; y = 1564 + 3 * 36; }
    else { const r = code % 3, wv = 700 + r * 18, col = (code * 7 + r * 3) % 15; wk = 70; x = 960 - wv + col * 90 + 8; y = 1564 + r * 36; }
    const g = ctx.createRadialGradient(x + wk / 2, y + 2, 4, x + wk / 2, y + 2, 60 + wk * 0.25);
    g.addColorStop(0, 'rgba(255,180,90,0.32)'); g.addColorStop(1, 'rgba(255,170,70,0)');
    ctx.globalAlpha = a; ctx.fillStyle = g; ctx.fillRect(x - 70, y - 80, wk + 140, 160);
    ctx.fillStyle = 'rgba(255,214,150,0.75)'; ctx.fillRect(x, y - 1, wk, 6);
  }
  ctx.restore();
}
