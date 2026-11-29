// gitkit — the Gitframe look: a repository made physical in a dark studio.
// Paperframe puts paper on a light desk; Gitframe puts the repo's real files on lit glass over a reflective
// floor, beside real objects (a display running the terminal, a gauge, a scale). Self-contained three.js.
//
// Contract (same as every frame engine): draw(ctx, t) is a pure function of t. Build every mesh once in
// setup(); per frame only move things, set materials and textures from t, place the camera, render, then draw
// 2D type on top with the overlay helpers. Units: metres, y up, floor at y = 0. Render with the GPU (default).
//
//   import * as K from '/engine/gitkit.js';
//   setup(): const S = K.studio();  const c = K.glass({ w: 1.2, h: 0.8, draw: (g, w, h) => K.UI.code(g, w, h, {...}) });
//   draw():  c.position.set(...); c.repaint(t);  S.cam(t, keys);  ctx.drawImage? → S.render(ctx);  K.caption(ctx, ...); K.finish(ctx, t, env)
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { UI, PAL, FONTS } from './gitui.js';

export { THREE, UI, PAL, FONTS };
export const W = globalThis.__W ?? 1920, H = globalThis.__H ?? 1080;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, p) => a + (b - a) * p;
export const smooth = (p) => { p = clamp(p); return p * p * (3 - 2 * p); };
export const prog = (t, a, d) => clamp((t - a) / d);
export const ease = {
  out: (p) => 1 - Math.pow(1 - clamp(p), 3),
  inOut: (p) => { p = clamp(p); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; },
  back: (p, s = 1.5) => { p = clamp(p); return p <= 0 ? 0 : 1 + (s + 1) * Math.pow(p - 1, 3) + s * Math.pow(p - 1, 2); },
  spring: (p, k = 9, z = 0.45) => (p <= 0 ? 0 : 1 - Math.exp(-z * k * p) * Math.cos(k * Math.sqrt(1 - z * z) * p)),
};
/** eased progress through [a, a+d] */
export const ep = (t, a, d, fn = ease.out) => fn(prog(t, a, d));
export function rnd(seed) { let s = (seed * 9301 + 49297) % 233280; return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
export const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const wob = (t, k) => Math.sin(t * 0.37 + k * 1.7) * 0.6 + Math.sin(t * 0.61 + k * 3.1) * 0.4;

// ── materials and meshes ────────────────────────────────────────────────────
export const rb = (w, h, d, r = 0.02) => new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
export const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: o.rough ?? 0.5, metalness: o.metal ?? 0, emissive: o.emissive ?? '#000', emissiveIntensity: o.ei ?? 1, transparent: o.alpha != null, opacity: o.alpha ?? 1, side: o.side ?? THREE.FrontSide, envMapIntensity: o.env ?? 1 });
export function add(parent, geo, material, x = 0, y = 0, z = 0, o = {}) {
  const m = new THREE.Mesh(geo, material); m.position.set(x, y, z);
  m.castShadow = o.cast ?? true; m.receiveShadow = o.receive ?? true;
  if (o.rx) m.rotation.x = o.rx; if (o.ry) m.rotation.y = o.ry; if (o.rz) m.rotation.z = o.rz;
  parent.add(m); return m;
}
/** canvas texture you repaint: tex.paint((g, w, h) => …) then it uploads once per change */
export function canvasTex(w, h) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16;
  t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
  let key = null;
  t.paint = (fn, k = Math.random()) => { if (k === key) return t; key = k; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); fn(g, w, h); t.needsUpdate = true; return t; };
  t.canvas = c; t.g = g;
  return t;
}

// ── the stage: one renderer, one composer ──────────────────────────────────
let STAGE = null;
function stage() {
  if (STAGE) return STAGE;
  const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  r.setPixelRatio(1); r.setSize(W, H, false);
  r.shadowMap.enabled = true; r.shadowMap.type = THREE.VSMShadowMap;
  r.toneMapping = THREE.ACESFilmicToneMapping; r.outputColorSpace = THREE.SRGBColorSpace;
  const pm = new THREE.PMREMGenerator(r);
  const env = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  const s0 = new THREE.Scene(), c0 = new THREE.PerspectiveCamera(35, W / H, 0.02, 80);
  const composer = new EffectComposer(r); composer.setSize(W, H);
  const pass = new RenderPass(s0, c0); composer.addPass(pass);
  const bloom = new UnrealBloomPass(new THREE.Vector2(W, H), 0.32, 0.55, 0.82); composer.addPass(bloom);
  const bokeh = new BokehPass(s0, c0, { focus: 3, aperture: 0.002, maxblur: 0.008 }); composer.addPass(bokeh);
  composer.addPass(new OutputPass());
  STAGE = { r, env, composer, pass, bloom, bokeh };
  return STAGE;
}

/**
 * studio(): the Gitframe set. A dark studio with a reflective floor that fades into fog, a warm key light,
 * a cool rim and a soft fill. Returns { scene, camera, root, lights, cam(t, keys), shot(k, t), render(ctx), project(v) }.
 * opts: { floor: '#0b0e12', fog: [near, far], key, rim, reflect: 0..1 }
 */
export function studio(o = {}) {
  const S = stage();
  const scene = new THREE.Scene();
  const bg = new THREE.Color(o.bg ?? '#06080b');
  scene.background = bg;
  scene.fog = new THREE.Fog(bg, o.fog?.[0] ?? 7, o.fog?.[1] ?? 20);
  scene.environment = S.env;
  scene.environmentIntensity = o.env ?? 0.35;
  const camera = new THREE.PerspectiveCamera(32, W / H, 0.02, 80);
  const root = new THREE.Group(); scene.add(root);

  // floor: a real mirror under a dark, slightly glossy coat → soft reflections that fall off with the fog
  const mirror = new Reflector(new THREE.PlaneGeometry(80, 80), { textureWidth: W / 2, textureHeight: H / 2, clipBias: 0.003, color: 0x8a8f96 });
  mirror.rotation.x = -Math.PI / 2; mirror.position.y = -0.001; scene.add(mirror);
  const coat = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.MeshStandardMaterial({ color: o.floor ?? '#0b0e12', roughness: 0.42, metalness: 0.1, transparent: true, opacity: 1 - (o.reflect ?? 0.22) }));
  coat.rotation.x = -Math.PI / 2; coat.receiveShadow = true; scene.add(coat);

  const key = new THREE.SpotLight(o.key ?? '#ffe2c2', 120, 30, 0.55, 0.85, 1.6);
  key.position.set(-3.2, 6.5, 4.2); key.target.position.set(0, 0.4, 0); key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0004; key.shadow.radius = 6; key.shadow.blurSamples = 16;
  scene.add(key, key.target);
  const rim = new THREE.DirectionalLight(o.rim ?? '#8fb8ff', 1.6); rim.position.set(3, 4, -6); scene.add(rim);
  const fill = new THREE.HemisphereLight('#b9c7d8', '#0a0806', 0.25); scene.add(fill);
  const accent = new THREE.PointLight(PAL.green, 0, 6, 2); accent.position.set(0, 1.2, 1); scene.add(accent);

  // atmosphere: a soft glow on a far backdrop (so the space reads as a room, not a void) and slow dust in the key light
  const glowTex = canvasTex(512, 512).paint((g, w, h) => { const r = g.createRadialGradient(w / 2, h * 0.62, 0, w / 2, h * 0.62, w * 0.5); r.addColorStop(0, 'rgba(120,150,190,0.55)'); r.addColorStop(0.5, 'rgba(60,80,110,0.18)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, w, h); }, 'glow');
  const back = new THREE.Mesh(new THREE.PlaneGeometry(26, 13), new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, depthWrite: false, fog: false, color: o.haze ?? '#ffffff' }));
  back.position.set(0, 3.2, -11); scene.add(back);
  const motes = new THREE.Group(); scene.add(motes);
  const moteTex = canvasTex(64, 64).paint((g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,240,220,1)'); r.addColorStop(1, 'rgba(255,240,220,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); }, 'mote');
  const mr = rnd(11), moteData = [];
  for (let i = 0; i < (o.motes ?? 140); i++) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: moteTex, transparent: true, depthWrite: false, opacity: 0.25 + mr() * 0.35, color: mr() > 0.8 ? '#9fc4ff' : '#ffe7cc' }));
    const sc = 0.008 + mr() * 0.016; sp.scale.set(sc, sc, 1); motes.add(sp);
    moteData.push([(mr() - 0.5) * 7, 0.1 + mr() * 3.2, -4 + mr() * 6, mr() * 10]);
  }
  const set = { scene, camera, root, lights: { key, rim, fill, accent }, mirror, coat, back, motes, exposure: 1 };
  set.atmosphere = (t) => { motes.children.forEach((sp, i) => { const [x, y, z, ph] = moteData[i]; sp.position.set(x + Math.sin(t * 0.13 + ph) * 0.25, y + Math.sin(t * 0.21 + ph * 1.3) * 0.12, z + Math.cos(t * 0.11 + ph) * 0.2); }); return set; };
  const dof = { focus: 3, aperture: 0.002, maxblur: 0.008 }, _f = new THREE.Vector3();
  /** k = { pos, look, fov?, focus?, blur? } — blur 0 = everything sharp, 1 = gentle, 2 = strong */
  set.shot = (k, t = 0, drift = 1) => {
    const d = 0.006 * drift;
    camera.position.set(k.pos[0] + wob(t, 1) * d, k.pos[1] + wob(t, 2) * d * 0.6, k.pos[2] + wob(t, 3) * d);
    camera.lookAt(k.look[0], k.look[1], k.look[2]);
    camera.fov = k.fov ?? 32; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    const f = k.focus || k.look, b = k.blur ?? 1;
    dof.focus = camera.position.distanceTo(_f.set(f[0], f[1], f[2]));
    dof.aperture = 0.0016 * b; dof.maxblur = 0.007 * Math.min(2.5, b);
    return set;
  };
  set.cam = (t, keys, drift = 1) => set.shot(camKeys(t, keys), t, drift);
  set.render = (ctx, alpha = 1, t = null) => {
    if (alpha <= 0) return set;
    if (t != null) set.atmosphere(t);
    S.pass.scene = S.bokeh.scene = scene; S.pass.camera = S.bokeh.camera = camera;
    S.bokeh.uniforms.focus.value = dof.focus; S.bokeh.uniforms.aperture.value = dof.aperture; S.bokeh.uniforms.maxblur.value = dof.maxblur;
    S.bokeh.enabled = dof.aperture > 0;
    S.r.toneMappingExposure = set.exposure;
    S.composer.render();
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = alpha; ctx.drawImage(S.r.domElement, 0, 0, W, H); ctx.restore();
    return set;
  };
  /** world point → screen px { x, y, behind } (for labels drawn in 2D after render) */
  const _v = new THREE.Vector3();
  set.project = (p) => {
    if (p.isObject3D) p.getWorldPosition(_v); else if (Array.isArray(p)) _v.set(p[0], p[1], p[2]); else _v.copy(p);
    _v.project(camera);
    return { x: (_v.x * 0.5 + 0.5) * W, y: (-_v.y * 0.5 + 0.5) * H, behind: _v.z > 1 };
  };
  return set;
}

/** eased camera keys [{ t, pos, look, fov?, focus?, blur?, cut? }] */
export function camKeys(t, keys) {
  let i = 0;
  while (i < keys.length - 1 && t >= keys[i + 1].t) i++;
  const a = keys[i], b = keys[i + 1];
  if (!b || b.cut) return a;
  const raw = (t - a.t) / (b.t - a.t), fn = b.ease === 'smooth' ? smooth : b.ease === 'linear' ? clamp : b.ease === 'out' ? ease.out : ease.inOut;   // per-key easing: set `ease` on the destination key
  const p = fn(raw), v = (x, y) => x.map((n, j) => lerp(n, y[j], p));
  return { pos: v(a.pos, b.pos), look: v(a.look, b.look), fov: lerp(a.fov ?? 32, b.fov ?? 32, p), focus: v(a.focus || a.look, b.focus || b.look), blur: lerp(a.blur ?? 1, b.blur ?? 1, p) };
}
/** orbit shot around a target: angle in radians (0 = from +z), dist, height */
export const orbit = (target, angle, dist, height, o = {}) => ({ pos: [target[0] + Math.sin(angle) * dist, target[1] + height, target[2] + Math.cos(angle) * dist], look: target, ...o });

// ── props ───────────────────────────────────────────────────────────────────
/**
 * glass(): a lit glass card — the Gitframe unit for "a file", "a skill", "a spec", "a message".
 * { w, h, d = 0.03, res = 1400 (px per metre of width), tint, draw(g, pw, ph, t) } → Group with
 * .repaint(fn | key) and .face (the texture). The face is self-lit (readable in any light); the glass body
 * catches the key and rim lights and reflects in the floor.
 */
export function glass(o = {}) {
  const w = o.w ?? 1, h = o.h ?? 0.66, d = o.d ?? 0.028;
  const g = new THREE.Group();
  const body = new THREE.MeshPhysicalMaterial({ color: o.tint ?? '#7d93a8', roughness: 0.14, metalness: 0.05, transparent: true, opacity: o.opacity ?? 0.42, clearcoat: o.clearcoat ?? 1, clearcoatRoughness: o.clearcoat != null && o.clearcoat < 1 ? 0.35 : 0.06, envMapIntensity: 1.6, depthWrite: false });
  const slab = add(g, rb(w, h, d, Math.min(w, h) * 0.04), body, 0, 0, 0, { cast: o.cast ?? true, receive: false });
  const pw = Math.round(w * (o.res ?? 1400)), ph = Math.round(h * (o.res ?? 1400));
  const face = canvasTex(pw, ph);
  const fm = new THREE.MeshBasicMaterial({ map: face, transparent: true, toneMapped: false, depthWrite: !!o.solid, alphaTest: o.solid ? 0.5 : 0 });
  const plane = add(g, new THREE.PlaneGeometry(w * 0.985, h * 0.985), fm, 0, 0, d / 2 + 0.0008, { cast: false, receive: false });
  plane.renderOrder = 2;
  g.userData = { w, h, d, pw, ph };
  g.face = face; g.faceMat = fm; g.body = body; g.slab = slab;
  g.repaint = (fn, key) => { face.paint(fn, key); return g; };
  /** brightness of the face (0..1+) and opacity of the whole card */
  g.glow = (k = 1, alpha = 1) => { fm.color.setScalar(k); fm.opacity = alpha; body.opacity = (o.opacity ?? 0.42) * alpha; g.visible = alpha > 0.002; return g; };
  if (o.draw) g.repaint((c, cw, ch) => o.draw(c, cw, ch), 'init');
  return g;
}

/**
 * display(): a real studio display on a stand; its screen is a canvas you repaint every frame.
 * { w = 1.2 (screen width, m), res = 1600 (px per metre), color } → Group with .screen (texture), .paint(fn, key)
 */
export function display(o = {}) {
  const sw = o.w ?? 1.2, sh = sw * 9 / 16, g = new THREE.Group();
  const alu = mat(o.color ?? '#7e838b', { rough: 0.38, metal: 0.9 });
  const glassBlack = mat('#050608', { rough: 0.12, metal: 0.1 });
  const yC = 0.36 + sh / 2;
  add(g, rb(sw + 0.036, sh + 0.036, 0.026, 0.01), alu, 0, yC, -0.014);           // thin aluminium shell
  add(g, rb(sw + 0.03, sh + 0.03, 0.006, 0.008), glassBlack, 0, yC, 0.0, { cast: false });   // black glass front
  add(g, rb(0.09, yC - 0.02, 0.018, 0.006), alu, 0, (yC - 0.02) / 2, -0.07, { rx: -0.08 });   // neck
  add(g, rb(0.3, 0.012, 0.22, 0.006), alu, 0, 0.006, -0.05);                   // foot
  const pw = Math.round(sw * (o.res ?? 1600)), ph = Math.round(sh * (o.res ?? 1600));
  const screen = canvasTex(pw, ph);
  const sm = new THREE.MeshBasicMaterial({ map: screen, toneMapped: false });
  sm.color.setScalar(o.bright ?? 0.92);
  add(g, new THREE.PlaneGeometry(sw, sh), sm, 0, yC, 0.0035, { cast: false, receive: false });
  g.screen = screen; g.screenMat = sm; g.userData = { sw, sh, yC, pw, ph };
  g.paint = (fn, key) => { screen.paint(fn, key); return g; };
  /** world position of a point on the screen in screen px (for labels and camera targets) */
  g.at = (px, py) => { g.updateMatrixWorld(); return new THREE.Vector3(-sw / 2 + (px / pw) * sw, yC + sh / 2 - (py / ph) * sh, 0.006).applyMatrix4(g.matrixWorld); };
  return g;
}

/** tile(): a small glass token/word block. { text, w, h, d, color, ink, size } — for streams of tokens, words, chunks */
export function tile(o = {}) {
  const text = o.text ?? '', size = o.size ?? 64;
  const tmp = document.createElement('canvas').getContext('2d'); tmp.font = `600 ${size}px ${FONTS.mono}`;
  const tw = Math.max(size * 1.2, tmp.measureText(text).width + size * 0.9);
  const h = o.h ?? 0.08, w = o.w ?? h * tw / (size * 1.6);
  const t = glass({ w, h, d: o.d ?? 0.03, res: (size * 1.6) / h, opacity: 0.4, tint: o.tint, clearcoat: o.clearcoat ?? 0.3, draw: (g, pw, ph) => {
    g.fillStyle = o.color ?? 'rgba(18,24,32,0.82)'; UI.rrect(g, 0, 0, pw, ph, ph * 0.18); g.fill();
    g.fillStyle = o.ink ?? PAL.text; g.font = `600 ${size}px ${FONTS.mono}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(text, pw / 2, ph / 2 + 2);
  } });
  /** rim(color, k): tint the glass body's edge glow (k 0 = none) */
  t.rim = (color = PAL.amber, k = 1) => { t.body.emissive.set(color); t.body.emissiveIntensity = k; return t; };
  return t;
}

/**
 * fan(i, n, p, o): pose for card i of n as a stack unfolds. p 0 = stacked at `from`, 1 = spread on an arc.
 * o = { from: [x,y,z], center: [x,y,z], radius = 2.2, spread = 1.2 (radians), lift = 0.0 } → { pos: Vector3, ry, rx }
 */
export function fan(i, n, p, o = {}) {
  const from = o.from ?? [0, 0.6, 0], c = o.center ?? [0, 0.6, 2.2], R = o.radius ?? 2.2, sp = o.spread ?? 1.2;
  const k = n > 1 ? i / (n - 1) - 0.5 : 0, a = k * sp;
  const target = new THREE.Vector3(c[0] + Math.sin(a) * R, c[1] + (o.lift ?? 0) * Math.cos(k * Math.PI), c[2] - Math.cos(a) * R);
  const stack = new THREE.Vector3(from[0], from[1], from[2] - i * (o.gap ?? 0.012));
  const pi = clamp(p * (1 + (o.stagger ?? 0.6)) - (o.stagger ?? 0.6) * (n > 1 ? Math.abs(k) * 2 : 0));
  const e2 = ease.inOut(pi);
  return { pos: stack.lerp(target, e2), ry: -a * e2, rx: 0, p: e2 };
}

/** setOpacity(obj, a): fade a whole prop (every material under it; remembers each material's base opacity) */
export function setOpacity(obj, a) {
  obj.traverse((m) => { const mats = m.material ? (Array.isArray(m.material) ? m.material : [m.material]) : []; for (const mt of mats) { if (mt.userData.baseOpacity == null) { mt.userData.baseOpacity = mt.opacity; mt.userData.baseTransparent = mt.transparent; } mt.transparent = mt.userData.baseTransparent || a < 1; mt.opacity = mt.userData.baseOpacity * a; } });
  obj.visible = a > 0.002; return obj;
}

/** faceCamera(obj, camera, k = 1, base = obj.rotation.y): turn obj about its y axis toward the camera, blending from
 *  `base` (its own angle) by k. Pure only if `base` is this frame's value: pass it explicitly, or set rotation.y every frame
 *  before calling (frames render out of order on parallel workers). Call after S.cam(). */
export function faceCamera(obj, camera, k = 1, base = obj.rotation.y) {
  obj.updateMatrixWorld(true);
  const p = new THREE.Vector3(); obj.getWorldPosition(p);
  const a = Math.atan2(camera.position.x - p.x, camera.position.z - p.z);
  obj.rotation.y = lerp(base, a, clamp(k)); return obj;
}

/** facePt(card, px, py): world point of a pixel on a glass card's face canvas (for labels and beams aimed at a line of text) */
export function facePt(card, px, py) {
  const { w, h, d, pw, ph } = card.userData; card.updateMatrixWorld(true);
  return new THREE.Vector3(-w / 2 + (px / pw) * w, h / 2 - (py / ph) * h, d / 2 + 0.002).applyMatrix4(card.matrixWorld);
}

/** plinth(): a matte block to stand objects on (w, h, d) */
export const plinth = (w = 1, h = 0.12, d = 0.6, color = '#15191f') => { const g = new THREE.Group(); add(g, rb(w, h, d, 0.02), mat(color, { rough: 0.7 }), 0, h / 2, 0); return g; };

/** light beam / glow line between two points (for flows): returns a mesh you update with .set(a, b, p) */
export function beam(color = PAL.green, r = 0.006) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 10, 1, true), new THREE.MeshBasicMaterial({ color, toneMapped: false, transparent: true, depthWrite: false }));
  m.renderOrder = 5;
  const _a = new THREE.Vector3(), _b = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  m.set = (a, b, p = 1, alpha = 1) => {
    _a.set(...a); _b.set(...b); _b.lerpVectors(_a, _b, clamp(p));
    const len = _a.distanceTo(_b); m.visible = len > 1e-4 && alpha > 0;
    m.position.copy(_a).add(_b).multiplyScalar(0.5); m.scale.set(1, Math.max(len, 1e-4), 1);
    m.quaternion.setFromUnitVectors(up, _b.clone().sub(_a).normalize()); m.material.opacity = alpha; return m;
  };
  return m;
}

// ── type over the picture (2D, after render) ───────────────────────────────
const shade = (ctx, blur = 22) => { ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = blur; ctx.shadowOffsetY = 2; };
function wrapLines(ctx, text, maxW) {
  const out = []; let line = '';
  for (const w of String(text).split(' ')) { if (line && ctx.measureText(`${line} ${w}`).width > maxW) { out.push(line); line = w; } else line = line ? `${line} ${w}` : w; }
  if (line) out.push(line); return out;
}
/** scrim: a soft dark ellipse behind 2D type when the picture under it is busy (call before caption/stat) */
export function scrim(ctx, { x = 120, y = H - 150, w = 1250, h = 260, alpha = 1, k = 0.55 } = {}) {
  if (alpha <= 0) return;
  ctx.save(); ctx.globalAlpha = alpha; const cx = x + w * 0.4, cy = y - h * 0.25;
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, w * 0.6); g.addColorStop(0, `rgba(0,0,0,${k})`); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.translate(cx, cy); ctx.scale(1, h / w * 1.6); ctx.translate(-cx, -cy); ctx.fillStyle = g; ctx.fillRect(cx - w, cy - w, w * 2, w * 2); ctx.restore();
}
/** caption: the line the viewer should keep, lower left. kicker = small mono line above it (green). */
export function caption(ctx, text, { kicker = '', p = 1, alpha = 1, x = 120, y = H - 120, size = 50, width = 1100, color = PAL.text } = {}) {
  const a = smooth(p) * alpha; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; shade(ctx);
  ctx.font = `600 ${size}px ${FONTS.sans}`;
  const lines = wrapLines(ctx, text, width), lh = size * 1.18, y0 = y - (lines.length - 1) * lh, dy = (1 - smooth(p)) * 16;
  if (kicker) { ctx.font = `600 26px ${FONTS.mono}`; ctx.fillStyle = PAL.green; try { ctx.letterSpacing = '3px'; } catch { /**/ } ctx.fillText(kicker.toUpperCase(), x, y0 - size - 4 + dy); try { ctx.letterSpacing = '0px'; } catch { /**/ } }
  ctx.font = `600 ${size}px ${FONTS.sans}`; ctx.fillStyle = color;
  lines.forEach((l, i) => ctx.fillText(l, x, y0 + i * lh + dy));
  ctx.restore();
}
/** label: a short tag pinned to a 3D point with a thin leader. set = studio, at = [x,y,z] | Object3D. dx/dy = offset of the text in px */
export function label(ctx, set, at, text, { p = 1, alpha = 1, dx = 90, dy = -70, size = 30, color = PAL.text, dot = PAL.green, mono = false, sub = '' } = {}) {
  const a = smooth(p) * alpha; if (a <= 0) return;
  const s = set.project(at); if (s.behind) return;
  const tx = s.x + dx, ty = s.y + dy, k = smooth(clamp(p * 1.6));
  ctx.save(); ctx.globalAlpha = a; shade(ctx, 14);
  ctx.strokeStyle = 'rgba(230,237,243,0.7)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(lerp(s.x, tx, k), lerp(s.y, ty + 8, k)); ctx.stroke();
  ctx.fillStyle = dot; ctx.beginPath(); ctx.arc(s.x, s.y, 6, 0, Math.PI * 2); ctx.fill();
  ctx.font = `${mono ? 500 : 600} ${size}px ${mono ? FONTS.mono : FONTS.sans}`; ctx.fillStyle = color;
  ctx.textAlign = dx >= 0 ? 'left' : 'right'; ctx.textBaseline = 'alphabetic';
  const ox = dx >= 0 ? 10 : -10, tw = ctx.measureText(text).width;
  let fx = tx + ox;
  if (dx >= 0 && fx + tw > W - 80) fx = W - 80 - tw; else if (dx < 0 && fx - tw < 80) fx = 80 + tw;
  ctx.globalAlpha = a * smooth(clamp(p * 1.6 - 0.4));
  ctx.fillText(text, fx, ty);
  if (sub) { ctx.font = `500 ${Math.max(26, Math.round(size * 0.72))}px ${FONTS.sans}`; ctx.fillStyle = PAL.dim; ctx.fillText(sub, fx, ty + size * 1.05); }
  ctx.restore();
}
/** big number for the moment the voice says it: value + one line under it */
export function stat(ctx, value, line, { p = 1, alpha = 1, x = 120, y = H - 210, size = 150, color = PAL.text, src = '' } = {}) {
  const a = smooth(p) * alpha; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; shade(ctx, 30); ctx.textAlign = 'left';
  ctx.font = `700 ${size}px ${FONTS.sans}`; ctx.fillStyle = color; ctx.fillText(value, x, y + (1 - smooth(p)) * 14);
  ctx.font = `500 40px ${FONTS.sans}`; ctx.fillStyle = PAL.text; const rows = wrapLines(ctx, line, 1000); rows.forEach((l, i) => ctx.fillText(l, x + 4, y + 66 + i * 50));
  if (src) { ctx.font = `500 22px ${FONTS.mono}`; ctx.fillStyle = PAL.dim; ctx.fillText(src, x + 4, y + 66 + rows.length * 50 + 10); }
  ctx.restore();
}
/** source tag, bottom right: where the thing on screen comes from (repo path @ commit, README section, URL) */
export function source(ctx, text, { alpha = 1 } = {}) {
  if (alpha <= 0) return;
  ctx.save(); ctx.globalAlpha = alpha * 0.9; ctx.font = `500 22px ${FONTS.mono}`; ctx.textAlign = 'right'; ctx.fillStyle = PAL.dim; shade(ctx, 10);
  ctx.fillText(text, W - 60, H - 48); ctx.restore();
}
/** chapter title card over the picture (segment openers): mono kicker + big sans title */
export function chapter(ctx, kicker, title, { p = 1, alpha = 1 } = {}) {
  const a = smooth(p) * alpha; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; shade(ctx, 26); ctx.textAlign = 'left';
  ctx.font = `600 28px ${FONTS.mono}`; ctx.fillStyle = PAL.green; try { ctx.letterSpacing = '4px'; } catch { /**/ }
  ctx.fillText(kicker.toUpperCase(), 120, 150); try { ctx.letterSpacing = '0px'; } catch { /**/ }
  ctx.font = `700 84px ${FONTS.sans}`; ctx.fillStyle = PAL.text; ctx.fillText(title, 120, 150 + 96 + (1 - smooth(p)) * 18);
  ctx.restore();
}
/** last call of draw(): vignette, a little grain, fades at the segment edges (seconds) */
export function finish(ctx, t, { dur = 0, fadeIn = 0.4, fadeOut = 0.4, grain = 0.035, vignette = 0.5 } = {}) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 1.0);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${vignette})`);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const r = rnd(Math.floor(t * 30) + 7); ctx.globalAlpha = grain;
  for (let i = 0; i < 2200; i++) { ctx.fillStyle = r() > 0.5 ? '#fff' : '#000'; ctx.fillRect(r() * W, r() * H, 2, 2); }
  const k = Math.max(fadeIn ? 1 - smooth(prog(t, 0, fadeIn)) : 0, fadeOut && dur ? smooth(prog(t, dur - fadeOut, fadeOut)) : 0);
  if (k > 0) { ctx.globalAlpha = k; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); }
  ctx.restore();
}
export const dip = (t, t0, half = 0.35) => clamp(1 - Math.abs(t - t0) / half);
export function black(ctx, k) { if (k <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = smooth(k); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.restore(); }

/** narration cues (timings.json): c.s(i) / c.e(i) = start / end of sentence i; c.word('tokens', n) = start of its n-th
 *  occurrence (null if absent); c.at(t) = index of the sentence playing at t; c.list = sentences */
export function cues(env) {
  const S = env.timing.sentences;
  const words = S.flatMap((s) => s.words);
  const norm = (w) => String(w).toLowerCase().replace(/[^a-z0-9]/g, '');
  return {
    list: S,
    s: (i) => S[Math.min(i, S.length - 1)].start,
    e: (i) => S[Math.min(i, S.length - 1)].end,
    word(match, nth = 1) { const m = norm(match); let k = 0; for (const w of words) if (norm(w.w) === m && ++k === nth) return w.start; return null; },
    at(t) { let idx = 0; S.forEach((s, i) => { if (t >= s.start) idx = i; }); return idx; },
  };
}

/** loadRepo(env) in setup → { meta, paths: [tracked file paths], readme: string, file(path) → Promise<string> } */
export async function loadRepo(env) {
  const base = `/${env.ep}/repo`;
  const [meta, tree, readme] = await Promise.all([
    fetch(`${base}/meta.json`).then((r) => r.json()),
    fetch(`${base}/tree.txt`).then((r) => r.text()),
    fetch(`${base}/README.md`).then((r) => (r.ok ? r.text() : '')),
  ]);
  const paths = tree.split('\n').map((l) => l.trim().replace(/^\d+\s+/, '')).filter(Boolean);
  return { meta, paths, readme, file: (p) => fetch(`${base}/src/${p}`).then((r) => r.text()) };
}

/** the Gitframe wordmark, top left (hook opening and end card) */
export function brand(ctx, { alpha = 1, x = 120, y = 110, size = 30 } = {}) {
  if (alpha <= 0) return;
  ctx.save(); ctx.globalAlpha = alpha; shade(ctx, 12); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = PAL.green; ctx.beginPath(); ctx.arc(x + size * 0.32, y - size * 0.34, size * 0.22, 0, Math.PI * 2); ctx.fill();
  ctx.font = `700 ${size}px ${FONTS.sans}`; ctx.fillStyle = PAL.text; ctx.fillText('gitframe', x + size * 0.8, y);
  ctx.restore();
}

/**
 * endCard: the closing card of every video (last seconds of `verdict`). meta = repo/meta.json.
 * Darkens the picture and sets: owner/name, URL, licence, stars as of the check date, pinned commit, "explained by gitframe".
 */
export function endCard(ctx, meta, { p = 1, alpha = 1, dim = 0.86, line = '' } = {}) {
  const a = smooth(p) * alpha; if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha = a * dim; ctx.fillStyle = '#030405'; ctx.fillRect(0, 0, W, H);
  ctx.globalAlpha = a; shade(ctx, 20);
  const [owner, name] = meta.repo.split('/'), x = 160, dy = (1 - smooth(p)) * 20;
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.font = `400 64px ${FONTS.mono}`; ctx.fillStyle = PAL.dim; ctx.fillText(`${owner} / `, x, 400 + dy);
  const ow = ctx.measureText(`${owner} / `).width;
  ctx.font = `700 64px ${FONTS.mono}`; ctx.fillStyle = PAL.text; ctx.fillText(name, x + ow, 400 + dy);
  if (line) { ctx.font = `500 40px ${FONTS.sans}`; ctx.fillStyle = PAL.text; ctx.fillText(line, x, 480 + dy); }
  ctx.font = `500 30px ${FONTS.mono}`; ctx.fillStyle = PAL.green; ctx.fillText(meta.url.replace(/^https?:\/\//, ''), x, 570 + dy);
  const d = new Date(meta.checked + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  ctx.font = `500 26px ${FONTS.mono}`; ctx.fillStyle = PAL.dim;
  ctx.fillText(`${meta.license} · ★ ${Number(meta.stars).toLocaleString('en-US')} as of ${d} · commit ${meta.commit.sha.slice(0, 7)}`, x, 625 + dy);
  ctx.restore();
  brand(ctx, { alpha: a, x: 160, y: H - 150, size: 34 });
  ctx.save(); ctx.globalAlpha = a * 0.85; ctx.font = `500 24px ${FONTS.sans}`; ctx.fillStyle = PAL.dim; ctx.fillText('explained in a short film · frame everything', 160 + 34 * 0.8, H - 108); ctx.restore();
}
