// superpowers · shared set pieces. Every segment builds the recurring objects from here so they look the same
// across cuts. Geometry from D.pos, colours from D.colors (_data.js). Each builder returns a Group with small
// setters you drive from t every frame (draw stays a pure function of t). Builders do NOT add themselves to the
// scene: S.root.add(piece). Existing exports are stable: fix bugs, don't restyle; append new builders at the end.
//
//   import { corridor, shelf, rack, agentLight, subagentLight, stageDisplay, screen, COL, POS } from './_set.js';
//
// API
//   COL, POS                         D.colors / D.pos
//   gate(i, o)                       one glass gate of the corridor (D.gates[i]) at POS.corridor.z[i]:
//                                      .hold(k)   amber light bar, 0 = unlit rod, 1 = held for your approval
//                                      .pass(p)   0..1: bar turns green (p 0–0.35), then slides up under the lintel
//                                      .lit(k)    lintel face brightness (default 1) · .show(a) whole gate opacity
//                                      .build(p)  posts grow from the floor (0 = nothing, 1 = full) · .lintelShow(a)
//                                      .lintel (K.glass, 0.8 × 0.16, skill name in mono) · .center() world point of
//                                      the opening at bar height · .barWorld() current bar centre · .skill · .z
//   corridor(o)                      the five gates + entrance plate: .gates[5] .entrance .hold(i,k) .pass(i,p)
//                                      .lit(i,k) .holdAll(k) .show(a) .build(p) (staggered front to back)
//   entrance(o)                      SessionStart floor plate at POS.entrance (text 'hooks/session-start' facing a
//                                      +z camera): .lit(k, color = green) .show(a)
//   skillFace(skill)                 2D painter: name (mono, 1–2 lines) + description (sans) + path
//   shelf(o)                         the 15 skill cards (D.skills order): .cards .workflow (indices in D.gates order)
//                                      .byName(n) .pose(i, p, o) (K.fan pose on POS.shelf, + 1.2 cm/card inset so
//                                      neighbours don't intersect) .fan(p) .glowAll(k, a)
//   agentLight(o) / subagentLight(o) white r 0.035 / violet r 0.025 orb with halo:
//                                      .place(x,y,z | [x,y,z]) .along(z) (x = corridor, y = POS.agent.y) .show(a) .pulse(k)
//   artefactFace(key, o)             2D painter for an artefact card ('design' | 'plan' | 'ledger' | 'commits')
//   rack(o)                          stepped plinth at POS.rack, four artefact cards (start hidden):
//                                      .reveal(k, p) card k drops into its slot · .lit(k, kk, color = green) edge glow
//                                      .show(a) · .commits(n) commit nodes on the commits card · .card(key) .cards .slot(k)
//   tileInk(t, text, o)              repaint a K.tile (ink, fill, strike)
//   requestTile(text, o)             blue tile (your words)
//   testTile(text, o)                .state(k) 0 = red failing → 1 = green passing
//   codeTile(text, o)                red tile (problem's rushed code)
//   repoTree(o)                      "your repo" card at POS.repoTree: .files(paths, { hl, reveal, dim, title, tag })
//   stageDisplay(o)                  K.display at POS.display (screen starts dark: d.screenMat.color.setScalar(0))
//   screen(g, w, h, { title, tag })  window chrome on the display canvas; tag = neutral pill ('example'); → content rect
//   pill(g, xRight, yTop, text, o)   neutral grey pill (for 'example' on cards)
//   repoCard(meta) / hookCard(line)  hook's repo card (POS.repoCard) and the hooks/session-start card (POS.hookCard)
//   heap(o)                          problem's red code-tile heap (deterministic): .tiles (each .userData.slot/yaw)
//                                      .settle(a) all at rest · .dimAll(k) (problem ends at .settle(1).dimAll(0.4)) · HEAP
//   quoteCard(o)                     skills/brainstorming/SKILL.md card at POS.quoteCard; front = quote (lines 8–11),
//                                      back (rotate y by π) = frontmatter (lines 1–4): .quote(p, hi) reveal 0..1 and
//                                      'usually thinner than it feels' highlight 0..1
//   WIDE                             a camera key that holds the corridor, rack, entrance and display
//   QUOTE_SHOT                       problem's last frame = idea's first: the quote card on its normal, heap below
import * as K from '/engine/gitkit.js';
import { D } from './_data.js';
const { THREE, UI, PAL, FONTS } = K;

export const COL = D.colors;
export const POS = D.pos;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const arr = (p) => (Array.isArray(p) ? p : p.isVector3 ? [p.x, p.y, p.z] : [p, 0, 0]);

// ── small utilities ─────────────────────────────────────────────────────────
const TEX = {};
/** soft white glow textures, cached: 'round' | 'rect' | 'bar' */
function glowTex(kind = 'round') {
  if (TEX[kind]) return TEX[kind];
  const w = kind === 'bar' ? 512 : 256, h = kind === 'bar' ? 128 : kind === 'rect' ? 128 : 256;
  TEX[kind] = K.canvasTex(w, h).paint((g) => {
    if (kind === 'round') {
      const r = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.18, 'rgba(255,255,255,0.5)'); r.addColorStop(0.5, 'rgba(255,255,255,0.1)'); r.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = r; g.fillRect(0, 0, w, h);
    } else {
      g.filter = `blur(${Math.round(h * (kind === 'bar' ? 0.16 : 0.12))}px)`; g.fillStyle = '#fff';
      if (kind === 'bar') { UI.rrect(g, w * 0.1, h * 0.42, w * 0.8, h * 0.16, h * 0.08); g.fill(); }
      else { UI.rrect(g, w * 0.16, h * 0.22, w * 0.68, h * 0.56, h * 0.14); g.fill(); }
    }
  }, `glow-${kind}`);
  return TEX[kind];
}
const additive = (map, color) => new THREE.MeshBasicMaterial({ map, color, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending });
/** shrink a font until text fits maxW; sets g.font and returns the size */
function fit(g, text, maxW, size, min = 18, weight = 600, fam = FONTS.mono) {
  let s = size; g.font = `${weight} ${s}px ${fam}`;
  while (s > min && g.measureText(text).width > maxW) { s -= 1; g.font = `${weight} ${s}px ${fam}`; }
  return s;
}
/** split a kebab-case name after hyphens into ≤ maxLines lines that fit maxW at the largest size ≥ min */
function splitName(g, name, maxW, size, min, maxLines = 2, weight = 600) {
  for (let s = size; s >= min; s -= 1) {
    g.font = `${weight} ${s}px ${FONTS.mono}`;
    const parts = name.split(/(?<=-)/), lines = []; let line = '';
    for (const p of parts) { if (line && g.measureText(line + p).width > maxW) { lines.push(line); line = p; } else line += p; }
    lines.push(line);
    if (lines.length <= maxLines && lines.every((l) => g.measureText(l).width <= maxW)) return { s, lines };
  }
  g.font = `${weight} ${min}px ${FONTS.mono}`; return { s: min, lines: [name] };
}
/** neutral grey pill, right edge at xr, top at y (for 'example': amber and red carry meaning in this video) */
export function pill(g, xr, y, text, { size = 30, ink = PAL.text } = {}) {
  g.save(); g.font = `600 ${size}px ${FONTS.sans}`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const ph = size * 1.45, tw = g.measureText(text).width + size * 1.1, bx = xr - tw;
  UI.rrect(g, bx, y, tw, ph, ph / 2); g.fillStyle = 'rgba(232,237,242,0.08)'; g.fill();
  g.strokeStyle = 'rgba(200,210,220,0.7)'; g.lineWidth = Math.max(2, size * 0.07); g.stroke();
  g.fillStyle = ink; g.fillText(text, bx + tw / 2, y + ph / 2 + 1);
  g.restore(); return tw;
}
const glassMat = (o = {}) => new THREE.MeshPhysicalMaterial({ color: o.color ?? '#9db3c8', roughness: 0.1, metalness: 0.05, transparent: true, opacity: o.opacity ?? 0.5, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.8, emissive: '#000000', depthWrite: o.depthWrite ?? true });
const _c = new THREE.Color();

// ── the gate corridor ───────────────────────────────────────────────────────
function lintelFace(i) {
  const skill = D.gates[i].skill;
  return (g, w, h) => {
    UI.glassFace(g, w, h, { r: 24, fill: 'rgba(9,12,17,1)' });
    g.textBaseline = 'middle'; g.textAlign = 'left';
    const num = String(i + 1), mx = h * 0.3;
    g.font = `500 ${Math.round(h * 0.3)}px ${FONTS.mono}`; g.fillStyle = PAL.faint; g.fillText(num, mx, h / 2 + 2);
    const x0 = mx + g.measureText(num).width + h * 0.22;
    fit(g, skill, w - x0 - mx, Math.round(h * 0.36), 20, 600, FONTS.mono);
    g.fillStyle = PAL.text; g.fillText(skill, x0, h / 2 + 2);
  };
}
/** one gate (see header) */
export function gate(i, o = {}) {
  const P = POS.gate, G = new THREE.Group(), skill = D.gates[i].skill;
  G.position.set(POS.corridor.x, 0, POS.corridor.z[i]);
  const half = P.opening / 2 + P.post / 2;
  const postM = glassMat({ opacity: 0.5 });
  const postGeo = K.rb(P.post, P.postH, P.post, 0.006);
  const posts = [-1, 1].map((s) => K.add(G, postGeo, postM, s * half, P.postH / 2, 0, { receive: false }));
  // a thin bright edge on the inner face of each post (catches the eye like real glass edges)
  const edgeM = new THREE.MeshBasicMaterial({ color: '#cfe0f0', transparent: true, opacity: 0.35, toneMapped: false });
  const edges = [-1, 1].map((s) => K.add(G, new THREE.BoxGeometry(0.003, P.postH * 0.98, 0.003), edgeM, s * (P.opening / 2 + 0.002), P.postH / 2, P.post / 2, { cast: false, receive: false }));
  const baseM = K.mat('#1a1f26', { rough: 0.45, metal: 0.6 });
  const base = K.add(G, K.rb(P.base[0], P.base[1], P.base[2], 0.006), baseM, 0, P.base[1] / 2, 0);
  const lintel = K.glass({ w: P.lintel[0], h: P.lintel[1], d: 0.03, res: o.res ?? 1600, solid: true, draw: lintelFace(i) });
  lintel.position.set(0, P.lintelY, 0); G.add(lintel);
  // the light bar (core + collars ride together) and its glow
  const bar = new THREE.Group(); bar.position.y = P.barY; G.add(bar);
  const coreM = new THREE.MeshBasicMaterial({ color: '#2a3038', toneMapped: false, transparent: true });
  const core = K.add(bar, new THREE.BoxGeometry(P.opening, 0.014, 0.014), coreM, 0, 0, 0, { cast: false, receive: false });
  const colM = K.mat('#2b3038', { rough: 0.35, metal: 0.85 });
  [-1, 1].forEach((s) => K.add(bar, K.rb(P.post + 0.016, 0.026, P.post + 0.016, 0.005), colM, s * half, 0, 0, { cast: false }));
  const haloM = additive(glowTex('bar'), '#ffffff');
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(P.opening + 0.2, 0.13), haloM); halo.position.z = 0.012; halo.renderOrder = 4; bar.add(halo);
  const poolM = additive(glowTex('rect'), '#ffffff');
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(P.opening + 0.5, 0.55), poolM); pool.rotation.x = -Math.PI / 2; pool.position.y = 0.003; pool.renderOrder = 1; G.add(pool);
  const amber = new THREE.Color(COL.amber), green = new THREE.Color(COL.green), off = new THREE.Color('#2a3038');
  const st = { a: 1, hold: 0, pass: 0, lit: 1, build: 1, lin: 1 };
  const yTop = P.lintelY - P.lintel[1] / 2 - 0.05;
  const apply = () => {
    const a = st.a, b = K.clamp(st.build);
    const pc = K.smooth(K.clamp(st.pass / 0.35)), ps = K.ease.inOut(K.clamp((st.pass - 0.25) / 0.75));
    const k = Math.max(K.clamp(st.hold), st.pass > 0 ? 1 : 0);
    const col = _c.copy(amber).lerp(green, pc);
    coreM.color.copy(off).lerp(col.clone().multiplyScalar(2.2), k); coreM.opacity = a * (b > 0.98 ? 1 : 0);
    haloM.color.copy(col); haloM.opacity = 0.55 * k * a * (b > 0.98 ? 1 : 0);
    poolM.color.copy(col); poolM.opacity = 0.3 * k * a * (b > 0.98 ? 1 : 0);
    bar.position.y = K.lerp(P.barY, yTop, ps); bar.visible = a * (b > 0.98 ? 1 : 0) > 0.002;
    postM.opacity = 0.5 * a; edgeM.opacity = 0.35 * a;
    posts.forEach((m) => { m.scale.y = Math.max(0.001, b); m.position.y = P.postH * b / 2; m.visible = a * b > 0.002; });
    edges.forEach((m) => { m.scale.y = Math.max(0.001, b); m.position.y = P.postH * b / 2; m.visible = a * b > 0.002; });
    baseM.transparent = a < 0.999; baseM.opacity = a * K.smooth(b * 3); base.visible = a * b > 0.002;
    colM.transparent = a < 0.999; colM.opacity = a;
    lintel.glow(st.lit, a * st.lin);
    lintel.body.emissive.copy(col); lintel.body.emissiveIntensity = 0.55 * k * a;
    G.visible = a > 0.002;
  };
  G.hold = (k) => { st.hold = Math.max(0, k); apply(); return G; };
  G.pass = (p) => { st.pass = K.clamp(p); apply(); return G; };
  G.lit = (k) => { st.lit = Math.max(0, k); apply(); return G; };
  G.show = (a) => { st.a = K.clamp(a); apply(); return G; };
  G.build = (p) => { st.build = K.clamp(p); apply(); return G; };
  G.lintelShow = (a) => { st.lin = K.clamp(a); apply(); return G; };
  G.center = () => G.localToWorld(V(0, P.barY, 0));
  G.barWorld = () => { G.updateMatrixWorld(true); return bar.getWorldPosition(V(0, 0, 0)); };
  G.lintel = lintel; G.skill = skill; G.z = POS.corridor.z[i]; G.index = i;
  apply();
  return G;
}

/** the SessionStart hook as a thin glass floor plate before gate 1 */
export function entrance(o = {}) {
  const E = POS.entrance, G = new THREE.Group(), [w, h, d] = E.size;
  G.position.set(...E.at);
  const slabM = glassMat({ opacity: 0.45, color: '#8fa6bc' });
  K.add(G, K.rb(w, h, d, 0.005), slabM, 0, 0, 0, { cast: false });
  const res = o.res ?? 1600;
  const tex = K.canvasTex(Math.round(w * res), Math.round(d * res)).paint((g, cw, ch) => {
    UI.rrect(g, 0, 0, cw, ch, 36); g.fillStyle = 'rgba(9,12,17,0.94)'; g.fill();
    g.strokeStyle = 'rgba(200,220,240,0.25)'; g.lineWidth = 4; UI.rrect(g, 3, 3, cw - 6, ch - 6, 34); g.stroke();
    g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    fit(g, 'hooks/session-start', cw * 0.84, 120, 40, 600, FONTS.mono); g.fillStyle = PAL.text; g.fillText('hooks/session-start', cw / 2, ch * 0.5);
    fit(g, 'SessionStart · startup|clear|compact', cw * 0.8, 58, 26, 500, FONTS.mono); g.fillStyle = PAL.dim; g.fillText('SessionStart · startup|clear|compact', cw / 2, ch * 0.74);
  }, 'entrance');
  const fm = new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, depthWrite: false });
  const top = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.97, d * 0.95), fm); top.rotation.x = -Math.PI / 2; top.position.y = h / 2 + 0.0008; top.renderOrder = 2; G.add(top);
  const poolM = additive(glowTex('rect'), COL.green);
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.6, d + 0.5), poolM); pool.rotation.x = -Math.PI / 2; pool.position.y = -E.at[1] + 0.002; pool.renderOrder = 1; G.add(pool);
  const st = { a: 1, k: 0, color: COL.green };
  const apply = () => {
    slabM.opacity = 0.45 * st.a; slabM.emissive.set(st.color); slabM.emissiveIntensity = 0.9 * st.k;
    poolM.color.set(st.color); poolM.opacity = 0.42 * st.k * st.a;
    fm.opacity = st.a; fm.color.setScalar(0.8 + 0.35 * st.k);
    G.visible = st.a > 0.002;
  };
  G.lit = (k, color = COL.green) => { st.k = Math.max(0, k); st.color = color; apply(); return G; };
  G.show = (a) => { st.a = K.clamp(a); apply(); return G; };
  G.face = top;
  apply();
  return G;
}

/** five gates + entrance (see header). o = { entrance: false } to skip the plate */
export function corridor(o = {}) {
  const G = new THREE.Group();
  G.gates = D.gates.map((_, i) => { const g = gate(i, o); G.add(g); return g; });
  if (o.entrance !== false) { G.entrance = entrance(o); G.add(G.entrance); }
  G.hold = (i, k) => { G.gates[i].hold(k); return G; };
  G.pass = (i, p) => { G.gates[i].pass(p); return G; };
  G.lit = (i, k) => { G.gates[i].lit(k); return G; };
  G.holdAll = (k) => { G.gates.forEach((g) => g.hold(k)); return G; };
  G.show = (a) => { G.gates.forEach((g) => g.show(a)); if (G.entrance) G.entrance.show(a); return G; };
  G.build = (p, stagger = 0.5) => { const n = G.gates.length; G.gates.forEach((g, i) => g.build(K.ease.inOut(K.clamp(p * (1 + stagger) - stagger * i / (n - 1))))); return G; };
  return G;
}

// ── the skills shelf ────────────────────────────────────────────────────────
/** face of a skill card: real name (mono, wraps at hyphens), real description (sans), path at the foot */
export function skillFace(skill, o = {}) {
  return (g, w, h) => {
    UI.glassFace(g, w, h, { r: 26, fill: o.fill ?? 'rgba(9,12,17,0.97)' });
    const m = Math.round(w * 0.075), maxW = w - 2 * m;
    g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    const { s, lines } = splitName(g, skill.name, maxW, Math.round(w * 0.105), Math.round(w * 0.06));
    g.fillStyle = PAL.text; let y = m + s;
    lines.forEach((l, i) => g.fillText(l, m, y + i * s * 1.12));
    y += (lines.length - 1) * s * 1.12 + s * 0.55;
    g.fillStyle = PAL.line; g.fillRect(m, y, maxW, 3); y += s * 0.45;
    const foot = Math.round(w * 0.036), bottom = h - m - foot * 1.6;
    let ds = Math.round(w * 0.058), rows;
    for (; ds >= 20; ds -= 1) { g.font = `400 ${ds}px ${FONTS.sans}`; rows = UI.wrap(g, skill.description, maxW); if (y + rows.length * ds * 1.32 + ds * 0.3 <= bottom) break; }
    g.fillStyle = '#c3ccd5'; rows.forEach((r, i) => g.fillText(r, m, y + ds * 1.05 + i * ds * 1.32));
    g.font = `500 ${foot}px ${FONTS.mono}`; g.fillStyle = PAL.faint; fit(g, skill.path, maxW, foot, 14, 500, FONTS.mono); g.fillText(skill.path, m, h - m * 0.8);
  };
}
/** the 15 skill cards (see header). Start fanned (p = 1). */
export function shelf(o = {}) {
  const G = new THREE.Group(), [cw, ch] = POS.shelf.card;
  G.cards = D.skills.map((sk, i) => {
    const c = K.glass({ w: cw, h: ch, d: 0.022, res: o.res ?? 1800, solid: true, draw: skillFace(sk) });
    c.userData.skill = sk; c.userData.i = i; G.add(c); return c;
  });
  G.workflow = D.gates.map((gt) => D.skills.findIndex((s) => s.name === gt.skill));
  G.byName = (n) => G.cards[D.skills.findIndex((s) => s.name === n)];
  // adjacent cards on the arc overlap ~7 cm and would intersect (the left neighbour clips each card's name):
  // each card sits `inset` metres nearer the arc centre than its left neighbour (symmetric about the middle card)
  const C = POS.shelf.center, n = G.cards.length;
  G.pose = (i, p, o2 = {}) => {
    const f = K.fan(i, n, p, { ...POS.shelf, ...o2 }), d = (i - (n - 1) / 2) * (o2.inset ?? 0.012) * f.p;
    const dx = (o2.center ?? C)[0] - f.pos.x, dz = (o2.center ?? C)[2] - f.pos.z, L = Math.hypot(dx, dz) || 1;
    f.pos.x += dx / L * d; f.pos.z += dz / L * d; return f;
  };
  G.fan = (p, o2 = {}) => { G.cards.forEach((c, i) => { const f = G.pose(i, p, o2); c.position.copy(f.pos); c.rotation.set(0, f.ry, 0); c.userData.f = f; }); return G; };
  G.glowAll = (k = 1, a = 1) => { G.cards.forEach((c) => c.glow(k, a)); return G; };
  G.fan(1);
  return G;
}

// ── agent and subagent lights ───────────────────────────────────────────────
function orb(color, r, o = {}) {
  const G = new THREE.Group();
  const base = new THREE.Color(color).multiplyScalar(o.gain ?? 1.7);
  const cm = new THREE.MeshBasicMaterial({ color: base.clone(), toneMapped: false, transparent: true });
  const core = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), cm); G.add(core);
  const hm = new THREE.SpriteMaterial({ map: glowTex('round'), color, transparent: true, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending });
  const halo = new THREE.Sprite(hm); halo.renderOrder = 6; G.add(halo);
  const st = { a: 1, k: 0 };
  const apply = () => {
    cm.opacity = st.a; cm.color.copy(base).multiplyScalar(1 + 0.5 * st.k);
    hm.opacity = (0.6 + 0.3 * st.k) * st.a; halo.scale.setScalar(r * (o.halo ?? 6) * (1 + 0.5 * st.k));
    G.visible = st.a > 0.002;
  };
  G.place = (x, y, z) => { const p = y == null ? arr(x) : [x, y, z]; G.position.set(p[0], p[1], p[2]); return G; };
  G.show = (a) => { st.a = K.clamp(a); apply(); return G; };
  G.pulse = (k) => { st.k = Math.max(0, k); apply(); return G; };
  G.core = core; G.halo = halo;
  apply();
  return G;
}
/** the agent: white orb r 0.035; .along(z) puts it on the corridor axis at bar height */
export function agentLight(o = {}) {
  const G = orb(COL.white, POS.agent.r, o);
  G.along = (z, dy = 0) => G.place(POS.corridor.x, POS.agent.y + dy, z);
  G.along(POS.entrance.at[2]);
  return G;
}
/** a fresh subagent: violet orb r 0.025 */
export function subagentLight(o = {}) { return orb(COL.violet, POS.subagent.r, { gain: 1.9, ...o }); }

// ── the artefact rack ───────────────────────────────────────────────────────
const ART = { design: 'design doc', plan: 'plan', ledger: 'ledger', commits: 'commits' };
export const RACK_KEYS = ['design', 'plan', 'ledger', 'commits'];
function bars(g, x, y, w, n, { lh = 34, bh = 12, color = PAL.dim, alpha = 0.5, seed = 1 } = {}) {
  const r = K.rnd(seed);
  for (let i = 0; i < n; i++) { g.globalAlpha = alpha; g.fillStyle = color; UI.rrect(g, x + (r() > 0.75 ? 26 : 0), y + i * lh, w * (0.5 + r() * 0.45), bh, bh / 2); g.fill(); }
  g.globalAlpha = 1;
}
/** face of an artefact card. Top strip (the part that shows above the card in front): the name in big sans.
 *  Then the real path pattern (D.artefacts), then real content (plan steps, ledger formats) or abstract lines. */
export function artefactFace(key, { commits = 4 } = {}) {
  const A = D.artefacts.find((a) => a.key === key);
  return (g, w, h) => {
    UI.glassFace(g, w, h, { r: 26, fill: 'rgba(9,12,17,1)' });
    const m = 42; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    g.font = `700 54px ${FONTS.sans}`; g.fillStyle = PAL.text; g.fillText(ART[key], m, 74);
    g.fillStyle = PAL.line; g.fillRect(m, 100, w - 2 * m, 3);
    let y = 146;
    if (key === 'commits') {
      g.font = `400 30px ${FONTS.sans}`; g.fillStyle = '#c3ccd5';
      UI.wrap(g, A.pattern, w - 2 * m).forEach((l) => { g.fillText(l, m, y); y += 40; });
      y += 18;
      const x0 = m + 16, n = Math.max(0, Math.min(6, commits));
      if (n > 1) { g.fillStyle = PAL.faint; g.fillRect(x0 - 2, y + 14, 4, (n - 1) * 52); }
      for (let i = 0; i < n; i++) { const yy = y + 14 + i * 52; g.fillStyle = COL.green; g.beginPath(); g.arc(x0, yy, 12, 0, Math.PI * 2); g.fill(); bars(g, x0 + 34, yy - 6, w - x0 - 34 - m, 1, { seed: 70 + i, alpha: 0.55 }); }
    } else {
      const parts = A.pattern.split('/'), file = parts.pop(), dir = parts.join('/') + '/';
      fit(g, dir, w - 2 * m, 32, 20, 500, FONTS.mono); g.fillStyle = PAL.dim; g.fillText(dir, m, y);
      fit(g, file, w - 2 * m, 32, 20, 600, FONTS.mono); g.fillStyle = PAL.text; g.fillText(file, m, y + 42);
      y += 92;
      if (key === 'plan') {
        g.font = `400 27px ${FONTS.sans}`;
        D.planSteps.forEach((s, i) => { const yy = y + i * 40; g.strokeStyle = 'rgba(200,210,220,0.6)'; g.lineWidth = 2.5; UI.rrect(g, m, yy - 21, 22, 22, 4); g.stroke(); g.fillStyle = '#c3ccd5'; g.fillText(s, m + 36, yy); });
      } else if (key === 'ledger') {
        g.font = `400 23px ${FONTS.mono}`; g.fillStyle = '#c3ccd5';
        [D.ledger.first, D.ledger.ruling, D.ledger.complete].forEach((ln) => UI.wrap(g, ln, w - 2 * m).forEach((l) => { if (y < h - 70) { g.fillText(l, m, y); y += 32; } }));
      } else bars(g, m, y - 14, w - 2 * m, 5, { seed: 11 });
      g.font = `500 22px ${FONTS.sans}`; g.fillStyle = PAL.faint; g.fillText(A.kept, m, h - 30);
    }
  };
}
/** the stepped rack (see header). Cards start hidden: .reveal(k, 1) seats card k. */
export function rack(o = {}) {
  const R = POS.rack, G = new THREE.Group(), [cw, ch] = R.card;
  const base = new THREE.Group(); base.position.set(...R.at); base.rotation.y = R.ry; G.add(base);
  const [pw, ph, pd] = R.plinth;
  const plM = K.mat('#14181e', { rough: 0.72 });
  K.add(base, K.rb(pw, ph, pd, 0.02), plM, 0, ph / 2, 0);
  const stepM = K.mat('#1b2028', { rough: 0.6, metal: 0.2 });
  const lines = [], cards = [];
  R.slots.forEach((s, k) => {
    const bottom = s[1] - ch / 2 - 0.004, hs = bottom - ph;
    const step = new THREE.Group(); step.position.set(s[0], 0, s[2]); step.rotation.y = R.ry; G.add(step);
    if (hs > 0.004) K.add(step, K.rb(cw * 0.86, hs, 0.07, 0.006), stepM, 0, ph + hs / 2, 0);
    const lm = new THREE.MeshBasicMaterial({ color: COL.green, transparent: true, opacity: 0, toneMapped: false });
    K.add(step, new THREE.BoxGeometry(cw * 0.8, 0.004, 0.012), lm, 0, bottom + 0.002, 0.03, { cast: false, receive: false });
    lines.push(lm);
    const key = RACK_KEYS[k];
    const c = K.glass({ w: cw, h: ch, d: 0.024, res: o.res ?? 1400, solid: true, draw: artefactFace(key) });
    c.position.set(...s); c.rotation.y = R.ry; c.userData.key = key; c.userData.slot = V(...s);
    c.slab.renderOrder = k; c.children[1].renderOrder = 10 + k;
    G.add(c); cards.push(c);
  });
  const st = cards.map(() => ({ p: 0, lit: 0, color: COL.green }));
  const sa = { a: 1 };
  const apply = (k) => {
    const c = cards[k], s = st[k], e = K.ease.out(s.p);
    c.position.copy(c.userData.slot); c.position.y += (1 - e) * 0.22;
    c.glow(1, K.smooth(s.p * 1.6) * sa.a);
    c.body.emissive.set(s.color); c.body.emissiveIntensity = 0.6 * s.lit;
    lines[k].color.set(s.color); lines[k].opacity = sa.a * K.clamp(Math.max(s.lit, K.smooth((s.p - 0.8) * 5)));
  };
  G.reveal = (k, p) => { st[k].p = K.clamp(p); apply(k); return G; };
  G.lit = (k, kk, color = COL.green) => { st[k].lit = Math.max(0, kk); st[k].color = color; apply(k); return G; };
  G.show = (a) => { sa.a = K.clamp(a); plM.transparent = stepM.transparent = sa.a < 0.999; plM.opacity = stepM.opacity = sa.a; G.visible = sa.a > 0.002; cards.forEach((_, k) => apply(k)); return G; };
  G.commits = (n) => { cards[3].repaint(artefactFace('commits', { commits: n }), `c${n}`); return G; };
  G.card = (key) => cards[RACK_KEYS.indexOf(key)];
  G.slot = (k) => cards[k].userData.slot.clone();
  G.cards = cards;
  cards.forEach((_, k) => apply(k));
  return G;
}

// ── tiles ───────────────────────────────────────────────────────────────────
/** repaint a K.tile with new ink / fill (same layout as K.tile) */
export function tileInk(t, text, { ink = PAL.text, color = 'rgba(18,24,32,0.82)', size = 64, strike = false } = {}) {
  t.repaint((g, pw, ph) => {
    g.fillStyle = color; UI.rrect(g, 0, 0, pw, ph, ph * 0.18); g.fill();
    g.fillStyle = ink; g.font = `600 ${size}px ${FONTS.mono}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(text, pw / 2, ph / 2 + 2);
    if (strike) { const tw = g.measureText(text).width; g.fillRect(pw / 2 - tw / 2, ph / 2 - 2, tw, 5); }
  }, `${text}|${ink}|${color}|${strike}`);
  return t;
}
/** blue tile: your words */
export function requestTile(text, o = {}) {
  const t = K.tile({ text, h: o.h ?? 0.07, ink: COL.blue, color: 'rgba(12,28,50,0.92)', size: o.size ?? 64 });
  t.rim(COL.blue, o.rim ?? 0.45); return t;
}
/** test tile: .state(k) 0 = red failing, 1 = green passing (ink flips at 0.5, edge colour blends) */
export function testTile(text, o = {}) {
  const t = K.tile({ text, h: o.h ?? 0.06, ink: COL.red, color: 'rgba(50,14,14,0.9)', size: o.size ?? 64 });
  const red = new THREE.Color(COL.red), green = new THREE.Color(COL.green);
  t.state = (k, glow = 0.6) => {
    k = K.clamp(k);
    tileInk(t, text, k < 0.5 ? { ink: COL.red, color: 'rgba(50,14,14,0.9)', size: o.size ?? 64 } : { ink: COL.green, color: 'rgba(12,40,24,0.9)', size: o.size ?? 64 });
    t.body.emissive.copy(red).lerp(green, K.smooth(k)); t.body.emissiveIntensity = glow; return t;
  };
  t.state(0); return t;
}
/** red code tile (problem's rushed code) */
export function codeTile(text, o = {}) {
  const t = K.tile({ text, h: o.h ?? 0.06, ink: COL.red, color: 'rgba(46,14,13,0.9)', size: o.size ?? 64 });
  t.rim(COL.red, o.rim ?? 0.35); return t;
}

// ── "your repo" card ────────────────────────────────────────────────────────
export function repoTree(o = {}) {
  const R = POS.repoTree, [w, h] = R.size;
  const c = K.glass({ w, h, res: o.res ?? 1400, solid: true, draw: (g, pw, ph) => UI.glassFace(g, pw, ph, { title: 'your repo', size: 30, fill: 'rgba(9,12,17,0.97)' }) });
  c.position.set(...R.at); c.rotation.y = R.ry;
  c.files = (paths, { hl = [], reveal = 1, dim = 0, title = 'your repo', tag = 'example', size = 32, key } = {}) => c.repaint((g, pw, ph) => {
    const y = UI.glassFace(g, pw, ph, { title, size: 30, fill: 'rgba(9,12,17,0.97)' });
    if (tag) pill(g, pw - 46, 40, tag, { size: 28 });
    UI.fileTree(g, 48, y + 4, pw - 96, ph - y - 30, paths, { size, hl, reveal, dim });
  }, key ?? JSON.stringify([paths, hl, Math.round(reveal * 100), Math.round(dim * 20), title, tag, size]));
  return c;
}

// ── the display ─────────────────────────────────────────────────────────────
/** K.display at POS.display (w 1.25, ry 0.42). Canvas 2000 × 1125 px at the default res. */
export function stageDisplay(o = {}) {
  const L = POS.display, d = K.display({ w: L.w, res: o.res ?? 1600 });
  d.position.set(...L.at); d.rotation.y = L.ry;
  return d;
}
/** window chrome on the display canvas with an optional neutral pill in the title bar. → content rect { x, y, w, h } */
export function screen(g, w, h, { title = 'terminal', tag = '', s = 1.6, tagSize = 40, fill } = {}) {
  g.fillStyle = '#07090c'; g.fillRect(0, 0, w, h);
  const m = 26, r = UI.windowFrame(g, m, m, w - 2 * m, h - 2 * m, { title, s, ...(fill ? { fill } : {}) });
  if (tag) { const bh = 52 * s; pill(g, w - m - 26 * s, m + (bh - tagSize * 1.45) / 2, tag, { size: tagSize }); }
  return r;
}

// ── hook pieces ─────────────────────────────────────────────────────────────
const day = (iso) => new Date(iso.slice(0, 10) + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
/** the repo card (POS.repoCard): owner / name, description, ★ stars as of the check date, licence, language */
export function repoCard(meta, o = {}) {
  const R = POS.repoCard;
  const c = K.glass({ w: R.w, h: R.h, res: o.res ?? 1400, solid: true, draw: (g, w, h) => {
    UI.glassFace(g, w, h, { r: 34, fill: 'rgba(9,12,17,0.96)' });
    const [owner, name] = meta.repo.split('/'), x = 92;
    g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    g.font = `400 88px ${FONTS.mono}`; g.fillStyle = PAL.dim; g.fillText(`${owner} / `, x, 172);
    const ow = g.measureText(`${owner} / `).width;
    g.font = `700 88px ${FONTS.mono}`; g.fillStyle = PAL.text; g.fillText(name, x + ow, 172);
    g.font = `400 52px ${FONTS.sans}`; g.fillStyle = '#c9d2db';
    UI.wrap(g, meta.description, w - 2 * x).forEach((l, i) => g.fillText(l, x, 292 + i * 68));
    g.fillStyle = PAL.line; g.fillRect(x, h - 190, w - 2 * x, 3);
    g.font = `500 46px ${FONTS.mono}`; let xx = x;
    const star = `★ ${Number(meta.stars).toLocaleString('en-US')}`;
    g.fillStyle = PAL.text; g.fillText(star, xx, h - 100); xx += g.measureText(star).width + 18;   // neutral star: amber = waiting / cost here
    const asof = `as of ${day(meta.checked)}`; g.fillStyle = PAL.dim; g.fillText(asof, xx, h - 100); xx += g.measureText(asof).width + 70;
    [meta.license, meta.language].filter(Boolean).forEach((b) => { g.fillStyle = PAL.dim; g.fillText(b, xx, h - 100); xx += g.measureText(b).width + 70; });
  } });
  c.position.set(...R.at);
  return c;
}
/** the hooks/session-start card (POS.hookCard): title + the file's line 2 (pass it in; fetched in setup) */
export function hookCard(line = '', o = {}) {
  const H = POS.hookCard, [w, h] = H.size;
  const c = K.glass({ w, h, res: o.res ?? 1600, solid: true, tint: '#7f9cc0', draw: (g, pw, ph) => {
    UI.glassFace(g, pw, ph, { r: 28, fill: 'rgba(8,12,18,0.97)' });
    const m = 48; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    fit(g, 'hooks/session-start', pw - 2 * m, 62, 30, 600, FONTS.mono); g.fillStyle = PAL.text; g.fillText('hooks/session-start', m, 112);
    g.fillStyle = PAL.line; g.fillRect(m, 146, pw - 2 * m, 3);
    if (line) { g.font = `400 34px ${FONTS.mono}`; g.fillStyle = PAL.faint; UI.wrap(g, line, pw - 2 * m).forEach((l, i) => g.fillText(l, m, 214 + i * 46)); }
    fit(g, 'SessionStart · startup|clear|compact', pw - 2 * m, 30, 18, 500, FONTS.mono); g.fillStyle = PAL.dim; g.fillText('SessionStart · startup|clear|compact', m, ph - 52);
  } });
  c.position.set(...H.at); c.rotation.y = H.ry;
  return c;
}

// ── problem pieces (also idea's first frame) ───────────────────────────────
/** centre of the red heap on the floor, in front of the display and under the quote card */
export const HEAP = { center: [-0.62, 0, -0.02], rx: 0.42, rz: 0.3 };
export const HEAP_WORDS = ['useState', 'useEffect', 'reducer', 'sync()', 'filters', 'dragDrop', 'useSync', 'todos.ts', 'TodoList.tsx', 'App.tsx', 'store', 'onDrop', 'persist()', 'useMemo', 'socket', 'debounce', 'context', 'retry()', 'Provider', 'sortBy', 'useRef', 'merge()', 'schema', 'cache'];
/**
 * heap(o): the problem's rushed code as red tiles on the floor (illustrative: label "example").
 * Deterministic: tile i lands at .userData.slot (Vector3) with .userData.yaw; lower layers flat, a few later tiles
 * leaning on top. → Group with .tiles, .settle(p) puts every tile at rest (p = alpha), .dimAll(k) face + rim dim.
 */
export function heap(o = {}) {
  const G = new THREE.Group(), words = o.words ?? HEAP_WORDS, n = o.n ?? 30, [cx, , cz] = HEAP.center;
  const r = K.rnd(o.seed ?? 33), placed = [];
  G.tiles = Array.from({ length: n }, (_, i) => {
    const t = codeTile(words[i % words.length], { h: 0.06 }); t.rotation.order = 'YXZ';
    const w = t.userData.w; let best = null;
    for (let k = 0; k < 60; k++) {
      const a = r() * Math.PI * 2, d = Math.sqrt(r()) * (0.25 + 0.75 * Math.min(1, i / 12));
      const x = cx + Math.cos(a) * HEAP.rx * d, z = cz + Math.sin(a) * HEAP.rz * d;
      const over = placed.filter((p) => Math.abs(p.x - x) < (p.w + w) / 2 * 0.9 && Math.abs(p.z - z) < 0.055).length;
      if (!best || over < best.over) best = { x, z, over };
      if (over === 0) break;
    }
    const layer = Math.min(3, best.over), y = 0.015 + layer * 0.031;
    const yaw = (r() - 0.5) * 0.9, tilt = layer > 0 ? (r() - 0.5) * 0.22 : 0;
    t.userData.slot = V(best.x, y, best.z); t.userData.yaw = yaw; t.userData.tilt = tilt; t.userData.layer = layer;
    placed.push({ x: best.x, z: best.z, w });
    t.position.copy(t.userData.slot); t.rotation.set(-Math.PI / 2 + tilt, yaw, 0);
    G.add(t); return t;
  });
  G.settle = (a = 1) => { G.tiles.forEach((t) => { t.position.copy(t.userData.slot); t.rotation.set(-Math.PI / 2 + t.userData.tilt, t.userData.yaw, 0); t.scale.setScalar(1); t.glow(t.faceMat.color.r, a); }); return G; };
  G.dimAll = (k = 1, rim = 0.35) => { G.tiles.forEach((t) => { t.faceMat.color.setScalar(k); t.rim(COL.red, rim * k); }); return G; };
  return G;
}

const QUOTE = D.ex.brainstormCause;
/** the quote's words with the 'usually thinner than it feels' span marked */
const QWORDS = (() => {
  const words = QUOTE.text.replace(/\n/g, ' ').split(' ').filter(Boolean);
  const start = words.indexOf('usually');
  return words.map((w, i) => ({ w, hi: i >= start && i < start + 5 }));
})();
/** paint the quote face: reveal = fraction of words shown, hi = highlight of the 'thinner' span (others dim) */
export function quoteFace({ reveal = 1, hi = 0, size = 72 } = {}) {
  return (g, w, h) => {
    UI.glassFace(g, w, h, { r: 32, fill: 'rgba(9,12,17,1)' });
    const m = 70; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    g.font = `500 34px ${FONTS.mono}`; g.fillStyle = PAL.dim; g.fillText(QUOTE.path, m, 82);
    g.textAlign = 'right'; g.fillStyle = PAL.faint; g.fillText(`lines ${QUOTE.lines}`, w - m, 82); g.textAlign = 'left';
    g.fillStyle = PAL.line; g.fillRect(m, 108, w - 2 * m, 3);
    g.font = `500 ${size}px ${FONTS.sans}`;
    const n = Math.round(QWORDS.length * K.clamp(reveal)), lh = size * 1.3, maxW = w - 2 * m;
    let x = m, y = 108 + 40 + size, i = 0;
    for (const { w: word, hi: isHi } of QWORDS) {
      const piece = (i === 0 ? '“' : '') + word + (i === QWORDS.length - 1 ? '”' : '');
      const ww = g.measureText(piece).width, sp = g.measureText(' ').width;
      if (x > m && x + ww > m + maxW) { x = m; y += lh; }
      if (i < n) {
        const c = isHi ? _c.set('#ffffff') : _c.set(PAL.text);
        g.globalAlpha = isHi ? 1 : 1 - 0.42 * hi; g.fillStyle = `#${c.getHexString()}`;
        
        g.fillText(piece, x, y);
        if (isHi && hi > 0) { g.globalAlpha = hi; g.fillStyle = COL.white; g.fillRect(x, y + 12, ww + (word === 'feels.' ? 0 : sp), 4); }
        g.globalAlpha = 1; g.font = `500 ${size}px ${FONTS.sans}`;
      }
      x += ww + sp; i++;
    }
  };
}
/** frontmatter face (the back of the quote card; idea turns the card over to it) */
export function frontFace(g, w, h) {
  UI.glassFace(g, w, h, { r: 32, fill: 'rgba(9,12,17,1)' });
  const f = D.ex.brainstormFront, m = 70;
  g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  g.font = `500 34px ${FONTS.mono}`; g.fillStyle = PAL.dim; g.fillText(f.path, m, 82);
  g.textAlign = 'right'; g.fillStyle = PAL.faint; g.fillText(`lines ${f.lines}`, w - m, 82); g.textAlign = 'left';
  g.fillStyle = PAL.line; g.fillRect(m, 108, w - 2 * m, 3);
  UI.code(g, m, 140, w - 2 * m, h - 170, f.text, { lang: 'yaml', size: 38, numbers: true, wrap: true });
}
/**
 * quoteCard(o): skills/brainstorming/SKILL.md at POS.quoteCard (1.0 × 0.52, ry 0.18). Front = the quote, back = the
 * frontmatter (rotate the group by π about y to show it). → K.glass Group with .quote(reveal, hi), .back (mesh),
 * .backFace (texture; repaint with .backFace.paint(fn, key))
 */
export function quoteCard(o = {}) {
  const Q = POS.quoteCard, [w, h] = Q.size, res = o.res ?? 1600;
  const c = K.glass({ w, h, res, solid: true, draw: quoteFace({ reveal: 1, hi: 0 }) });
  c.position.set(...Q.at); c.rotation.y = Q.ry;
  const bt = K.canvasTex(Math.round(w * res), Math.round(h * res)).paint(frontFace, 'front');
  const bm = new THREE.MeshBasicMaterial({ map: bt, transparent: true, toneMapped: false, depthWrite: true, alphaTest: 0.5 });
  const back = K.add(c, new THREE.PlaneGeometry(w * 0.985, h * 0.985), bm, 0, 0, -(c.userData.d / 2 + 0.0008), { cast: false, receive: false, ry: Math.PI });
  back.renderOrder = 2;
  const g0 = c.glow;
  c.glow = (k = 1, a = 1) => { g0(k, a); bm.color.setScalar(k); bm.opacity = a; back.visible = a > 0.002; return c; };
  c.quote = (reveal = 1, hi = 0) => c.repaint(quoteFace({ reveal, hi, size: o.size ?? 72 }), `q${Math.round(K.clamp(reveal) * QWORDS.length)}|${Math.round(K.clamp(hi) * 12)}`);
  c.back = back; c.backFace = bt;
  return c;
}

// ── camera ──────────────────────────────────────────────────────────────────
/** a wide key that holds the entrance, the five gates, the rack and the display (verify in your stills) */
/** problem's last frame (idea starts here): the quote card at POS.quoteCard seen along its normal, the heap at the bottom */
const QN = [Math.sin(POS.quoteCard.ry), 0, Math.cos(POS.quoteCard.ry)], QA = POS.quoteCard.at;
export const QUOTE_SHOT = { pos: [QA[0] + QN[0] * 1.7, 0.98, QA[2] + QN[2] * 1.7], look: [QA[0], 0.6, QA[2]], fov: 38, blur: 0.9, focus: [QA[0], QA[1], QA[2]] };
export const WIDE = { pos: [0.6, 2.05, 4.75], look: [-0.05, 0.42, -1.3], fov: 40, focus: [0, 0.55, -1.0], blur: 0.8 };
