// browser-use · 05-use (crew). What does using it look like?
// 1 cut: the terminal card rises, you beside it. "Python 3.11 or newer." floats over your head on "eleven".
// 2 uv: the card types uv init, then uv add 'browser-use==1.0.9' (the big line); "==1.0.9" underlines on "nine".
// 3 the README's pin note slides in front of the card's lower half; you nod.
// 4 login: uv run browser-use login types; a clay key pops out of the card and hovers by you: "the key is saved".
// 5 the card clears and prints the README's three lines (import on "import", the task line on "task", print on "print").
// 6 striking shot, the reveal: the camera pulls back and up over the card, which sinks; under the bench a cream mat
//   spreads ("your machine") and the bench print comes up; the model's pedestal stays off it. On "model" the pedestal
//   reads bu-4.0 · Browser Use gateway; on "cloud" the platform print Browser Use Cloud fades in and the long cord warms;
//   on "key" your key floats up between them ("one Browser Use key") and on "both" two ink threads tie it to the
//   pedestal and the platform. README.md:134 as the caption.
// 7 "Want the browser on your machine?": the mat glows; on "chromium" a smaller local browser rises behind the bench
//   with its code as a label (Browser('chromium')), a short cord draws to it and the long cloud cord dims; on "profile"
//   the README's browser-table line joins the label.
// 8 "Bring your own model": the pedestal reads your model · hosted or local, its label carries the README's llm line;
//   README.md:238 as the caption.
// 9 CLI: a command card rises at the front (uv tool install browser-use==1.0.9, "Path 2: CLI"); on "agent" you look at
//   the camera; the card sinks and the reveal framing hands over to verdict.
// The README's 8-line local example is not printed whole: in the wide set it would be ~12 px. Its two lines that matter
// are pinned, verbatim, to the props they configure.
import * as C from '/engine/styles/crew.js';
import { D } from './_data.js';
import * as X from './_crew-set.js';
import * as U from './_use-parts.js';
const { PAL } = C;

const TM = U.TERM;
const TERM_C = [TM.at[0], 0.42, TM.at[2]];
const YOU_A = [-1.56, 0, 1.15];                       // you, beside the terminal's left edge (in front of the pedestal, which the card hides)
const CHIP = { at: [-1.62, 0.87, 1.15], w: 0.56, h: 0.11 };     // above the card's top edge, over your head
const NOTE = { at: [-0.48, 0.2, 1.5], w: 0.94, h: 0.27, lean: -0.1 };
const KEY_DOWN = [YOU_A[0] + 0.36, 0.22, YOU_A[2] + 0.14];
const KEY_UP = [-0.52, 1.3, 0.5];                     // left of the worker, under the caption band
const PED_EDGE = [D.pos.pedestal.at[0] + 0.16, D.pos.pedestal.h + 0.005, D.pos.pedestal.at[2] + 0.2];
const PLAT_HOOK = [1.04, 1.0, -0.57];                // the cloud browser window's top-left corner (the thread passes above the worker)
const CLI = { at: [-0.36, 1.42, 2.25], w: 1.1, h: 0.34, lean: 0.12 };     // floats near the lens in the clear band above the set
const CLI_HEAD = 'Path 2: CLI · README.md';       // README.md:95 heading + file (the command is D.commands.cli, README.md:100)
const LLM_LINE = D.code.local[4].trim();           // llm=ChatOpenAI('gpt-6-luna'),  (README.md:157)
const BR_CALL = D.code.browsers[1].call;           // Browser('chromium')            (README.md:158, :167)
const LOCAL_TOP = [U.LOCAL.at[0] - U.LOCAL.w * 0.28, U.LOCAL.at[1] + U.LOCAL.h + 0.01, U.LOCAL.at[2]];

let S, block, ped, browser, local, cord, lcord, mat, model, worker, you, term, chip, note, key, thrA, thrB, cli, dust;

export default {
  async setup(env) {
    await X.fonts();
    S = X.studio();
    block = X.makeBlock(); ped = X.makePedestal(); browser = X.makeBrowser(); cord = X.makeCord();
    local = X.makeBrowser({ at: U.LOCAL.at, w: U.LOCAL.w, platform: false });
    lcord = X.makeCord({ pts: U.LOCAL_CORD });
    mat = U.makeMat();
    for (const o of [mat, block, ped, browser, cord, local, lcord]) S.root.add(o.group);
    model = X.makeModel(3); worker = X.makeWorker(13); you = X.makeYou(9); S.root.add(model, worker, you);
    term = U.makeTyped({ w: TM.w, h: TM.h, d: TM.d, r: 0.05, res: 1500 }); S.root.add(term);
    chip = X.makeCard({ w: CHIP.w, h: CHIP.h, d: 0.022, mono: false, align: 'center', lines: [{ s: D.ex.pyVersion.show[0], weight: 700 }] }); S.root.add(chip);
    note = X.makeCard({ w: NOTE.w, h: NOTE.h, d: 0.024, mono: false, header: D.ex.pinNote.path, lines: [{ s: D.ex.pinNote.show[0], weight: 800 }, { s: D.ex.pinNote.show[1], weight: 600 }] }); S.root.add(note);
    key = U.makeKey(); S.root.add(key.group);
    thrA = U.makeThread(); thrB = U.makeThread(); S.root.add(thrA.group, thrB.group);
    cli = X.makeCard({ w: CLI.w, h: CLI.h, d: 0.03, header: CLI_HEAD, lines: [D.commands.cli] }); S.root.add(cli);
    dust = C.puffs(6, { balls: 7, r: 0.02 }); S.root.add(dust);
    const T = browser.tiles;
    X.registerPrints(S, [
      { name: 'tag:terminal', obj: term.front }, { name: 'tag:chip', obj: chip.front }, { name: 'tag:note', obj: note.front },
      { name: 'tag:key0', obj: key.cards[0].front }, { name: 'tag:key1', obj: key.cards[1].front },
      { name: 'tag:mat', obj: mat.card.front }, { name: 'tag:cli', obj: cli.front },
      { name: 'block:bench', obj: block.bench },
      { name: 'ped:name', obj: ped.name }, { name: 'ped:sub0', obj: ped.subs[0] }, { name: 'ped:sub1', obj: ped.subs[1] }, { name: 'ped:sub2', obj: ped.subs[2] },
      { name: 'page:heading', obj: T.heading.print }, { name: 'page:row1', obj: T.row1.print }, { name: 'page:row2', obj: T.row2.print },
      { name: 'page:url', obj: browser.prints.url }, { name: 'page:cloud', obj: browser.prints.cloud },
      { name: 'page:lheading', obj: local.tiles.heading.print }, { name: 'page:lurl', obj: local.prints.url },
      { name: 'tag:cdp', obj: cord.card.front },
    ]);
  },

  draw(ctx, t, env) {
    X.capReset();
    const c = C.cues(env), s = c.s, dur = env.dur;
    const w = (k, fb, n = 1) => c.word(k, n) ?? fb;
    const tEleven = w('eleven', 2.87), tPackage = w('package', 4.35), tUv = w('uv', 5.08), tPinned = w('pinned', 5.3), tExact = w('exact', 6.09), tNine = w('nine', 7.99);
    const tInsists = w('insists', 9.12), tSign = w('sign', 11.52), tLogin = w('login', 13.04);
    const tImport = w('import', 14.79), tAgent = w('agent', 15.15), tRun = w('run', 16.34), tPrint = w('print', 16.76), tResult = w('result', 17.27);
    const tModel = w('model', 19.69), tCloud = w('cloud', 20.55), tKey = w('key', 22.54), tBoth = w('both', 23.28);
    const tMachine = w('machine', 25.13), tChrom = w('chromium', 26.44), tFresh = w('fresh', 27.31), tProfile = w('profile', 29.27);
    const tModel2 = w('model', 30.71, 2), tLocal2 = w('local', 31.61, 2), tCli = w('cli', 33.39), tAgent2 = w('agent', 35.65, 2);
    const tRev = s(6), tOut = Math.min(dur - 0.75, tAgent2 + 0.1);

    // ── camera: right-front close-up on the card (the card hides the pedestal), push in for the code, the reveal ──
    const A0 = { pos: [0.55, 1.05, 3.38], look: [-0.58, 0.44, 1.0], fov: 30, blur: 0.6, focus: TERM_C };
    const A1 = { pos: [0.5, 1.03, 3.22], look: [-0.58, 0.44, 1.0], fov: 30, blur: 0.6, focus: TERM_C };
    const A2 = { pos: [0.24, 0.86, 2.74], look: [-0.6, 0.43, 1.0], fov: 30, blur: 0.55, focus: TERM_C };
    const R = U.CAM_R, E = U.CAM_END;
    S.cam(t, [
      { t: 0, ...A0 },
      { t: s(5) - 0.1, ...A1, ease: 'smooth' },
      { t: s(5) + 0.95, ...A2 },
      { t: tRev, pos: [0.22, 0.86, 2.68], look: [-0.6, 0.43, 1.0], fov: 30, blur: 0.55, focus: TERM_C, ease: 'smooth' },
      { t: tRev + 2.3, ...R },
      { t: s(7), pos: [-0.44, 1.84, 4.77], look: R.look, fov: 34, blur: 0.45, focus: R.focus, ease: 'smooth' },
      { t: tOut, ...E },
      { t: dur, ...E },
    ]);
    const cam = S.camera.position.clone(), camA = [cam.x, cam.y, cam.z];
    const events = [];

    // ── the set: bench print comes up with the mat; pedestal prints; platform print; cords ──
    mat.place({ spread: C.prog(t, tRev + 0.5, 0.8), glow: C.ep(t, tMachine - 0.05, 0.3) * (1 - 0.7 * C.ep(t, tMachine + 0.5, 1.0)), tag: C.prog(t, tRev + 1.0, 0.45), cam: camA });
    block.place({ rise: 1, repo: 0, line: 0, bench: C.ep(t, tRev + 0.7, 0.6, C.smooth), glow: 0 });
    const sub = t < tModel - 0.1 ? 0 : t < tModel2 - 0.1 ? C.ep(t, tModel - 0.1, 0.45, C.ease.inOut) : 1 + C.ep(t, tModel2 - 0.1, 0.45, C.ease.inOut);
    ped.place({ rise: 1, sub });
    const glint = (t0) => C.ep(t, t0, 0.12) * (1 - C.ep(t, t0 + 0.12, 0.5));
    const longDim = C.ep(t, tChrom + 0.7, 0.8);
    browser.place({ rise: 1, plat: 1, mode: 'slots', cloud: C.ep(t, tCloud - 0.1, 0.55, C.smooth), dim: 0.8 * longDim, t });
    const lRise = t < tChrom ? 0 : C.ease.back(C.prog(t, tChrom, 0.55), 1.7);
    local.place({ rise: lRise, mode: 'slots', lit: { heading: glint(tFresh), row1: glint(tFresh + 0.08), row2: glint(tFresh + 0.16) }, t });
    if (t > tChrom) events.push({ t0: tChrom + 0.05, pos: [U.LOCAL.at[0], U.MAT.h, U.LOCAL.at[2] + 0.12], size: 1.3 });
    const cloudGlow = C.ep(t, tCloud, 0.3) * (1 - 0.55 * C.ep(t, tCloud + 0.6, 0.8)) * (1 - C.ep(t, tChrom + 0.6, 0.6));
    cord.place({ draw: 1, glow: cloudGlow, dim: 0.9 * longDim, tag: 1, cam: camA, pulses: t > tCloud && t < tCloud + 1.2 ? [{ u: C.prog(t, tCloud, 1.1) }] : [] });
    lcord.place({ draw: C.ep(t, tChrom + 0.45, 0.75, C.ease.inOut), glow: 0.55 * C.ep(t, tChrom + 1.1, 0.4), tag: 0, pulses: t > tChrom + 1.25 && t < tChrom + 2.2 ? [{ u: C.prog(t, tChrom + 1.25, 0.9) }] : [] });

    // ── the model on its pedestal ──
    {
      const at = D.pos.modelOn, id = C.idle(t, 3);
      let pos = at, sy = id.sy, happy = 0, look = camA;
      const h1 = C.hop(t, tModel + 0.02, at, at, { h: 0.07, dur: 0.3, antic: 0.09, squash: 0.15 });
      pos = h1.pos; sy *= h1.sy;
      if (t > tModel && t < tModel + 1.1) happy = 0.26 * Math.sin(C.prog(t, tModel, 1.1) * Math.PI);
      if (t > tKey - 0.1 && t < tBoth + 0.9) look = KEY_UP;
      if (t > tChrom && t < tChrom + 1.3) look = LOCAL_TOP;
      if (t > tModel2 - 0.2) { const h2 = C.hop(t, tModel2 + 0.02, at, at, { h: 0.06, dur: 0.28, antic: 0.08, squash: 0.14 }); pos = h2.pos; sy *= h2.sy; happy = Math.max(happy, 0.24 * Math.sin(C.prog(t, tModel2, 1.1) * Math.PI)); }
      model.pose({ pos, sy, tilt: id.tilt, yaw: C.yawTo(at, camA) * 0.5, look, happy, smile: 0.55 + happy * 0.3, ground: D.pos.pedestal.h, t });
    }
    // ── the worker on the bench ──
    {
      const at = D.pos.workerOn, id = C.idle(t, 13);
      let look = camA, yaw = C.yawTo(at, camA) * 0.5, lid = 0;
      if (t > tCloud - 0.1 && t < tCloud + 1.0) look = cord.pointAt(0.8);
      if (t > tBoth - 0.2 && t < tBoth + 0.8) look = KEY_UP;
      if (t > tChrom - 0.05 && t < tProfile + 0.6) { look = LOCAL_TOP; yaw = C.yawMix(yaw, C.yawTo(at, U.LOCAL.at), 0.3 * C.ep(t, tChrom, 0.4) * (1 - C.ep(t, tProfile, 0.5))); lid = 0.12; }
      const hp = C.hop(t, tChrom + 0.15, at, at, { h: 0.05, dur: 0.26, antic: 0.07, squash: 0.12 });
      worker.pose({ pos: hp.pos, sy: id.sy * hp.sy, tilt: id.tilt, yaw, look, lid, ground: X.TOP, t });
    }

    // ── you: beside the terminal, then three hops to the front for the reveal ──
    {
      const id = C.idle(t, 9);
      let pos = YOU_A, sy = id.sy, tilt = id.tilt, look = camA, happy = 0, lid = 0, bow = 0, open = 0;
      let yaw = C.yawTo(YOU_A, camA) * 0.7;
      const rowAt = (y) => [TM.at[0] - TM.w * 0.15, TM.h * (1 - y) + 0.02, TM.at[2]];
      if (t > tEleven - 0.1 && t < tEleven + 0.9) { look = [CHIP.at[0], CHIP.at[1] + 0.02, CHIP.at[2]]; open = 0.18 * Math.sin(C.prog(t, tEleven, 0.6) * Math.PI); }
      if (t > tPackage && t < tNine + 0.5) { look = rowAt(t < tPinned ? 0.27 : 0.52); yaw = C.yawMix(yaw, C.yawTo(YOU_A, TERM_C), 0.25); lid = 0.06; }
      const nod = Math.sin(C.prog(t, tInsists + 0.1, 0.42) * Math.PI) + 0.8 * Math.sin(C.prog(t, tInsists + 0.55, 0.38) * Math.PI);
      bow = 0.22 * nod;
      if (t > s(3) && t < tSign) look = [NOTE.at[0], NOTE.at[1], NOTE.at[2]];
      if (t > tSign && t < tLogin + 0.25) { look = rowAt(0.77); lid = 0.06; }
      if (t > tLogin + 0.25 && t < tLogin + 1.6) { look = KEY_DOWN; open = 0.25 * Math.sin(C.prog(t, tLogin + 0.3, 0.7) * Math.PI); }
      if (t > tRev + 0.1) {
        const hp = C.hops(t, tRev + 0.35, YOU_A, U.YOU_R, 3, { h: 0.11, dur: 0.36, gap: 0.46 });
        pos = hp.pos; sy = id.sy * hp.sy; tilt = hp.air ? hp.tilt : id.tilt;
        yaw = C.yawMix(C.yawTo(pos, camA) * 0.7, C.yawTo(YOU_A, U.YOU_R), hp.done ? 0 : 0.3);
        look = camA;
        if (t > tModel - 0.1 && t < tCloud - 0.1) look = D.pos.modelOn;
        if (t > tCloud - 0.1 && t < tKey - 0.1) look = [1.75, 0.4, -0.3];
        if (t > tKey - 0.1 && t < tBoth + 0.9) { look = KEY_UP; open = 0.16 * Math.sin(C.prog(t, tKey + 0.1, 0.8) * Math.PI); }
        if (t > tMachine - 0.15 && t < tChrom - 0.1) look = [U.MAT_TAG.at[0], 0.15, U.MAT_TAG.at[2]];
        if (t > tChrom - 0.1 && t < tProfile + 0.8) look = LOCAL_TOP;
        if (t > tModel2 - 0.15 && t < tLocal2 + 0.6) look = D.pos.modelOn;
        if (t > tCli - 0.2 && t < tAgent2 - 0.1) look = [CLI.at[0], CLI.at[1], CLI.at[2]];
        if (t > tAgent2 - 0.1) look = camA;
      }
      you.pose({ pos, sy, tilt, yaw, look, happy, lid, bow, open, smile: 0.55 + happy * 0.3, t });
    }

    // ── the terminal card: rises, types, sinks as the camera rises for the reveal ──
    {
      const rise = C.ep(t, 0.04, 0.6, (p) => C.ease.back(p, 1.6)) * (1 - C.ep(t, tRev + 0.1, 0.45, C.ease.inOut));
      const tl = t - (tLogin + 0.25), wob = tl > 0 ? Math.exp(-tl * 6) * Math.sin(tl * 16) : 0;
      term.position.set(TM.at[0], X.standY(TM.h, TM.d, TM.lean) + (rise - 1) * (TM.h + 0.08), TM.at[2]);
      term.rotation.set(TM.lean - 0.04 * wob, C.yawTo(TM.at, A0.pos) * 0.9, 0.03 * wob, 'YXZ');
      term.visible = rise > 0.002;
      const ui = D.commands.uvInit, ua = D.commands.uvAdd, lg = D.commands.login, Q = D.code.quickstart;
      let rows;
      if (t < s(5)) {
        rows = [
          { s: ui, n: U.typed(t, ui, tPackage - 0.1, tUv + 0.12), y: 0.27, size: 34, weight: 700, color: PAL.ink2, cursor: t > tPackage - 0.1 && t < tPinned },
          { s: ua, n: U.typed(t, ua, tPinned, tExact + 0.55), y: 0.52, size: 66, weight: 800, cursor: t > tPinned && t < tNine + 0.2, ul: [19, 26, C.ep(t, tNine - 0.05, 0.4, C.ease.inOut)] },
          { s: lg, n: U.typed(t, lg, tSign + 0.3, tLogin + 0.12), y: 0.77, size: 46, weight: 700, cursor: t > tSign + 0.3 && t < tLogin + 0.7 },
        ];
      } else {
        const clr = C.prog(t, s(5), 0.28);
        const back = (q) => Math.round(q.length * (1 - clr));
        if (clr < 1) rows = [{ s: ui, n: back(ui), y: 0.27, size: 34, weight: 700, color: PAL.ink2 }, { s: ua, n: back(ua), y: 0.52, size: 66, weight: 800 }, { s: lg, n: back(lg), y: 0.77, size: 46, weight: 700 }];
        else {
          const at0 = [tImport - 0.4, null, tAgent - 0.05, tPrint - 0.12], at1 = [tImport + 0.3, null, tRun - 0.05, tResult + 0.15];
          rows = Q.map((q, i) => (q ? { s: q, n: U.typed(t, q, at0[i], at1[i]), y: [0.32, 0, 0.56, 0.72][i], size: 60, grp: 'q', weight: 700, cursor: t > at0[i] && (i === 3 ? t < tRev : t < at1[i] + 0.05) } : null)).filter(Boolean);
        }
      }
      term.type(rows);
    }

    // ── Python 3.11 or newer: a cream chip floating over your head ──
    {
      const k = C.ease.back(C.prog(t, tEleven - 0.1, 0.4), 1.8) * (1 - C.ep(t, s(4) + 0.2, 0.35, C.ease.inOut));
      chip.position.set(CHIP.at[0], CHIP.at[1] + Math.sin(t * 2.1) * 0.006, CHIP.at[2]);
      chip.rotation.set(-0.05, C.yawTo(CHIP.at, camA) * 0.9, 0); chip.scale.setScalar(Math.max(1e-4, k)); chip.visible = k > 0.002;
    }
    // ── the pin note: slides in from the right in front of the card's lower half ──
    {
      const inK = C.ep(t, s(3) - 0.05, 0.55, C.ease.out), outK = C.ep(t, tSign - 0.1, 0.45, C.ease.inOut);
      note.position.set(NOTE.at[0] + (1 - inK) * 1.8 + outK * 2.0, NOTE.at[1] + Math.sin(t * 1.9) * 0.004, NOTE.at[2]);
      note.rotation.set(NOTE.lean, C.yawTo(NOTE.at, camA) * 0.9, (1 - inK) * -0.08 + outK * 0.06);
      note.visible = inK > 0.001 && outK < 0.999;
    }
    // ── the key: pops out of the card on "login", hovers beside you; floats up on "key"; threads on "both" ──
    {
      const t0 = tLogin + 0.25, fly = 0.6, from = [TM.at[0] - 0.25, 0.22, TM.at[2] + 0.06];
      const upK = C.ep(t, tKey - 0.05, 0.75, C.ease.inOut), outK = C.ep(t, s(7) + 0.25, 0.45, C.ease.inOut);
      let pos, s0 = 0, rz = 0;
      if (t < t0) pos = from;
      else if (t < t0 + fly) { const u = C.prog(t, t0, fly); pos = C.arc(t, t0, fly, from, KEY_DOWN, 0.32); s0 = C.ease.back(C.clamp(u * 2), 2); rz = Math.sin(u * Math.PI) * 2.2; }
      else { pos = [KEY_DOWN[0], KEY_DOWN[1] + Math.sin(t * 2.3) * 0.012, KEY_DOWN[2]]; s0 = 1; }
      if (upK > 0) { const p = C.arc(t, tKey - 0.05, 0.75, KEY_DOWN, KEY_UP, 0.15); pos = [p[0], p[1] + Math.sin(t * 2.3) * 0.01, p[2]]; s0 = C.lerp(1, 1.5, upK); }
      s0 *= 1 - outK;
      const tagK = t < tKey ? C.prog(t, t0 + fly - 0.05, 0.35) * (1 - C.ep(t, s(5) - 0.3, 0.3)) : C.prog(t, tKey + 0.55, 0.35);   // folds away before the push-in (it would sit cut at the frame edge)
      key.place({ pos, s: s0, yaw: C.yawTo(pos, camA) * 0.8, rz: rz + 0.12 * Math.sin(t * 1.7), rx: 0, tag: t < tKey ? 0 : 1, tagK, tagS: t < tKey ? 1 : 1.2, cam: camA, t });
      const thK = (tb) => C.ep(t, tb, 0.5, C.ease.inOut) * (1 - C.ep(t, s(7) + 0.05, 0.35, C.ease.inOut));
      const kp = { pos, s: s0, tagS: 1.2, cam: camA }, [cl, cr] = key.corners(kp);
      thrA.place({ a: cl, b: PED_EDGE, k: thK(tBoth - 0.05), sag: 0.1 });
      thrB.place({ a: cr, b: PLAT_HOOK, k: thK(tBoth + 0.1), sag: 0.1 });
    }
    // ── the CLI card rises at the front, then sinks for the hand-over ──
    {
      const inK = C.ep(t, tCli - 0.3, 0.55, (p) => C.ease.back(p, 1.4)), outK = C.ep(t, tOut, 0.5, C.ease.inOut);
      const k = inK * (1 - outK);
      cli.position.set(CLI.at[0], CLI.at[1] + Math.sin(t * 2.0) * 0.005 - (1 - k) * 0.5, CLI.at[2]);
      cli.rotation.set(CLI.lean - (1 - k) * 0.5, C.yawTo(CLI.at, camA) * 0.9, 0); cli.scale.setScalar(Math.max(1e-4, Math.min(1, k * 1.05))); cli.visible = k > 0.002;
    }

    dust.pose(t, events.slice(-6));
    if (!globalThis.__sweep) S.render(ctx, 1, t);

    // ── type ──
    X.exampleTag(ctx, C.ep(t, tRev + 0.6, 0.4));
    C.source(ctx, D.srcTag('README.md'), { alpha: C.ep(t, tEleven - 0.2, 0.4) * (1 - C.ep(t, dur - 0.9, 0.3)) });
    const lbl = (at, str, o) => U.tag2d(ctx, S, at, str, o);
    // the pedestal print and the platform print are small in the wide set: labels carry the same words
    const pedAt = [D.pos.pedestal.at[0] + 0.05, D.pos.pedestal.h * 0.55, D.pos.pedestal.at[2] + 0.3];
    lbl(pedAt, D.crew.model.label, { p: C.ep(t, tModel - 0.05, 0.45) * (1 - C.ep(t, tKey - 0.4, 0.3)), dx: 150, dy: -250, sub: D.crew.model.subs[1], dot: PAL.sun });
    lbl(pedAt, D.crew.model.label, { p: C.ep(t, tModel2 - 0.05, 0.45) * (1 - C.ep(t, tCli - 0.35, 0.35)), dx: 150, dy: -270, sub: [D.crew.model.subs[2], { s: LLM_LINE, mono: true }], dot: PAL.sun });
    lbl(LOCAL_TOP, BR_CALL, { p: C.ep(t, tChrom + 0.25, 0.45) * (1 - C.ep(t, tCli - 0.35, 0.35)), mono: true, dx: -50, dy: -110, sub: D.code.browsers[1].what, subW: 560, subA: C.ep(t, tProfile - 0.05, 0.35) });
    X.caption(ctx, D.ex.defaults.show[0], { p: C.ep(t, tRev + 1.15, 0.5) * (1 - C.ep(t, s(7) - 0.15, 0.35)), kicker: D.ex.defaults.path, y: 196, size: 42, width: 1560 });
    X.caption(ctx, D.ex.free.show[2], { p: C.ep(t, tLocal2 - 0.05, 0.4) * (1 - C.ep(t, tCli - 0.35, 0.3)), kicker: D.ex.free.path, x: 1060, y: C.H - 118, size: 46, width: 760 });
    C.finish(ctx, t, { dur });
  },
};
