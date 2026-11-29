// Shared crew set for the browser-use video (written by pair A, 01-hook/02-problem). Every segment imports it; nobody
// else edits it. Geometry and colours come from _data.js (D.pos, D.crew); every printed string is quoted from _data.js
// (D.card, D.bench, D.cloud, D.crew, D.example.*). Nothing here invents facts. No logos, no real site UI: the browser is a
// plain cream clay window and its page is our own generic example page.
//
//   import * as X from './_crew-set.js';
//
// PURITY: draw(t) must be a pure function of t. Every maker has a place()/pose()/set() that sets ALL of its mutable
// state with defaults; call it for every object you added, every frame (render workers draw frames out of order).
// Never derive a pose from another object's previous-frame position.
//
// SET
//   X.fonts()                       await in setup (Poppins 500-800)
//   X.STUDIO, X.studio(o)           C.studio with this video's light pool (center [0.1,0,-0.2], span 6.5); o overrides
//   X.POS, X.CAM                    D.pos and D.cam (suggested framings)
//   X.TOP                           the block / bench top height (0.5)
//   X.BEANIE                        0.085: extra clearance for anything carried on a beanie head (you)
//   X.exampleTag(ctx, alpha)        "example", small mono upper right, on a soft wash: whenever D.example is on screen
//   X.caption(ctx, str, o)          C.caption over a soft cream wash (kicker included); same options as C.caption
//   X.washBehind(ctx, x, y, w, size, a)   a soft cream wash behind any 2D line you print yourself (x, y = baseline)
//
// CREW (D.crew; colours are identities, never meanings)
//   X.CREW.model|worker|judge|you   { role (kit role), color (hex), label }
//   X.makeModel(seed = 3)           the model: lead (headset), sun
//   X.makeWorker(seed = 13)         the REPL worker: builder (hard hat), cobalt
//   X.makeJudge(seed = 17)          the judge: reviewer (magnifier), grape
//   X.makeYou(seed = 9)             you: scout (beanie; the kit's beanie is aqua, it reads on bubble), bubble
//
// RECURRING OBJECTS. Each returns { group, …, place } unless noted; add .group to S.root.
//   X.makeBlock()                   the block at D.pos.block with two prints and a warm glow.
//                                   place({ rise = 1, repo = 0, line = 0, bench = 1, glow = 0 })
//                                     rise 0 under the floor … 1 standing (>1 = overshoot stretch); repo = the repo print
//                                     (`browser-use /` + browser-use); line = D.card.line, its own fade; bench = the bench
//                                     print (REPL, browser_use/repl/worker.py, "runs each cell · variables survive");
//                                     glow 0..1 = a warm light in the bench face (a cell running). .top() → current top y
//   X.makePedestal()                the model's round clay drum at D.pos.pedestal, printed "model" + one of D.crew.model.subs.
//                                   place({ rise = 1, sub = 0, subFade = 1 }) — sub indexes subs; a fractional sub cross-
//                                   fades its neighbours (1.5 = half subs[1], half subs[2]). .top() → its top y (0.24)
//   X.makeBrowser(o = { at, w, h, yaw, platform: true })
//                                   the standing cream window (D.pos.browser: 1.5 × 1.0, yaw -0.22) on its soft platform
//                                   (D.pos.platform, same yaw). With o.at given and no o.yaw, yaw = 0. o.w scales the whole
//                                   window uniformly (w / 1.5; the page keeps its layout), platform: false drops the platform.
//                                   Top strip: tab "example", address pill "example.com/slots", pill "signed in" (signedIn).
//                                   Page tiles (thin clay tiles, KEYS): heading, row0, row1, row2, book41, book44, field, footer.
//                                   place({ rise = 1, plat = 1, mode = 'slots', from = 'slots', mix = 1, lit: { key: 0..1 },
//                                           press: { key: 0..1 }, typed = 0, text, injection = 0, scroll = 0, cloud = 0, ids = 0,
//                                           dim = 0, yaw, t = 0 })
//                                     rise: the window out of its platform (0 hidden … 1 up, >1 stretch); plat: the platform
//                                     (0 sunk … 1 up). mode 'slots'|'booked'|'moved'|'signedIn'; mix 0..1 blends from `from`
//                                     to `mode` (each tile staggered, eased, with a clay wobble; buttons jump). booked: row1
//                                     reads D.example.page.booked and widens, Book 41 shrinks away, a small green ✓ takes its place.
//                                     moved: rows shuffle (Tue up, Mon middle), both Book buttons jump to the left of their rows;
//                                     the spot where Book 41 was (X.EMPTY_AT) is blank page. lit: warm glint per tile; press:
//                                     pushes a tile in; typed 0..1 types D.example.page.fieldValue into the field (caret while
//                                     0 < typed < 1; text overrides the string typed); injection 0..1 fades in D.example.injection on the footer (small, grey);
//                                     scroll: content moves up by scroll × 0.16 m (one row pitch; negative = down), tiles that
//                                     leave the page area fade; cloud 0..1 fades in the platform's front print D.cloud.label;
//                                     ids 0..1 pops tiny mono tags [41], [44] at the buttons; dim 0..1 washes the whole prop
//                                     toward the floor colour; t drives a tiny bob of the ✓.
//                                   tile(key) → the tile Group (page-local; place() resets every tile, move it after place())
//                                   elementAt(key) → [x,y,z] world centre of the tile's front face (call after place())
//                                   pageAt(px, py, pz = FRONT) → world point for page-local coordinates (window units)
//                                   checkAt() → world centre of the booked ✓; LAYOUT (page-local rest spots), KEYS
//   X.EMPTY_AT                      world point (main browser) where Book 41 sits in 'slots': the script's fixed spot
//   X.restAt(key, mode = 'slots')   world front-centre of a tile at rest in the main browser (static, no instance needed)
//   X.makeCord(o = { pts: D.pos.cord.pts })
//                                   a clay cord (tube, radius D.pos.cord.r) with a small standing tag `CDP` and, for the
//                                   default points, a socket block on the platform at its end.
//                                   place({ draw = 1, glow = 0, dim = 0, tag = 1, cam, pulses: [{ u, size = 1 }] })
//                                     draw 0..1 grows from the bench; glow warm; dim toward the floor colour; tag 0..1 pops
//                                     the CDP tag (turns toward cam if given); pulses: up to 6 clay beads at u along the cord.
//                                   pointAt(u) → [x,y,z] on the centre line
//   X.makeCard({ w = 0.44, h = 0.3, d = 0.026, lines, mono = true, header, foot, size, align, color, res })
//                                   the generic thick card (cells, outputs, quotes, tags). lines: [str | { s, mono, weight,
//                                   color }]; header: small mono line on top with a hairline (e.g. 'cell'); foot: small faint
//                                   line at the bottom (e.g. D.example.outputCut); size = font px per 1000 px of card width
//                                   (default: the largest size at which every full line fits; typing never reflows).
//                                   → C.card (rotation.order 'YXZ') with .setLines(lines, shown = 1) (shown 0..1 of all
//                                   characters, typed in order, caret while typing), .highlight(i) (line i bold ink, the rest
//                                   ink2; -1 none), .set(o) (any of lines/header/foot/mono/align). Repaints only on change.
//   X.makeTaskCard({ w = 0.42 })    the task card (D.example.task, two lines, Poppins 700), w × 0.476w; C.card 'YXZ'
//   X.makeShot()                    the screenshot card (0.44 × 0.34): mono header `screenshot()` over a small clay-style
//                                   replica of the example page. .set({ mode = 'slots'|'booked'|'injection' })
//   X.makeScript()                  problem's plunger (example), in the main browser's frame, rail ~D.pos.script.at: a
//                                   faceless rail in front of the platform, a carriage, a mast with a short arm (the mast stands
//                                   0.2 m right of the spot it pokes), a rod with a soft round tip,
//                                   and a plate printed D.example.script.label + D.example.script.lines (mono).
//                                   place({ rise = 1, roll = 0, poke = 0, target = 'book41', from = null, travel = 1,
//                                           mark = null|'check'|'cross', markS = 0, dent = 0, t = 0 })
//                                     target 'book41'|'field'|'empty': the fixed spots (Book 41 and the field in 'slots';
//                                     'empty' = X.EMPTY_AT, the same coordinates as book41); from + travel 0..1 moves the
//                                     carriage between two spots; poke 0 = tip 14 cm off the page … 1 = touching (pressing a
//                                     button 6 mm); mark pops at the tip (markS 0..1, ease it); dent 0..1 a small dent on the
//                                     page at the target; rise 0 sunk … 1 up; roll = metres along the rail (rolls in from +).
//                                   tipAt() → world tip centre (after place); PLATE (plate world centre)
//   X.makeList(o = { at, yaw })     a column of five blank clay tiles (a menu, no text), hook default at in front of the model
//                                   on the block. place({ rise = 1, tumble = 0, at, yaw }) — rise pops the tiles in (staggered);
//                                   tumble 0..1 over list.DUR (1.3 s): the column tips and the tiles fall flat onto the block
//                                   top or the floor (whatever is under each landing spot) with a bounce.
//                                   landings(t0) → puff events [{ t0, pos, size }] for a tip that starts at t0
//   X.CHORE, X.makeChore(k)         problem's chore cards: cream clay slabs { w 0.56, h 0.105, d 0.2 } printed big
//                                   D.example.chores[k] on the front (C.block: origin at its bottom centre)
//   X.choreOn(obj, k, top, sway=0)  stacks chore k (0 bottom … 2 top) on a head top (agent.top() after pose), above the
//                                   beanie; sway (rad) leans the whole stack about the head
//   X.PROBLEM_END                   problem's last frame (idea's first frame), see the comment at the bottom
//
// PRINT HELPERS (inside card/block draw callbacks)
//   X.fitLines(g, str, o) / X.drawLines(g, fit, x, y, o)   wrap + shrink to a box (breaks at spaces, - and /)
//   X.printPlane(w, h, res, draw)   a flat ink print to stick on any face (.tex.paint(fn, key); fade .material.opacity)
//   X.standY(h, d, lean)            centre y of a card (h × d) standing on the floor, leaning back by `lean` rad
//
// SWEEP TOOLING (inert unless a sweep script calls it)
//   X.capReset()                    first thing in draw(): clears the caption boxes X.caption/washBehind record
//   X.registerPrints(S, [{ name, obj, rect? }])   globalThis.__probe() → per print: on-screen share + screen box
//
// Kit gotchas carried over: C.setOpacity sets .visible itself (set visibility after it); flat cards need
// rotation.order = 'YXZ' (done here); C.source draws at 22 px (anything the viewer must read needs ≥ 26 px some other
// way); C.label clamping can cross its own leader (flip dx by hand); happy above ~0.3 reads as eyes shut; the beanie is
// one fixed aqua (never on an aqua body) and its cuff sits near eye height: cards on a beanie head need X.BEANIE more.
import * as C from '/engine/styles/crew.js';
import { D } from './_data.js';
const { THREE, PAL } = C;

// ── set ─────────────────────────────────────────────────────────────────────
export async function fonts() {
  try { for (const w of [500, 600, 700, 800]) await document.fonts.load(`${w} 40px Poppins`); } catch { /**/ }
}
export const STUDIO = { center: [0.1, 0, -0.2], span: 6.5 };
export const studio = (o = {}) => C.studio({ ...STUDIO, ...o });
export const POS = D.pos;
export const CAM = D.cam;
export const TOP = D.pos.block.h;
export const BEANIE = 0.085;
const CREAM = '#FFF8EE';

// ── 2D type helpers ─────────────────────────────────────────────────────────
const capRects = () => (globalThis.__caps ??= []);
export function capReset() { globalThis.__caps = []; }
/** a soft cream wash behind a 2D line of text (x, y = baseline; w = text width; size = px) */
export function washBehind(ctx, x, y, w, size, a = 0.9) {
  if (a <= 0) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.fillStyle = PAL.fade; ctx.filter = 'blur(14px)';
  ctx.beginPath(); ctx.roundRect(x - 34, y - size - 22, w + 68, size + 46, 30); ctx.fill(); ctx.restore();
  if (a > 0.3) capRects().push([x, y - size, x + w, y + size * 0.3]);
}
/** C.caption over a soft cream wash that covers the caption and its kicker */
export function caption(ctx, str, o = {}) {
  const p = C.smooth(o.p ?? 1) * (o.alpha ?? 1); if (p <= 0) return;
  const size = o.size ?? 54, width = o.width ?? 1150, x = o.x ?? 120, y = o.y ?? C.H - 118;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.font = `700 ${size}px ${C.FONTS.round}`;
  const ls = C.wrap(ctx, str, width), lh = size * 1.16, y0 = y - (ls.length - 1) * lh;
  let w = Math.max(...ls.map((l) => ctx.measureText(l).width));
  if (o.kicker) { ctx.font = `600 26px ${C.FONTS.mono}`; w = Math.max(w, ctx.measureText(o.kicker).width + 2 * o.kicker.length); }
  const top = (o.kicker ? y0 - size - 30 : y0 - size * 0.95) - 40, bot = y + size * 0.32 + 36, pad = 60;
  ctx.globalAlpha = p * (o.wash ?? 0.95); ctx.fillStyle = PAL.fade; ctx.filter = 'blur(16px)';
  ctx.beginPath(); ctx.roundRect(x - pad, top, w + 2 * pad, bot - top, 40); ctx.fill();
  ctx.restore();
  if (p > 0.3) capRects().push([x, top + 40, x + w, bot - 36]);
  C.caption(ctx, str, o);
}
/** "example", small mono upper right, on a soft wash */
export function exampleTag(ctx, alpha = 1) {
  if (alpha <= 0.002) return;
  const a = Math.min(1, alpha);
  ctx.save(); ctx.font = `600 26px ${C.FONTS.mono}`; try { ctx.letterSpacing = '2px'; } catch { /**/ }
  const w = ctx.measureText(D.example.tag).width; ctx.restore();
  washBehind(ctx, C.W - 84 - w, 96, w, 26, 0.85 * a);
  ctx.save(); ctx.globalAlpha = a * 0.95; ctx.font = `600 26px ${C.FONTS.mono}`;
  ctx.textAlign = 'right'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = PAL.ink2;
  ctx.shadowColor = 'rgba(255,249,240,0.95)'; ctx.shadowBlur = 14;
  try { ctx.letterSpacing = '2px'; } catch { /**/ }
  ctx.fillText(D.example.tag, C.W - 84, 96); ctx.fillText(D.example.tag, C.W - 84, 96);
  ctx.restore();
}

// ── sweep probe ─────────────────────────────────────────────────────────────
/** registerPrints(S, [{ name, obj, rect?: [x0, x1, y0, y1] in obj-local units }]) → globalThis.__probe() returns, per
 *  print, the share of a 7×3 sample grid that is on screen (0 when hidden) and its screen box */
export function registerPrints(S, list) {
  list = list.filter((it) => it.obj);
  const v = new THREE.Vector3(), sc = new THREE.Vector3();
  globalThis.__probe = () => {
    S.scene.updateMatrixWorld(true);
    const out = list.map((it) => {
      const o = it.obj; let vis = true;
      for (let q = o; q; q = q.parent) if (!q.visible) { vis = false; break; }
      if (o.material && o.material.opacity < 0.08) vis = false;
      o.getWorldScale(sc); if (Math.min(Math.abs(sc.x), Math.abs(sc.y), Math.abs(sc.z)) < 1e-3) vis = false;
      if (!vis) return [it.name, 0, null];
      let r = it.rect;
      if (!r) { o.geometry.computeBoundingBox(); const b = o.geometry.boundingBox; r = [b.min.x, b.max.x, b.min.y, b.max.y]; }
      let n = 0, inn = 0, bx = [1e9, 1e9, -1e9, -1e9];
      for (let i = 0; i < 7; i++) for (let j = 0; j < 3; j++) {
        v.set(C.lerp(r[0], r[1], i / 6), C.lerp(r[2], r[3], j / 2), 0).applyMatrix4(o.matrixWorld);
        const s = S.project(v); n++;
        if (!s.behind && s.x >= 0 && s.x <= C.W && s.y >= 0 && s.y <= C.H) { inn++; bx = [Math.min(bx[0], s.x), Math.min(bx[1], s.y), Math.max(bx[2], s.x), Math.max(bx[3], s.y)]; }
      }
      return [it.name, inn / n, inn ? bx : null];
    });
    return { prints: out, caps: globalThis.__caps ?? [], cam: S.camera.position.toArray() };
  };
}

// ── crew ────────────────────────────────────────────────────────────────────
export const CREW = Object.fromEntries(['model', 'worker', 'judge', 'you'].map((k) => [k, { role: D.crew[k].role, color: PAL[D.crew[k].color], label: D.crew[k].label }]));
export const makeModel = (seed = 3) => C.agent({ role: CREW.model.role, color: CREW.model.color, seed });
export const makeWorker = (seed = 13) => C.agent({ role: CREW.worker.role, color: CREW.worker.color, seed });
export const makeJudge = (seed = 17) => C.agent({ role: CREW.judge.role, color: CREW.judge.color, seed });
export const makeYou = (seed = 9) => C.agent({ role: CREW.you.role, color: CREW.you.color, seed });

// ── print helpers ───────────────────────────────────────────────────────────
const fontOf = (font) => (font === 'mono' ? C.FONTS.mono : C.FONTS.round);
function wrapAny(g, str, maxW) {
  const toks = String(str).split(/(?<=[\s/-])/), out = [];
  let line = '';
  for (const tk of toks) {
    const next = line + tk;
    if (line && g.measureText(next.trimEnd()).width > maxW) { out.push(line.trimEnd()); line = tk.trimStart(); } else line = next;
  }
  if (line.trim()) out.push(line.trimEnd());
  return out;
}
/** the largest size ≤ size whose wrapped lines fit maxW × maxH in ≤ maxLines lines → { size, lines, weight, font, lh } */
export function fitLines(g, str, { maxW, maxH = 1e9, size = 80, min = 12, weight = 700, font = 'round', lh = 1.12, maxLines = 3 } = {}) {
  let best = null;
  for (let s = Math.round(size); s >= min; s -= 1) {
    g.font = `${weight} ${s}px ${fontOf(font)}`;
    const lines = wrapAny(g, str, maxW);
    best = { size: s, lines, weight, font, lh };
    if (lines.length <= maxLines && lines.every((l) => g.measureText(l).width <= maxW) && (lines.length - 1) * s * lh + s <= maxH) return best;
  }
  return best;
}
export function drawLines(g, f, x, y, o = {}) {
  f.lines.forEach((l, i) => C.text(g, l, x, y + i * f.size * f.lh, { size: f.size, weight: f.weight, font: f.font, color: o.color ?? PAL.ink, align: o.align ?? 'left', tracking: o.tracking ?? 0 }));
}
/** a flat ink print (same material as the kit's block prints) to stick on any face; facing +z */
export function printPlane(w, h, res, draw, o = {}) {
  const tx = C.canvasTex(Math.max(2, Math.round(w * res)), Math.max(2, Math.round(h * res)));
  if (draw) tx.paint(draw, 'init');
  const mt = new THREE.MeshStandardMaterial({ map: tx, transparent: true, depthWrite: false, roughness: 0.75, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, envMapIntensity: 0.4 });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mt);
  m.userData.noAO = true; m.renderOrder = 3; m.tex = tx;
  return m;
}
/** centre height of a card (height h, thickness d) standing on the floor and leaning back by `lean` */
export const standY = (h, d, lean = 0) => (h / 2) * Math.cos(lean) + (d / 2) * Math.abs(Math.sin(lean)) + 0.002;
const meshOf = (geo, mat, cast = true) => { const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = true; return m; };
const setPrint = (m, a) => { m.material.opacity = a; m.visible = a > 0.002; };
const _c1 = new THREE.Color(), FLOORC = new THREE.Color(PAL.floor);
/** wash materials toward the floor colour by k (remembers each base colour) */
function tint(mats, k) {
  for (const m of mats) { if (!m.userData.base) m.userData.base = m.color.clone(); m.color.copy(m.userData.base).lerp(FLOORC, k); }
}
/** rounded drum profile (lathe) — radius r, height h, edge radius e */
function drumGeo(r, h, e = 0.035, seg = 56) {
  const pts = [new THREE.Vector2(0.0005, 0)];
  for (let i = 0; i <= 6; i++) { const a = (i / 6) * Math.PI / 2; pts.push(new THREE.Vector2(r - e + Math.sin(a) * e, e - Math.cos(a) * e)); }
  for (let i = 0; i <= 6; i++) { const a = (i / 6) * Math.PI / 2; pts.push(new THREE.Vector2(r - e + Math.cos(a) * e, h - e + Math.sin(a) * e)); }
  pts.push(new THREE.Vector2(0.0005, h));
  return new THREE.LatheGeometry(pts, seg);
}

// ── the block: repo print (hook) → REPL bench print (idea on) ──────────────
const BK = D.pos.block;
const FACE = { w: BK.w - BK.r * 1.4, h: BK.h - BK.r * 1.4, res: 1400 };
const fy = (y) => (BK.h - BK.r * 0.7 - y) * FACE.res;           // world height on the face → canvas px from the top
function repoPrint(g, w) {
  const x = 104;
  C.text(g, D.card.owner, x + 4, fy(0.392), { font: 'mono', size: 70, weight: 600, color: PAL.ink2 });
  C.text(g, D.card.name, x - 6, fy(0.198), { size: 240, weight: 800, tracking: -5, maxW: w - 2 * x });
}
const LINE = { y0: 0.062, y1: 0.152 };
function linePrint(g, w, h) {
  C.text(g, D.card.line, 104, h * 0.8, { size: 88, weight: 600, color: PAL.ink2, maxW: w - 208 });
}
function benchPrint(g, w) {
  const x = 104;
  C.text(g, D.bench.name, x - 6, fy(0.255), { size: 266, weight: 800, tracking: -5, maxW: w * 0.5 });
  C.text(g, D.bench.path, x, fy(0.163), { font: 'mono', size: 74, weight: 600, color: PAL.ink, maxW: w - 2 * x });
  C.text(g, D.bench.sub, x, fy(0.083), { size: 66, weight: 600, color: PAL.ink2, maxW: w - 2 * x });
}
function glowPrint(g, w, h) {
  const r = g.createRadialGradient(w * 0.5, h * 0.55, 0, w * 0.5, h * 0.55, w * 0.55);
  r.addColorStop(0, 'rgba(255,190,90,0.95)'); r.addColorStop(0.45, 'rgba(255,175,80,0.45)'); r.addColorStop(1, 'rgba(255,170,80,0)');
  g.fillStyle = r; g.fillRect(0, 0, w, h);
}
export function makeBlock() {
  const group = new THREE.Group();
  const block = C.block({ w: BK.w, h: BK.h, d: BK.d, r: BK.r, color: '#FFFBF4', res: FACE.res, draw: repoPrint });
  group.add(block);
  const zF = BK.d / 2 + 0.0016;
  const line = printPlane(FACE.w, LINE.y1 - LINE.y0, FACE.res, linePrint);
  line.position.set(0, (LINE.y0 + LINE.y1) / 2, zF); group.add(line);
  const bench = printPlane(FACE.w, FACE.h, FACE.res, benchPrint);
  bench.position.set(0, BK.h / 2, zF + 0.0002); group.add(bench);
  const glowM = new THREE.MeshBasicMaterial({ map: C.canvasTex(512, 160).paint(glowPrint, 'g'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, opacity: 0 });
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(FACE.w * 1.02, FACE.h * 1.05), glowM);
  glow.userData.noAO = true; glow.renderOrder = 2; glow.position.set(0, BK.h / 2, zF - 0.0004); group.add(glow);
  const bodyM = block.body.material, WARM = new THREE.Color('#FFB347');
  let topY = BK.h;
  /** place({ rise = 1, repo = 0, line = 0, bench = 1, glow = 0 }) — every frame */
  const place = (o = {}) => {
    const r = o.rise ?? 1, base = C.clamp(r), sy = 1 + Math.max(0, r - 1) * 0.7, sxz = 1 / Math.sqrt(sy);
    group.position.set(BK.at[0], (base - 1) * (BK.h + 0.03), BK.at[2]);
    group.scale.set(sxz, sy, sxz); group.visible = r > 0.002;
    topY = group.position.y + BK.h * sy;
    setPrint(block.face, o.repo ?? 0); setPrint(line, o.line ?? 0); setPrint(bench, o.bench ?? 1);
    const gk = C.clamp(o.glow ?? 0);
    glowM.opacity = 0.55 * gk; glow.visible = gk > 0.002;
    bodyM.emissive.copy(WARM); bodyM.emissiveIntensity = 0.16 * gk;
  };
  place();
  return { group, block, line, bench, glow, place, top: () => topY };
}

// ── the model's pedestal: a round clay drum ────────────────────────────────
const PD = D.pos.pedestal;
const ARC = 1.7;                                               // printed arc (rad) on the front of the drum
function curvedPrint(r, y0, y1, res, draw) {
  const h = y1 - y0, wArc = r * ARC;
  const tx = C.canvasTex(Math.round(wArc * res), Math.round(h * res));
  tx.paint(draw, 'init');
  const mt = new THREE.MeshStandardMaterial({ map: tx, transparent: true, depthWrite: false, roughness: 0.75, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, envMapIntensity: 0.4 });
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 48, 1, true, -ARC / 2, ARC), mt);
  m.position.y = (y0 + y1) / 2; m.userData.noAO = true; m.renderOrder = 3; m.tex = tx;
  return m;
}
export function makePedestal() {
  const group = new THREE.Group(), body = new THREE.Group(); group.add(body);
  body.add(meshOf(drumGeo(PD.r, PD.h, 0.04), C.clay('#FFF6EA', { bump: 0.35 })));
  const R = PD.r + 0.0015, RES = 1800;
  const name = curvedPrint(R, 0.105, 0.215, RES, (g, w, h) => C.text(g, D.crew.model.label.replace(/^the /, ''), w / 2, h * 0.8, { size: h * 0.86, weight: 800, align: 'center', tracking: -3, maxW: w * 0.8 }));
  body.add(name);
  const subs = D.crew.model.subs.map((s) => {
    const m = curvedPrint(R, 0.04, 0.098, RES, (g, w, h) => C.text(g, s, w / 2, h * 0.76, { size: h * 0.74, weight: 600, align: 'center', color: PAL.ink2, maxW: w * 0.9 }));
    body.add(m); return m;
  });
  let topY = PD.h;
  /** place({ rise = 1, sub = 0, subFade = 1 }) — every frame */
  const place = (o = {}) => {
    const r = o.rise ?? 1, sy = Math.max(1e-4, Math.min(1, r)) * (1 + Math.max(0, r - 1) * 0.6), sxz = C.clamp(1 + 0.12 * (1 - Math.min(1, r)), 0.9, 1.12);
    group.position.set(PD.at[0], 0, PD.at[2]); group.scale.set(sxz, sy, sxz); group.visible = r > 0.002;
    topY = PD.h * sy;
    const s = o.sub ?? 0, f = C.clamp(o.subFade ?? 1);
    subs.forEach((m, i) => setPrint(m, f * C.clamp(1 - Math.abs(s - i))));
  };
  place();
  return { group, body, name, subs, place, top: () => topY };
}

// ── the browser: a standing cream clay window on its platform ──────────────
const BR = D.pos.browser, PF = D.pos.platform;
const WIN = { w: 1.5, h: 1.0, d: 0.06 };                      // unscaled window (page layout is in these units)
const PANEL = { w: 1.4, h: 0.81, y: 0.455, d: 0.008 };        // the page panel inset on the window front
export const FRONT = WIN.d / 2 + PANEL.d;                      // z of the page panel's front face (window-local)
const TD = { row: 0.018, btn: 0.03, field: 0.02, head: 0.014, foot: 0.012 };
/** page-local rest spots (window-local x, y from the window bottom) per mode: slots, moved */
export const LAYOUT = {
  heading: { w: 0.62, h: 0.12, d: TD.head, slots: [-0.36, 0.745], moved: [-0.36, 0.745] },
  field:   { w: 0.4, h: 0.11, d: TD.field, slots: [0.44, 0.745], moved: [0.44, 0.745] },
  row0:    { w: 0.72, h: 0.12, d: TD.row, slots: [-0.3, 0.575], moved: [-0.05, 0.415] },
  row1:    { w: 0.72, h: 0.12, d: TD.row, slots: [-0.3, 0.415], moved: [-0.05, 0.575] },
  row2:    { w: 0.72, h: 0.12, d: TD.row, slots: [-0.3, 0.255], moved: [-0.05, 0.255] },
  book41:  { w: 0.24, h: 0.1, d: TD.btn, slots: [0.42, 0.415], moved: [-0.555, 0.575] },
  book44:  { w: 0.24, h: 0.1, d: TD.btn, slots: [0.42, 0.255], moved: [-0.555, 0.255] },
  footer:  { w: 1.32, h: 0.07, d: TD.foot, slots: [0, 0.105], moved: [0, 0.105] },
};
export const KEYS = Object.keys(LAYOUT);
const ORDER = { heading: 0, field: 1, row0: 2, row1: 3, book41: 4, row2: 5, book44: 6, footer: 7 };
const PAGE_Y = [PANEL.y - PANEL.h / 2 + 0.01, PANEL.y + PANEL.h / 2 - 0.01];
const rowText = (i) => { const r = D.example.page.rows[i]; return r.state === 'Book' ? r.time : `${r.time} · ${r.state}`; };
function tilePrint(key) {
  const P = D.example.page;
  return (g, w, h) => {
    const k = w / 1000;
    if (key === 'heading') C.text(g, P.heading, 20 * k, h * 0.76, { size: h * 0.78, weight: 800, tracking: -1.5 * k, maxW: w - 30 * k });
    else if (key === 'row0') {
      const tw = C.text(g, D.example.page.rows[0].time, 46 * k, h * 0.72, { size: h * 0.6, weight: 700, color: PAL.ink2, maxW: w * 0.6 });
      C.text(g, ` · ${D.example.page.rows[0].state}`, 46 * k + tw, h * 0.72, { size: h * 0.6, weight: 600, color: PAL.faint, maxW: w - 80 * k - tw });
    } else if (key === 'row1') C.text(g, rowText(1), 46 * k, h * 0.72, { size: h * 0.6, weight: 700, maxW: w - 92 * k });
    else if (key === 'row2') C.text(g, rowText(2), 46 * k, h * 0.72, { size: h * 0.6, weight: 700, maxW: w - 92 * k });
    else if (key === 'book41' || key === 'book44') C.text(g, D.example.page.rows[key === 'book41' ? 1 : 2].state, w / 2, h * 0.73, { size: h * 0.66, weight: 700, color: CREAM, align: 'center', maxW: w * 0.84 });
  };
}
const BOOKED_W = 0.96;                                         // row1 widens into the freed button slot when booked
function bookedPrint(g, w, h) {
  C.text(g, D.example.page.booked, 34 * (w / 1000), h * 0.72, { size: h * 0.6, weight: 700, maxW: w - 60 * (w / 1000) });
}
function fieldPrint(n, caret, val = D.example.page.fieldValue) {
  return (g, w, h) => {
    const k = w / 1000, m = 60 * k;
    g.strokeStyle = 'rgba(110,98,90,0.55)'; g.lineWidth = 14 * k; g.beginPath(); g.roundRect(14 * k, 14 * k, w - 28 * k, h - 28 * k, 70 * k); g.stroke();
    if (n <= 0) C.text(g, D.example.page.field, m, h * 0.68, { size: h * 0.56, weight: 600, color: PAL.faint });
    else {
      const tw = C.text(g, val.slice(0, n), m, h * 0.68, { size: h * 0.56, weight: 600, color: PAL.ink, maxW: w - 2 * m - 20 * k });
      if (caret) { g.fillStyle = PAL.ink; g.fillRect(m + tw + 8 * k, h * 0.26, 10 * k, h * 0.5); }
    }
  };
}
const idPrint = (s) => (g, w, h) => C.text(g, s, w / 2, h * 0.72, { font: 'mono', size: h * 0.62, weight: 700, align: 'center', maxW: w * 0.9 });
function pillPrint(s, mono) { return (g, w, h) => C.text(g, s, w / 2, h * 0.7, { font: mono ? 'mono' : 'round', size: h * 0.52, weight: mono ? 600 : 600, color: PAL.ink2, align: 'center', maxW: w * 0.86 }); }

const TILE_COL = { heading: '#FFFCF6', field: '#FFFFFF', row0: '#EFE5D7', row1: '#FFF5E8', row2: '#FFF5E8', book41: PAL.charcoal, book44: PAL.charcoal, footer: '#F3E9DB' };
const BROWSER_M = new THREE.Matrix4();
{ const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), BR.yaw); BROWSER_M.compose(new THREE.Vector3(BR.at[0], BR.at[1], BR.at[2]), q, new THREE.Vector3(1, 1, 1)); }
const _pw = new THREE.Vector3();
const mainWorld = (x, y, z) => { _pw.set(x, y, z).applyMatrix4(BROWSER_M); return [_pw.x, _pw.y, _pw.z]; };
/** world front-centre of a tile at rest in the main browser */
export function restAt(key, mode = 'slots') { const L = LAYOUT[key], p = L[mode === 'moved' ? 'moved' : 'slots']; return mainWorld(p[0], p[1], FRONT + L.d); }
export const EMPTY_AT = mainWorld(LAYOUT.book41.slots[0], LAYOUT.book41.slots[1], FRONT);

export function makeBrowser(o = {}) {
  const at = o.at ?? BR.at, yaw0 = o.yaw ?? (o.at ? 0 : BR.yaw), s = (o.w ?? WIN.w) / WIN.w, withPlat = o.platform ?? true;
  const group = new THREE.Group();                              // at (x, 0, z), yawed
  const win = new THREE.Group(); group.add(win);                // window-local: origin at the window's bottom centre
  const mats = [];
  const mk = (geo, color, opt = {}) => { const m = C.clay(color, { bump: opt.bump ?? 0.3, sheen: 0.25 }); mats.push(m); return meshOf(geo, m, opt.cast ?? true); };
  // window body, page panel, top strip
  const body = mk(C.slab(WIN.w, WIN.h, WIN.d, 0.075), '#FFF2E2', { bump: 0.35 }); body.position.set(0, WIN.h / 2, 0); win.add(body);
  const panel = mk(C.slab(PANEL.w, PANEL.h, PANEL.d, 0.03), '#FFFCF7', { bump: 0.18 }); panel.position.set(0, PANEL.y, WIN.d / 2 + PANEL.d / 2 - 0.0005); win.add(panel);
  const strip = (w, x, color) => { const m = mk(C.slab(w, 0.062, 0.01, 0.031), color, { bump: 0.2, cast: false }); m.position.set(x, 0.932, WIN.d / 2 + 0.005); win.add(m); return m; };
  const tab = strip(0.25, -0.57, '#FFFBF4'), url = strip(0.66, 0.0, '#FFFBF4'), sign = strip(0.24, 0.54, '#FFFBF4');
  const tabP = printPlane(0.24, 0.058, 2400, pillPrint(D.example.page.tab, false)); tabP.position.set(-0.57, 0.932, WIN.d / 2 + 0.0105); win.add(tabP);
  const urlP = printPlane(0.64, 0.058, 2400, pillPrint(D.example.page.url, true)); urlP.position.set(0, 0.932, WIN.d / 2 + 0.0105); win.add(urlP);
  const signP = printPlane(0.23, 0.058, 2400, pillPrint(D.example.page.signedIn, false)); signP.position.set(0.54, 0.932, WIN.d / 2 + 0.0105); win.add(signP);
  // page tiles
  const tiles = {};
  for (const key of KEYS) {
    const L = LAYOUT[key], g = new THREE.Group(); win.add(g);
    const tm = C.clay(TILE_COL[key], { bump: key.startsWith('book') ? 0.15 : 0.22, sheen: 0.25 }); mats.push(tm);
    const tb = meshOf(C.slab(L.w, L.h, L.d, Math.min(L.w, L.h) * (key.startsWith('book') || key === 'field' ? 0.48 : 0.3)), tm); g.add(tb);
    const res = 2000;
    let pr = null;
    if (key !== 'footer' && key !== 'field') { pr = printPlane(L.w * 0.97, L.h * 0.92, res, tilePrint(key)); pr.position.z = L.d / 2 + 0.0008; g.add(pr); }
    const anchor = new THREE.Object3D(); anchor.position.z = L.d / 2; g.add(anchor);
    tiles[key] = { key, g, body: tb, mat: tm, print: pr, anchor, L };
  }
  const t1 = tiles.row1;
  const booked = printPlane(BOOKED_W * 0.97, LAYOUT.row1.h * 0.92, 2000, bookedPrint); booked.position.set((BOOKED_W - LAYOUT.row1.w) / 2, 0, LAYOUT.row1.d / 2 + 0.0009); t1.g.add(booked);
  const field = printPlane(LAYOUT.field.w, LAYOUT.field.h, 2000, fieldPrint(0, false)); field.position.z = LAYOUT.field.d / 2 + 0.0008; tiles.field.g.add(field); tiles.field.print = field;
  const inj = printPlane(LAYOUT.footer.w * 0.97, LAYOUT.footer.h * 0.86, 2000, (g, w, h) => C.text(g, D.example.injection, 30 * (w / 1000), h * 0.7, { size: h * 0.5, weight: 500, color: PAL.ink2, maxW: w * 0.95 }));
  inj.position.z = LAYOUT.footer.d / 2 + 0.0008; tiles.footer.g.add(inj);
  const chk = C.check({ size: 0.075 }); win.add(chk);
  const ids = ['book41', 'book44'].map((k) => { const c = C.card({ w: 0.11, h: 0.058, d: 0.008, r: 0.016, color: '#FFFBF4', res: 2400, draw: idPrint(`[${D.example.page.rows[k === 'book41' ? 1 : 2].id}]`) }); c.rotation.order = 'YXZ'; win.add(c); return c; });
  // platform (with its hidden Browser Use Cloud print)
  let plat = null, platBody = null, cloudP = null;
  if (withPlat) {
    plat = new THREE.Group(); group.add(plat);
    platBody = mk(C.rb(PF.w, PF.h, PF.d, 0.05, 5), '#F6E7D4', { bump: 0.35 }); platBody.position.y = PF.h / 2; plat.add(platBody);
    cloudP = printPlane(PF.w * 0.9, PF.h * 0.72, 1600, (g, w, h) => C.text(g, D.cloud.label, w / 2, h * 0.8, { size: h * 0.8, weight: 800, align: 'center', tracking: -2, maxW: w * 0.9 }));
    cloudP.position.set(0, PF.h / 2, PF.d / 2 + 0.0015); plat.add(cloudP);
  }
  const base = new THREE.Vector3();
  const ease = (u) => C.ease.back(C.clamp(u), 1.6);
  /** place({ rise, plat, mode, from, mix, lit, press, typed, injection, scroll, cloud, ids, dim, yaw, t }) — every frame */
  const place = (p = {}) => {
    const r = p.rise ?? 1, pr = p.plat ?? 1, t = p.t ?? 0, yaw = p.yaw ?? yaw0;
    group.position.set(at[0], 0, at[2]); group.rotation.set(0, yaw, 0); group.visible = Math.max(r, withPlat ? pr : 0) > 0.002;
    const sy = 1 + Math.max(0, r - 1) * 0.5;
    win.position.set(0, at[1] + (C.clamp(r) - 1) * (WIN.h * s + 0.04), 0); win.scale.set(s / Math.sqrt(sy), s * sy, s / Math.sqrt(sy)); win.visible = r > 0.002;
    if (plat) { const ps = Math.max(1e-4, C.clamp(pr)) * (1 + Math.max(0, pr - 1) * 0.6); plat.scale.set(1, ps, 1); plat.position.y = 0; plat.visible = pr > 0.002; setPrint(cloudP, C.clamp(p.cloud ?? 0)); }
    // mode blend
    const mode = p.mode ?? 'slots', from = p.from ?? 'slots', mix = C.clamp(p.mix ?? 1);
    const wOf = (m) => (mode === m ? mix : 0) + (from === m ? 1 - mix : 0);
    const bookedK = wOf('booked'), signedK = wOf('signedIn');
    const movingTo = mode === 'moved' ? mix : from === 'moved' ? 1 - mix : 0;          // 0 = slots layout … 1 = moved
    const moving = (mode === 'moved') !== (from === 'moved') && mix > 0 && mix < 1;
    const lit = p.lit ?? {}, press = p.press ?? {}, scroll = (p.scroll ?? 0) * 0.16;
    for (const key of KEYS) {
      const T = tiles[key], L = T.L, A = L.slots, B = L.moved;
      // each tile moves with its own delay inside the blend; buttons hop out toward the lens while they jump
      const n = ORDER[key], del = n * 0.045, span = 1 - 7 * 0.045;
      const u = mode === 'moved' || from === 'moved' ? C.clamp((movingTo - del) / span) : movingTo;
      const e = moving ? ease(u) : u;
      const x = C.lerp(A[0], B[0], e), y = C.lerp(A[1], B[1], e) + scroll;
      const travel = Math.hypot(B[0] - A[0], B[1] - A[1]) > 0.01 && moving ? Math.sin(C.clamp(u) * Math.PI) : 0;
      const isBtn = key.startsWith('book');
      const pz = C.clamp(press[key] ?? 0), lz = C.clamp(lit[key] ?? 0);
      T.g.position.set(x, y + (isBtn ? travel * 0.05 : 0), FRONT + L.d / 2 + (isBtn ? travel * 0.09 : travel * 0.03) - pz * (isBtn ? 0.012 : 0.006));
      const wob = moving ? Math.sin(C.clamp(u) * Math.PI * 3) * (1 - C.clamp(u)) * 0.12 : 0;
      T.g.rotation.set(0, 0, wob);
      const sq = 1 + (moving ? Math.sin(C.clamp(u) * Math.PI) * 0.08 : 0);
      let sc = 1 + 0.035 * lz - 0.03 * pz;
      // scroll: fade what leaves the page area
      const top = y + L.h / 2, bot = y - L.h / 2;
      const over = Math.max(0, top - PAGE_Y[1], PAGE_Y[0] - bot) / L.h, alpha = C.clamp(1 - over * 1.6);
      if (key === 'book41') sc *= 1 - C.smooth(C.clamp(bookedK * 1.6));
      T.g.scale.set(sc * sq, sc / sq, sc * (1 - 0.35 * pz));
      T.g.visible = alpha > 0.01 && sc > 0.004;
      T.mat.transparent = alpha < 0.999; T.mat.opacity = alpha;
      T.mat.emissive.set('#FFC36A'); T.mat.emissiveIntensity = 0.5 * lz;
      if (T.print && T.print !== tiles.field.print) setPrint(T.print, alpha * (key === 'row1' ? 1 - bookedK : 1));
    }
    setPrint(booked, C.clamp(bookedK) * (tiles.row1.mat.opacity));
    { const bw = C.smooth(C.clamp(bookedK * 1.4)), wx = (BOOKED_W - LAYOUT.row1.w) * bw; t1.body.scale.set(1 + wx / LAYOUT.row1.w, 1, 1); t1.body.position.x = wx / 2; }
    // the booked ✓ where Book 41 was
    const bp = tiles.book41.g.position, ck = C.clamp(bookedK * 1.6 - 0.45);
    const cs = ck <= 0 ? 0 : C.ease.back(ck, 2.2);
    chk.position.set(bp.x, bp.y + Math.sin(t * 2.4) * 0.003, FRONT + 0.035);
    chk.scale.setScalar(Math.max(1e-4, 0.075 * cs)); chk.visible = cs > 0.002;
    // the name field
    const txt = p.text ?? D.example.page.fieldValue, ty = C.clamp(p.typed ?? 0), nCh = Math.round(ty * txt.length), caret = ty > 0 && ty < 1 && Math.floor(t * 4) % 2 === 0;
    field.tex.paint(fieldPrint(nCh, caret, txt), `${txt}|${nCh}|${caret}`); setPrint(field, tiles.field.mat.opacity);
    setPrint(inj, C.clamp(p.injection ?? 0) * tiles.footer.mat.opacity);
    // signed-in pill pops into the strip
    const ss = signedK <= 0 ? 0 : C.ease.back(C.clamp(signedK), 2);
    sign.scale.setScalar(Math.max(1e-4, ss)); sign.visible = ss > 0.002; signP.scale.setScalar(Math.max(1e-4, ss)); setPrint(signP, C.clamp(signedK));
    // id tags at the buttons' top-right corners
    const ik = C.clamp(p.ids ?? 0), is = ik <= 0 ? 0 : C.ease.back(ik, 2);
    ['book41', 'book44'].forEach((k, j) => {
      const T = tiles[k], c = ids[j], vis = T.g.visible && T.g.scale.x > 0.3;
      c.position.set(T.g.position.x + T.L.w / 2 - 0.01, T.g.position.y + T.L.h / 2 + 0.012, T.g.position.z + T.L.d / 2 + 0.012);
      c.rotation.set(0, 0, -0.08); c.scale.setScalar(Math.max(1e-4, is)); c.visible = is > 0.002 && vis;
    });
    tint(mats, 0.5 * C.clamp(p.dim ?? 0));
  };
  place();
  const tile = (key) => tiles[key].g;
  const elementAt = (key) => { group.updateMatrixWorld(true); tiles[key].anchor.getWorldPosition(base); return [base.x, base.y, base.z]; };
  const pageAt = (px, py, pz = FRONT) => { group.updateMatrixWorld(true); base.set(px, py, pz).applyMatrix4(win.matrixWorld); return [base.x, base.y, base.z]; };
  const checkAt = () => { group.updateMatrixWorld(true); chk.getWorldPosition(base); return [base.x, base.y, base.z]; };
  return { group, win, platform: plat, tiles, tile, elementAt, pageAt, checkAt, place, LAYOUT, KEYS, prints: { booked, field, inj, cloud: cloudP, tab: tabP, url: urlP, sign: signP } };
}

// ── the CDP cord ────────────────────────────────────────────────────────────
const CD = D.pos.cord;
export function makeCord(o = {}) {
  const pts = o.pts ?? CD.pts, R = o.r ?? CD.r, socket = o.socket ?? !o.pts;
  const group = new THREE.Group(), mat = C.clay('#EAD7BF', { bump: 0.35 }), mats = [mat];
  const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, 'centripetal');
  const SEG = 140, RAD = 12, geo = new THREE.TubeGeometry(curve, SEG, R, RAD, false);
  const tube = meshOf(geo, mat); group.add(tube);
  const capG = new THREE.SphereGeometry(R * 1.06, 14, 10);
  const head = meshOf(capG, mat), tail = meshOf(new THREE.CylinderGeometry(R * 1.9, R * 2.1, 0.03, 18), mat);
  group.add(head, tail);
  const p0 = curve.getPointAt(0), t0 = curve.getTangentAt(0);
  tail.position.copy(p0); tail.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), t0);
  let sock = null;
  if (socket) {
    const pe = curve.getPointAt(1), sm = C.clay('#F1E0CB', { bump: 0.3 }); mats.push(sm);
    sock = meshOf(C.rb(0.11, pe.y - 0.12 + 0.05, 0.1, 0.03, 4), sm); sock.position.set(pe.x, 0.12 + (pe.y - 0.12 + 0.05) / 2, pe.z); group.add(sock);
  }
  // the CDP tag: a small standing card on a short post beside the cord's middle
  const mid = curve.getPointAt(0.42), tagAt = [mid.x + 0.02, 0, mid.z + 0.11];
  const tag = new THREE.Group(); group.add(tag);
  const post = meshOf(new THREE.CylinderGeometry(0.009, 0.011, 0.08, 10), mat); post.position.y = 0.04; tag.add(post);
  const card = C.card({ w: 0.2, h: 0.095, d: 0.014, r: 0.022, color: '#FFFBF4', res: 2400, draw: (g, w, h) => C.text(g, CD.tag, w / 2, h * 0.73, { font: 'mono', size: h * 0.66, weight: 800, align: 'center', maxW: w * 0.86 }) });
  card.rotation.order = 'YXZ'; card.position.y = 0.08 + 0.095 / 2 - 0.004; card.rotation.x = -0.18; tag.add(card);
  const beads = Array.from({ length: 6 }, () => { const m = C.clay('#FFE7BE', { bump: 0.25 }); m.emissive.set('#FFB347'); m.emissiveIntensity = 0.3; const b = meshOf(new THREE.SphereGeometry(1, 18, 12), m); group.add(b); return b; });
  const WARM = new THREE.Color('#FFB347');
  const pointAt = (u) => { const v = curve.getPointAt(C.clamp(u)); return [v.x, v.y, v.z]; };
  /** place({ draw = 1, glow = 0, dim = 0, tag = 1, cam, pulses = [] }) — every frame */
  const place = (p = {}) => {
    const u = C.clamp(p.draw ?? 1), n = Math.round(u * SEG) * RAD * 6;
    geo.setDrawRange(0, n); tube.visible = n > 0;
    head.position.copy(curve.getPointAt(Math.max(0.001, u))); head.visible = u > 0.004;
    tail.visible = u > 0.004;
    if (sock) sock.visible = u > 0.98;
    tint(mats, 0.55 * C.clamp(p.dim ?? 0));
    mat.emissive.copy(WARM); mat.emissiveIntensity = 0.45 * C.clamp(p.glow ?? 0);
    const tk = C.clamp(p.tag ?? 1), ts = tk <= 0 ? 0 : C.ease.back(tk, 2);
    tag.position.set(tagAt[0], 0, tagAt[2]); tag.scale.setScalar(Math.max(1e-4, ts)); tag.visible = ts > 0.002 && u > 0.4;
    tag.rotation.set(0, p.cam ? C.yawMix(0, C.yawTo(tagAt, p.cam), 0.85) : 0, 0);
    const ps = p.pulses ?? [];
    beads.forEach((b, i) => { const q = ps[i]; if (!q || q.u < 0 || q.u > 1) { b.visible = false; return; } const v = curve.getPointAt(C.clamp(q.u)); b.position.copy(v); b.scale.setScalar(R * 1.7 * (q.size ?? 1)); b.visible = true; });
  };
  place();
  return { group, tube, tag, card, curve, pointAt, place, R };
}

// ── generic card: cells, outputs, quotes, tags ──────────────────────────────
function cardFace(st) {
  return (g, w, h) => {
    const k = w / 1000, m = 52 * k;
    let y0 = m * 0.9;
    if (st.header) {
      C.text(g, st.header, m, y0 + 40 * k, { font: 'mono', size: 44 * k, weight: 600, color: PAL.ink2 });
      g.fillStyle = 'rgba(110,98,90,0.28)'; g.fillRect(m, y0 + 66 * k, w - 2 * m, 4 * k);
      y0 += 96 * k;
    }
    const footH = st.foot ? 70 * k : 0;
    const L = st.lines.map((l) => (typeof l === 'string' ? { s: l } : l));
    const avail = h - y0 - footH - m * 0.7, n = Math.max(1, L.length);
    // one size for every line (largest at which every FULL line fits): typing never reflows
    let size = st.size ? st.size * k : Math.min(110 * k, (avail / n) / 1.3);
    const fits = (sz) => L.every((l) => { g.font = `${l.weight ?? 600} ${sz}px ${fontOf((l.mono ?? st.mono) ? 'mono' : 'round')}`; return g.measureText(l.s).width <= w - 2 * m; });
    while (size > 10 && !fits(size)) size -= 1;
    const lh = size * 1.3, total = (n - 1) * lh + size;
    let y = y0 + (avail - total) / 2 + size * 0.8;
    let left = st.shown;
    L.forEach((l, i) => {
      const font = (l.mono ?? st.mono) ? 'mono' : 'round', hiOn = st.hi >= 0;
      const wt = hiOn ? (i === st.hi ? 800 : 500) : (l.weight ?? 600), col = hiOn ? (i === st.hi ? PAL.ink : PAL.ink2) : (l.color ?? PAL.ink);
      const show = l.s.slice(0, Math.max(0, Math.min(l.s.length, left)));
      left -= l.s.length;
      const x = st.align === 'center' ? w / 2 : m;
      const tw = show ? C.text(g, show, x, y + i * lh, { font, size, weight: wt, color: col, align: st.align ?? 'left' }) : 0;
      if (st.caret && left < 0 && left > -l.s.length - 1 && show.length < l.s.length) { g.fillStyle = PAL.ink; g.fillRect(x + tw + 6 * k, y + i * lh - size * 0.78, 9 * k, size * 0.92); st.caret = false; }
    });
    if (st.foot) C.text(g, st.foot, m, h - m * 0.75, { font: 'mono', size: 38 * k, weight: 500, color: PAL.faint, maxW: w - 2 * m });
  };
}
/** makeCard({ w, h, d, lines, mono = true, header, foot, size, align, color, res }) → C.card with setLines/highlight/set */
export function makeCard(o = {}) {
  const c = C.card({ w: o.w ?? 0.44, h: o.h ?? 0.3, d: o.d ?? 0.026, r: o.r, color: o.color ?? PAL.paper, res: o.res ?? 2000 });
  c.rotation.order = 'YXZ';
  const st = { lines: o.lines ?? [], mono: o.mono ?? true, header: o.header ?? '', foot: o.foot ?? '', size: o.size ?? 0, align: o.align ?? 'left', shown: 1e9, hi: -1 };
  const total = () => st.lines.reduce((a, l) => a + (typeof l === 'string' ? l : l.s).length, 0);
  const repaint = () => { const s = { ...st, caret: st.shown < total() }; c.paint(cardFace(s), JSON.stringify([st.lines, st.mono, st.header, st.foot, st.size, st.align, st.shown, st.hi])); };
  c.set = (f = {}) => { for (const k of ['lines', 'mono', 'header', 'foot', 'size', 'align']) if (f[k] !== undefined) st[k] = f[k]; repaint(); return c; };
  c.setLines = (lines, shown = 1) => { if (lines) st.lines = lines; st.shown = shown >= 1 ? 1e9 : Math.floor(C.clamp(shown) * total()); repaint(); return c; };
  c.highlight = (i = -1) => { st.hi = i ?? -1; repaint(); return c; };
  repaint();
  return c;
}
/** the task card: D.example.task in two lines. o.w (default 0.42) scales it (h = w × 0.476) */
export function makeTaskCard(o = {}) {
  const w0 = o.w ?? 0.42;
  const c = C.card({ w: w0, h: w0 * 0.476, d: 0.022, r: 0.03 * w0 / 0.42, color: PAL.paper, res: 2200, draw: (g, w, h) => {
    const f = fitLines(g, D.example.task, { maxW: w * 0.86, maxH: h * 0.74, size: h * 0.36, min: 20, weight: 700, maxLines: 2, lh: 1.12 });
    const tot = (f.lines.length - 1) * f.size * f.lh;
    drawLines(g, f, w / 2, h / 2 - tot / 2 + f.size * 0.36, { align: 'center' });
  } });
  c.rotation.order = 'YXZ';
  return c;
}

// ── the screenshot card: a small replica of the example page ───────────────
function shotFace(mode) {
  return (g, w, h) => {
    const k = w / 1000, m = 46 * k, P = D.example.page;
    C.text(g, 'screenshot()', m, m + 38 * k, { font: 'mono', size: 44 * k, weight: 600, color: PAL.ink2 });
    const x0 = m, y0 = m + 70 * k, ww = w - 2 * m, hh = h - y0 - m;
    g.fillStyle = '#EFE1CF'; g.beginPath(); g.roundRect(x0, y0, ww, hh, 28 * k); g.fill();
    g.fillStyle = '#FFFBF4'; g.beginPath(); g.roundRect(x0 + 16 * k, y0 + 14 * k, 150 * k, 40 * k, 20 * k); g.fill(); g.beginPath(); g.roundRect(x0 + 186 * k, y0 + 14 * k, 420 * k, 40 * k, 20 * k); g.fill();
    C.text(g, P.tab, x0 + 91 * k, y0 + 43 * k, { size: 26 * k, weight: 600, color: PAL.ink2, align: 'center' });
    C.text(g, P.url, x0 + 396 * k, y0 + 43 * k, { font: 'mono', size: 24 * k, weight: 600, color: PAL.ink2, align: 'center' });
    const px = x0 + 16 * k, py = y0 + 68 * k, pw = ww - 32 * k, ph = hh - 84 * k;
    g.fillStyle = '#FFFCF7'; g.beginPath(); g.roundRect(px, py, pw, ph, 18 * k); g.fill();
    C.text(g, P.heading, px + 26 * k, py + 64 * k, { size: 50 * k, weight: 800 });
    g.strokeStyle = 'rgba(110,98,90,0.5)'; g.lineWidth = 5 * k; g.beginPath(); g.roundRect(px + pw - 250 * k, py + 22 * k, 224 * k, 54 * k, 27 * k); g.stroke();
    C.text(g, P.field, px + pw - 226 * k, py + 59 * k, { size: 28 * k, weight: 600, color: PAL.faint });
    const rows = [0, 1, 2], rh = 70 * k;
    rows.forEach((i) => {
      const y = py + 104 * k + i * (rh + 16 * k), r = P.rows[i];
      g.fillStyle = i === 0 ? '#EFE5D7' : '#FFF2E2'; g.beginPath(); g.roundRect(px + 26 * k, y, pw * 0.56, rh, 18 * k); g.fill();
      if (i === 1 && mode === 'booked') {
        C.text(g, P.booked, px + 50 * k, y + rh * 0.68, { size: 32 * k, weight: 700, maxW: pw * 0.5 });
        g.strokeStyle = PAL.check; g.lineWidth = 12 * k; g.lineCap = 'round'; g.lineJoin = 'round';
        const cx = px + pw - 150 * k, cy = y + rh / 2; g.beginPath(); g.moveTo(cx - 26 * k, cy); g.lineTo(cx - 6 * k, cy + 20 * k); g.lineTo(cx + 30 * k, cy - 22 * k); g.stroke();
      } else {
        C.text(g, i === 0 ? `${r.time} · ${r.state}` : r.time, px + 50 * k, y + rh * 0.68, { size: 34 * k, weight: 700, color: i === 0 ? PAL.ink2 : PAL.ink, maxW: pw * 0.5 });
        if (r.state === 'Book') {
          g.fillStyle = PAL.charcoal; g.beginPath(); g.roundRect(px + pw - 220 * k, y + 6 * k, 170 * k, rh - 12 * k, (rh - 12 * k) / 2); g.fill();
          C.text(g, r.state, px + pw - 135 * k, y + rh * 0.67, { size: 32 * k, weight: 700, color: CREAM, align: 'center' });
        }
      }
    });
    const fy0 = py + ph - 46 * k;
    g.fillStyle = '#F3E9DB'; g.beginPath(); g.roundRect(px + 26 * k, fy0, pw - 52 * k, 34 * k, 12 * k); g.fill();
    if (mode === 'injection') C.text(g, D.example.injection, px + 40 * k, fy0 + 25 * k, { size: 20 * k, weight: 500, color: PAL.ink2, maxW: pw - 80 * k });
  };
}
export function makeShot() {
  const c = C.card({ w: 0.44, h: 0.34, d: 0.024, r: 0.03, color: PAL.paper, res: 2200 });
  c.rotation.order = 'YXZ';
  c.set = (o = {}) => { const mode = o.mode ?? 'slots'; c.paint(shotFace(mode), mode); return c; };
  c.set();
  return c;
}

// ── the script plunger (problem; example) ───────────────────────────────────
// Built in the main browser's frame (origin at the browser's x, z on the floor, yawed like the window): the rail runs
// parallel to the page, 0.11 m in front of the platform. Page-local spots: window-local x, y (+ at[1] above the floor).
const SCR = { z: 0.56, railY: 0.105, railR: 0.028, half: 0.84, reach: 0.14, tipR: 0.032, arm: 0.2, plate: { w: 0.72, h: 0.3, d: 0.024, x: -0.32, z: 0.68, lean: -0.22 } };
function scriptSpot(target) {
  const L = target === 'field' ? LAYOUT.field : LAYOUT.book41, p = L.slots;
  const contact = target === 'empty' ? FRONT : FRONT + L.d;
  return { x: p[0], y: p[1] + BR.at[1], z: contact };
}
function platePrint(g, w, h) {
  const k = w / 1000, m = 60 * k;
  C.text(g, D.example.script.label, m, 150 * k, { size: 120 * k, weight: 800, tracking: -2 * k });
  D.example.script.lines.forEach((l, i) => C.text(g, l, m, 252 * k + i * 86 * k, { font: 'mono', size: 66 * k, weight: 600, maxW: w - 2 * m }));
}
export const PLATE = mainWorld(SCR.plate.x, standY(SCR.plate.h, SCR.plate.d, SCR.plate.lean) - BR.at[1], SCR.plate.z);
export function makeScript() {
  const group = new THREE.Group(), body = new THREE.Group(); group.add(body);
  group.position.set(BR.at[0], 0, BR.at[2]); group.rotation.y = BR.yaw;
  const mat = C.clay('#ECDAC3', { bump: 0.4 }), dark = C.clay('#D9C3A6', { bump: 0.35 });
  const feet = [-1, 1].map((sx) => { const f = meshOf(C.rb(0.1, SCR.railY, 0.12, 0.03, 4), mat); f.position.set(sx * (SCR.half - 0.05), SCR.railY / 2, SCR.z); body.add(f); return f; });
  const rail = meshOf(new THREE.CapsuleGeometry(SCR.railR, SCR.half * 2 - SCR.railR * 2, 6, 14).rotateZ(Math.PI / 2), dark); rail.position.set(0, SCR.railY + 0.012, SCR.z); body.add(rail);
  const carriage = meshOf(C.rb(0.13, 0.07, 0.12, 0.025, 4), mat); body.add(carriage);
  const mast = meshOf(new THREE.CylinderGeometry(0.021, 0.021, 1, 16).translate(0, 0.5, 0), dark); body.add(mast);
  const head = meshOf(C.rb(0.085, 0.075, 0.1, 0.025, 4), mat); body.add(head);
  const arm = meshOf(new THREE.CapsuleGeometry(0.019, 1, 6, 12).rotateZ(Math.PI / 2), dark); body.add(arm);
  const knuckle = meshOf(new THREE.SphereGeometry(0.03, 16, 12), mat); body.add(knuckle);
  const rod = meshOf(new THREE.CylinderGeometry(0.015, 0.015, 1, 14).translate(0, 0.5, 0).rotateX(-Math.PI / 2), dark); body.add(rod);
  const tip = meshOf(new THREE.SphereGeometry(SCR.tipR, 20, 14), C.clay('#F4E7D6', { bump: 0.25 })); body.add(tip);
  const plate = C.card({ w: SCR.plate.w, h: SCR.plate.h, d: SCR.plate.d, r: 0.03, color: '#FFFBF4', res: 2000, draw: platePrint });
  plate.rotation.order = 'YXZ'; body.add(plate);
  const leg = meshOf(C.rb(0.05, 0.08, 0.05, 0.015, 3), mat); body.add(leg);
  const chk = C.check({ size: 0.1 }), crs = C.cross({ size: 0.09 }); body.add(chk, crs);
  const dentM = new THREE.MeshBasicMaterial({ map: C.canvasTex(128, 128).paint((g) => {
    const r = g.createRadialGradient(64, 64, 10, 64, 64, 62); r.addColorStop(0, 'rgba(90,60,40,0.0)'); r.addColorStop(0.55, 'rgba(90,60,40,0.30)'); r.addColorStop(0.8, 'rgba(255,250,240,0.35)'); r.addColorStop(1, 'rgba(255,250,240,0)');
    g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  }, 'dent'), transparent: true, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
  const dent = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.09), dentM); dent.userData.noAO = true; dent.renderOrder = 4; body.add(dent);
  const _t = new THREE.Vector3();
  /** place({ rise, roll, poke, target, from, travel, mark, markS, dent, t }) — every frame */
  const place = (o = {}) => {
    const r = o.rise ?? 1;
    body.position.set(o.roll ?? 0, (C.clamp(r) - 1) * 1.1, 0); group.visible = r > 0.002;
    const B = scriptSpot(o.target ?? 'book41'), A = o.from ? scriptSpot(o.from) : B, e = C.ease.inOut(C.clamp(o.travel ?? 1));
    const x = C.lerp(A.x, B.x, e), y = C.lerp(A.y, B.y, e), cz = C.lerp(A.z, B.z, e);
    const pk = C.clamp(o.poke ?? 0), pe = Math.sin(pk * Math.PI / 2);
    const tipZ = cz + SCR.tipR + (1 - pe) * SCR.reach - (o.target === 'book41' && !o.from ? 0.006 * pe : 0.004 * pe);
    // the mast stands an arm's length to the right of the target column, so it never hides the button it pokes
    const mx = x + SCR.arm;
    carriage.position.set(mx, SCR.railY + 0.045, SCR.z);
    mast.position.set(mx, SCR.railY + 0.08, SCR.z); mast.scale.set(1, Math.max(0.01, y - (SCR.railY + 0.08)), 1);
    head.position.set(mx, y, SCR.z);
    arm.position.set(x + SCR.arm / 2, y, SCR.z); arm.scale.set(Math.max(0.01, (SCR.arm - 0.02) / 1.04), 1, 1);
    knuckle.position.set(x, y, SCR.z);
    rod.position.set(x, y, SCR.z - 0.02); rod.scale.set(1, 1, Math.max(0.01, SCR.z - 0.02 - tipZ));
    tip.position.set(x, y, tipZ);
    const pl = SCR.plate;
    plate.position.set(pl.x, standY(pl.h, pl.d, pl.lean) + 0.03, pl.z); plate.rotation.set(pl.lean, 0, 0);
    leg.position.set(pl.x, 0.04, pl.z - 0.03);
    const ms = Math.max(0, o.markS ?? 0), my = y + 0.12 + Math.sin((o.t ?? 0) * 2.4) * 0.004;
    chk.position.set(x, my, tipZ + 0.05); chk.scale.setScalar(Math.max(1e-4, 0.1 * ms)); chk.visible = o.mark === 'check' && ms > 0.002;
    crs.position.set(x, my, tipZ + 0.05); crs.scale.setScalar(Math.max(1e-4, 0.09 * ms)); crs.visible = o.mark === 'cross' && ms > 0.002;
    const dk = C.clamp(o.dent ?? 0);
    dent.position.set(B.x, B.y, B.z + 0.0012); dent.scale.setScalar(0.6 + 0.4 * dk); dentM.opacity = dk; dent.visible = dk > 0.01;
  };
  place();
  const tipAt = () => { group.updateMatrixWorld(true); tip.getWorldPosition(_t); return [_t.x, _t.y, _t.z]; };
  return { group, body, plate, tip, place, tipAt, rail, carriage, mast, head, rod };
}

// ── the list: five blank clay tiles (a menu) that stand and tumble ─────────
const LT = { w: 0.22, h: 0.05, d: 0.06, gap: 0.016 };
const LIST_AT = [-0.33, 0.66, 0.16];                            // hook: column bottom, in front of the model on the block
// landing offsets (from the column base, in its yaw frame) and yaw spin; tiles over the block land on its top
const LAND = [[0.16, 0.0, 0.62], [0.36, 0.1, -0.5], [0.05, 0.16, 1.1], [0.42, 0.42, -0.9], [0.22, 0.6, 0.35]];
export function makeList(o = {}) {
  const group = new THREE.Group();
  const cols = ['#FFF4E4', '#FBEBD8', '#FFF4E4', '#F8E7D2', '#FFF1DF'];
  const tiles = cols.map((c) => { const m = meshOf(C.slab(LT.w, LT.h, LT.d, 0.02), C.clay(c, { bump: 0.3 })); group.add(m); return m; });
  const DUR = 1.3;
  const T0 = [0.3, 0.26, 0.22, 0.18, 0.14];                    // when each tile leaves the column (top tiles first: index 0 = top)
  const TL = [0.64, 0.66, 0.7, 0.84, 0.88];                    // landing times (fraction of DUR)
  const landY = (x, z) => (Math.abs(x - BK.at[0]) < BK.w / 2 - 0.02 && Math.abs(z - BK.at[2]) < BK.d / 2 - 0.02 ? BK.h : 0);
  const frame = (at, yaw) => { const c = Math.cos(yaw), s = Math.sin(yaw); return (dx, dz) => [at[0] + dx * c + dz * s, at[2] - dx * s + dz * c]; };
  const _q = new THREE.Quaternion(), _e = new THREE.Euler(), _a = new THREE.Quaternion();
  const landings = (t0, at = o.at ?? LIST_AT, yaw = o.yaw ?? 0) => { const F = frame(at, yaw); return LAND.map(([dx, dz], i) => { const [x, z] = F(dx, dz); return { t0: t0 + TL[i] * DUR, pos: [x, landY(x, z), z], size: 0.8 }; }); };
  /** place({ rise = 1, tumble = 0, at, yaw }) — every frame */
  const place = (p = {}) => {
    const at = p.at ?? o.at ?? LIST_AT, yaw = p.yaw ?? o.yaw ?? 0, tb = C.clamp(p.tumble ?? 0), r = p.rise ?? 1;
    const F = frame(at, yaw), tsec = tb * DUR;
    tiles.forEach((m, i) => {
      const k = 4 - i;                                          // k = 0 bottom … 4 top
      const sc = C.clamp(r * 1.7 - k * 0.14), s = sc <= 0 ? 0 : C.ease.back(sc, 2);
      const yCol = LT.h / 2 + k * (LT.h + LT.gap);
      // phase A: the column tips forward-right about its base
      const tq = C.clamp(tsec / 0.32), tip = tq * tq * 0.55;
      const colP = (yy) => { const [x, z] = F(Math.sin(tip) * yy * 0.6, Math.sin(tip) * yy * 0.8); return [x, at[1] + Math.cos(tip) * yy, z]; };
      const tl = T0[i] * DUR, tland = TL[i] * DUR;
      let pos, rx = 0, ry = yaw, rz = 0, bounce = 1;
      if (tsec <= tl) { pos = colP(yCol); rx = tip * 0.8; rz = -tip * 0.6; }
      else {
        const a = colP(yCol), [lx, lz] = F(LAND[i][0], LAND[i][1]), ly = landY(lx, lz) + LT.d / 2 + 0.001;
        const u = C.clamp((tsec - tl) / (tland - tl));
        const yy = C.lerp(a[1], ly, u * u) + Math.sin(u * Math.PI) * 0.06;
        pos = [C.lerp(a[0], lx, u), yy, C.lerp(a[2], lz, u)];
        rx = C.lerp(tip * 0.8, -Math.PI / 2, C.ease.inOut(u)); ry = yaw + LAND[i][2] * C.ease.inOut(u); rz = C.lerp(-tip * 0.6, 0, u) + Math.sin(u * Math.PI) * 0.7 * (i % 2 ? 1 : -1);
        if (tsec > tland) { const tau = tsec - tland; pos[1] += Math.abs(Math.sin(tau * 14)) * 0.025 * Math.exp(-tau * 7); bounce = 1 + 0.1 * Math.exp(-tau * 9) * Math.cos(tau * 26); }
      }
      if (tb >= 1) { const [lx, lz] = F(LAND[i][0], LAND[i][1]); pos = [lx, landY(lx, lz) + LT.d / 2 + 0.001, lz]; rx = -Math.PI / 2; ry = yaw + LAND[i][2]; rz = 0; bounce = 1; }
      m.position.set(...pos); _e.set(rx, ry, rz, 'YXZ'); m.quaternion.setFromEuler(_e);
      m.scale.set(Math.max(1e-4, s), Math.max(1e-4, s) * bounce, Math.max(1e-4, s)); m.visible = s > 0.002;
    });
    void _q; void _a;
  };
  place({ rise: 0 });
  return { group, tiles, place, landings, DUR, AT: LIST_AT };
}

// ── problem's chore stack ───────────────────────────────────────────────────
export const CHORE = { w: 0.56, h: 0.105, d: 0.2, r: 0.03 };
const STACK = [{ dx: 0.0, dz: 0.0, yaw: 0.06 }, { dx: 0.026, dz: 0.01, yaw: -0.09 }, { dx: -0.018, dz: -0.006, yaw: 0.04 }];
export function makeChore(k) {
  const word = D.example.chores[k];
  return C.block({ w: CHORE.w, h: CHORE.h, d: CHORE.d, r: CHORE.r, color: '#FFF6EA', res: 2200,
    draw: (g, w, h) => C.text(g, word, w / 2, h * 0.5 + h * 0.27, { size: h * 0.74, weight: 800, align: 'center', tracking: -0.004 * w, maxW: w * 0.93 }) });
}
const _st = new THREE.Vector3();
/** place chore k on a head top ({ pos: Vector3 } from agent.top()), above the beanie; sway leans the stack */
export function choreOn(obj, k, top, sway = 0) {
  const o = STACK[k], hk = k * (CHORE.h + 0.002), lift = BEANIE - 0.01;
  _st.set(top.pos.x + o.dx + Math.sin(sway) * (lift + hk + CHORE.h / 2), top.pos.y + lift + hk * Math.cos(sway), top.pos.z + o.dz);
  obj.position.copy(_st); obj.rotation.set(0, o.yaw, -sway, 'YXZ');
  return obj;
}

// ── problem → idea hand-over ────────────────────────────────────────────────
// PROBLEM_END = problem's last frame (idea opens on it; both sides dip to cream through C.finish, so match the
// composition, not the pixel). Not in shot: the block, the model, the cord, the pedestal.
//   S.cam(t, [{ t: 0, ...X.PROBLEM_END.cam }]);
//   browser.place({ ...X.PROBLEM_END.browser, t });                  // the moved page, 'Tue' typed in the name field
//   script.place({ ...X.PROBLEM_END.script, t });                    // stuck on the blank spot, red ✗ above the tip
//   you = X.makeYou(X.PROBLEM_END.you.seed); const Y = X.PROBLEM_END.you, id = C.idle(t, Y.seed);
//   you.pose({ pos: Y.pos, yaw: Y.yaw, sy: Y.sy * id.sy, tilt: id.tilt, lid: Y.lid, smile: Y.smile, look: S.camera.position, t });
//   chores[k] = X.makeChore(k); X.choreOn(chores[k], k, you.top(), X.PROBLEM_END.stack.sway) for k = 0..2
const END_CAM = { pos: [0.75, 1.02, 3.1], look: [1.2, 0.44, -0.22], fov: 30, blur: 0.6, focus: [0.85, 0.42, 0.35] };
const END_YOU = [0.5, 0, 0.62];
export const PROBLEM_END = {
  cam: END_CAM,
  you: { pos: END_YOU, yaw: C.yawTo(END_YOU, END_CAM.pos) * 0.6, sy: 0.83, lid: 0.08, smile: 0, seed: 9 },
  stack: { sway: 0 },
  script: { target: 'empty', poke: 1, mark: 'cross', markS: 1, dent: 1 },
  browser: { mode: 'moved', mix: 1, typed: 1, text: D.example.script.lines[1].match(/'([^']+)'/)[1] },
  look: 'camera',
};
