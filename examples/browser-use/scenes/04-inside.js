// browser-use · 04-inside (crew). How does it actually work?
// Cut to the bench: the repo's files rise behind it like a hand of cards (D.files). MIGRATING.md:3 floats up; a ghost of
// the old action menu flickers and puffs. loop.py flies out of the fan and opens on its first line. At the model: two
// tool keys, python and finish (loop.py:1218). Striking shot 1: a cell lands on the worker, hangs (a clock ticks on it),
// the worker is killed and a fresh one pops up while the browser stays lit (repl/session.py:1). The model sees only what
// its cell printed: a torn strip cut at 12,000 characters, plus a screenshot. Striking shot 2: the page peels off into
// the id lines its code printed; role, name and id underline. The click cell (prompt.py:19-21 with n = 41) rides the
// cord and hangs beside the page; its lines light as the page scrolls, the box is measured, the middle is clicked. Verify
// after every mutation: a screenshot comes back, ✓. One step; max_steps = 100. finish(result=...). The judge reads the
// trace and sets its fields; the injection flag stays false (example).
import * as C from '/engine/styles/crew.js';
import { D } from './_data.js';
import * as X from './_crew-set.js';
import * as P from './_inside-parts.js';
const { THREE, PAL } = C;

const M_ON = X.POS.modelOn, W_ON = X.POS.workerOn, CORD0 = X.POS.cord.pts[0];
const QUOTE_IN = [-0.55, 0.42, 1.0];
const LIST_AT = [0.42, 0.0, 1.05];
const HOME = [-1.42, 0.88, 0.48];                                 // where the model prints its cells
const STRIP_AT = [-2.74, 0.62, 0.66], SHOT_AT = [-2.2, 0.84, 0.92];
const CLICK_AT = [0.16, 0.64, 2.02], CLICK_W = 1.1, CLICK_H = 0.33;
const FIN_AT = [-2.5, 0.84, 0.78];
const JUDGE_PATH = [X.POS.judgeFrom, [1.9, 0, 1.25], X.POS.judgeAt];
const GLIDE_Z = 0.68, GLIDE_X0 = 0.2, GLIDE_X1 = -1.32;
const JCARD_AT = [-0.74, 0.62, 1.45];
const TR = { ...X.POS.trace, x: [-1.45, -1.07, -0.69, -0.31, 0.07] };   // D.pos.trace, spaced tighter so the whole row fits the final frame
const AXZ = 0.32;                                                  // the tree column floats this far in front of the page
const AXY = [0.76, 0.62, 0.48, 0.34];                              // page-local heights of the four lines
const TILE_TO_AX = { heading: 0, row0: 1, row1: 2, book41: 2, row2: 3, book44: 3, field: -1, footer: -1 };
const FLICK = ['step 2', 'step 9', 'step 26', 'step 61', 'step 88'];

let S, block, ped, browser, cord, shelf, fan, keys, model, worker, fresh, judge;
let quote, loopCard, list, hang, clock, strip, shotA, ax, clickCard, box, shotB, verify, counter, finCard, finChk, trace = [], jcard, dust;

export default {
  async setup(env) {
    await X.fonts();
    S = X.studio();
    block = X.makeBlock(); ped = X.makePedestal(); browser = X.makeBrowser(); cord = X.makeCord(); shelf = P.makeShelf(); keys = P.makeKeys();
    list = X.makeList({ at: LIST_AT, yaw: -0.2 });
    for (const o of [block, ped, browser, cord, shelf, keys, list]) S.root.add(o.group);
    S.root.add(shelf.tile);
    fan = P.makeFan(); fan.tiles.forEach((tl) => S.root.add(tl));
    model = X.makeModel(3); worker = X.makeWorker(13); fresh = X.makeWorker(23); judge = X.makeJudge(17);
    S.root.add(model, worker, fresh, judge);
    quote = P.makeQuote(D.ex.migratingEngine.path, `${D.ex.migratingEngine.show[0]} ${D.ex.migratingEngine.show[1]}`, { w: 1.3, h: 0.5, maxLines: 3 });
    loopCard = P.makeQuote(D.ex.loopDoc.path, D.ex.loopDoc.show, { w: 1.3, h: 0.5, maxLines: 3 });
    hang = X.makeCard({ w: 0.44, h: 0.28, header: 'cell', lines: D.example.cells.look });
    clock = P.makeClock();
    strip = P.makeStrip({ w: 0.56, h: 0.74 });
    shotA = X.makeShot(); shotA.set({ mode: 'slots' });
    ax = P.makeAxLines();
    clickCard = X.makeCard({ w: CLICK_W, h: CLICK_H, header: 'cell', lines: D.example.cells.click });
    box = P.makeClickBox(browser);
    shotB = X.makeShot(); shotB.set({ mode: 'booked' });
    verify = C.check({ size: 0.12 });
    counter = P.makeCounter();
    finCard = X.makeCard({ w: 1.0, h: 0.24, header: 'cell', lines: [D.example.cells.finish] });
    finChk = C.check({ size: 0.12 });
    trace = [
      X.makeCard({ w: TR.w, h: TR.h, header: 'cell', lines: D.example.cells.look }),
      X.makeCard({ w: TR.w, h: TR.h, header: 'output', lines: D.example.ax }),
      X.makeCard({ w: TR.w, h: TR.h, header: 'cell', lines: D.example.cells.click }),
      (() => { const c = X.makeShot(); c.set({ mode: 'booked' }); return c; })(),
      X.makeCard({ w: TR.w, h: TR.h, header: 'cell', lines: [D.example.cells.finish] }),
    ];
    jcard = P.makeJudgement();
    dust = C.puffs(10, { balls: 7, r: 0.018 });
    for (const o of [quote, loopCard, hang, clock.group, strip.group, shotA, ...ax, clickCard, shotB, verify, counter, finCard, finChk, ...trace, jcard, dust]) S.root.add(o);
    const T = browser.tiles;
    const pedProbe = [0.16, 0.069].map((y) => { const o = new THREE.Object3D(); o.position.set(0, y, X.POS.pedestal.r); ped.body.add(o); return o; });
    X.registerPrints(S, [
      { name: 'bench', obj: block.bench, rect: [-0.68, 0.18, -0.19, 0.12] }, { name: 'pedestal', obj: pedProbe[0], rect: [-0.21, 0.21, -0.055, 0.055] }, { name: 'pedestal-sub', obj: pedProbe[1], rect: [-0.25, 0.25, -0.03, 0.03] },
      { name: 'page:heading', obj: T.heading.print }, { name: 'page:row0', obj: T.row0.print }, { name: 'page:row1', obj: T.row1.print },
      { name: 'page:row2', obj: T.row2.print }, { name: 'page:book41', obj: T.book41.print }, { name: 'page:field', obj: browser.prints.field },
      { name: 'page:url', obj: browser.prints.url }, { name: 'page:tab', obj: browser.prints.tab }, { name: 'page:booked', obj: browser.prints.booked },
      { name: 'cdp-tag', obj: cord.card.front },
      ...fan.tiles.map((tl, i) => ({ name: `file:${D.files[i].path.split('/').pop()}`, obj: tl.front })),
      { name: 'quote', obj: quote.front }, { name: 'loop', obj: loopCard.front }, { name: 'nodes', obj: shelf.tile.front },
      ...keys.keys.map((k) => ({ name: `key:${k.K.name}`, obj: k.b.face })),
      { name: 'hang', obj: hang.front }, { name: 'strip', obj: strip.lines }, { name: 'strip-cut', obj: strip.cut }, { name: 'shotA', obj: shotA.front },
      ...ax.map((c, i) => ({ name: `ax${i}`, obj: c.front })),
      { name: 'click', obj: clickCard.front }, { name: 'shotB', obj: shotB.front }, { name: 'counter', obj: counter.front },
      { name: 'finish', obj: finCard.front }, { name: 'judgement', obj: jcard.front },
    ]);
  },

  draw(ctx, t, env) {
    X.capReset();
    const c = C.cues(env), dur = env.dur, s = (i) => c.s(i);
    const W = (w, n, f) => c.word(w, n) ?? f;
    const wCommit = W('commit', 1, 1.26), wEngine = W('engine', 1, s(1) + 1.65), wPicks = W('picks', 1, s(2) + 2.9), wDom = W('dom', 1, s(2) + 4.75), wDump = W('dump', 1, s(2) + 4.98);
    const wLoop = W('looppy', 1, s(3) + 1.47), wTool = W('tool', 1, s(4) + 1.71), wPython = W('python', 1, s(4) + 2.79), wFinish = W('finish', 1, s(4) + 3.54), wAnswer = W('answer', 1, s(4) + 4.79);
    const wPython2 = W('python', 2, s(5) + 0.28), wWorker = W('worker', 1, s(5) + 1.52), wHangs = W('hangs', 1, s(5) + 3.93), wKilled = W('killed', 1, s(5) + 4.67), wBrowser = W('browser', 1, s(5) + 6.13);
    const wSee = W('see', 1, s(6) + 0.93), wPrints = W('prints', 1, s(7) + 0.88), wChars = W('characters', 1, s(7) + 2.4), wShot = W('screenshot', 1, s(7) + 3.33);
    const wAcc = W('accessibility', 1, s(8) + 2.91), wRole = W('role', 1, s(8) + 4.99), wName = W('name', 1, s(8) + 5.34), wId = W('id', 1, s(8) + 5.88);
    const wBook = W('book', 1, s(9) + 1.01), wFortyone = W('fortyone', 1, s(9) + 2.13);
    const wView = W('view', 1, s(10) + 1.34), wBox = W('box', 1, s(10) + 2.32), wMiddle = W('middle', 1, s(10) + 3.35), wMouse = W('mouse', 1, s(10) + 4.22);
    const wVerify = W('verify', 1, s(11) + 2.32), wMutation = W('mutation', 1, s(11) + 4.52), wReads = W('reads', 1, s(12) + 0.29), wAgain = W('again', 1, s(12) + 1.02);
    const wStep = W('step', 1, s(13) + 0.59), wHundred = W('hundred', 1, s(14) + 0.96);
    const wFinish2 = W('finish', 2, s(15) + 1.49), wResult = W('result', 1, s(15) + 2.19);
    const wJudge = W('judge', 1, s(16) + 0.49), wGrades = W('grades', 1, s(16) + 2.67), wFlags = W('flags', 1, s(16) + 4.69), wOrders = W('orders', 1, s(16) + 6.72);

    // ── the click chain timing (s10): printed at the model, to the worker, into the cord, hangs beside the page ──
    const kP = s(10) + 0.05, kA = kP + 0.4, kC = kA + 0.4, kS = kC + 0.04, kR = kS + 0.12, kE = kR + 0.38, kH = kE + 0.42;
    const kLine1 = Math.max(wView, kH - 0.1);

    // ── camera (one framing per sentence group; each keeps lettered props fully in or fully out) ──
    const QSHOT = { pos: [-0.45, 1.15, 3.4], look: [-0.92, 0.55, 0.0], fov: 30, blur: 0.5, focus: [-0.5, 0.55, 0.6] };
    const OPEN = { ...QSHOT, pos: [-0.38, 1.12, 3.2], focus: [0.0, 0.7, -0.2] };
    const MODK = { pos: [-2.42, 1.12, 3.3], look: [-2.32, 0.45, 0.55], fov: 26, blur: 0.55, focus: [-2.0, 0.4, 0.6] };
    const BENCH = { pos: [0.65, 1.45, 4.3], look: [0.6, 0.55, -0.15], fov: 30, blur: 0.5, focus: [0.15, 0.7, 0.0] };
    const SEE = { pos: [-2.28, 1.12, 3.05], look: [-2.33, 0.56, 0.5], fov: 28, blur: 0.55, focus: [-2.2, 0.7, 0.6] };
    const PAGE = { pos: [1.55, 0.9, 2.45], look: [1.9, 0.74, -0.45], fov: 28, blur: 0.5, focus: [1.75, 0.6, -0.15] };
    const RUNW = { pos: [0.1, 1.9, 5.0], look: [0.1, 0.4, -0.2], fov: 34, blur: 0.4, focus: [-0.5, 0.6, 0.2] };
    const CLICK = { pos: [0.4, 1.0, 3.9], look: [0.43, 0.62, 0.0], fov: 32, blur: 0.35, focus: [0.9, 0.6, 0.8] };
    const JUDGE1 = { pos: [1.9, 1.15, 3.4], look: [-0.4, 0.4, 0.8], fov: 32, blur: 0.5, focus: [0.8, 0.3, 1.0] };
    const JUDGE2 = { pos: [-0.55, 1.2, 3.95], look: [-1.1, 0.45, 0.85], fov: 30, blur: 0.5, focus: [-1.0, 0.45, 1.1] };
    const d = (k, dx = 0, dy = 0, dz = 0) => ({ ...k, pos: [k.pos[0] + dx, k.pos[1] + dy, k.pos[2] + dz] });
    S.cam(t, [
      { t: 0, ...OPEN },
      { t: wEngine - 0.2, ...d(OPEN, 0, 0, -0.05) },
      { t: wEngine + 0.8, ...QSHOT, ease: 'smooth' },
      { t: s(4), ...d(QSHOT, 0.02, 0, -0.08) },
      { t: s(4) + 0.95, ...MODK, ease: 'smooth' },
      { t: s(5), ...d(MODK, 0, 0, -0.08) },
      { t: s(5), cut: true, ...BENCH },
      { t: s(6), ...d(BENCH, -0.02, 0, -0.12) },
      { t: s(6), cut: true, ...SEE },
      { t: s(8), ...d(SEE, 0.02, 0, -0.1) },
      { t: s(8), cut: true, ...PAGE },
      { t: s(10), ...d(PAGE, -0.03, 0, -0.08) },
      { t: s(10), cut: true, ...RUNW },
      { t: kS, ...d(RUNW, 0, -0.01, -0.06) },
      { t: kH + 0.05, ...CLICK, ease: 'smooth' },
      { t: s(11), ...d(CLICK, 0.02, 0, -0.06) },
      { t: s(11), cut: true, ...MODK },
      { t: s(12), ...d(MODK, 0.02, 0, -0.1) },
      { t: s(12), cut: true, ...d(CLICK, 0.02, 0, -0.06) },
      { t: s(13), ...d(CLICK, 0.03, 0, -0.1) },
      { t: s(13), cut: true, ...BENCH },
      { t: s(15), ...d(BENCH, -0.02, 0, -0.14) },
      { t: s(15), cut: true, ...MODK },
      { t: s(16), ...d(MODK, 0.02, 0, -0.08) },
      { t: s(16), cut: true, ...JUDGE1 },
      { t: wGrades, ...d(JUDGE1, -0.03, 0, -0.06) },
      { t: wFlags, ...JUDGE2, ease: 'smooth' },
      { t: dur, ...d(JUDGE2, 0.02, 0, -0.08) },
    ]);
    const cam = S.camera.position.clone();
    const events = [];

    // ── the set: bench, pedestal, cord, browser ──
    const runK = P.win(t, wPython2 + 0.75, wHangs, 0.3, 0.2);              // the hanging cell is "running"
    const clickRun = P.win(t, kLine1 - 0.1, wMouse + 0.5, 0.2, 0.4);
    block.place({ rise: 1, repo: 0, line: 0, bench: t < s(16) ? 1 : 0, glow: Math.max(0.8 * runK, 0.5 * P.win(t, kA, kR, 0.15, 0.2)) });
    ped.place({ rise: 1, sub: 0 });
    const pulses = [];
    const bead = (u0, u1, t0, dd, size = 1) => { const u = C.prog(t, t0, dd); if (u > 0 && u < 1) pulses.push({ u: C.lerp(u0, u1, C.ease.inOut(u)), size }); };
    const aliveK = P.win(t, s(5) - 0.1, s(6) + 0.2, 0.3, 0.3);             // the beat where the browser must stay alive
    cord.place({ draw: 1, tag: 1, cam, pulses, glow: 0.4 * aliveK + 0.4 * clickRun });

    // the page: fresh; lit while the worker restarts; scroll / box / press for the click; booked after the press
    const scrollK = t < s(10) ? 0 : C.lerp(-0.9, 0.25, C.ep(t, kLine1, 0.6, C.ease.inOut));
    const tBooked = wMouse + 0.28;
    // the tree peel: tiles lift toward the camera and become the id lines; they settle back after "forty-one"
    const peel = (key) => { const n = { heading: 0, field: 1, row0: 2, row1: 3, book41: 4, row2: 5, book44: 6, footer: 7 }[key]; return C.ep(t, wAcc - 0.05 + n * 0.07, 0.55, C.ease.inOut) * (1 - C.ep(t, wFortyone - 0.15 + n * 0.03, 0.45, C.ease.inOut)); };
    {
      const lit = {}, press = {};
      for (const k of X.KEYS) lit[k] = 0.28 * aliveK;
      lit.book41 = Math.max(lit.book41, 0.45 * P.win(t, wFortyone + 0.5, wMouse, 0.4, 0.2), 0.9 * P.pulse(t, wMouse - 0.06, 0.5));
      press.book41 = P.pulse(t, wMouse - 0.04, 0.32);
      const base = { lit, press, scroll: scrollK, t };
      if (t < tBooked) browser.place({ ...base, mode: 'slots' });
      else browser.place({ ...base, mode: 'booked', from: 'slots', mix: C.ep(t, tBooked, 0.6, C.ease.inOut) });
      // lift the tiles (page-local z toward the camera) and fade the ones that become id lines
      for (const k of X.KEYS) {
        const pk = peel(k); if (pk <= 0.001) continue;
        const g = browser.tile(k), ai = TILE_TO_AX[k], swap = C.smooth(C.clamp((pk - 0.45) / 0.25));
        g.position.z += AXZ * 0.55 * C.ease.out(pk);
        const sc = 1 - (ai >= 0 ? swap : C.ease.inOut(pk));
        g.scale.multiplyScalar(Math.max(1e-4, sc)); g.visible = g.visible && sc > 0.01;
      }
      box.place({ box: P.win(t, wBox - 0.08, s(11) + 0.2, 0.3, 0.3), dot: P.popK(t, wMiddle - 0.05, 0.3, 2.2) * (1 - C.ep(t, s(11) + 0.1, 0.3)) });
    }
    if (t > wMouse + 0.08) events.push({ t0: wMouse + 0.08, pos: X.restAt('book41'), size: 0.45 });

    // ── the file fan: rises on "commit"; loop.py flies out on "loop.py", the rest sink ──
    fan.tiles.forEach((tl, i) => {
      const r = fan.rest(i), up = P.popK(t, wCommit - 0.05 + i * 0.07, 0.5, 1.5), down = C.ep(t, wLoop + 0.15 + i * 0.04, 0.45, C.ease.inOut);
      const y = r.pos[1] - 0.75 * (1 - Math.min(1, up)) - 0.85 * down + 0.02 * Math.max(0, up - 1);
      tl.position.set(r.pos[0], y + Math.sin(t * 1.3 + i) * 0.004, r.pos[2]); tl.rotation.set(0, C.yawTo(r.pos, cam) * 0.4, r.roll);
      const isLoop = D.files[i].path.endsWith('loop.py');
      let vis = up > 0.002 && down < 0.999;
      if (isLoop && t > wLoop - 0.05) {                                   // flies forward; flips edge-on; the readable card takes over
        const u = C.prog(t, wLoop - 0.05, 0.5), p = C.arc(t, wLoop - 0.05, 0.5, r.pos, QUOTE_IN, 0.18);
        tl.position.set(...p); tl.rotation.set(0, C.lerp(C.yawTo(r.pos, cam) * 0.4, Math.PI / 2, u * u), r.roll * (1 - u));
        tl.scale.setScalar(1 + 0.6 * u); vis = u < 0.5;
      } else tl.scale.setScalar(1);
      tl.visible = vis;
    });

    // ── the quote card (MIGRATING.md) and the loop.py card ──
    {
      const k = P.popK(t, wEngine - 0.05, 0.45, 1.6) * (1 - C.ep(t, s(3) + 0.35, 0.4, C.ease.inOut));
      const y = QUOTE_IN[1] - 0.2 * (1 - C.ep(t, wEngine - 0.05, 0.5)) - 0.3 * C.ep(t, s(3) + 0.35, 0.4, C.ease.inOut);
      P.faceCam(quote, [QUOTE_IN[0], y + Math.sin(t * 1.5) * 0.004, QUOTE_IN[2]], cam, 0.9); P.scl(quote, k);
      const li = D.files.findIndex((f) => f.path.endsWith('loop.py')), r0 = fan.rest(li).pos;
      const lp = C.arc(t, wLoop - 0.05, 0.5, r0, QUOTE_IN, 0.18);
      const lk = (t < wLoop + 0.2 ? 0 : C.lerp(0.45, 1, C.ease.out(C.prog(t, wLoop + 0.2, 0.3)))) * (1 - C.ep(t, s(4) + 0.02, 0.3, C.ease.inOut));
      const flip = 1 - C.ep(t, wLoop + 0.2, 0.3, C.ease.out);
      P.faceCam(loopCard, [lp[0], lp[1] + Math.sin(t * 1.5) * 0.004 - 0.25 * C.ep(t, s(4) + 0.02, 0.3), lp[2]], cam, 0.9);
      loopCard.rotation.y -= Math.PI / 2 * flip;
      P.scl(loopCard, lk);
    }
    // the ghost of the old action menu (hook's blank tiles): pops faint on "picks", flickers on "DOM", puffs on "dump"
    {
      const r = P.popK(t, wPicks - 0.1, 0.4, 1.6), gone = C.ep(t, wDump + 0.05, 0.2);
      list.place({ rise: r * (1 - gone), at: LIST_AT, yaw: -0.2 });
      const fl = t > wDom - 0.05 && t < wDump ? (Math.floor(t * 18) % 2 ? 0.2 : 0.55) : 0.5;
      C.setOpacity(list.group, fl); list.group.visible = r * (1 - gone) > 0.01;
      if (t > wDump + 0.1) events.push({ t0: wDump + 0.1, pos: [LIST_AT[0], 0, LIST_AT[2]], size: 0.9 });
    }

    // ── the tool keys beside the pedestal: python on "python", finish on "finish"; the model taps python ──
    keys.place(0, { rise: P.popK(t, wPython - 0.08, 0.4, 2.0) * (1 - C.ep(t, s(5) + 0.4, 0.3)), press: P.pulse(t, wAnswer - 0.05, 0.35) });
    keys.place(1, { rise: P.popK(t, wFinish - 0.08, 0.4, 2.0) * (1 - C.ep(t, s(5) + 0.4, 0.3)) });

    // ── the model ──
    {
      const id = C.idle(t, 3), top = ped.top(), pos = [M_ON[0], top, M_ON[2]];
      let p = pos.slice(), sy = id.sy, tilt = id.tilt, yaw = C.yawTo(M_ON, cam) * 0.8, look = cam, lid = 0, happy = 0, smile = 0.6, open = 0, bow = 0;
      const faceTo = (q, k = 0.3) => { yaw = C.yawMix(C.yawTo(M_ON, cam) * 0.8, C.yawTo(M_ON, q), k); };
      if (t < s(4)) { look = t < wEngine ? [-0.4, 0.8, -0.6] : [QUOTE_IN[0], 0.5, QUOTE_IN[2]]; }
      if (t > s(4) && t < s(5)) {
        look = t < wPython - 0.1 ? cam : t < wFinish ? keys.faceAt(0) : t < wAnswer - 0.3 ? keys.faceAt(1) : keys.faceAt(0);
        if (t > wPython - 0.1) faceTo(keys.faceAt(0), 0.3);
        const tap = P.pulse(t, wAnswer - 0.14, 0.36);
        if (tap > 0) { tilt = [tilt[0] - 0.14 * tap, tilt[1] + 0.12 * tap]; sy *= 1 - 0.07 * tap; }
        if (t > wAnswer + 0.25) { look = cam; happy = 0.2 * C.ep(t, wAnswer + 0.25, 0.3); }
      }
      // sends the hang cell (python, 2) toward the worker, off to the right
      const send = P.pulse(t, wPython2 - 0.1, 0.32);
      if (send > 0) { tilt = [tilt[0] + 0.16 * send, tilt[1]]; }
      // "What does the model see?": to the camera, a small "hm"; then reads the strip and the screenshot
      if (t > s(6) - 0.05 && t < s(8)) {
        look = t < wPrints ? cam : t < wShot ? [STRIP_AT[0], STRIP_AT[1] + 0.1, STRIP_AT[2]] : SHOT_AT;
        open = 0.15 * P.win(t, wSee - 0.05, wPrints - 0.3, 0.2, 0.3); smile = t < wPrints ? 0.35 : 0.55;
        lid = t > wPrints + 0.3 ? 0.3 : 0;
        if (t > wPrints) faceTo(STRIP_AT, 0.35);
      }
      // the click chain: prints at HOME, nudges it to the worker
      if (t > s(10) - 0.05 && t < s(11)) {
        look = t < kA ? HOME : t < kC ? clickPos(t) : [0.9, 0.5, -0.2];
        lid = t < kA ? 0.25 : 0.1; faceTo(t < kA ? HOME : [1, 0, 0], 0.25);
        const nd = P.pulse(t, kA - 0.1, 0.3); if (nd > 0) tilt = [tilt[0] + 0.15 * nd, tilt[1] + 0.06 * nd];
      }
      // "Verify the actual outcome after every mutation": an emphatic nod (and a smaller one on "mutation")
      if (t > s(11) && t < s(12)) {
        look = cam; smile = 0.5;
        bow = 0.3 * P.pulse(t, wVerify - 0.1, 0.55) + 0.18 * P.pulse(t, wMutation - 0.05, 0.45);
        lid = 0.1 + 0.15 * P.pulse(t, wVerify - 0.1, 0.55);
      }
      // finish: prints the finish cell to its left; the ✓; it floats away up-left
      if (t > s(15) && t < s(16)) {
        look = t < wFinish2 - 0.1 ? cam : t < wResult + 0.6 ? FIN_AT : finPos(t);
        lid = t > wFinish2 && t < wResult ? 0.25 : 0; faceTo(FIN_AT, t > wFinish2 - 0.1 ? 0.3 : 0);
        if (t > wResult + 0.1) { happy = 0.26 * C.ep(t, wResult + 0.1, 0.3); smile = 0.8; }
      }
      // the judge: watches it come in, then the judgement card
      if (t > s(16)) { look = t < wFlags ? judgeAt(t) : JCARD_AT; faceTo(t < wFlags ? [0.5, 0, 1.0] : JCARD_AT, 0.35); }
      model.pose({ pos: p, sy, tilt, yaw, look, lid, happy, smile, open, bow, ground: top, t });
    }

    // ── the worker (killed on "killed") and the fresh one ──
    const tPop = wKilled + 0.5;
    {
      const id = C.idle(t, 13), top = block.top();
      let pos = [W_ON[0], top, W_ON[2]], sy = id.sy, tilt = id.tilt, yaw = C.yawTo(W_ON, cam) * 0.8, look = cam, lid = 0, happy = 0, smile = 0.6, open = 0, blink;
      if (t < s(4)) { look = t < wCommit ? cam : t < wEngine ? [-0.4, 0.95, -0.7] : t < wLoop ? [QUOTE_IN[0], 0.45, QUOTE_IN[2]] : [QUOTE_IN[0], 0.42, QUOTE_IN[2]]; happy = 0.18 * P.pulse(t, wCommit + 0.3, 1.0); }
      const tLand = wPython2 + 0.7;
      if (t > s(5) && t < tLand) look = [-1.4, 1.0, 0.4];
      sy *= 1 - P.landSq(t, tLand, 0.15);
      // runs the cell: small rapid hops, focused
      if (t > tLand + 0.3 && t < wHangs) { const k = Math.floor((t - tLand - 0.3) / 0.24); const hb = C.hop(t, tLand + 0.3 + k * 0.24 + 0.04, pos, pos, { h: 0.024, dur: 0.15, antic: 0.04, squash: 0.08 }); pos = hb.pos; sy *= hb.sy; lid = 0.36; look = [W_ON[0] + 0.3, 0.55, 0.4]; }
      if (t > wWorker - 0.2 && t < wWorker + 0.6) { look = cam; lid = 0; }
      // hangs: frozen mid-hop, sleepy lids, no blinks; then squashed down into the bench and gone
      let hide = false, scale = 1;
      if (t >= wHangs) { pos = [pos[0], top + 0.05, pos[2]]; sy = 1.06; tilt = [0.04, 0]; lid = 0.6; blink = 0; look = [W_ON[0] + 0.5, 0.6, 0.6]; smile = 0.2; }
      if (t >= wKilled - 0.05) {
        const u = C.ep(t, wKilled - 0.05, 0.24, C.ease.inOut);
        pos = [pos[0], top + 0.05 * (1 - u), pos[2]]; sy = C.lerp(1.06, 0.4, u); scale = 1 - 0.97 * u; hide = u >= 0.999;
      }
      if (t > wKilled + 0.15) events.push({ t0: wKilled + 0.15, pos: [W_ON[0], top, W_ON[2]], size: 1.2 });
      worker.pose({ pos, sy, tilt, yaw, look, lid, happy, smile, open, blink, ground: top, t, scale, hide: hide || t > wKilled + 0.4 });
    }
    {
      const id = C.idle(t, 23), top = block.top(), pp = C.pop(t, tPop);
      let pos = [W_ON[0], top, W_ON[2]], sy = pp.sy * id.sy, tilt = id.tilt, yaw = C.yawTo(W_ON, cam) * 0.8, look = cam, lid = 0, happy = 0, smile = 0.6;
      if (t > tPop && t < wBrowser) { look = t < tPop + 0.5 ? [W_ON[0] - 0.6, 0.6, 0.6] : cam; }
      if (t > wBrowser - 0.1 && t < s(6)) { look = [1.6, 0.62, -0.4]; yaw = C.yawMix(yaw, C.yawTo(W_ON, [1.6, 0, -0.4]), 0.3); }
      if (t > s(6) && t < s(10)) look = cam;
      // the click chain: catch on the head, shove into the cord
      if (t > s(10) && t < s(11)) {
        look = t < kC ? clickPos(t) : [1.0, 0.4, -0.3];
        sy *= 1 - P.landSq(t, kC, 0.14);
        const sh = P.pulse(t, kS - 0.05, 0.25); if (sh > 0) tilt = [tilt[0] + 0.2 * sh, tilt[1]];
      }
      if (t > s(12) && t < s(13)) look = [1.0, 0.35, -0.3];
      if (t > s(13) && t < s(15)) { look = t < wStep ? cam : P.COUNTER.at; if (t > wHundred + 0.6) { look = cam; happy = 0.2 * C.ep(t, wHundred + 0.6, 0.3); } }
      if (t > s(16)) { look = t < wFlags ? judgeAt(t) : JCARD_AT; yaw = C.yawMix(C.yawTo(W_ON, cam) * 0.8, C.yawTo(W_ON, t < wFlags ? [0.8, 0, 1.0] : JCARD_AT), 0.3); }
      fresh.pose({ pos, sy, tilt, yaw, look, lid, happy, smile, ground: top, t, scale: pp.scale });
    }

    // ── the hang cell: from the model (off frame left) onto the worker's head; wobbles with a ticking clock; gone with it ──
    {
      const tL = wPython2 + 0.05, tLand = wPython2 + 0.7, wt = worker.top().pos;
      const onHead = [wt.x, wt.y + 0.28 / 2 + 0.004, wt.z];
      let p = C.arc(t, tL, tLand - tL, [-1.3, 1.0, 0.5], onHead, 0.35), k = P.popK(t, tL, 0.2, 1.6), rz = 0.04 * Math.sin(t * 5);
      if (t >= tLand) p = onHead;
      if (t >= wHangs) rz = 0.12 * Math.sin((t - wHangs) * 9) * Math.exp(-(t - wHangs) * 0.8) + 0.06 * Math.sin(t * 13);
      k *= 1 - C.ep(t, wKilled - 0.02, 0.2, C.ease.inOut);
      hang.position.set(...p); hang.rotation.set(0, C.yawTo(p, cam) * 0.85, rz);
      P.scl(hang, t > s(5) - 0.01 ? k : 0);
      const ck = P.popK(t, wHangs + 0.05, 0.3, 2.2) * (1 - C.ep(t, wKilled - 0.02, 0.2));
      clock.place({ pos: [p[0] + 0.17, p[1] + 0.13, p[2] + 0.05], cam, k: ck, ang: Math.floor((t - wHangs) * 4) * (Math.PI / 6) });
    }
    // `nodes` on the shelf: there from idea; pops away when the worker is killed (variables don't survive)
    {
      shelf.place({ rise: 1 });
      const gone = C.ep(t, wKilled + 0.02, 0.22, C.ease.inOut);
      shelf.tile.position.set(...P.NODE_ON); shelf.tile.rotation.set(0, C.yawTo(P.NODE_ON, cam) * 0.7, 0);
      P.scl(shelf.tile, (1 + 0.25 * Math.sin(gone * Math.PI)) * (1 - gone));
      if (t > wKilled + 0.2) events.push({ t0: wKilled + 0.2, pos: [P.NODE_ON[0], P.SHELF.at[1] + P.SHELF.h, P.NODE_ON[2]], size: 0.5 });
    }

    // ── what the model sees: the torn strip (via the worker, from the right) and a screenshot ──
    {
      const tIn = wPrints - 0.25, u = C.prog(t, tIn, 0.55);
      const p = C.arc(t, tIn, 0.55, [-1.1, 1.05, 0.5], STRIP_AT, 0.2);
      strip.place({ pos: [p[0], p[1] + (u >= 1 ? Math.sin(t * 1.7) * 0.004 : 0), p[2]], cam, k: t > s(6) && t < s(8) ? C.ep(t, tIn, 0.25) : 0, cut: C.ep(t, wChars - 0.05, 0.35), roll: 0.25 * Math.sin(u * Math.PI) });
      const sIn = wShot - 0.15, su = C.prog(t, sIn, 0.5);
      const sp = C.arc(t, sIn, 0.5, [-1.2, 1.15, 0.6], SHOT_AT, 0.16);
      P.faceCam(shotA, [sp[0], sp[1] + (su >= 1 ? Math.sin(t * 2) * 0.004 : 0), sp[2]], cam, 0.9, 0, 0.2 * Math.sin(su * Math.PI));
      P.scl(shotA, t > s(6) && t < s(8) ? 0.82 * C.ep(t, sIn, 0.2) : 0);
    }

    // ── the tree: one card per id line, floating in front of the page ──
    {
      const fadeOthers = C.ep(t, wFortyone - 0.2, 0.3, C.ease.inOut);
      ax.forEach((card, i) => {
        // appears where its tile is, mid-lift; settles into the column
        const keysOf = Object.keys(TILE_TO_AX).filter((k) => TILE_TO_AX[k] === i), lead = keysOf[0];
        const pk = peel(lead), swap = i === P.AX41 && t > wFortyone - 0.3 ? 1 : C.smooth(C.clamp((pk - 0.45) / 0.25));
        const rest = X.LAYOUT[lead].slots, from = browser.pageAt(rest[0], rest[1], X.FRONT + AXZ * 0.55);
        const to = browser.pageAt(-0.05, AXY[i], X.FRONT + AXZ);
        const settle = C.ep(t, wAcc + 0.25 + i * 0.07, 0.55, C.ease.inOut);
        const back = i === P.AX41 ? 1 : 1 - C.ep(t, wFortyone - 0.15, 0.45, C.ease.inOut);
        let pos = P.mix3(from, to, settle * back), k = swap;
        if (i !== P.AX41) k *= 1 - fadeOthers;
        if (i === P.AX41 && t > wFortyone - 0.15) {                      // the line docks onto Book 41: this line is that button
          const L41 = X.LAYOUT.book41.slots, dk = C.ep(t, wFortyone + 0.25, 0.45, C.ease.inOut);
          pos = P.mix3(to, browser.pageAt(L41[0], L41[1], X.FRONT + 0.08), dk); k *= 1 - 0.8 * dk; if (dk >= 0.999) k = 0;
        }
        card.position.set(...pos); card.rotation.set(0, C.yawTo(pos, cam) * 0.6 + X.POS.browser.yaw * 0.4, 0);
        P.scl(card, t > s(8) && t < s(10) + 0.2 ? k : 0);
        if (i === P.AX41) {
          const under = [['role', wRole], ['name', wName], ['id', wId]].map(([part, tw]) => ({ line: 0, from: P.AX_PARTS[part][0], to: P.AX_PARTS[part][1], k: C.ep(t, tw - 0.05, 0.3) }));
          card.show({ under, hi: t > wBook - 0.1 ? 0 : -1 });
          card.body.material.emissive.set('#FFB24D'); card.body.material.emissiveIntensity = 0.38 * P.win(t, W('button', 1, wFortyone - 0.85) - 0.05, s(10), 0.3, 0.3);
        }
      });
    }

    // ── the click cell: at the model (wide), onto the worker, into the cord, along it, up beside the page ──
    function clickPos(tt) {
      const wt = { x: W_ON[0], y: X.TOP + C.AGENT.height, z: W_ON[2] }, onHead = [wt.x, wt.y + CLICK_H * 0.42 / 2 + 0.004, wt.z];
      const cu = (v) => { const q = cord.pointAt(v); return [q[0], q[1] + 0.08, q[2]]; };
      if (tt < kA) return HOME;
      if (tt < kC) return C.arc(tt, kA, kC - kA, HOME, onHead, 0.3);
      if (tt < kS) return onHead;
      if (tt < kR) return P.mix3(onHead, cu(0), C.ease.inOut((tt - kS) / (kR - kS)));
      if (tt < kE) return cu(C.ease.inOut((tt - kR) / (kE - kR)));
      return C.arc(tt, kE, kH - kE, cu(1), CLICK_AT, 0.25);
    }
    {
      let k = 0, p = clickPos(t);
      if (t > kP - 0.02 && t < s(11)) {
        k = 0.42 * P.popK(t, kP - 0.02, 0.25, 1.8);
        if (t > kE) k = C.lerp(0.42, 1, C.ease.inOut(C.prog(t, kE, kH - kE)));
      }
      if (t > s(12) - 0.01 && t < s(13)) { k = 1; p = CLICK_AT; }
      clickCard.setLines(null, t < kA ? C.prog(t, kP, 0.32) : 1);
      const hi = t < kLine1 ? -1 : t < wBox - 0.08 ? 0 : t < wMiddle - 0.08 ? 1 : t < s(12) ? 2 : 3;
      clickCard.highlight(t > s(11) && t < s(12) ? -1 : hi);
      clickCard.position.set(p[0], p[1] + (t > kH ? Math.sin(t * 1.6) * 0.004 : 0), p[2]);
      clickCard.rotation.set(0, C.yawTo(p, cam) * 0.92, t < kH ? 0.05 * Math.sin(t * 7) : 0);
      P.scl(clickCard, k);
    }

    // ── verification: the screenshot comes back along the cord; a ✓ above the Tue row ──
    {
      const t0 = wReads - 0.1, u = C.prog(t, t0, 0.9);
      const q = cord.pointAt(1 - 0.75 * C.ease.inOut(C.clamp((u - 0.25) / 0.75)));
      const up = [q[0], q[1] + 0.07 + 0.05 * Math.sin(C.clamp(u * 1.3) * Math.PI), q[2] + 0.05];
      P.faceCam(shotB, up, cam, 0.9, 0, 0.1 * Math.sin(u * Math.PI));
      P.scl(shotB, t > s(12) && t < s(13) ? 0.62 * P.popK(t, t0, 0.25, 1.6) : 0);
      const vk = P.popK(t, wAgain - 0.03, 0.4, 2.3);
      const r1 = browser.pageAt(0.6, browser.tile('row1').position.y, X.FRONT + 0.1);
      verify.position.set(r1[0], r1[1] + Math.sin(t * 2.4) * 0.005, r1[2]);
      verify.rotation.set(0, C.yawTo(r1, cam) * 0.8, 0);
      verify.scale.setScalar(Math.max(1e-4, 0.12 * vk)); verify.visible = vk > 0.002 && t < s(13);
    }

    // ── the step counter on the bench face ──
    {
      const k = P.popK(t, wStep - 0.05, 0.35, 2.0);
      let str = 'step 1';
      if (t > wHundred - 0.05) { const i = Math.floor((t - wHundred + 0.05) / 0.09); str = i < FLICK.length ? FLICK[i] : D.numbers.steps.shown; }
      counter.show(str);
      const bump = t > wHundred - 0.05 + FLICK.length * 0.09 ? P.pulse(t, wHundred - 0.05 + FLICK.length * 0.09, 0.3) : 0;
      counter.position.set(...P.COUNTER.at); counter.rotation.set(0, 0, 0);
      P.scl(counter, (t > s(13) && t < s(15) ? k : 0) * (1 + 0.08 * bump));
    }

    // ── finish: printed to the model's left, a ✓, then it floats up-left and away ──
    function finPos(tt) { return tt < wResult + 0.55 ? FIN_AT : C.arc(tt, wResult + 0.55, 0.7, FIN_AT, [FIN_AT[0] - 0.6, FIN_AT[1] + 1.1, FIN_AT[2] + 0.2], 0.1); }
    {
      const p = finPos(t), k = P.popK(t, wFinish2 - 0.05, 0.3, 1.8) * (1 - C.ep(t, wResult + 0.95, 0.3));
      finCard.setLines(null, C.prog(t, wFinish2, 0.45));
      P.faceCam(finCard, p, cam, 0.9); P.scl(finCard, t > s(15) && t < s(16) ? k : 0);
      const ck = P.popK(t, wResult - 0.05, 0.35, 2.2) * (1 - C.ep(t, wResult + 0.95, 0.3));
      finChk.position.set(p[0] + 0.56, p[1] + 0.1, p[2] + 0.03); finChk.rotation.set(0, C.yawTo(p, cam) * 0.9, 0);
      finChk.scale.setScalar(Math.max(1e-4, 0.12 * ck)); finChk.visible = ck > 0.002 && t > s(15) && t < s(16);
    }

    // ── the judge: hops in from behind-right; glides along the trace with its magnifier; the judgement card ──
    function judgeAt(tt) {
      const h = P.hopPath(tt, s(16) + 0.15, JUDGE_PATH, { gap: 0.44, dur: 0.38, h: 0.13 });
      if (tt < wGrades + 0.15) return [h.pos[0], 0.3, h.pos[2]];
      const g = C.ep(tt, wGrades + 0.15, wFlags - 0.25 - (wGrades + 0.15), C.ease.inOut);
      const a = X.POS.judgeAt, x = C.lerp(GLIDE_X0, GLIDE_X1, g);
      const toRow = C.ep(tt, wGrades + 0.15, 0.3, C.ease.inOut);
      return [C.lerp(a[0], x, toRow), 0.3, C.lerp(a[2], GLIDE_Z, toRow)];
    }
    {
      const id = C.idle(t, 17);
      const h = P.hopPath(t, s(16) + 0.15, JUDGE_PATH, { gap: 0.44, dur: 0.38, h: 0.13 });
      let pos = h.pos, sy = h.sy * id.sy, tilt = h.air ? h.tilt : id.tilt, yaw = h.moving ? P.travelYaw(pos, cam, h.dir, 0.3) : C.yawTo(pos, cam) * 0.8, look = cam, inspect = 0, lid = 0, smile = 0.55, happy = 0;
      if (t > wGrades + 0.1) {
        const q = judgeAt(t); pos = [q[0], 0, q[2]]; sy = id.sy; tilt = id.tilt;
        const card = TR.x.reduce((b, x) => (Math.abs(x - pos[0]) < Math.abs(b - pos[0]) ? x : b), TR.x[0]);
        look = [card, 0.02, TR.z]; inspect = C.ep(t, wGrades + 0.3, 0.35) * (1 - C.ep(t, wFlags - 0.2, 0.25));
        yaw = C.yawMix(C.yawTo(pos, cam) * 0.7, C.yawTo(pos, [card, 0, TR.z + 0.4]), 0.35);
        tilt = [tilt[0], tilt[1] + 0.08 * inspect];
      }
      if (t > wFlags - 0.2) {
        const line = jcardLine(P.JUDGE_INJ);
        look = t < wOrders - 0.1 ? JCARD_AT : line;
        inspect = C.ep(t, wFlags + 0.1, 0.4);
        yaw = C.yawMix(C.yawTo(pos, cam) * 0.6, C.yawTo(pos, JCARD_AT), 0.55);
        happy = 0.15 * C.ep(t, wOrders + 0.3, 0.4);
      }
      judge.pose({ pos, sy, tilt, yaw, look, inspect, lid, smile, happy, ground: 0, t, hide: t < s(16) });
    }
    // the trace: the run's five cards lie down in a row on "grades"
    trace.forEach((card, i) => {
      const t0 = wGrades - 0.15 + i * 0.09, u = C.prog(t, t0, 0.4);
      const y = 0.012 + 0.25 * (1 - C.ease.out(u)) + Math.abs(Math.sin(C.clamp((t - t0 - 0.4) * 6) * Math.PI)) * 0.01 * Math.exp(-(t - t0 - 0.4) * 6) * (u >= 1 ? 1 : 0);
      card.position.set(TR.x[i], y, TR.z);
      card.rotation.set(-Math.PI / 2 * C.ease.inOut(u), 0.06 * (i % 2 ? 1 : -1), 0, 'YXZ');
      P.scl(card, t > s(16) ? (TR.w / (card.userData.w ?? TR.w)) * C.ep(t, t0, 0.15) : 0);
      if (t > t0 + 0.4) events.push({ t0: t0 + 0.4, pos: [TR.x[i], 0, TR.z], size: 0.35 });
    });
    // the judgement card: pops up on "flags"; the injection line underlines on "orders"
    function jcardLine(i) { const r = (i - 1) * 0.3 * 0.27; return [JCARD_AT[0] - 0.05, JCARD_AT[1] - r, JCARD_AT[2] + 0.02]; }
    {
      const k = P.popK(t, wFlags - 0.05, 0.45, 1.8);
      jcard.show({ under: [{ line: P.JUDGE_INJ, from: 0, to: 'prompt_injection_detected'.length, k: C.ep(t, wOrders - 0.05, 0.45, C.ease.inOut) }], hi: t > wOrders - 0.1 ? P.JUDGE_INJ : -1 });
      P.faceCam(jcard, [JCARD_AT[0], JCARD_AT[1] + Math.sin(t * 1.6) * 0.004, JCARD_AT[2]], cam, 0.9);
      P.scl(jcard, t > s(16) ? k : 0);
    }

    dust.pose(t, events.slice(-10));
    if (!globalThis.__sweep) S.render(ctx, 1, t);

    // ── type ──
    C.source(ctx, D.srcTag(), { alpha: P.win(t, wCommit, wEngine, 0.3, 0.3) });
    const pQ = P.win(t, wEngine + 0.1, s(3) + 0.35, 0.4, 0.3);
    C.source(ctx, D.srcTag(D.ex.migratingEngine.path), { alpha: pQ });
    const pL = P.win(t, wLoop + 0.3, s(5) - 0.1, 0.35, 0.25);
    C.source(ctx, D.srcTag(D.ex.loopDoc.path), { alpha: pL });
    const pT = P.win(t, wPython + 0.1, s(5) - 0.1, 0.4, 0.25);
    P.codeBlock(ctx, `${D.ex.agentTools.path}:${D.ex.agentTools.lines}`, [D.ex.agentTools.show], { p: pT, x: 150, y: 150, size: 27 });
    C.label(ctx, S, [W_ON[0] + 0.06, X.TOP + 0.3, W_ON[2] + 0.1], D.crew.worker.label, { p: P.win(t, wWorker - 0.05, wHangs - 0.15, 0.3, 0.25), dx: 60, dy: -235, dot: PAL.cobalt, sub: `${D.crew.worker.sub} · a separate process`, subMono: true });
    const pS = P.win(t, wBrowser - 0.25, s(6) - 0.05, 0.4, 0.25);
    X.caption(ctx, D.ex.sessionDoc.show, { p: pS, kicker: D.ex.sessionDoc.path, size: 50, width: 1300, y: 210 });
    C.source(ctx, D.srcTag(D.ex.sessionDoc.path), { alpha: pS });
    const pM = P.win(t, wChars + 0.1, s(8) - 0.05, 0.35, 0.25);
    P.kickerAt(ctx, S, [STRIP_AT[0], STRIP_AT[1] + 0.48, STRIP_AT[2]], D.ex.maxOutput.show, { p: pM, size: 30, color: PAL.ink });
    C.source(ctx, D.srcTag(D.ex.maxOutput.path), { alpha: pM });
    const pA = P.win(t, wAcc + 0.4, s(10) - 0.05, 0.4, 0.25);
    X.caption(ctx, D.ex.promptAx.show[0], { p: pA, kicker: D.ex.promptAx.path, size: 36, width: 1660, y: 180 });
    P.kickerAt(ctx, S, browser.pageAt(-0.05, AXY[3] - 0.13, X.FRONT + AXZ), 'what its code printed', { p: P.win(t, wAcc + 1.0, wFortyone - 0.3, 0.4, 0.25), size: 28 });
    C.source(ctx, D.srcTag(D.ex.promptAx.path), { alpha: Math.max(pA, P.win(t, kLine1 - 0.2, s(11), 0.3, 0.2), P.win(t, s(12), s(13), 0.2, 0.2)) });
    const pV = P.win(t, s(11) + 0.15, s(12) - 0.05, 0.4, 0.25);
    X.caption(ctx, D.ex.promptVerify.show[1], { p: pV, kicker: D.ex.promptVerify.path, size: 64, width: 1250, y: 300 });
    C.source(ctx, D.srcTag(D.ex.promptVerify.path), { alpha: pV });
    C.source(ctx, D.srcTag(D.ex.maxSteps.path), { alpha: P.win(t, wHundred + 0.3, s(15) - 0.05, 0.3, 0.25) });
    C.label(ctx, S, judgeAt(t).map((v, j) => v + [0.02, 0.05, 0.06][j]), D.crew.judge.label, { p: P.win(t, wJudge - 0.05, wGrades - 0.2, 0.3, 0.25), dx: -240, dy: 70, dot: PAL.grape, sub: `${D.crew.judge.sub} · one more model call`, subMono: true });
    C.source(ctx, D.srcTag(D.ex.judgeField.path), { alpha: C.ep(t, wFlags + 0.1, 0.4) });
    X.exampleTag(ctx, P.win(t, wPython2 - 0.2, 1e9, 0.3));
    C.finish(ctx, t, { dur });
  },
};
