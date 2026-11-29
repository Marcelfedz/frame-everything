// browser-use · 01-hook (crew). What is this repo, and why should I care?
// The repo block on a bright cyclorama; the model drops onto it; the cream browser rises out of its platform behind-
// right (example page). The description line fades in the pause. The task card arcs in from the left onto the model's
// head; the model turns to the page and the page reacts on the words (reads, clicks, types, done → Booked ✓) while the
// model only looks. The star count with its date. Striking shot, the list: close on the model, a column of five blank
// tiles (a menu) rises in front of it, its eyes run down it, and on "list" the column tips and clatters onto the block
// and the floor. On "writes" a cell card prints the README's own line; on "drives" a copy of it zips to the browser and
// the booked row flashes; the model looks at the camera.
import * as C from '/engine/styles/crew.js';
import { D } from './_data.js';
import * as X from './_crew-set.js';
const { THREE, PAL } = C;

const MON = D.pos.modelOnBlock, TOP = X.TOP;
const CELL_CODE = D.ex.readmeFlow.show[1].split(/\s{2,}/).pop();          // README.md:47, the model's cell, verbatim
const CELL = { w: 0.6, h: 0.22 };
const CELL_AT = [-0.8, 1.09, 0.3];                                         // above-right of the model's head
const TASK_W = 0.5;
const TASK_FROM = [-2.9, 1.25, 0.9];
const TASK_REST = { pos: [-0.62, 0.012, -0.78], yaw: 0.3 };                // the done task card hops off the back of the block (hidden by it)
const CHECK_AT = [1.62, 1.38, -0.42];                                      // the big ✓ above the window
const PAGE_C = [1.75, 0.62, -0.45];

let S, block, model, browser, list, task, cell, copy, bigCheck, dust;

const pulse = (t, t0, up = 0.12, down = 0.35) => C.ep(t, t0, up) * (1 - C.ep(t, t0 + up, down));

export default {
  async setup(env) {
    await X.fonts();
    S = X.studio();
    block = X.makeBlock(); S.root.add(block.group);
    browser = X.makeBrowser(); S.root.add(browser.group);
    model = X.makeModel(3); S.root.add(model);
    list = X.makeList(); S.root.add(list.group);
    task = X.makeTaskCard({ w: TASK_W }); S.root.add(task);
    cell = X.makeCard({ w: CELL.w, h: CELL.h, header: 'cell', lines: [CELL_CODE] }); S.root.add(cell);
    copy = X.makeCard({ w: CELL.w, h: CELL.h, header: 'cell', lines: [CELL_CODE] }); S.root.add(copy);
    bigCheck = C.check({ size: 0.24 }); S.root.add(bigCheck);
    dust = C.puffs(12, { balls: 7, r: 0.02 }); S.root.add(dust);
    const T = browser.tiles;
    X.registerPrints(S, [
      { name: 'block:repo', obj: block.block.face }, { name: 'block:line', obj: block.line },
      { name: 'task', obj: task.front },
      { name: 'page:heading', obj: T.heading.print }, { name: 'page:row0', obj: T.row0.print }, { name: 'page:row1', obj: T.row1.print },
      { name: 'page:booked', obj: browser.prints.booked }, { name: 'page:row2', obj: T.row2.print },
      { name: 'page:book41', obj: T.book41.print }, { name: 'page:book44', obj: T.book44.print }, { name: 'page:field', obj: browser.prints.field },
      { name: 'page:url', obj: browser.prints.url },
      { name: 'cell', obj: cell.front },
    ]);
  },

  draw(ctx, t, env) {
    X.capReset();
    const c = C.cues(env), dur = env.dur;
    const w = (k, n, fb) => c.word(k, n) ?? fb;
    const s1 = c.s(1), s2 = c.s(2), s3 = c.s(3), s4 = c.s(4), s5 = c.s(5), s6 = c.s(6);
    const wModel = w('model', 1, 4.27), wDrive = w('drive', 1, 4.65), wBrowser = w('browser', 1, 5.73);
    const wTask = w('task', 1, s1 + 0.65), wReads = w('reads', 1, s2 + 0.16), wClicks = w('clicks', 1, s2 + 1.0), wTypes = w('types', 1, s2 + 1.4), wDone = w('done', 1, s3 - 0.7);
    const wNov = w('november', 1, s3 + 0.32), wSix = w('twentysix', 1, s3 + 1.95), wHundred = w('hundred', 1, s3 + 3.48), wThousand = w('thousand', 1, s3 + 4.69);
    const wStars = w('stars', 1, s4 - 0.8), wTwist = w('twist', 1, s4 + 0.55), wVersion = w('version', 1, s5 + 0.3), wList = w('list', 1, s6 - 0.5);
    const wWrites = w('writes', 1, s6 + 0.15), wDrives = w('drives', 1, s6 + 1.6), wBrowser2 = w('browser', 2, s6 + 2.1);
    const land = wModel + 0.06;

    // ── camera ──
    const fModel = [MON[0], 0.74, MON[2]];
    const CLOSE = { pos: [-1.95, 1.12, 1.55], look: [0.1, 0.84, -0.35] };
    S.cam(t, [
      { t: 0, pos: [0.12, 0.96, 3.25], look: [-0.3, 0.3, 0.0], fov: 30, blur: 0.55, focus: [-0.3, 0.3, 0.35] },
      { t: wModel - 0.15, pos: [0.22, 1.03, 3.72], look: [-0.18, 0.42, -0.02], fov: 30, blur: 0.5, focus: [-0.45, 0.45, 0.2], ease: 'smooth' },
      { t: wDrive + 1.05, pos: [0.52, 1.2, 4.7], look: [0.46, 0.5, -0.2], fov: 30, blur: 0.42, focus: [0.2, 0.55, -0.1] },
      { t: s1 - 0.05, pos: [0.47, 1.19, 4.6], look: [0.44, 0.5, -0.2], fov: 30, blur: 0.42, focus: [0.1, 0.55, -0.05], ease: 'smooth' },
      { t: wTask + 0.4, pos: [-1.0, 1.0, 2.9], look: [-0.8, 0.64, 0.0], fov: 30, blur: 0.6, focus: [-0.7, 0.9, 0.05] },
      { t: s2 - 0.05, pos: [-0.98, 1.01, 2.86], look: [-0.79, 0.64, 0.0], fov: 30, blur: 0.6, focus: [-0.7, 0.9, 0.05], ease: 'smooth' },
      { t: s2 + 1.1, pos: [0.45, 1.14, 4.15], look: [0.68, 0.56, -0.22], fov: 30, blur: 0.42, focus: [1.3, 0.6, -0.35] },
      { t: s3 + 0.2, pos: [0.43, 1.13, 4.1], look: [0.67, 0.56, -0.22], fov: 30, blur: 0.42, focus: [1.1, 0.6, -0.3], ease: 'smooth' },
      { t: s4 - 0.05, pos: [0.25, 1.09, 3.68], look: [0.57, 0.58, -0.2], fov: 30, blur: 0.55, focus: [-0.55, 0.7, -0.02], ease: 'smooth' },
      { t: s4, cut: true, ...CLOSE, fov: 30, blur: 0.8, focus: fModel },
      { t: s6, pos: [-1.9, 1.11, 1.49], look: [0.08, 0.84, -0.35], fov: 30, blur: 0.8, focus: [-0.72, 0.85, 0.1], ease: 'smooth' },
      { t: dur, pos: [-1.93, 1.12, 1.53], look: [0.09, 0.84, -0.35], fov: 30, blur: 0.8, focus: [-0.75, 0.9, 0.15], ease: 'smooth' },
    ]);
    const cam = S.camera.position.clone();
    const events = [];

    // ── the block: repo print; its line fades in the pause; the name before the stars caption ──
    const lineA = 1 - C.ep(t, wBrowser + 0.65, 0.9, C.smooth);
    const repoA = 1 - C.ep(t, wDone + 0.05, 0.6, C.smooth);
    block.place({ rise: 1, repo: repoA, line: lineA, bench: 0, glow: 0 });

    // ── the browser: platform pops, the window rises on "drive"; the page reacts on the words ──
    const plat = t < wDrive - 0.32 ? 0 : C.ease.back(C.prog(t, wDrive - 0.32, 0.4), 2);
    const rise = t < wDrive ? 0 : C.ease.back(C.prog(t, wDrive, 0.62), 1.7);
    if (t > wDrive + 0.1) events.push({ t0: wDrive + 0.1, pos: [D.pos.platform.at[0] - 0.7, 0, D.pos.platform.at[2] + 0.35], size: 1.6 });
    const lit = {};
    [['heading', 0], ['row0', 1], ['row1', 2], ['book41', 2], ['row2', 3], ['book44', 3], ['field', 4]].forEach(([k, i]) => { lit[k] = pulse(t, wReads + i * 0.08); });
    const arrive = wDrives + 0.55;
    lit.row1 = Math.max(lit.row1, 0.9 * pulse(t, arrive, 0.1, 0.5));
    const press = { book41: pulse(t, wClicks, 0.1, 0.22) };
    const typed = C.prog(t, wTypes, 0.9);
    const mix = C.ep(t, wDone, 0.55, C.ease.inOut);
    browser.place({ rise, plat, mode: 'booked', from: 'slots', mix: t < wDone ? 0 : mix, lit, press, typed, t });

    // ── the model ──
    const d = C.drop(t, land, MON, { h: 1.3, squash: 0.32 });
    const id = C.idle(t, 3);
    let dy = 0, sy = d.sy * id.sy, tilt = [id.tilt[0], id.tilt[1]];
    const hopAt = (t0, o) => { const h = C.hop(t, t0, MON, MON, o); dy += h.pos[1] - MON[1]; sy *= h.sy; tilt[0] += h.tilt[0]; tilt[1] += h.tilt[1]; };
    hopAt(wDone + 0.15, { h: 0.1, dur: 0.36 });
    hopAt(wHundred - 0.02, { h: 0.06, dur: 0.3, antic: 0.1, squash: 0.14 });
    hopAt(wStars - 0.05, { h: 0.09, dur: 0.34, antic: 0.1, squash: 0.18 });
    const wg = C.wiggle(t, wThousand - 0.05, 0.6);
    sy *= wg.sy;
    const taskSq = t > wTask ? 0.12 * Math.exp(-(t - wTask) * 7) * Math.cos((t - wTask) * 15) : 0;
    sy *= 1 - taskSq;
    const yCam = C.yawTo(MON, cam) * 0.55;
    const turn = C.ep(t, s2 + 0.05, 0.5, C.ease.inOut) * (1 - C.ep(t, wDone + 0.5, 0.6, C.ease.inOut));
    const listTurn = C.ep(t, wTwist, 0.4, C.ease.inOut) * (1 - C.ep(t, wWrites - 0.2, 0.5, C.ease.inOut));
    const yaw = wg.yaw + C.lerp(C.lerp(yCam, C.yawMix(0, C.yawTo(MON, PAGE_C), 0.35), turn), C.yawMix(yCam, C.yawTo(MON, list.AT), 0.4), listTurn);
    // gaze: camera by default; the browser as it rises; the task card; the page while it works; the list; the cell card
    const head = new THREE.Vector3(MON[0], MON[1] + 0.25, MON[2]);
    const lv = new THREE.Vector3().copy(cam);
    const V = (p) => new THREE.Vector3(...p);
    lv.lerp(V(PAGE_C), C.ep(t, wBrowser - 0.1, 0.25) * (1 - C.ep(t, wBrowser + 0.9, 0.3)));
    lv.lerp(V(CHECK_AT), C.ep(t, wNov, 0.3) * (1 - C.ep(t, wSix, 0.35)));   // a proud look up at its ✓
    // task card: follow it in, then look up at it on the head
    const taskU = C.clamp((t - s1) / (wTask - s1));
    const taskPos = C.arc(t, s1, wTask - s1, TASK_FROM, [MON[0], MON[1] + 0.5, MON[2]], 0.35);
    lv.lerp(V(taskPos), C.ep(t, s1 + 0.05, 0.2) * (taskU < 1 ? 1 : 0));
    lv.lerp(V([MON[0], 1.2, MON[2] + 0.9]), C.ep(t, wTask - 0.05, 0.2) * (1 - C.ep(t, wTask + 0.7, 0.3)));
    // the page while it works: heading → button → field → the booked row
    const pagePt = t < wClicks - 0.1 ? browser.elementAt('heading') : t < wTypes - 0.05 ? browser.elementAt('book41') : t < wDone - 0.2 ? browser.elementAt('field') : browser.elementAt('row1');
    lv.lerp(V(pagePt), C.ep(t, s2 + 0.1, 0.3) * (1 - C.ep(t, wDone + 0.45, 0.35)));
    // the list: on it, eyes running down it, then down after the falling tiles
    const LA = list.AT, colTop = [LA[0], LA[1] + 0.31, LA[2]], colBot = [LA[0], LA[1] + 0.02, LA[2]];
    const runDown = C.ep(t, wVersion, 1.3, C.ease.inOut);
    const colPt = [LA[0], C.lerp(colTop[1], colBot[1], runDown), LA[2]];
    lv.lerp(V(colPt), C.ep(t, wTwist + 0.1, 0.25) * (1 - C.ep(t, wVersion + 1.6, 0.4)));
    const fallPt = [LA[0] + 0.25, C.lerp(0.8, 0.3, C.ep(t, wList, 0.9)), LA[2] + 0.35];
    lv.lerp(V(fallPt), C.ep(t, wList - 0.05, 0.2) * (1 - C.ep(t, wWrites - 0.1, 0.25)));
    lv.lerp(V(CELL_AT), C.ep(t, wWrites, 0.2) * (1 - C.ep(t, wDrives - 0.05, 0.15)));
    const copyPos = C.arc(t, wDrives, 0.55, CELL_AT, browser.elementAt('row1'), 0.35);
    lv.lerp(V(copyPos), C.ep(t, wDrives, 0.12) * (1 - C.ep(t, wBrowser2 - 0.05, 0.2)));
    void head;
    const happy = 0.3 * C.ep(t, land + 0.35, 0.4) * (1 - C.ep(t, wBrowser - 0.1, 0.4)) + 0.3 * C.ep(t, wDone + 0.15, 0.25) * (1 - C.ep(t, wDone + 1.6, 0.5))
      + 0.25 * C.ep(t, wStars, 0.3) * (1 - C.ep(t, wStars + 1.2, 0.4)) + 0.3 * C.ep(t, wBrowser2, 0.3);
    const lid = Math.max(0.1 * C.ep(t, wTask - 0.05, 0.2) * (1 - C.ep(t, wTask + 0.7, 0.3)), 0.2 * C.ep(t, s2 + 0.3, 0.3) * (1 - C.ep(t, wDone, 0.25)), 0.12 * C.ep(t, wVersion, 0.3) * (1 - C.ep(t, wVersion + 1.4, 0.3)));
    const blinkPause = Math.max(pulse(t, wBrowser + 1.05, 0.08, 0.1), pulse(t, wBrowser + 1.35, 0.08, 0.1));
    const open = 0.25 * pulse(t, wDone + 0.05, 0.1, 0.45) + 0.18 * pulse(t, wList + 0.1, 0.1, 0.5);
    model.pose({ pos: [MON[0], d.pos[1] + dy, MON[2]], sy, tilt, yaw, ground: TOP, look: lv, t, happy, lid, open, smile: 0.55 + 0.2 * C.ep(t, wBrowser2, 0.3), hide: d.vis === 0, ...(blinkPause > 0.02 ? { blink: blinkPause } : {}) });
    if (t > land) events.push({ t0: land, pos: [MON[0], TOP, MON[2]], size: 1.2 });
    const top = model.top();

    // ── the task card: arcs in from the left, rides on the head facing the camera, then lands done on the block ──
    {
      const off = wDone + 0.4, fly = 0.6;
      if (t < s1) task.visible = false;
      else if (t < wTask) {
        const u = taskU;
        task.position.set(...C.arc(t, s1, wTask - s1, TASK_FROM, [top.pos.x, top.pos.y + 0.012 + TASK_W * 0.238, top.pos.z], 0.35));
        task.rotation.set(0, C.yawTo(task.position, cam) * 0.9, (1 - u) * 0.5);
        task.scale.setScalar(1); task.visible = true;
      } else if (t < off) {
        C.carry(task, model, t, { h: TASK_W * 0.476, lift: 0.012, wobble: 0.6, seed: 2 });
        task.rotateY(C.yawTo(MON, cam) * 0.9 - yaw);
        task.scale.setScalar(1); task.visible = true;
      } else {
        const u = C.clamp((t - off) / fly), e = C.ease.inOut(u);
        const from = [top.pos.x, top.pos.y + 0.012 + TASK_W * 0.238, top.pos.z];
        task.position.set(...C.arc(t, off, fly, from, TASK_REST.pos, 0.42));
        task.rotation.set(C.lerp(0, -Math.PI / 2, e), C.lerp(C.yawTo(MON, cam) * 0.9, TASK_REST.yaw, e), Math.sin(e * Math.PI) * 0.4);
        task.scale.setScalar(1); task.visible = true;
      }
    }

    // ── the big ✓ above the window: pops on "done", fades at the end ──
    {
      const u = C.prog(t, wDone + 0.3, 0.5), s = u <= 0 ? 0 : C.ease.back(u, 2.4);
      const fade = 1 - 0.6 * C.ep(t, dur - 3.0, 2.6, C.smooth);
      const bob = 0.05 * Math.sin(C.clamp((t - wStars) / 0.35) * Math.PI);
      bigCheck.position.set(CHECK_AT[0], CHECK_AT[1] + Math.sin(t * 2.2) * 0.01 + bob, CHECK_AT[2]);
      bigCheck.rotation.set(0, C.yawTo(CHECK_AT, cam) * 0.8, 0);
      bigCheck.scale.setScalar(Math.max(1e-4, 0.24 * s * (0.75 + 0.25 * fade)));
      C.setOpacity(bigCheck, fade);
      bigCheck.visible = s > 0.002;
    }

    // ── the list: rises on "twist", tips on "list" ──
    list.place({ rise: C.prog(t, wTwist, 0.6), tumble: C.prog(t, wList, list.DUR) });
    for (const ev of list.landings(wList)) if (t > ev.t0) events.push(ev);

    // ── the cell card: prints itself on "writes"; a copy zips to the browser on "drives" ──
    {
      const u = C.prog(t, wWrites - 0.05, 0.35), s = u <= 0 ? 0 : C.ease.back(u, 1.8);
      cell.position.set(CELL_AT[0], CELL_AT[1] + Math.sin(t * 2.0) * 0.006, CELL_AT[2]);
      cell.rotation.set(-0.04, C.yawTo(CELL_AT, cam), 0);
      cell.scale.setScalar(Math.max(1e-4, s)); cell.visible = s > 0.002;
      cell.setLines(null, C.prog(t, wWrites + 0.15, 0.95));
      const cu = C.prog(t, wDrives, 0.55);
      if (t < wDrives || cu >= 1) copy.visible = false;
      else {
        copy.position.set(...copyPos);
        copy.rotation.set(0, C.lerp(C.yawTo(CELL_AT, cam), C.yawTo(copyPos, cam), cu), Math.sin(cu * Math.PI) * 0.4);
        copy.scale.setScalar(Math.max(1e-4, C.lerp(0.95, 0.22, C.ease.out(cu)) * (1 - C.smooth(C.clamp((cu - 0.85) / 0.15)))));
        copy.visible = true;
      }
    }
    dust.pose(t, events.slice(-12));

    if (!globalThis.__sweep) S.render(ctx, 1, t);

    // ── type ──
    C.brand(ctx, { alpha: C.ep(t, 1.0, 0.6) * (1 - C.ep(t, s1 - 0.4, 0.5)) });
    C.source(ctx, D.srcTag(), { alpha: C.ep(t, 0.3, 0.4) * (1 - C.ep(t, s1 - 0.3, 0.4)) });
    X.exampleTag(ctx, C.ep(t, wDrive + 0.2, 0.4));
    const pStars = C.ep(t, s3 + 0.15, 0.5) * (1 - C.ep(t, s4 - 0.35, 0.3));
    X.caption(ctx, `${D.numbers.stars.shown} stars`, { p: pStars, kicker: 'GitHub · as of 28 Nov 2026' });
    const pMig = C.ep(t, s5 + 0.1, 0.5) * (1 - C.ep(t, wWrites - 0.3, 0.3));
    X.caption(ctx, D.ex.migratingEngine.show[1], { p: pMig, kicker: D.ex.migratingEngine.path, size: 50, width: 980, y: 290 });
    C.source(ctx, D.srcTag(D.ex.migratingEngine.path), { alpha: pMig });
    C.source(ctx, D.srcTag(D.ex.readmeFlow.path), { alpha: C.ep(t, wWrites, 0.4) });
    C.finish(ctx, t, { dur });
  },
};
