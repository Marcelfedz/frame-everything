// browser-use · 02-problem (crew). What hurts without it? (Our framing, illustrative: everything here is "example".)
// A cut to you in front of the cream browser (fresh page). "No API": a shrug. The chore stack: three cream clay slabs
// drop onto your beanie one per chore, squashing you lower each time; a long sigh on "hundredth". The classic script
// rolls in on its rail: a faceless plunger with a plate printed `script` + two fixed-coordinate lines; it pokes Book 41
// (✓) and the name field (types 'Tue'), and you perk up. Striking shot, thin air: on "moves" the page re-lays itself
// with a clay wobble (rows shuffle, both Book buttons jump left); on "clicks" the plunger pokes its fixed spot, blank
// page, a dent and a puff; on "air" a red ✗; the camera is in close on the tip, the moved button soft beside it; two
// more stubborn pokes. Back to the two-shot: your eyes go from the empty spot to the button's new place, a small bow, a
// squint. "Minus the sighing": a big sigh, then a deadpan look at the camera. Ends on X.PROBLEM_END (idea's first frame).
import * as C from '/engine/styles/crew.js';
import { D } from './_data.js';
import * as X from './_crew-set.js';
const { THREE, PAL } = C;

const END = X.PROBLEM_END;
const YOU = END.you.pos;
const TWO = END.cam;                                                       // the two-shot (also problem's last frame)
const CLOSE = { pos: [1.62, 0.8, 1.3], look: [1.78, 0.57, -0.42], fov: 30, blur: 0.85 };
const SQ = [0.94, 0.88, END.you.sy];                                             // you, squashed a little more per chore

let S, browser, script, you, chores = [], dust;

const pulse = (t, t0, up = 0.12, down = 0.35) => C.ep(t, t0, up) * (1 - C.ep(t, t0 + up, down));

export default {
  async setup(env) {
    await X.fonts();
    S = X.studio();
    browser = X.makeBrowser(); S.root.add(browser.group);
    script = X.makeScript(); S.root.add(script.group);
    you = X.makeYou(END.you.seed); S.root.add(you);
    for (let k = 0; k < 3; k++) { const c = X.makeChore(k); chores.push(c); S.root.add(c); }
    dust = C.puffs(10, { balls: 7, r: 0.02 }); S.root.add(dust);
    const T = browser.tiles;
    X.registerPrints(S, [
      { name: 'page:heading', obj: T.heading.print }, { name: 'page:row0', obj: T.row0.print }, { name: 'page:row1', obj: T.row1.print },
      { name: 'page:row2', obj: T.row2.print }, { name: 'page:book41', obj: T.book41.print }, { name: 'page:book44', obj: T.book44.print },
      { name: 'page:field', obj: browser.prints.field }, { name: 'page:url', obj: browser.prints.url },
      { name: 'plate', obj: script.plate.front },
      ...chores.map((c, k) => ({ name: `chore:${k}`, obj: c.face })),
    ]);
  },

  draw(ctx, t, env) {
    X.capReset();
    const c = C.cues(env), dur = env.dur;
    const w = (k, n, fb) => c.word(k, n) ?? fb;
    const s4 = c.s(4), s5 = c.s(5), s6 = c.s(6), s7 = c.s(7);
    const wApi = w('api', 1, 2.29), wBook = w('booking', 1, c.s(1)), wCopy = w('copying', 1, c.s(2)), wFill = w('filling', 1, c.s(3)), wHund = w('hundredth', 1, s4 - 1.1);
    const wScript = w('script', 1, s4 + 1.15), wHere = w('here', 1, s4 + 2.35), wType = w('type', 1, s4 + 2.67), wThere = w('there', 1, s5 - 0.58);
    const wMoves = w('moves', 1, s5 + 0.65), wScript2 = w('script', 2, s5 + 1.9), wClicks = w('clicks', 1, s5 + 2.22), wAir = w('air', 1, s6 - 0.64);
    const wLooks = w('looks', 1, s6 + 1.97), wStep = w('step', 1, s6 + 3.8), wChecks = w('checks', 1, s6 + 4.28), wSigh = w('sighing', 1, s7 + 1.0);
    const land = [wBook, wCopy, wFill].map((x) => x + 0.1);
    const events = [];

    // ── camera: the two-shot, in close on the tip for the empty click, back out ──
    const tipFocus = X.EMPTY_AT;
    S.cam(t, [
      { t: 0, pos: [TWO.pos[0] - 0.05, TWO.pos[1] + 0.01, TWO.pos[2] + 0.12], look: TWO.look, fov: 30, blur: TWO.blur, focus: [YOU[0] + 0.3, 0.45, YOU[2]] },
      { t: s4 - 0.1, pos: [TWO.pos[0] - 0.02, TWO.pos[1], TWO.pos[2] + 0.04], look: TWO.look, fov: 30, blur: TWO.blur, focus: [YOU[0] + 0.3, 0.45, YOU[2]], ease: 'smooth' },
      { t: s4 + 1.2, pos: TWO.pos, look: TWO.look, fov: 30, blur: TWO.blur, focus: [1.45, 0.4, -0.05], ease: 'smooth' },
      { t: wScript2 - 0.2, pos: [TWO.pos[0] + 0.02, TWO.pos[1], TWO.pos[2] - 0.05], look: TWO.look, fov: 30, blur: TWO.blur, focus: [1.5, 0.5, -0.2], ease: 'smooth' },
      { t: wClicks - 0.05, ...CLOSE, focus: tipFocus },
      { t: s6 + 0.7, pos: [CLOSE.pos[0] - 0.03, CLOSE.pos[1], CLOSE.pos[2] - 0.05], look: CLOSE.look, fov: 30, blur: CLOSE.blur, focus: tipFocus, ease: 'smooth' },
      { t: wLooks - 0.25, pos: TWO.pos, look: TWO.look, fov: 30, blur: TWO.blur, focus: [1.0, 0.5, 0.15] },
      { t: dur, pos: TWO.pos, look: TWO.look, fov: 30, blur: TWO.blur, focus: TWO.focus, ease: 'smooth' },
    ]);
    const cam = S.camera.position.clone();

    // ── the browser: fresh page; the script's two pokes; the site moves one button ──
    const pressBtn = pulse(t, wHere, 0.06, 0.24);
    const typed = C.prog(t, wThere + 0.08, 0.45);
    const mix = C.ep(t, wMoves, 0.85, C.smooth);
    browser.place({ mode: 'moved', from: 'slots', mix: t < wMoves ? 0 : mix, press: { book41: pressBtn }, typed, text: END.browser.text, t });
    if (t > wMoves + 0.75) events.push({ t0: wMoves + 0.75, pos: [1.6, 0.12, -0.15], size: 0.6 });

    // ── the script: rolls in, pokes Book 41 (✓), the field (types), then its fixed spot on the moved page (✗) ──
    const roll = 2.3 * (1 - C.ep(t, s4 + 0.1, 1.0, C.ease.out));
    const rollWob = Math.sin(C.clamp((t - s4 - 1.1) / 0.5) * Math.PI * 2) * 0.03 * (1 - C.clamp((t - s4 - 1.1) / 0.5));
    let target = 'book41', from = null, travel = 1, poke = 0, mark = null, markS = 0;
    const pokeAt = (t0, inD = 0.2, hold = 0.28, outD = 0.25) => C.smooth(C.prog(t, t0 - inD, inD)) * (1 - C.smooth(C.prog(t, t0 + hold, outD)));
    if (t < wType) { poke = pokeAt(wHere); }
    else if (t < wScript2 - 0.5) { target = 'field'; from = 'book41'; travel = C.prog(t, wType + 0.05, 0.5); poke = pokeAt(wThere, 0.2, 0.32, 0.28); }
    else {
      target = 'empty'; from = 'field'; travel = C.prog(t, wScript2 - 0.45, 0.5);
      // the empty click, then two stubborn pokes, then it stays stuck against the page
      const p1 = C.smooth(C.prog(t, wClicks - 0.2, 0.2));
      const back = (t0) => Math.sin(C.clamp((t - t0) / 0.42) * Math.PI) * 0.6;
      poke = p1 * (1 - back(wAir + 0.5) - back(wAir + 1.05));
    }
    if (t > wHere - 0.02 && t < wType + 0.3) { mark = 'check'; markS = C.ease.back(C.prog(t, wHere + 0.02, 0.3), 2.2) * (1 - C.smooth(C.prog(t, wType + 0.05, 0.25))); }
    if (t > wAir) { mark = 'cross'; markS = C.ease.back(C.prog(t, wAir, 0.35), 2.4); }
    const dent = C.ep(t, wClicks, 0.15);
    script.place({ rise: 1, roll: roll + rollWob, poke, target, from, travel, mark, markS, dent, t });
    if (t > wClicks) events.push({ t0: wClicks, pos: script.tipAt(), size: 0.55 });
    if (t > wAir + 0.71) events.push({ t0: wAir + 0.71, pos: script.tipAt(), size: 0.4 });
    if (t > wAir + 1.26) events.push({ t0: wAir + 1.26, pos: script.tipAt(), size: 0.4 });

    // ── you ──
    const id = C.idle(t, 9);
    let sy = id.sy, tilt = [id.tilt[0], id.tilt[1]], bow = 0, dyaw = 0;
    let base = 1;
    land.forEach((tl, k) => { if (t > tl) base = Math.min(base, C.lerp(k ? SQ[k - 1] : 1, SQ[k], C.ep(t, tl, 0.25))); });
    sy *= base;
    land.forEach((tl) => { if (t > tl) { const tau = t - tl; sy *= 1 - 0.1 * Math.exp(-tau * 7) * Math.cos(tau * 16); } });
    const shrug = pulse(t, wApi - 0.05, 0.14, 0.3);
    sy *= 1 + 0.05 * shrug; tilt[0] += 0.05 * shrug;
    const sigh1 = Math.sin(C.clamp((t - wHund) / 1.3) * Math.PI);
    sy *= 1 - 0.06 * sigh1;
    const perk = pulse(t, wHere + 0.05, 0.15, 0.5) + pulse(t, wThere + 0.1, 0.15, 0.5);
    sy *= 1 + 0.035 * perk;
    const surprise = pulse(t, wMoves + 0.1, 0.12, 0.6);
    sy *= 1 + 0.04 * surprise;
    const bowK = C.ep(t, wStep, 0.3, C.ease.inOut) * (1 - C.ep(t, wStep + 0.5, 0.4, C.ease.inOut));
    bow += 0.3 * bowK;
    const sigh2 = C.ep(t, wSigh - 0.05, 0.38, C.ease.inOut) * (1 - C.ep(t, wSigh + 0.38, 0.36, C.ease.inOut));
    sy *= 1 - 0.12 * sigh2;
    const button = browser.elementAt('book41');
    const yCam = C.yawTo(YOU, cam) * 0.6;
    const toPage = C.yawMix(0, C.yawTo(YOU, [1.75, 0, -0.45]), 0.22);
    const pageTurn = Math.max(C.ep(t, 0.05, 0.3) * (1 - C.ep(t, wApi - 0.25, 0.3)), C.ep(t, s4 + 0.3, 0.4) * (1 - C.ep(t, s6 - 0.2, 0.5)), C.ep(t, wLooks - 0.1, 0.4) * (1 - C.ep(t, wSigh - 0.3, 0.5)));
    const yaw = C.lerp(yCam, toPage, pageTurn) + dyaw + 0.12 * bowK * Math.sign(C.yawTo(YOU, button) - yCam);
    // gaze
    const V = (p) => new THREE.Vector3(...p);
    const lv = new THREE.Vector3().copy(cam);
    lv.lerp(V(browser.elementAt('heading')), C.ep(t, 0.1, 0.25) * (1 - C.ep(t, wApi - 0.2, 0.25)));
    lv.lerp(V([YOU[0], 1.5, YOU[2] + 0.4]), Math.max(...land.map((tl) => pulse(t, tl - 0.4, 0.15, 0.45))));
    const plunger = script.tipAt();
    lv.lerp(V(plunger), C.ep(t, s4 + 0.4, 0.3) * (1 - C.ep(t, wMoves - 0.1, 0.25)));
    lv.lerp(V(browser.elementAt('row1')), C.ep(t, wMoves - 0.1, 0.2) * (1 - C.ep(t, wClicks - 0.15, 0.2)));
    lv.lerp(V(plunger), C.ep(t, wClicks - 0.15, 0.2) * (1 - C.ep(t, s6 + 0.6, 0.4)));
    // "looks": from the empty spot to the button's new place
    const travelEyes = C.ep(t, wLooks, 0.8, C.ease.inOut);
    const eyePt = new THREE.Vector3().lerpVectors(V(X.EMPTY_AT), V(button), travelEyes);
    lv.lerp(eyePt, C.ep(t, wLooks - 0.3, 0.25) * (1 - C.ep(t, wSigh - 0.2, 0.3)));
    const happy = 0;                                         // the beanie cuff sits over the eyes: any squint reads as shut
    const lid = Math.max(0.5 * C.ep(t, wHund, 0.35) * (1 - C.ep(t, wHund + 1.1, 0.4)), 0.24 * C.ep(t, wChecks, 0.25) * (1 - C.ep(t, wChecks + 1.0, 0.4)), 0.58 * sigh2, END.you.lid * C.ep(t, wSigh + 0.6, 0.25));
    const smile = C.lerp(C.lerp(0.4 - 0.15 * shrug, -0.2, C.ep(t, wHund, 0.35) * (1 - C.ep(t, wHund + 1.2, 0.5))), END.you.smile, C.ep(t, wSigh + 0.4, 0.3)) + 0.25 * perk;
    const open = 0.32 * surprise + 0.16 * Math.min(1, perk);
    you.pose({ pos: YOU, sy, tilt, yaw, bow, look: lv, t, happy, lid, smile, open });
    const top = you.top();

    // ── the chore stack: drops onto the beanie one per chore; sways with every landing and every move ──
    let sway = 0.025 * Math.sin(t * 1.3);
    land.forEach((tl, k) => { if (t > tl) { const tau = t - tl; sway += (k % 2 ? -1 : 1) * 0.07 * Math.exp(-tau * 4) * Math.sin(tau * 9); } });
    sway += 0.05 * (perk > 0 ? Math.sin(t * 11) * perk : 0) + 0.06 * Math.sin((t - wSigh) * 7) * sigh2 + 0.035 * surprise * Math.sin(t * 13);
    sway -= 0.08 * bowK;
    chores.forEach((ch, k) => {
      const tl = land[k], fall = 0.38;
      if (t < tl - fall) { ch.visible = false; return; }
      X.choreOn(ch, k, top, sway);
      if (t < tl) { const u = (t - (tl - fall)) / fall; ch.position.y += (1 - u * u) * 1.0; ch.scale.set(1, 1 + 0.12 * u, 1); }
      else { const tau = t - tl; ch.scale.set(1, 1 - 0.12 * Math.exp(-tau * 9) * Math.cos(tau * 20), 1); }
      ch.visible = true;
      if (t > tl) events.push({ t0: tl, pos: [YOU[0], 0, YOU[2]], size: 0.9 });
    });
    dust.pose(t, events.slice(-10));

    if (!globalThis.__sweep) S.render(ctx, 1, t);

    // ── type: only the example tag (this whole segment is our illustration) ──
    X.exampleTag(ctx, 1);
    C.finish(ctx, t, { dur });
  },
};
