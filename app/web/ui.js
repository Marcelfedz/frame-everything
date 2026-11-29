// DOM helpers, small authored icons, formatting, a tiny markdown renderer, the lightbox.

export function h(tag, props, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (v === true) el.setAttribute(k, '');
    else el.setAttribute(k, v);
  }
  add(el, kids);
  return el;
}
export function add(el, kids) {
  for (const k of kids.flat(Infinity)) {
    if (k == null || k === false) continue;
    el.append(k.nodeType ? k : document.createTextNode(String(k)));
  }
  return el;
}
export const clear = (el) => { el.replaceChildren(); return el; };
export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

const I = (d, extra = '') => `<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;
export const icon = {
  arrowLeft: I('<path d="M16 10H4m5-5-5 5 5 5"/>'),
  arrowRight: I('<path d="M4 10h12m-5-5 5 5-5 5"/>'),
  copy: I('<rect x="7" y="7" width="9" height="9" rx="1.5"/><path d="M13 7V5.5A1.5 1.5 0 0 0 11.5 4h-6A1.5 1.5 0 0 0 4 5.5v6A1.5 1.5 0 0 0 5.5 13H7"/>'),
  check: I('<path d="m4.5 10.5 3.5 3.5 7.5-8"/>'),
  close: I('<path d="m5 5 10 10M15 5 5 15"/>'),
  prev: I('<path d="m12 4-6 6 6 6"/>'),
  next: I('<path d="m8 4 6 6-6 6"/>'),
  external: I('<path d="M8 5H5.5A1.5 1.5 0 0 0 4 6.5v8A1.5 1.5 0 0 0 5.5 16h8a1.5 1.5 0 0 0 1.5-1.5V12M11 4h5v5m0-5-7 7"/>'),
  play: I('<path d="M7 5v10l8-5z" fill="currentColor"/>'),
};
export const ico = (name, cls = '') => h('span', { class: `ico ${cls}`, html: icon[name], 'aria-hidden': 'true' });

// ── formatting ──
export const nf = new Intl.NumberFormat('en');
export const dateFmt = new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', year: 'numeric' });
export function dur(sec) {
  if (sec == null) return '';
  const s = Math.round(sec);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
export function ago(ms) {
  if (!ms) return '';
  const d = (Date.now() - ms) / 1000;
  if (d < 45) return 'just now';
  if (d < 3600) return `${Math.round(d / 60)} min ago`;
  if (d < 86400) return `${Math.round(d / 3600)} h ago`;
  if (d < 86400 * 14) return `${Math.round(d / 86400)} days ago`;
  return dateFmt.format(ms);
}
export function span(ms) {
  if (!ms) return '';
  const s = Math.round(ms / 1000);
  return s < 90 ? `${s} s` : `${(s / 60).toFixed(1)} min`;
}
export const sentence = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);
export const frameLabel = (f) => (f === 'git' ? 'Repository' : 'Paper');

// status: a small dot and a word. kind ∈ done | review | running | failed | ready | waiting
export function status(kind, label) {
  return h('span', { class: `status s-${kind}` }, h('i', { class: 'dot', 'aria-hidden': 'true' }), label);
}

// ── markdown (escaped first, then a small subset) ──
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
function inline(s) {
  return esc(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[\s(])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
}
export function markdown(src) {
  const lines = String(src).replace(/\r/g, '').split('\n');
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (/^```/.test(l)) {
      const buf = []; i++;
      while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]);
      i++;
      out.push(`<pre>${esc(buf.join('\n'))}</pre>`);
    } else if (/^#{1,6}\s/.test(l)) {
      const n = Math.min(l.match(/^#+/)[0].length + 1, 5);
      out.push(`<h${n}>${inline(l.replace(/^#+\s+/, ''))}</h${n}>`); i++;
    } else if (/^\s*\|/.test(l)) {
      const rows = [];
      while (i < lines.length && /^\s*\|/.test(lines[i])) rows.push(lines[i++]);
      const cells = (r) => r.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
      const body = rows.filter((r) => !/^\s*\|[\s:|-]+\|?\s*$/.test(r)).map(cells);
      const head = body.shift();
      out.push(`<div class="tablewrap"><table><thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${body.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
    } else if (/^\s*([-*]|\d+\.)\s+/.test(l)) {
      const ordered = /^\s*\d+\./.test(l);
      const items = [];
      while (i < lines.length && /^\s*([-*]|\d+\.)\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*([-*]|\d+\.)\s+/, ''));
      out.push(`<${ordered ? 'ol' : 'ul'}>${items.map((t) => `<li>${inline(t)}</li>`).join('')}</${ordered ? 'ol' : 'ul'}>`);
    } else if (/^>\s?/.test(l)) {
      const buf = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) buf.push(lines[i++].replace(/^>\s?/, ''));
      out.push(`<blockquote>${inline(buf.join(' '))}</blockquote>`);
    } else if (!l.trim()) {
      i++;
    } else {
      const buf = [];
      while (i < lines.length && lines[i].trim() && !/^(```|#{1,6}\s|\s*\||\s*([-*]|\d+\.)\s+|>)/.test(lines[i])) buf.push(lines[i++]);
      out.push(`<p>${inline(buf.join(' '))}</p>`);
    }
  }
  return out.join('\n');
}

// ── lightbox: keyboard navigable, returns focus to the opener ──
let lb = null;
export function lightbox(items, start = 0) {
  if (!items.length) return;
  if (lb) lb.close();
  const opener = document.activeElement;
  let idx = start;
  const img = h('img', { alt: '' });
  const cap = h('p', { class: 'lb-cap' });
  const count = h('span', { class: 'lb-count', 'aria-live': 'polite' });
  const btn = (cls, label, name, fn) => h('button', { class: `lb-btn ${cls}`, type: 'button', 'aria-label': label, onClick: fn }, ico(name));
  const prev = btn('lb-prev', 'Previous image', 'prev', () => go(-1));
  const next = btn('lb-next', 'Next image', 'next', () => go(1));
  const closeBtn = btn('lb-close', 'Close', 'close', () => close());
  const root = h('div', { class: 'lightbox', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Image viewer' },
    h('div', { class: 'lb-backdrop', onClick: () => close() }),
    h('figure', { class: 'lb-fig' }, img, h('figcaption', null, cap, count)),
    prev, next, closeBtn);
  function show() {
    const it = items[idx];
    img.src = it.src; img.alt = it.alt || it.caption || '';
    cap.textContent = it.caption || '';
    count.textContent = items.length > 1 ? `${idx + 1} of ${items.length}` : '';
    prev.hidden = next.hidden = items.length < 2;
  }
  function go(d) { idx = (idx + d + items.length) % items.length; show(); }
  function onKey(e) {
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    else if (e.key === 'Tab') {
      const f = [...root.querySelectorAll('button:not([hidden])')];
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }
  function close() {
    document.removeEventListener('keydown', onKey, true);
    root.remove(); lb = null;
    document.body.classList.remove('noscroll');
    opener?.focus?.();
  }
  document.addEventListener('keydown', onKey, true);
  document.body.append(root);
  document.body.classList.add('noscroll');
  show();
  (items.length > 1 ? next : closeBtn).focus();
  lb = { close };
}
