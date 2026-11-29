// Private helpers for 03-idea and 04-inside (kajisho5/ffmpeg-skill, style phosphor). Same author, both segments.
// Pure drawing on the tube canvas: every function is a function of t, nothing persists between frames.
import * as T from '/engine/styles/phosphor.js';
import { D } from './_data.js';
import { flash } from './_01-hook-parts.js';

/** cells → screen px points through cell centres (fractional cells allowed) */
export const pts = (S, cells) => cells.map(([c, r]) => { const p = T.xy(S, c, r); return [p.cx, p.cy]; });
const plen = (P) => { let L = 0; for (let i = 1; i < P.length; i++) L += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return L; };
/** the part of polyline P between arc lengths a and b (px) */
function sub(P, a, b) {
  const out = []; let s = 0;
  for (let i = 1; i < P.length; i++) {
    const [x0, y0] = P[i - 1], [x1, y1] = P[i], d = Math.hypot(x1 - x0, y1 - y0);
    const u0 = T.clamp((a - s) / d), u1 = T.clamp((b - s) / d);
    if (u1 > u0) { if (!out.length) out.push([T.lerp(x0, x1, u0), T.lerp(y0, y1, u0)]); out.push([T.lerp(x0, x1, u1), T.lerp(y0, y1, u1)]); }
    s += d;
  }
  return out;
}

/**
 * pulse(S, cells, u, { len, alpha }) — a bright comet travelling along a connector: its head at fraction u of the
 * path (0 … 1), a tail of `len` px behind it, a soft halo underneath. Same hue, brighter tone: no second colour.
 */
export function pulse(S, cells, u, { len = 70, alpha = 1 } = {}) {
  if (alpha <= 0 || u <= 0) return;
  const P = pts(S, cells), L = plen(P), head = L * T.clamp(u), seg = sub(P, Math.max(0, head - len), head);
  if (seg.length < 2) return;
  const g = S.g; g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = S.col.bright;
  for (const [lw, a] of [[13, 0.22], [5.5, 1]]) {
    g.globalAlpha = a * alpha; g.lineWidth = lw; g.beginPath(); g.moveTo(seg[0][0], seg[0][1]);
    for (let i = 1; i < seg.length; i++) g.lineTo(seg[i][0], seg[i][1]);
    g.stroke();
  }
  g.restore();
}

/** a box frame glowing bright for a moment (a pulse arriving, a stage running): alpha 1 → 0 over d seconds from t0;
 *  pass the box's title so it is knocked out and redrawn on top of the glowing frame */
export function glowBox(S, t, t0, [c0, r0, c1, r1], d = 0.45, title) {
  if (t0 == null || t < t0) return;
  const a = 1 - T.smooth((t - t0) / d); if (a <= 0) return;
  T.box(S, c0, r0, c1, r1, { tone: 'bright', lw: 3.8, alpha: a, title });
}

/** colour between two tones (hex), for a tone that steps down smoothly (dim → faint) instead of popping */
export function mix(S, a, b, k) {
  const h = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = h(S.col[a]), B = h(S.col[b]);
  return '#' + A.map((v, i) => Math.round(T.lerp(v, B[i], T.clamp(k))).toString(16).padStart(2, '0')).join('');
}

/** clear a rectangle of cells top-down (cols c0 … c1 inclusive, rows r0 … r1 as fractional rows) over d seconds from t0 */
export function wipeArea(S, t, t0, c0, r0, c1, r1, d = 0.22) {
  if (t0 == null || t <= t0) return;
  const k = T.clamp((t - t0) / d), a = T.xy(S, c0, r0), b = T.xy(S, c1 + 1, r1);
  S.g.save(); S.g.fillStyle = S.col.bg; S.g.fillRect(a.x - 4, a.y, b.x - a.x + 8, (b.y - a.y) * k); S.g.restore();
}
/** clear the inside of a box frame [c0, r0, c1, r1] top-down (the frame itself stays) */
export function wipeInside(S, t, t0, [c0, r0, c1, r1], d = 0.2) {
  if (t0 == null || t <= t0) return;
  const a = T.xy(S, c0, r0), b = T.xy(S, c1, r1), k = T.clamp((t - t0) / d), x0 = a.cx + 4, y0 = a.cy + 4, h = (b.cy - a.cy - 8) * k;
  S.g.save(); S.g.fillStyle = S.col.bg; S.g.fillRect(x0, y0, b.cx - a.cx - 8, h); S.g.restore();
}

/** a title typed into the top edge of a box frame (knocks the line out like box() does), so it can change over time */
export function boxTitle(S, c0, r0, str, { n, tone = 'bright', inverse = false } = {}) {
  const s = ` ${str} `, k = Math.min(s.length, n ?? s.length); if (k <= 0) return;
  const p = T.xy(S, c0 + 2, r0);
  S.g.save(); S.g.fillStyle = S.col.bg; S.g.fillRect(p.x - 2, p.y + 4, k * S.cw + 4, S.ch - 8); S.g.restore();
  T.text(S, c0 + 2, r0, s, { n: k, tone, inverse });
}

// ── the loop ring (idea's last shot = inside's first): probe → edit → check → verify, clockwise ──────────────

const LOOP = D.layout.loop;
/** px path of each ring arrow, and the time split of one lap (travel ∝ length, a short dwell in each box) */
function lapPlan(S, lap) {
  const P = LOOP.arrows.map((a) => pts(S, a)), L = P.map(plen), tot = L.reduce((s, x) => s + x, 0), dwell = 0.12, travel = lap - 4 * dwell;
  const legs = []; let t = 0;
  L.forEach((len, i) => { const d = travel * len / tot; legs.push({ i, t0: t, d }); t += d + dwell; });
  return legs;   // leg i: on arrow i during [t0, t0 + d), then inside box (i + 1) % 4 for `dwell`
}

/**
 * ring(S, t, { tb, ta, tp, lap }) — the four boxes with double-size labels and the four arrows between them.
 * tb[i] = when box i draws (its label lands inverse for ~0.55 s, then bright), ta[i] = when arrow i draws,
 * tp = when the packet starts travelling round (one lap = `lap` s, clockwise). Times far in the past = drawn.
 */
export function ring(S, t, { tb = [-9, -9, -9, -9], ta = [-9, -9, -9, -9], tp = null, lap = 2.0 } = {}) {
  LOOP.boxes.forEach((b, i) => {
    const [c0, r0, c1, r1] = b.box;
    T.box(S, c0, r0, c1, r1, { p: T.ep(t, tb[i], 0.35, T.ease.inOut) });
    if (t >= tb[i] + 0.15) T.text(S, (c0 + c1 + 1) / 2 - b.label.length, r0 + 1, b.label, { scale: 2, tone: 'bright', inverse: flash(t, tb[i] + 0.15, 0.55) });
  });
  LOOP.arrows.forEach((a, i) => T.arrow(S, a, { p: T.ep(t, ta[i], 0.35, T.ease.inOut) }));
  if (tp == null || t < tp) return;
  const legs = lapPlan(S, lap), el = t - tp, ph = el % lap, a0 = T.smooth(el / 0.35);
  for (const L of legs) {
    // the box this leg arrives in glows each time the packet reaches it (and keeps fading after it leaves)
    const j = (L.i + 1) % 4, arr = L.t0 + L.d, since = ((ph - arr) % lap + lap) % lap;
    if (el >= arr) glowBox(S, 0, -since, LOOP.boxes[j].box, 0.5);
    if (ph >= L.t0 && ph < L.t0 + L.d) pulse(S, LOOP.arrows[L.i], (ph - L.t0) / L.d, { len: 64, alpha: a0 });
  }
}
