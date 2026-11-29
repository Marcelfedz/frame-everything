// browser-use · 03-idea (crew). What is the one idea behind it?
// Opens on problem's last frame: the plunger and its ✗ sink, you shrug the chore stack off and hop out front-left. The
// workshop assembles: the pedestal rises and the model hops onto it; on "hands" it glances at itself (no hands) and the
// block rises reprinted as the REPL bench with the worker popping up on top. The page reloads; a faint clay ring traces
// the loop on the floor. README.md:54 floats up; labels pin the model and the worker; the CDP cord draws itself to the
// browser. The model leans toward the browser and stops short. It writes the look cell (example), nudges it to the
// worker, who sets it on the bench; the bench glows, `nodes` lands on the shelf. The worker shoves the card into the
// cord; beads run to the page (click, type, read). A bead runs back: the output and a screenshot, tossed to the model,
// which writes the next cell. Striking shot: the camera rises to the wide set while one card at a time laps the loop,
// faster each lap, leaving ghost trails on the ring; the page books, and the last card becomes finish ✓.
import * as C from '/engine/styles/crew.js';
import { D } from './_data.js';
import * as X from './_crew-set.js';
import * as P from './_inside-parts.js';
const { THREE, PAL } = C;

const PE = X.PROBLEM_END;
const YOU0 = PE.you.pos;
const YOU_PATH = [YOU0, [-0.2, 0, 0.98], [-0.95, 0, 1.2], [-1.65, 0, 1.32], X.POS.you];
const YOU_OUT = [X.POS.you, [-3.0, 0, 1.3], [-3.65, 0, 1.4]];
const CHORE_TO = [[0.98, 0, 0.8], [1.18, 0, 0.62], [0.8, 0, 1.0]];
const M_ON = X.POS.modelOn, W_ON = X.POS.workerOn;
const M_IN = [[-3.05, 0, -0.3], [-2.42, 0, 0.0], M_ON];
const PED = X.POS.pedestal;
const CELL_AT = [-2.3, 0.9, 0.6];                              // the cell prints here, in front-right of the model
const BENCH_CARD = [-0.24, X.TOP + 0.085, 0.16];                 // the cell standing on the bench (scaled 0.5)
const CORD0 = X.POS.cord.pts[0];
const OUT_AT = [0.18, 1.04, 0.22], SHOT_AT = [0.56, 1.0, 0.18];  // the output and the screenshot over the bench's right end
const READ1 = [-1.3, 0.74, 0.66], READ2 = [-0.92, 0.7, 0.72];   // where the model reads them
const QUOTE_AT = [-0.62, 1.12, 0.42];
const WTOP = [W_ON[0], W_ON[1] + C.AGENT.height + 0.07, W_ON[2]];
const FIN_AT = [M_ON[0] + 0.02, M_ON[1] + C.AGENT.height + 0.2, M_ON[2] + 0.06];
const LAP_K = 0.95;
const LAP_HOME = [-1.42, 0.88, 0.48];                             // the next cell prints here and every lap starts and ends here

let S, block, ped, browser, cord, script, ring, shelf, model, worker, you, chores = [];
let quote, cell, out, shot, lap, fin, finChk, dust;

export default {
  async setup(env) {
    await X.fonts();
    S = X.studio();
    block = X.makeBlock(); ped = X.makePedestal(); browser = X.makeBrowser(); cord = X.makeCord(); script = X.makeScript();
    ring = P.makeRing(); shelf = P.makeShelf();
    for (const o of [block, ped, browser, cord, script, ring, shelf]) S.root.add(o.group);
    S.root.add(shelf.tile);
    model = X.makeModel(3); worker = X.makeWorker(13); you = X.makeYou(PE.you.seed);
    S.root.add(model, worker, you);
    for (let k = 0; k < 3; k++) { const c = X.makeChore(k); chores.push(c); S.root.add(c); }
    quote = P.makeQuote('README.md', D.ex.readmeWhole.show, { w: 1.2, h: 0.4, maxLines: 2 });
    cell = X.makeCard({ w: 0.8, h: 0.3, header: 'cell', lines: D.example.cells.look });
    out = X.makeCard({ w: 0.46, h: 0.27, lines: D.example.ax, header: 'output' });
    shot = X.makeShot(); shot.set({ mode: 'slots' });
    lap = X.makeCard({ w: 0.44, h: 0.26, header: 'cell', lines: D.example.cells.click });
    fin = X.makeCard({ w: 0.5, h: 0.14, lines: ['finish(result)'], align: 'center' });
    finChk = C.check({ size: 0.12 });
    dust = C.puffs(10, { balls: 7, r: 0.018 });
    for (const o of [quote, cell, out, shot, lap, fin, finChk, dust]) S.root.add(o);
    const T = browser.tiles;
    const pedProbe = [0.16, 0.069].map((y) => { const o = new THREE.Object3D(); o.position.set(0, y, X.POS.pedestal.r); ped.body.add(o); return o; });
    X.registerPrints(S, [
      { name: 'bench', obj: block.bench, rect: [-0.68, 0.18, -0.19, 0.12] }, { name: 'pedestal', obj: pedProbe[0], rect: [-0.21, 0.21, -0.055, 0.055] }, { name: 'pedestal-sub', obj: pedProbe[1], rect: [-0.25, 0.25, -0.03, 0.03] },
      { name: 'page:heading', obj: T.heading.print }, { name: 'page:row0', obj: T.row0.print }, { name: 'page:row1', obj: T.row1.print },
      { name: 'page:row2', obj: T.row2.print }, { name: 'page:book41', obj: T.book41.print }, { name: 'page:field', obj: browser.prints.field },
      { name: 'page:url', obj: browser.prints.url }, { name: 'page:tab', obj: browser.prints.tab }, { name: 'page:booked', obj: browser.prints.booked },
      { name: 'cdp-tag', obj: cord.card.front }, { name: 'plate', obj: script.plate.front },
      ...chores.map((c, k) => ({ name: `chore:${k}`, obj: c.face })),
      { name: 'quote', obj: quote.front }, { name: 'cell', obj: cell.front }, { name: 'out', obj: out.front }, { name: 'shot', obj: shot.front },
      { name: 'lap', obj: lap.front }, { name: 'finish', obj: fin.front }, { name: 'nodes', obj: shelf.tile.front },
    ]);
  },

  draw(ctx, t, env) {
    X.capReset();
    const c = C.cues(env), dur = env.dur, s = (i) => c.s(i);
    const W = (w, n, f) => c.word(w, n) ?? f;
    const wIdea = W('idea', 1, 0.6), wModel = W('model', 1, 1.3), wHands = W('hands', 1, 2.12), wBrowser = W('browser', 1, 2.99), wLoop = W('loop', 1, 4.35);
    const wModel2 = W('model', 2, s(2) + 0.25), wRepl = W('repl', 1, s(2) + 0.82), wCdp = W('cdp', 1, s(2) + 1.39), wAgent = W('agent', 1, s(3) + 0.78);
    const wBrain = W('brain', 1, s(4) + 0.83), wNever = W('never', 1, s(4) + 1.5), wTouches = W('touches', 1, s(4) + 1.8);
    const wWrites = W('writes', 1, s(5) + 0.14), wPython = W('python', 1, s(5) + 1.15);
    const wRuns = W('runs', 1, s(6) + 1.82), wVars = W('variables', 1, s(6) + 3.36);
    const wCdp2 = W('cdp', 2, s(7) + 0.24), wProtocol = W('protocol', 1, s(7) + 1.78), wClick = W('click', 1, s(7) + 4.84), wType = W('type', 1, s(7) + 5.27), wRead = W('read', 1, s(7) + 5.82);
    const wComes = W('comes', 1, s(8) + 0.45), wText = W('text', 1, s(8) + 1.04), wShot = W('screenshot', 1, s(8) + 1.54), wModel4 = W('model', 4, s(8) + 2.72), wWrites2 = W('writes', 2, s(8) + 3.42);
    const wFinish = W('finish', 1, s(9) + 1.49);

    // ── laps (the striking shot): one card at a time, model → worker → cord → page → cord → model ──
    const L0 = wWrites2 + 0.6, LT = Math.max(1.2, wFinish - 0.04 - L0), LD = [0.44, 0.32, 0.24].map((k) => k * LT);
    const LS = [L0, L0 + LD[0], L0 + LD[0] + LD[1]], LE = LS[2] + LD[2];
    const lapU = (l) => C.clamp((t - LS[l]) / LD[l]);
    const tBook = LS[2] + 0.6 * LD[2];
    const lapNow = t < L0 ? -1 : t >= LE ? 3 : t < LS[1] ? 0 : t < LS[2] ? 1 : 2;

    // ── camera ──
    const END = PE.cam;
    const SET1 = { pos: [-0.3, 1.5, 4.75], look: [-0.15, 0.48, -0.1], fov: 34, blur: 0.45, focus: [-0.8, 0.5, 0.2] };
    const MID = { pos: [-2.9, 1.6, 3.45], look: [0.0, 0.3, -0.3], fov: 34, blur: 0.5, focus: [-1.75, 0.45, 0.25] };
    const MODC = { pos: [-1.55, 1.2, 2.62], look: [-2.0, 0.8, 0.42], fov: 28, blur: 0.55, focus: [-2.05, 0.62, 0.45] };
    const BENCH = { pos: [0.65, 1.45, 4.3], look: [0.6, 0.55, -0.15], fov: 30, blur: 0.5, focus: [0.0, 0.62, 0.0] };
    const CORD = { pos: [1.95, 1.05, 2.55], look: [1.35, 0.64, -0.35], fov: 32, blur: 0.5, focus: [1.3, 0.5, -0.4] };
    const SET2 = { pos: [0.9, 1.4, 3.6], look: [-0.8, 0.52, 0.1], fov: 30, blur: 0.5, focus: [-0.6, 0.6, 0.3] };
    const WIDE = { ...D.cam.wide, blur: 0.4 };
    S.cam(t, [
      { t: 0, ...END },
      { t: wIdea - 0.05, ...END, pos: [END.pos[0] + 0.004, END.pos[1], END.pos[2] + 0.01] },
      { t: wModel + 0.75, ...SET1, ease: 'smooth' },
      { t: s(4), ...SET1, pos: [-0.31, 1.49, 4.68] },
      { t: s(4) + 0.95, ...MID, ease: 'smooth' },
      { t: s(5) - 0.45, ...MID, pos: [-2.85, 1.59, 3.4] },
      { t: wWrites + 0.3, ...MODC, ease: 'smooth' },
      { t: wPython, ...MODC, pos: [-1.55, 1.2, 2.57] },
      { t: s(6) + 0.05, ...BENCH, ease: 'smooth' },
      { t: wCdp2, ...BENCH, pos: [0.63, 1.44, 4.18] },
      { t: wCdp2 + 1.5, ...CORD, ease: 'smooth' },
      { t: s(8), ...CORD, pos: [1.93, 1.05, 2.5] },
      { t: s(8) + 0.95, ...SET2, ease: 'smooth' },
      { t: L0 - 0.3, ...SET2, pos: [0.88, 1.39, 3.52] },
      { t: LS[1] + 0.25, ...WIDE, ease: 'smooth' },
      { t: dur, ...WIDE, pos: [WIDE.pos[0] + 0.02, WIDE.pos[1] + 0.01, WIDE.pos[2] - 0.05] },
    ]);
    const cam = S.camera.position.clone();
    const events = [];

    // ── problem's leftovers: the plunger and its ✗ sink; the page reloads on "browser" ──
    const sink = C.ep(t, wIdea, 0.55, C.ease.inOut);
    script.place({ ...PE.script, rise: 1 - sink, markS: 1 - C.ep(t, wIdea, 0.35), t });

    // ── the browser ──
    {
      const reload = C.ep(t, wBrowser - 0.15, 0.9, C.ease.inOut);
      const typeAgain = t >= wType - 0.05;
      const glint = 0.45 * P.pulse(t, wCdp2 + 1.35, 0.6);
      const lit = { book41: 0.95 * P.pulse(t, wClick - 0.05, 0.7), heading: Math.max(glint, P.pulse(t, wRead - 0.05, 0.7)), row0: glint, row1: glint, row2: glint };
      for (let l = 0; l < 3; l++) { const hit = LS[l] + 0.61 * LD[l]; lit.book41 = Math.max(lit.book41, 0.8 * P.pulse(t, hit - 0.05, 0.35)); }
      const base = { lit, t, typed: typeAgain ? C.prog(t, wType - 0.05, 0.5) : 1 - C.ep(t, wBrowser - 0.35, 0.35), text: typeAgain ? D.example.page.fieldValue : PE.browser.text };
      if (t < tBook) browser.place({ ...base, mode: 'slots', from: 'moved', mix: reload });
      else browser.place({ ...base, mode: 'booked', from: 'slots', mix: C.ep(t, tBook, 0.6, C.ease.inOut) });
    }

    // ── the bench, the pedestal, the cord, the ring, the shelf ──
    const bU = C.prog(t, wHands - 0.02, 0.55);
    const lapGlow = Math.max(...[0, 1, 2].map((l) => 0.6 * P.pulse(t, LS[l] + 0.17 * LD[l], 0.35)));
    block.place({ rise: bU <= 0 ? 0 : C.ease.back(bU, 1.7), repo: 0, line: 0, bench: 1, glow: Math.max(0.9 * P.win(t, wRuns - 0.12, wVars + 0.5, 0.3, 0.5), lapGlow) });
    if (t > wHands + 0.5) events.push({ t0: wHands + 0.5, pos: [X.POS.block.at[0] - 0.7, 0, 0.42], size: 1.2 }, { t0: wHands + 0.5, pos: [X.POS.block.at[0] + 0.7, 0, 0.42], size: 1.2 });
    const pU = C.prog(t, wModel - 0.15, 0.45);
    ped.place({ rise: pU <= 0 ? 0 : C.ease.back(pU, 1.6), sub: 0 });
    const pulses = [];
    const bead = (u0, u1, t0, d, size = 1) => { const u = C.prog(t, t0, d); if (u > 0 && u < 1) pulses.push({ u: C.lerp(u0, u1, C.ease.inOut(u)), size }); };
    bead(0, 1, wCdp2 + 0.42, 0.9, 1.2);
    for (const tw of [wClick, wType, wRead]) bead(0, 1, tw - 0.72, 0.7);
    bead(1, 0, wComes - 0.05, 0.62, 1.5);
    cord.place({ draw: C.ep(t, wCdp - 0.05, 0.65, C.ease.inOut), tag: C.ep(t, wCdp + 0.45, 0.4), cam, pulses, glow: 0.5 * P.win(t, wCdp2 + 0.4, s(8) + 1.2, 0.3, 0.5) + 0.35 * P.win(t, L0, LE, 0.2, 0.3) });
    const ringU = (u) => (u < 0.6 ? (u / 0.6) * 0.5 : 0.5 + ((u - 0.6) / 0.4) * 0.5);
    ring.place({
      draw: C.ep(t, wLoop - 0.1, 1.0, C.ease.inOut),
      wear: 0.25 * [0, 1, 2].reduce((a, l) => a + lapU(l), 0),
      laps: [0, 1, 2].map((l) => (t < LS[l] ? 0 : ringU(lapU(l)))),
      head: lapNow >= 0 && lapNow < 3 ? ringU(lapU(lapNow)) : null, headK: lapNow >= 0 && lapNow < 3 ? 1 : 0,
    });
    shelf.place({ rise: P.popK(t, wVars - 0.4, 0.35, 1.6) });

    // ── the model ──
    {
      const id = C.idle(t, 3), top = ped.top();
      let pos = M_ON.slice(), sy = id.sy, tilt = id.tilt, yaw = C.yawTo(M_ON, cam) * 0.8, look = cam, lid = 0, happy = 0, smile = 0.6, open = 0, ground = top;
      const h = P.hopPath(t, wModel - 0.38, M_IN, { gap: 0.42, dur: 0.4, h: [0.12, 0.24], antic: 0.1 });
      const land = h.end;
      if (t < land + 0.02) {
        pos = h.pos; sy = h.sy * id.sy; tilt = h.air ? h.tilt : id.tilt;
        yaw = P.travelYaw(pos, cam, h.dir, 0.3);
        const onPed = Math.hypot(pos[0] - PED.at[0], pos[2] - PED.at[2]) < PED.r - 0.04;
        ground = onPed ? Math.min(pos[1], top) : 0;
        if (t > land - 0.05) { pos = [M_ON[0], top, M_ON[2]]; ground = top; }
      } else { pos = [M_ON[0], top, M_ON[2]]; sy *= 1 - P.landSq(t, land, 0.12); }
      const browserAt = [1.6, 0.6, -0.4], benchAt = [W_ON[0], 0.75, 0.0], cordAt = [0.85, 0.15, -0.1];
      // eyes wide at the browser
      if (t > land - 0.1 && t < wHands - 0.05) { look = browserAt; open = 0.2 * P.win(t, land - 0.1, wHands - 0.25, 0.15, 0.2); happy = 0.2 * P.win(t, land, wHands - 0.25, 0.2); sy *= 1 + 0.05 * P.win(t, land, wHands - 0.2, 0.15); yaw = C.yawMix(C.yawTo(M_ON, cam) * 0.8, C.yawTo(M_ON, browserAt), 0.35); }
      // "hands": glances down at itself, a tiny shrug
      if (t > wHands - 0.05 && t < wHands + 0.55) { look = [pos[0] + 0.02, pos[1] + 0.02, pos[2] + 0.42]; smile = 0.35; }
      sy *= 1 - 0.07 * P.pulse(t, wHands + 0.05, 0.32);
      tilt = [tilt[0], tilt[1] - 0.04 * P.pulse(t, wHands + 0.05, 0.32)];
      if (t > wHands + 0.55 && t < wBrowser - 0.05) { look = benchAt; yaw = C.yawMix(C.yawTo(M_ON, cam) * 0.8, C.yawTo(M_ON, benchAt), 0.3); }
      if (t > wBrowser - 0.05 && t < wLoop) { look = browserAt; yaw = C.yawMix(C.yawTo(M_ON, cam) * 0.8, C.yawTo(M_ON, browserAt), 0.3); }
      if (t > wLoop && t < wModel2 - 0.2) look = t < wLoop + 1.0 ? [-0.5, 0, 0.86] : cam;
      if (t > wModel2 - 0.2 && t < wRepl) { look = cam; happy = 0.2 * P.pulse(t, wModel2 - 0.2, 0.8); }
      if (t > wRepl && t < wCdp - 0.05) look = benchAt;
      if (t > wCdp - 0.05 && t < s(4)) look = cordAt;
      if (t > wBrain - 0.1 && t < wNever - 0.1) { happy = 0.22 * P.win(t, wBrain - 0.1, wNever - 0.3, 0.2); smile = 0.75; }
      // "never touches": leans toward the browser and stops short with a little bounce; then deadpan to camera
      const lean = C.ep(t, wNever - 0.12, 0.2, C.ease.out) * (1 - C.ep(t, wNever + 0.55, 0.45, C.ease.inOut));
      const bump = t > wNever + 0.08 ? Math.exp(-(t - wNever - 0.08) * 9) * Math.sin((t - wNever - 0.08) * 26) : 0;
      if (lean > 0.001) {
        const toB = C.yawTo(M_ON, browserAt);
        pos = [pos[0] + 0.06 * lean, pos[1], pos[2] - 0.012 * lean];
        tilt = [tilt[0] + 0.2 * lean - 0.07 * bump, tilt[1]];
        yaw = C.yawMix(yaw, toB, 0.45 * lean);
        sy *= 1 + 0.04 * lean - 0.04 * bump;
        look = browserAt; open = 0.1 * lean;
      }
      if (t > wTouches && t < s(5)) { look = cam; smile = 0.08; lid = 0.28 * C.ep(t, wTouches, 0.25); yaw = C.yawMix(yaw, C.yawTo(M_ON, cam) * 0.85, C.ep(t, wTouches, 0.3)); }
      // writes the cell (focused little hops), nudges it toward the worker on "python"
      if (t > wWrites - 0.1 && t < wPython + 0.8) { look = t < wPython ? CELL_AT : cellPos(t); lid = t < wPython ? 0.2 : 0.08; smile = 0.65; yaw = C.yawMix(C.yawTo(M_ON, cam) * 0.8, C.yawTo(M_ON, CELL_AT), 0.3); }
      if (t > wWrites && t < wWrites + 0.8) { const k = Math.floor((t - wWrites) / 0.22); const hb = C.hop(t, wWrites + k * 0.22 + 0.04, pos, pos, { h: 0.02, dur: 0.14, antic: 0.04, squash: 0.07 }); pos = hb.pos; sy *= hb.sy; }
      const nudge = P.pulse(t, wPython - 0.12, 0.34);
      if (nudge > 0) { tilt = [tilt[0] + 0.16 * nudge, tilt[1] + 0.1 * nudge]; sy *= 1 - 0.06 * nudge; }
      if (t > wPython + 0.8 && t < wCdp2 - 0.1) look = t < s(6) + 0.6 ? benchAt : t > wVars - 0.1 && t < wVars + 0.8 ? [P.NODE_ON[0], P.NODE_ON[1], P.NODE_ON[2]] : benchAt;
      if (t > wCdp2 - 0.1 && t < wComes - 0.2) { look = t < wCdp2 + 1.2 ? cordAt : browserAt; yaw = C.yawMix(C.yawTo(M_ON, cam) * 0.8, C.yawTo(M_ON, browserAt), 0.25); }
      if (t > wComes - 0.2 && t < wModel4 - 0.6) look = [0.45, 0.62, 0.22];
      // reads the output and the screenshot, then writes the next cell
      if (t > wModel4 - 0.6 && t < wWrites2 + 0.05) { look = t < wModel4 - 0.05 ? [-0.4, 0.8, 0.5] : t < wModel4 + 0.32 ? READ1 : READ2; lid = 0.35 * C.ep(t, wModel4 - 0.1, 0.2); smile = 0.5; yaw = C.yawMix(C.yawTo(M_ON, cam) * 0.8, C.yawTo(M_ON, READ1), 0.35); }
      if (t > wWrites2 && t < L0 + 0.05) { look = LAP_HOME; lid = 0.2; yaw = C.yawMix(C.yawTo(M_ON, cam) * 0.8, C.yawTo(M_ON, LAP_HOME), 0.3); }
      // the laps: follows the card; a nudge each time it sends one
      if (t > L0 && t < LE) { look = lapPos(t); lid = 0.15; }
      for (let l = 0; l < 3; l++) { const nd = P.pulse(t, LS[l] - 0.08, 0.25); if (nd > 0) { tilt = [tilt[0] + 0.14 * nd, tilt[1] + 0.06 * nd]; } }
      // finish: pleased, to the camera, a shimmy
      if (t > wFinish - 0.05) { look = t < wFinish + 0.35 ? FIN_AT : cam; happy = 0.26 * C.ep(t, wFinish + 0.1, 0.3); smile = 0.85; lid = 0; yaw = C.yawTo(M_ON, cam) * 0.85; }
      const wg = C.wiggle(t, wFinish + 0.12, 0.7); yaw += wg.yaw; sy *= wg.sy;
      model.pose({ pos, sy, tilt, yaw, look, lid, happy, smile, open, ground, t, hide: t < wModel - 0.55 });
    }

    // ── the worker ──
    const wPop = wHands + 0.45;
    {
      const id = C.idle(t, 13), top = block.top();
      const pp = C.pop(t, wPop);
      let pos = [W_ON[0], top, W_ON[2]], sy = pp.sy * id.sy, tilt = id.tilt, yaw = C.yawTo(W_ON, cam) * 0.8, look = cam, lid = 0, happy = 0, smile = 0.6, open = 0;
      const modelAt = [M_ON[0], 0.5, M_ON[2]], cordAt = [0.8, 0.12, -0.1];
      if (t > wPop + 0.5 && t < wModel2) look = t < wLoop ? modelAt : cam;
      if (t > wRepl - 0.1 && t < wRepl + 0.9) { look = cam; happy = 0.22 * P.pulse(t, wRepl - 0.1, 0.9); }
      if (t > wCdp && t < s(4)) look = cordAt;
      if (t > s(4) && t < wPython) look = t < wNever ? cam : modelAt;
      // catches the cell on its head, sets it on the bench
      const tCatch = wPython + 0.7;
      if (t > wPython && t < tCatch) look = cellPos(t);
      sy *= 1 - P.landSq(t, tCatch, 0.16);
      const setK = P.pulse(t, tCatch + 0.42, 0.4);
      if (setK > 0) { tilt = [tilt[0] - 0.12 * setK, tilt[1] + 0.1 * setK]; }
      if (t > tCatch + 0.4 && t < wCdp2 - 0.1) { look = [BENCH_CARD[0], BENCH_CARD[1] + 0.02, BENCH_CARD[2]]; yaw = C.yawMix(C.yawTo(W_ON, cam) * 0.8, C.yawTo(W_ON, BENCH_CARD), 0.35); }
      // runs it: small rapid hops, focused
      if (t > wRuns - 0.05 && t < wVars + 0.1) { const k = Math.floor((t - wRuns) / 0.24); const hb = C.hop(t, wRuns + k * 0.24 + 0.04, pos, pos, { h: 0.024, dur: 0.15, antic: 0.04, squash: 0.08 }); pos = hb.pos; sy *= hb.sy; lid = 0.36; }
      if (t > wVars - 0.05 && t < wVars + 0.9) { look = P.NODE_ON; lid = 0; happy = 0.2 * P.pulse(t, wVars + 0.3, 0.6); }
      // shoves the card into the cord
      const shove = P.pulse(t, wCdp2 - 0.08, 0.36);
      if (shove > 0) { tilt = [tilt[0] + 0.2 * shove, tilt[1]]; yaw = C.yawMix(yaw, C.yawTo(W_ON, [1, 0, 0]), 0.3 * shove); }
      if (t > wCdp2 + 0.2 && t < wComes - 0.3) look = t < wCdp2 + 1.4 ? cordAt : [1.6, 0.55, -0.4];
      // the reply comes back: output, screenshot; tossed to the model
      if (t > wComes - 0.3 && t < wModel4 - 0.6) look = t < wText + 0.2 ? [0.5, 0.3, 0.05] : t < wShot + 0.2 ? OUT_AT : SHOT_AT;
      const toss1 = P.pulse(t, wModel4 - 0.62, 0.32), toss2 = P.pulse(t, wModel4 - 0.47, 0.32);
      if (toss1 + toss2 > 0) { tilt = [tilt[0] - 0.16 * Math.max(toss1, toss2), tilt[1] + 0.05 * Math.max(toss1, toss2)]; sy *= 1 - 0.06 * Math.max(toss1, toss2); }
      if (t > wModel4 - 0.6 && t < L0) { look = modelAt; yaw = C.yawMix(C.yawTo(W_ON, cam) * 0.8, C.yawTo(W_ON, modelAt), 0.3); }
      // the laps: a catch on the head and a shove into the cord each time
      if (t > L0 && t < LE) look = lapPos(t);
      for (let l = 0; l < 3; l++) {
        const tc = LS[l] + 0.22 * LD[l];
        sy *= 1 - P.landSq(t, tc, 0.12);
        const sh = P.pulse(t, tc + 0.02, Math.max(0.16, 0.08 * LD[l] * 3));
        if (sh > 0) tilt = [tilt[0] + 0.15 * sh, tilt[1]];
      }
      if (t > wFinish) { look = t < wFinish + 0.4 ? FIN_AT : cam; happy = 0.22 * C.ep(t, wFinish + 0.2, 0.3); }
      worker.pose({ pos, sy, tilt, yaw, look, lid, happy, smile, open, ground: top, t, scale: pp.scale });
    }

    // ── you: shrug the chores off, hop to the front-left, then out ──
    {
      const id = C.idle(t, PE.you.seed);
      let pos = YOU0, sy = PE.you.sy * id.sy, tilt = id.tilt, yaw = PE.you.yaw, look = cam, lid = PE.you.lid, smile = PE.you.smile, open = 0, happy = 0;
      const tS = wIdea + 0.02;
      // the stack's starting spot: your head at the moment of the shrug (pure: posed at a fixed time)
      you.pose({ pos: YOU0, sy: PE.you.sy * C.idle(tS, PE.you.seed).sy, tilt: C.idle(tS, PE.you.seed).tilt, yaw, t: tS });
      const top0 = { pos: you.top().pos.clone(), quat: you.top().quat.clone() };
      if (t < tS) sy = C.lerp(PE.you.sy, PE.you.sy - 0.1, C.ep(t, wIdea - 0.14, 0.14)) * id.sy;
      else {
        const tau = t - tS; sy = C.lerp(PE.you.sy, 1, C.ep(t, tS, 0.3)) * (1 + 0.16 * Math.exp(-tau * 7) * Math.sin(tau * 16)) * id.sy;
        lid = PE.you.lid * (1 - C.ep(t, tS, 0.3)); smile = C.lerp(PE.you.smile, 0.65, C.ep(t, tS + 0.1, 0.4)); open = 0.25 * P.pulse(t, tS, 0.5);
        tilt = [tilt[0] - 0.1 * P.pulse(t, tS, 0.4), tilt[1]];
      }
      const t1 = wIdea + 0.55, h1 = P.hopPath(t, t1, YOU_PATH, { gap: 0.42, dur: 0.36, h: 0.11 });
      if (t > t1 - 0.12) { pos = h1.pos; sy = h1.sy * id.sy; tilt = h1.air ? h1.tilt : id.tilt; yaw = h1.moving ? P.travelYaw(pos, cam, h1.dir, 0.3) : C.yawTo(pos, cam) * 0.8; }
      if (t > t1 + 0.6) { look = [M_ON[0], 0.5, M_ON[2]]; }
      const t2 = h1.end + 0.3, h2 = P.hopPath(t, t2, YOU_OUT, { gap: 0.4, dur: 0.34, h: 0.1 });
      if (t > t2 - 0.12) { pos = h2.pos; sy = h2.sy * id.sy; tilt = h2.air ? h2.tilt : id.tilt; yaw = h2.moving ? P.travelYaw(pos, cam, h2.dir, 0.35) : yaw; look = cam; }
      you.pose({ pos, sy, tilt, yaw, look, lid, smile, open, happy, ground: 0, t, hide: t > h2.end + 0.1 });
      // the chores: on your head until the shrug, then they slide off to the floor and fade
      chores.forEach((ch, k) => {
        const t0 = tS + 0.03 + k * 0.05, d = 0.5;
        if (t < t0) { X.choreOn(ch, k, t < tS ? you.top() : top0, 0); C.setOpacity(ch, 1); ch.visible = true; return; }
        X.choreOn(ch, k, top0, 0);
        const from = [ch.position.x, ch.position.y, ch.position.z], fy = ch.rotation.y, u = C.prog(t, t0, d);
        const p = C.arc(t, t0, d, from, CHORE_TO[k], 0.12 + k * 0.04);
        ch.position.set(p[0], p[1] - 0.12 * C.ep(t, t0 + d + 0.5, 0.5), p[2]);
        ch.rotation.set(0, C.lerp(fy, 0.3 - k * 0.25, C.ease.inOut(u)), -0.6 * Math.sin(u * Math.PI) * (k % 2 ? -1 : 1), 'YXZ');
        const tl = t0 + d; if (t > tl) events.push({ t0: tl, pos: CHORE_TO[k], size: 0.6 });
        const a = 1 - C.ep(t, tl + 0.35, 0.6);
        C.setOpacity(ch, a); ch.visible = a > 0.01;
      });
    }

    // ── the README quote ──
    {
      const k = P.popK(t, s(1) + 0.02, 0.45, 1.6) * (1 - C.ep(t, wAgent, 0.4, C.ease.inOut));
      const y = QUOTE_AT[1] - 0.22 * (1 - C.ep(t, s(1), 0.5)) - 0.25 * C.ep(t, wAgent, 0.4, C.ease.inOut);
      P.faceCam(quote, [QUOTE_AT[0], y + Math.sin(t * 1.6) * 0.005, QUOTE_AT[2]], cam, 0.92);
      P.scl(quote, k);
    }

    // ── the look cell: typed in front of the model, nudged to the worker, set on the bench, shoved into the cord ──
    function cellPos(tt, live = false) {
      const tC = wPython + 0.05, tCatch = wPython + 0.7, tSet = tCatch + 0.42;
      if (tt < tC) return CELL_AT;
      const wt = live ? worker.top().pos : { x: W_ON[0], y: X.TOP + C.AGENT.height, z: W_ON[2] }, onHead = [wt.x, wt.y + 0.28 * 0.5 / 2 + 0.004, wt.z];
      if (tt < tCatch) return C.arc(tt, tC, tCatch - tC, CELL_AT, onHead, 0.32);
      if (tt < tSet) return onHead;
      if (tt < wCdp2 + 0.02) return C.arc(tt, tSet, 0.4, onHead, BENCH_CARD, 0.12);
      return P.glide(tt, wCdp2 + 0.02, 0.36, BENCH_CARD, [CORD0[0] + 0.02, CORD0[1] + 0.06, CORD0[2]], 0.03);
    }
    {
      const tC = wPython + 0.05, tCatch = wPython + 0.7;
      cell.setLines(null, C.prog(t, wWrites + 0.05, 0.75));
      const p = cellPos(t, true);
      let k = P.popK(t, wWrites - 0.05, 0.3, 1.8), rx = 0, ry = C.yawTo(p, cam) * 0.9, rz = 0;
      if (t > tC) { const u = C.prog(t, tC, tCatch - tC); k = C.lerp(1, 0.5, C.ease.inOut(u)); ry += 0.5 * Math.sin(u * Math.PI); rz = 0.2 * Math.sin(u * Math.PI); }
      if (t > tCatch) { k = 0.5; rz = 0.04 * Math.sin(t * 5.3); }
      if (t > tCatch + 0.42) { rx = -0.12 * C.ep(t, tCatch + 0.42, 0.4); rz = 0; }
      if (t > wCdp2 + 0.02) k = 0.5 * (1 - C.ep(t, wCdp2 + 0.18, 0.22, C.ease.inOut));
      cell.position.set(...p); cell.rotation.set(rx, ry, rz);
      P.scl(cell, k);
      if (t > tCatch && t < tCatch + 0.6) events.push({ t0: tCatch, pos: [W_ON[0], X.TOP, W_ON[2]], size: 0.3 });
    }

    // ── `nodes`: out of the cell on the bench, onto the shelf, where it stays ──
    {
      const t0 = wVars - 0.05, u = C.prog(t, t0, 0.55);
      const from = [BENCH_CARD[0] + 0.05, BENCH_CARD[1] + 0.1, BENCH_CARD[2]];
      const p = C.arc(t, t0, 0.55, from, P.NODE_ON, 0.16);
      shelf.tile.position.set(...p); shelf.tile.rotation.set(0, C.yawTo(p, cam) * 0.7 * (u < 1 ? 1 : 1), 0.4 * Math.sin(u * Math.PI));
      P.scl(shelf.tile, P.popK(t, t0, 0.3, 2.0));
      if (t > t0 + 0.55) events.push({ t0: t0 + 0.55, pos: [P.NODE_ON[0], P.SHELF.at[1] + P.SHELF.h, P.NODE_ON[2]], size: 0.3 });
    }

    // ── the reply: output and screenshot out of the cord's end, tossed to the model, read, gone ──
    {
      const tA = wModel4 - 0.55, tB = wModel4 - 0.4, dA = 0.55, gone = C.ep(t, wWrites2 - 0.05, 0.3, C.ease.inOut);
      const cardFlight = (card, popT, tossT, from, to, k0, k1) => {
        let p = from, k = k0 * P.popK(t, popT, 0.3, 2.0), ry = C.yawTo(from, cam) * 0.85;
        if (t > tossT) { const u = C.prog(t, tossT, dA); p = C.arc(t, tossT, dA, from, to, 0.28); k = C.lerp(k0, k1, C.ease.inOut(u)); ry = C.yawTo(p, cam) * 0.85 + 0.6 * Math.sin(u * Math.PI); }
        P.faceCam(card, [p[0], p[1] + (t > tossT + dA ? Math.sin(t * 2.1) * 0.004 : 0), p[2]], cam, 0.9);
        card.rotation.y = ry;
        P.scl(card, k * (1 - gone));
      };
      cardFlight(out, wText - 0.05, tA, OUT_AT, READ1, 0.7, 0.62);
      cardFlight(shot, wShot - 0.05, tB, SHOT_AT, READ2, 0.62, 0.55);
    }

    // ── the lap card: printed as the next cell, then one card at a time around the loop ──
    function lapPos(tt) {
      const l = tt < LS[1] ? 0 : tt < LS[2] ? 1 : 2, u = C.clamp((tt - LS[l]) / LD[l]);
      const cu = (v) => { const q = cord.pointAt(v); return [q[0], q[1] + 0.13, q[2]]; };
      const pg = X.restAt('book41'), page = [pg[0] - 0.02, pg[1], pg[2] + 0.08], ce = cu(1);
      if (u < 0.22) return C.arc(u / 0.22, 0, 1, LAP_HOME, WTOP, 0.3);
      if (u < 0.3) return P.mix3(WTOP, cu(0), C.ease.inOut((u - 0.22) / 0.08));
      if (u < 0.56) return cu(C.ease.inOut((u - 0.3) / 0.26));
      if (u < 0.66) { const v = (u - 0.56) / 0.1; return v < 0.5 ? P.mix3(ce, page, C.ease.out(v * 2)) : P.mix3(page, ce, C.ease.inOut(v * 2 - 1)); }
      if (u < 0.86) return cu(1 - C.ease.inOut((u - 0.66) / 0.2));
      return C.arc((u - 0.86) / 0.14, 0, 1, cu(0), LAP_HOME, 0.32);
    }
    {
      let k = 0, p = LAP_HOME, back = false;
      if (t > wWrites2 - 0.05 && t < L0) { k = P.popK(t, wWrites2 - 0.05, 0.3, 1.8) * C.lerp(1, LAP_K, C.ep(t, L0 - 0.15, 0.15)); lap.setLines(null, C.prog(t, wWrites2, 0.45)); }
      else if (t >= L0 && t < LE) {
        const l = lapNow, u = lapU(l); p = lapPos(t); k = LAP_K; back = u >= 0.62 && u < 1;
        lap.setLines(back ? D.example.ax : D.example.cells.click, 1); lap.set({ header: back ? 'output' : 'cell' });
      } else if (t >= LE && t < wFinish + 0.05) { p = LAP_HOME; k = LAP_K * (1 - C.ep(t, LE, 0.12)); lap.setLines(D.example.cells.click, 1); lap.set({ header: 'cell' }); }
      if (k <= 0.002) { lap.setLines(D.example.cells.click, t < wWrites2 ? 0 : 1); lap.set({ header: 'cell' }); }
      lap.position.set(...p); lap.rotation.set(0, C.yawTo(p, cam) * 0.9, 0.05 * Math.sin(t * 7));
      P.scl(lap, k);
      lap.body.material.emissive.set('#FFB24D'); lap.body.material.emissiveIntensity = 0.55 * P.win(t, L0 - 0.1, LE, 0.2, 0.15);
    }

    // ── finish: the card above the model, a green ✓ ──
    {
      const k = P.popK(t, wFinish - 0.02, 0.4, 1.8);
      P.faceCam(fin, [FIN_AT[0], FIN_AT[1] + Math.sin(t * 2) * 0.004, FIN_AT[2]], cam, 0.9);
      P.scl(fin, k);
      const ck = P.popK(t, wFinish + 0.15, 0.4, 2.2);
      finChk.position.set(FIN_AT[0] + 0.3, FIN_AT[1] + 0.02 + Math.sin(t * 2.4) * 0.005, FIN_AT[2] + 0.02);
      finChk.rotation.set(0, C.yawTo(FIN_AT, cam) * 0.9, 0);
      finChk.scale.setScalar(Math.max(1e-4, 0.13 * ck)); finChk.visible = ck > 0.002;
    }

    dust.pose(t, events.slice(-10));
    if (!globalThis.__sweep) S.render(ctx, 1, t);

    // ── type ──
    const lab = (t0, t1) => C.ep(t, t0, 0.3) * (1 - C.ep(t, t1, 0.3));
    const tLabOff = s(4) + 0.25;
    C.label(ctx, S, [M_ON[0] - 0.04, M_ON[1] + 0.3, M_ON[2] + 0.1], D.crew.model.label, { p: lab(wModel2 - 0.05, tLabOff), dx: 100, dy: -70, dot: PAL.sun, sub: D.crew.model.sub });
    C.label(ctx, S, [W_ON[0] + 0.06, W_ON[1] + 0.3, W_ON[2] + 0.1], D.crew.worker.label, { p: lab(wRepl - 0.05, tLabOff), dx: 60, dy: -235, dot: PAL.cobalt, sub: D.crew.worker.sub, subMono: true });
    const pQ = P.win(t, s(1) + 0.1, wAgent, 0.4, 0.3);
    C.source(ctx, D.srcTag(D.ex.readmeWhole.path), { alpha: pQ });
    const pV = P.win(t, wVars - 0.25, s(7) + 0.1, 0.4, 0.35);
    X.caption(ctx, D.ex.promptRepl.show[1], { p: pV, kicker: D.ex.promptRepl.path, size: 48, width: 1100, y: 230 });
    C.source(ctx, D.srcTag(D.ex.promptRepl.path), { alpha: pV });
    const pC = P.win(t, wProtocol - 0.3, s(8) - 0.1, 0.4, 0.35);
    X.caption(ctx, 'Chrome DevTools Protocol (CDP)', { p: pC, kicker: D.ex.readmeWhat.path, size: 52, width: 1100, y: 170 });
    C.source(ctx, D.srcTag(D.ex.readmeWhat.path), { alpha: pC });
    const pF = C.ep(t, wFinish + 0.1, 0.4);
    P.kicker(ctx, D.ex.readmeFlow.show[3], { p: pF, x: 122, y: 170, size: 40, color: PAL.ink, weight: 700 });
    C.source(ctx, D.srcTag(D.ex.readmeFlow.path), { alpha: pF });
    X.exampleTag(ctx, 1);
    C.finish(ctx, t, { dur });
  },
};
