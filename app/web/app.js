// Hash router: #/  ·  #/new  ·  #/v/<folder>/<slug>[/<stage>]
import { library } from './library.js';
import { newVideo } from './new.js';
import { videoPage } from './video.js';

const main = document.getElementById('main');
let cleanup = null;
let first = true;

function parse() {
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
  if (!parts.length) return { name: 'library' };
  if (parts[0] === 'new') return { name: 'new' };
  if (parts[0] === 'v' && parts[1] && parts[2]) return { name: 'video', folder: parts[1], slug: parts[2], stage: parts[3] || null };
  return { name: 'library' };
}

let current = null;
async function route() {
  const r = parse();
  // Moving between stages of the same video keeps the page and its live log.
  if (current && r.name === 'video' && current.name === 'video' && current.folder === r.folder && current.slug === r.slug && current.api) {
    current = { ...r, api: current.api };
    current.api.setStage(r.stage);
    return;
  }
  cleanup?.();
  cleanup = null;
  main.replaceChildren();
  main.style.animation = 'none'; void main.offsetWidth; main.style.animation = '';
  for (const a of document.querySelectorAll('.topbar nav a')) {
    const on = (r.name === 'library' && a.dataset.nav === 'library') || (r.name === 'new' && a.dataset.nav === 'new');
    on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  }
  window.scrollTo(0, 0);
  let handle;
  if (r.name === 'library') handle = library(main);
  else if (r.name === 'new') handle = newVideo(main);
  else handle = videoPage(main, r);
  current = { ...r, api: handle };
  cleanup = () => handle?.destroy?.();
  if (!first) main.focus({ preventScroll: true });
  first = false;
}
addEventListener('hashchange', route);
route();
