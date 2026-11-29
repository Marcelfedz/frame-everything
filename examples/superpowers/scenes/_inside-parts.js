// superpowers · private helpers for 03-idea and 04-inside (author pair B). Not shared set pieces: those live in
// _set.js. Here: a monochrome code painter with a white highlight band (amber/green/red carry meaning in this video,
// so quoted files stay neutral and the line the voice reads is lit white), card heads, a point on a card face,
// ghost cards for previews, a small glowing pulse orb (blue approval / white reading), and crack shards.
import * as K from '/engine/gitkit.js';
import { pill } from './_set.js';
const { THREE, UI, PAL, FONTS } = K;

export const V = (x, y, z) => new THREE.Vector3(x, y, z);
const mono = (s, w = 400) => `${w} ${s}px ${FONTS.mono}`;
export const INK = '#d3dae1';
let MC = null;
export const measureCtx = () => (MC ??= document.createElement('canvas').getContext('2d'));

/**
 * layoutCode(g, src, maxW, size, o) → { rows: [{ t, i, first }], gut, size, ... }
 * Soft-wraps each source line at the box width (continuation rows indented, no number). Lines are never edited.
 */
export function layoutCode(g, src, maxW, size, { numbers = true, numberFrom = 1, lh = 1.5 } = {}) {
  g.font = mono(size);
  const lines = String(src).replace(/\t/g, '  ').split('\n');
  const cw = g.measureText('M').width;
  const gut = numbers ? g.measureText(String(lines.length + numberFrom - 1)).width + size * 1.1 : 0;
  const maxC = Math.max(8, Math.floor((maxW - gut) / cw));
  const rows = [];
  lines.forEach((ln, i) => {
    if (ln.length <= maxC) { rows.push({ t: ln, i, first: true }); return; }
    const ind = (ln.match(/^\s*/) || [''])[0]; let rest = ln, first = true;
    while (rest.length) {
      const lim = first ? maxC : maxC - ind.length - 2;
      let cut = rest.length <= lim ? rest.length : rest.lastIndexOf(' ', lim);
      if (cut <= 0) cut = lim;
      rows.push({ t: (first ? '' : ind + '  ') + rest.slice(0, cut), i, first });
      rest = rest.slice(cut).replace(/^ /, ''); first = false;
    }
  });
  return { rows, gut, cw, size, numberFrom, numbers, lh, LH: size * lh };
}
/** first row index of source line i */
export const rowOf = (L, i) => L.rows.findIndex((r) => r.i === i);
/** canvas y of the centre of row r when painted at y0 with scroll s */
export const rowY = (L, r, y0, s = 0) => y0 + (r - s) * L.LH + L.size * 0.62;

function inline(g, x, y, text, size, ink, bold) {
  // raw text; **spans** drawn bold, their markers faint; `code` slightly brighter. Headings bold.
  const heading = /^#{1,6}\s/.test(text.trim());
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/);
  let xx = x;
  for (const p of parts) {
    if (!p) continue;
    if (/^\*\*[^*]+\*\*$/.test(p)) {
      g.font = mono(size, 400); g.fillStyle = PAL.faint; g.fillText('**', xx, y); xx += g.measureText('**').width;
      g.font = mono(size, 700); g.fillStyle = bold; const s = p.slice(2, -2); g.fillText(s, xx, y); xx += g.measureText(s).width;
      g.font = mono(size, 400); g.fillStyle = PAL.faint; g.fillText('**', xx, y); xx += g.measureText('**').width;
    } else if (/^`[^`]+`$/.test(p)) {
      g.font = mono(size, 500); g.fillStyle = bold; g.fillText(p, xx, y); xx += g.measureText(p).width;
    } else {
      g.font = mono(size, heading ? 700 : 400); g.fillStyle = heading ? bold : ink; g.fillText(p, xx, y); xx += g.measureText(p).width;
    }
  }
}
/**
 * paintCode(g, x, y, w, h, L, o): rows from layoutCode, clipped to the box. o = { hl: [source line idx], hlK (band
 * strength), dim (0..1, others fade), scroll (rows, fractional), reveal (0..1 rows top-down), ink }
 */
export function paintCode(g, x, y, w, h, L, { hl = [], hlK = 1, dim = 0, scroll = 0, reveal = 1, ink = INK } = {}) {
  g.save(); g.beginPath(); g.rect(x - 14, y, w + 28, h); g.clip();
  g.textBaseline = 'alphabetic'; g.textAlign = 'left';
  const n = Math.ceil(L.rows.length * K.clamp(reveal));
  for (let r = 0; r < n; r++) {
    const row = L.rows[r], yy = y + (r - scroll) * L.LH + L.size * 1.02;
    if (yy < y - L.LH || yy > y + h + L.LH) continue;
    const on = hl.includes(row.i);
    if (on && hlK > 0) {
      g.fillStyle = `rgba(238,243,248,${0.12 * hlK})`; g.fillRect(x - 12, yy - L.size * 1.05, w + 24, L.LH);
      g.fillStyle = `rgba(238,243,248,${0.9 * hlK})`; g.fillRect(x - 12, yy - L.size * 1.05, 5, L.LH);
    }
    g.globalAlpha = hl.length && !on ? 1 - 0.68 * dim : 1;
    if (L.numbers && row.first) { g.font = mono(L.size); g.fillStyle = PAL.faint; g.textAlign = 'right'; g.fillText(String(row.i + L.numberFrom), x + L.gut - L.size * 0.75, yy); g.textAlign = 'left'; }
    inline(g, x + L.gut, yy, row.t, L.size, on && hlK > 0.5 ? '#ffffff' : ink, '#ffffff');
    g.globalAlpha = 1;
  }
  g.restore();
  return y + n * L.LH;
}

/** card head: glass face + path (mono) + 'lines a–b' (right) + hairline. glow 0..1 lights the title strip. → y */
export function cardHead(g, w, h, { path, lines = '', size = 34, fill = 'rgba(9,12,17,1)', glow = 0, tag = '', m = 70, r = 32 } = {}) {
  UI.glassFace(g, w, h, { r, fill });
  const ty = Math.round(size * 2.4), sep = Math.round(size * 3.15);
  if (glow > 0) { g.fillStyle = `rgba(238,243,248,${0.16 * glow})`; UI.rrect(g, m * 0.55, ty - size * 1.22, w - m * 1.1, size * 1.75, 16); g.fill(); }
  g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  g.font = mono(size, glow > 0.5 ? 600 : 500); g.fillStyle = glow > 0.5 ? '#ffffff' : PAL.dim; g.fillText(path, m, ty);
  let xr = w - m;
  if (tag) xr -= pill(g, xr, ty - size * 1.15, tag, { size: Math.round(size * 0.82) }) + 18;
  if (lines) { g.font = mono(Math.round(size * 0.85), 500); g.textAlign = 'right'; g.fillStyle = PAL.faint; g.fillText(lines, xr, ty); g.textAlign = 'left'; }
  g.fillStyle = PAL.line; g.fillRect(m, sep, w - 2 * m, 3);
  return sep + Math.round(size * 0.9);
}

/** world point of canvas pixel (px, py) on a K.glass card's face (back = the face on the -z side) */
export function facePt(card, px, py, back = false) {
  const { w, h, d, pw, ph } = card.userData;
  const x = (px / pw - 0.5) * w * 0.985, y = (0.5 - py / ph) * h * 0.985;
  card.updateMatrixWorld(true);
  return card.localToWorld(V(back ? -x : x, y, back ? -(d / 2 + 0.002) : d / 2 + 0.002));
}

/** a ghost card (preview of an artefact not written yet): dashed outline, title, grey 'preview' pill. Non-solid. */
export function ghostCard(w, h, title, { res = 1400, sub = '' } = {}) {
  return K.glass({ w, h, res, opacity: 0.1, clearcoat: 0.4, draw: (g, pw, ph) => {
    UI.rrect(g, 4, 4, pw - 8, ph - 8, 28); g.fillStyle = 'rgba(9,12,17,0.55)'; g.fill();
    g.setLineDash([22, 14]); g.strokeStyle = 'rgba(225,233,241,0.75)'; g.lineWidth = 5; UI.rrect(g, 6, 6, pw - 12, ph - 12, 26); g.stroke(); g.setLineDash([]);
    const m = 40; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    g.font = `700 ${Math.round(ph * 0.2)}px ${FONTS.sans}`; g.fillStyle = PAL.text; g.fillText(title, m, ph * 0.36);
    if (sub) { g.font = mono(Math.round(ph * 0.1), 500); g.fillStyle = PAL.dim; g.fillText(sub, m, ph * 0.56); }
    pill(g, pw - m, ph - m - Math.round(ph * 0.13) * 1.45, 'preview', { size: Math.round(ph * 0.13) });
    g.globalAlpha = 0.35; g.fillStyle = PAL.dim;
    [0.62, 0.5].forEach((f, i) => { UI.rrect(g, m, ph * (0.68 + i * 0.09), (pw - 2 * m) * f, ph * 0.035, 6); g.fill(); });
    g.globalAlpha = 1;
  } });
}

let GT = null;
function glowTex() {
  if (GT) return GT;
  GT = K.canvasTex(128, 128).paint((g, w, h) => {
    const r = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.2, 'rgba(255,255,255,0.45)'); r.addColorStop(0.55, 'rgba(255,255,255,0.08)'); r.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = r; g.fillRect(0, 0, w, h);
  }, 'pb-glow');
  return GT;
}
/** a small glowing orb (core + additive halo): .place([x,y,z]) .show(a) .pulse(k) */
export function pulseOrb(color, r = 0.02, { halo = 7, gain = 1.8 } = {}) {
  const G = new THREE.Group(), base = new THREE.Color(color).multiplyScalar(gain);
  const cm = new THREE.MeshBasicMaterial({ color: base.clone(), toneMapped: false, transparent: true });
  G.add(new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), cm));
  const hm = new THREE.SpriteMaterial({ map: glowTex(), color, transparent: true, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending });
  const sp = new THREE.Sprite(hm); sp.renderOrder = 6; G.add(sp);
  const st = { a: 1, k: 0 };
  const apply = () => { cm.opacity = st.a; cm.color.copy(base).multiplyScalar(1 + 0.5 * st.k); hm.opacity = (0.65 + 0.3 * st.k) * st.a; sp.scale.setScalar(r * halo * (1 + 0.6 * st.k)); G.visible = st.a > 0.002; };
  G.place = (p) => { G.position.set(p[0], p[1], p[2]); return G; };
  G.show = (a) => { st.a = K.clamp(a); apply(); return G; };
  G.pulse = (k) => { st.k = Math.max(0, k); apply(); return G; };
  apply();
  return G;
}

/** crack shards for a tile w × h: .set(p, origin [x,y,z], yaw) — p 0 = whole (hidden), 0..1 fall apart, sink and fade */
export function shards(color, w, h, { n = 10, seed = 7 } = {}) {
  const G = new THREE.Group(), r = K.rnd(seed);
  const m = new THREE.MeshStandardMaterial({ color: '#2a1112', roughness: 0.3, metalness: 0.1, emissive: color, emissiveIntensity: 0.9, transparent: true, opacity: 1 });
  const cols = 5, rows = 2;
  for (let i = 0; i < n; i++) {
    const cx = (i % cols + 0.5) / cols - 0.5, cy = (Math.floor(i / cols) % rows + 0.5) / rows - 0.5;
    const s = K.rb(w / cols * (0.75 + r() * 0.3), h / rows * (0.7 + r() * 0.35), 0.022, 0.003);
    const mesh = new THREE.Mesh(s, m); mesh.castShadow = false;
    mesh.userData = { o: V(cx * w, cy * h, 0), v: V(cx * 0.5 + (r() - 0.5) * 0.25, 0.15 + r() * 0.25, (r() - 0.3) * 0.35), spin: V((r() - 0.5) * 6, (r() - 0.5) * 6, (r() - 0.5) * 6) };
    G.add(mesh);
  }
  G.set = (p, origin, yaw = 0) => {
    G.visible = p > 0 && p < 1;
    if (!G.visible) return G;
    G.position.set(origin[0], origin[1], origin[2]); G.rotation.set(0, yaw, 0);
    const gr = 0.9;   // gravity in m/s² of p-units
    G.children.forEach((c) => {
      const { o, v, spin } = c.userData;
      c.position.set(o.x + v.x * p * 0.6, o.y + v.y * p * 0.6 - gr * p * p, o.z + v.z * p * 0.6);
      c.rotation.set(spin.x * p, spin.y * p, spin.z * p);
    });
    m.opacity = 1 - K.smooth((p - 0.35) / 0.65); m.emissiveIntensity = 0.9 * (1 - p);
    return G;
  };
  G.visible = false;
  return G;
}
