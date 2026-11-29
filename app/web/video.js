import { api, enc, file, poster } from './api.js';
import { h, add, clear, ico, status, markdown, lightbox, dur, ago, span, nf, dateFmt, frameLabel } from './ui.js';

const STAGES = {
  source: { run: 'Prepare the source', again: 'Prepare again', claude: false },
  script: { run: 'Write the script', again: 'Write it again', claude: true },
  scenes: { run: 'Write the scenes', again: 'Write them again', claude: true },
  render: { run: 'Render the video', again: 'Render again', claude: false },
  credits: { run: 'Write the credits', again: 'Write again', claude: true },
};
const IDS = Object.keys(STAGES);
const JOB_WORD = { running: 'Running', done: 'Finished', failed: 'Failed', stopped: 'Stopped', interrupted: 'Interrupted' };
const JOB_KIND = { running: 'running', done: 'done', failed: 'failed', stopped: 'waiting', interrupted: 'waiting' };

export function videoPage(root, route) {
  const { folder, slug } = route;
  const base = `/api/videos/${enc(folder)}/${enc(slug)}`;
  const S = { d: null, stage: route.stage, jobId: null, job: null, es: null, notes: '', confirm: null, error: null, missing: false, sig: {}, userPicked: false, started: false };
  let timer = null, dead = false;

  const head = h('div', null);
  const noticeEl = h('div', null);
  const railEl = h('ol', { class: 'rail', 'aria-label': 'Stages' });
  const jobEl = h('section', { class: 'job', 'aria-label': 'Activity', hidden: true });
  const stageEl = h('section', { class: 'stage' });
  const histEl = h('section', { class: 'history', hidden: true });
  const main = h('div', null, noticeEl, jobEl, stageEl, histEl);
  const page = h('div', null, head, h('div', { class: 'layout' }, railEl, main));
  root.append(page);
  clear(stageEl).append(h('p', { class: 'skeleton' }, 'Loading…'));

  // ── data ──
  async function load() {
    clearTimeout(timer);
    try {
      const d = await api.get(base);
      if (dead) return;
      apply(d);
    } catch (e) {
      if (dead) return;
      if (e.status === 404) { S.missing = true; renderMissing(); return; }
      S.error = e.message; renderNotice();
    }
    if (dead) return;
    const running = S.d?.running || S.job?.status === 'running';
    timer = setTimeout(load, running ? 3000 : 15000);
  }

  const j = (x) => JSON.stringify(x);
  function apply(d) {
    S.d = d;
    if (!S.stage) S.stage = defaultStage(d);
    const latest = d.jobs[0];
    if (!S.started) {
      S.started = true;
      if (latest && (latest.status === 'running' || latest.stage === 'ping' || latest.stage === S.stage)) selectJob(latest, false);
    } else if (latest?.status === 'running' && S.jobId !== latest.id) {
      selectJob(latest, false);
    }
    if (S.jobId) { const m = d.jobs.find((x) => x.id === S.jobId); if (m && j(m) !== j(S.job)) { S.job = m; renderJobHead(); } }
    const sigs = {
      head: j([d.title, d.style, d.source, d.running, d.done, d.hasVideo]),
      rail: j([d.stages, d.running, d.jobs.slice(0, 3).map((x) => [x.id, x.status])]),
      stage: j([S.stage, d.running, d.stages, d.meta, d.pages, d.segments, d.video, d.publish, d.briefing.length]),
      hist: j(d.jobs.map((x) => [x.id, x.status, x.ended])),
    };
    if (sigs.head !== S.sig.head) renderHead();
    if (sigs.rail !== S.sig.rail) renderRail();
    if (sigs.stage !== S.sig.stage) renderStage();
    if (sigs.hist !== S.sig.hist) renderHist();
    S.sig = sigs;
    document.title = `${d.title} · Frame everything`;
  }

  function defaultStage(d) {
    const l = d.jobs[0];
    if (l?.status === 'running' && IDS.includes(l.stage)) return l.stage;
    return d.stages.find((s) => s.status !== 'done')?.id || 'render';
  }

  // ── actions ──
  const busy = () => !!(S.d?.running || S.job?.status === 'running');

  async function run(stage, body = {}) {
    S.confirm = null; S.error = null; renderNotice();
    try {
      const m = await api.post(`${base}/${stage}`, body);
      S.userPicked = false;
      selectJob(m, true);
      await load();
    } catch (e) {
      S.error = e.message + (e.status === 409 ? '' : ''); renderNotice(); renderRail();
    }
  }

  function setStage(id) {
    S.stage = id || (S.d ? defaultStage(S.d) : null);
    if (S.d) { renderRail(); renderStage(); S.sig.stage = ''; }
  }

  // ── rendering: header ──
  function renderHead() {
    const d = S.d; clear(head);
    const src = d.source ? h('a', { class: 'mono', href: d.source, target: '_blank', rel: 'noopener noreferrer' }, d.source.replace(/^https?:\/\/(www\.)?/, '')) : null;
    const all = d.done === 5;
    head.append(
      h('a', { class: 'crumb', href: '#/' }, ico('arrowLeft'), 'Library'),
      h('div', { class: 'vhead' },
        h('div', null,
          h('h1', null, d.title),
          h('p', { class: 'sub' }, h('span', null, `${frameLabel(d.frame)} · ${d.style}`), src)),
        h('div', { class: 'all' },
          h('button', { class: 'btn primary lg', type: 'button', disabled: busy() || all, onClick: () => run('all') },
            busy() ? 'Working…' : all ? 'Every stage is done' : 'Make the whole video'),
          h('p', null, all ? 'Run a single stage again from the list.' : 'Runs every remaining stage without stopping to ask. Expect millions of tokens.'))));
  }

  // ── rail ──
  function reviewPending(id) {
    const l = S.d.jobs[0];
    return l && l.kind === 'claude' && l.status === 'done' && l.stage === id;
  }
  function renderRail() {
    const d = S.d; clear(railEl);
    const isBusy = busy();
    d.stages.forEach((s, i) => {
      const def = STAGES[s.id];
      const runningHere = isBusy && S.d.jobs[0]?.stage === s.id;
      const review = s.status === 'done' && reviewPending(s.id);
      const kind = runningHere ? 'running' : review ? 'review' : s.status;
      const word = runningHere ? 'Running' : review ? 'Waiting for your review' : { done: 'Done', ready: 'Ready', waiting: 'Waiting' }[s.status];
      const prev = d.stages[i - 1];
      const li = h('li', { class: `${kind}${S.stage === s.id ? ' sel' : ''}` });
      add(li, [h('span', { class: 'mk', 'aria-hidden': 'true' }),
        h('a', { class: 'name', href: `#/v/${folder}/${slug}/${s.id}`, 'aria-current': S.stage === s.id ? 'step' : null }, s.label),
        h('div', { class: 'st' }, h('span', { class: `word s-${kind}` }, word)),
        s.status === 'done' && S.stage !== s.id ? null : h('p', { class: 'det' }, s.detail)]);
      const act = h('div', { class: 'act' });
      if (s.status === 'waiting') {
        act.replaceWith(); li.append(h('p', { class: 'need' }, `Needs ${prev.label.toLowerCase()} first.`));
      } else if (S.confirm === s.id) {
        act.append(h('p', { class: 'confirm' }, 'This replaces what the stage made.'),
          h('button', { class: 'btn sm', type: 'button', onClick: () => run(s.id) }, 'Yes, ' + def.again.toLowerCase()),
          h('button', { class: 'btn sm quiet', type: 'button', onClick: () => { S.confirm = null; renderRail(); } }, 'Cancel'));
        li.append(act);
      } else {
        const again = s.status === 'done';
        const b = h('button', {
          class: `btn sm${!again && s.status === 'ready' && !isBusy ? ' primary' : ''}`, type: 'button', disabled: isBusy,
          title: isBusy ? 'Wait for the running job to finish.' : null,
          onClick: () => { if (again) { S.confirm = s.id; renderRail(); } else run(s.id); },
        }, again ? def.again : def.run);
        act.append(b); li.append(act);
      }
      railEl.append(li);
    });
  }

  // ── notice ──
  function renderNotice() {
    clear(noticeEl);
    if (!S.error) return;
    noticeEl.append(h('div', { class: 'notice', role: 'alert' }, h('span', null, S.error),
      h('button', { class: 'btn quiet sm', type: 'button', onClick: () => { S.error = null; renderNotice(); } }, 'Dismiss')));
  }
  function renderMissing() {
    clear(page).append(h('a', { class: 'crumb', href: '#/' }, ico('arrowLeft'), 'Library'),
      h('div', { class: 'hold' }, h('h3', null, 'This video does not exist'), h('p', null, `There is no ${folder}/${slug} on this machine. It may have been deleted. Go back to the library or start a new one.`),
        h('a', { class: 'btn', href: '#/new' }, 'New video')));
  }

  // ── stage views ──
  const hold = (title, text, btn) => h('div', { class: 'hold' }, h('h3', null, title), h('p', null, text), btn);
  function runBtn(id, primary = true) {
    const s = S.d.stages.find((x) => x.id === id);
    if (!s || s.status === 'waiting') return null;
    return h('button', { class: `btn${primary ? ' primary' : ''}`, type: 'button', disabled: busy(), onClick: () => run(id) }, STAGES[id].run);
  }
  function waitingFor(id) {
    const i = IDS.indexOf(id), prev = S.d.stages[i - 1];
    return hold('Not available yet', `This stage needs ${prev.label.toLowerCase()} first. Finish that stage and the output appears here.`);
  }

  function renderStage() {
    const d = S.d, id = S.stage;
    const s = d.stages.find((x) => x.id === id) || d.stages[0];
    clear(stageEl);
    stageEl.append(h('header', null, h('h2', null, s.label), h('p', null, s.detail)));
    if (s.status !== 'done' && busy() && d.jobs[0]?.stage === s.id) {
      stageEl.append(hold('Working on it', 'This stage is running. Follow the log above. What it makes appears here as soon as it is written.'));
      return;
    }
    const body = { source: stageSource, script: stageScript, scenes: stageScenes, render: stageRender, credits: stageCredits }[s.id];
    stageEl.append(body(d, s));
  }

  function stageSource(d, s) {
    if (s.status !== 'done') return hold('The source is not prepared', d.frame === 'git' ? 'The studio takes a pinned snapshot of the repository and its metadata.' : 'The studio downloads the paper and cuts it into pages, word boxes and text.', runBtn('source'));
    if (d.frame === 'git' && d.meta) {
      const m = d.meta, c = m.commit || {};
      return h('div', { class: 'repo' },
        h('p', { class: 'name' }, h('a', { href: m.url, target: '_blank', rel: 'noopener noreferrer' }, m.repo)),
        m.description ? h('p', { class: 'desc' }, m.description) : null,
        h('dl', { class: 'facts' },
          fact('Stars', nf.format(m.stars ?? m.stargazers ?? 0)),
          fact('Licence', m.license || 'None declared'),
          fact('Language', m.language || 'Not detected'),
          m.tracked_files ? fact('Files tracked', nf.format(m.tracked_files)) : null),
        c.sha ? h('div', { class: 'commit' },
          h('p', { class: 'l' }, 'Pinned commit'),
          h('p', null, h('a', { class: 'sha', href: c.url, target: '_blank', rel: 'noopener noreferrer' }, c.sha.slice(0, 10))),
          c.message ? h('p', { class: 'msg' }, c.message.split('\n')[0]) : null,
          c.date ? h('p', { class: 'when' }, dateFmt.format(new Date(c.date))) : null) : null);
    }
    if (d.pages?.length) {
      const items = d.pages.map((p, i) => ({ src: file(folder, slug, `paper/${p}`), caption: `Page ${i + 1}`, alt: `Page ${i + 1} of the paper` }));
      return h('div', null,
        d.source ? h('p', { class: 'srcline' }, 'From ', h('a', { href: d.source, target: '_blank', rel: 'noopener noreferrer' }, d.source.replace(/^https?:\/\//, ''))) : null,
        h('div', { class: 'pages' }, items.map((it, i) => h('button', { type: 'button', 'aria-label': `Open page ${i + 1}`, onClick: () => lightbox(items, i) }, h('img', { src: it.src, alt: it.alt, loading: 'lazy' })))));
    }
    return hold('Source is ready', 'The snapshot is on disk but there is nothing to preview yet.');
  }
  const fact = (k, v) => h('div', null, h('dt', null, k), h('dd', null, v));

  function narration(text) {
    const box = h('div', { class: 'narr' });
    for (const p of String(text).split(/\n\s*\n/)) {
      const t = p.trim(); if (!t) continue;
      const m = t.match(/^\(pause\s*([\d.]+)?\)$/i);
      box.append(m ? h('p', { class: 'pause' }, `pause${m[1] ? ' ' + m[1] + ' s' : ''}`) : h('p', null, t));
    }
    return box;
  }

  function stageScript(d, s) {
    if (s.status === 'waiting') return waitingFor('script');
    if (s.status !== 'done') {
      const partial = d.segments.length ? ' A partial script is on disk.' : '';
      return hold('The script is not written', 'A producer agent reads the source and writes the briefing, then the narration for each segment, then records the voice with word timings.' + partial, runBtn('script'));
    }
    const wrap = h('div', null);
    const list = h('ol', { class: 'segs' });
    for (const g of d.segments) {
      list.append(h('li', { class: 'seg' },
        h('div', { class: 'seg-head' }, h('h3', null, g.name), g.duration != null ? h('span', { class: 'd' }, dur(g.duration)) : null),
        g.audio ? h('audio', { controls: true, preload: 'none', src: file(folder, slug, `audio/${g.audio}`), 'aria-label': `Narration audio, ${g.name}` }) : h('p', { class: 'noaudio' }, 'No audio recorded for this segment.'),
        narration(g.text)));
    }
    wrap.append(list);
    if (d.briefing) wrap.append(h('details', { class: 'brief' }, h('summary', null, 'Briefing'), h('div', { class: 'prose', style: 'margin-top:18px', html: markdown(d.briefing) })));
    return wrap;
  }

  function stageScenes(d, s) {
    if (s.status === 'waiting' && !d.segments.some((g) => g.contact)) return waitingFor('scenes');
    const list = h('ol', { class: 'segs' });
    if (!d.segments.length) return hold('No segments yet', 'Write the script first, so each segment has narration to build a scene for.');
    for (const g of d.segments) {
      const items = g.stills.length
        ? g.stills.map((p) => ({ src: file(folder, slug, p), caption: `${g.name} · ${stillTime(p)}`, alt: `Still from ${g.name} at ${stillTime(p)}` }))
        : g.contact ? [{ src: file(folder, slug, g.contact), caption: `${g.name} · contact sheet`, alt: `Contact sheet of ${g.name}` }] : [];
      list.append(h('li', { class: 'seg' },
        h('div', { class: 'seg-head' }, h('h3', null, g.name), g.duration != null ? h('span', { class: 'd' }, dur(g.duration)) : null, h('span', { class: 'grow' }),
          g.scene ? h('button', { class: 'btn sm', type: 'button', disabled: busy(), title: busy() ? 'Wait for the running job to finish.' : null, onClick: () => run('stills', { seg: g.name }) }, 'Take stills again') : null),
        g.contact
          ? h('button', { class: 'contact', type: 'button', 'aria-label': `Open the stills of ${g.name}`, onClick: () => lightbox(items, 0) }, h('img', { src: file(folder, slug, g.contact), alt: `Contact sheet of ${g.name}: ${g.stills.length || 'several'} stills`, loading: 'lazy' }))
          : h('p', { class: 'contact-none' }, g.scene ? 'The scene is written but has no stills yet. Take stills to review it.' : 'No scene written for this segment yet.'),
        g.contact && g.stills.length ? h('p', { class: 'count' }, `${g.stills.length} ${g.stills.length === 1 ? 'still' : 'stills'} · open for full size, arrow keys to move`) : null));
    }
    return h('div', null, s.status !== 'done' ? h('p', { class: 'muted small', style: 'margin-bottom:22px' }, 'Scenes are partly written. Run this stage to finish the rest.') : null,
      list, s.status !== 'done' ? h('div', { style: 'margin-top:24px' }, runBtn('scenes')) : null);
  }
  const stillTime = (p) => { const m = p.match(/t(\d+(?:\.\d+)?)\.png$/); return m ? `${(+m[1]).toFixed(1)} s` : ''; };

  function stageRender(d, s) {
    if (s.status === 'waiting' && !d.segments.some((g) => g.render)) return waitingFor('render');
    const wrap = h('div', null);
    if (d.video) {
      wrap.append(h('div', { class: 'player' },
        h('video', { controls: true, preload: 'metadata', poster: poster(d), src: file(folder, slug, d.video), 'aria-label': `${d.title}, finished video` }),
        h('div', { class: 'row' }, h('span', { class: 'mono' }, d.video),
          h('a', { href: file(folder, slug, d.video), target: '_blank', rel: 'noopener noreferrer' }, 'Open the file'))));
    } else {
      wrap.append(hold('The video is not assembled yet', 'Rendering turns each scene into a clip, then joins the clips with the narration. Only one render runs at a time on this machine.', runBtn('render')));
    }
    const rows = h('ul', { class: 'rtable' });
    for (const g of d.segments) {
      const row = h('li', { class: 'rrow' }, h('span', { class: 'nm' }, g.name),
        status(g.render ? 'done' : 'waiting', g.render ? 'Rendered' : 'Not rendered'),
        g.render ? h('button', { class: 'btn sm quiet', type: 'button', 'aria-expanded': 'false', onClick: (e) => {
          const b = e.currentTarget, open = b.getAttribute('aria-expanded') === 'true';
          b.setAttribute('aria-expanded', String(!open)); b.textContent = open ? 'Watch' : 'Hide';
          if (open) row.querySelector('video').remove();
          else row.append(h('video', { controls: true, autoplay: true, src: file(folder, slug, g.render), 'aria-label': `Rendered clip, ${g.name}` }));
        } }, 'Watch') : h('span'));
      rows.append(row);
    }
    if (d.segments.length) wrap.append(h('h3', { style: 'margin:' + (d.video ? '0' : '36px') + ' 0 12px' }, 'Segments'), rows);
    return wrap;
  }

  function stageCredits(d, s) {
    if (s.status === 'waiting') return waitingFor('credits');
    if (!d.publish) return hold('No credits yet', 'The publish notes hold a title, a description, the credit line and chapter times, ready to paste when you post the video yourself.', runBtn('credits'));
    const btn = h('button', { class: 'btn', type: 'button' }, ico('copy'), 'Copy as text');
    btn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(d.publish); } catch {
        const t = h('textarea', { style: 'position:fixed;opacity:0' }); t.value = d.publish; document.body.append(t); t.select(); document.execCommand('copy'); t.remove();
      }
      btn.replaceChildren(ico('check'), 'Copied'); setTimeout(() => btn.replaceChildren(ico('copy'), 'Copy as text'), 1800);
    });
    return h('div', null, h('div', { class: 'pubhead' }, h('p', { class: 'muted small' }, 'Nothing is posted for you. Copy what you need.'), btn),
      h('div', { class: 'prose', html: markdown(d.publish) }));
  }

  // ── jobs ──
  function selectJob(meta, auto) {
    if (S.jobId === meta.id) { S.job = meta; renderJobHead(); return; }
    closeEs();
    S.jobId = meta.id; S.job = meta;
    buildJob();
  }
  function closeEs() { S.es?.close(); S.es = null; }

  const logEl = h('div', { class: 'log', role: 'log', 'aria-label': 'Job log', tabindex: '0' });
  const jobHead = h('div', { class: 'job-head' });
  const jobTail = h('div', null);
  jobEl.append(jobHead, logEl, jobTail);
  let stick = true;
  logEl.addEventListener('scroll', () => { stick = logEl.scrollHeight - logEl.scrollTop - logEl.clientHeight < 24; });

  function buildJob() {
    jobEl.hidden = false;
    clear(logEl); stick = true;
    logEl.append(h('div', { class: 'wait' }, 'Waiting for the first line…'));
    renderJobHead();
    const q = `folder=${enc(folder)}&slug=${enc(slug)}`;
    const es = new EventSource(`/api/jobs/${enc(S.jobId)}/events?${q}`);
    S.es = es;
    let first = true;
    es.onmessage = (ev) => {
      try { const { line } = JSON.parse(ev.data); if (first) { clear(logEl); first = false; } addLine(line); } catch { /* ignore */ }
    };
    es.addEventListener('status', (ev) => {
      try { const m = JSON.parse(ev.data); if (m.id === S.jobId && m.status !== 'unknown') S.job = { ...S.job, ...m }; } catch { /* ignore */ }
      if (first) { clear(logEl); logEl.append(h('div', { class: 'wait' }, 'No log was kept for this job.')); }
      es.close(); if (S.es === es) S.es = null;
      renderJobHead(); load();
    });
    es.onerror = () => { es.close(); if (S.es === es) S.es = null; load(); };
  }

  function addLine(line) {
    let cls = 'ln-say';
    if (/^▶/.test(line)) cls = 'ln-t';
    else if (/^↻/.test(line)) cls = 'ln-t';
    else if (/^\s*↳/.test(line) || /^\s+(↳|·)/.test(line)) cls = 'ln-sub';
    else if (/^· \$/.test(line) || /^\$/.test(line)) cls = 'ln-cmd';
    else if (/^·/.test(line)) cls = 'ln-tool';
    else if (/^■/.test(line)) cls = 'ln-end';
    else if (/^!/.test(line)) cls = 'ln-err';
    else if (/^\[|^\d|^[A-Za-z]+:/.test(line) && S.job?.kind === 'command') cls = 'ln-tool';
    logEl.append(h('div', { class: cls }, line));
    if (stick) logEl.scrollTop = logEl.scrollHeight;
  }

  function renderJobHead() {
    const m = S.job; if (!m) return;
    clear(jobHead);
    const latest = S.d?.jobs[0];
    const pending = m.kind === 'claude' && m.status === 'done' && latest?.id === m.id;
    jobHead.append(h('div', { class: 'l' }, h('h2', null, m.title), pending ? status('review', 'Waiting for your review') : status(JOB_KIND[m.status] || 'waiting', JOB_WORD[m.status] || m.status),
      h('span', { class: 'when' }, m.ended ? `${ago(m.started)} · took ${span(m.ended - m.started)}` : `Started ${ago(m.started)}`)),
      m.status === 'running' ? h('button', { class: 'btn sm', type: 'button', onClick: stop }, 'Stop') : h('span'));
    renderTail();
  }

  async function stop() {
    try { const m = await api.post(`/api/jobs/${enc(S.jobId)}/stop`); S.job = { ...S.job, ...m }; renderJobHead(); load(); }
    catch (e) { S.error = e.message; renderNotice(); }
  }

  function renderTail() {
    const m = S.job; clear(jobTail);
    if (!m || m.status === 'running') return;
    if (m.report && m.kind === 'claude') jobTail.append(h('div', { class: 'report' }, h('h3', null, 'What Claude reported'), h('div', { class: 'body' }, m.report.trim())));
    if (m.notes) jobTail.append(h('div', { class: 'report' }, h('h3', null, 'Your notes for this run'), h('div', { class: 'body muted' }, m.notes)));
    if (m.status === 'failed' && m.kind !== 'claude') jobTail.append(h('p', { class: 'inline-error', style: 'margin-top:16px' }, 'The command failed. Read the last lines of the log, fix the cause, then run the stage again.'));
    const canAsk = m.kind === 'claude' && m.session && S.d?.jobs[0]?.id === m.id;
    if (canAsk) {
      const ta = h('textarea', { class: 'input', id: 'notes', rows: 4, placeholder: 'For example: shorten the hook, and say the star count as of the pinned commit.' });
      ta.value = S.notes; ta.addEventListener('input', () => { S.notes = ta.value; send.disabled = !S.notes.trim() || busy(); });
      const err = h('p', { class: 'inline-error', role: 'alert' });
      const send = h('button', { class: 'btn primary', type: 'button', disabled: !S.notes.trim() || busy(), onClick: async () => {
        send.disabled = true; err.textContent = '';
        try { const meta = await api.post(`${base}/feedback`, { notes: S.notes.trim() }); S.notes = ''; selectJob(meta, true); await load(); }
        catch (e) { err.textContent = e.message; send.disabled = false; }
      } }, 'Send the notes');
      jobTail.append(h('div', { class: 'feedback' },
        h('label', { for: 'notes' }, 'Ask for changes'),
        h('p', { class: 'hint' }, 'The notes go back into the same Claude session, which edits what this stage made. Leave this empty if it looks right.'),
        ta, h('div', { class: 'actions' }, send, err)));
    }
  }

  function renderHist() {
    const jobs = S.d.jobs; clear(histEl);
    histEl.hidden = !jobs.length;
    if (!jobs.length) return;
    histEl.append(h('h2', null, 'Earlier activity'),
      h('ul', { class: 'hist' }, jobs.map((m) => h('li', null,
        h('button', { type: 'button', 'aria-current': m.id === S.jobId ? 'true' : null, onClick: () => { selectJob(m, false); jobEl.scrollIntoView({ behavior: 'smooth', block: 'start' }); } },
          h('span', { class: 't' }, m.title), status(JOB_KIND[m.status] || 'waiting', JOB_WORD[m.status] || m.status), h('span', { class: 'w' }, ago(m.started)))))));
  }

  load();
  return {
    setStage,
    destroy() { dead = true; clearTimeout(timer); closeEs(); },
  };
}
