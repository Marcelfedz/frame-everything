// Private helpers for 01-hook and 02-problem (kajisho5/ffmpeg-skill, style phosphor). Same author, both segments.
// Pure drawing on the tube canvas: every function is a function of t, nothing persists between frames.
import * as T from '/engine/styles/phosphor.js';

/** true while t is in [t0, t0 + d) — the ~0.7 s inverse flash on the thing being named */
export const flash = (t, t0, d = 0.7) => t0 != null && t >= t0 && t < t0 + d;

/** top-down clear (the style's transition): rows blank from the top in d seconds, starting at t0 */
export function wipe(S, t, t0, d = 0.25) {
  if (t <= t0) return;
  const k = T.clamp((t - t0) / d) * S.rows;
  S.g.save(); S.g.fillStyle = S.col.bg; S.g.fillRect(0, 0, T.W, T.xy(S, 0, 0).y + k * S.ch); S.g.restore();
}

/** a double-size block cursor for scale-2 lines (2 × 2 cells); blinks like T.cursor unless `on` is forced */
export function cursor2(S, col, row, t, { on, tone = 'fg' } = {}) {
  const vis = on ?? Math.floor(t * 1.9) % 2 === 0; if (!vis) return;
  const p = T.xy(S, col, row); S.g.save(); S.g.fillStyle = tone === 'bright' ? S.col.bright : S.col.fg;
  S.g.fillRect(p.x + 2, p.y + 8, S.cw * 2 - 4, S.ch * 2 - 16); S.g.restore();
}

/**
 * status bar on the last row whose left text changes over time without collapsing the band:
 * steps = [{ t0, left, right }]; the band draws in at steps[0].t0, each new left text types in at 70 cps.
 */
export function statusSteps(S, t, steps) {
  if (!steps.length || t < steps[0].t0) return;
  let cur = steps[0]; for (const s of steps) if (t >= s.t0) cur = s;
  const row = S.rows - 1;
  T.status(S, row, '', cur.right ?? '', { p: T.ep(t, steps[0].t0, 0.5) });
  T.text(S, 1, row, cur.left, { tone: 'fg', n: T.typed(t, cur.t0 + (cur === steps[0] ? 0.2 : 0), 70) });
}

/** a string with one marked substring drawn in its own tone (or inverse); n = characters visible (typing) */
export function marked(S, col, row, str, { n, tone = 'fg', mark, markTone = 'bright', markInverse = false, scale = 1 } = {}) {
  n = Math.min(str.length, n ?? str.length); if (n <= 0) return col;
  const i = mark ? str.indexOf(mark) : -1;
  if (i < 0) return T.text(S, col, row, str, { n, tone, scale });
  T.text(S, col, row, str.slice(0, i), { n: Math.min(n, i), tone, scale });
  if (n > i) T.text(S, col + i * scale, row, mark, { n: Math.min(n - i, mark.length), tone: markTone, inverse: markInverse, scale });
  const j = i + mark.length;
  if (n > j) T.text(S, col + j * scale, row, str.slice(j), { n: n - j, tone, scale });
  return col + n * scale;
}

/** a faint tag sitting on a frame line (knocks the line out behind it, like a box title) */
export function frameTag(S, col, row, str, { n, alpha = 1, tone = 'faint' } = {}) {
  const k = Math.min(str.length, n ?? str.length); if (k <= 0 || alpha <= 0) return;
  const p = T.xy(S, col, row);
  S.g.save(); S.g.globalAlpha = alpha; S.g.fillStyle = S.col.bg; S.g.fillRect(p.x - 2, p.y + 4, k * S.cw + 4, S.ch - 8); S.g.restore();
  T.text(S, col, row, str, { n: k, tone, alpha });
}

// ── hook: the four schematic demo panels (README.md:56-61 commands as titles; drawings are ours) ─────────

/** pixel rectangle inside a box (text area c0+2 … c1-2, half a row clear of the frame lines) */
function inner(S, [c0, r0, c1, r1]) {
  const a = T.xy(S, c0 + 2, r0), b = T.xy(S, c1 - 1, r1);
  return { x0: a.x, x1: b.x, y0: a.cy + S.ch * 0.55, y1: b.cy - S.ch * 0.55 };
}
const ink = (S, k) => (k === 'bright' ? S.col.bright : k === 'dim' ? S.col.dim : k === 'faint' ? S.col.faint : S.col.fg);
let BB = null;
/** a block glyph (░▒▓█▄▀) stretched to its cell's full height, so stacked rows join without the font's seams */
export function cellGlyph(S, col, row, chr, tone = 'fg', alpha = 1) {
  if (alpha <= 0 || chr === ' ') return;
  const g = S.g, font = `500 ${S.size}px ${T.FONT.mono}`;
  if (!BB) { g.save(); g.font = font; const m = g.measureText('█'); g.restore(); BB = { asc: m.actualBoundingBoxAscent, h: m.actualBoundingBoxAscent + m.actualBoundingBoxDescent }; }
  const p = T.xy(S, col, row);
  g.save(); g.globalAlpha = alpha; g.fillStyle = ink(S, tone); g.font = font; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
  g.translate(p.x, p.y); g.scale(1, S.ch / BB.h); g.fillText(chr, 0, BB.asc); g.restore();
}
/** loop phase and a fade that hides the restart: a = 0 at the loop's seam, 1 in between */
function loop(t, t0, P, fin = 0.3, fout = 0.4) {
  const ph = (t - t0) % P;
  return { ph, a: Math.min(T.smooth(ph / fin), 1 - T.smooth((ph - (P - fout)) / fout)) * T.smooth((t - t0) / 0.3) };
}
/** a block cell: one cell wide, height quantised to eighths of a row (▁▂▃▄▅▆▇█ steps), from y0 up or centred */
function blk(S, x, yBottom, eighths, tone, alpha = 1) {
  const h = Math.max(1, Math.round(eighths)) * (S.ch / 8);
  S.g.save(); S.g.globalAlpha = alpha; S.g.fillStyle = ink(S, tone); S.g.fillRect(x + 2, yBottom - h, S.cw - 4, h); S.g.restore();
}

/** silence.py --threshold -35: a waveform with two flat gaps; the gaps close up and the timeline gets shorter */
export function panelSilence(S, box, t, t0) {
  if (t < t0) return;
  const { ph, a } = loop(t, t0, 4.0);
  const close = T.ease.inOut(T.prog(ph, 1.2, 1.1));
  const R = inner(S, box), g = S.g, cw = S.cw, mid = R.y0 + (R.y1 - R.y0) * 0.42;
  const segs = [{ n: 11 }, { gap: 7 }, { n: 9 }, { gap: 6 }, { n: 8 }];
  const full = segs.reduce((s, x) => s + (x.n ?? x.gap), 0) * cw;
  let x = R.x0, idx = 0;
  for (const s of segs) {
    if (s.gap) {
      const wpx = s.gap * cw * (1 - close);
      if (wpx > 2) { g.save(); g.globalAlpha = a; g.fillStyle = S.col.dim; g.fillRect(x + 2, mid - 2, wpx - 4, 4); g.restore(); }
      x += wpx; continue;
    }
    for (let i = 0; i < s.n; i++, idx++) {
      const env = Math.sin(((i + 0.5) / s.n) * Math.PI);                       // each phrase swells and fades
      const q = Math.round(2 + env * (5 + 6 * T.hash(idx * 3.1 + 7)));        // half-height in eighths of a row
      const h = q * (S.ch / 8);
      g.save(); g.globalAlpha = a; g.fillStyle = S.col.fg; g.fillRect(x + 2, mid - h, cw - 4, h * 2); g.restore();
      x += cw;
    }
  }
  // the timeline under it: shrinks with the row; the cut-away length stays as a faint dashed ghost
  const ry = R.y1 - S.ch * 0.25;
  g.save(); g.globalAlpha = a; g.lineWidth = 2.4;
  g.strokeStyle = S.col.faint; g.setLineDash([8, 7]); g.beginPath(); g.moveTo(x, ry); g.lineTo(R.x0 + full, ry); g.stroke();
  g.setLineDash([]); g.strokeStyle = S.col.bright; g.beginPath(); g.moveTo(R.x0 + 2, ry); g.lineTo(x - 2, ry);
  g.moveTo(R.x0 + 2, ry - 9); g.lineTo(R.x0 + 2, ry + 9); g.moveTo(x - 2, ry - 9); g.lineTo(x - 2, ry + 9); g.stroke();
  g.restore();
}

/** caption.py --animate pop --karaoke: a caption line of four ▒▒▒ words; each word pops and goes inverse in turn */
export function panelCaption(S, box, t, t0) {
  if (t < t0) return;
  const words = ['▒▒▒', '▒▒▒▒▒', '▒▒', '▒▒▒▒'], P = 3.2, step = 0.55;
  const ph = (t - t0) % P, a0 = T.smooth((t - t0) / 0.3), reset = 1 - T.smooth((ph - (P - 0.45)) / 0.35);
  const [c0, r0, c1, r1] = box, width = (words.join(' ').length) * 2;
  const col0 = Math.round((c0 + c1 + 1 - width) / 2), row = (r0 + r1 + 1) / 2 - 1;
  let col = col0;
  words.forEach((wd, i) => {
    const ts = 0.35 + i * step, active = ph >= ts && ph < ts + step;
    const sung = ph >= ts + step ? reset : 0;
    T.text(S, col, row, wd, { scale: 2, tone: 'dim', alpha: a0 * (1 - sung) });
    if (sung > 0) T.text(S, col, row, wd, { scale: 2, tone: 'bright', alpha: a0 * sung });
    if (active) {
      const dy = -9 * Math.sin(Math.PI * T.prog(ph, ts, 0.28));               // the pop: up and back, eased
      S.g.save(); S.g.translate(0, dy); T.text(S, col, row, wd, { scale: 2, tone: 'bright', inverse: true, alpha: a0 }); S.g.restore();
    }
    col += (wd.length + 1) * 2;
  });
}

/** fit.py --aspect 9:16 --fit crop: a wide 16:9 frame; the centred tall window brightens, the sides fade to faint ░ */
export function panelFit(S, box, t, t0) {
  if (t < t0) return;
  const P = 3.8, ph = (t - t0) % P, a0 = T.smooth((t - t0) / 0.3);
  const m = T.ease.inOut(T.prog(ph, 0.8, 0.8)) * (1 - T.ease.inOut(T.prog(ph, 3.1, 0.6)));
  const [c0, r0, c1, r1] = box, fw = 18, fr = 4, win = 6;                       // 6 of 18 columns ≈ 608 of 1920 px
  const fc = Math.round((c0 + c1 + 1) / 2 - fw / 2), rs = (r0 + r1 + 1) / 2 - fr / 2, wc = fc + (fw - win) / 2;
  T.box(S, fc - 0.5, rs - 0.5, fc + fw - 0.5, rs + fr - 0.5, { round: false, tone: 'dim', lw: 1.8, alpha: a0 });
  for (let r = 0; r < fr; r++) {
    for (let k = 0; k < fw; k++) {
      const inWin = k >= wc - fc && k < wc - fc + win;
      cellGlyph(S, fc + k, rs + r, '▒', 'fg', a0 * (1 - m));
      if (m > 0) cellGlyph(S, fc + k, rs + r, inWin ? '▓' : '░', inWin ? 'bright' : 'faint', a0 * m);
    }
  }
  if (m > 0) T.box(S, wc - 0.5, rs - 0.75, wc + win - 0.5, rs + fr - 0.25, { round: false, tone: 'bright', p: m, lw: 2.8 });
}

/** loudness.py -I -14 --tp -1: uneven bars settle to an even height under a dim -14 rule */
export function panelLoudness(S, box, t, t0) {
  if (t < t0) return;
  const { ph, a } = loop(t, t0, 4.0);
  const a0 = T.smooth((t - t0) / 0.3), R = inner(S, box), g = S.g, n = 11, target = 16;
  const ruleY = R.y1 - target * (S.ch / 8);
  for (let i = 0; i < n; i++) {
    const q0 = 6 + Math.round(T.hash(i * 5.3 + 2) * 22);                        // 0.75 … 3.5 rows
    const e = T.ease.out(T.prog(ph, 1.0 + i * 0.05, 1.0));
    const q = T.lerp(q0, target, e);
    const x = R.x0 + i * 3 * S.cw;
    blk(S, x, R.y1, q, 'fg', a * (1 - e)); blk(S, x + S.cw, R.y1, q, 'fg', a * (1 - e));
    if (e > 0) { blk(S, x, R.y1, q, 'bright', a * e); blk(S, x + S.cw, R.y1, q, 'bright', a * e); }
  }
  const xr = R.x0 + (n * 3 - 1) * S.cw + S.cw * 0.6;
  g.save(); g.globalAlpha = a0; g.strokeStyle = S.col.dim; g.lineWidth = 2; g.setLineDash([10, 8]);
  g.beginPath(); g.moveTo(R.x0, ruleY - 1); g.lineTo(xr, ruleY - 1); g.stroke(); g.restore();
  const lr = (ruleY - S.y0) / S.ch - 0.5;
  T.text(S, Math.round((xr - S.x0) / S.cw) + 1, lr, '-14', { tone: 'dim', alpha: a0 });
}

// ── problem: the before/after picture (schematic) ──────────────────────────────────────────────────────

const PW = 29, PH = 5, SUN = 19;
/** the picture's cell at (k, r): its ladder of [char, tone] states, from full contrast to washed out (all ░) */
function picLadder(k, r) {
  const d = Math.abs(k - SUN);
  if (r <= 2) {
    if (r === 1 ? d <= 3 : d <= 2) {                                             // the sun disc, 7 × 3 cells
      const ch = d === 2 && r === 0 ? '▄' : d === 2 && r === 2 ? '▀' : '█';
      return [[ch, 'bright'], ['▓', 'fg'], ['▒', 'dim'], ['░', 'dim']];
    }
    return [['░', 'dim'], ['░', 'dim']];                                          // sky: dark already, stays
  }
  if (r === 3) return [['▄', 'bright'], ['▄', 'fg'], ['▒', 'dim'], ['░', 'dim']];  // the horizon: the ground's top edge
  const tex = T.hash(k * 13.7 + 3.1) > 0.74 ? '▒' : '▓';
  return [[tex, 'fg'], ['▒', 'fg'], ['▒', 'dim'], ['░', T.hash(k * 5.9) > 0.5 ? 'dim' : 'faint']];
}
/**
 * picture(S, col, row, t, { reveal, w0, w1 }) — horizon, sun disc and dense ▓▒ ground in block characters.
 * reveal = rows shown (0…5, top-down). With w0/w1 set, the whole picture loses contrast between w0 and w1:
 * every cell crossfades down its ladder together, until only ░ in dim/faint is left.
 */
export function picture(S, col, row, t, { reveal = PH, w0 = null, w1 = null } = {}) {
  const w = w0 != null ? T.ease.inOut(T.prog(t, w0, w1 - w0)) : 0;
  for (let r = 0; r < PH; r++) {
    const ra = T.clamp(reveal - r); if (ra <= 0) continue;
    for (let k = 0; k < PW; k++) {
      const L = picLadder(k, r), f = w * (L.length - 1), i = Math.min(Math.floor(f), L.length - 1), u = f - i;
      const [c1, t1] = L[i];
      cellGlyph(S, col + k, row + r, c1, t1, ra * (i + 1 < L.length ? 1 - u : 1));
      if (i + 1 < L.length && u > 0) { const [c2, t2] = L[i + 1]; cellGlyph(S, col + k, row + r, c2, t2, ra * u); }
    }
  }
}
export const PIC = { w: PW, h: PH };
