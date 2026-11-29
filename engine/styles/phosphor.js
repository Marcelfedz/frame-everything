// phosphor — a Gitframe style: everything lives on a CRT.
// Amber (or green) phosphor on warm near-black, a monospace character grid, box-drawing diagrams and TUI panels,
// typing with a cursor. A WebGL pass gives the tube its curvature, scanlines, bloom and vignette (pure: the same
// inputs make the same frame, nothing persists); a 2D room with the monitor on a desk is there for pull-outs.
// Guide: docs/styles/phosphor.md.
//
//   import * as T from '/engine/styles/phosphor.js';
//   setup(): tube = T.tube({ phosphor: 'amber' });
//   draw():  T.clear(tube); T.text(tube, 2, 3, '$ uv tool install specify-cli', { n: T.typed(t, 0.5) }); …
//            const cam = T.camera(t, keys); T.room(ctx, cam, T.render(tube, { zoom: cam.zoom }), t); T.finish(ctx, t, env);
import { noise as vnoise } from '/engine/runtime.js';

export const W = globalThis.__W ?? 1920, H = globalThis.__H ?? 1080;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, p) => a + (b - a) * p;
export const smooth = (p) => { p = clamp(p); return p * p * (3 - 2 * p); };
export const prog = (t, a, d) => clamp((t - a) / d);
export const ease = {
  linear: (p) => clamp(p),
  in: (p) => { p = clamp(p); return p * p * p; },
  out: (p) => 1 - Math.pow(1 - clamp(p), 3),
  inOut: (p) => { p = clamp(p); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; },
  back: (p, s = 1.5) => { p = clamp(p); return p <= 0 ? 0 : 1 + (s + 1) * Math.pow(p - 1, 3) + s * Math.pow(p - 1, 2); },
};
export const ep = (t, a, d, fn = ease.out) => fn(prog(t, a, d));
export function rnd(seed) { let s = (seed * 9301 + 49297) % 233280; return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
export const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const noise = vnoise;

// ── phosphors ───────────────────────────────────────────────────────────────
/** One hue, four intensities. Meaning comes from brightness and inverse video, never from a second colour. */
export const PHOS = {
  amber: { bg: '#0c0904', fg: '#ffb444', bright: '#ffe2a8', dim: '#b07226', faint: '#5e3c14', glow: [255, 170, 70], floor: [0.045, 0.032, 0.014] },
  green: { bg: '#050b06', fg: '#5dff8a', bright: '#c8ffd6', dim: '#2f9e52', faint: '#1a4f2a', glow: [90, 255, 140], floor: [0.016, 0.04, 0.02] },
};
export const FONT = { mono: '"SF Mono", Menlo, Monaco, ui-monospace, monospace' };

// ── cues and repo data (same contract as gitkit) ────────────────────────────
export function cues(env) {
  const S = env.timing.sentences, words = S.flatMap((s) => s.words);
  const norm = (w) => String(w).toLowerCase().replace(/[^a-z0-9]/g, '');
  return {
    list: S,
    s: (i) => S[Math.min(i, S.length - 1)].start,
    e: (i) => S[Math.min(i, S.length - 1)].end,
    word(match, nth = 1) { const m = norm(match); let k = 0; for (const w of words) if (norm(w.w) === m && ++k === nth) return w.start; return null; },
    at(t) { let idx = 0; S.forEach((s, i) => { if (t >= s.start) idx = i; }); return idx; },
  };
}
export async function loadRepo(env) {
  const base = `/${env.ep}/repo`;
  const [meta, tree, readme] = await Promise.all([fetch(`${base}/meta.json`).then((r) => r.json()), fetch(`${base}/tree.txt`).then((r) => r.text()), fetch(`${base}/README.md`).then((r) => (r.ok ? r.text() : ''))]);
  return { meta, paths: tree.split('\n').map((l) => l.trim().replace(/^\d+\s+/, '')).filter(Boolean), readme, file: (p) => fetch(`${base}/src/${p}`).then((r) => r.text()) };
}

// ── the tube: a screen canvas + its character grid ──────────────────────────
/**
 * tube({ phosphor = 'amber', size = 30, lh = 1.46, pad = [112, 96] }) → the CRT screen. Build it once in setup().
 * { g (2D ctx of the 1920×1080 screen canvas), col (palette), cw, ch (cell px), cols, rows, x0, y0 }
 * Draw into it with the grid helpers, then T.render(tube) turns it into the lit tube image.
 */
export function tube(o = {}) {
  const c = new OffscreenCanvas(W, H), g = c.getContext('2d');
  const size = o.size ?? 30, col = PHOS[o.phosphor ?? 'amber'];
  g.font = `500 ${size}px ${FONT.mono}`;
  const cw = g.measureText('M').width, ch = Math.round(size * (o.lh ?? 1.46));
  const [px, py] = o.pad ?? [112, 96];
  const cols = Math.floor((W - px * 2) / cw), rows = Math.floor((H - py * 2) / ch);
  const x0 = Math.round((W - cols * cw) / 2), y0 = Math.round((H - rows * ch) / 2);
  const blur = new OffscreenCanvas(W / 4, H / 4);
  return { canvas: c, g, blur, bg: blur.getContext('2d'), col, size, cw, ch, cols, rows, x0, y0, opts: o };
}
/** clear(T) — black the screen (warm phosphor black). First call of the frame's screen drawing. */
export function clear(T) { const g = T.g; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.fillStyle = T.col.bg; g.fillRect(0, 0, W, H); }
/** cell → screen px: left/top of cell (col, row); cx/cy = its centre; by = text baseline */
export const xy = (T, col, row) => ({ x: T.x0 + col * T.cw, y: T.y0 + row * T.ch, cx: T.x0 + (col + 0.5) * T.cw, cy: T.y0 + (row + 0.5) * T.ch, by: T.y0 + row * T.ch + T.ch * 0.5 + T.size * 0.36 });
/** typed(t, t0, cps = 32) → characters visible for text typed from t0 at cps characters per second */
export const typed = (t, t0, cps = 32) => Math.max(0, Math.floor((t - t0) * cps));
const ink = (T, k) => (k === 'bright' ? T.col.bright : k === 'dim' ? T.col.dim : k === 'faint' ? T.col.faint : k === 'bg' ? T.col.bg : k && k.startsWith?.('#') ? k : T.col.fg);
/**
 * text(T, col, row, str, { n, tone = 'fg'|'bright'|'dim'|'faint', inverse, weight, scale }) — a string on the grid.
 * n = characters visible (typing); inverse = amber cells with black text (selection: the one thing that matters);
 * scale 2 = VT100 double-width, double-height line (each character takes 2 × 2 cells): for the line that must
 * still read when the camera pulls out to the room.
 * Returns the column after the last visible character.
 */
export function text(T, col, row, str, o = {}) {
  str = String(str); const n = Math.min(str.length, o.n ?? str.length); if (n <= 0) return col;
  const g = T.g, p = xy(T, col, row), s = str.slice(0, n), sc = o.scale ?? 1, cw = T.cw * sc, by = p.y + T.ch * sc * 0.5 + T.size * sc * 0.36;
  g.save(); g.globalAlpha = o.alpha ?? 1;
  if (o.inverse) { g.fillStyle = ink(T, o.tone ?? 'fg'); g.fillRect(p.x - 2, p.y + 3, n * cw + 4, T.ch * sc - 6); }
  g.font = `${o.weight ?? (o.tone === 'bright' ? 700 : 500)} ${T.size * sc}px ${FONT.mono}`; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
  g.fillStyle = o.inverse ? T.col.bg : ink(T, o.tone);
  for (let i = 0; i < s.length; i++) if (s[i] !== ' ') g.fillText(s[i], p.x + i * cw, by);   // per cell: the grid never drifts
  g.restore();
  return col + n * sc;
}
/** lines(T, col, row, list, { t, t0, cps, gap }) — a block of lines typed one after another; list items: string | { s, tone, inverse, pause } */
export function lines(T, col, row, list, o = {}) {
  let left = o.n ?? (o.t != null ? typed(o.t, o.t0 ?? 0, o.cps ?? 40) : Infinity), r = row, last = null;
  for (const it of list) {
    const L = typeof it === 'string' ? { s: it } : it;
    if (left <= 0) break;
    const k = Math.min(L.s.length, left); text(T, col, r, L.s, { ...L, n: k }); left -= L.s.length + (L.pause ?? 4); last = [col + k, r]; r += 1 + (L.gap ?? 0);
  }
  return last;
}
/** cursor(T, col, row, t, { on }) — the block cursor; blinks at 1 Hz (steady when `on` is forced true) */
export function cursor(T, col, row, t, o = {}) {
  const on = o.on ?? Math.floor(t * 1.9) % 2 === 0; if (!on) return;
  const p = xy(T, col, row); T.g.save(); T.g.fillStyle = ink(T, o.tone ?? 'fg'); T.g.fillRect(p.x + 1, p.y + 5, T.cw - 2, T.ch - 10); T.g.restore();
}
// box drawing is vector, through cell centres, so lines always join (fonts' box glyphs don't line up at every size)
function seg(T, pts, p, o) {
  const g = T.g; let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  let left = L * clamp(p); if (left <= 0) return;
  g.save(); g.strokeStyle = ink(T, o.tone); g.lineWidth = o.lw ?? 2.6; g.lineCap = 'square'; g.lineJoin = 'miter'; g.globalAlpha = o.alpha ?? 1;
  if (o.dash) g.setLineDash(o.dash);
  g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length && left > 0; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]), u = Math.min(1, left / d); g.lineTo(lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u)); left -= d; }
  g.stroke(); g.restore();
}
/** path(T, cells [[col,row]…], { p, tone, dash }) — a box-drawing line through cell centres, revealed along its length */
export function path(T, cells, o = {}) { seg(T, cells.map(([c, r]) => [xy(T, c, r).cx, xy(T, c, r).cy]), o.p ?? 1, o); }
/** arrow(T, cells, { p, tone }) — a path that ends in a ▶ head in the last cell (head appears when the line arrives) */
export function arrow(T, cells, o = {}) {
  const p = clamp(o.p ?? 1); path(T, cells, { ...o, p: clamp(p / 0.85) });
  if (p > 0.85) {
    const a = cells[cells.length - 2], b = cells[cells.length - 1], q = xy(T, b[0], b[1]), ang = Math.atan2(b[1] - a[1], b[0] - a[0]), s = T.cw * 0.62 * smooth((p - 0.85) / 0.15);
    const g = T.g; g.save(); g.fillStyle = ink(T, o.tone); g.globalAlpha = o.alpha ?? 1; g.translate(q.cx, q.cy); g.rotate(ang); g.beginPath(); g.moveTo(s * 0.7, 0); g.lineTo(-s * 0.6, -s * 0.62); g.lineTo(-s * 0.6, s * 0.62); g.closePath(); g.fill(); g.restore();
  }
}
/**
 * box(T, c0, r0, c1, r1, { p, title, tone, double, round = true, fill }) — a TUI panel: the frame draws itself
 * clockwise from the top-left (p), the title sits in the top edge (─┤ title ├─). Cells c0..c1 × r0..r1 inclusive.
 */
export function box(T, c0, r0, c1, r1, o = {}) {
  const p = clamp(o.p ?? 1); if (p <= 0) return;
  const a = xy(T, c0, r0), b = xy(T, c1, r1), x0 = a.cx, y0 = a.cy, x1 = b.cx, y1 = b.cy, r = o.round === false ? 0 : Math.min(T.cw * 0.6, 12);
  if (o.fill) { T.g.save(); T.g.globalAlpha = smooth(p) * (o.fillAlpha ?? 1); T.g.fillStyle = o.fill === true ? T.col.bg : o.fill; T.g.fillRect(x0, y0, x1 - x0, y1 - y0); T.g.restore(); }
  const pts = [];
  const arc = (cx, cy, a0) => { for (let k = 0; k <= 4; k++) { const an = a0 + (k / 4) * (Math.PI / 2); pts.push([cx + Math.cos(an) * r, cy + Math.sin(an) * r]); } };
  pts.push([x0 + r, y0]); arc(x1 - r, y0 + r, -Math.PI / 2); arc(x1 - r, y1 - r, 0); arc(x0 + r, y1 - r, Math.PI / 2); arc(x0 + r, y0 + r, Math.PI); pts.push([x0 + r, y0]);
  seg(T, pts, p, o);
  if (o.double) { const k = 5; seg(T, pts.map(([x, y]) => [x + (x < (x0 + x1) / 2 ? k : -k), y + (y < (y0 + y1) / 2 ? k : -k)]), p, { ...o, lw: 1.6 }); }
  if (o.title && p > 0.25) {
    const s = ` ${o.title} `, tc = c0 + 2, pt = xy(T, tc, r0), n = Math.ceil(s.length * clamp((p - 0.25) / 0.4));
    T.g.save(); T.g.fillStyle = T.col.bg; T.g.fillRect(pt.x - 2, pt.y + 4, n * T.cw + 4, T.ch - 8); T.g.restore();
    text(T, tc, r0, s, { n, tone: o.titleTone ?? 'bright', inverse: o.titleInverse });
  }
}
/** rule(T, c0, c1, row, { p, tone }) — a horizontal separator ─── across a panel */
export const rule = (T, c0, c1, row, o = {}) => path(T, [[c0, row], [c1, row]], { lw: 1.6, tone: 'dim', ...o });
/** bar(T, col, row, w, frac, { tone }) — a progress bar [█████░░░░] in w cells */
export function bar(T, col, row, w, frac, o = {}) {
  const p = xy(T, col, row), n = Math.round(w * clamp(frac)), g = T.g;
  g.save(); g.fillStyle = ink(T, o.tone ?? 'fg'); for (let i = 0; i < n; i++) g.fillRect(p.x + i * T.cw + 1, p.y + 8, T.cw - 2, T.ch - 16);
  g.fillStyle = T.col.faint; for (let i = n; i < w; i++) g.fillRect(p.x + i * T.cw + 1, p.y + 8, T.cw - 2, T.ch - 16); g.restore();
}
/** status(T, row, left, right, { p }) — a full-width status bar (TUI footer): a faint band, left text, right text */
export function status(T, row, left, right = '', o = {}) {
  const p = clamp(o.p ?? 1); if (p <= 0) return;
  const pt = xy(T, 0, row), w = T.cols * T.cw * ease.out(p);
  T.g.save(); T.g.fillStyle = T.col.faint; T.g.globalAlpha = 0.75; T.g.fillRect(pt.x - 6, pt.y + 3, w + 12, T.ch - 6); T.g.restore();
  T.g.save(); T.g.beginPath(); T.g.rect(pt.x - 6, pt.y, w + 12, T.ch); T.g.clip();
  text(T, 1, row, left, { tone: o.tone ?? 'fg', n: Math.floor(left.length * clamp(p * 1.5 - 0.3)) });
  if (right) text(T, T.cols - right.length - 1, row, right, { tone: 'bright' });
  T.g.restore();
}

// ── banner: block letters in our own type (5×7 cells per glyph) ─────────────
const GLYPHS = {
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'], B: ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
  C: ['01111', '10000', '10000', '10000', '10000', '10000', '01111'], D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'], F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
  G: ['01111', '10000', '10000', '10011', '10001', '10001', '01111'], H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  I: ['11111', '00100', '00100', '00100', '00100', '00100', '11111'], J: ['00111', '00010', '00010', '00010', '10010', '10010', '01100'],
  K: ['10001', '10010', '10100', '11000', '10100', '10010', '10001'], L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'], N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'], P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
  Q: ['01110', '10001', '10001', '10001', '10101', '10010', '01101'], R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'], T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'], V: ['10001', '10001', '10001', '10001', '10001', '01010', '00100'],
  W: ['10001', '10001', '10001', '10101', '10101', '10101', '01010'], X: ['10001', '10001', '01010', '00100', '01010', '10001', '10001'],
  Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'], Z: ['11111', '00001', '00010', '00100', '01000', '10000', '11111'],
  0: ['01110', '10011', '10101', '10101', '10101', '11001', '01110'], 1: ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  2: ['01110', '10001', '00001', '00110', '01000', '10000', '11111'], 3: ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
  4: ['00010', '00110', '01010', '10010', '11111', '00010', '00010'], 5: ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
  6: ['00110', '01000', '10000', '11110', '10001', '10001', '01110'], 7: ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  8: ['01110', '10001', '10001', '01110', '10001', '10001', '01110'], 9: ['01110', '10001', '10001', '01111', '00001', '00010', '01100'],
  '-': ['00000', '00000', '00000', '11111', '00000', '00000', '00000'], '/': ['00001', '00010', '00010', '00100', '01000', '01000', '10000'],
  '.': ['00000', '00000', '00000', '00000', '00000', '01100', '01100'], ' ': ['00000', '00000', '00000', '00000', '00000', '00000', '00000'],
};
/** bannerWidth(str, px) → width in screen px of banner(str) with pixel size px */
export const bannerWidth = (str, px = 22) => String(str).length * 6 * px - px;
/**
 * banner(T, str, x, y, { px = 22, p, tone = 'bright', shadow = true }) — the repo's name in block letters, printed
 * row by row (p). x, y in screen px (top-left). A dim drop shadow sits one pixel down-right, ANSI-shadow style.
 */
export function banner(T, str, x, y, o = {}) {
  const px = o.px ?? 22, p = clamp(o.p ?? 1), g = T.g, chars = String(str).toUpperCase().split(''), rowsShown = 7 * p;
  for (const pass of o.shadow === false ? [1] : [0, 1]) {
    g.save(); g.fillStyle = pass ? ink(T, o.tone ?? 'bright') : T.col.faint;
    chars.forEach((chr, i) => {
      const gl = GLYPHS[chr] ?? GLYPHS[' '];
      for (let r = 0; r < 7; r++) {
        const k = clamp(rowsShown - r); if (k <= 0) continue;
        for (let c = 0; c < 5; c++) if (gl[r][c] === '1') { g.globalAlpha = k; g.fillRect(x + (i * 6 + c) * px + (pass ? 0 : px * 0.28), y + r * px + (pass ? 0 : px * 0.28), px - 3, px - 3); }
      }
    });
    g.restore();
  }
}

// ── the CRT pass (WebGL) ────────────────────────────────────────────────────
let GL = null;
const VS = 'attribute vec2 a; varying vec2 v; void main(){ v = vec2(a.x*0.5+0.5, 0.5-a.y*0.5); gl_Position = vec4(a,0.,1.); }';
const FS = `precision highp float; varying vec2 v;
uniform sampler2D S, B; uniform vec2 R; uniform float K, SC, BL, VG, PW; uniform vec3 FL;
void main(){
  vec2 c = v*2.0-1.0; c.y /= PW;                                   // PW < 1 squeezes the picture into a line (power-on)
  float r2 = dot(c*vec2(1.0, 0.82), c*vec2(1.0, 0.82));
  vec2 w = c*(1.0 + K*r2); vec2 uv = w*0.5+0.5;
  vec2 q = abs(w) - vec2(0.955); float cd = length(max(q, 0.0)) - 0.045;   // rounded tube corners, soft edge
  float m = 1.0 - smoothstep(-0.003, 0.003, cd);
  vec3 col = texture2D(S, uv).rgb;
  vec3 bl = texture2D(B, uv).rgb;
  col += bl*BL;
  float sl = 0.5 + 0.5*cos(uv.y*R.y*6.2831853/3.0);                // a scanline every 3 source rows
  col *= 1.0 - SC*(1.0 - sl);
  col *= 1.0 - VG*pow(clamp(r2*0.5, 0.0, 1.0), 1.6);
  col = max(col, FL);
  gl_FragColor = vec4(col, m);
}`;
function glInit() {
  if (GL) return GL;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const gl = c.getContext('webgl', { premultipliedAlpha: false, preserveDrawingBuffer: true, antialias: false, alpha: true });
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const tex = () => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t; };
  const U = (n) => gl.getUniformLocation(pr, n);
  GL = { c, gl, tS: tex(), tB: tex(), u: { S: U('S'), B: U('B'), R: U('R'), K: U('K'), SC: U('SC'), BL: U('BL'), VG: U('VG'), PW: U('PW'), FL: U('FL') } };
  return GL;
}
/**
 * render(T, { zoom = 1, curve = 0.045, scan = 0.32, bloom = 0.9, vignette = 0.55, power = 1 }) → the lit tube image
 * (a canvas with transparent corners). Call once per frame after drawing the screen. zoom = the camera's zoom
 * (scanlines fade out as the tube gets small, so they never moiré); power < 1 = the tube switching on.
 */
export function render(T, o = {}) {
  const G = glInit(), gl = G.gl, z = o.zoom ?? 1;
  const b = T.bg; b.setTransform(1, 0, 0, 1, 0, 0); b.globalCompositeOperation = 'source-over'; b.filter = 'none'; b.globalAlpha = 1;
  b.fillStyle = '#000'; b.fillRect(0, 0, T.blur.width, T.blur.height);
  b.filter = 'blur(2.5px)'; b.drawImage(T.canvas, 0, 0, T.blur.width, T.blur.height);
  b.globalCompositeOperation = 'lighter'; b.filter = 'blur(10px)'; b.globalAlpha = 0.7; b.drawImage(T.canvas, 0, 0, T.blur.width, T.blur.height);
  b.filter = 'none'; b.globalAlpha = 1; b.globalCompositeOperation = 'source-over';
  gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, G.tS); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, T.canvas); gl.uniform1i(G.u.S, 0);
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, G.tB); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, T.blur); gl.uniform1i(G.u.B, 1);
  gl.uniform2f(G.u.R, W, H); gl.uniform1f(G.u.K, o.curve ?? 0.045); gl.uniform1f(G.u.SC, (o.scan ?? 0.32) * smooth((z - 0.62) / 0.3));
  gl.uniform1f(G.u.BL, o.bloom ?? 0.9); gl.uniform1f(G.u.VG, o.vignette ?? 0.55); gl.uniform1f(G.u.PW, Math.max(0.004, o.power ?? 1)); gl.uniform3f(G.u.FL, ...T.col.floor);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  return G.c;
}

// ── the room and the camera ─────────────────────────────────────────────────
/**
 * camera(t, keys) → { x, y, zoom } in ROOM coordinates, where the tube is the rectangle (0, 0)–(1920, 1080).
 * zoom 1 at (960, 540) = the tube fills the frame (inside the CRT); zoom ~0.55 = the monitor on its desk.
 * keys { t, x, y, zoom, ease = 'inOut'|'smooth'|'out'|'linear', cut }. Zoom interpolates in log space.
 */
export function camera(t, keys, { drift = 1 } = {}) {
  let i = 0;
  while (i < keys.length - 1 && t >= keys[i + 1].t) i++;
  const a = keys[i], b = keys[i + 1];
  let x = a.x ?? W / 2, y = a.y ?? H / 2, z = a.zoom ?? 1;
  if (b && !b.cut && t > a.t) {
    const raw = clamp((t - a.t) / (b.t - a.t)), fn = b.ease === 'smooth' ? smooth : b.ease === 'linear' ? clamp : b.ease === 'out' ? ease.out : ease.inOut, p = fn(raw);
    x = lerp(x, b.x ?? W / 2, p); y = lerp(y, b.y ?? H / 2, p); z = Math.exp(lerp(Math.log(z), Math.log(b.zoom ?? 1), p));
  }
  const d = drift * 2.5 / z;
  return { x: x + vnoise(t * 0.21, 3) * d, y: y + vnoise(t * 0.17, 9) * d, zoom: z };
}
/**
 * room(ctx, cam, tubeImage, t, { glow = 1 }) — draws the dim room, the monitor on its desk, and the tube image in
 * its bezel, through cam. At zoom 1 only the tube (and its bezel at the curved corners) is seen.
 */
export function room(ctx, cam, img, t, o = {}) {
  const col = o.col ?? PHOS.amber, [gr, gg, gb] = col.glow, k = o.glow ?? 1;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#060504'; ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(cam.zoom, cam.zoom); ctx.translate(-cam.x, -cam.y);
  // wall: a warm spill of screen light, falling off into the dark
  let g = ctx.createRadialGradient(960, 560, 200, 960, 700, 2900);
  g.addColorStop(0, `rgba(${gr},${gg},${gb},${0.13 * k})`); g.addColorStop(0.45, `rgba(${gr},${gg},${gb},${0.035 * k})`); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(-3000, -2000, 7920, 5200);
  // desk top: a dark surface from the base line down, lit in front of the monitor
  const deskY = 1395;
  ctx.fillStyle = '#100c08'; ctx.fillRect(-3000, deskY, 7920, 2200);
  g = ctx.createRadialGradient(960, deskY, 50, 960, deskY + 200, 1500); g.addColorStop(0, `rgba(${gr},${gg},${gb},${0.16 * k})`); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(-1500, deskY, 4920, 1800);
  ctx.fillStyle = `rgba(${gr},${gg},${gb},${0.10 * k})`; ctx.fillRect(-3000, deskY, 7920, 3);   // where the desk meets the wall
  // keyboard: a low slab in front, its key rows picked out by the glow
  ctx.save(); ctx.translate(960, deskY + 215);
  ctx.fillStyle = '#1b1712'; ctx.beginPath(); ctx.moveTo(-740, -70); ctx.lineTo(740, -70); ctx.lineTo(800, 95); ctx.lineTo(-800, 95); ctx.closePath(); ctx.fill();
  ctx.fillStyle = `rgba(${gr},${gg},${gb},${0.07 * k})`; ctx.fillRect(-740, -70, 1480, 4);
  for (let r = 0; r < 4; r++) { const yy = -46 + r * 36, wv = 700 + r * 18; ctx.fillStyle = `rgba(${gr},${gg},${gb},${(0.11 + r * 0.03) * k})`; for (let x = -wv; x < wv - 50; x += 90) ctx.fillRect(x + 8, yy, 70, 4); }
  ctx.restore();
  // stand: a short swivel base
  ctx.fillStyle = '#1d1a16'; ctx.beginPath(); ctx.moveTo(760, 1262); ctx.lineTo(1160, 1262); ctx.lineTo(1230, 1350); ctx.lineTo(690, 1350); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#26221d'; roundRect(ctx, 560, 1344, 800, 56, 24); ctx.fill();
  // the case seen a little from above: its top recedes towards the back (a CRT is deep)
  g = ctx.createLinearGradient(0, -330, 0, -140); g.addColorStop(0, '#1c1915'); g.addColorStop(1, '#35302a');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-60, -146); ctx.lineTo(1980, -146); ctx.lineTo(1740, -318); ctx.quadraticCurveTo(1730, -330, 1700, -330); ctx.lineTo(220, -330); ctx.quadraticCurveTo(190, -330, 180, -318); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 14; i++) { ctx.fillStyle = 'rgba(0,0,0,0.28)'; const vx = 520 + i * 64; ctx.beginPath(); ctx.moveTo(vx, -300); ctx.lineTo(vx + 26, -300); ctx.lineTo(vx + 30, -180); ctx.lineTo(vx + 2, -180); ctx.closePath(); ctx.fill(); }
  // the front: warm dark plastic, lit from the front by its own screen
  g = ctx.createLinearGradient(0, -160, 0, 1300); g.addColorStop(0, '#302b25'); g.addColorStop(0.5, '#26231e'); g.addColorStop(1, '#1a1814');
  ctx.fillStyle = g; roundRect(ctx, -150, -150, 2220, 1420, 96); ctx.fill();
  ctx.strokeStyle = 'rgba(255,235,200,0.07)'; ctx.lineWidth = 4; roundRect(ctx, -146, -146, 2212, 1412, 94); ctx.stroke();
  // the bevel sloping in to the tube, then the dark recess, with the glow on its inner edge
  g = ctx.createLinearGradient(0, -90, 0, 1170); g.addColorStop(0, '#11100d'); g.addColorStop(0.55, '#1f1c18'); g.addColorStop(1, '#2c2822');
  ctx.fillStyle = g; roundRect(ctx, -92, -86, 2104, 1252, 92); ctx.fill();
  ctx.fillStyle = '#0a0907'; roundRect(ctx, -40, -34, 2000, 1148, 76); ctx.fill();
  g = ctx.createRadialGradient(960, 540, 700, 960, 540, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(${gr},${gg},${gb},${0.12 * k})`);
  ctx.fillStyle = g; roundRect(ctx, -92, -86, 2104, 1252, 92); ctx.fill();
  // chin: power lamp, small vents (no logos)
  ctx.fillStyle = `rgba(${gr},${gg},${gb},${0.85 * k})`; ctx.beginPath(); ctx.arc(1920, 1214, 9, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; for (let i = 0; i < 9; i++) { roundRect(ctx, 80 + i * 34, 1198, 18, 32, 6); ctx.fill(); }
  // the tube
  ctx.drawImage(img, 0, 0, W, H);
  // glass: a faint sheen across the top-left of the tube
  g = ctx.createLinearGradient(0, 0, 900, 700); g.addColorStop(0, 'rgba(255,240,220,0.05)'); g.addColorStop(0.5, 'rgba(255,240,220,0.012)'); g.addColorStop(1, 'rgba(255,240,220,0)');
  ctx.fillStyle = g; roundRect(ctx, 20, 18, 1880, 1044, 70); ctx.fill();
  ctx.restore();
}
function roundRect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }

// ── screen-space finish ─────────────────────────────────────────────────────
/** source(T, text, { alpha }) — the source tag, lettered dim at the bottom right OF THE SCREEN (part of the TUI) */
export function source(T, str, { alpha = 1, row } = {}) { if (alpha <= 0) return; text(T, Math.max(0, T.cols - str.length), row ?? T.rows - 1, str, { tone: 'dim', alpha }); }
/** the gitframe wordmark on the screen (top-left cell area), for the first seconds of a hook */
export function brand(T, { alpha = 1, col = 0, row = 0 } = {}) { if (alpha <= 0) return; text(T, col, row, '● gitframe', { tone: 'dim', alpha }); }
/**
 * endCard(T, meta, { p, line }) — the closing screen: owner/name in block letters, URL, licence, stars, commit,
 * "explained by gitframe", typed out. Draw it into the tube (clear first) during the verdict's last seconds.
 */
export function endCard(T, meta, { p = 1, t = 0, line = '' } = {}) {
  const [owner, name] = meta.repo.split('/'), px = Math.min(26, Math.floor((T.cols * T.cw) / (name.length * 6)));
  banner(T, name, T.x0, xy(T, 0, 2).y, { px, p: clamp(p * 2) });
  const d = new Date(meta.checked + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  const L = [{ s: `${owner}/${name}`, tone: 'bright' }, ...(line ? [{ s: line }] : []), { s: meta.url.replace(/^https?:\/\//, '') }, { s: `${meta.license} · ★ ${Number(meta.stars).toLocaleString('en-US')} as of ${d} · commit ${meta.commit.sha.slice(0, 7)}`, tone: 'dim' }, { s: '' }, { s: 'explained by gitframe · frame everything', tone: 'dim' }];
  const last = lines(T, 0, 10, L, { n: Math.floor(p * 260) });
  if (last) cursor(T, last[0], last[1], t);
}
/** finish(ctx, t, { dur, fadeIn = 0.35, fadeOut = 0.4, grain = 0.03 }) — last call: a breath of film grain, fades to black */
export function finish(ctx, t, { dur = 0, fadeIn = 0.35, fadeOut = 0.4, grain = 0.03 } = {}) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (grain > 0) { const r = rnd(Math.floor(t * 30) + 5); ctx.globalAlpha = grain; for (let i = 0; i < 1600; i++) { ctx.fillStyle = r() > 0.5 ? '#fff' : '#000'; ctx.fillRect(r() * W, r() * H, 2, 2); } }
  const k = Math.max(fadeIn ? 1 - smooth(prog(t, 0, fadeIn)) : 0, fadeOut && dur ? smooth(prog(t, dur - fadeOut, fadeOut)) : 0);
  if (k > 0) { ctx.globalAlpha = k; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); }
  ctx.restore();
}
