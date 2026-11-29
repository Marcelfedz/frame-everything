// superpowers · private helpers for 05-use and 06-verdict (author pair C). Not shared set pieces (those live in
// _set.js). Here: a point on a card face, card heads, rich text with highlight spans (README markdown: **bold** and
// `code` rendered, never edited), the session painter for the display (same terminal look as problem: mono, blue
// "> " input, ⏺ tool and agent lines), the "your repo" tree painter with rows that open and close, and back faces
// for cards seen from behind (lintels, rack cards) so a named object never turns into a blank slab.
import * as K from '/engine/gitkit.js';
import { pill, COL } from './_set.js';
const { THREE, UI, PAL, FONTS } = K;

export const V = (x, y, z) => new THREE.Vector3(x, y, z);
let MC = null;
export const measureCtx = () => (MC ??= document.createElement('canvas').getContext('2d'));
const mono = (s, w = 400) => `${w} ${s}px ${FONTS.mono}`;
const sans = (s, w = 500) => `${w} ${s}px ${FONTS.sans}`;
const rgba = (hex, a) => { const c = new THREE.Color(hex); return `rgba(${Math.round(c.r * 255)},${Math.round(c.g * 255)},${Math.round(c.b * 255)},${a})`; };
export { rgba };

/** world point of canvas pixel (px, py) on a K.glass card face */
export function facePt(card, px, py) {
  const { w, h, d, pw, ph } = card.userData;
  card.updateMatrixWorld(true);
  return card.localToWorld(V((px / pw - 0.5) * w * 0.985, (0.5 - py / ph) * h * 0.985, d / 2 + 0.002));
}

/** standard card head: dark face, optional coloured edge, mono title + hairline, optional neutral pill. → content y */
export function head(g, w, h, { title = '', size = 30, tag = '', edge = null, fill = 'rgba(9,12,17,1)', r = 28, ink = PAL.dim } = {}) {
  UI.glassFace(g, w, h, { r, fill });
  if (edge) { g.strokeStyle = edge; g.lineWidth = 6; UI.rrect(g, 4, 4, w - 8, h - 8, r - 4); g.stroke(); }
  const m = Math.round(size * 1.5);
  if (!title) return m * 0.7;
  g.font = mono(size, 500); g.fillStyle = ink; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  g.fillText(title, m, m + size * 0.75);
  if (tag) pill(g, w - m + 6, m - size * 0.45, tag, { size: Math.round(size * 0.92) });
  g.fillStyle = PAL.line; g.fillRect(m, m + size * 1.45, w - 2 * m, 3);
  return m + size * 1.45 + 3;
}

// ── rich text (sans, **bold**, `code` in mono) with highlight spans in plain-text offsets ─────────────────────
/** layout once: → { words, plain, rows, H, size, lh }. Markdown markers are rendered, not shown. */
export function richLayout(g, text, maxW, size, { lh = 1.38, weight = 500, codeScale = 0.9 } = {}) {
  const runs = []; const re = /(\*\*[^*]+\*\*|`[^`]+`)/g; let last = 0, m;
  while ((m = re.exec(text))) {
    if (m.index > last) runs.push({ s: text.slice(last, m.index) });
    const tok = m[0];
    runs.push(tok[0] === '*' ? { s: tok.slice(2, -2), bold: true } : { s: tok.slice(1, -1), code: true });
    last = m.index + tok.length;
  }
  if (last < text.length) runs.push({ s: text.slice(last) });
  const words = []; let off = 0;
  for (const r of runs) for (const part of r.s.split(/(\s+)/)) {
    if (!part) continue;
    words.push({ s: part, sp: /^\s+$/.test(part), bold: r.bold, code: r.code, i0: off, i1: off + part.length });
    off += part.length;
  }
  const fontOf = (wd) => (wd.code ? mono(Math.round(size * codeScale), 500) : sans(size, wd.bold ? 700 : weight));
  let x = 0, row = 0;
  for (const wd of words) {
    g.font = fontOf(wd); wd.w = g.measureText(wd.s).width;
    if (wd.sp) { if (x > 0) { wd.x = x; wd.row = row; x += wd.w; } else wd.skip = true; continue; }
    if (x > 0 && x + wd.w > maxW) { row++; x = 0; const prev = words[words.indexOf(wd) - 1]; if (prev && prev.sp) prev.skip = true; }
    wd.x = x; wd.row = row; x += wd.w;
  }
  return { words, plain: runs.map((r) => r.s).join(''), rows: row + 1, size, lh, fontOf, H: (row + 1) * size * lh };
}
/** span of a phrase in the plain text */
export const span = (L, phrase, n = 1) => { let i = -1; for (let k = 0; k < n; k++) i = L.plain.indexOf(phrase, i + 1); return i < 0 ? null : [i, i + phrase.length]; };
/**
 * paint a richLayout at (x0, y0 = top). hl = [{ s: [i0, i1], a, color, under }]: a band behind the span (and an
 * underline when under), ink of the span brightened. reveal = [i0, i1] spans to show (others hidden), alpha per span.
 */
export function richPaint(g, L, x0, y0, { color = PAL.text, dim = 0, hl = [], code = PAL.text, show = null } = {}) {
  const { size, lh } = L;
  g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  const inSpan = (wd, s) => wd.i0 < s[1] && wd.i1 > s[0];
  const vis = (wd) => { if (!show) return 1; let a = 0; show.forEach((sp) => { if (inSpan(wd, sp.s)) a = Math.max(a, sp.a); }); return a; };
  // bands first
  for (const h of hl) {
    if (!h.s || h.a <= 0.002) continue;
    for (const wd of L.words) {
      if (wd.skip || !inSpan(wd, h.s)) continue;
      if (wd.sp && (wd.i1 >= h.s[1] || wd.i0 <= h.s[0])) continue;
      const va = vis(wd); if (va <= 0) continue;
      const y = y0 + size + wd.row * size * lh;
      g.globalAlpha = h.a * va * (h.band ?? 0.2); g.fillStyle = h.color ?? '#ffffff';
      g.fillRect(x0 + wd.x - (wd.sp ? 0 : 2), y - size * 0.92, wd.w + (wd.sp ? 0 : 4), size * 1.22);
      if (h.under) { g.globalAlpha = h.a * va; g.fillRect(x0 + wd.x, y + size * 0.2, wd.w, Math.max(3, size * 0.08)); }
    }
  }
  for (const wd of L.words) {
    if (wd.skip || wd.sp) continue;
    const va = vis(wd); if (va <= 0) continue;
    let k = 0; hl.forEach((h) => { if (h.s && inSpan(wd, h.s)) k = Math.max(k, h.a); });
    g.globalAlpha = va * (1 - dim * 0.55 * (1 - k));
    g.font = L.fontOf(wd);
    g.fillStyle = k > 0.5 && hl.find((h) => h.s && inSpan(wd, h.s) && h.ink) ? hl.find((h) => h.s && inSpan(wd, h.s) && h.ink).ink : wd.code ? code : color;
    g.fillText(wd.s, x0 + wd.x, y0 + size + wd.row * size * L.lh);
  }
  g.globalAlpha = 1;
  return y0 + L.H;
}

// ── the session on the display (same look as problem's terminal) ───────────────────────────────────────────
export const SCR = { title: 'claude — ~/my-app' };
/** the content rect that screen() in _set.js returns for a canvas w × h (s = 1.6) */
export const contentRect = (w, h) => ({ x: 26 + 30 * 1.6, y: 26 + 52 * 1.6 + 24 * 1.6, w: w - 52 - 60 * 1.6, h: h - 52 - 52 * 1.6 - 48 * 1.6 });
/** wrap every session turn once → [{ who, text, rows: [{ s, i0 }], prefix, h }] (rows exclude the prefix) */
export function chatLayout(msgs, w, size) {
  const g = measureCtx(); g.font = mono(size);
  const cw = g.measureText('M').width, maxC = Math.max(10, Math.floor(w / cw) - 2), L = size * 1.5;
  return msgs.map((m) => {
    const prefix = m.who === 'user' ? '> ' : '⏺ ';
    const rows = []; let rest = m.text, i0 = 0;
    while (rest.length) {
      let cut = rest.length <= maxC ? rest.length : rest.lastIndexOf(' ', maxC);
      if (cut <= 0) cut = maxC;
      rows.push({ s: rest.slice(0, cut), i0 });
      const skip = rest[cut] === ' ' ? 1 : 0; i0 += cut + skip; rest = rest.slice(cut + skip);
    }
    const gap = m.who === 'user' ? 0.55 : 0.35;
    return { ...m, prefix, rows, h: rows.length * L + gap * L, L };
  });
}
/**
 * paint the turns: st = [{ n: visible chars (≥ 0 shown, < 0 hidden), flash }] per turn, scroll in px from the top of the
 * content. → the canvas y (baseline) of each turn's first row, for labels.
 */
export function paintChat(g, r, lay, st, { size, scroll = 0, cursor = null } = {}) {
  g.save(); g.beginPath(); g.rect(r.x - 12, r.y - 6, r.w + 24, r.h + 12); g.clip();
  g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  let y = r.y + size - scroll; const ys = []; let cur = null;
  lay.forEach((m, i) => {
    const s = st[i]; ys.push(y);
    if (!s || s.n < 0) return;
    g.font = mono(size, 500);
    const pw = g.measureText(m.prefix).width;
    if (s.flash > 0.002) { g.globalAlpha = 0.16 * s.flash; g.fillStyle = m.who === 'user' ? COL.blue : '#ffffff'; g.fillRect(r.x - 10, y - size * 1.0, r.w + 20, m.rows.length * m.L + size * 0.3); g.globalAlpha = 1; }
    g.fillStyle = m.who === 'agent' ? PAL.text : PAL.dim; g.fillText(m.prefix, r.x, y);
    let left = Math.floor(s.n);
    m.rows.forEach((row, k) => {
      if (left <= 0 && k > 0) return;
      const vis = row.s.slice(0, Math.max(0, left)); left -= row.s.length + 1;
      const yy = y + k * m.L, x = r.x + pw;
      if (m.who === 'user') { g.font = mono(size, 500); g.fillStyle = COL.blue; g.fillText(vis, x, yy); }
      else if (m.who === 'tool') {
        const c = vis.indexOf(':');
        const a = c >= 0 && k === 0 ? vis.slice(0, c + 1) : '', b = c >= 0 && k === 0 ? vis.slice(c + 1) : vis;
        g.font = mono(size, 700); g.fillStyle = PAL.text; g.fillText(a, x, yy);
        const ax = g.measureText(a).width; g.font = mono(size); g.fillStyle = PAL.dim; g.fillText(b, x + ax, yy);
      } else { g.font = mono(size); g.fillStyle = PAL.text; g.fillText(vis, x, yy); }
      g.font = m.who === 'user' ? mono(size, 500) : mono(size);
      cur = { x: x + g.measureText(vis).width, y: yy, who: m.who };
    });
    y += m.h;
  });
  if (cursor != null && cur && Math.floor(cursor * 2) % 2 === 0) { g.fillStyle = cur.who === 'user' ? COL.blue : PAL.text; g.fillRect(cur.x + 3, cur.y - size * 0.82, size * 0.55, size * 1.02); }
  g.restore();
  return ys;
}

// ── "your repo" tree: rows that open (height grows), highlight, dim (git-ignored), flash, a commit section ─────
/**
 * rows: [{ kind: 'dir'|'file'|'divider'|'branch'|'commit', name, depth, open 0..1, hl 0..1, dim 0..1, flash 0..1,
 *          note, test 0..1 (commit test tile alpha) }]. → { ys: canvas centre y per row }
 */
export function paintTree(g, w, h, rows, { size = 36, title = 'your repo', tag = 'example', x0 = 50 } = {}) {
  const y0 = head(g, w, h, { title, size: 30, tag });
  const L = size * 1.55, ys = [];
  let y = y0 + 16;
  g.save(); g.beginPath(); g.rect(0, y0 + 4, w, h - y0 - 18); g.clip();
  g.textBaseline = 'middle'; g.textAlign = 'left';
  for (const r of rows) {
    const open = K.smooth(r.open ?? 1);
    const rh = (r.kind === 'divider' ? size * 0.85 : L) * open;
    const cy = y + rh / 2; ys.push(cy);
    if (open <= 0.002) continue;
    const a = K.smooth(K.clamp((open - 0.3) / 0.7)) * (1 - 0.6 * (r.dim ?? 0));
    const xx = x0 + (r.depth ?? 0) * size * 1.2;
    if (r.kind === 'divider') { g.globalAlpha = a; g.fillStyle = PAL.line; g.fillRect(x0, cy, w - 2 * x0, 3); y += rh; g.globalAlpha = 1; continue; }
    const hl = r.hl ?? 0, fl = r.flash ?? 0;
    if (hl > 0.002) { g.globalAlpha = a * hl; g.fillStyle = 'rgba(63,209,122,0.17)'; g.fillRect(x0 - 16, cy - L / 2, w - 2 * x0 + 32, L); g.fillStyle = COL.green; g.fillRect(x0 - 16, cy - L / 2, 5, L); }
    if (fl > 0.002) { g.globalAlpha = a * fl * 0.35; g.fillStyle = '#ffffff'; g.fillRect(x0 - 16, cy - L / 2, w - 2 * x0 + 32, L); }
    g.globalAlpha = a;
    if (r.kind === 'dir') {
      g.font = mono(size * 0.85, 500); g.fillStyle = (r.dim ?? 0) > 0.5 ? PAL.faint : COL.blue; g.fillText('▸', xx, cy + 1);
      g.font = mono(size, 600); g.fillStyle = (r.dim ?? 0) > 0.5 ? PAL.dim : PAL.text; g.fillText(r.name, xx + size * 1.05, cy + 1);
    } else if (r.kind === 'file') {
      g.font = mono(size * 0.85, 500); g.fillStyle = PAL.faint; g.fillText('·', xx + size * 0.2, cy + 1);
      const ink = (r.dim ?? 0) > 0.5 ? PAL.dim : hl > 0.3 ? new THREE.Color('#c3ccd5').lerp(new THREE.Color(COL.green), K.clamp(hl * 1.4)).getStyle() : '#c3ccd5';
      g.font = mono(size, 400); g.fillStyle = ink; g.fillText(r.name, xx + size * 1.05, cy + 1);
      if (r.note) { const nx = xx + size * 1.05 + g.measureText(r.name).width + size * 0.7; g.font = sans(Math.round(size * 0.78), 500); g.fillStyle = PAL.dim; g.fillText(r.note, nx, cy + 2); }
    } else if (r.kind === 'branch') {
      g.font = sans(Math.round(size * 0.82), 600); g.fillStyle = PAL.dim; g.fillText('branch', xx, cy + 2);
      const bx = xx + g.measureText('branch').width + size * 0.5;
      g.font = mono(size, 600); g.fillStyle = PAL.text; g.fillText(r.name, bx, cy + 1);
    } else if (r.kind === 'commit') {
      const cs = Math.round(size * 0.9);
      g.fillStyle = COL.green; g.beginPath(); g.arc(xx + size * 0.35, cy, size * 0.22, 0, Math.PI * 2); g.fill();
      g.font = mono(cs, 400); g.fillStyle = '#d6dde4'; g.fillText(r.name, xx + size * 1.05, cy + 1);
      const ta = r.test ?? 0;
      if (ta > 0.002) {
        const tw = size * 2.3, th = size * 1.05, tx = w - x0 - tw, ty = cy - th / 2, e = K.ease.back(K.clamp(ta));
        g.save(); g.globalAlpha = a * K.smooth(ta); g.translate(tx + tw / 2, cy); g.scale(0.6 + 0.4 * e, 0.6 + 0.4 * e); g.translate(-(tx + tw / 2), -cy);
        UI.rrect(g, tx, ty, tw, th, th * 0.22); g.fillStyle = 'rgba(12,40,24,0.95)'; g.fill();
        g.strokeStyle = COL.green; g.lineWidth = 3; g.stroke();
        g.font = mono(Math.round(size * 0.66), 600); g.fillStyle = COL.green; g.textAlign = 'left'; const lw = g.measureText('test').width, lx = tx + (tw - lw - size * 0.62) / 2;
        g.fillText('test', lx, cy + 1);
        const kx = lx + lw + size * 0.16, ks = size * 0.22; g.strokeStyle = COL.green; g.lineWidth = Math.max(3, size * 0.09); g.lineCap = 'round'; g.lineJoin = 'round';
        g.beginPath(); g.moveTo(kx, cy); g.lineTo(kx + ks * 0.8, cy + ks * 0.8); g.lineTo(kx + ks * 2.1, cy - ks * 0.9); g.stroke();
        g.restore();
      }
    }
    g.globalAlpha = 1;
    y += rh;
  }
  g.restore();
  return { ys, L };
}

// ── back faces (a card seen from behind keeps its name) ──────────────────────────────────────────────────────
/** add a back plane to a K.glass card, painted by draw(g, w, h); its colour/opacity follow the front face (.syncBack()) */
export function addBack(card, draw, key = 'back') {
  const { w, h, d, pw, ph } = card.userData;
  const tex = K.canvasTex(pw, ph).paint(draw, key);
  const bm = new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, depthWrite: true, alphaTest: 0.5 });
  const back = K.add(card, new THREE.PlaneGeometry(w * 0.985, h * 0.985), bm, 0, 0, -(d / 2 + 0.0008), { cast: false, receive: false, ry: Math.PI });
  back.renderOrder = 2;
  card.syncBack = () => { bm.color.copy(card.faceMat.color); bm.opacity = card.faceMat.opacity; back.visible = card.visible && card.faceMat.opacity > 0.002; return card; };
  card.backFace = tex;
  return back;
}
/** the lintel face (same layout as _set.js) for a back plane */
export function lintelFace(i, skill) {
  return (g, w, h) => {
    UI.glassFace(g, w, h, { r: 24, fill: 'rgba(9,12,17,1)' });
    g.textBaseline = 'middle'; g.textAlign = 'left';
    const num = String(i + 1), mx = h * 0.3;
    g.font = mono(Math.round(h * 0.3), 500); g.fillStyle = PAL.faint; g.fillText(num, mx, h / 2 + 2);
    const x0 = mx + g.measureText(num).width + h * 0.22;
    let s = Math.round(h * 0.36); g.font = mono(s, 600);
    while (s > 20 && g.measureText(skill).width > w - x0 - mx) { s -= 1; g.font = mono(s, 600); }
    g.fillStyle = PAL.text; g.fillText(skill, x0, h / 2 + 2);
  };
}

/** a soft white dot texture (for dotted paths) */
let DOT = null;
export function dotTex() {
  return (DOT ??= K.canvasTex(64, 64).paint((g, w) => { const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.45, 'rgba(255,255,255,0.55)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, w, w); }, 'vdot'));
}
