// crew — a Gitframe style: tiny clay agents at work in a bright daylight studio.
// Guide: docs/styles/crew.md · lab: repos/_lab-crew/scenes/01-lab.js
//
// The world is a seamless pastel cyclorama (floor sweeping up into the wall) under soft daylight. The repository's
// agents are small bean-shaped clay characters, one saturated colour and one role accessory each, with big eyes that
// look at things. No arms, no hands: they hop, push, carry things balanced on their heads, or a prop floats beside them.
// Objects are chunky rounded clay blocks and cards with crisp printed type.
//
// Contract (same as every Gitframe kit): draw(ctx, t) is a pure function of t. Build every mesh once in setup(); per
// frame pose agents and props from t, place the camera, render, then draw 2D type on top. Units: metres, y up,
// floor at y = 0. An agent is 0.36 m tall.
//
//   import * as C from '/engine/styles/crew.js';
//   setup(): S = C.studio();  lead = C.agent({ role: 'lead' });  S.root.add(lead);
//   draw():  S.cam(t, keys);  lead.pose({ pos: [0, 0, 0], look: S.camera.position, t });  S.render(ctx, 1, t);
//            C.caption(ctx, '…', { p });  C.finish(ctx, t, { dur: env.dur });
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { cues, ep, ease, rnd, hash, clamp, lerp, smooth, prog, camKeys, loadRepo } from '/engine/gitkit.js';

export { THREE, cues, ep, ease, rnd, hash, clamp, lerp, smooth, prog, camKeys, loadRepo };
export const W = globalThis.__W ?? 1920, H = globalThis.__H ?? 1080;

// ── palette, type, roles ────────────────────────────────────────────────────
export const PAL = {
  floor: '#F3E3D1', wall: '#F8EEE3',              // the cyclorama: warm sand floor sweeping into a lighter wall
  paper: '#FFFAF1', clay: '#F7EDDF',              // cards, blocks
  ink: '#2B2421', ink2: '#6E625A', faint: '#A99A8C',
  check: '#34B567', fail: '#E5484D',              // meaning: done/approved/passing · failing/problem
  sun: '#FFC23A', cobalt: '#3F78FF', grape: '#9063F2', aqua: '#27BFD9', tangerine: '#FF8A3D', bubble: '#FF7DB8',
  charcoal: '#37323B', brass: '#E3A948', wood: '#B0744B', hat: '#FF9F2E', cream: '#FFF8EE',
  fade: '#FBF3E8',                                // segment edges dip to this, not to black
};
export const FONTS = {
  round: '"Poppins", "Avenir Next", "Helvetica Neue", Helvetica, sans-serif',
  mono: '"SF Mono", ui-monospace, Menlo, monospace',
};
/** role → body colour + accessory. Colours are identities, not meanings: green and red stay free for check / fail. */
export const ROLES = {
  lead:     { color: PAL.sun,       acc: 'headset',   name: 'lead' },
  builder:  { color: PAL.cobalt,    acc: 'hardhat',   name: 'implementer' },
  reviewer: { color: PAL.grape,     acc: 'magnifier', name: 'reviewer' },
  planner:  { color: PAL.aqua,      acc: 'clipboard', name: 'planner' },
  tester:   { color: PAL.tangerine, acc: 'cap',       name: 'tester' },
  scout:    { color: PAL.bubble,    acc: 'beanie',    name: 'scout' },
};

/** body colours for a crowd: roles keep their accessory, bodies vary so a field of agents reads as individuals.
 *  sun stays the lead's; skip tangerine for builders (it fights the orange hard hat). */
export const CROWD = [PAL.cobalt, PAL.grape, PAL.aqua, PAL.tangerine, PAL.bubble];
const wob = (t, k) => Math.sin(t * 0.37 + k * 1.7) * 0.6 + Math.sin(t * 0.61 + k * 3.1) * 0.4;
const col = (c) => new THREE.Color(c);
const mix = (a, b, k) => col(a).lerp(col(b), k);

// ── textures and materials ──────────────────────────────────────────────────
/** canvas texture you repaint: tex.paint((g, w, h) => …, key) uploads once per new key */
export function canvasTex(w, h, o = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  const t = new THREE.CanvasTexture(c); t.colorSpace = o.linear ? THREE.NoColorSpace : THREE.SRGBColorSpace; t.anisotropy = 16;
  t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
  let key = null;
  t.paint = (fn, k = Math.random()) => { if (k === key) return t; key = k; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); fn(g, w, h); t.needsUpdate = true; return t; };
  t.canvas = c; t.g = g;
  return t;
}

let _bump = null;
/** fine plasticine noise (thumb-pressed lumps + speckle), tiling, used as bumpMap on every clay surface */
function clayBump() {
  if (_bump) return _bump;
  const N = 512, t = canvasTex(N, N, { linear: true });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.paint((g) => {
    const img = g.createImageData(N, N), r = rnd(5);
    const grid = (n) => { const a = new Float32Array(n * n); for (let i = 0; i < a.length; i++) a[i] = r(); return a; };
    const oct = [[8, 0.5], [16, 0.28], [48, 0.14], [128, 0.08]].map(([n, w]) => ({ n, w, a: grid(n) }));
    const val = (o, x, y) => { const fx = x * o.n, fy = y * o.n, ix = Math.floor(fx), iy = Math.floor(fy), u = fx - ix, v = fy - iy;
      const s = (i, j) => o.a[((iy + j) % o.n) * o.n + ((ix + i) % o.n)];
      const su = u * u * (3 - 2 * u), sv = v * v * (3 - 2 * v);
      return lerp(lerp(s(0, 0), s(1, 0), su), lerp(s(0, 1), s(1, 1), su), sv); };
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      let v = 0; for (const o of oct) v += val(o, x / N, y / N) * o.w;
      const k = (y * N + x) * 4, c = Math.round(clamp(v) * 255);
      img.data[k] = img.data[k + 1] = img.data[k + 2] = c; img.data[k + 3] = 255;
    }
    g.putImageData(img, 0, 0);
  }, 'bump');
  t.repeat.set(3, 3);
  return (_bump = t);
}

/** matte clay / plasticine: soft sheen, subtle lumpy bump. clay('#fff') for instanced parts tinted per instance */
export function clay(color = '#ffffff', o = {}) {
  return new THREE.MeshPhysicalMaterial({
    color, roughness: o.rough ?? 0.6, metalness: 0, bumpMap: o.bump === 0 ? null : clayBump(), bumpScale: o.bump ?? 0.55,
    sheen: o.sheen ?? 0.4, sheenRoughness: 0.6, sheenColor: col('#ffffff'), envMapIntensity: o.env ?? 0.65,
    transparent: o.alpha != null, opacity: o.alpha ?? 1,
  });
}
/** glossy plastic (hard hats, headset): a little clearcoat */
export const plastic = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: o.rough ?? 0.42, clearcoat: o.coat ?? 0.6, clearcoatRoughness: 0.3, bumpMap: clayBump(), bumpScale: 0.2, envMapIntensity: 0.8 });

export const rb = (w, h, d, r = 0.02, seg = 5) => new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
/** slab(w, h, d, rc): a thin rounded-rectangle tile with generous corners (rc) and soft bevelled edges — cards, tokens */
export function slab(w, h, d, rc = Math.min(w, h) * 0.14) {
  const bv = Math.min(d * 0.42, 0.012), x = w / 2 - bv, y = h / 2 - bv, r = Math.max(0.001, Math.min(rc - bv, x, y));
  const s = new THREE.Shape();
  s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r); s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y);
  s.lineTo(-x + r, y); s.quadraticCurveTo(-x, y, -x, y - r); s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y);
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * bv, bevelEnabled: true, bevelThickness: bv, bevelSize: bv, bevelSegments: 5, curveSegments: 10 });
  g.translate(0, 0, -(d - 2 * bv) / 2); g.computeVertexNormals();
  return g;
}

// ── the stage: one renderer, one composer ───────────────────────────────────
let STAGE = null;
function stage() {
  if (STAGE) return STAGE;
  const r = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  r.setPixelRatio(1); r.setSize(W, H, false);
  r.shadowMap.enabled = true; r.shadowMap.type = THREE.VSMShadowMap;
  r.toneMapping = THREE.NeutralToneMapping; r.outputColorSpace = THREE.SRGBColorSpace;
  const pm = new THREE.PMREMGenerator(r);
  const env = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  const rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 });
  const composer = new EffectComposer(r, rt); composer.setSize(W, H);
  const s0 = new THREE.Scene(), c0 = new THREE.PerspectiveCamera(30, W / H, 0.05, 120);
  const pass = new RenderPass(s0, c0); composer.addPass(pass);
  const ao = new GTAOPass(s0, c0, W, H);
  ao.blendIntensity = 0.75;
  ao.updateGtaoMaterial({ radius: 0.16, distanceExponent: 1.5, thickness: 1.2, scale: 1, samples: 16 });
  ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 7, rings: 2, samples: 16 });
  // decals, contact blobs and lenses stay out of the AO g-buffer (they would cast AO as if they were solid)
  ao._overrideVisibility = function () { const cache = this._visibilityCache; this.scene.traverse((o) => { if ((o.isPoints || o.isLine || o.userData.noAO) && o.visible) { o.visible = false; cache.push(o); } }); };
  composer.addPass(ao);
  const bokeh = new BokehPass(s0, c0, { focus: 3, aperture: 0.002, maxblur: 0.006 }); composer.addPass(bokeh);
  composer.addPass(new OutputPass());
  STAGE = { r, env, composer, pass, ao, bokeh };
  return STAGE;
}

/** the cyclorama: a round seamless sweep — floor, cove, wall — so every camera angle sees an endless soft studio */
function cyclorama(o = {}) {
  const R = o.R ?? 10, C = o.cove ?? 4.5, Hh = o.height ?? 18;
  const pts = [];
  for (let i = 0; i <= 12; i++) pts.push(new THREE.Vector2(0.001 + (R * i) / 12, 0));
  for (let i = 1; i <= 24; i++) { const a = (i / 24) * Math.PI / 2; pts.push(new THREE.Vector2(R + Math.sin(a) * C, C - Math.cos(a) * C)); }
  for (let i = 1; i <= 6; i++) pts.push(new THREE.Vector2(R + C, C + ((Hh - C) * i) / 6));
  const geo = new THREE.LatheGeometry(pts, 160);
  const pos = geo.attributes.position, cols = new Float32Array(pos.count * 3);
  const f = col(o.floor ?? PAL.floor), w = col(o.wall ?? PAL.wall), top = col(o.wall ?? PAL.wall).lerp(col('#ffffff'), 0.35), c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    if (y < C) c.copy(f).lerp(w, smooth(y / C)); else c.copy(w).lerp(top, clamp((y - C) / (Hh - C)));
    cols[i * 3] = c.r; cols[i * 3 + 1] = c.g; cols[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0, side: THREE.DoubleSide, envMapIntensity: 0.3 }));
  m.receiveShadow = true; m.castShadow = false;
  return m;
}

/**
 * studio(o): the crew set — a bright cyclorama under soft daylight. Returns
 * { scene, camera, root, lights: { key, fill, rim }, cam(t, keys), shot(k, t), render(ctx, alpha, t), project(p), lightAt(center, span) }.
 * o: { floor, wall (colours), key (intensity, 2.3), fill (hemisphere, 1.05), ao (0..1, 0.75), env (0.45) }
 */
export function studio(o = {}) {
  const S = stage();
  const scene = new THREE.Scene();
  scene.background = col(o.wall ?? PAL.wall);
  scene.environment = S.env; scene.environmentIntensity = o.env ?? 0.45;
  const camera = new THREE.PerspectiveCamera(30, W / H, 0.05, 120);
  const root = new THREE.Group(); scene.add(root);
  const cyc = cyclorama(o); scene.add(cyc);

  // key: a big soft spot from the upper left front — a pool of daylight on the floor that falls off into the cove
  const key = new THREE.SpotLight('#FFF2E0', o.key ?? 3.9, 0, 0.62, 0.95, 0);
  key.castShadow = true;
  key.shadow.mapSize.set(4096, 4096); key.shadow.radius = 12; key.shadow.blurSamples = 24;
  // VSM renders every shadow *receiver* into a half-float map too: a tight near/far keeps depth steps to millimetres
  // (near 2 / far 40 gave 4 cm steps → rings on the cyc and stripes on the floor)
  key.shadow.bias = -0.0009; key.shadow.normalBias = 0.02;
  const sc = key.shadow.camera; sc.near = 5.5; sc.far = 21;
  scene.add(key, key.target);
  const fill = new THREE.HemisphereLight('#FFF6EA', '#DDB490', o.fill ?? 0.64); scene.add(fill);
  const rim = new THREE.DirectionalLight('#E3ECFF', o.rim ?? 1.0); rim.position.set(4, 5, -6); scene.add(rim);
  const KEYDIR = new THREE.Vector3(-5, 9.5, 6.5);
  scene.fog = new THREE.Fog(col(o.wall ?? PAL.wall), o.fog?.[0] ?? 11, o.fog?.[1] ?? 34);

  const set = { scene, camera, root, cyc, lights: { key, fill, rim }, exposure: 1 };
  /** aim the key's pool of light (and its shadows) at `center`; span = radius of the pool in metres (cone angle follows) */
  set.lightAt = (c = [0, 0, 0], span = 6) => {
    key.target.position.set(c[0], c[1], c[2]); key.position.set(c[0] + KEYDIR.x, c[1] + KEYDIR.y, c[2] + KEYDIR.z);
    key.angle = Math.atan(span / KEYDIR.length()) * 1.25; key.target.updateMatrixWorld();
    return set;
  };
  set.lightAt(o.center ?? [1.2, 0, -0.5], o.span ?? 6.5);
  S.ao.blendIntensity = o.ao ?? 0.75;

  const dof = { focus: 3, aperture: 0.002, maxblur: 0.006 }, _f = new THREE.Vector3();
  /** k = { pos, look, fov?, focus?, blur? } — blur 0 = all sharp, 1 = gentle (default), 2 = strong */
  set.shot = (k, t = 0, drift = 1) => {
    const d = 0.007 * drift;
    camera.position.set(k.pos[0] + wob(t, 1) * d, k.pos[1] + wob(t, 2) * d * 0.6, k.pos[2] + wob(t, 3) * d);
    camera.lookAt(k.look[0], k.look[1], k.look[2]);
    camera.fov = k.fov ?? 30; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    const f = k.focus || k.look, b = k.blur ?? 1;
    dof.focus = camera.position.distanceTo(_f.set(f[0], f[1], f[2]));
    dof.aperture = 0.0011 * b; dof.maxblur = 0.0055 * Math.min(2.5, b);
    return set;
  };
  /** eased camera keys [{ t, pos, look, fov?, focus?, blur?, cut?, ease? }] (gitkit's camKeys) */
  set.cam = (t, keys, drift = 1) => set.shot(camKeys(t, keys), t, drift);
  set.render = (ctx, alpha = 1, t = null) => {
    if (alpha <= 0) return set;
    S.pass.scene = S.bokeh.scene = S.ao.scene = scene; S.pass.camera = S.bokeh.camera = S.ao.camera = camera;
    S.bokeh.uniforms.focus.value = dof.focus; S.bokeh.uniforms.aperture.value = dof.aperture; S.bokeh.uniforms.maxblur.value = dof.maxblur;
    S.bokeh.enabled = dof.aperture > 0;
    S.r.toneMappingExposure = set.exposure;
    scene.updateMatrixWorld(true);
    S.composer.render();
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = alpha; ctx.drawImage(S.r.domElement, 0, 0, W, H); ctx.restore();
    return set;
  };
  const _v = new THREE.Vector3();
  /** world point ([x,y,z] | Vector3 | Object3D) → screen px { x, y, behind } */
  set.project = (p) => {
    if (p.isObject3D) p.getWorldPosition(_v); else if (Array.isArray(p)) _v.set(p[0], p[1], p[2]); else _v.copy(p);
    _v.project(camera);
    return { x: (_v.x * 0.5 + 0.5) * W, y: (-_v.y * 0.5 + 0.5) * H, behind: _v.z > 1 };
  };
  return set;
}

/** orbit key around a target: angle (0 = from +z), dist, height */
export const orbit = (target, angle, dist, height, o = {}) => ({ pos: [target[0] + Math.sin(angle) * dist, target[1] + height, target[2] + Math.cos(angle) * dist], look: target, ...o });

// ── the agent: anatomy ──────────────────────────────────────────────────────
// A gumdrop of clay 0.364 m tall, widest low down, flat contact patch. Big glossy eyes set close together in the upper
// third, pupils with a catchlight, clay eyelids (blink, focus, happy squint), a small mouth, blush. No arms.
const BODY = (() => {
  const ctrl = [[0, 0], [0.085, 0.004], [0.126, 0.024], [0.141, 0.07], [0.143, 0.13], [0.137, 0.2], [0.123, 0.26], [0.101, 0.31], [0.067, 0.345], [0.03, 0.361], [0.0005, 0.364]];
  const pts = new THREE.SplineCurve(ctrl.map(([r, y]) => new THREE.Vector2(r, y))).getPoints(72);
  const rAt = (y) => { for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i]; if ((a.y - y) * (b.y - y) <= 0 && a.y !== b.y) return lerp(a.x, b.x, (y - a.y) / (b.y - a.y)); } return 0; };
  return { pts, rAt, h: 0.364 };
})();
const zs = (x, y) => Math.sqrt(Math.max(0, BODY.rAt(y) ** 2 - x * x));
const pitchAt = (y) => Math.atan2(BODY.rAt(y - 0.01) - BODY.rAt(y + 0.01), 0.02);     // surface normal tilt up
const F = { eyeY: 0.246, eyeX: 0.057, eyeR: 0.053, mouthY: 0.17, cheekY: 0.19, cheekX: 0.092 };
F.eyeZ = zs(F.eyeX, F.eyeY) - F.eyeR * 0.38;
F.mouthZ = zs(0, F.mouthY) - 0.003;
export const AGENT = { height: BODY.h, radius: 0.143, eyeY: F.eyeY };

const GEO = {};
const geo = (k, make) => GEO[k] ?? (GEO[k] = make());
const MATS = {};
const matOnce = (k, make) => MATS[k] ?? (MATS[k] = make());

// eye frames: origin at the eyeball centre, +z out of the face (yawed outward, tilted up a little)
const EYE = [-1, 1].map((s) => {
  const m = new THREE.Matrix4().compose(new THREE.Vector3(s * F.eyeX, F.eyeY, F.eyeZ), new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.12, s * 0.3, 0, 'YXZ')), new THREE.Vector3(1, 1, 1));
  return { s, m, inv: m.clone().invert() };
});

// scratch objects (draw is synchronous: safe to share)
const _m = new THREE.Matrix4(), _m2 = new THREE.Matrix4(), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _v = new THREE.Vector3(), _v2 = new THREE.Vector3(), _s = new THREE.Vector3(), _e = new THREE.Euler();
const Z = new THREE.Vector3(0, 0, 1), Y = new THREE.Vector3(0, 1, 0);
/** write T·R(euler)·S into m */
function trs(m, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx, order = 'XYZ') {
  _e.set(rx, ry, rz, order); _q.setFromEuler(_e); _v.set(x, y, z); _s.set(sx, sy, sz);
  return m.compose(_v, _q, _s);
}
const lidTop = (k) => lerp(-1.42, 1.62, clamp(k));          // 0 open … 1 closed (rotation about the eye's x axis)
const lidBot = (k) => lerp(1.25, 0.32, clamp(k));          // 0 hidden … 1 happy squint

/** the parts every agent has. Each part: { geo, mat, color: 'body'|'blush'|null, local(st, m), cast, shadow? } */
function commonParts() {
  const body = geo('body', () => new THREE.LatheGeometry(BODY.pts, 56));
  const eye = geo('eye', () => new THREE.SphereGeometry(F.eyeR, 32, 24));
  const pupil = geo('pupil', () => new THREE.SphereGeometry(F.eyeR * 1.012, 32, 10, 0, Math.PI * 2, 0, 0.6).rotateX(Math.PI / 2));
  const glint = geo('glint', () => new THREE.SphereGeometry(0.0092, 12, 8));
  const lidT = geo('lidT', () => new THREE.SphereGeometry(F.eyeR * 1.07, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2 + 0.04));
  const lidB = geo('lidB', () => new THREE.SphereGeometry(F.eyeR * 1.06, 32, 12, 0, Math.PI * 2, Math.PI / 2 - 0.04, Math.PI / 2 + 0.04));
  const smileG = geo('smile', () => new THREE.TorusGeometry(0.024, 0.0052, 10, 28, Math.PI).rotateZ(Math.PI));
  const openG = geo('open', () => new THREE.SphereGeometry(0.028, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2));
  const cheekG = geo('cheek', () => new THREE.SphereGeometry(0.021, 16, 10));
  const blobG = geo('blob', () => new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2));

  const bodyM = matOnce('body', () => clay('#ffffff', { bump: 0.85 }));
  const eyeM = matOnce('eye', () => new THREE.MeshPhysicalMaterial({ color: '#FFFDF8', roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 1.1 }));
  const pupilM = matOnce('pupil', () => new THREE.MeshPhysicalMaterial({ color: '#1C1820', roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.0 }));
  const glintM = matOnce('glint', () => new THREE.MeshBasicMaterial({ color: '#ffffff' }));
  const lidM = matOnce('lid', () => clay('#ffffff', { bump: 0.3 }));
  const mouthM = matOnce('mouth', () => clay('#4A2427', { bump: 0, rough: 0.5, sheen: 0 }));
  const cheekM = matOnce('cheek', () => clay('#ffffff', { bump: 0, rough: 0.7, sheen: 0.2 }));
  const blobM = matOnce('blob', () => {
    const tex = canvasTex(128, 128).paint((g) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.45, 'rgba(255,255,255,0.55)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); }, 'blob');
    const m = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, toneMapped: false });
    // per-instance opacity rides on instanceColor.r; the blob itself is a warm dark
    m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n#ifdef USE_INSTANCING_COLOR\n diffuseColor.a *= vColor.r;\n#endif\n diffuseColor.rgb = vec3(0.24, 0.15, 0.10);'); };
    return m;
  });

  const parts = [
    { name: 'body', geo: body, mat: bodyM, color: 'body', cast: true, receive: true, local: (st, m) => m.identity() },
    { name: 'shadow', geo: blobG, mat: blobM, shadow: true, noAO: true },
    // the smile arc gives way to the open mouth as it opens (both together read as a smiling open mouth)
    { name: 'mouth', geo: smileG, mat: mouthM, local: (st, m) => { let sm = Math.abs(st.smile) < 0.06 ? 0.06 * Math.sign(st.smile || 1) : st.smile; sm *= clamp(1 - st.open / 0.3); sm = Math.abs(sm) < 1e-4 ? 1e-4 : sm; return trs(m, 0, F.mouthY + (sm < 0 ? -0.016 : 0), F.mouthZ, -pitchAt(F.mouthY), 0, 0, 1, sm, 1); } },
    { name: 'open', geo: openG, mat: mouthM, local: (st, m) => trs(m, 0, F.mouthY + 0.004, F.mouthZ - 0.006, -pitchAt(F.mouthY), 0, 0, 0.9 + st.open * 0.1, Math.max(0.0001, st.open), 0.5) },
  ];
  for (const s of [-1, 1]) {
    const E = EYE[s < 0 ? 0 : 1];
    const big = (st) => (s > 0 ? st.big : 1);
    const lt = (st) => (s > 0 ? Math.max(st.lidT, st.wink) : st.lidT), lb = (st) => (s > 0 ? Math.max(st.lidB, st.wink * 0.55) : st.lidB);
    parts.push({ name: `cheek${s}`, geo: cheekG, mat: cheekM, color: 'blush', local: (st, m) => trs(m, s * F.cheekX, F.cheekY, zs(F.cheekX, F.cheekY) - 0.007, -pitchAt(F.cheekY), s * 0.62, 0, 1.3, 0.78, 0.3, 'YXZ') });
    parts.push({ name: `eye${s}`, geo: eye, mat: eyeM, local: (st, m) => m.multiplyMatrices(E.m, _m2.makeScale(big(st), big(st), big(st))) });
    parts.push({ name: `pupil${s}`, geo: pupil, mat: pupilM, local: (st, m) => { _q2.setFromUnitVectors(Z, st.dir[s < 0 ? 0 : 1]); _m2.compose(_v2.set(0, 0, 0), _q2, _s.setScalar(big(st))); return m.multiplyMatrices(E.m, _m2); } });
    parts.push({ name: `glint${s}`, geo: glint, mat: glintM, local: (st, m) => {
      const d = st.dir[s < 0 ? 0 : 1]; _v2.set(d.x - 0.3, d.y + 0.36, d.z).normalize();
      // hidden where a lid covers it (the glint stands proud of the eyeball and would poke through the clay)
      const a = lidTop(lt(st)), b = lidBot(lb(st));
      const covered = _v2.y * Math.cos(a) + _v2.z * Math.sin(a) > -0.12 || -_v2.y * Math.cos(b) - _v2.z * Math.sin(b) > -0.12;
      _v2.multiplyScalar(F.eyeR * big(st)); _m2.makeTranslation(_v2.x, _v2.y, _v2.z); _m2.scale(_s.setScalar(covered ? 0 : big(st)));
      return m.multiplyMatrices(E.m, _m2); } });
    parts.push({ name: `lidT${s}`, geo: lidT, mat: lidM, color: 'body', local: (st, m) => { trs(_m2, 0, 0, 0, lidTop(lt(st)), 0, 0, big(st)); return m.multiplyMatrices(E.m, _m2); } });
    parts.push({ name: `lidB${s}`, geo: lidB, mat: lidM, color: 'body', local: (st, m) => { trs(_m2, 0, 0, 0, lidBot(lb(st)), 0, 0, big(st)); return m.multiplyMatrices(E.m, _m2); } });
  }
  return parts;
}

// ── accessories (one per role; floating props have their own frame that bobs) ──
const curve3 = (pts) => new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
function accParts(kind) {
  const P = [];
  const fixed = (name, g, mt, x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx, cast = true) => { const L = trs(new THREE.Matrix4(), x, y, z, rx, ry, rz, sx, sy, sz); P.push({ name, geo: g, mat: mt, cast, local: (st, m) => m.copy(L) }); };
  if (kind === 'headset') {
    const dark = matOnce('charcoal', () => plastic(PAL.charcoal, { rough: 0.45 }));
    const pad = matOnce('cream-plastic', () => plastic('#F4EFE7', { rough: 0.5 }));
    fixed('band', geo('hs-band', () => new THREE.TorusGeometry(0.147, 0.0095, 10, 48, Math.PI)), dark, 0, 0.226, -0.006);
    const cup = geo('hs-cup', () => new THREE.CylinderGeometry(0.034, 0.034, 0.03, 28).rotateZ(Math.PI / 2));
    const cap = geo('hs-cap', () => new THREE.SphereGeometry(0.026, 20, 12).scale(0.45, 1, 1));
    fixed('cupL', cup, dark, -0.134, 0.222, -0.004); fixed('cupR', cup, dark, 0.134, 0.222, -0.004);
    fixed('capL', cap, pad, -0.15, 0.222, -0.004); fixed('capR', cap, pad, 0.15, 0.222, -0.004);
    fixed('boom', geo('hs-boom', () => new THREE.TubeGeometry(curve3([[-0.148, 0.212, 0.012], [-0.142, 0.178, 0.075], [-0.1, 0.158, 0.125], [-0.05, 0.158, 0.142]]), 24, 0.0055, 8)), dark, 0, 0, 0);
    fixed('mic', geo('hs-mic', () => new THREE.SphereGeometry(0.0125, 16, 10)), dark, -0.046, 0.158, 0.143);
  } else if (kind === 'hardhat') {
    const hat = matOnce('hat', () => plastic(PAL.hat, { rough: 0.38, coat: 0.8 }));
    fixed('dome', geo('hh-dome', () => new THREE.SphereGeometry(0.113, 36, 16, 0, Math.PI * 2, 0, Math.PI / 2)), hat, 0, 0.29, -0.004, -0.14, 0, 0, 1, 0.9, 1.04);
    fixed('brim', geo('hh-brim', () => new THREE.CylinderGeometry(0.132, 0.136, 0.013, 48)), hat, 0, 0.292, 0.008, -0.14, 0, 0, 1, 1, 1.12);
    fixed('ridge', geo('hh-ridge', () => new THREE.TorusGeometry(0.101, 0.012, 10, 36, Math.PI).rotateY(Math.PI / 2)), hat, 0, 0.29, -0.004, -0.14, 0, 0, 1, 0.98, 1.1);
  } else if (kind === 'cap') {
    const crown = matOnce('cap-crown', () => clay('#F6F1E8', { rough: 0.7 }));
    const visor = matOnce('cap-visor', () => clay(PAL.cobalt, { rough: 0.6 }));
    fixed('crown', geo('cp-crown', () => new THREE.SphereGeometry(0.118, 36, 16, 0, Math.PI * 2, 0, Math.PI / 2)), crown, 0, 0.284, -0.004, -0.12, 0, 0, 1, 0.7, 1.02);
    { const a = 1.05; fixed('visor', geo('cp-visor', () => new THREE.CylinderGeometry(0.1, 0.1, 0.012, 32, 1, false, -Math.PI / 2, Math.PI)), visor, Math.sin(a) * 0.075, 0.291, Math.cos(a) * 0.075 - 0.004, 0.06, a, 0.05, 1, 1, 0.85); }
    fixed('button', geo('cp-btn', () => new THREE.SphereGeometry(0.013, 12, 8)), visor, 0, 0.284 + 0.118 * 0.7, -0.014);
  } else if (kind === 'beanie') {
    const knit = matOnce('beanie', () => clay(PAL.aqua, { rough: 0.8, bump: 1.1 }));
    const pom = matOnce('pom', () => clay('#FFF6EA', { rough: 0.9, bump: 1.4 }));
    fixed('dome', geo('bn-dome', () => new THREE.SphereGeometry(0.126, 36, 16, 0, Math.PI * 2, 0, Math.PI / 2)), knit, 0, 0.262, 0, 0, 0, 0, 1, 0.96, 1);
    fixed('cuff', geo('bn-cuff', () => new THREE.TorusGeometry(0.122, 0.021, 12, 48).rotateX(Math.PI / 2)), knit, 0, 0.266, 0);
    fixed('pom', geo('bn-pom', () => new THREE.SphereGeometry(0.036, 20, 14)), pom, 0, 0.262 + 0.126 * 0.96 + 0.024, 0);
  } else if (kind === 'magnifier') {
    // floats at the agent's side; st.inspect 0..1 brings it in front of the +x eye (which grows: "magnified")
    const brass = matOnce('brass', () => new THREE.MeshPhysicalMaterial({ color: PAL.brass, roughness: 0.32, metalness: 0.65, clearcoat: 0.4, envMapIntensity: 1 }));
    const lens = matOnce('lens', () => new THREE.MeshPhysicalMaterial({ color: '#DDF1FF', roughness: 0.05, transparent: true, opacity: 0.22, clearcoat: 1, envMapIntensity: 1.5, depthWrite: false }));
    const wood = matOnce('wood', () => clay(PAL.wood, { rough: 0.55 }));
    const G = new THREE.Matrix4(), Ga = new THREE.Matrix4(), Gb = new THREE.Matrix4(), pa = new THREE.Vector3(), pb = new THREE.Vector3(), qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), sa = new THREE.Vector3(), sb = new THREE.Vector3();
    const frame = (st) => {
      const bob = Math.sin(st.t * 2.3 + st.seed) * 0.012;
      trs(Ga, 0.225, 0.205 + bob, 0.04, 0.1, -0.55, 0.0); trs(Gb, F.eyeX + 0.004, F.eyeY + 0.002, F.eyeZ + F.eyeR + 0.045, 0, 0.3, 0);
      Ga.decompose(pa, qa, sa); Gb.decompose(pb, qb, sb); const k = smooth(st.inspect);
      return G.compose(pa.lerp(pb, k), qa.slerp(qb, k), sa.setScalar(1 + 0.2 * k));
    };
    const ring = geo('mg-ring', () => new THREE.TorusGeometry(0.056, 0.0095, 12, 44));
    const disc = geo('mg-lens', () => new THREE.CylinderGeometry(0.056, 0.056, 0.004, 40).rotateX(Math.PI / 2));
    const handle = geo('mg-handle', () => new THREE.CapsuleGeometry(0.0125, 0.075, 6, 12));
    const neck = geo('mg-neck', () => new THREE.CylinderGeometry(0.0085, 0.0085, 0.022, 12));
    const L = (x, y, z, rz) => trs(new THREE.Matrix4(), x, y, z, 0, 0, rz);
    const Lh = L(0.068, -0.068, 0, Math.PI / 4), Ln = L(0.047, -0.047, 0, Math.PI / 4);
    P.push({ name: 'ring', geo: ring, mat: brass, cast: true, local: (st, m) => m.copy(frame(st)) });
    P.push({ name: 'lens', geo: disc, mat: lens, noAO: true, local: (st, m) => m.copy(frame(st)) });
    P.push({ name: 'neck', geo: neck, mat: brass, cast: true, local: (st, m) => m.multiplyMatrices(frame(st), Ln) });
    P.push({ name: 'handle', geo: handle, mat: wood, cast: true, local: (st, m) => m.multiplyMatrices(frame(st), Lh) });
  } else if (kind === 'clipboard') {
    const wood = matOnce('board', () => clay('#C48A5C', { rough: 0.6 }));
    const metal = matOnce('clip', () => new THREE.MeshPhysicalMaterial({ color: '#B9BCC2', roughness: 0.3, metalness: 0.8, envMapIntensity: 1 }));
    const paper = matOnce('clip-paper', () => new THREE.MeshStandardMaterial({ roughness: 0.85, map: canvasTex(256, 320).paint((g, w, h) => {
      g.fillStyle = PAL.paper; g.fillRect(0, 0, w, h); g.strokeStyle = '#C9BBAA'; g.lineWidth = 9; g.lineCap = 'round';
      for (let i = 0; i < 5; i++) { const y = 70 + i * 50; g.beginPath(); g.moveTo(64, y); g.lineTo(w - 40 - (i % 2) * 40, y); g.stroke(); }
      g.strokeStyle = PAL.check; g.lineWidth = 12; for (let i = 0; i < 3; i++) { const y = 70 + i * 50; g.beginPath(); g.moveTo(26, y - 2); g.lineTo(36, y + 8); g.lineTo(52, y - 12); g.stroke(); }
    }, 'clip') }));
    const G = new THREE.Matrix4();
    const frame = (st) => trs(G, -0.228, 0.2 + Math.sin(st.t * 2.1 + st.seed) * 0.011, 0.045, -0.12, 0.5, -0.06, 1, 1, 1, 'YXZ');
    const Lb = new THREE.Matrix4(), Lp = trs(new THREE.Matrix4(), 0, -0.006, 0.0075), Lc = trs(new THREE.Matrix4(), 0, 0.079, 0.009);
    P.push({ name: 'board', geo: geo('cb-board', () => rb(0.13, 0.17, 0.012, 0.006, 3)), mat: wood, cast: true, local: (st, m) => m.multiplyMatrices(frame(st), Lb) });
    P.push({ name: 'paper', geo: geo('cb-paper', () => new THREE.PlaneGeometry(0.108, 0.135)), mat: paper, noAO: true, local: (st, m) => m.multiplyMatrices(frame(st), Lp) });
    P.push({ name: 'clip', geo: geo('cb-clip', () => rb(0.052, 0.022, 0.016, 0.005, 3)), mat: metal, cast: true, local: (st, m) => m.multiplyMatrices(frame(st), Lc) });
  }
  return P;
}

// ── poses: crowd() is the one implementation; agent() is a crowd of one ─────
/**
 * crowd(specs, o): many agents drawn with instancing (one draw call per body part for the whole crowd).
 * specs: [{ role: 'lead'|'builder'|'reviewer'|'planner'|'tester'|'scout', color?, acc?, seed? }, …]
 * → Group with .n, .specs, .pose(i, P), .top(i) (head-top world pos + orientation, for carried things).
 * Call .pose for every agent every frame (unposed agents keep last frame's pose: not pure).
 */
export function crowd(specs, o = {}) {
  specs = specs.map((s, i) => ({ ...ROLES[s.role ?? 'builder'], ...s, seed: s.seed ?? i * 7.3 + 1 }));
  const n = specs.length, g = new THREE.Group();
  const entries = [];
  const mk = (p, count, map) => {
    const m = new THREE.InstancedMesh(p.geo, p.mat, count);
    m.frustumCulled = false; m.castShadow = !!p.cast; m.receiveShadow = !!p.receive && !p.shadow;
    m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    if (p.noAO || p.shadow) m.userData.noAO = true;
    if (p.shadow) m.renderOrder = 1;
    for (let k = 0; k < count; k++) m.setMatrixAt(k, _m.makeScale(0, 0, 0));
    if (p.color || p.shadow) {
      for (let i = 0; i < n; i++) {
        const k = map ? map[i] : i; if (k < 0) continue;
        const c = p.shadow ? col('#ffffff') : p.color === 'blush' ? mix(specs[i].color, '#FF5F86', 0.5).lerp(col('#ffffff'), 0.15) : col(specs[i].color);
        m.setColorAt(k, c);
      }
    }
    g.add(m); entries.push({ p, m, map });
  };
  for (const p of commonParts()) mk(p, n, null);
  for (const a of [...new Set(specs.map((s) => s.acc).filter(Boolean))]) {
    const map = new Int32Array(n).fill(-1); let c = 0;
    specs.forEach((s, i) => { if (s.acc === a) map[i] = c++; });
    for (const p of accParts(a)) mk(p, c, map);
  }
  g.n = n; g.specs = specs;

  const A = new THREE.Matrix4(), Ai = new THREE.Matrix4(), L = new THREE.Matrix4(), M = new THREE.Matrix4();
  const dirs = [new THREE.Vector3(), new THREE.Vector3()], tgt = new THREE.Vector3(), base = new THREE.Vector3();
  const tops = specs.map(() => ({ pos: new THREE.Vector3(), quat: new THREE.Quaternion() }));
  const qTilt = new THREE.Quaternion(), qYaw = new THREE.Quaternion(), qBow = new THREE.Quaternion(), qAll = new THREE.Quaternion(), axis = new THREE.Vector3();

  /**
   * pose(i, P) — P: {
   *   pos: [x,y,z] (feet), yaw (rad, 0 = facing +z), tilt: [dx, dz] lean of the top toward a world direction (rad = length),
   *   bow (forward lean, rad), sy (squash/stretch, volume kept; 1 = rest), scale (1), ground (y of the floor under it, default pos[1]),
   *   look: [x,y,z] | Vector3 world target for the pupils (null → straight ahead), t (seconds: blinks, bob, saccades),
   *   blink (0..1, default automatic), lid (0 open … 1 shut: focus ≈ 0.35, sleepy ≈ 0.6), happy (0..1 squint),
   *   smile (-1 frown … 1 big smile, default 0.55), open (0..1 open mouth), inspect (0..1 magnifier to the eye),
   *   wink (0..1 closes the agent's +x eye, the one on the viewer's left), hide }
   */
  g.pose = (i, P = {}) => {
    const s = specs[i], t = P.t ?? 0, sc = (P.scale ?? 1) * (P.hide ? 0 : 1);
    const pos = P.pos ?? [0, 0, 0], sy = P.sy ?? 1, sxz = 1 / Math.sqrt(Math.max(0.2, sy));
    const tilt = P.tilt ?? [0, 0], tl = Math.hypot(tilt[0], tilt[1]);
    if (tl > 1e-5) qTilt.setFromAxisAngle(axis.set(tilt[1] / tl, 0, -tilt[0] / tl), tl); else qTilt.identity();
    qYaw.setFromAxisAngle(Y, P.yaw ?? 0); qBow.setFromAxisAngle(axis.set(1, 0, 0), P.bow ?? 0);
    qAll.copy(qTilt).multiply(qYaw).multiply(qBow);
    A.compose(base.set(pos[0], pos[1], pos[2]), qAll, _s.set(sxz * sc, sy * sc, sxz * sc));
    tops[i].pos.set(0, BODY.h, 0).applyMatrix4(A); tops[i].quat.copy(qAll);
    // eyes
    const bl = P.blink ?? blink(t, s.seed);
    if (sc > 1e-4) Ai.copy(A).invert();
    for (let e = 0; e < 2; e++) {
      if (P.look && sc > 1e-4) { if (Array.isArray(P.look)) tgt.set(...P.look); else tgt.copy(P.look); tgt.applyMatrix4(Ai); }
      else tgt.set(0, F.eyeY, 2.5);
      tgt.applyMatrix4(EYE[e].inv);
      const d = dirs[e].copy(tgt).normalize();
      // saccades: tiny darts that change every ~0.6 s
      const k = Math.floor(t * 1.6 + s.seed * 0.37);
      d.x += (hash(k * 3.1 + s.seed) - 0.5) * 0.07; d.y += (hash(k * 5.7 + s.seed * 2) - 0.5) * 0.05; d.normalize();
      const ang = d.angleTo(Z); if (ang > 0.75) d.lerp(Z, 1 - 0.75 / ang).normalize();
    }
    const happy = P.happy ?? 0;
    const st = { t, seed: s.seed, dir: dirs, lidT: Math.max(bl, (P.lid ?? 0) + happy * 0.18), lidB: Math.max(happy, bl * 0.6), blinkK: bl, wink: P.wink ?? 0, smile: P.smile ?? 0.55, open: P.open ?? 0, inspect: P.inspect ?? 0, big: 1 + 0.26 * smooth(P.inspect ?? 0) };
    // contact blob: on the ground under the agent, smaller and lighter when airborne
    const air = Math.max(0, pos[1] - (P.ground ?? pos[1]));
    for (const { p, m, map } of entries) {
      const k = map ? map[i] : i; if (k < 0) continue;
      if (p.shadow) {
        const r = 0.42 * sc * (1 + air * 0.8) * (0.85 + 0.15 * sxz);
        M.compose(_v.set(pos[0], (P.ground ?? pos[1]) + 0.004, pos[2]), _q.identity(), _s.set(r, 1, r));
        m.setMatrixAt(k, M); m.setColorAt(k, _c.setRGB(clamp(0.62 - air * 1.4) * (sc > 0.01 ? 1 : 0), 0, 0)); m.instanceColor.needsUpdate = true;
      } else {
        if (sc < 1e-4) M.makeScale(0, 0, 0); else M.multiplyMatrices(A, p.local(st, L));
        m.setMatrixAt(k, M);
      }
      m.instanceMatrix.needsUpdate = true;
    }
    return g;
  };
  /** head-top of agent i after its last pose: { pos: Vector3 (world), quat: its tilt·yaw·bow } — to balance a card on it */
  g.top = (i) => tops[i];
  return g;
}
const _c = new THREE.Color();

/** agent(spec): one character (a crowd of one). .pose(P) / .top() — see crowd() for P. spec: { role, color?, acc?, seed? } */
export function agent(spec = {}) {
  const c = crowd([spec]);
  const pose = c.pose, top = c.top;
  c.pose = (P) => pose(0, P); c.top = () => top(0);
  c.spec = c.specs[0];
  return c;
}

// ── motion vocabulary (all pure functions of t) ─────────────────────────────
/** automatic blinks: 0..1, ~every 3 s at seeded times, 0.16 s each, sometimes a double blink */
export function blink(t, seed = 0, every = 3.1) {
  const k = Math.floor(t / every); let b = 0;
  for (const j of [k - 1, k]) {
    const tb = j * every + hash(seed * 7.31 + j * 1.17) * every * 0.75;
    for (const off of hash(seed + j * 3.3) > 0.8 ? [0, 0.26] : [0]) { const u = (t - tb - off) / 0.16; if (u > 0 && u < 1) b = Math.max(b, Math.sin(u * Math.PI)); }
  }
  return b;
}
/** idle breathing: { sy, tilt } — add to any pose so nobody is ever frozen */
export function idle(t, seed = 0) {
  return { sy: 1 + 0.016 * Math.sin(t * 2.5 + seed * 1.9), tilt: [0.022 * Math.sin(t * 0.9 + seed), 0.012 * Math.sin(t * 1.3 + seed * 2.1)] };
}
const v3 = (a) => (Array.isArray(a) ? a : [a.x, a.y, a.z]);
/**
 * hop(t, t0, from, to, o): one hop that leaves the ground at t0. Anticipation squash before, stretch in the air,
 * squash on landing with a damped spring after. o: { dur = 0.4, h = 0.14, antic = 0.12, squash = 0.2 }
 * → { pos: [x,y,z], sy, tilt: [dx,dz], air (0..1 while airborne), done }
 */
export function hop(t, t0, from, to, o = {}) {
  const dur = o.dur ?? 0.4, h = o.h ?? 0.14, an = o.antic ?? 0.12, sq = o.squash ?? 0.2;
  const a = v3(from), b = v3(to), dx = b[0] - a[0], dz = b[2] - a[2], dl = Math.hypot(dx, dz) || 1;
  const lean = (k) => [dx / dl * k, dz / dl * k];
  if (t < t0 - an) return { pos: a.slice(), sy: 1, tilt: [0, 0], air: 0, done: false };
  if (t < t0) { const u = (t - (t0 - an)) / an; return { pos: a.slice(), sy: 1 - sq * Math.sin(u * Math.PI / 2), tilt: lean(-0.06 * u), air: 0, done: false }; }
  if (t < t0 + dur) {
    const u = (t - t0) / dur, uh = lerp(u, smooth(u), 0.35);
    const y = lerp(a[1], b[1], u) + 4 * h * u * (1 - u);
    return { pos: [lerp(a[0], b[0], uh), y, lerp(a[2], b[2], uh)], sy: 1 + 0.17 * Math.pow(Math.abs(1 - 2 * u), 1.6), tilt: lean(0.16 * (1 - 2 * u)), air: 1, done: false };
  }
  const tau = t - t0 - dur, e = Math.exp(-tau * 7.5);
  return { pos: b.slice(), sy: 1 - sq * e * Math.cos(tau * 17), tilt: lean(-0.1 * e * Math.cos(tau * 12)), air: 0, done: tau > 0.5 };
}
/** hops(t, t0, from, to, n, o): n hops in a row from → to; o.gap = time between take-offs (default dur + 0.16) */
export function hops(t, t0, from, to, n = 2, o = {}) {
  const a = v3(from), b = v3(to), gap = o.gap ?? (o.dur ?? 0.4) + 0.16;
  const k = clamp(Math.floor((t - t0 + (o.antic ?? 0.12)) / gap), 0, n - 1);
  const p0 = a.map((v, j) => lerp(v, b[j], k / n)), p1 = a.map((v, j) => lerp(v, b[j], (k + 1) / n));
  return hop(t, t0 + k * gap, p0, p1, o);
}
/** drop(t, t0, to, o): falls in from above and lands at t0 (stretch while falling, big squash, settle). o: { h = 1.4, fall = 0.42, squash = 0.3 } */
export function drop(t, t0, to, o = {}) {
  const b = v3(to), hh = o.h ?? 1.4, fall = o.fall ?? 0.42, sq = o.squash ?? 0.3;
  if (t < t0 - fall) return { pos: [b[0], b[1] + hh, b[2]], sy: 1, tilt: [0, 0], vis: 0, air: 1 };
  if (t < t0) { const u = (t - (t0 - fall)) / fall; return { pos: [b[0], b[1] + hh * (1 - u * u), b[2]], sy: 1 + 0.22 * u, tilt: [0, 0], vis: 1, air: 1 }; }
  const tau = t - t0, e = Math.exp(-tau * 6.5);
  return { pos: b.slice(), sy: 1 - sq * e * Math.cos(tau * 15), tilt: [0, 0], vis: 1, air: 0 };
}
/** pop(t, t0, o): appears out of the floor — scale 0 → 1 with overshoot, a wobble of squash. → { scale, sy } */
export function pop(t, t0, o = {}) {
  const d = o.dur ?? 0.5; if (t < t0) return { scale: 0, sy: 1 };
  const u = clamp((t - t0) / d), tau = t - t0;
  return { scale: ease.back(u, 2.2), sy: 1 + 0.18 * Math.exp(-tau * 6) * Math.sin(tau * 16 + 0.6) };
}
/** wiggle(t, t0, dur): a quick happy shimmy (yaw and squash) for a moment of success. → { yaw, sy } */
export function wiggle(t, t0, dur = 0.6) {
  const u = prog(t, t0, dur); if (u <= 0 || u >= 1) return { yaw: 0, sy: 1 };
  const env = Math.sin(u * Math.PI);
  return { yaw: 0.28 * env * Math.sin(u * Math.PI * 6), sy: 1 + 0.06 * env * Math.sin(u * Math.PI * 8) };
}
/** yawTo(from, to): yaw that faces from → to on the floor (0 = +z) */
export const yawTo = (a, b) => { a = v3(a); b = v3(b); return Math.atan2(b[0] - a[0], b[2] - a[2]); };
/** shortest-path blend between two yaws */
export const yawMix = (a, b, k) => { let d = ((b - a + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI; return a + d * k; };

// ── props ───────────────────────────────────────────────────────────────────
/** decal(): an ink-only canvas print that sits on a face (lit like the clay under it) */
function decal(w, h, res, o = {}) {
  const pw = Math.round(w * res), ph = Math.round(h * res);
  const tex = canvasTex(pw, ph);
  const mtl = new THREE.MeshStandardMaterial({ map: tex, transparent: true, depthWrite: false, roughness: 0.75, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1, envMapIntensity: 0.4 });
  if (o.glow) { mtl.emissiveMap = tex; mtl.emissive = col('#ffffff'); mtl.emissiveIntensity = o.glow; }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mtl); m.userData.noAO = true; m.renderOrder = 2;
  m.tex = tex; m.pw = pw; m.ph = ph;
  return m;
}

/**
 * block({ w, h, d, r, color, res, draw }) — a chunky clay block with a printed front face (+z).
 * draw(g, pw, ph) paints ink on a transparent canvas the size of the face. → Group (origin at the floor, centre
 * of the footprint) with .paint(fn, key), .face, .top (y of its top surface).
 */
export function block(o = {}) {
  const w = o.w ?? 1.6, h = o.h ?? 0.55, d = o.d ?? 0.6, r = o.r ?? 0.07;
  const g = new THREE.Group();
  const m = new THREE.Mesh(rb(w, h, d, r, 6), o.mat ?? clay(o.color ?? PAL.clay, { bump: 0.35 }));
  m.position.y = h / 2; m.castShadow = true; m.receiveShadow = true; g.add(m);
  const face = decal(w - r * 1.4, h - r * 1.4, o.res ?? 1200, o);
  face.position.set(0, h / 2, d / 2 + 0.001); g.add(face);
  g.body = m; g.face = face; g.top = h; g.userData = { w, h, d };
  g.paint = (fn, key) => { face.tex.paint(fn, key); return g; };
  if (o.draw) g.paint(o.draw, 'init');
  return g;
}

/**
 * card({ w = 0.34, h = 0.23, d = 0.026, color, res = 1800, draw, back }) — a thick rounded clay card with printed text
 * on the front (+z) and optionally the back. Origin at its centre. → Group with .paint(fn, key), .paintBack(fn, key).
 * draw(g, pw, ph) paints ink on transparent canvas (the card colour shows through).
 */
export function card(o = {}) {
  const w = o.w ?? 0.34, h = o.h ?? 0.23, d = o.d ?? 0.026;
  const g = new THREE.Group();
  const m = new THREE.Mesh(slab(w, h, d, o.r ?? Math.min(w, h) * 0.14), o.mat ?? clay(o.color ?? PAL.paper, { bump: 0.25, sheen: 0.25 }));
  m.castShadow = true; m.receiveShadow = true; g.add(m);
  const front = decal(w * 0.92, h * 0.9, o.res ?? 1800, o); front.position.z = d / 2 + 0.0006; g.add(front);
  let back = null;
  if (o.back) { back = decal(w * 0.92, h * 0.9, o.res ?? 1800, o); back.position.z = -d / 2 - 0.0006; back.rotation.y = Math.PI; g.add(back); }
  g.body = m; g.front = front; g.back = back; g.userData = { w, h, d };
  g.paint = (fn, key) => { front.tex.paint(fn, key); return g; };
  g.paintBack = (fn, key) => { back?.tex.paint(fn, key); return g; };
  if (o.draw) g.paint(o.draw, 'init');
  if (o.back) g.paintBack(o.back, 'init');
  return g;
}

/** a roll of clay bent into a check mark (or a cross): chunky, rounded ends. size = width in metres */
function rollGeo(segs, r) {
  const parts = segs.map(([a, b]) => {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), len = A.distanceTo(B);
    const gg = new THREE.CapsuleGeometry(r, len, 8, 20);
    gg.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(Y, B.clone().sub(A).normalize()));
    gg.translate((A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2);
    return gg;
  });
  return mergeGeometries(parts);
}
export const CHECK_GEO = () => geo('check', () => rollGeo([[[-0.36, 0.02, 0], [-0.12, -0.22, 0]], [[-0.12, -0.22, 0], [0.38, 0.3, 0]]], 0.085));
export const CROSS_GEO = () => geo('cross', () => rollGeo([[[-0.27, -0.27, 0], [0.27, 0.27, 0]], [[-0.27, 0.27, 0], [0.27, -0.27, 0]]], 0.085));
/** check({ size = 0.2, color = PAL.check }) → Mesh (origin at its centre, facing +z) */
export function check(o = {}) { const m = new THREE.Mesh(CHECK_GEO(), clay(o.color ?? PAL.check, { bump: 0.3 })); m.scale.setScalar(o.size ?? 0.2); m.castShadow = true; return m; }
/** cross({ size = 0.2, color = PAL.fail }) → Mesh */
export function cross(o = {}) { const m = new THREE.Mesh(CROSS_GEO(), clay(o.color ?? PAL.fail, { bump: 0.3 })); m.scale.setScalar(o.size ?? 0.2); m.castShadow = true; return m; }

/**
 * blocks(n, { w, h, d, r, color }) — n identical clay blocks as one InstancedMesh (desks, steps, crates in a crowd).
 * → InstancedMesh with .place(i, x, y, z, ry = 0, s = 1) (y = floor under it; s = 0 hides)
 */
export function blocks(n, o = {}) {
  const w = o.w ?? 0.4, h = o.h ?? 0.2, d = o.d ?? 0.3;
  const gg = rb(w, h, d, o.r ?? 0.04, 4).translate(0, h / 2, 0);
  const m = new THREE.InstancedMesh(gg, o.mat ?? clay(o.color ?? PAL.clay, { bump: 0.35 }), n);
  m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false;
  m.place = (i, x, y, z, ry = 0, s = 1) => { m.setMatrixAt(i, trs(_m, x, y, z, 0, ry, 0, s, s, s)); m.instanceMatrix.needsUpdate = true; return m; };
  for (let i = 0; i < n; i++) m.place(i, 0, 0, 0, 0, 0);
  return m;
}
/** instanced(geoOrMesh, n, material) — any geometry as an InstancedMesh with .place(i, x, y, z, rx, ry, rz, s) */
export function instanced(gg, n, mtl) {
  const m = new THREE.InstancedMesh(gg, mtl, n); m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false;
  m.place = (i, x, y, z, rx = 0, ry = 0, rz = 0, s = 1) => { m.setMatrixAt(i, trs(_m, x, y, z, rx, ry, rz, s, s, s)); m.instanceMatrix.needsUpdate = true; return m; };
  for (let i = 0; i < n; i++) m.place(i, 0, 0, 0, 0, 0, 0, 0);
  return m;
}

/**
 * puffs(maxEvents, { balls = 6, color, r = 0.018 }) — little clay crumbs that burst along the floor when something lands.
 * → InstancedMesh with .pose(t, events): events = [{ t0, pos: [x,y,z], size = 1 }] (≤ maxEvents); call every frame.
 */
export function puffs(maxEvents, o = {}) {
  const nb = o.balls ?? 6, r = o.r ?? 0.018;
  const m = new THREE.InstancedMesh(geo('puff', () => new THREE.SphereGeometry(1, 14, 10)), clay(o.color ?? '#FFF4E6', { bump: 0.6 }), maxEvents * nb);
  m.castShadow = false; m.receiveShadow = true; m.frustumCulled = false;
  m.pose = (t, events = []) => {
    for (let e = 0; e < maxEvents; e++) {
      const ev = events[e], u = ev ? (t - ev.t0) / 0.5 : -1;
      for (let b = 0; b < nb; b++) {
        const k = e * nb + b;
        if (!ev || u <= 0 || u >= 1) { m.setMatrixAt(k, _m.makeScale(0, 0, 0)); continue; }
        const a = (b / nb) * Math.PI * 2 + e * 0.7 + hash(e * 9 + b) * 0.5, sz = ev.size ?? 1, eo = 1 - Math.pow(1 - u, 2.2);
        const rad = (0.12 + 0.2 * eo) * sz, y = ev.pos[1] + r + Math.sin(u * Math.PI) * 0.035 * sz;
        const sc = r * sz * (0.7 + 0.6 * hash(b * 3 + e)) * Math.sin(Math.min(1, u * 3) * Math.PI / 2) * (1 - u);
        m.setMatrixAt(k, trs(_m, ev.pos[0] + Math.cos(a) * rad, y, ev.pos[2] + Math.sin(a) * rad, 0, 0, 0, sc));
      }
    }
    m.instanceMatrix.needsUpdate = true; return m;
  };
  m.pose(0, []);
  return m;
}

/** carry(obj, who, t, o): balance obj on an agent's head (who = agent or { pos, quat } from crowd.top(i)); a lagging wobble */
export function carry(obj, who, t, o = {}) {
  const tp = who.top ? who.top() : who;
  obj.position.copy(tp.pos); obj.position.y += (o.lift ?? 0) + (o.h ?? 0) / 2;
  obj.quaternion.copy(tp.quat);
  obj.rotateY(o.yaw ?? 0);
  obj.rotateZ((o.wobble ?? 1) * 0.05 * Math.sin(t * 5.3 + (o.seed ?? 0)));
  return obj;
}
/** arc(t, t0, dur, a, b, h): eased position along a parabola a → b (things tossed from one agent to another). → [x,y,z] */
export function arc(t, t0, dur, a, b, h = 0.3) {
  a = v3(a); b = v3(b); const u = clamp((t - t0) / dur), e = ease.inOut(u);
  return [lerp(a[0], b[0], e), lerp(a[1], b[1], e) + 4 * h * e * (1 - e), lerp(a[2], b[2], e)];
}
/** setOpacity(obj, a): fade a whole prop (remembers each material's base opacity) */
export function setOpacity(obj, a) {
  obj.traverse((m) => { const mats = m.material ? (Array.isArray(m.material) ? m.material : [m.material]) : []; for (const mt of mats) { if (mt.userData.baseOpacity == null) { mt.userData.baseOpacity = mt.opacity; mt.userData.baseTransparent = mt.transparent; } mt.transparent = mt.userData.baseTransparent || a < 1; mt.opacity = mt.userData.baseOpacity * a; } });
  obj.visible = a > 0.002; return obj;
}

// ── printing on faces (2D canvas helpers for card/block draw callbacks) ─────
/** text(g, str, x, y, { size, weight, color, font: 'round'|'mono', align, maxW }) → width. Auto-shrinks to maxW. */
export function text(g, str, x, y, o = {}) {
  const f = o.font === 'mono' ? FONTS.mono : FONTS.round;
  let size = o.size ?? 40; const wt = o.weight ?? (o.font === 'mono' ? 600 : 700);
  g.font = `${wt} ${size}px ${f}`;
  if (o.maxW) { while (g.measureText(str).width > o.maxW && size > 10) { size -= 1; g.font = `${wt} ${size}px ${f}`; } }
  g.fillStyle = o.color ?? PAL.ink; g.textAlign = o.align ?? 'left'; g.textBaseline = o.baseline ?? 'alphabetic';
  try { g.letterSpacing = `${o.tracking ?? 0}px`; } catch { /**/ }
  g.fillText(str, x, y);
  const w = g.measureText(str).width;
  try { g.letterSpacing = '0px'; } catch { /**/ }
  return w;
}
/** wrap(g, str, maxW) → lines (uses g.font) */
export function wrap(g, str, maxW) {
  const out = []; let line = '';
  for (const w of String(str).split(' ')) { if (line && g.measureText(`${line} ${w}`).width > maxW) { out.push(line); line = w; } else line = line ? `${line} ${w}` : w; }
  if (line) out.push(line); return out;
}

// ── type over the picture (2D, after S.render) ──────────────────────────────
// Dark warm ink on the bright set; a soft cream halo keeps it legible over busy areas. Rounded sans for words,
// mono for anything that is a path, a command, a skill or repo name.
const halo = (g, b = 18) => { g.shadowColor = 'rgba(255,249,240,0.95)'; g.shadowBlur = b; g.shadowOffsetX = 0; g.shadowOffsetY = 0; };
function lines(g, str, maxW) { return wrap(g, str, maxW); }
/** caption: the line to keep, lower left, one at a time. kicker = small mono line above (colour = kickerColor) */
export function caption(ctx, str, { kicker = '', p = 1, alpha = 1, x = 120, y = H - 118, size = 54, width = 1150, color = PAL.ink, kickerColor = PAL.ink2 } = {}) {
  const a = smooth(p) * alpha; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; halo(ctx, 26);
  ctx.font = `700 ${size}px ${FONTS.round}`;
  const ls = lines(ctx, str, width), lh = size * 1.16, y0 = y - (ls.length - 1) * lh, dy = (1 - smooth(p)) * 18;
  if (kicker) { ctx.font = `600 26px ${FONTS.mono}`; ctx.fillStyle = kickerColor; try { ctx.letterSpacing = '2px'; } catch { /**/ } ctx.fillText(kicker, x + 2, y0 - size - 2 + dy); try { ctx.letterSpacing = '0px'; } catch { /**/ } }
  ctx.font = `700 ${size}px ${FONTS.round}`; ctx.fillStyle = color;
  for (let k = 0; k < 2; k++) ls.forEach((l, i) => ctx.fillText(l, x, y0 + i * lh + dy));   // twice: halo then crisp ink
  ctx.restore();
}
/** label: a tag pinned to a 3D point with a leader line; dot in the agent's colour. sub = second line (mono if subMono) */
export function label(ctx, set, at, str, { p = 1, alpha = 1, dx = 80, dy = -90, size = 34, color = PAL.ink, dot = PAL.ink, sub = '', subMono = false } = {}) {
  const a = smooth(p) * alpha; if (a <= 0) return;
  const s = set.project(at); if (s.behind) return;
  const tx = s.x + dx, ty = clamp(s.y + dy, 80 + size, H - 90 - (sub ? size * 1.1 : 0)), k = smooth(clamp(p * 1.6));
  ctx.save(); ctx.globalAlpha = a;
  ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(255,249,240,0.9)'; ctx.lineWidth = 7;
  const ex = lerp(s.x, tx, k), ey = lerp(s.y, ty + 12, k);
  ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(ex, ey); ctx.stroke();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(ex, ey); ctx.stroke();
  ctx.fillStyle = '#FFF9F0'; ctx.beginPath(); ctx.arc(s.x, s.y, 10, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = dot; ctx.beginPath(); ctx.arc(s.x, s.y, 6.5, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = a * smooth(clamp(p * 1.6 - 0.4));
  halo(ctx, 18); ctx.textBaseline = 'alphabetic';
  ctx.font = `700 ${size}px ${FONTS.round}`; const tw = ctx.measureText(str).width;
  ctx.font = `${subMono ? 500 : 600} ${Math.max(26, Math.round(size * 0.78))}px ${subMono ? FONTS.mono : FONTS.round}`; const sw = sub ? ctx.measureText(sub).width : 0;
  const bw = Math.max(tw, sw), right = dx >= 0;
  let fx = right ? tx + 12 : tx - 12 - bw; fx = clamp(fx, 80, W - 80 - bw);
  for (let i = 0; i < 2; i++) {
    ctx.textAlign = 'left'; ctx.font = `700 ${size}px ${FONTS.round}`; ctx.fillStyle = color; ctx.fillText(str, fx, ty);
    if (sub) { ctx.font = `${subMono ? 500 : 600} ${Math.max(26, Math.round(size * 0.78))}px ${subMono ? FONTS.mono : FONTS.round}`; ctx.fillStyle = PAL.ink2; ctx.fillText(sub, fx, ty + size * 1.08); }
  }
  ctx.restore();
}
/** title: big two-level title over the picture (segment openers). kicker mono, title rounded heavy */
export function title(ctx, kicker, str, { p = 1, alpha = 1, x = 120, y = 210, size = 92 } = {}) {
  const a = smooth(p) * alpha; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; halo(ctx, 26); ctx.textAlign = 'left';
  for (let i = 0; i < 2; i++) {
    ctx.font = `600 28px ${FONTS.mono}`; ctx.fillStyle = PAL.ink2; ctx.fillText(kicker, x + 3, y - size - 4);
    ctx.font = `800 ${size}px ${FONTS.round}`; ctx.fillStyle = PAL.ink; ctx.fillText(str, x, y + (1 - smooth(p)) * 18);
  }
  ctx.restore();
}
/** source tag, bottom right: where the thing on screen comes from */
export function source(ctx, str, { alpha = 1 } = {}) {
  if (alpha <= 0) return;
  ctx.save(); ctx.globalAlpha = alpha * 0.92; ctx.font = `500 22px ${FONTS.mono}`; ctx.textAlign = 'right'; ctx.fillStyle = PAL.ink2; halo(ctx, 12);
  ctx.fillText(str, W - 64, H - 50); ctx.fillText(str, W - 64, H - 50); ctx.restore();
}
/** the gitframe wordmark in crew ink (hook opening, end card) */
export function brand(ctx, { alpha = 1, x = 120, y = 110, size = 30 } = {}) {
  if (alpha <= 0) return;
  ctx.save(); ctx.globalAlpha = alpha; halo(ctx, 12); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = PAL.check; ctx.beginPath(); ctx.arc(x + size * 0.32, y - size * 0.34, size * 0.24, 0, Math.PI * 2); ctx.fill();
  ctx.font = `700 ${size}px ${FONTS.round}`; ctx.fillStyle = PAL.ink; ctx.fillText('gitframe', x + size * 0.8, y);
  ctx.restore();
}
/** endCard: the closing card of a crew video (last ~5 s of verdict): cream wash, owner/name, URL, licence, stars, commit */
export function endCard(ctx, meta, { p = 1, alpha = 1, dim = 0.88, line = '' } = {}) {
  const a = smooth(p) * alpha; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a * dim; ctx.fillStyle = PAL.fade; ctx.fillRect(0, 0, W, H);
  ctx.globalAlpha = a; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  const [owner, name] = meta.repo.split('/'), x = 160, dy = (1 - smooth(p)) * 20;
  ctx.font = `500 64px ${FONTS.mono}`; ctx.fillStyle = PAL.ink2; ctx.fillText(`${owner} / `, x, 400 + dy);
  const ow = ctx.measureText(`${owner} / `).width;
  ctx.font = `700 64px ${FONTS.mono}`; ctx.fillStyle = PAL.ink; ctx.fillText(name, x + ow, 400 + dy);
  if (line) { ctx.font = `600 42px ${FONTS.round}`; ctx.fillStyle = PAL.ink; ctx.fillText(line, x, 482 + dy); }
  ctx.font = `600 30px ${FONTS.mono}`; ctx.fillStyle = PAL.cobalt; ctx.fillText(meta.url.replace(/^https?:\/\//, ''), x, 570 + dy);
  const d = new Date(meta.checked + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  ctx.font = `500 26px ${FONTS.mono}`; ctx.fillStyle = PAL.ink2;
  ctx.fillText(`${meta.license} · ★ ${Number(meta.stars).toLocaleString('en-US')} as of ${d} · commit ${meta.commit.sha.slice(0, 7)}`, x, 625 + dy);
  ctx.restore();
  brand(ctx, { alpha: a, x: 160, y: H - 150, size: 34 });
  ctx.save(); ctx.globalAlpha = a * 0.85; ctx.font = `500 24px ${FONTS.round}`; ctx.fillStyle = PAL.ink2; ctx.fillText('explained in a short film · frame everything', 160 + 34 * 0.8, H - 108); ctx.restore();
}
/** last call of draw(): a warm soft vignette and dips to cream (not black) at the segment edges */
export function finish(ctx, t, { dur = 0, fadeIn = 0.4, fadeOut = 0.4, vignette = 0.16, color = PAL.fade } = {}) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = ctx.createRadialGradient(W / 2, H * 0.48, H * 0.42, W / 2, H * 0.48, H * 1.05);
  g.addColorStop(0, 'rgba(120,80,50,0)'); g.addColorStop(1, `rgba(120,80,50,${vignette})`);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const k = Math.max(fadeIn ? 1 - smooth(prog(t, 0, fadeIn)) : 0, fadeOut && dur ? smooth(prog(t, dur - fadeOut, fadeOut)) : 0);
  if (k > 0) { ctx.globalAlpha = k; ctx.fillStyle = color; ctx.fillRect(0, 0, W, H); }
  ctx.restore();
}
/** dip(t, t0) + wash(ctx, k): a dip to cream inside a segment (a soft cut) */
export const dip = (t, t0, half = 0.3) => clamp(1 - Math.abs(t - t0) / half);
export function wash(ctx, k, color = PAL.fade) { if (k <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = smooth(k); ctx.fillStyle = color; ctx.fillRect(0, 0, W, H); ctx.restore(); }
