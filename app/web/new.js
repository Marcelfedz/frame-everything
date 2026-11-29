import { api } from './api.js';
import { h, clear, ico, reducedMotion, sentence } from './ui.js';

const STYLE_ORDER = ['glass', 'crew', 'blueprint', 'phosphor'];

export function newVideo(root) {
  let frames = [];
  let det = null;          // last successful detection
  let detErr = '';
  let detecting = false;
  let seq = 0, timer = null, dead = false;
  const st = { url: '', slug: '', slugEdited: false, style: 'auto', lite: false, error: null, busy: false };

  const urlInput = h('input', { class: 'input url', id: 'url', type: 'url', name: 'url', autocomplete: 'off', spellcheck: 'false', autocapitalize: 'off', placeholder: 'https://arxiv.org/abs/…  or  https://github.com/owner/repo', 'aria-describedby': 'detect' });
  const detectEl = h('div', { class: 'detect', id: 'detect', 'aria-live': 'polite' });
  const rest = h('div', { class: 'stack' });
  const form = h('form', { novalidate: true, onSubmit: (e) => { e.preventDefault(); create(); } },
    h('div', { class: 'field' }, h('label', { for: 'url', class: 'label' }, 'Link to a paper or a repository'), urlInput),
    detectEl, h('div', { style: 'height:36px' }), rest);
  root.append(h('div', { class: 'narrow' },
    h('div', { class: 'pagehead' }, h('div', null,
      h('h1', null, 'New video'),
      h('p', { class: 'lede' }, 'Paste a research paper or a public GitHub repository. The studio works out which one it is.'))),
    form));

  api.get('/api/frames').then((f) => { frames = f; if (det) renderRest(); }).catch(() => {});

  urlInput.addEventListener('input', () => {
    st.url = urlInput.value.trim();
    st.slugEdited = false; st.error = null;
    schedule();
  });
  urlInput.addEventListener('paste', () => setTimeout(() => { st.url = urlInput.value.trim(); schedule(60); }, 0));
  urlInput.focus();

  function schedule(ms = 380) {
    clearTimeout(timer);
    if (!st.url) { det = null; detErr = ''; detecting = false; seq++; renderDetect(); renderRest(); return; }
    detecting = true; renderDetect();
    timer = setTimeout(detect, ms);
  }

  async function detect() {
    const mine = ++seq;
    try {
      const d = await api.post('/api/detect', { url: st.url, ...(st.slugEdited && st.slug ? { slug: st.slug } : {}) });
      if (mine !== seq || dead) return;
      det = d; detErr = ''; detecting = false;
      if (!st.slugEdited) st.slug = d.slug;
      if (d.frame === 'paper') st.style = 'folio'; else if (st.style === 'folio') st.style = 'auto';
    } catch (e) {
      if (mine !== seq || dead) return;
      det = null; detecting = false;
      detErr = e.status === 400 ? 'That does not look like an arXiv, PDF or GitHub link. Paste something like https://arxiv.org/abs/2305.10601 or https://github.com/owner/repo.' : e.message;
    }
    renderDetect(); renderRest();
  }

  function repoName(d) {
    const m = (d.source || st.url).match(/github\.com\/([^/\s]+\/[^/\s#?]+)/i);
    return m ? m[1].replace(/\.git$/, '') : d.slug;
  }

  function renderDetect() {
    clear(detectEl);
    if (!st.url) { detectEl.append(h('span', { class: 'dim' }, 'Works with arXiv links, PDF links and github.com repositories.')); return; }
    if (detecting) { detectEl.append(h('span', { class: 'dim' }, 'Looking at the link…')); return; }
    if (detErr) { detectEl.append(h('span', { class: 'err' }, detErr)); return; }
    if (det) {
      const where = h('span', { class: 'mono' }, `${det.folder}/${det.slug}`);
      if (det.frame === 'git') detectEl.append(h('span', null, 'GitHub repository · ', h('b', { class: 'mono' }, repoName(det)), h('span', { class: 'arrow' }, '→'), where));
      else detectEl.append(h('span', null, /arxiv\.org/i.test(det.source || st.url) ? 'arXiv paper' : 'PDF paper', h('span', { class: 'arrow' }, '→'), where));
    }
  }

  // ── style choices ──
  function styleCard(name, desc, big) {
    return null;
  }

  function gitStyles(fr) {
    const styles = fr?.styles || {};
    const names = STYLE_ORDER.filter((n) => styles[n]).concat(Object.keys(styles).filter((n) => !STYLE_ORDER.includes(n)));
    const cards = [];
    const radios = [];

    const picked = () => h('span', { class: 'picked' }, ico('check'), 'Selected');
    const auto = h('label', { class: 'style style-auto' },
      h('input', { type: 'radio', name: 'style', value: 'auto', checked: st.style === 'auto' }),
      h('div', { class: 'inner' },
        h('div', { class: 'mosaic', 'aria-hidden': 'true' }, names.slice(0, 4).map((n) => h('img', { src: `/assets/readme/styles/${n}.jpg`, alt: '', loading: 'lazy' }))),
        h('div', null,
          h('div', { class: 't' }, 'Let the producer choose', picked()),
          h('p', { class: 'd' }, 'Auto. The producer reads the repository and picks the style that suits it best.'))));
    radios.push(auto.querySelector('input'));

    for (const n of names) {
      const jpg = `/assets/readme/styles/${n}.jpg`, gif = `/assets/readme/styles/${n}.gif`;
      const img = h('img', { src: jpg, alt: `Preview of the ${n} style`, loading: 'lazy' });
      const input = h('input', { type: 'radio', name: 'style', value: n, checked: st.style === n });
      let hover = false, focus = false;
      const play = () => {
        const want = !reducedMotion() && (hover || focus) ? gif : jpg;
        if (!img.src.endsWith(want)) img.src = want;
      };
      const lab = h('label', { class: 'style' }, input, h('div', { class: 'pic' }, img),
        h('div', { class: 't' }, n, picked()),
        h('p', { class: 'd' }, sentence(styles[n])));
      lab.addEventListener('pointerenter', () => { hover = true; play(); });
      lab.addEventListener('pointerleave', () => { hover = false; play(); });
      input.addEventListener('focus', () => { focus = true; play(); });
      input.addEventListener('blur', () => { focus = false; play(); });
      radios.push(input); cards.push(lab);
    }
    for (const r of radios) r.addEventListener('change', () => { st.style = r.value; });
    return h('fieldset', null, h('legend', null, 'Style'),
      h('div', { class: 'styles' }, auto, cards));
  }

  function paperStyle(fr) {
    const lite = h('input', { type: 'checkbox', id: 'lite', checked: st.lite });
    lite.addEventListener('change', () => { st.lite = lite.checked; renderCost(); });
    return h('div', null,
      h('div', { class: 'folio' },
        h('div', { class: 'pic' }, h('img', { src: '/assets/readme/hero.gif', alt: 'A chart from a paper standing up in 3D on the folio desk' })),
        h('div', null,
          h('h2', null, 'Folio'),
          h('p', { class: 'muted', style: 'margin-top:6px;max-width:48ch' }, sentence(fr?.styles?.folio || "the paper's real pages on a light desk, a highlighter that follows the voice.")),
          h('label', { class: 'switch', for: 'lite' }, lite, h('span', { class: 'track' }),
            h('span', { class: 'words' }, h('b', null, 'Lite'), h('span', null, 'About 3 minutes, much cheaper.'))))));
  }

  const costEl = h('p', { class: 'cost' });
  function renderCost() {
    if (!det) return;
    costEl.textContent = det.frame === 'paper'
      ? (st.lite
        ? 'A full paper video measured about 2.3M tokens across five agents. Lite is well under half of that.'
        : 'A full paper video measured about 2.3M tokens across five agents. Lite is well under half of that. It all runs on your Claude Code login.')
      : 'A full paper video measured about 2.3M tokens across five agents. Repository videos are not measured yet; expect the same order. It all runs on your Claude Code login.';
  }

  const slugInput = h('input', { class: 'input mono', id: 'slug', name: 'slug', autocomplete: 'off', spellcheck: 'false', 'aria-describedby': 'slug-note' });
  slugInput.addEventListener('input', () => {
    st.slug = slugInput.value.trim().toLowerCase(); st.slugEdited = true; st.error = null;
    clearTimeout(timer); timer = setTimeout(detect, 380);
    renderActions();
  });
  const slugPre = h('span', { class: 'pre' });
  const slugNote = h('p', { class: 'small dim', id: 'slug-note', style: 'margin-top:8px' }, 'Lowercase letters, digits and dashes. It names the folder.');
  const actionsEl = h('div', { class: 'actions' });
  const errEl = h('p', { class: 'inline-error', role: 'alert' });

  function sync() { for (const r of rest.querySelectorAll('input[name=style]')) r.checked = r.value === st.style; }

  function renderRest() {
    // keep focus in the slug field while the user types
    const keep = document.activeElement === slugInput;
    clear(rest);
    if (!det) return;
    const fr = frames.find((f) => f.name === det.frame);
    rest.append(det.frame === 'git' ? gitStyles(fr) : paperStyle(fr));
    slugInput.value = st.slug;
    slugPre.textContent = `${det.folder}/`;
    rest.append(h('div', { class: 'field' }, h('label', { for: 'slug', class: 'label' }, 'Folder name'),
      h('div', { class: 'slugrow' }, slugPre, slugInput), slugNote));
    renderCost();
    rest.append(costEl);
    rest.append(h('div', null, actionsEl, errEl));
    renderActions();
    if (keep) slugInput.focus();
  }

  function renderActions() {
    clear(actionsEl);
    const valid = /^[a-z0-9][a-z0-9-]*$/.test(st.slug);
    const taken = det?.exists;
    const b = h('button', { class: 'btn primary lg', type: 'submit', disabled: !det || !valid || taken || st.busy, 'aria-busy': st.busy ? 'true' : null }, st.busy ? 'Creating…' : 'Create and prepare the source');
    actionsEl.append(b, h('a', { class: 'btn quiet', href: '#/' }, 'Cancel'));
    if (taken) errEl.replaceChildren(`${det.folder}/${det.slug} already exists. `, h('a', { href: `#/v/${det.folder}/${det.slug}` }, 'Open it'), ' or choose another folder name.');
    else if (!valid && st.slug) errEl.textContent = 'Use lowercase letters, digits and dashes for the folder name.';
    else errEl.textContent = st.error || '';
  }

  async function create() {
    if (!det || st.busy) return;
    st.busy = true; st.error = null; renderActions();
    try {
      const body = { url: st.url, slug: st.slug };
      if (det.frame === 'git') body.style = st.style; else if (st.lite) body.lite = true;
      const out = await api.post('/api/videos', body);
      location.hash = `#/v/${out.folder}/${out.slug}/source`;
    } catch (e) {
      st.busy = false;
      st.error = e.status === 409 ? `${e.message}. Choose another folder name.` : e.message;
      renderActions();
    }
  }

  renderDetect();
  return { destroy() { dead = true; clearTimeout(timer); } };
}
