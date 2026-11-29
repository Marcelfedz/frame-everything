// Private helpers for pair B (03-idea, 04-inside) of the browser-use video (crew). Written by the idea/inside author;
// nobody else imports it. Every printed string comes from _data.js (D.ex.* verbatim, D.files paths verbatim, D.example.*
// illustrative) or is one of our own labels noted here. The shared objects (block/bench, pedestal, browser, cord, cards,
// screenshot card, crew) come from _crew-set.js; this file only adds what the set does not have: the floor ring, the
// variables shelf, the file fan, the tool keys, the torn output strip, the hang clock, the step counter, the click box,
// the tree lines and the judgement card, plus small motion and 2D type helpers.
import * as C from '/engine/styles/crew.js';
import { D } from './_data.js';
import * as X from './_crew-set.js';
const { THREE, PAL } = C;

// ── motion ────────────────────────────────────────────────────────────────────
/** hop along waypoints pts[0] → pts[n] (one hop per leg) → C.hop result + { k, dir, end, moving } */
export function hopPath(t, t0, pts, o = {}) {
  const n = pts.length - 1, gap = o.gap ?? 0.5, dur = o.dur ?? 0.4, an = o.antic ?? 0.1;
  const k = C.clamp(Math.floor((t - t0 + an) / gap), 0, n - 1);
  const h = Array.isArray(o.h) ? o.h[k] : (o.h ?? 0.14);
  const r = C.hop(t, t0 + k * gap, pts[k], pts[k + 1], { dur, h, antic: an, squash: o.squash ?? 0.18 });
  r.k = k; r.dir = [pts[k + 1][0] - pts[k][0], pts[k + 1][2] - pts[k][2]]; r.end = t0 + (n - 1) * gap + dur;
  r.moving = t > t0 - an && t < r.end;
  return r;
}
/** yaw mostly toward the camera, a share of the travel direction while moving */
export function travelYaw(pos, cam, dir, k = 0.32, face = 0.8) {
  const cy = C.yawTo(pos, cam) * face;
  if (!dir || Math.hypot(dir[0], dir[1]) < 1e-4) return cy;
  return C.yawMix(cy, Math.atan2(dir[0], dir[1]), k);
}
/** a 0 → 1 → 0 pulse over d seconds */
export const pulse = (t, t0, d = 0.3) => Math.sin(C.prog(t, t0, d) * Math.PI);
/** eased glide a → b with a small lift arc */
export const glide = (t, t0, d, a, b, h = 0.04) => { const u = C.ease.inOut(C.prog(t, t0, d)); return [C.lerp(a[0], b[0], u), C.lerp(a[1], b[1], u) + 4 * h * u * (1 - u), C.lerp(a[2], b[2], u)]; };
/** a pop scale with overshoot that starts at t0 (0 before) */
export const popK = (t, t0, d = 0.4, s = 1.8) => { const u = C.prog(t, t0, d); return u <= 0 ? 0 : C.ease.back(u, s); };
/** squash after a landing at t0 (0 before) */
export const landSq = (t, t0, a = 0.14) => (t > t0 ? a * Math.exp(-(t - t0) * 8) * Math.cos((t - t0) * 18) : 0);
/** in (eased up at t0 over d) × out (eased down at t1 over d1) */
export const win = (t, t0, t1, d = 0.35, d1 = d) => C.ep(t, t0, d) * (1 - C.ep(t, t1, d1));
/** uniform scale with a floor; hidden below 0.002 */
export const scl = (o, k) => { o.scale.setScalar(Math.max(1e-4, k)); o.visible = k > 0.002; return o; };
/** lerp of two [x,y,z] */
export const mix3 = (a, b, k) => [C.lerp(a[0], b[0], k), C.lerp(a[1], b[1], k), C.lerp(a[2], b[2], k)];
/** place a flat card facing the camera (yaw only, k of the way), with a small lean */
export function faceCam(o, pos, cam, k = 0.9, lean = 0, roll = 0) {
  o.position.set(pos[0], pos[1], pos[2]);
  o.rotation.set(lean, C.yawTo(pos, cam) * k, roll);
  return o;
}

// ── 2D type over the picture (every box is recorded for the sweep's overlap check) ──
const halo = (g, b = 18) => { g.shadowColor = 'rgba(255,249,240,0.95)'; g.shadowBlur = b; g.shadowOffsetX = 0; g.shadowOffsetY = 0; };
const caps = () => (globalThis.__caps ??= []);
/** a label with a leader line and no dot (parts of a prop). Poppins 700 (or mono); sub line mono 26 px. */
export function tag(ctx, S, at, str, { p = 1, dx = 110, dy = 0, size = 34, mono = false, sub = '', subMono = true } = {}) {
  const a = C.smooth(p); if (a <= 0) return;
  const s = S.project(at); if (s.behind) return;
  const k = C.smooth(C.clamp(p * 1.6)), tx = s.x + dx, ty = s.y + dy;
  ctx.save(); ctx.globalAlpha = a; ctx.lineCap = 'round';
  const ex = C.lerp(s.x, tx, k), ey = C.lerp(s.y, ty, k);
  ctx.strokeStyle = 'rgba(255,249,240,0.9)'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(ex, ey); ctx.stroke();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(ex, ey); ctx.stroke();
  ctx.globalAlpha = a * C.smooth(C.clamp(p * 1.6 - 0.4));
  halo(ctx, 18); ctx.textBaseline = 'middle';
  const font = mono ? `600 ${size}px ${C.FONTS.mono}` : `700 ${size}px ${C.FONTS.round}`;
  ctx.font = font; const tw = ctx.measureText(str).width;
  const sfont = `${subMono ? 500 : 600} 26px ${subMono ? C.FONTS.mono : C.FONTS.round}`;
  ctx.font = sfont; const sw = sub ? ctx.measureText(sub).width : 0;
  const bw = Math.max(tw, sw), right = dx >= 0;
  const fx = C.clamp(right ? tx + 14 : tx - 14 - bw, 80, C.W - 80 - bw);
  for (let i = 0; i < 2; i++) {
    ctx.textAlign = 'left'; ctx.font = font; ctx.fillStyle = PAL.ink; ctx.fillText(str, fx, ty);
    if (sub) { ctx.font = sfont; ctx.fillStyle = PAL.ink2; ctx.fillText(sub, fx, ty + size * 0.98); }
  }
  ctx.restore();
  if (a > 0.3) caps().push([fx, ty - size * 0.6, fx + bw, ty + (sub ? size * 0.98 + 14 : size * 0.4)]);
}
/** a mono line on its own over a soft cream wash (x, y = baseline; align left|center) */
export function kicker(ctx, str, { p = 1, x = 122, y = 150, size = 30, align = 'left', color = PAL.ink2, weight = 600 } = {}) {
  const a = C.smooth(p); if (a <= 0) return;
  ctx.save(); ctx.font = `${weight} ${size}px ${C.FONTS.mono}`; try { ctx.letterSpacing = '1px'; } catch { /**/ }
  const tw = ctx.measureText(str).width; ctx.restore();
  const dy = (1 - C.smooth(p)) * 12, x0 = align === 'center' ? x - tw / 2 : align === 'right' ? x - tw : x;
  X.washBehind(ctx, x0, y + dy, tw, size, 0.88 * a);
  ctx.save(); ctx.globalAlpha = a; halo(ctx, 16); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.font = `${weight} ${size}px ${C.FONTS.mono}`; ctx.fillStyle = color;
  try { ctx.letterSpacing = '1px'; } catch { /**/ }
  ctx.fillText(str, x0, y + dy); ctx.fillText(str, x0, y + dy);
  try { ctx.letterSpacing = '0px'; } catch { /**/ }
  ctx.restore();
}
/** a mono kicker pinned to a 3D point (centred on its projection, clamped inside the margins) */
export function kickerAt(ctx, S, at, str, o = {}) {
  const s = S.project(at); if (s.behind) return;
  ctx.save(); ctx.font = `${o.weight ?? 600} ${o.size ?? 30}px ${C.FONTS.mono}`; const half = ctx.measureText(str).width / 2 + 4; ctx.restore();
  kicker(ctx, str, { ...o, x: C.clamp(s.x + (o.dx ?? 0), 90 + half, C.W - 90 - half), y: s.y + (o.dy ?? 0), align: 'center' });
}
/** a block of mono lines on a soft paper panel; head = small mono line above */
export function codeBlock(ctx, head, lines, { x = 120, y = 160, size = 30, p = 1, alpha = 1 } = {}) {
  const a = C.smooth(p) * alpha; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  const dy = (1 - C.smooth(p)) * 14, lh = size * 1.36, top = head ? 46 : 0;
  ctx.font = `600 ${size}px ${C.FONTS.mono}`;
  let tw = Math.max(...lines.map((l) => ctx.measureText(l).width));
  if (head) { ctx.font = `600 26px ${C.FONTS.mono}`; tw = Math.max(tw, ctx.measureText(head).width + 4); }
  const px = 32, bx = x - px, by = y - 44 + dy, bw = tw + 2 * px, bh = top + (lines.length - 1) * lh + 44 + 28;
  ctx.save(); ctx.shadowColor = 'rgba(110,70,40,0.16)'; ctx.shadowBlur = 34; ctx.shadowOffsetY = 10;
  ctx.fillStyle = 'rgba(255,250,241,0.96)'; ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 24); ctx.fill(); ctx.restore();
  if (head) { ctx.font = `600 26px ${C.FONTS.mono}`; ctx.fillStyle = PAL.ink2; ctx.fillText(head, x + 2, y + dy); }
  ctx.font = `600 ${size}px ${C.FONTS.mono}`; ctx.fillStyle = PAL.ink;
  lines.forEach((l, i) => ctx.fillText(l, x, y + dy + top + i * lh));
  ctx.restore();
  if (a > 0.3) caps().push([bx, by, bx + bw, by + bh]);
}

// ── prints ────────────────────────────────────────────────────────────────────
/**
 * codePrint(lines, o): mono lines at ONE size (the widest line fits), indentation kept. o: { header, lh = 1.32,
 * margin = 0.05 (of w), weight, maxSize (of w), shown (chars typed, caret while typing), hi (line index: bold ink, others
 * ink2), dim: [i…] faint, under: [{ line, from, to, k }] ink underlines, font 'mono'|'round', center }
 */
export function codePrint(lines, o = {}) {
  return (g, w, h) => {
    const m = w * (o.margin ?? 0.05), lh = o.lh ?? 1.32, wt = o.weight ?? 600, font = o.font === 'round' ? C.FONTS.round : C.FONTS.mono;
    let y0 = m * 0.8, avail = h - 2 * m * 0.8;
    if (o.header) {
      const hs = o.headerSize ?? Math.min(h * 0.12, w * 0.05);
      C.text(g, o.header, m, y0 + hs * 0.9, { font: 'mono', size: hs, weight: 600, color: PAL.ink2 });
      g.fillStyle = 'rgba(110,98,90,0.28)'; g.fillRect(m, y0 + hs * 1.35, w - 2 * m, Math.max(2, w * 0.004));
      y0 += hs * 1.8; avail -= hs * 1.8;
    }
    let size = 400;
    g.font = `${wt} ${size}px ${font}`;
    const widest = Math.max(...lines.map((l) => g.measureText(l).width), 1);
    size = Math.min(size * (w - 2 * m) / widest, avail / ((lines.length - 1) * lh + 1));
    if (o.maxSize) size = Math.min(size, o.maxSize * w);
    const block = (lines.length - 1) * size * lh + size;
    const yb = y0 + (avail - block) / 2 + size * 0.82;
    let left = o.shown ?? 1e9, caretDone = false;
    lines.forEach((l, i) => {
      const hiOn = o.hi != null && o.hi >= 0, faint = (o.dim ?? []).includes(i);
      const col = faint ? PAL.faint : hiOn ? (i === o.hi ? PAL.ink : PAL.ink2) : (o.colors?.[i] ?? PAL.ink);
      const show = l.slice(0, Math.max(0, Math.min(l.length, left))); left -= l.length;
      const x = o.center ? (w - g.measureText(l).width * (size / 400)) / 2 : m;
      g.font = `${hiOn && i === o.hi ? 800 : wt} ${size}px ${font}`;
      const tw = show ? C.text(g, show, x, yb + i * size * lh, { font: o.font === 'round' ? 'round' : 'mono', size, weight: hiOn && i === o.hi ? 800 : wt, color: col }) : 0;
      if (!caretDone && o.shown != null && left < 0 && show.length < l.length) { g.fillStyle = PAL.ink; g.fillRect(x + tw + size * 0.08, yb + i * size * lh - size * 0.78, size * 0.12, size * 0.92); caretDone = true; }
    });
    for (const u of o.under ?? []) {
      if (!(u.k > 0.001)) continue;
      const l = lines[u.line]; g.font = `${wt} ${size}px ${font}`;
      const x0 = m + g.measureText(l.slice(0, u.from)).width, x1 = m + g.measureText(l.slice(0, u.to)).width;
      g.fillStyle = PAL.ink; g.fillRect(x0, yb + u.line * size * lh + size * 0.2, (x1 - x0) * C.clamp(u.k), Math.max(3, size * 0.09));
    }
  };
}
const cardOf = (o) => { const c = C.card({ w: o.w, h: o.h, d: o.d ?? 0.022, r: o.r ?? Math.min(o.w, o.h) * 0.12, color: o.color ?? PAL.paper, res: o.res ?? 2200 }); c.rotation.order = 'YXZ'; return c; };
/** a card whose face is codePrint(lines, opts) — .show(opts) repaints on change */
export function makeCode(lines, o = {}) {
  const c = cardOf(o); let key = null;
  c.show = (opts = {}) => { const k = JSON.stringify(opts); if (k !== key) { key = k; c.paint(codePrint(opts.lines ?? lines, { ...o.print, ...opts }), k); } return c; };
  c.show({});
  return c;
}
/** a quote card: small mono header + one Poppins 700 paragraph that fills the face */
export function makeQuote(header, text, o = {}) {
  const c = cardOf({ w: o.w ?? 1.3, h: o.h ?? 0.5, color: '#FFFBF4', r: 0.05, res: o.res ?? 1800 });
  c.paint((g, w, h) => {
    const m = w * 0.055, hs = w * 0.03;
    C.text(g, header, m, m * 0.9 + hs * 0.9, { font: 'mono', size: hs, weight: 600, color: PAL.ink2 });
    const f = X.fitLines(g, text, { maxW: w - 2 * m, maxH: h - m * 1.6 - hs * 2.2, size: w * 0.075, min: 20, weight: 700, maxLines: o.maxLines ?? 3, lh: 1.16 });
    const tot = (f.lines.length - 1) * f.size * f.lh + f.size, top = m * 0.9 + hs * 2.0;
    X.drawLines(g, f, m, top + (h - top - m * 0.7 - tot) / 2 + f.size * 0.84);
  }, 'q');
  return c;
}

// ── the floor ring (idea): a faint clay loop around pedestal → bench → browser, and its ghost trails ──
// Ring parameter u: 0 at the far left, the front run left → right to 0.5 (pedestal, bench, browser), back right → left.
export const RING_PTS = [[-2.3, 0.15], [-1.95, 0.78], [-1.0, 0.86], [0.3, 0.84], [1.5, 0.72], [2.75, 0.55], [3.18, -0.32], [2.9, -1.22], [1.6, -1.48], [0.4, -1.08], [-0.6, -0.76], [-1.6, -0.58], [-2.2, -0.38]];
export function makeRing() {
  const group = new THREE.Group();
  const curve = new THREE.CatmullRomCurve3(RING_PTS.map(([x, z]) => new THREE.Vector3(x, 0, z)), true, 'centripetal');
  const SEG = 420, RAD = 8, geo = new THREE.TubeGeometry(curve, SEG, 0.02, RAD, true);
  const mat = C.clay('#E6CCAF', { bump: 0.3 }), WORN = new THREE.Color('#DDB58C'), BASE = new THREE.Color('#E6CCAF');
  const tube = new THREE.Mesh(geo, mat); tube.receiveShadow = true; tube.scale.set(1, 0.4, 1); tube.position.y = 0.002; group.add(tube);
  const NL = 3, ND = 44;
  const dots = C.instanced(new THREE.CylinderGeometry(1, 1, 0.006, 18), NL * ND, C.clay('#DDAE7E', { bump: 0.2 }));
  dots.castShadow = false; group.add(dots);
  const headM = C.clay('#FFE2B8', { bump: 0.2 }); headM.emissive.set('#FFB04A'); headM.emissiveIntensity = 0.5;
  const head = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.008, 28), headM); head.userData.noAO = true; group.add(head);
  const at = (u) => { const v = curve.getPointAt(((u % 1) + 1) % 1); return [v.x, v.y, v.z]; };
  const nrm = (u) => { const tg = curve.getTangentAt(((u % 1) + 1) % 1); return [tg.z, -tg.x]; };   // outward-ish side
  /** place({ draw = 1, wear = 0, laps: [0..1 ×3] (trail drawn along the ring), head: u|null, headK = 0 }) — every frame */
  const place = (p = {}) => {
    const u = C.clamp(p.draw ?? 1), n = Math.round(u * SEG) * RAD * 6;
    geo.setDrawRange(0, n); tube.visible = n > 0;
    mat.color.copy(BASE).lerp(WORN, C.clamp(p.wear ?? 0));
    const laps = p.laps ?? [];
    for (let l = 0; l < NL; l++) for (let j = 0; j < ND; j++) {
      const uj = (j + 0.5) / ND, on = C.clamp(((laps[l] ?? 0) - uj) * ND * 0.8);
      const off = (l - 1) * 0.05, q = at(uj), nn = nrm(uj), s = on <= 0 ? 0 : 0.024 + 0.006 * l;
      dots.place(l * ND + j, q[0] + nn[0] * off, 0.003, q[2] + nn[1] * off, 0, 0, 0, s * C.ease.back(on, 2));
    }
    const hk = C.clamp(p.headK ?? 0);
    if (p.head != null && hk > 0.002) { const q = at(p.head); head.position.set(q[0], 0.004, q[2]); head.scale.setScalar(hk); head.visible = true; } else head.visible = false;
  };
  place({ draw: 0 });
  return { group, curve, at, place };
}

// ── the variables shelf at the bench's back edge, with the `nodes` tile (the variable the look cell made) ──
export const SHELF = { at: [-0.62, X.TOP, -0.26], w: 0.46, h: 0.05, d: 0.1 };
export const NODE = { w: 0.2, h: 0.085, d: 0.022 };
export const NODE_ON = [SHELF.at[0] - 0.08, SHELF.at[1] + SHELF.h + NODE.h / 2 + 0.002, SHELF.at[2] + 0.005];
export function makeShelf() {
  const group = new THREE.Group();
  const ledge = new THREE.Mesh(C.rb(SHELF.w, SHELF.h, SHELF.d, 0.018, 4), C.clay('#F1E1CC', { bump: 0.3 }));
  ledge.position.y = SHELF.h / 2; ledge.castShadow = true; ledge.receiveShadow = true; group.add(ledge);
  const tile = C.card({ w: NODE.w, h: NODE.h, d: NODE.d, r: 0.02, color: '#FFFBF4', res: 3000, draw: (g, w, h) => C.text(g, 'nodes', w / 2, h * 0.72, { font: 'mono', size: h * 0.66, weight: 700, align: 'center', maxW: w * 0.88 }) });
  tile.rotation.order = 'YXZ';
  /** place({ rise = 1 }) — every frame; position the tile yourself (tile is a world object) */
  const place = (o = {}) => {
    const r = o.rise ?? 1, sy = Math.max(1e-4, Math.min(1.2, r));
    group.position.set(SHELF.at[0], SHELF.at[1], SHELF.at[2]); group.scale.set(1, sy, 1); group.visible = r > 0.002;
  };
  place({ rise: 0 });
  return { group, tile, place };
}

// ── the file fan (inside): eight thin clay tiles rising behind the bench like a hand of cards ──
export const FAN = { pivot: [-0.42, -0.82, -0.66], R: 1.62, a0: -0.5, a1: 0.5, w: 0.3, h: 0.4, d: 0.018 };
export const splitPath = (p) => { const i = p.lastIndexOf('/'); return [p.slice(0, i + 1), p.slice(i + 1)]; };
function filePrint(path) {
  const [dir, file] = splitPath(path);
  return (g, w, h) => {
    const m = w * 0.08;
    C.text(g, dir, m, h * 0.17, { font: 'mono', size: w * 0.07, weight: 600, color: PAL.ink2, maxW: w - 2 * m });
    C.text(g, file, m, h * 0.36, { font: 'mono', size: w * 0.14, weight: 700, maxW: w - 2 * m });
    g.fillStyle = 'rgba(110,98,90,0.22)';
    for (let i = 0; i < 6; i++) g.fillRect(m, h * (0.5 + i * 0.075), (w - 2 * m) * (0.45 + 0.5 * Math.abs(Math.sin(i * 2.3 + path.length))), Math.max(3, h * 0.022));
  };
}
export function makeFan() {
  const tiles = D.files.map((f) => { const c = C.card({ w: FAN.w, h: FAN.h, d: FAN.d, r: 0.03, color: '#FFFBF4', res: 2400, draw: filePrint(f.path) }); c.rotation.order = 'YXZ'; return c; });
  /** rest pose of tile i: { pos, roll } */
  const rest = (i) => {
    const a = C.lerp(FAN.a0, FAN.a1, i / (tiles.length - 1));
    return { pos: [FAN.pivot[0] + Math.sin(a) * FAN.R, FAN.pivot[1] + Math.cos(a) * FAN.R, FAN.pivot[2] - 0.1 * Math.cos(a * 3) + i * 0.012], roll: -a * 0.85 };
  };
  return { tiles, rest };
}

// ── the tool keys (inside): two clay keycaps beside the pedestal, printed python and finish ──
export const KEYS = [
  { name: 'python', at: [-2.6, 0, 0.6], w: 0.36, h: 0.13, d: 0.2 },
  { name: 'finish', at: [-2.22, 0, 0.76], w: 0.27, h: 0.1, d: 0.17 },
];
export function makeKeys() {
  const group = new THREE.Group();
  const keys = KEYS.map((K) => {
    const g = new THREE.Group(); group.add(g);
    const b = C.block({ w: K.w, h: K.h, d: K.d, r: 0.035, color: '#FFF8EE', res: 2400, draw: (gg, w, h) => C.text(gg, K.name, w / 2, h * 0.74, { font: 'mono', size: h * 0.7, weight: 700, align: 'center', maxW: w * 0.88 }) });
    const base = new THREE.Mesh(C.rb(K.w + 0.04, 0.03, K.d + 0.04, 0.012, 3), C.clay('#EAD7BF', { bump: 0.3 })); base.position.y = 0.015; base.receiveShadow = true; base.castShadow = true;
    g.add(base, b);
    return { K, g, b, base };
  });
  /** place(i, { rise = 1, press = 0, yaw = 0 }) — every key, every frame */
  const place = (i, o = {}) => {
    const k = keys[i], r = o.rise ?? 1, s = r <= 0 ? 0 : r;
    k.g.position.set(...k.K.at); k.g.rotation.set(0, o.yaw ?? 0, 0); k.g.scale.set(Math.max(1e-4, s), Math.max(1e-4, s), Math.max(1e-4, s)); k.g.visible = s > 0.002;
    k.b.position.y = 0.03 - 0.035 * C.clamp(o.press ?? 0); k.b.scale.y = 1 - 0.18 * C.clamp(o.press ?? 0);
  };
  keys.forEach((_, i) => place(i, { rise: 0 }));
  const faceAt = (i) => { const k = keys[i]; return [k.K.at[0], k.K.h * 0.6, k.K.at[2] + k.K.d / 2]; };
  return { group, keys, place, faceAt };
}

// ── the torn output strip (inside): what the cell printed, its bottom edge torn; the cut line fades in ──
export function makeStrip(o = {}) {
  const w = o.w ?? 0.52, h = o.h ?? 0.7, d = 0.014, teeth = 11, tooth = 0.03;
  const s = new THREE.Shape(), r = 0.03;
  s.moveTo(-w / 2, -h / 2 + tooth);
  for (let i = 0; i < teeth; i++) { const x0 = -w / 2 + (i / teeth) * w, x1 = -w / 2 + ((i + 0.5) / teeth) * w, x2 = -w / 2 + ((i + 1) / teeth) * w; s.lineTo(x1, -h / 2 + (i % 2 ? tooth * 0.3 : 0)); s.lineTo(x2, -h / 2 + tooth * (i % 3 === 1 ? 0.7 : 1)); void x0; }
  s.lineTo(w / 2, h / 2 - r); s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2); s.lineTo(-w / 2 + r, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r); s.lineTo(-w / 2, -h / 2 + tooth);
  const geo = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: 0.003, bevelSize: 0.003, bevelSegments: 2, curveSegments: 6 });
  geo.translate(0, 0, -d / 2);
  const group = new THREE.Group(); group.rotation.order = 'YXZ';
  const body = new THREE.Mesh(geo, C.clay(PAL.paper, { bump: 0.2, sheen: 0.25 })); body.castShadow = true; body.receiveShadow = true; group.add(body);
  const ax = D.example.ax;
  const lines = X.printPlane(w * 0.9, h * 0.72, 2000, (g, pw, ph) => {
    const m = pw * 0.04, size = pw * 0.052, lh = size * 1.45;
    ax.forEach((l, i) => C.text(g, l, m, size * 1.2 + i * lh, { font: 'mono', size, weight: 600, maxW: pw - 2 * m }));
    g.fillStyle = 'rgba(110,98,90,0.26)';
    for (let i = 0; i < 9; i++) g.fillRect(m, size * 1.2 + (ax.length + i) * lh - size * 0.45, (pw - 2 * m) * (0.35 + 0.6 * Math.abs(Math.sin(i * 1.9 + 0.7))), size * 0.42);
  });
  lines.position.set(0, h * 0.11, d / 2 + 0.004); group.add(lines);
  const cut = X.printPlane(w * 0.92, h * 0.1, 2400, (g, pw, ph) => C.text(g, D.example.outputCut, pw * 0.02, ph * 0.72, { font: 'mono', size: ph * 0.62, weight: 700, maxW: pw * 0.96 }));
  cut.position.set(0, -h / 2 + tooth + h * 0.075, d / 2 + 0.004); group.add(cut);
  /** place({ pos, cam, k = 1, cut = 0, roll = 0 }) */
  const place = (p = {}) => {
    if (p.pos) faceCam(group, p.pos, p.cam ?? [0, 1, 5], 0.9, -0.04, p.roll ?? 0);
    scl(group, p.k ?? 1);
    const ck = C.clamp(p.cut ?? 0); cut.material.opacity = ck; cut.visible = ck > 0.01;
  };
  place({ k: 0 });
  return { group, place, lines, cut, w, h };
}

// ── a little clay clock (the hang): a cream disc with a ticking ink hand ──
export function makeClock() {
  const group = new THREE.Group();
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.016, 32).rotateX(Math.PI / 2), C.clay('#FFF6E8', { bump: 0.2 }));
  disc.castShadow = true; group.add(disc);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.007, 10, 32), C.clay('#E6CFB2', { bump: 0.2 })); group.add(rim);
  const handG = new THREE.Group(); handG.position.z = 0.011; group.add(handG);
  const hand = new THREE.Mesh(C.rb(0.008, 0.04, 0.006, 0.003, 2), C.clay(PAL.ink, { bump: 0 })); hand.position.y = 0.017; handG.add(hand);
  const pin = new THREE.Mesh(new THREE.SphereGeometry(0.007, 10, 8), C.clay(PAL.ink, { bump: 0 })); pin.position.z = 0.012; group.add(pin);
  /** place({ pos, cam, k, ang }) */
  const place = (p = {}) => { if (p.pos) faceCam(group, p.pos, p.cam ?? [0, 1, 5], 0.95); handG.rotation.z = -(p.ang ?? 0); scl(group, p.k ?? 1); };
  place({ k: 0 });
  return { group, place };
}

// ── the step counter (inside): a small mono tile on the bench face's free right half ──
export const COUNTER = { at: [0.2, 0.21, X.POS.block.d / 2 + 0.018], w: 0.58, h: 0.15 };
export function makeCounter() {
  const c = C.card({ w: COUNTER.w, h: COUNTER.h, d: 0.026, r: 0.03, color: '#FFFBF4', res: 2400 }); c.rotation.order = 'YXZ';
  let key = null;
  c.show = (str) => { if (str !== key) { key = str; c.paint((g, w, h) => C.text(g, str, w / 2, h * 0.7, { font: 'mono', size: h * 0.6, weight: 700, align: 'center', maxW: w * 0.92 }), str); } return c; };
  c.show('');
  return c;
}

// ── the click box on the page (inside): a thin ink rectangle with four corner dots, and a centre dot ──
export function makeClickBox(browser) {
  const L = X.LAYOUT.book41, bw = L.w + 0.05, bh = L.h + 0.05;
  const box = X.printPlane(bw + 0.04, bh + 0.04, 3000, (g, w, h) => {
    const k = w / (bw + 0.04), m = 0.02 * k;
    g.strokeStyle = PAL.ink; g.lineWidth = 0.0045 * k; g.strokeRect(m, m, w - 2 * m, h - 2 * m);
    g.fillStyle = PAL.ink; for (const [x, y] of [[m, m], [w - m, m], [m, h - m], [w - m, h - m]]) { g.beginPath(); g.arc(x, y, 0.009 * k, 0, Math.PI * 2); g.fill(); }
  });
  const dot = X.printPlane(0.05, 0.05, 3000, (g, w, h) => {
    g.fillStyle = 'rgba(255,249,240,0.95)'; g.beginPath(); g.arc(w / 2, h / 2, w * 0.46, 0, Math.PI * 2); g.fill();
    g.fillStyle = PAL.ink; g.beginPath(); g.arc(w / 2, h / 2, w * 0.3, 0, Math.PI * 2); g.fill();
  });
  box.renderOrder = 5; dot.renderOrder = 6;
  browser.win.add(box, dot);
  /** place({ box = 0, dot = 0 }) after browser.place(): follows Book 41's tile */
  const place = (o = {}) => {
    const T = browser.tile('book41').position, z = T.z + L.d / 2 + 0.006;
    const bk = C.clamp(o.box ?? 0), dk = o.dot ?? 0;
    box.position.set(T.x, T.y, z); box.scale.setScalar(Math.max(1e-4, 1.25 - 0.25 * C.ease.out(bk))); box.material.opacity = bk; box.visible = bk > 0.01;
    dot.position.set(T.x, T.y, z + 0.002); const ds = dk <= 0 ? 0 : C.ease.back(C.clamp(dk), 2.4); dot.scale.setScalar(Math.max(1e-4, ds)); dot.visible = ds > 0.01;
  };
  place();
  return { box, dot, place };
}

// ── the tree lines (inside): one thin card per line of D.example.ax, the [41] line can underline its parts ──
export const AX = D.example.ax;
export const AX41 = AX.findIndex((l) => l.startsWith('[41]'));
const ax41 = AX[AX41];
export const AX_PARTS = {                                       // role, name, id inside '[41] button "Book Tue 10:30"'
  role: [ax41.indexOf('button'), ax41.indexOf('button') + 'button'.length],
  name: [ax41.indexOf('"'), ax41.lastIndexOf('"') + 1],
  id: [0, ax41.indexOf(']') + 1],
};
export const AXW = 0.74, AXH = 0.1;
export function makeAxLines() {
  return AX.map((l) => makeCode([l], { w: AXW, h: AXH, d: 0.016, r: 0.026, color: '#FFFBF4', print: { margin: 0.04, maxSize: 0.052 } }));
}

// ── the judgement card (inside end): field names real (README.md:182, judge.py:75), values example ──
export const JUDGE_LINES = Object.entries(D.example.judgement).map(([k, v]) => `${k}: ${v}`);
export const JUDGE_INJ = JUDGE_LINES.findIndex((l) => l.startsWith('prompt_injection_detected'));
export function makeJudgement() {
  return makeCode(JUDGE_LINES, { w: 0.66, h: 0.27, d: 0.024, r: 0.03, color: '#FFFBF4', print: { margin: 0.06, lh: 1.4 } });
}
