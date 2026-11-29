// gitui — 2D drawing for what appears ON the glass cards and the display: terminals, code, markdown, chat,
// file trees, a repo header. Pure canvas 2D, no DOM. Every function draws into a rectangle and returns the y
// where its content ended, so callers can stack. Text is the repo's own (quoted from repo/src at the pinned
// commit) or plainly labelled as illustrative by the scene.

export const PAL = {
  bg: '#0b0f14', panel: '#11171e', panel2: '#161e27', line: '#243041',
  text: '#e8edf2', dim: '#8a96a3', faint: '#56616d',
  green: '#46c96b', amber: '#f0b429', red: '#ff6b5b', blue: '#5aa9ff', violet: '#b392f0', cyan: '#4fd1c5', pink: '#f78fb3',
};
export const FONTS = {
  sans: 'system-ui, "Helvetica Neue", Helvetica, sans-serif',
  mono: '"SF Mono", Menlo, ui-monospace, monospace',
  serif: '"New York", "Iowan Old Style", Georgia, serif',
};

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
function rrect(g, x, y, w, h, r = 12) {
  r = Math.min(r, w / 2, h / 2);
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}
function wrap(g, text, maxW) {
  const out = [];
  for (const para of String(text).split('\n')) {
    let line = '';
    for (const w of para.split(' ')) {
      if (line && g.measureText(`${line} ${w}`).width > maxW) { out.push(line); line = w; } else line = line ? `${line} ${w}` : w;
    }
    out.push(line);
  }
  return out;
}

/** window chrome: rounded dark panel with three dots and a title. Returns the content rect { x, y, w, h }. */
function windowFrame(g, x, y, w, h, { title = '', s = 1, fill = PAL.panel, bar = PAL.panel2 } = {}) {
  const r = 18 * s, bh = 52 * s;
  rrect(g, x, y, w, h, r); g.fillStyle = fill; g.fill();
  g.save(); rrect(g, x, y, w, h, r); g.clip();
  g.fillStyle = bar; g.fillRect(x, y, w, bh);
  g.fillStyle = PAL.line; g.fillRect(x, y + bh - 1, w, 1.5);
  g.restore();
  ['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(x + 28 * s + i * 24 * s, y + bh / 2, 7 * s, 0, Math.PI * 2); g.fill(); });
  if (title) { g.fillStyle = PAL.dim; g.font = `500 ${20 * s}px ${FONTS.sans}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(title, x + w / 2, y + bh / 2 + 1); }
  g.strokeStyle = 'rgba(255,255,255,0.06)'; g.lineWidth = 1.5; rrect(g, x + 0.75, y + 0.75, w - 1.5, h - 1.5, r); g.stroke();
  return { x: x + 30 * s, y: y + bh + 24 * s, w: w - 60 * s, h: h - bh - 48 * s };
}

const TERM = { cmd: PAL.text, out: '#c3ccd5', dim: PAL.dim, ok: PAL.green, err: PAL.red, warn: PAL.amber, info: PAL.blue, claude: '#e8a87c', user: PAL.text };
/**
 * terminal lines: [{ t: 'text', c: 'cmd'|'out'|'dim'|'ok'|'err'|'warn'|'info'|'claude'|'user', p?: '$ ' }]
 * opts: { size = 26, typed: number of visible characters across all lines (Infinity = all), cursor: t for blink,
 *         from: first line index to show (scroll), lh = line height factor }
 */
function terminal(g, x, y, w, h, lines, { size = 26, typed = Infinity, cursor = null, from = 0, lh = 1.5 } = {}) {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  g.font = `400 ${size}px ${FONTS.mono}`; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
  let left = typed, yy = y + size, cx = x, cy = yy;
  const L = size * lh;
  for (let i = from; i < lines.length; i++) {
    const ln = typeof lines[i] === 'string' ? { t: lines[i], c: 'out' } : lines[i];
    const prefix = ln.p ?? (ln.c === 'cmd' ? '$ ' : ln.c === 'user' ? '> ' : ln.c === 'claude' ? '⏺ ' : '');
    const full = prefix + ln.t;
    const rows = wrap(g, full, w);
    for (let r = 0; r < rows.length; r++) {
      if (left <= 0) break;
      const vis = rows[r].slice(0, Math.max(0, Math.floor(left)));
      left -= rows[r].length + (r === rows.length - 1 ? 1 : 0);
      if (r === 0 && prefix) {
        g.fillStyle = ln.c === 'cmd' ? PAL.green : ln.c === 'claude' ? TERM.claude : PAL.dim;
        g.fillText(vis.slice(0, prefix.length), x, yy);
        g.fillStyle = TERM[ln.c] || TERM.out; g.fillText(vis.slice(prefix.length), x + g.measureText(prefix).width, yy);
      } else { g.fillStyle = TERM[ln.c] || TERM.out; g.fillText(vis, x, yy); }
      cx = x + g.measureText(vis).width; cy = yy;
      yy += L;
    }
    if (left <= 0) break;
    if (ln.gap) yy += L * ln.gap;
  }
  if (cursor != null && Math.floor(cursor * 2) % 2 === 0) { g.fillStyle = PAL.text; g.fillRect(cx + 3, cy - size * 0.82, size * 0.55, size * 1.02); }
  g.restore();
  return yy;
}

// minimal highlighter: enough to read code at a glance, never meant to be a parser
const KW = /\b(import|from|export|default|const|let|var|function|return|if|else|for|while|async|await|class|new|def|self|None|True|False|in|not|and|or|try|except|with|as|pass|yield|lambda|public|private|static|void|int|string|bool)\b/g;
function tokens(line, lang) {
  if (lang === 'md') {
    if (/^#{1,6}\s/.test(line)) return [[line, PAL.blue, 700]];
    if (/^\s*([-*]|\d+\.)\s/.test(line)) { const m = line.match(/^(\s*(?:[-*]|\d+\.)\s)(.*)$/); return [[m[1], PAL.amber], ...inlineMd(m[2])]; }
    if (/^\s*>/.test(line)) return [[line, PAL.dim]];
    if (/^---/.test(line)) return [[line, PAL.faint]];
    return inlineMd(line);
  }
  if (lang === 'sh' && /^\s*#/.test(line)) return [[line, PAL.faint]];
  const cm = lang === 'py' || lang === 'sh' || lang === 'yaml' ? line.indexOf('#') : line.indexOf('//');
  const code = cm >= 0 ? line.slice(0, cm) : line, comment = cm >= 0 ? line.slice(cm) : '';
  const out = []; let last = 0;
  const re = /("[^"]*"|'[^']*'|`[^`]*`)|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_][\w]*(?=\())/g; let m;
  const pushPlain = (s) => { let l2 = 0; s.replace(KW, (k, _a, off) => { if (off > l2) out.push([s.slice(l2, off), PAL.text]); out.push([k, PAL.violet]); l2 = off + k.length; return k; }); if (l2 < s.length) out.push([s.slice(l2), PAL.text]); };
  if (lang === 'yaml' && /^\s*[\w-]+:/.test(code)) { const k = code.match(/^(\s*[\w-]+:)(.*)$/); return [[k[1], PAL.blue], [k[2], PAL.text], ...(comment ? [[comment, PAL.faint]] : [])]; }
  while ((m = re.exec(code))) { if (m.index > last) pushPlain(code.slice(last, m.index)); out.push([m[0], m[1] ? PAL.green : m[2] ? PAL.amber : PAL.blue]); last = m.index + m[0].length; }
  if (last < code.length) pushPlain(code.slice(last));
  if (comment) out.push([comment, PAL.faint]);
  return out;
}
function inlineMd(s) {
  const out = []; let last = 0; const re = /(`[^`]+`)|(\*\*[^*]+\*\*)/g; let m;
  while ((m = re.exec(s))) { if (m.index > last) out.push([s.slice(last, m.index), PAL.text]); out.push(m[1] ? [m[1].slice(1, -1), PAL.green] : [m[2].slice(2, -2), PAL.text, 700]); last = m.index + m[0].length; }
  if (last < s.length) out.push([s.slice(last), PAL.text]);
  return out;
}
/**
 * code: src (string) shown from line `from`, with optional line numbers, highlighted lines and a reveal.
 * opts: { lang: 'md'|'js'|'py'|'sh'|'yaml'|'txt', size = 24, from = 0, numbers = true, hl: [lineIdx…] (0-based in src),
 *         hlColor, reveal: 0..1 (lines appear top-down), dimOthers: 0..1 }
 */
function code(g, x, y, w, h, src, { lang = 'txt', size = 24, from = 0, numbers = true, numberFrom = 1, hl = [], hlColor = 'rgba(70,201,107,0.16)', reveal = 1, dimOthers = 0, wrap: wrapLong = false, scroll = 0 } = {}) {
  let lines = String(src).replace(/\t/g, '  ').split('\n');
  let srcIdx = lines.map((_, i) => i);
  g.font = `400 ${size}px ${FONTS.mono}`;
  if (wrapLong) {   // soft wrap at the box width; continuation rows keep the source line's index (no number shown)
    const gut = numbers ? g.measureText(String(lines.length + numberFrom)).width + size * 1.2 : 0;
    const maxC = Math.max(8, Math.floor((w - gut) / g.measureText('M').width));
    const L2 = [], I2 = [];
    lines.forEach((ln, i) => { if (ln.length <= maxC) { L2.push(ln); I2.push(i); return; } const ind = ln.match(/^\s*/)[0]; let rest = ln, first = true; while (rest.length) { let cut = rest.length <= maxC ? rest.length : rest.lastIndexOf(' ', maxC); if (cut <= ind.length) cut = maxC; L2.push((first ? '' : ind + '  ') + rest.slice(0, cut)); I2.push(first ? i : -1 - i); rest = rest.slice(cut).replace(/^ /, ''); first = false; } });
    lines = L2; srcIdx = I2;
  }
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  g.font = `400 ${size}px ${FONTS.mono}`; g.textBaseline = 'alphabetic';
  const L = size * 1.55, gutter = numbers ? g.measureText(String(srcIdx.length + numberFrom)).width + size * 1.2 : 0;
  const maxRows = Math.ceil(h / L) + 2, n = Math.ceil(maxRows * clamp(reveal));
  const sc = from + scroll, f0 = Math.floor(sc), off = (sc - f0) * L;   // fractional scroll
  let row = 0;
  for (let i = f0; i < lines.length && row < n; i++) {
    const yy = y + row * L + size * 1.05 - off;
    const si = srcIdx[i] ?? i, own = si >= 0 ? si : -1 - si;
    const isHl = hl.includes(own);
    if (isHl) { g.fillStyle = hlColor; g.fillRect(x - 8, yy - size * 1.05, w + 16, L); g.fillStyle = PAL.green; g.fillRect(x - 8, yy - size * 1.05, 4, L); }
    g.globalAlpha = dimOthers && hl.length && !isHl ? 1 - dimOthers * 0.7 : 1;
    if (numbers && si >= 0) { g.fillStyle = PAL.faint; g.textAlign = 'right'; g.font = `400 ${size}px ${FONTS.mono}`; g.fillText(String(own + numberFrom), x + gutter - size * 0.8, yy); }
    g.textAlign = 'left'; let xx = x + gutter;
    for (const [s, c, wt] of tokens(lines[i], lang)) { g.font = `${wt || 400} ${size}px ${FONTS.mono}`; g.fillStyle = c; g.fillText(s, xx, yy); xx += g.measureText(s).width; }
    g.globalAlpha = 1;
    row++;
  }
  g.restore();
  return y + row * L;
}

/** markdown, rendered (headings, paragraphs, bullets, fenced code, inline code). opts: { size = 26, reveal = 1, width } */
function md(g, x, y, w, h, text, { size = 26, reveal = 1, color = PAL.text } = {}) {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  const blocks = []; let fence = null;
  for (const raw of String(text).split('\n')) {
    if (/^```/.test(raw)) { if (fence) { blocks.push({ k: 'code', t: fence.join('\n') }); fence = null; } else fence = []; continue; }
    if (fence) { fence.push(raw); continue; }
    if (!raw.trim()) { blocks.push({ k: 'gap' }); continue; }
    const hm = raw.match(/^(#{1,4})\s+(.*)$/);
    if (hm) { blocks.push({ k: 'h', lvl: hm[1].length, t: hm[2] }); continue; }
    const bm = raw.match(/^\s*([-*]|\d+\.)\s+(.*)$/);
    if (bm) { blocks.push({ k: 'li', t: bm[2], mark: /\d/.test(bm[1]) ? bm[1] : '•' }); continue; }
    blocks.push({ k: 'p', t: raw });
  }
  const total = blocks.length, n = Math.ceil(total * clamp(reveal));
  let yy = y;
  for (let i = 0; i < n; i++) {
    const b = blocks[i];
    if (b.k === 'gap') { yy += size * 0.5; continue; }
    if (b.k === 'h') { const s = size * [0, 1.7, 1.35, 1.15, 1.05][b.lvl]; g.font = `700 ${s}px ${FONTS.sans}`; g.fillStyle = color; for (const l of wrap(g, b.t, w)) { yy += s * 1.25; g.fillText(l, x, yy); } yy += s * 0.35; if (b.lvl <= 2) { g.fillStyle = PAL.line; g.fillRect(x, yy, w, 2); yy += size * 0.4; } continue; }
    if (b.k === 'code') { const lines = b.t.split('\n'); const ch = lines.length * size * 1.45 + size; rrect(g, x, yy + size * 0.3, w, ch, 10); g.fillStyle = 'rgba(255,255,255,0.05)'; g.fill(); code(g, x + size * 0.6, yy + size * 0.6, w - size * 1.2, ch, b.t, { lang: 'sh', size: size * 0.86, numbers: false }); yy += ch + size * 0.6; continue; }
    g.font = `400 ${size}px ${FONTS.sans}`;
    const indent = b.k === 'li' ? size * 1.3 : 0;
    const rows = wrapRich(g, b.t, w - indent, size);
    rows.forEach((row, ri) => {
      yy += size * 1.45;
      if (ri === 0 && b.k === 'li') { g.fillStyle = PAL.dim; g.font = `500 ${size}px ${FONTS.sans}`; g.fillText(b.mark, x, yy); }
      let xx = x + indent;
      for (const [s, c, wt, mono] of row) { g.font = `${wt || 400} ${mono ? size * 0.9 : size}px ${mono ? FONTS.mono : FONTS.sans}`; g.fillStyle = c === PAL.text ? color : c; g.fillText(s, xx, yy); xx += g.measureText(s).width; }
    });
    yy += size * 0.25;
  }
  g.restore();
  return yy;
}
function wrapRich(g, text, maxW, size) {
  const segs = inlineMd(text).map(([s, c, wt]) => [s, c, wt, c === PAL.green]);
  const rows = [[]]; let x = 0;
  for (const [s, c, wt, mono] of segs) {
    for (const word of s.split(/(\s+)/)) {
      if (!word) continue;
      g.font = `${wt || 400} ${mono ? size * 0.9 : size}px ${mono ? FONTS.mono : FONTS.sans}`;
      const ww = g.measureText(word).width;
      if (x + ww > maxW && x > 0 && word.trim()) { rows.push([]); x = 0; }
      if (!word.trim() && x === 0) continue;
      rows[rows.length - 1].push([word, c, wt, mono]); x += ww;
    }
  }
  return rows;
}

/**
 * chat: a coding-agent session. turns = [{ who: 'user'|'agent'|'tool', text, n?: visible chars }]
 * The agent's lines get a soft orange dot, tool calls a mono box. opts: { size = 26 }
 */
function chat(g, x, y, w, h, turns, { size = 26 } = {}) {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  let yy = y;
  for (const tn of turns) {
    const vis = tn.n == null ? tn.text : tn.text.slice(0, Math.max(0, Math.floor(tn.n)));
    if (!vis && tn.n != null) break;
    if (tn.who === 'user') {
      g.font = `500 ${size}px ${FONTS.sans}`; const rows = wrap(g, vis, w - size * 2.2);
      const bh = rows.length * size * 1.4 + size * 0.9; rrect(g, x, yy, w, bh, 12); g.fillStyle = 'rgba(255,255,255,0.06)'; g.fill();
      g.fillStyle = PAL.dim; g.fillText('>', x + size * 0.6, yy + size * 1.25);
      g.fillStyle = PAL.text; rows.forEach((r, i) => g.fillText(r, x + size * 1.6, yy + size * 1.25 + i * size * 1.4));
      yy += bh + size * 0.8;
    } else if (tn.who === 'tool') {
      g.font = `400 ${size * 0.85}px ${FONTS.mono}`; const rows = wrap(g, vis, w - size * 2);
      const bh = rows.length * size * 1.25 + size * 0.8; g.strokeStyle = PAL.line; g.lineWidth = 2; rrect(g, x + size * 1.6, yy, w - size * 1.6, bh, 10); g.stroke();
      g.fillStyle = PAL.dim; rows.forEach((r, i) => g.fillText(r, x + size * 2.2, yy + size * 1.05 + i * size * 1.25));
      yy += bh + size * 0.7;
    } else {
      g.font = `400 ${size}px ${FONTS.sans}`; const rows = wrap(g, vis, w - size * 1.6);
      g.fillStyle = '#e8a87c'; g.beginPath(); g.arc(x + size * 0.45, yy + size * 0.85, size * 0.22, 0, Math.PI * 2); g.fill();
      g.fillStyle = PAL.text; rows.forEach((r, i) => g.fillText(r, x + size * 1.6, yy + size * 1.05 + i * size * 1.45));
      yy += rows.length * size * 1.45 + size * 0.7;
    }
  }
  g.restore();
  return yy;
}

/** file tree from paths (strings). opts: { size = 24, hl: [paths], open: depth, max rows } */
function fileTree(g, x, y, w, h, paths, { size = 24, hl = [], reveal = 1, dim = 0 } = {}) {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  const rows = []; const seen = new Set();
  for (const p of paths) {
    const parts = p.split('/');
    for (let d = 0; d < parts.length; d++) {
      const key = parts.slice(0, d + 1).join('/');
      if (seen.has(key)) continue; seen.add(key);
      rows.push({ name: parts[d], depth: d, dir: d < parts.length - 1, key });
    }
  }
  const L = size * 1.6, n = Math.ceil(rows.length * clamp(reveal));
  rows.slice(0, n).forEach((r, i) => {
    const yy = y + i * L + size, xx = x + r.depth * size * 1.2;
    const on = hl.some((p) => p === r.key || p.startsWith(r.key + '/'));
    g.globalAlpha = dim && hl.length && !on ? 1 - dim * 0.65 : 1;
    if (hl.includes(r.key)) { g.fillStyle = 'rgba(70,201,107,0.16)'; g.fillRect(x - 8, yy - size * 1.05, w + 16, L); }
    g.fillStyle = r.dir ? PAL.blue : PAL.dim; g.font = `500 ${size * 0.9}px ${FONTS.mono}`;
    g.fillText(r.dir ? '▸' : '·', xx, yy);
    g.fillStyle = r.dir ? PAL.text : (hl.includes(r.key) ? PAL.green : '#c3ccd5'); g.font = `${r.dir ? 600 : 400} ${size}px ${FONTS.mono}`;
    g.fillText(r.name + (r.dir ? '/' : ''), xx + size * 1.1, yy);
  });
  g.globalAlpha = 1; g.restore();
  return y + n * L;
}

/** repo header: owner/name, description, stars · licence · language, as of a date. meta = repo/meta.json */
function repoHead(g, x, y, w, meta, { size = 40, stars = null } = {}) {
  const [owner, name] = meta.repo.split('/');
  g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  g.font = `400 ${size}px ${FONTS.mono}`; g.fillStyle = PAL.dim; g.fillText(owner + ' / ', x, y + size);
  const ow = g.measureText(owner + ' / ').width;
  g.font = `700 ${size}px ${FONTS.mono}`; g.fillStyle = PAL.text; g.fillText(name, x + ow, y + size);
  g.font = `400 ${size * 0.6}px ${FONTS.sans}`; g.fillStyle = '#c3ccd5';
  let yy = y + size * 1.9;
  for (const l of wrap(g, meta.description || '', w)) { g.fillText(l, x, yy); yy += size * 0.82; }
  yy += size * 0.4;
  const st = stars ?? meta.stars;
  const bits = [`★ ${Number(st).toLocaleString('en-US')}`, meta.license, meta.language].filter(Boolean);
  g.font = `500 ${size * 0.52}px ${FONTS.mono}`; let xx = x;
  bits.forEach((b, i) => { g.fillStyle = i === 0 ? PAL.amber : PAL.dim; g.fillText(b, xx, yy); xx += g.measureText(b).width + size * 0.9; });
  return yy + size * 0.5;
}

/** a horizontal meter bar with a label and value: frac 0..1 */
function bar(g, x, y, w, h, frac, { color = PAL.green, track = 'rgba(255,255,255,0.08)', r = null } = {}) {
  rrect(g, x, y, w, h, r ?? h / 2); g.fillStyle = track; g.fill();
  if (frac > 0) { rrect(g, x, y, Math.max(h, w * clamp(frac)), h, r ?? h / 2); g.fillStyle = color; g.fill(); }
}

/** the standard face of a glass card: dark translucent panel, inner hairline, a soft sheen from the top */
function glassFace(g, w, h, { r = 28, fill = 'rgba(10,14,20,0.80)', title = '', size = 26 } = {}) {
  rrect(g, 0, 0, w, h, r); g.fillStyle = fill; g.fill();
  const sh = g.createLinearGradient(0, 0, 0, h * 0.45); sh.addColorStop(0, 'rgba(255,255,255,0.07)'); sh.addColorStop(1, 'rgba(255,255,255,0)');
  rrect(g, 0, 0, w, h, r); g.fillStyle = sh; g.fill();
  g.strokeStyle = 'rgba(200,220,240,0.22)'; g.lineWidth = 3; rrect(g, 2, 2, w - 4, h - 4, r - 2); g.stroke();
  if (title) { g.fillStyle = PAL.dim; g.font = `500 ${size}px ${FONTS.mono}`; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillText(title, size * 1.6, size * 2.3); g.fillStyle = PAL.line; g.fillRect(size * 1.6, size * 3.1, w - size * 3.2, 2); return size * 3.9; }
  return size * 1.6;
}

export const UI = { glassFace, rrect, wrap, windowFrame, terminal, code, md, chat, fileTree, repoHead, bar, tokens };
