import { api, poster, file, videoHref } from './api.js';
import { h, clear, status, frameLabel, ico } from './ui.js';

const ORDER = ['source', 'script', 'scenes', 'render', 'credits'];

function nextStage(v) {
  return v.stages.find((s) => s.status !== 'done');
}

function thumb(v) {
  const box = h('div', { class: `thumb ${v.frame}` });
  // Ask for a poster only when the video has rendered or reviewed output, so the console stays free of 404s.
  const sources = [];
  if (v.hasVideo || v.running || v.stages.find((s) => s.id === 'scenes')?.status === 'done') sources.push(poster(v));
  const fallbacks = [];
  if (v.frame === 'git' && v.style && v.style !== 'auto') fallbacks.push(`/assets/readme/styles/${v.style}.jpg`);
  if (v.frame === 'paper' && v.stages[0].status === 'done') fallbacks.push(file(v.folder, v.slug, 'paper/page-01.png'));
  sources.push(...fallbacks.splice(0));
  const img = h('img', { src: sources.shift() || '', alt: `Poster of ${v.title}`, loading: 'lazy' });
  fallbacks.push(...sources);
  const noImage = () => {
    img.remove(); box.classList.add('mark');
    box.append(h('img', { src: '/assets/readme/mark.svg', alt: '' }));
  };
  if (!img.getAttribute('src')) { noImage(); return box; }
  img.addEventListener('error', () => {
    const next = fallbacks.shift();
    if (next) { img.src = next; return; }
    noImage();
  });
  box.append(img);
  return box;
}

function card(v) {
  const next = nextStage(v);
  const isExample = v.folder === 'examples';
  let caption;
  if (v.running) caption = status('running', `Running · ${(v.stages.find((s) => s.status !== 'done') || {}).label || 'working'}`);
  else if (!next) caption = status('done', 'All stages done');
  else if (isExample && v.done === 0) caption = h('span', { class: 'dim' }, 'Source files only');
  else caption = h('span', null, `Next: ${next.label.toLowerCase()}`);
  const ticks = h('div', { class: 'ticks', role: 'img', 'aria-label': 'Stages: ' + v.stages.map((s) => `${s.label} ${s.status === 'done' ? 'done' : s.status === 'ready' ? 'ready' : 'waiting'}`).join(', ') },
    ORDER.map((id) => h('i', { class: v.stages.find((s) => s.id === id)?.status })));
  return h('a', { class: 'card', href: videoHref(v) },
    thumb(v),
    h('div', { class: 'card-body' },
      h('h3', null, v.title),
      h('p', { class: 'meta' }, `${frameLabel(v.frame)} · ${v.style}`),
      h('div', { class: 'progress' }, ticks, h('div', { class: 'row' }, caption))));
}

export function library(root) {
  let timer = null, dead = false, sig = '';
  const page = h('div', null);
  root.append(page);
  page.append(h('p', { class: 'skeleton' }, 'Loading your videos…'));

  async function load() {
    let list;
    try { list = await api.get('/api/videos'); }
    catch (e) { if (dead) return; clear(page).append(h('div', { class: 'hold' }, h('h3', null, 'The studio is not answering'), h('p', null, e.message))); schedule(5000); return; }
    if (dead) return;
    const s = JSON.stringify(list);
    if (s !== sig) { sig = s; render(list); }
    schedule(list.some((v) => v.running) ? 3000 : 12000);
  }
  const schedule = (ms) => { clearTimeout(timer); timer = setTimeout(load, ms); };

  function render(list) {
    const mine = list.filter((v) => v.folder !== 'examples');
    const examples = list.filter((v) => v.folder === 'examples');
    clear(page);
    page.append(h('div', { class: 'pagehead' },
      h('div', null,
        h('h1', null, 'Your videos'),
        h('p', { class: 'lede' }, 'Papers and repositories you turned into explainer videos on this machine.')),
      h('a', { class: 'btn primary lg', href: '#/new' }, 'New video')));
    if (mine.length) page.append(h('div', { class: 'grid' }, mine.map(card)));
    else page.append(h('div', { class: 'empty' },
      h('h2', null, 'No videos yet'),
      h('p', null, 'Paste an arXiv or GitHub link and the studio makes the first one, stage by stage.'),
      h('a', { class: 'btn primary', href: '#/new' }, 'Make the first video')));
    if (examples.length) page.append(h('section', { class: 'section', 'aria-labelledby': 'ex' },
      h('header', null,
        h('h2', { id: 'ex' }, 'Examples'),
        h('p', null, 'Reference videos that ship with the repository. They hold only their source files until you rebuild them.')),
      h('div', { class: 'grid' }, examples.map(card))));
  }

  load();
  return { destroy() { dead = true; clearTimeout(timer); } };
}
