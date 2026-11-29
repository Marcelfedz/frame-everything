// Private helpers for pair C (05-use, 06-verdict). Nobody else imports this. Every printed string comes from _data.js
// (D.commands, D.code, D.ex.*, D.cloud, D.example.*, D.numbers) or is our own label noted here; nothing from repo/src
// is read at run time.
//
//   import * as U from './_use-parts.js';
//
// GEOMETRY (shared by both segments; D.pos where it fits, refined where D.pos pieces collide)
//   U.MAT        the "your machine" mat: D.pos.machine trimmed so it never touches the cloud platform (x1 0.58) or the
//                pedestal (x0 -1.3). The library and the REPL worker run here; the model's pedestal stays OFF it.
//   U.CAGE       the cage footprint: the mat plus a margin, clear of the platform corner and the pedestal
//   U.TERM       the terminal card (D.pos.terminal, 1.42 × 0.8); it sinks as the camera rises for the reveal
//   U.LOCAL      D.pos.localBrowser; U.LOCAL_CORD the short cord bench → local browser
//   U.CAM_R      the reveal framing; U.CAM_END = use's last frame = verdict's first frame (the reveal, a little closer)
//   U.YOU_R      you in the reveal (front-left)
//
// PROPS (each returns { group, place, … }; add .group to S.root; place() EVERY frame — it sets all mutable state)
//   U.makeTyped({ w, h, d, res })       a thick cream card that types mono rows: .type(rows) repaints on change.
//                                       rows: [{ s, n (chars shown), y (0..1), size (px per 1000 px of face width), grp
//                                       (rows sharing a grp share one size), font, weight, color, x, cursor, hi (true =
//                                       bold ink; rows with hi === false go ink2), ul: [from, to, k] (underline chars
//                                       from..to, k 0..1 drawn) }]
//   U.typed(t, s, t0, t1)               chars of s typed between t0 and t1
//   U.makeMat()                         place({ spread 0..1, glow 0..1, tag 0..1, cam }) — the mat and its standing tag
//                                       printed D.cloud.local ("your machine")
//   U.makeKey()                         a clay key with a tag card. place({ pos, yaw, rx, rz, s, tag: 0|1, tagK, cam })
//                                       tag 0 prints "the key is saved" (README.md:114's comment, verbatim), 1 prints
//                                       "one Browser Use key" (our label for README.md:134 "One key pays for…")
//   U.makeThread()                      a thin ink thread a → b. place({ a, b, k (0..1 drawn), sag })
//   U.makeKeyRing()                     verdict: a clay ring of three keys with a tag "your logins" (our label)
//   U.makeTelemetry()                   verdict: clay mailbox printed "telemetry", slot + flap, side lever.
//                                       place({ rise, lever (0 down/off … 1 up/on), shut (0 open … 1 closed), cam, t })
//                                       slotAt(), leverAt()
//   U.makeCage()                        verdict: rounded clay bars, lintel printed "container or VM" (our label for
//                                       README.md:276). place({ drop (0 high … 1 landed), t, land })
//   U.makeHangTag(str, o)               a hanging ink tag on a string. place({ at (hook point), k, swing, cam, t })
//   U.makeBench()                       verdict: the benchmark card (D.numbers.benchCost) with a clay ruler and a bead.
//                                       place({ at, yaw, rise, bead (0 = ≈ $0.05 … 1 = ≈ $8, log spacing) })
//   U.makeEnvelope()                    verdict: the agent_event card (D.ex.telemetry.show[1..2]); .paintUl(k) underlines
//                                       "the URLs visited without query strings"
//   U.makeBank()                        verdict: the bank joke card (D.example.bank), a small standing browser card
//   U.makeTile()                        verdict: the loop.py tile (D.files[1])
//
// 2D TYPE
//   U.tag2d(ctx, S, at, str, o)         a leader-line label like C.label, but the main line can be mono (code), the sub
//                                       wraps to subW px, and the box is recorded for the sweep (no caption over it)
//   U.monoLine(ctx, str, x, y, o)       a small mono line on a cream wash (e.g. the price line under a caption)
import * as C from '/engine/styles/crew.js';
import { D } from './_data.js';
import * as X from './_crew-set.js';
const { THREE, PAL } = C;

// ── geometry ────────────────────────────────────────────────────────────────
export const MAT = { x0: -1.3, x1: 0.58, z0: -1.75, z1: 0.82, h: 0.02 };
MAT.w = MAT.x1 - MAT.x0; MAT.d = MAT.z1 - MAT.z0; MAT.cx = (MAT.x0 + MAT.x1) / 2; MAT.cz = (MAT.z0 + MAT.z1) / 2;
export const CAGE = { x0: -1.38, x1: 0.63, z0: -1.84, z1: 0.92, h: 1.25, r: 0.028 };
export const TERM = { at: D.pos.terminal.at, w: 1.42, h: D.pos.terminal.h, d: 0.05, lean: -0.07 };   // a little wider than D.pos (1.3): the README's 78-character quickstart line reads at ≥ 26 px
export const LOCAL = D.pos.localBrowser;
export const LOCAL_CORD = [[0.32, 0.36, -0.36], [0.34, 0.03, -0.62], [0.06, 0.03, -1.02], [-0.04, 0.13, -1.27]];
export const CAM_R = { pos: [-0.45, 1.85, 4.8], look: [0.12, 0.34, -0.35], fov: 34, blur: 0.45, focus: [-0.2, 0.4, 0.1] };
// use's last frame = verdict's first frame: the reveal, pushed in a little over beats 7-10
export const CAM_END = { pos: [-0.4, 1.8, 4.6], look: [0.12, 0.31, -0.38], fov: 34, blur: 0.45, focus: [-0.2, 0.4, 0.0] };
export const YOU_R = [-0.92, 0, 1.3];
export const KEYS_AT = [-0.78, 0.5, -0.12];                  // on the bench top's free left end, in front of the local browser (D.pos.keys sat hidden behind the bench)
export const TELE = D.pos.telemetry;
export const BANK = D.pos.bank;

const meshOf = (geo, mat, cast = true) => { const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = true; return m; };
const faceYaw = (p, cam, k = 0.9) => (cam ? C.yawTo(p, cam) * k : 0);

// ── typed cards ─────────────────────────────────────────────────────────────
const fontOf = (f) => (f === 'round' ? C.FONTS.round : C.FONTS.mono);
const sizeCache = new Map();
function fitSize(g, s, font, weight, size, maxW) {
  const k = `${s}|${font}|${weight}|${size}|${Math.round(maxW)}`;
  if (sizeCache.has(k)) return sizeCache.get(k);
  let z = size; g.font = `${weight} ${z}px ${fontOf(font)}`;
  while (g.measureText(s).width > maxW && z > 10) { z -= 0.5; g.font = `${weight} ${z}px ${fontOf(font)}`; }
  sizeCache.set(k, z); return z;
}
function rowsPrint(rows) {
  return (g, w, h) => {
    const k = w / 1000;
    // shared sizes per group: the smallest fit of its members (typing never reflows, a code block keeps one size)
    const grpSize = {};
    for (const r of rows) {
      const font = r.font ?? 'mono', weight = r.weight ?? 700, x = (r.x ?? 44) * k;
      const z = fitSize(g, r.s, font, Math.max(weight, 800), (r.size ?? 40) * k, w - x - 40 * k);
      if (r.grp != null) grpSize[r.grp] = Math.min(grpSize[r.grp] ?? 1e9, z);
      r._z = z;
    }
    for (const r of rows) {
      const n = Math.max(0, Math.min(r.s.length, r.n ?? r.s.length));
      if (n <= 0 && !r.cursor) continue;
      const font = r.font ?? 'mono', x = (r.x ?? 44) * k, size = r.grp != null ? grpSize[r.grp] : r._z;
      let weight = r.weight ?? 700, color = r.color ?? PAL.ink;
      if (r.hi === true) { weight = 800; color = PAL.ink; } else if (r.hi === false) { weight = 500; color = PAL.ink2; }
      if (r.band > 0) {           // a soft warm band behind a highlighted line
        g.save(); g.globalAlpha = 0.55 * r.band; g.fillStyle = '#FFE2A8';
        g.beginPath(); g.roundRect(x - 16 * k, r.y * h - size * 0.92, Math.min(w - x - 10 * k, (r.bandW ?? 1) * (w - x)) + 4 * k, size * 1.22, 14 * k); g.fill(); g.restore();
      }
      const tw = n > 0 ? C.text(g, r.s.slice(0, n), x, r.y * h, { font, size, weight, color }) : 0;
      if (r.cursor) { g.fillStyle = PAL.ink2; g.fillRect(x + tw + size * 0.08, r.y * h - size * 0.76, size * 0.52, size * 0.9); }
      if (r.ul && r.ul[2] > 0) {
        g.font = `${weight} ${size}px ${fontOf(font)}`;
        const a = g.measureText(r.s.slice(0, r.ul[0])).width, b = g.measureText(r.s.slice(0, r.ul[1])).width;
        g.fillStyle = PAL.ink; const th = Math.max(3, size * 0.08);
        g.beginPath(); g.roundRect(x + a, r.y * h + size * 0.2, (b - a) * C.clamp(r.ul[2]), th, th / 2); g.fill();
      }
    }
  };
}
export function makeTyped(o = {}) {
  const c = C.card({ w: o.w, h: o.h, d: o.d ?? 0.04, r: o.r ?? 0.045, color: o.color ?? '#FFFBF4', res: o.res ?? 1500 });
  c.rotation.order = 'YXZ';
  c.type = (rows) => { c.paint(rowsPrint(rows.map((r) => ({ ...r }))), rows.map((r) => `${r.s}:${r.n ?? 'a'}:${r.cursor ? 1 : 0}:${r.hi}:${(r.band ?? 0).toFixed(2)}:${r.ul ? r.ul.map((v) => +(+v).toFixed(2)).join('/') : ''}`).join('|')); return c; };
  return c;
}
export const typed = (t, s, t0, t1) => Math.round(s.length * C.clamp((t - t0) / Math.max(0.01, t1 - t0)));

// ── the "your machine" mat ──────────────────────────────────────────────────
function matTagPrint(g, w, h) {
  C.text(g, D.cloud.local, w / 2, h * 0.5 + h * 0.25, { size: h * 0.66, weight: 800, align: 'center', tracking: -1, maxW: w * 0.9 });
}
export const MAT_TAG = { at: [0.27, 0, 0.66], w: 0.62, h: 0.16, d: 0.03 };
export function makeMat() {
  const group = new THREE.Group();
  const mat = C.clay('#FFF7EC', { bump: 0.25, sheen: 0.3 });
  const slab = meshOf(C.rb(MAT.w, MAT.h, MAT.d, 0.009, 3), mat, false);
  slab.position.set(0, MAT.h / 2, 0);
  const pad = new THREE.Group(); pad.add(slab); pad.position.set(MAT.cx, 0, MAT.cz); group.add(pad);
  // a faint stitched border printed on the mat's top (so it reads as a mat, not a floor stain)
  const border = X.printPlane(MAT.w - 0.04, MAT.d - 0.04, 260, (g, w, h) => {
    g.strokeStyle = 'rgba(110,98,90,0.32)'; g.lineWidth = 5; g.setLineDash([16, 12]); g.beginPath(); g.roundRect(12, 12, w - 24, h - 24, 18); g.stroke();
  });
  border.rotation.x = -Math.PI / 2; border.position.set(0, MAT.h + 0.0015, 0); pad.add(border);
  // the standing tag at the front-right corner
  const tag = new THREE.Group(); group.add(tag);
  const card = C.card({ w: MAT_TAG.w, h: MAT_TAG.h, d: MAT_TAG.d, r: 0.04, color: '#FFFBF4', res: 2000, draw: matTagPrint });
  card.rotation.order = 'YXZ'; tag.add(card);
  const footM = C.clay('#F1E1CB', { bump: 0.3 });
  const feet = [-1, 1].map((s) => { const f = meshOf(C.rb(0.07, 0.05, 0.1, 0.02, 3), footM); f.position.set(s * (MAT_TAG.w / 2 - 0.08), MAT.h + 0.025, 0); tag.add(f); return f; });
  const WARM = new THREE.Color('#FFB347');
  /** place({ spread = 1, glow = 0, tag = 1, cam }) */
  const place = (p = {}) => {
    const sp = p.spread ?? 1, e = sp <= 0 ? 0 : C.ease.back(C.clamp(sp), 1.2);
    pad.scale.set(Math.max(1e-4, e), 1, Math.max(1e-4, e)); pad.visible = sp > 0.002;
    const gk = C.clamp(p.glow ?? 0);
    mat.emissive.copy(WARM); mat.emissiveIntensity = 0.14 * gk;
    const tk = C.clamp(p.tag ?? 1), ts = tk <= 0 ? 0 : C.ease.back(tk, 2);
    tag.position.set(MAT_TAG.at[0], 0, MAT_TAG.at[2]);
    tag.rotation.set(0, faceYaw(MAT_TAG.at, p.cam, 0.8), 0);
    tag.scale.setScalar(Math.max(1e-4, ts)); tag.visible = ts > 0.002 && sp > 0.5;
    card.position.set(0, MAT.h + 0.05 + MAT_TAG.h / 2, 0); card.rotation.set(-0.06, 0, 0);
    card.body.material.emissive.copy(WARM); card.body.material.emissiveIntensity = 0.22 * gk;
    void feet;
  };
  place();
  return { group, pad, tag, card, place };
}

// ── a clay key with a tag ───────────────────────────────────────────────────
function keyGeoParts(mat) {
  const g = new THREE.Group();
  const ring = meshOf(new THREE.TorusGeometry(0.034, 0.013, 12, 32), mat); ring.position.set(-0.07, 0, 0); g.add(ring);
  const shaft = meshOf(new THREE.CapsuleGeometry(0.012, 0.11, 6, 12).rotateZ(Math.PI / 2), mat); shaft.position.set(0.02, 0, 0); g.add(shaft);
  for (const [x, hh] of [[0.06, 0.032], [0.085, 0.022]]) { const t = meshOf(C.rb(0.016, hh, 0.02, 0.006, 2), mat); t.position.set(x, -hh / 2 - 0.004, 0); g.add(t); }
  return g;
}
const KEY_TAGS = ['the key is saved', 'one Browser Use key'];
export function makeKey() {
  const group = new THREE.Group();
  const mat = C.clay('#E9B65A', { bump: 0.3, sheen: 0.35 });
  const key = keyGeoParts(mat); group.add(key);
  const cards = KEY_TAGS.map((s) => {
    const c = C.card({ w: 0.4, h: 0.085, d: 0.014, r: 0.02, color: '#FFFBF4', res: 2400, draw: (g, w, h) => C.text(g, s, w / 2, h * 0.7, { size: h * 0.6, weight: 700, align: 'center', maxW: w * 0.92 }) });
    c.rotation.order = 'YXZ'; group.add(c); return c;
  });
  const string = meshOf(new THREE.CylinderGeometry(0.0025, 0.0025, 1, 6), C.clay(PAL.ink2, { bump: 0 }), false); group.add(string);
  /** place({ pos, yaw, rx, rz, s = 1, tag = 0, tagK = 1, cam }) — pos is the key's centre */
  const place = (p = {}) => {
    const s = p.s ?? 1, pos = p.pos ?? [0, 0, 0];
    group.position.set(pos[0], pos[1], pos[2]); group.visible = s > 0.002;
    key.rotation.set(p.rx ?? 0, p.yaw ?? 0, p.rz ?? 0, 'YXZ'); key.scale.setScalar(Math.max(1e-4, s));
    const tk = C.clamp(p.tagK ?? 1), ts = tk <= 0 ? 0 : C.ease.back(tk, 2), ty = faceYaw(pos, p.cam, 0.9);
    // the tag hangs under the key's centre on a short string
    const tS = p.tagS ?? 1, tagP = [0, -0.05 * s - 0.0425 * s * tS, 0];
    cards.forEach((c, i) => {
      const on = (p.tag ?? 0) === i;
      c.position.set(tagP[0], tagP[1], tagP[2] + 0.01); c.rotation.set(-0.05, ty, 0.03 * Math.sin((p.t ?? 0) * 3.1));
      c.scale.setScalar(Math.max(1e-4, ts * s * tS)); c.visible = on && ts > 0.002;
    });
    const top = new THREE.Vector3(0, -0.012 * s, 0), bot = new THREE.Vector3(tagP[0], tagP[1] + 0.0425 * s * tS * ts, tagP[2]);
    string.position.copy(top).add(bot).multiplyScalar(0.5); string.scale.set(1, Math.max(1e-4, top.distanceTo(bot)), 1);
    string.visible = ts > 0.002;
  };
  place();
  /** world bottom corners of the shown tag (after place): threads tie on here, never across the words */
  const corners = (p) => { const s = p.s ?? 1, tS = p.tagS ?? 1, y = p.pos[1] - 0.05 * s - 0.085 * s * tS + 0.01, hw = 0.17 * s * tS, ty = faceYaw(p.pos, p.cam, 0.9);
    return [-1, 1].map((k) => [p.pos[0] + k * hw * Math.cos(ty), y, p.pos[2] - k * hw * Math.sin(ty) + 0.012]); };
  return { group, key, cards, place, corners };
}

// ── a thin ink thread ───────────────────────────────────────────────────────
export function makeThread(o = {}) {
  const N = 14, r = o.r ?? 0.006;
  const mat = C.clay(o.color ?? PAL.ink, { bump: 0, rough: 0.6 });
  const group = new THREE.Group();
  const segs = Array.from({ length: N }, () => { const m = meshOf(new THREE.CylinderGeometry(r, r, 1, 8), mat, false); group.add(m); return m; });
  const bead = meshOf(new THREE.SphereGeometry(r * 1.8, 12, 8), mat, false); group.add(bead);
  const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _d = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
  const pt = (a, b, u, sag) => [C.lerp(a[0], b[0], u), C.lerp(a[1], b[1], u) - sag * 4 * u * (1 - u), C.lerp(a[2], b[2], u)];
  /** place({ a, b, k = 1, sag = 0.06, glow }) */
  const place = (p = {}) => {
    const k = C.clamp(p.k ?? 0), a = p.a ?? [0, 0, 0], b = p.b ?? [0, 0, 0], sag = p.sag ?? 0.06;
    group.visible = k > 0.002;
    segs.forEach((m, i) => {
      const u0 = (i / N), u1 = Math.min(k, (i + 1) / N);
      if (u1 <= u0) { m.visible = false; return; }
      _a.set(...pt(a, b, u0, sag)); _b.set(...pt(a, b, u1, sag));
      _d.subVectors(_b, _a); const len = _d.length();
      m.position.copy(_a).add(_b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(Y, _d.normalize()); m.scale.set(1, Math.max(1e-4, len * 1.04), 1); m.visible = true;
    });
    bead.position.set(...pt(a, b, k, sag)); bead.visible = k > 0.01 && k < 0.995;
  };
  place();
  return { group, place };
}

// ── verdict: the key ring "your logins" ─────────────────────────────────────
export function makeKeyRing() {
  const group = new THREE.Group(), body = new THREE.Group(); group.add(body);
  const ringM = C.clay('#D9C8B2', { bump: 0.2, sheen: 0.4 });
  const ring = meshOf(new THREE.TorusGeometry(0.07, 0.011, 12, 40), ringM); ring.rotation.x = Math.PI / 2 - 0.25; ring.position.y = 0.012; body.add(ring);
  const cols = ['#E9B65A', '#F0C98A', '#DFA44E'];
  const keys = cols.map((c, i) => {
    const k = keyGeoParts(C.clay(c, { bump: 0.3, sheen: 0.35 })); const a = -0.9 + i * 0.9;
    k.position.set(Math.cos(a) * 0.1, 0.014, Math.sin(a) * 0.1 + 0.03); k.rotation.set(-Math.PI / 2, -a + Math.PI, 0, 'YXZ'); k.scale.setScalar(1.15); body.add(k); return k;
  });
  const tag = C.card({ w: 0.42, h: 0.11, d: 0.016, r: 0.024, color: '#FFFBF4', res: 2200, draw: (g, w, h) => C.text(g, 'your logins', w / 2, h * 0.72, { size: h * 0.62, weight: 800, align: 'center', maxW: w * 0.9 }) });
  tag.rotation.order = 'YXZ'; group.add(tag);
  const post = meshOf(new THREE.CylinderGeometry(0.008, 0.01, 0.12, 10), ringM); group.add(post);
  /** place({ at, drop: { pos, sy, vis }, cam, wob, t }) */
  const place = (p = {}) => {
    const at = p.pos ?? KEYS_AT, vis = p.vis ?? 1, sy = p.sy ?? 1;
    group.position.set(at[0], at[1], at[2]); group.visible = vis > 0;
    body.scale.set(1 / Math.sqrt(sy), sy, 1 / Math.sqrt(sy));
    body.rotation.set(0, 0, (p.wob ?? 0));
    const ty = faceYaw(at, p.cam, 0.85);
    tag.position.set(0.0, 0.16, 0.12); tag.rotation.set(-0.12, ty, 0); post.position.set(0.0, 0.07, 0.12);
    const tk = C.clamp(p.tag ?? 1); tag.scale.setScalar(Math.max(1e-4, C.ease.back(tk, 2))); tag.visible = tk > 0.002; post.visible = tag.visible;
  };
  place();
  return { group, place, keys, tagCard: tag };
}

// ── verdict: the telemetry box ──────────────────────────────────────────────
export function makeTelemetry() {
  const { w, h, d } = TELE;
  const group = new THREE.Group(), body = new THREE.Group(); group.add(body);
  const mat = C.clay('#FFF3E3', { bump: 0.35 }), dark = C.clay('#5A4E47', { bump: 0.1, rough: 0.8 }), lev = C.clay('#E7D3B8', { bump: 0.3 });
  const box = meshOf(C.rb(w, h * 0.82, d, 0.05, 5), mat); box.position.y = h * 0.41; body.add(box);
  // the rounded mailbox top: a half-cylinder lying along x, round side up
  const dome = meshOf(new THREE.CylinderGeometry(d / 2 - 0.004, d / 2 - 0.004, w - 0.01, 32, 1, false, 0, Math.PI).rotateZ(Math.PI / 2), mat);
  dome.position.y = h * 0.82 - 0.012; body.add(dome);
  // front print
  const print = X.printPlane(w * 0.86, 0.1, 2000, (g, pw, ph) => C.text(g, 'telemetry', pw / 2, ph * 0.74, { size: ph * 0.7, weight: 800, align: 'center', maxW: pw * 0.92 }));
  print.position.set(0, h * 0.5, d / 2 + 0.0015); body.add(print);
  // slot (front, upper) and its flap
  const slot = meshOf(C.rb(w * 0.62, 0.026, 0.02, 0.01, 3), dark, false); slot.position.set(0, h * 0.7, d / 2 - 0.004); body.add(slot);
  const flap = meshOf(C.rb(w * 0.68, 0.04, 0.014, 0.01, 3), mat); body.add(flap);
  // lever on the right side
  // the lever on the left side (the side the telemetry shot sees)
  const pivot = new THREE.Group(); pivot.position.set(-w / 2 - 0.014, h * 0.42, 0.03); body.add(pivot);
  const hub = meshOf(new THREE.CylinderGeometry(0.034, 0.034, 0.024, 20).rotateZ(Math.PI / 2), lev); pivot.add(hub);
  const arm = meshOf(new THREE.CylinderGeometry(0.011, 0.011, 0.19, 10).translate(0, 0.095, 0), lev); arm.position.x = -0.014; pivot.add(arm);
  const knob = meshOf(new THREE.SphereGeometry(0.03, 16, 12), C.clay('#FFF8EE', { bump: 0.3 })); knob.position.set(-0.014, 0.195, 0); pivot.add(knob);
  const foot = meshOf(C.rb(w * 0.9, 0.03, d * 0.9, 0.012, 3), lev); foot.position.y = 0.015; body.add(foot);
  /** place({ rise, lever, shut, cam, t, thunk }) */
  const place = (p = {}) => {
    const r = p.rise ?? 1, sy = Math.max(1e-4, Math.min(1, r)) * (1 + Math.max(0, r - 1) * 0.6);
    group.position.set(TELE.at[0], 0, TELE.at[2]); group.rotation.set(0, p.yaw ?? (p.cam ? C.yawMix(0, C.yawTo(TELE.at, p.cam), 0.75) : 0), 0);
    const th = p.thunk ?? 0;   // a little squash when the slot closes
    body.scale.set(1 / Math.sqrt(sy * (1 - 0.06 * th)), sy * (1 - 0.06 * th), 1 / Math.sqrt(sy * (1 - 0.06 * th))); group.visible = r > 0.002;
    const lv = C.clamp(p.lever ?? 0);
    pivot.rotation.set(C.lerp(2.0, 0.3, lv), 0, 0);              // up = on (tilted a little toward the lens), down-forward = off
    const sh = C.clamp(p.shut ?? 0);
    flap.position.set(0, h * 0.7 + C.lerp(0.045, 0, sh), d / 2 + 0.006);
  };
  place();
  const _v = new THREE.Vector3();
  const slotAt = () => { group.updateMatrixWorld(true); slot.getWorldPosition(_v); return [_v.x, _v.y, _v.z]; };
  const leverAt = () => { group.updateMatrixWorld(true); knob.getWorldPosition(_v); return [_v.x, _v.y, _v.z]; };
  return { group, place, slotAt, leverAt, print };
}

// ── verdict: the cage ───────────────────────────────────────────────────────
export function makeCage() {
  const { x0, x1, z0, z1, h, r } = CAGE, w = x1 - x0, d = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  const group = new THREE.Group(), body = new THREE.Group(); group.add(body);
  const mat = C.clay('#F1DFC6', { bump: 0.4 });
  const spots = [];
  const along = (ax, az, bx, bz, n) => { for (let i = 0; i <= n; i++) spots.push([C.lerp(ax, bx, i / n), C.lerp(az, bz, i / n)]); };
  const nf = 8, ns = 10;
  along(x0, z1, x1, z1, nf);                                   // front (incl. corners)
  along(x0, z0, x1, z0, nf);                                   // back
  for (let i = 1; i < ns; i++) { spots.push([x0, C.lerp(z0, z1, i / ns)]); spots.push([x1, C.lerp(z0, z1, i / ns)]); }
  const barGeo = new THREE.CapsuleGeometry(r, h - 2 * r - 0.06, 6, 12);
  const bars = C.instanced(barGeo, spots.length, mat);
  body.add(bars);
  const railGeoX = new THREE.CapsuleGeometry(r * 1.5, w, 6, 12).rotateZ(Math.PI / 2), railGeoZ = new THREE.CapsuleGeometry(r * 1.5, d, 6, 12).rotateX(Math.PI / 2);
  const rails = [];
  for (const y of [h - 0.03, 0.035]) {
    for (const z of [z0, z1]) { const m = meshOf(railGeoX, mat); m.position.set(cx, y, z); body.add(m); rails.push(m); }
    for (const x of [x0, x1]) { const m = meshOf(railGeoZ, mat); m.position.set(x, y, cz); body.add(m); rails.push(m); }
  }
  // the lintel: a chunky cream sign on the front top rail
  const lintel = C.card({ w: 0.92, h: 0.17, d: 0.045, r: 0.04, color: '#FFFBF4', res: 2000, draw: (g, pw, ph) => C.text(g, 'container or VM', pw / 2, ph * 0.72, { size: ph * 0.6, weight: 800, align: 'center', maxW: pw * 0.92 }) });
  lintel.rotation.order = 'YXZ'; lintel.position.set(cx - 0.12, h + 0.06, z1 + 0.035); body.add(lintel);
  spots.forEach(([x, z], i) => bars.place(i, x, h / 2, z, 0, 0, 0, 1));
  /** place({ drop 0..1 (eased fall from +2.4 m), t, land (landing time, for the bounce) }) */
  const place = (p = {}) => {
    const k = C.clamp(p.drop ?? 0), tau = (p.t ?? 0) - (p.land ?? 1e9);
    let y = (1 - k * k) * 2.4, sq = 1;
    if (tau > 0) { const e = Math.exp(-tau * 7); y = Math.abs(Math.sin(tau * 13)) * 0.05 * e; sq = 1 - 0.05 * e * Math.cos(tau * 18); }
    body.position.set(0, y, 0); body.scale.set(1, sq, 1); group.visible = (p.drop ?? 0) > 0.001;
  };
  place();
  return { group, place, lintel, center: [cx, 0, cz], corners: [[x0, z1], [x1, z1], [x0, z0], [x1, z0]] };
}

// ── hanging ink tags ────────────────────────────────────────────────────────
export function makeHangTag(str, o = {}) {
  const w = o.w ?? 0.34, h = o.h ?? 0.13, font = o.font ?? 'round', side = o.side ?? 1;   // side -1: the card hangs to the left of its hook
  const group = new THREE.Group(), swing = new THREE.Group(); group.add(swing);
  const lines = String(str).split('\n');
  const card = C.card({ w, h, d: 0.014, r: 0.024, color: '#FFFBF4', res: 2200, draw: (g, pw, ph) => {
    const hx = side > 0 ? pw * 0.08 : pw * 0.92;
    g.fillStyle = 'rgba(110,98,90,0.55)'; g.beginPath(); g.arc(hx, ph * 0.5, Math.min(ph, pw) * 0.07, 0, Math.PI * 2); g.fill();
    const n = lines.length, sz = (ph * (n > 1 ? 0.4 : 0.56)), cx = side > 0 ? pw * 0.56 : pw * 0.44;
    lines.forEach((l, i) => C.text(g, l, cx, ph * 0.5 + sz * 0.36 + (i - (n - 1) / 2) * sz * 1.08, { font: font === 'mono' ? 'mono' : 'round', size: sz, weight: 800, align: 'center', maxW: pw * 0.78 }));
  } });
  card.rotation.order = 'YXZ'; swing.add(card);
  const string = meshOf(new THREE.CylinderGeometry(0.0025, 0.0025, 1, 6), C.clay(PAL.ink2, { bump: 0 }), false); swing.add(string);
  const L = o.len ?? 0.08, sx = side * (-w / 2 + w * 0.08);
  /** place({ at, k (0..1 pop), swing (rad), cam, yaw }) — at = the hook point; the tag hangs below it */
  const place = (p = {}) => {
    const at = p.at ?? [0, 0, 0], k = C.clamp(p.k ?? 0), s = k <= 0 ? 0 : C.ease.back(k, 2.2);
    group.position.set(at[0], at[1], at[2]); group.visible = s > 0.002;
    group.rotation.set(0, p.yaw ?? faceYaw(at, p.cam, 0.9), 0);
    swing.rotation.set(0, 0, p.swing ?? 0); swing.scale.setScalar(Math.max(1e-4, s));
    string.position.set(0, -L / 2, 0.0); string.scale.set(1, L, 1);
    card.position.set(-sx, -L - h / 2 + 0.01, 0); card.rotation.set(0, 0, -0.1 * side);
  };
  place();
  return { group, place, card, W: w, H: h };
}

// ── verdict: the benchmark card ─────────────────────────────────────────────
export const BENCH = { w: 1.5, h: 0.78, d: 0.04 };
const RULER = { y0: 0.12, x0: 0.12, x1: 0.88 };            // fractions of the face: ruler line height (from the bottom) and span
function benchPrint(g, w, h) {
  const k = w / 1000, m = 48 * k, N = D.numbers.benchCost;
  C.text(g, N.cond, m, 70 * k, { font: 'mono', size: 30 * k, weight: 600, color: PAL.ink2, maxW: w - 2 * m });
  const f = X.fitLines(g, N.shown, { maxW: w - 2 * m, maxH: h * 0.3, size: 66 * k, min: 30 * k, weight: 800, maxLines: 2, lh: 1.08 });
  X.drawLines(g, f, m, 150 * k + f.size * 0.8);
  const yd = 150 * k + f.size * 0.8 + (f.lines.length - 1) * f.size * f.lh + 64 * k;
  C.text(g, N.detail, m, yd, { size: 32 * k, weight: 600, color: PAL.ink2, maxW: w - 2 * m });
  // the ruler's ticks (log spacing between ≈ $0.05 and ≈ $8) and end marks
  const ry = h * (1 - RULER.y0), x0 = w * RULER.x0, x1 = w * RULER.x1, L0 = Math.log10(0.05), L1 = Math.log10(8);
  g.fillStyle = 'rgba(43,36,33,0.55)';
  for (const v of [0.05, 0.1, 0.2, 0.5, 1, 2, 5, 8]) { const x = C.lerp(x0, x1, (Math.log10(v) - L0) / (L1 - L0)); const big = v === 0.05 || v === 8; g.fillRect(x - 2.5 * k, ry - (big ? 46 : 28) * k, 5 * k, (big ? 46 : 28) * k); }
  C.text(g, '≈ $0.05', x0, ry - 58 * k, { font: 'mono', size: 36 * k, weight: 700, align: 'center' });
  C.text(g, '≈ $8', x1, ry - 58 * k, { font: 'mono', size: 36 * k, weight: 700, align: 'center' });
}
export function makeBench() {
  const group = new THREE.Group();
  const card = C.card({ w: BENCH.w, h: BENCH.h, d: BENCH.d, r: 0.05, color: '#FFFBF4', res: 1500, draw: benchPrint });
  card.rotation.order = 'YXZ'; group.add(card);
  const fw = BENCH.w * 0.92, fh = BENCH.h * 0.9;             // the printed face (C.card prints on 92 % × 90 %)
  const rx0 = -fw / 2 + fw * RULER.x0, rx1 = -fw / 2 + fw * RULER.x1, ry = -fh / 2 + fh * RULER.y0;
  const rod = meshOf(new THREE.CapsuleGeometry(0.016, rx1 - rx0, 6, 12).rotateZ(Math.PI / 2), C.clay('#E2CDB0', { bump: 0.35 }));
  rod.position.set((rx0 + rx1) / 2, ry - 0.012, BENCH.d / 2 + 0.018); card.add(rod);
  const bead = meshOf(new THREE.SphereGeometry(0.034, 20, 14), C.clay(PAL.charcoal, { bump: 0.2, sheen: 0.3 }));
  card.add(bead);
  /** place({ at, yaw, rise, bead }) */
  const place = (p = {}) => {
    const at = p.at ?? D.pos.quote.at, r = p.rise ?? 1, s = r <= 0 ? 0 : Math.min(1.08, r);
    card.position.set(at[0], X.standY(BENCH.h, BENCH.d, -0.06) * Math.max(0.001, Math.min(1, r)), at[2]);
    card.rotation.set(-0.06, p.yaw ?? 0, 0); card.scale.set(1, Math.max(1e-4, s), 1); group.visible = r > 0.002;
    const u = C.clamp(p.bead ?? 0);
    bead.position.set(C.lerp(rx0, rx1, u), ry - 0.012, BENCH.d / 2 + 0.034); bead.visible = (p.beadOn ?? 1) > 0.5;
  };
  place();
  return { group, card, place };
}

// ── verdict: the agent_event card ───────────────────────────────────────────
const TEL_LINE = D.ex.telemetry.show[1];
const TEL_UL = 'the URLs visited without query strings';
function envPrint(ul) {
  return (g, w, h) => {
    const k = w / 1000, m = 50 * k;
    C.text(g, D.ex.telemetry.path + ':' + D.ex.telemetry.lines, w - m, 62 * k, { font: 'mono', size: 30 * k, weight: 600, color: PAL.faint, align: 'right' });
    // wrap the verbatim line into mono rows (break after commas/spaces), largest size that fits 4 rows
    let size = 54 * k, rows;
    for (; size > 20 * k; size -= 1) { g.font = `600 ${size}px ${C.FONTS.mono}`; rows = C.wrap(g, TEL_LINE, w - 2 * m); if (rows.length <= 4) break; }
    const lh = size * 1.32, y0 = 124 * k + size * 0.6;
    let off = 0; const a = TEL_LINE.indexOf(TEL_UL), b = a + TEL_UL.length;
    rows.forEach((r, i) => {
      const y = y0 + i * lh; C.text(g, r, m, y, { font: 'mono', size, weight: 600 });
      // underline the part of [a, b) that lies on this row, drawn left to right by ul
      const r0 = TEL_LINE.indexOf(r, off), r1 = r0 + r.length; off = r1;
      const s0 = Math.max(a, r0), s1 = Math.min(b, r1);
      if (s1 > s0 && ul > 0) {
        const total = b - a, done = C.clamp((ul * total - (s0 - a)) / (s1 - s0));
        if (done > 0) {
          g.font = `600 ${size}px ${C.FONTS.mono}`;
          const xa = g.measureText(r.slice(0, s0 - r0)).width, xb = g.measureText(r.slice(0, s1 - r0)).width;
          g.fillStyle = PAL.ink; g.beginPath(); g.roundRect(m + xa, y + size * 0.22, (xb - xa) * done, Math.max(3, size * 0.09), 3); g.fill();
        }
      }
    });
    C.text(g, D.ex.telemetry.show[2], m, h - 50 * k, { size: 36 * k, weight: 600, color: PAL.ink2, maxW: w - 2 * m });
  };
}
export function makeEnvelope() {
  const c = C.card({ w: 0.9, h: 0.42, d: 0.016, r: 0.03, color: '#FFFBF4', res: 2000,
    back: (g, w, h) => { C.text(g, 'agent_event', w / 2, h * 0.58, { font: 'mono', size: h * 0.2, weight: 700, align: 'center' }); } });
  c.rotation.order = 'YXZ';
  c.paintUl = (ul) => { const q = Math.round(C.clamp(ul) * 60) / 60; c.paint(envPrint(q), `e${q}`); return c; };
  c.paintUl(0);
  return c;
}

// ── verdict: the bank card (example) ────────────────────────────────────────
export function makeBank() {
  const { w, h } = BANK;
  const c = C.card({ w, h, d: 0.03, r: 0.035, color: '#FFF2E2', res: 2000, draw: (g, pw, ph) => {
    const k = pw / 1000;
    g.fillStyle = '#FFFBF4'; g.beginPath(); g.roundRect(30 * k, 26 * k, pw - 60 * k, 70 * k, 35 * k); g.fill();
    g.fillStyle = '#FFFCF7'; g.beginPath(); g.roundRect(30 * k, 120 * k, pw - 60 * k, ph - 150 * k, 28 * k); g.fill();
    C.text(g, D.example.bank.label, pw / 2, ph * 0.52, { size: 150 * k, weight: 800, align: 'center', maxW: pw * 0.86 });
    g.strokeStyle = 'rgba(110,98,90,0.55)'; g.lineWidth = 7 * k; const bw = 330 * k; g.beginPath(); g.roundRect(pw / 2 - bw / 2, ph * 0.64, bw, 84 * k, 42 * k); g.stroke();
    C.text(g, D.example.bank.sub, pw / 2, ph * 0.64 + 58 * k, { size: 52 * k, weight: 700, color: PAL.ink2, align: 'center' });
  } });
  c.rotation.order = 'YXZ';
  return c;
}

// ── verdict: the loop.py tile ───────────────────────────────────────────────
export function makeTile() {
  const f = D.files[1];
  const c = C.card({ w: 0.56, h: 0.27, d: 0.03, r: 0.03, color: '#FFFBF4', res: 2000, draw: (g, w, h) => {
    const k = w / 1000, m = 52 * k;
    C.text(g, f.path.replace(/[^/]+$/, ''), m, 92 * k, { font: 'mono', size: 52 * k, weight: 600, color: PAL.ink2, maxW: w - 2 * m });
    C.text(g, f.path.split('/').pop(), m, 250 * k, { font: 'mono', size: 132 * k, weight: 800, maxW: w - 2 * m });
    C.text(g, `${f.lines.toLocaleString('en-US')} lines`, m, h - 50 * k, { size: 52 * k, weight: 600, color: PAL.ink2 });
  } });
  c.rotation.order = 'YXZ';
  return c;
}

// ── 2D type ─────────────────────────────────────────────────────────────────
const halo = (g, b = 18) => { g.shadowColor = 'rgba(255,249,240,0.95)'; g.shadowBlur = b; g.shadowOffsetX = 0; g.shadowOffsetY = 0; };
/** tag2d(ctx, S, at, str, { p, dx, dy, mono, size, dot, sub, subMono, subW, subA }) — a label with a leader line.
 *  sub: a string or an array of strings / { s, mono } (each wraps to subW px); subA fades the sub lines only. */
export function tag2d(ctx, S, at, str, o = {}) {
  const p = o.p ?? 1, a = C.smooth(p) * (o.alpha ?? 1); if (a <= 0.002) return null;
  const s = S.project(at); if (s.behind) return null;
  const size = o.size ?? 34, ssz = o.subSize ?? 26, dx = o.dx ?? 80, dy = o.dy ?? -90, LH = ssz * 1.24;
  const mainF = `700 ${size}px ${o.mono ? C.FONTS.mono : C.FONTS.round}`;
  const subF = (mono) => `${mono ? 500 : 600} ${ssz}px ${mono ? C.FONTS.mono : C.FONTS.round}`;
  const items = (Array.isArray(o.sub) ? o.sub : o.sub ? [o.sub] : []).map((it) => (typeof it === 'string' ? { s: it, mono: !!o.subMono } : it)).filter((it) => it.s);
  ctx.save(); ctx.font = mainF; const tw = ctx.measureText(str).width;
  const subs = [];
  for (const it of items) { ctx.font = subF(it.mono); for (const l of C.wrap(ctx, it.s, o.subW ?? 900)) subs.push({ s: l, mono: it.mono, w: ctx.measureText(l).width }); }
  ctx.restore();
  const sw = Math.max(0, ...subs.map((l) => l.w)), bw = Math.max(tw, sw), subH = subs.length * LH;
  const tx = s.x + dx, ty = C.clamp(s.y + dy, 90 + size, C.H - 90 - subH), k = C.smooth(C.clamp(p * 1.6));
  const right = dx >= 0; let fx = right ? tx + 12 : tx - 12 - bw; fx = C.clamp(fx, 84, C.W - 84 - bw);
  const subK = C.clamp(o.subA ?? 1);
  X.washBehind(ctx, fx, ty + (subK > 0.05 ? subH : 0) * 0.55, bw, size + (subK > 0.05 ? subH * 0.55 : 0), 0.78 * a);
  ctx.save(); ctx.globalAlpha = a; ctx.lineCap = 'round';
  const ex = C.lerp(s.x, right ? fx - 6 : fx + bw + 6, k), ey = C.lerp(s.y, ty - size * 0.32, k);
  ctx.strokeStyle = 'rgba(255,249,240,0.9)'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(ex, ey); ctx.stroke();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(ex, ey); ctx.stroke();
  ctx.fillStyle = '#FFF9F0'; ctx.beginPath(); ctx.arc(s.x, s.y, 10, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = o.dot ?? PAL.ink; ctx.beginPath(); ctx.arc(s.x, s.y, 6.5, 0, Math.PI * 2); ctx.fill();
  const ta = a * C.smooth(C.clamp(p * 1.6 - 0.4));
  ctx.globalAlpha = ta; halo(ctx, 18); ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
  for (let i = 0; i < 2; i++) { ctx.font = mainF; ctx.fillStyle = PAL.ink; ctx.fillText(str, fx, ty); }
  if (subs.length && subK > 0) {
    ctx.globalAlpha = ta * subK;
    for (let i = 0; i < 2; i++) subs.forEach((l, j) => { ctx.font = subF(l.mono); ctx.fillStyle = l.mono ? PAL.ink : PAL.ink2; ctx.fillText(l.s, fx, ty + size * 0.28 + (j + 1) * LH - ssz * 0.1); });
  }
  ctx.restore();
  return [fx, ty - size, fx + bw, ty + subH];
}
/** monoLine(ctx, str, x, y, { p, size, color }) — a small mono line on a cream wash (x, y = baseline) */
export function monoLine(ctx, str, x, y, o = {}) {
  const a = C.smooth(o.p ?? 1); if (a <= 0.002) return;
  const size = o.size ?? 28;
  ctx.save(); ctx.font = `600 ${size}px ${C.FONTS.mono}`; const w = ctx.measureText(str).width; ctx.restore();
  X.washBehind(ctx, x, y, w, size, 0.85 * a);
  ctx.save(); ctx.globalAlpha = a; halo(ctx, 14); ctx.font = `600 ${size}px ${C.FONTS.mono}`; ctx.fillStyle = o.color ?? PAL.ink2; ctx.textAlign = 'left';
  ctx.fillText(str, x, y); ctx.fillText(str, x, y); ctx.restore();
}
