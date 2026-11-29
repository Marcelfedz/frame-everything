// superpowers · 02 problem — an example rushed session. The display wakes; the request is still being typed when
// the agent starts writing files, and red code tiles arc out of the screen into a heap on the floor while three blue
// tiles (what you meant) stand apart. A low push past the red-lit heap (striking shot), an empty tests/ tray, a
// "Done… All tests pass." with no test command above it, compaction squeezes the session and the blue tiles slide
// away. The camera lifts to the brainstorming quote card, which names the cause.
import * as K from '/engine/gitkit.js';
import { D } from './_data.js';
import { stageDisplay, screen, heap, requestTile, quoteCard, HEAP, QUOTE_SHOT, COL, POS } from './_set.js';
const { THREE, UI, PAL, FONTS } = K;

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const SZ = 46;                                    // terminal type on the screen canvas
const DP = POS.display;
const SCR = [DP.at[0], 0.71, DP.at[2]];          // screen centre (world)
const R0 = D.rushed;
const INTENT = ['just me', 'quick capture', 'survives a reload'];   // example: what the user meant
const IPL = { at: [0.2, 0, -0.12], size: [0.52, 0.05, 0.4] };       // the intent plinth, right of the heap
const TRAY = { at: [-0.06, 0, 0.5], size: [0.4, 0.03, 0.25] };      // tests/ tray
// example diff (illustrative, under the screen's "example" tag)
const DIFF = [
  "import { useState, useEffect, useReducer } from 'react';",
  "import { useSync } from '../hooks/useSync';",
  "export type Filter = 'all' | 'active' | 'done';",
  'export interface Todo { id: string; text: string; done: boolean; order: number }',
  'function reducer(state: Todo[], action: Action): Todo[] {',
  '  switch (action.type) {',
  "    case 'add': return [...state, action.todo];",
  "    case 'toggle': return state.map((t) => (t.id === action.id ? { ...t, done: !t.done } : t));",
  "    case 'reorder': return moveItem(state, action.from, action.to);",
  "    case 'sync': return mergeRemote(state, action.remote);",
  '  }',
  '}',
  'export function TodoList() {',
  '  const [todos, dispatch] = useReducer(reducer, []);',
  "  const [filter, setFilter] = useState<Filter>('all');",
  '  const { status, push, pull } = useSync(todos);',
  '  useEffect(() => { push(todos); }, [todos]);',
  "  const onDrop = (from: number, to: number) => dispatch({ type: 'reorder', from, to });",
  '  const visible = todos.filter(byFilter(filter)).sort(byOrder);',
  '  return (',
  '    <DragDropContext onDragEnd={onDrop}>',
  '      <FilterBar value={filter} onChange={setFilter} />',
  '      <SyncBadge status={status} onRetry={pull} />',
  '      {visible.map((t) => <TodoItem key={t.id} todo={t} dispatch={dispatch} />)}',
  '    </DragDropContext>',
  '  );',
  '}',
  'export function useSync(todos: Todo[]) {',
  "  const [status, setStatus] = useState<'idle' | 'syncing' | 'error'>('idle');",
  '  const socket = useRef<WebSocket | null>(null);',
  '  const push = debounce(async (items: Todo[]) => { setStatus(\'syncing\'); await api.put(items); }, 400);',
  '  const pull = async () => mergeRemote(todos, await api.get());',
  '  return { status, push, pull };',
  '}',
];
const DIFF_FILES = ['src/TodoList.tsx', 'src/store/todos.ts', 'src/hooks/useSync.ts'];

let S, disp, H, quote, tray, trayTile, flashes = [];
const intent = [];

/** wrap a terminal line into rows of the content width (mono, so a char count is enough) */
function rowsOf(g, text, w) { g.font = `400 ${SZ}px ${FONTS.mono}`; return UI.wrap(g, text, w); }

/**
 * the session on the screen. st = { userN, tools (0..4 visible), done (chars), squash 0..1, cross 0..1, cursor }
 * returns the canvas point of the ✕ (for the label)
 */
function paintSession(g, w, h, st) {
  const r = screen(g, w, h, { title: 'claude — ~/my-app', tag: 'example' });
  g.save(); g.beginPath(); g.rect(r.x - 10, r.y - 10, r.w + 20, r.h + 20); g.clip();
  g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  const L = SZ * 1.5, sq = K.smooth(st.squash);
  let y = r.y + SZ;
  // earlier lines: squeezed toward the top and faded by compaction
  g.save();
  g.translate(0, r.y); g.scale(1, 1 - 0.86 * sq); g.translate(0, -r.y);
  g.globalAlpha = 1 - 0.75 * sq;
  // the request (blue = your words)
  const u = R0[0].t, n = Math.max(0, Math.min(u.length, Math.floor(st.userN)));
  g.font = `500 ${SZ}px ${FONTS.mono}`; g.fillStyle = PAL.dim; g.fillText('> ', r.x, y);
  const px = r.x + g.measureText('> ').width;
  g.fillStyle = COL.blue; g.fillText(u.slice(0, n), px, y);
  let cx = px + g.measureText(u.slice(0, n)).width, cy = y;
  y += L * 1.35;
  // the tool lines fire
  for (let i = 1; i <= 4; i++) {
    if (st.tools < i) break;
    const ln = R0[i], [verb, ...rest] = ln.t.split(' ');
    g.font = `600 ${SZ}px ${FONTS.mono}`; g.fillStyle = PAL.text; g.fillText(`⏺ ${verb}`, r.x, y);
    const vx = r.x + g.measureText(`⏺ ${verb} `).width;
    g.font = `400 ${SZ}px ${FONTS.mono}`; g.fillStyle = PAL.dim; g.fillText(rest.join(' '), vx, y);
    y += L;
  }
  g.restore();
  y = r.y + SZ + (y - r.y - SZ) * (1 - 0.86 * sq);
  if (st.userN < u.length && st.cursor != null && Math.floor(st.cursor * 2) % 2 === 0) { g.fillStyle = COL.blue; g.fillRect(cx + 3, cy - SZ * 0.82, SZ * 0.55, SZ * 1.02); }
  // the claim
  let mark = null;
  if (st.done > 0) {
    y += L * R0[5].gap;
    const full = `⏺ ${R0[5].t}`, rows = rowsOf(g, full, r.w);
    let left = Math.floor(st.done) + 2;
    g.font = `400 ${SZ}px ${FONTS.mono}`;
    rows.forEach((row, i) => {
      if (left <= 0) return;
      const vis = row.slice(0, left); left -= row.length + 1;
      g.fillStyle = PAL.text; g.fillText(vis, r.x, y + i * L);
    });
    const last = rows[rows.length - 1], k = last.indexOf('All tests pass.');
    if (k >= 0 && st.cross > 0) {
      const yy = y + (rows.length - 1) * L, x0 = r.x + g.measureText(last.slice(0, k)).width, x1 = x0 + g.measureText('All tests pass.').width;
      g.globalAlpha = K.smooth(st.cross); g.fillStyle = COL.red;
      g.fillRect(x0, yy + 10, (x1 - x0) * K.smooth(st.cross * 1.4), 5);
      const mx = x1 + 52, my = yy - SZ * 0.32, s = 20 * K.ease.back(K.clamp(st.cross * 1.5));
      g.strokeStyle = COL.red; g.lineWidth = 9; g.lineCap = 'round';
      g.beginPath(); g.moveTo(mx - s, my - s); g.lineTo(mx + s, my + s); g.moveTo(mx + s, my - s); g.lineTo(mx - s, my + s); g.stroke();
      g.globalAlpha = 1;
      mark = [mx, my];
    }
  }
  g.restore();
  return mark;
}
/** the example diff scrolling past (s3–s4) */
function paintDiff(g, w, h, scroll) {
  const r = screen(g, w, h, { title: 'claude — ~/my-app', tag: 'example' });
  g.save(); g.beginPath(); g.rect(r.x - 10, r.y - 6, r.w + 20, r.h + 12); g.clip();
  g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  const L = 40 * 1.45, all = [];
  DIFF_FILES.forEach((f, fi) => { all.push({ head: f }); DIFF.slice(fi * 11, fi * 11 + 22).forEach((l) => all.push({ t: l })); });
  const n = all.length, off = (scroll % n) * L;
  for (let k = -1; k < Math.ceil(r.h / L) + 2; k++) {
    const idx = Math.floor(off / L) + k, item = all[((idx % n) + n) % n], yy = r.y + 40 + k * L - (off % L);
    if (item.head) { g.font = `600 40px ${FONTS.mono}`; g.fillStyle = PAL.text; g.fillText(`⏺ Write ${item.head}`, r.x, yy); continue; }
    g.font = `400 40px ${FONTS.mono}`; g.fillStyle = 'rgba(143,181,156,0.16)'; g.fillRect(r.x - 6, yy - 32, r.w + 12, L - 6);
    g.fillStyle = '#8fb59c'; g.fillText(`+ ${item.t}`, r.x, yy);
  }
  g.restore();
}

export default {
  async setup() {
    S = K.studio({ motes: 140 });
    disp = stageDisplay(); S.root.add(disp);
    disp.screenMat.color.setScalar(0);
    H = heap(); S.root.add(H);
    H.tiles.forEach((t, i) => { t.userData.src = [260 + K.hash(i * 1.7) * 1300, 300 + K.hash(i * 2.9) * 300]; });

    // the intent plinth and the three blue tiles lying on it, tilted up toward the camera
    const pl = K.plinth(IPL.size[0], IPL.size[1], IPL.size[2], '#141a22'); pl.position.set(...IPL.at); S.root.add(pl);
    INTENT.forEach((w, i) => {
      const t = requestTile(w, { h: 0.06 }); t.rotation.order = 'YXZ';
      t.userData.slot = V(IPL.at[0], IPL.size[1] + 0.03, IPL.at[2] + 0.12 - i * 0.12);
      intent.push(t); S.root.add(t);
    });

    // tests/ tray: thin glass with its name on top
    tray = new THREE.Group(); tray.position.set(...TRAY.at); S.root.add(tray);
    const [tw, th, td] = TRAY.size;
    const tm = new THREE.MeshPhysicalMaterial({ color: '#9db3c8', roughness: 0.1, transparent: true, opacity: 0.45, clearcoat: 1, envMapIntensity: 1.6 });
    K.add(tray, K.rb(tw, th, td, 0.008), tm, 0, th / 2, 0, { cast: false });
    const rimM = K.mat('#1b2028', { rough: 0.5, metal: 0.4 });
    [[tw, 0.012, 0.012, 0, td / 2], [tw, 0.012, 0.012, 0, -td / 2], [0.012, 0.012, td, tw / 2, 0], [0.012, 0.012, td, -tw / 2, 0]].forEach(([a, b, c2, x, z]) => K.add(tray, new THREE.BoxGeometry(a, b, c2), rimM, x, th + 0.006, z));
    const lt = K.canvasTex(640, 400).paint((g, w, h) => {
      g.textAlign = 'left'; g.textBaseline = 'alphabetic';
      g.font = `600 92px ${FONTS.mono}`; g.fillStyle = '#d5dde5'; g.fillText('tests/', 40, 120);
    }, 'tests');
    const lp = new THREE.Mesh(new THREE.PlaneGeometry(tw * 0.96, td * 0.96), new THREE.MeshBasicMaterial({ map: lt, transparent: true, toneMapped: false, depthWrite: false }));
    lp.rotation.x = -Math.PI / 2; lp.position.y = th + 0.001; lp.renderOrder = 2; tray.add(lp);
    trayTile = K.tile({ text: 'TodoList.test.tsx', h: 0.045, ink: PAL.dim, color: 'rgba(22,26,32,0.9)' }); trayTile.rotation.order = 'YXZ'; S.root.add(trayTile);

    quote = quoteCard(); S.root.add(quote);

    // red flashes where tiles land
    const dot = K.canvasTex(128, 128).paint((g, w) => { const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.35, 'rgba(255,255,255,0.3)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, w, w); }, 'dot');
    for (let i = 0; i < 4; i++) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, color: COL.red, transparent: true, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending }));
      sp.renderOrder = 7; sp.visible = false; S.root.add(sp); flashes.push(sp);
    }
  },

  draw(ctx, t, env) {
    const c = K.cues(env), dur = env.dur;
    const tAsk = c.word('ask') ?? 1.43, tFinish = c.word('finish') ?? 3.66, tWriting = c.word('writing') ?? 4.9;
    const tMeant = c.word('meant') ?? c.e(2) - 0.3, tDiff = c.word('diff') ?? c.e(3) - 0.3;
    const tS4 = c.s(4), tS5 = c.s(5), tCome2 = c.word('come', 2) ?? c.e(5) - 0.6;
    const tDone = c.word('Done') ?? c.s(6) + 1.1, tWithout = c.word('without') ?? c.s(6) + 2.3;
    const tComp = c.word('compacted') ?? c.s(7) + 1.8, tDetails = c.word('details') ?? c.s(7) + 2.8;
    const tS8 = c.s(8), tS9 = c.s(9), tThin = c.word('thinner') ?? c.s(10) + 3.7;

    // ── the screen
    const wake = K.ep(t, 0.15, 0.9, K.ease.inOut), dimEnd = K.ep(t, tS8 + 0.4, 1.6, K.ease.inOut);
    disp.screenMat.color.setScalar(0.92 * wake * (1 - 0.62 * dimEnd));
    const userN = Math.max(0, (t - tAsk - 0.05) * 9.5);
    const tools = [0, 1, 2, 3].filter((i) => t >= tFinish + 0.1 + i * 0.24).length;
    const diffOn = t >= tDiff - 0.35 && t < tS5 - 0.1;
    let mark = null;
    if (diffOn) {
      const sc = (t - tDiff + 0.35) * 9;
      disp.paint((g, w, h) => paintDiff(g, w, h, sc), `d${Math.floor(sc * 8)}`);
    } else {
      const st = {
        userN, tools: t < tS5 ? tools : 4,
        done: Math.max(0, (t - tDone + 0.12) * 62), cross: K.prog(t, tWithout - 0.05, 0.7),
        squash: K.ep(t, tComp - 0.25, 1.3, K.ease.inOut), cursor: userN < R0[0].t.length ? t : null,
      };
      const key = ['s', Math.floor(Math.min(userN, 30)), st.tools, Math.floor(Math.min(st.done, 99)), Math.round(st.cross * 20), Math.round(st.squash * 30), st.cursor != null ? Math.floor(t * 2) % 2 : 9].join('|');
      // the ✕ position is deterministic: paint once to know it (key-cached), keep it for the label
      disp.paint((g, w, h) => { mark = paintSession(g, w, h, st); disp.userData.mark = mark; }, key);
      mark = st.cross > 0 ? disp.userData.mark : null;
    }

    // ── code tiles arc out of the screen and pile up (example)
    const n = H.tiles.length, tA = tWriting - 0.05, tB = c.e(3) - 0.5, fly = 0.85;
    const flashAt = [];
    H.tiles.forEach((tl, i) => {
      const u = tl.userData, t0 = tA + Math.pow(i / (n - 1), 0.9) * (tB - tA), p = K.prog(t, t0, fly);
      if (p <= 0) { tl.visible = false; return; }
      const e = K.ease.inOut(p);
      if (p < 1) {
        const from = disp.at(u.src[0], u.src[1]);
        tl.position.lerpVectors(from, u.slot, e); tl.position.y += Math.sin(Math.PI * p) * 0.32;
        tl.rotation.set(K.lerp(0, -Math.PI / 2 + u.tilt, e), K.lerp(DP.ry, u.yaw, e), 0, 'YXZ');
        tl.scale.setScalar(K.lerp(0.5, 1, e)); tl.glow(1, K.smooth(p * 4)); tl.rim(COL.red, 0.35);
        return;
      }
      const land = t - t0 - fly, hop = land < 0.35 ? 0.012 * Math.abs(Math.sin(land * 13)) * Math.exp(-land * 9) : 0;
      tl.position.copy(u.slot); tl.position.y += hop;
      tl.rotation.set(-Math.PI / 2 + u.tilt, u.yaw, 0, 'YXZ'); tl.scale.setScalar(1);
      const fade = 1 - 0.6 * dimEnd;
      tl.faceMat.color.setScalar(fade); tl.glow(fade, 1);
      tl.rim(COL.red, (0.35 + 0.9 * Math.exp(-land * 5)) * fade);
      if (land < 0.5) flashAt.push([tl.position.clone(), land / 0.5]);
    });
    flashes.forEach((sp, i) => { const f = flashAt[i]; if (!f) { sp.visible = false; return; } sp.visible = true; sp.position.copy(f[0]); sp.position.y += 0.02; sp.scale.setScalar(0.06 + 0.1 * f[1]); sp.material.opacity = 0.7 * (1 - f[1]); });

    // ── what you meant: three blue tiles (example) arrive on "meant", slide off the back edge on compaction
    intent.forEach((tl, i) => {
      const u = tl.userData, pin = K.ep(t, tMeant - 0.35 + i * 0.16, 0.7, K.ease.out);
      const off = K.ep(t, tDetails - 0.3 + i * 0.5, 1.0, K.ease.inOut);
      const back = IPL.at[2] - IPL.size[2] / 2, dz = off * (u.slot.z - back + 0.2);
      const z = u.slot.z - dz, over = Math.max(0, back - z);
      tl.position.set(u.slot.x, u.slot.y + (1 - pin) * 0.12 - over * 1.6 * over / 0.2, z);
      tl.rotation.set(-1.05 - off * 0.5, 0, 0, 'YXZ');
      tl.glow(1.1 * (1 - 0.6 * off), K.smooth(pin * 1.5) * (1 - K.smooth((off - 0.55) * 2.2)));
      tl.rim(COL.blue, 0.5 * (1 - off));
    });

    // ── tests/ tray stays empty; one grey tile drops in late and does not light
    const tp = K.prog(t, tCome2 + 0.1, 0.5);
    trayTile.visible = tp > 0;
    if (tp > 0) {
      const land = TRAY.at, e = tp * tp;
      trayTile.position.set(land[0] + 0.04, K.lerp(0.42, 0.03 + 0.024, e) + (tp >= 1 ? 0.006 * Math.abs(Math.sin((t - tCome2 - 0.6) * 12)) * Math.exp(-(t - tCome2 - 0.6) * 8) : 0), land[2] + 0.05);
      trayTile.rotation.set(-Math.PI / 2 + (1 - e) * 0.7, 0.08, 0, 'YXZ');
      trayTile.glow(0.7 * (1 - 0.3 * dimEnd), K.smooth(tp * 3));
    }

    // ── the red accent under the heap; it hands over to the quote card's white light
    const acc = S.lights.accent, red = K.ep(t, tS4 - 0.1, 1.2, K.ease.inOut), toW = K.ep(t, tS8 + 0.5, 1.6, K.ease.inOut);
    acc.color.set(COL.red).lerp(new THREE.Color(COL.white), toW);
    acc.position.set(K.lerp(HEAP.center[0], POS.quoteCard.at[0], toW), K.lerp(0.22, 1.0, toW), K.lerp(HEAP.center[2] - 0.22, 0.75, toW));   // behind the heap: back-lit rims, no flare on the tray
    acc.intensity = K.lerp(1.5 * red, 1.2, toW);

    // ── the quote card rises in front of the display (s8) and reveals with the voice (s9–s10)
    const qp = K.ep(t, tS8 + 0.35, 1.4, K.ease.out), Q = POS.quoteCard.at;
    quote.position.set(Q[0], K.lerp(0.42, Q[1], qp) + Math.sin(t * 1.0) * 0.003, Q[2]);
    quote.rotation.y = POS.quoteCard.ry;
    const words = [...c.list[9].words, ...c.list[10].words];
    let shown = words.filter((w) => t >= w.start - 0.05).length;
    const tFeels = c.word('feels') ?? c.e(10) - 0.35;   // the unspoken last sentence completes before the fade-out
    if (t > tFeels + 0.12) shown = Math.max(shown, Math.round(24 + (40 - 24) * K.ep(t, tFeels + 0.12, 0.42, K.ease.inOut)));
    quote.quote(Math.min(1, shown / 40), K.ep(t, tThin - 0.15, 0.6, K.ease.inOut));
    quote.glow(K.lerp(1.5, 1.05, K.ep(t, tS8 + 1.2, 1.2)), K.smooth(qp * 1.4));

    // ── camera
    const HP = [HEAP.center[0], 0.05, HEAP.center[2]];
    const keys = [
      { t: 0, pos: [-0.66, 0.76, 0.76], look: SCR, fov: 32, blur: 0.9 },
      { t: tFinish, pos: [-0.74, 0.75, 0.6], look: SCR, fov: 32, blur: 0.9, ease: 'smooth' },
      { t: tWriting + 1.1, pos: [0.08, 1.08, 2.05], look: [-0.86, 0.5, -0.32], fov: 38, blur: 0.9, focus: [-0.95, 0.35, -0.3] },
      { t: tMeant + 0.3, pos: [0.3, 1.2, 1.85], look: [-0.45, 0.22, -0.12], fov: 38, blur: 0.9, focus: HP },
      { t: tS4 - 0.05, pos: [0.36, 1.22, 1.72], look: [-0.5, 0.24, -0.15], fov: 38, blur: 0.9, focus: HP, ease: 'smooth' },
      { t: tS4, cut: true, pos: [0.52, 0.6, 1.02], look: [-0.78, 0.2, -0.22], fov: 38, blur: 1.2, focus: [-0.45, 0.06, 0.04] },
      { t: tS5 - 0.05, pos: [0.3, 0.5, 0.84], look: [-0.98, 0.3, -0.4], fov: 38, blur: 1.2, focus: [-0.6, 0.07, -0.04], ease: 'smooth' },
      { t: tS5 + 0.8, pos: [0.36, 0.74, 1.4], look: [-0.14, 0.04, 0.38], fov: 36, blur: 1.0, focus: [-0.06, 0.03, 0.5] },
      { t: c.s(6) - 0.02, pos: [0.33, 0.75, 1.43], look: [-0.14, 0.04, 0.38], fov: 36, blur: 1.0, focus: [-0.06, 0.03, 0.5], ease: 'smooth' },
      { t: c.s(6), cut: true, pos: [-0.6, 0.77, 0.7], look: [-1.32, 0.66, -0.72], fov: 32, blur: 0.9, focus: SCR },
      { t: c.s(7) + 0.2, pos: [-0.67, 0.76, 0.6], look: [-1.32, 0.66, -0.72], fov: 32, blur: 0.9, focus: SCR, ease: 'smooth' },
      { t: tComp + 0.2, pos: [0.4, 1.12, 2.3], look: [-0.56, 0.46, -0.4], fov: 42, blur: 0.8, focus: [-0.5, 0.4, -0.3] },
      { t: tS8 + 0.1, pos: [0.38, 1.14, 2.34], look: [-0.56, 0.44, -0.4], fov: 42, blur: 0.8, focus: [-0.5, 0.4, -0.3], ease: 'smooth' },
      { t: tS9 - 0.2, ...QUOTE_FAR },
      { t: dur, ...QUOTE_SHOT, ease: 'smooth' },
    ];
    S.cam(t, keys);
    S.render(ctx, 1, t);

    // ── type over the picture
    const lab = (a, d = 0.5) => K.ep(t, a, d);
    const ex = H.tiles[4].userData.slot;
    K.label(ctx, S, V(ex.x, 0.04, ex.z), 'example', { p: lab(tWriting + 1.3) * (1 - lab(tS4 - 0.4, 0.3)), dx: -80, dy: -90, size: 32, dot: PAL.text });
    K.label(ctx, S, intent[2].position.clone().add(V(intent[2].userData.w / 2 - 0.02, 0.03, 0)), 'what you meant', { sub: 'example', p: lab(tMeant + 0.3) * (1 - lab(tDiff - 0.2, 0.3)), dx: 30, dy: -95, size: 34, dot: COL.blue });
    const cap1 = lab(c.s(3) + 0.25, 0.6) * (1 - lab(tS4 - 0.15, 0.3));
    K.scrim(ctx, { x: 120, y: K.H - 120, w: 1000, h: 220, alpha: cap1 * 0.75 });
    K.caption(ctx, 'It fills the gaps with guesses.', { p: cap1 });
    if (mark) {
      const wp = disp.at(mark[0], mark[1]);
      K.label(ctx, S, wp, 'no test command was run', { p: lab(tWithout + 0.25, 0.6) * (1 - lab(c.s(7) + 0.3, 0.4)), dx: 70, dy: 120, size: 36, dot: COL.red });
    }
    const cap2 = lab(c.s(7) + 0.4, 0.6) * (1 - lab(tS8 + 0.1, 0.4));
    K.scrim(ctx, { x: 120, y: K.H - 120, w: 1100, h: 220, alpha: cap2 * 0.75 });
    K.caption(ctx, 'Long sessions forget what you agreed.', { p: cap2 });
    const srcA = K.ep(t, tS8 + 0.8, 0.6);
    K.scrim(ctx, { x: 1290, y: K.H - 10, w: 800, h: 150, alpha: srcA * 0.9, k: 0.7 });
    K.source(ctx, D.ex.brainstormCause.src, { alpha: srcA });
    K.finish(ctx, t, { dur });
  },
};

// a step back from QUOTE_SHOT (from _set.js) while the card rises
const QA = POS.quoteCard.at, QN = [Math.sin(POS.quoteCard.ry), 0, Math.cos(POS.quoteCard.ry)];
const QUOTE_FAR = { pos: [QA[0] + QN[0] * 2.15, 1.06, QA[2] + QN[2] * 2.15], look: [QA[0], 0.58, QA[2]], fov: 38, blur: 0.9, focus: [QA[0], QA[1], QA[2]] };
