// browser-use · 06-verdict (crew). What do I get, what does it cost, when not to use it?
// 1 opens on use's last frame. "readable": the loop.py tile pops up over the bench; "MIT": the licence card rises front-
//   right (LICENSE:1 only); "models": the pedestal print cycles; "browsers": both browsers glint.
// 2 to the cloud platform: on "arguments" a Browser() card lands on it; on "cloud" the long cord warms again. README.md:258.
// 3 wide: "free" → a tag on the bench (library: free · MIT); "billed" → two price tags, the pedestal and the cloud window.
//   README.md:238 as the caption.
// 4 one neutral line, no centrepiece: a small card on the platform (stealth · captcha solving · proxies), then our line
//   "websites' terms still apply". It fades by the next sentence.
// 5 the loop: one cell card makes a quick round trip and a "model call" tag clips onto it; the judge hops in from the
//   right with "+1 model call". prompt.py:36 as the caption, the default model's price under it (screen only).
// 6 the benchmark card (self-reported, conditions on the card, ≈ range, no models, no scores) with a clay ruler; the bead
//   slides from ≈ $0.05 to ≈ $8 between "cents" and "dollars".
// 7 telemetry, neutral: the box rises, its lever flips up (on); an agent_event card rises from your machine and faces the
//   lens with README.md:183's line, "the URLs visited without query strings" underlines; it slides into the slot; on
//   "off" the lever drops, the slot shuts, ANONYMIZED_TELEMETRY=false.
// 8 your Chrome: the local browser's label becomes Browser('chrome'), its page signs in; "logins": the key ring drops;
//   "user": runs as your user (MIGRATING.md:337); "cookies": the short cord glows, a thread runs to the keys.
// 9 the page: an injection line fades into its footer (example); the screenshot of it travels back to the model, which
//   pauses; prompt.py:38 as the caption; the judge's card says prompt_injection_detected: true (it reports, it doesn't block).
// 10 striking shot, the cage: README.md:276; on "container" rounded clay bars lower around the mat and land on "VM".
// 11 wide two-shot: our line "For Python developers automating sites with no API."; the price tags wobble on "bill".
// 12 "eyes": the model wiggles. "logged": a small bank card (example) pops up beside the pedestal, the model leans in;
//   on "bank" you shove it out of reach, the model blinks. End card over the final pause.
import * as C from '/engine/styles/crew.js';
import { D } from './_data.js';
import * as X from './_crew-set.js';
import * as U from './_use-parts.js';
const { THREE, PAL } = C;

const MON = D.pos.modelOn, WON = D.pos.workerOn;
const J_FROM = D.pos.judgeFrom, J_AT = D.pos.judgeAt;
const LIC = { at: [1.12, 0, 1.5], w: 1.0, h: 0.32, lean: -0.08 };
const TILE_AT = [-0.78, 1.14, 0.15];
const PY = D.pos.platform.at, PYAW = D.pos.browser.yaw;
const pw = (x, y, z) => { const c = Math.cos(PYAW), s = Math.sin(PYAW); return [PY[0] + x * c + z * s, y, PY[2] - x * s + z * c]; };   // platform-local → world
const BRC = { at: pw(-0.52, 0.12, 0.3), w: 0.6, h: 0.2 };
const OFF = { at: pw(0.5, 0.12, 0.34), w: 0.98, h: 0.26 };
const HOOK_FREE = [0.0, 0.5, 0.37];
const HOOK_PED = [-1.98, 0.225, 0.33];
const HOOK_PLAT = [1.0, 0.4, -0.56];                      // the cloud window's left edge (the tag hangs left of it)
const BENCH_AT = [-2.15, 0, 1.4];                          // in front of the pedestal side: the camera looks away from the cloud window
const ENV_AT = [2.22, 1.05, 1.9];
const ENV_FROM = [U.MAT_TAG.at[0], 0.3, U.MAT_TAG.at[2]];
const SHOT_AT = [MON[0] + 0.66, 0.86, MON[2] + 0.22];      // the screenshot card floats at the model's right, its face clear
const JCARD = { at: [0.42, 1.06, 2.4], w: 1.0, h: 0.3 };  // floats near the lens, in front of the judge
const BANK_AT = [-2.55, 0, 0.18], BANK_TO = [-3.0, 0, -0.32];
const YOU_B = [-2.08, 0, 0.88];
const CELL = { w: 0.5, h: 0.2 };
const META = { repo: D.repo, url: D.url, license: D.license, stars: D.numbers.stars.value, checked: D.checked, commit: { sha: D.sha } };

let S, block, ped, browser, local, cord, lcord, mat, model, worker, judge, you;
let tile, lic, brCard, offers, tagFree, tagPed, tagPlat, cell, tagCall, tagJudge, bench, tele, env, ring, thrKeys, shot, jcard, cage, bank, dust;

const v3 = (p) => new THREE.Vector3(p[0], p[1], p[2]);

export default {
  async setup(env0) {
    await X.fonts();
    S = X.studio();
    block = X.makeBlock(); ped = X.makePedestal(); browser = X.makeBrowser(); cord = X.makeCord();
    local = X.makeBrowser({ at: U.LOCAL.at, w: U.LOCAL.w, platform: false });
    lcord = X.makeCord({ pts: U.LOCAL_CORD });
    mat = U.makeMat();
    for (const o of [mat, block, ped, browser, cord, local, lcord]) S.root.add(o.group);
    model = X.makeModel(3); worker = X.makeWorker(13); judge = X.makeJudge(17); you = X.makeYou(9); S.root.add(model, worker, judge, you);
    tile = U.makeTile(); S.root.add(tile);
    lic = X.makeCard({ w: LIC.w, h: LIC.h, d: 0.03, mono: false, align: 'center', lines: [{ s: D.ex.license.show, weight: 800 }] }); S.root.add(lic);
    brCard = X.makeCard({ w: BRC.w, h: BRC.h, d: 0.024, align: 'center', lines: [D.code.browsers[0].call] }); S.root.add(brCard);
    offers = X.makeCard({ w: OFF.w, h: OFF.h, d: 0.022, mono: false, align: 'center', lines: [{ s: D.cloud.offers, weight: 600 }, { s: '', weight: 600 }] }); S.root.add(offers);
    tagFree = U.makeHangTag(D.cloud.tags.free.replace(' · ', '\n· '), { w: 0.46, h: 0.22 });
    tagPed = U.makeHangTag(D.cloud.tags.billed, { w: 0.42, h: 0.14, side: -1 });
    tagPlat = U.makeHangTag(D.cloud.tags.billed, { w: 0.42, h: 0.14, side: -1 });
    cell = X.makeCard({ w: CELL.w, h: CELL.h, header: 'cell', lines: [D.example.cells.look[0]] });
    tagCall = U.makeHangTag('model call', { w: 0.42, h: 0.12, len: 0.05 });
    tagJudge = U.makeHangTag('+1 model call', { w: 0.5, h: 0.12, len: 0.06 });
    bench = U.makeBench(); tele = U.makeTelemetry(); env = U.makeEnvelope(); ring = U.makeKeyRing(); thrKeys = U.makeThread({ r: 0.005 });
    shot = X.makeShot(); shot.set({ mode: 'injection' });
    jcard = X.makeCard({ w: JCARD.w, h: JCARD.h, d: 0.026, header: 'result.judgement', lines: [`success: ${D.example.judgementInjected.success}`, `prompt_injection_detected: ${D.example.judgementInjected.prompt_injection_detected}`] });
    cage = U.makeCage(); bank = U.makeBank();
    for (const o of [tagFree, tagPed, tagPlat, tagCall, tagJudge, bench, tele, ring, thrKeys, cage]) S.root.add(o.group);
    S.root.add(cell, env, shot, jcard, bank);
    dust = C.puffs(8, { balls: 7, r: 0.02 }); S.root.add(dust);
    const T = browser.tiles;
    X.registerPrints(S, [
      { name: 'tag:tile', obj: tile.front }, { name: 'tag:license', obj: lic.front }, { name: 'tag:browser()', obj: brCard.front }, { name: 'tag:offers', obj: offers.front },
      { name: 'tag:free', obj: tagFree.card.front }, { name: 'tag:billedPed', obj: tagPed.card.front }, { name: 'tag:billedPlat', obj: tagPlat.card.front },
      { name: 'cell', obj: cell.front }, { name: 'tag:call', obj: tagCall.card.front }, { name: 'tag:judge', obj: tagJudge.card.front },
      { name: 'tag:bench', obj: bench.card.front }, { name: 'tag:tele', obj: tele.print }, { name: 'tag:envelope', obj: env.front }, { name: 'tag:keys', obj: ring.tagCard.front },
      { name: 'tag:shot', obj: shot.front }, { name: 'tag:judgement', obj: jcard.front }, { name: 'tag:cage', obj: cage.lintel.front }, { name: 'tag:bank', obj: bank.front },
      { name: 'tag:mat', obj: mat.card.front }, { name: 'block:bench', obj: block.bench, rect: [-0.68, 0.18, -0.19, 0.19] },   // the bench's lettered area
      { name: 'ped:name', obj: ped.name }, { name: 'ped:sub2', obj: ped.subs[2] },
      { name: 'page:heading', obj: T.heading.print }, { name: 'page:row1', obj: T.row1.print }, { name: 'page:row2', obj: T.row2.print },
      { name: 'page:url', obj: browser.prints.url }, { name: 'page:cloud', obj: browser.prints.cloud }, { name: 'page:inj', obj: browser.prints.inj },
      { name: 'page:lheading', obj: local.tiles.heading.print }, { name: 'page:lurl', obj: local.prints.url }, { name: 'tag:cdp', obj: cord.card.front },
    ]);
  },

  draw(ctx, t, envv) {
    X.capReset();
    const c = C.cues(envv), s = c.s, dur = envv.dur;
    const w = (k, fb, n = 1) => c.word(k, n) ?? fb;
    const tReadable = w('readable', 1.33), tMit = w('mit', 2.59), tModels = w('models', 4.69), tBrowsers = w('browsers', 5.65);
    const tArgs = w('arguments', 9.29), tCloud = w('cloud', 10.16), tFree = w('free', 12.68), tBilled = w('billed', 14.85);
    const tStealth = w('stealth', 17.18), tTerms = w('terms', 20.0), tStep = w('step', 21.84), tCall = w('call', 22.93), tJudge = w('judge', 23.66);
    const tCents = w('cents', 27.53), tDollars = w('dollars', 28.45), tTele = w('telemetry', 30.63), tOn = w('default', 31.63, 2);
    const tUrls = w('urls', 35.44), tStrings = w('strings', 37.3), tEnvVar = w('environment', 38.28), tOff = w('off', 39.81);
    const tChrome = w('chrome', 41.25), tLogins = w('logins', 43.45), tUser = w('user', 45.55), tCookies = w('cookies', 46.82);
    const tText = w('text', 48.85), tEvidence = w('evidence', 52.04), tSandbox = w('sandbox', 54.7), tContainer = w('container', 58.09), tVm = w('vm', 59.05);
    const tBill = w('bill', 64.17), tBrowser3 = w('browser', 64.95, 3), tEyes = w('eyes', 66.06), tLogged = w('logged', 68.95), tBank = w('bank', 69.72);
    const tEnd = Math.min(dur - 1.6, c.e(17) + 0.4);           // the end card over the final pause, after the model's blink

    // ── camera: one framing per beat ──
    const E = U.CAM_END;
    const PLAT = { pos: [1.74, 1.05, 2.6], look: [1.84, 0.52, -0.4], fov: 32, blur: 0.55, focus: [1.6, 0.4, -0.25] };
    const PLAT2 = { pos: [1.94, 1.02, 2.78], look: [2.0, 0.45, -0.32], fov: 32, blur: 0.55, focus: OFF.at };
    const WIDE = { pos: [-0.55, 1.95, 5.0], look: [0.08, 0.3, -0.4], fov: 34, blur: 0.45, focus: [-0.2, 0.4, 0.1] };
    const BENCH = { pos: [-1.42, 0.92, 3.42], look: [BENCH_AT[0], 0.43, BENCH_AT[2]], fov: 30, blur: 0.6, focus: [BENCH_AT[0], 0.42, BENCH_AT[2]] };
    const TELE = { pos: [1.8, 1.35, 4.0], look: [2.38, 0.55, 0.7], fov: 32, blur: 0.5, focus: ENV_AT };
    const HIGH = { pos: [-0.75, 2.3, 5.05], look: [-0.32, 0.45, -0.45], fov: 34, blur: 0.4, focus: [-0.4, 0.5, -0.3] };
    const PAGE = { pos: [1.34, 0.98, 1.9], look: [1.68, 0.6, -0.45], fov: 30, blur: 0.6, focus: [1.75, 0.4, -0.4] };
    const LOOP2 = { pos: [-0.5, 1.8, 4.75], look: [0.05, 0.38, -0.3], fov: 34, blur: 0.45, focus: [-0.4, 0.5, 0.5] };
    const TWO = { pos: [-1.6, 1.1, 3.55], look: [-1.66, 0.38, 0.6], fov: 32, blur: 0.6, focus: [-1.4, 0.35, 0.8] };
    const BANKC = { pos: [-1.7, 0.92, 3.1], look: [-2.6, 0.36, 0.2], fov: 32, blur: 0.6, focus: [-2.2, 0.35, 0.5] };
    const hold = (k, dt) => ({ ...k, pos: [k.pos[0] + dt[0], k.pos[1] + dt[1], k.pos[2] + dt[2]], ease: 'smooth' });
    S.cam(t, [
      { t: 0, ...E },
      { t: s(2) - 0.05, ...hold(E, [0.05, -0.02, -0.12]) },
      { t: s(2) + 1.2, ...PLAT },
      { t: s(3) - 0.1, ...hold(PLAT, [0.0, 0, -0.08]) },
      { t: s(3) + 1.0, ...WIDE },
      { t: s(4) - 0.05, ...hold(WIDE, [0.04, -0.01, -0.1]) },
      { t: s(4) + 1.1, ...PLAT2 },
      { t: s(5) - 0.15, ...hold(PLAT2, [0.0, 0, -0.06]) },
      { t: s(5) + 0.9, ...WIDE },
      { t: s(6) - 0.15, ...hold(WIDE, [0.03, 0, -0.1]) },
      { t: s(6) + 0.8, ...BENCH },
      { t: s(7) - 0.2, ...hold(BENCH, [0.02, 0, -0.08]) },
      { t: s(7) + 0.9, ...TELE },
      { t: s(10) - 0.1, ...hold(TELE, [0.0, 0, -0.12]) },
      { t: s(10) + 1.0, ...HIGH },
      { t: s(12) - 0.1, ...hold(HIGH, [0.03, -0.02, -0.12]) },
      { t: s(12) + 0.02, cut: true, ...PAGE },
      { t: s(13) - 0.05, ...hold(PAGE, [0.0, 0, -0.06]) },
      { t: s(13) + 0.85, ...LOOP2 },
      { t: s(14) - 0.05, ...hold(LOOP2, [0.03, 0, -0.08]) },
      { t: s(14) + 1.1, ...HIGH },
      { t: s(15) - 0.1, ...hold(HIGH, [0.04, -0.02, -0.14]) },
      { t: s(15) + 0.02, cut: true, ...TWO },
      { t: s(16) + 0.4, ...hold(TWO, [0.02, 0, -0.08]) },
      { t: s(17) - 0.1, ...BANKC },
      { t: dur, ...hold(BANKC, [0.02, 0, -0.1]) },
    ]);
    const cam = S.camera.position.clone(), camA = [cam.x, cam.y, cam.z];
    const events = [];
    const pulse = (t0, up = 0.12, down = 0.4) => C.ep(t, t0, up) * (1 - C.ep(t, t0 + up, down));

    // ── the set ──
    mat.place({ spread: 1, glow: 0.3, tag: 1, cam: camA });
    block.place({ rise: 1, repo: 0, line: 0, bench: 1, glow: 0.8 * pulse(tStep + 0.38, 0.1, 0.3) });
    const cyc = C.ep(t, tModels - 0.1, 1.2, C.ease.inOut);              // "many models": the print runs 2 → 0 → 1 → 2
    const sub = t < tModels - 0.1 ? 2 : cyc < 1 ? (2 - 2 * C.smooth(C.clamp(cyc * 2))) + 2 * C.smooth(C.clamp(cyc * 2 - 1)) : 2;
    ped.place({ rise: 1, sub: Math.max(0, Math.min(2, sub)) });
    const allLit = (t0) => { const k = pulse(t0, 0.12, 0.55); return { heading: k, row0: k, row1: k, row2: k, book41: k, book44: k, field: k }; };
    const cloudBack = C.ep(t, tCloud - 0.1, 0.6);
    browser.place({ rise: 1, plat: 1, mode: 'slots', cloud: 1, dim: 0.8 * (1 - cloudBack), lit: allLit(tBrowsers), injection: C.ep(t, tText, 0.6, C.smooth) * (1 - C.ep(t, s(15), 0.5)), t });
    const signed = C.ep(t, tChrome, 0.7, C.ease.inOut);
    local.place({ rise: 1, mode: 'signedIn', from: 'slots', mix: signed, lit: allLit(tBrowsers + 0.08), t });
    const longGlow = C.ep(t, tCloud, 0.3) * (1 - 0.6 * C.ep(t, tCloud + 0.6, 0.8));
    cord.place({ draw: 1, glow: longGlow, dim: 0.9 * (1 - cloudBack), tag: 1, cam: camA, pulses: t > tCloud && t < tCloud + 1.2 ? [{ u: C.prog(t, tCloud, 1.1) }] : [] });
    lcord.place({ draw: 1, glow: 0.55 * (1 - C.ep(t, s(2), 0.6)) + 0.85 * pulse(tCookies - 0.05, 0.2, 1.4), tag: 0 });

    // ── the model ──
    {
      const id = C.idle(t, 3);
      let pos = MON, sy = id.sy, tilt = [...id.tilt], look = camA, happy = 0, lid = 0, open = 0, yaw = C.yawTo(MON, camA) * 0.5, blink;
      const hopAt = (t0, o) => { const h = C.hop(t, t0, MON, MON, o); pos = [pos[0], pos[1] + h.pos[1] - MON[1], pos[2]]; sy *= h.sy; };
      if (t > tModels - 0.2 && t < tModels + 1.3) look = [MON[0], 0.12, MON[2] + 0.35];
      if (t > s(2) + 0.2 && t < s(5)) look = [1.6, 0.5, -0.3];
      if (t > tBilled - 0.1 && t < tBilled + 0.7) { look = [HOOK_PED[0] - 0.15, 0.1, HOOK_PED[2]]; open = 0.2 * Math.sin(C.prog(t, tBilled, 0.6) * Math.PI); }
      if (t > tStep - 0.1 && t < tStep + 1.4) look = t < tStep + 0.25 ? [MON[0] + 0.3, 0.65, MON[2] + 0.2] : WON;
      if (t > tCall && t < s(6)) look = [MON[0] + 0.35, 0.7, MON[2] + 0.45];
      if (t > tJudge - 0.1 && t < tJudge + 1.0) look = [J_AT[0], 0.3, J_AT[2]];
      if (t > s(10) && t < s(12)) look = U.LOCAL.at;
      // the injected screenshot: the model pauses on it (focused lids), never acts on it
      if (t > s(13) - 0.1 && t < s(14)) { look = SHOT_AT; lid = 0.38 * C.ep(t, s(13) + 0.3, 0.4) * (1 - C.ep(t, tEvidence + 0.6, 0.4)); }
      if (t > tEvidence + 0.8 && t < s(14)) look = JCARD.at;
      if (t > s(15) - 0.1 && t < s(16)) look = camA;
      // "eyes and hands": a happy wiggle to the lens
      if (t > tEyes - 0.1) { const wg = C.wiggle(t, tEyes, 0.75); yaw += wg.yaw; sy *= wg.sy; look = camA; happy = 0.26 * C.ep(t, tEyes, 0.25) * (1 - C.ep(t, tEyes + 1.0, 0.4)); hopAt(tEyes + 0.05, { h: 0.06, dur: 0.28, antic: 0.07, squash: 0.13 }); }
      // the bank: it leans in, curious; after the shove it blinks
      if (t > tLogged) {
        const lean = C.ep(t, tLogged + 0.2, 0.45, C.ease.inOut) * (1 - C.ep(t, tBank + 0.25, 0.4, C.ease.inOut));
        const d = [BANK_AT[0] - MON[0], BANK_AT[2] - MON[2]], dl = Math.hypot(d[0], d[1]);
        tilt = [tilt[0] + d[0] / dl * 0.3 * lean, tilt[1] + d[1] / dl * 0.3 * lean];
        look = t < tBank + 0.3 ? [BANK_AT[0], 0.3, BANK_AT[2]] : camA; yaw = C.yawMix(yaw, C.yawTo(MON, BANK_AT), 0.3 * lean);
        open = 0.15 * lean;
        const bt = t - (tBank + 0.3); if (bt > 0 && bt < 0.3) blink = Math.sin((bt / 0.3) * Math.PI);
      }
      model.pose({ pos, sy, tilt, yaw, look, happy, lid, open, smile: 0.55 + happy * 0.3, ground: D.pos.pedestal.h, t, ...(blink != null ? { blink } : {}) });
    }
    // ── the worker ──
    {
      const id = C.idle(t, 13);
      let look = camA, yaw = C.yawTo(WON, camA) * 0.5, lid = 0, sy = id.sy, pos = WON;
      if (t > tReadable - 0.1 && t < tReadable + 1.0) look = TILE_AT;
      if (t > tStep + 0.2 && t < tStep + 1.1) { look = cord.pointAt(0.7); lid = 0.3; const h = C.hops(t, tStep + 0.35, WON, WON, 2, { h: 0.04, dur: 0.2, gap: 0.26, antic: 0.05, squash: 0.1 }); pos = h.pos; sy *= h.sy; }
      if (t > s(8) - 0.1 && t < s(9)) look = ENV_AT;
      if (t > s(10) && t < s(12)) { look = t < tUser ? U.LOCAL.at : camA; yaw = C.yawMix(yaw, C.yawTo(WON, U.LOCAL.at), 0.25 * (t < tUser ? 1 : 0)); }
      if (t > s(12) + 0.2 && t < s(13) + 0.4) look = [1.3, 0.4, -0.3];
      if (t > tContainer && t < tVm + 0.8) look = [WON[0], 1.4, WON[2] + 0.4];
      worker.pose({ pos, sy, tilt: id.tilt, yaw, look, lid, ground: X.TOP, t });
    }
    // ── the judge: hops in from behind-right on "judge", stays; reports on the injected page ──
    let jPose = null;
    {
      const id = C.idle(t, 17), t0 = tJudge - 0.3;
      const hp = C.hops(t, t0, J_FROM, J_AT, 4, { h: 0.12, dur: 0.34, gap: 0.42 });
      const vis = t > t0 - 0.15;
      let pos = hp.pos, sy = id.sy * hp.sy, tilt = hp.air ? hp.tilt : id.tilt, look = camA, inspect = 0;
      let yaw = C.yawMix(C.yawTo(J_AT, camA), C.yawTo(J_FROM, J_AT), hp.done ? 0 : 0.3);
      if (t > s(6) && t < s(7)) look = [BENCH_AT[0] + 0.4, 0.5, BENCH_AT[2]];
      if (t > s(8) - 0.2 && t < s(10)) look = t < tEnvVar ? ENV_AT : tele.leverAt();
      if (t > tEvidence + 0.75) {
        const k = C.ep(t, tEvidence + 0.95, 0.4, C.ease.inOut) * (1 - C.ep(t, s(14) + 0.2, 0.4, C.ease.inOut));
        inspect = k; look = [JCARD.at[0] + 0.05, JCARD.at[1] - 0.05, JCARD.at[2]];
        yaw = C.yawMix(yaw, C.yawTo(J_AT, JCARD.at), 0.5 * k);
      }
      judge.pose({ pos, sy, tilt, yaw, look, inspect, t, hide: !vis });
      jPose = { pos, yaw, vis };
    }
    // ── you ──
    {
      const id = C.idle(t, 9);
      let pos = U.YOU_R, sy = id.sy, tilt = [...id.tilt], look = camA, yaw = C.yawTo(U.YOU_R, camA) * 0.7, open = 0;
      if (t > tMit && t < tMit + 1.2) look = LIC.at;
      if (t > s(10) && t < s(12)) look = U.LOCAL.at;
      if (t > tContainer - 0.1 && t < tVm + 0.6) { look = [U.CAGE.x0 + 0.6, 0.9, U.CAGE.z1]; open = 0.22 * Math.sin(C.prog(t, tVm - 0.1, 0.7) * Math.PI); }
      if (t > tBrowser3 - 0.1 && t < tBrowser3 + 0.8) look = U.LOCAL.at;
      // to the pedestal's left-front, then the shove on "bank"
      if (t > tEyes + 0.3) {
        const hp = C.hops(t, tEyes + 0.5, U.YOU_R, YOU_B, 3, { h: 0.1, dur: 0.34, gap: 0.44 });
        pos = hp.pos; sy = id.sy * hp.sy; tilt = hp.air ? hp.tilt : [...id.tilt];
        yaw = C.yawMix(C.yawTo(pos, camA) * 0.7, C.yawTo(U.YOU_R, YOU_B), hp.done ? 0 : 0.3);
        look = t < tLogged + 0.1 ? camA : [BANK_AT[0], 0.5, BANK_AT[2] + 0.3];
        const shove = Math.sin(C.prog(t, tBank - 0.05, 0.36) * Math.PI);
        if (shove > 0) { tilt = [tilt[0] - 0.26 * shove, tilt[1] + 0.04 * shove]; sy *= 1 - 0.08 * shove; }   // a sideways body-check (leaning back would drop the beanie over the eyes)
        if (t > tBank + 0.4) look = camA;
      }
      you.pose({ pos, sy, tilt, yaw, look, open, t });
    }

    // ── 1: the loop.py tile, the licence card ──
    {
      const k = C.ease.back(C.prog(t, tReadable - 0.05, 0.45), 1.8) * (1 - C.ep(t, s(2) - 0.2, 0.35, C.ease.inOut));
      tile.position.set(TILE_AT[0], TILE_AT[1] + Math.sin(t * 2.0) * 0.006, TILE_AT[2]); tile.rotation.set(-0.06, C.yawTo(TILE_AT, camA) * 0.9, 0);
      tile.scale.setScalar(Math.max(1e-4, k)); tile.visible = k > 0.002;
      const r = C.ep(t, tMit - 0.1, 0.55, (p) => C.ease.back(p, 1.6)) * (1 - C.ep(t, s(2) + 0.1, 0.45, C.ease.inOut));
      lic.position.set(LIC.at[0], X.standY(LIC.h, 0.03, LIC.lean) + (r - 1) * (LIC.h + 0.06), LIC.at[2]);
      lic.rotation.set(LIC.lean, C.yawTo(LIC.at, camA) * 0.85, 0); lic.visible = r > 0.002;
    }
    // ── 2: Browser() lands on the platform ──
    {
      const d = C.drop(t, tArgs + 0.1, [BRC.at[0], BRC.at[1] + BRC.h / 2 + 0.004, BRC.at[2]], { h: 0.7, fall: 0.32, squash: 0.2 });
      const out = C.ep(t, s(4) - 0.2, 0.4, C.ease.inOut);
      brCard.position.set(...d.pos); brCard.rotation.set(-0.05, C.yawTo(BRC.at, camA) * 0.8, 0);
      brCard.scale.set(1 - out, (1 - out) * d.sy, 1 - out); brCard.visible = d.vis > 0 && out < 0.999;
      if (t > tArgs + 0.1) events.push({ t0: tArgs + 0.1, pos: [BRC.at[0], 0.12, BRC.at[2]], size: 0.6 });
    }
    // ── 3: free and billed tags ──
    const wob = (t0) => 0.22 * Math.exp(-Math.max(0, t - t0) * 3.2) * Math.sin(Math.max(0, t - t0) * 9) * (t > t0 ? 1 : 0);
    tagFree.place({ at: HOOK_FREE, k: C.prog(t, tFree - 0.05, 0.4) * (1 - C.prog(t, s(4) - 0.1, 0.3)), swing: wob(tFree + 0.3), yaw: C.yawTo(HOOK_FREE, camA) * 0.7 });
    tagPed.place({ at: HOOK_PED, k: C.prog(t, tBilled - 0.1, 0.4), swing: wob(tBilled + 0.25) + wob(tBill), yaw: C.yawTo(HOOK_PED, camA) * 0.7 });
    tagPlat.place({ at: HOOK_PLAT, k: C.prog(t, tBilled + 0.05, 0.4), swing: wob(tBilled + 0.4) + wob(tBill + 0.05), yaw: C.yawTo(HOOK_PLAT, camA) * 0.6 - 0.22 * 0.4 });
    // ── 4: one neutral line on the platform ──
    {
      const k = C.ease.back(C.prog(t, tStealth - 0.1, 0.4), 1.6) * (1 - C.ep(t, s(5) - 0.15, 0.35, C.ease.inOut));
      offers.setLines([{ s: D.cloud.offers, weight: 600 }, { s: t > tTerms - 0.05 ? D.ourLines.terms : '', weight: 600, color: PAL.ink2 }]);
      offers.position.set(OFF.at[0], OFF.at[1] + OFF.h / 2 + 0.005, OFF.at[2]); offers.rotation.set(-0.06, C.yawTo(OFF.at, camA) * 0.85, 0);
      offers.scale.setScalar(Math.max(1e-4, k)); offers.visible = k > 0.002;
    }
    // ── 5: one cell, one round trip; "model call"; the judge's own tag ──
    {
      const t0 = tStep - 0.05, A = [MON[0] + 0.32, 0.72, MON[2] + 0.28], B = [WON[0] - 0.05, 1.02, WON[2] + 0.05];
      const out = C.ep(t, s(6) - 0.2, 0.35, C.ease.inOut);
      let p = A, sc = C.ease.back(C.prog(t, t0 - 0.25, 0.25), 2), ry = C.yawTo(A, camA) * 0.9;
      if (t > t0 && t < t0 + 0.38) p = C.arc(t, t0, 0.38, A, B, 0.25);
      else if (t >= t0 + 0.38 && t < t0 + 0.98) { const u = C.prog(t, t0 + 0.38, 0.6), cu = u < 0.5 ? u * 2 : 2 - u * 2, q = cord.pointAt(cu); p = [q[0], q[1] + 0.08, q[2]]; sc *= 0.55; }
      else if (t >= t0 + 0.98 && t < t0 + 1.36) { p = C.arc(t, t0 + 0.98, 0.38, B, A, 0.25); }
      cell.position.set(p[0], p[1] + Math.sin(t * 2.1) * 0.004, p[2]); cell.rotation.set(-0.05, ry, 0);
      cell.scale.setScalar(Math.max(1e-4, sc * (1 - out))); cell.visible = t > t0 - 0.25 && out < 0.999;
      const hook = [A[0] + CELL.w * 0.32, A[1] + CELL.h / 2 + 0.07, A[2] + 0.01];
      tagCall.place({ at: hook, k: C.prog(t, tCall - 0.05, 0.35) * (1 - out), swing: wob(tCall + 0.2), yaw: ry });
      // the judge's tag hangs from its magnifier (agent-local (0.24, 0.1, 0.05), after the judge's pose)
      if (jPose) {
        const cy = Math.cos(jPose.yaw), sy0 = Math.sin(jPose.yaw), lx = 0.24, lz = 0.06;
        const mh = [jPose.pos[0] + lx * cy + lz * sy0, jPose.pos[1] + 0.12, jPose.pos[2] - lx * sy0 + lz * cy];
        tagJudge.place({ at: mh, k: C.prog(t, tJudge + 0.9, 0.35) * (1 - C.ep(t, s(6) + 0.4, 0.35)), swing: wob(tJudge + 1.1), yaw: C.yawTo(mh, camA) * 0.85 });
      }
    }
    // ── 6: the benchmark card ──
    {
      const r = C.ep(t, s(6) + 0.1, 0.55, (p) => C.ease.back(p, 1.5)) * (1 - C.ep(t, s(7) - 0.25, 0.4, C.ease.inOut));
      bench.place({ at: BENCH_AT, yaw: C.yawTo(BENCH_AT, camA) * 0.85, rise: r, bead: C.ep(t, tCents, Math.max(0.3, tDollars - tCents + 0.2), C.ease.inOut) });
    }
    // ── 7: telemetry ──
    {
      const r = t < tTele ? 0 : C.ease.back(C.prog(t, tTele, 0.5), 1.7);
      const shut = C.ep(t, tOff + 0.08, 0.2, C.ease.inOut), th = Math.exp(-Math.max(0, t - tOff - 0.28) * 9) * (t > tOff + 0.28 ? 1 : 0);
      tele.place({ rise: r, lever: C.ep(t, tOn - 0.05, 0.3, C.ease.back) * (1 - C.ep(t, tOff - 0.05, 0.25, C.ease.inOut)), shut, thunk: th, yaw: 0.3, t });              // turned a little right so its left-side lever faces the lens
      if (t > tTele) events.push({ t0: tTele + 0.05, pos: [D.pos.telemetry.at[0], 0, D.pos.telemetry.at[2]], size: 1.0 });
      // the agent_event card: rises from your machine, faces the lens, then slides into the slot
      const t0 = s(8) - 0.05, fly = 0.7, tIn = tEnvVar - 0.35;
      const slot = tele.slotAt();
      let p = ENV_FROM, sc = 0.25, ry = C.yawTo(ENV_AT, camA) * 0.92, rx = 0, show = 0;
      if (t > t0 && t < t0 + fly) { const u = C.prog(t, t0, fly); p = C.arc(t, t0, fly, ENV_FROM, ENV_AT, 0.25); sc = C.lerp(0.25, 1, C.ease.inOut(u)); ry = C.lerp(ry + Math.PI, ry, C.ease.inOut(u)); show = 1; }
      else if (t >= t0 + fly && t < tIn) { p = [ENV_AT[0], ENV_AT[1] + Math.sin(t * 1.8) * 0.006, ENV_AT[2]]; sc = 1; show = 1; }
      else if (t >= tIn) { const u = C.ep(t, tIn, 0.55, C.ease.inOut); p = [C.lerp(ENV_AT[0], slot[0], u), C.lerp(ENV_AT[1], slot[1] + 0.02, u), C.lerp(ENV_AT[2], slot[2] + 0.05, u)]; sc = C.lerp(1, 0.18, u); ry = C.lerp(ry, C.yawTo(D.pos.telemetry.at, camA) * 0.75, u); rx = -0.1 * u; show = u < 0.99 ? 1 : 0; }
      env.paintUl(C.ep(t, tUrls - 0.05, Math.max(0.4, tStrings - tUrls + 0.2), C.ease.inOut));
      env.position.set(...p); env.rotation.set(rx, ry, 0); env.scale.setScalar(Math.max(1e-4, sc)); env.visible = t > t0 && show > 0;
    }
    // ── 8: your logins ──
    {
      const d = C.drop(t, tLogins + 0.05, U.KEYS_AT, { h: 1.0, fall: 0.38, squash: 0.3 });
      const wb = t > tLogins + 0.05 ? 0.25 * Math.exp(-(t - tLogins - 0.05) * 4) * Math.sin((t - tLogins - 0.05) * 14) : 0;
      ring.place({ pos: d.pos, sy: d.sy, vis: d.vis, wob: wb, tag: C.prog(t, tLogins + 0.4, 0.35) * (1 - C.prog(t, s(12) - 0.25, 0.3)), cam: camA });
      if (t > tLogins + 0.05) events.push({ t0: tLogins + 0.05, pos: U.KEYS_AT, size: 0.8 });
      const a = [U.LOCAL.at[0] - U.LOCAL.w * 0.3, 0.55, U.LOCAL.at[2] + 0.04], b = [U.KEYS_AT[0] - 0.02, U.KEYS_AT[1] + 0.05, U.KEYS_AT[2] - 0.04];
      thrKeys.place({ a, b, k: C.ep(t, tCookies - 0.05, 0.5, C.ease.inOut) * (1 - C.ep(t, s(12) + 0.3, 0.4)), sag: 0.05 });
    }
    // ── 9: the injected page → a screenshot travels back to the model; the judge reports ──
    {
      const t0 = tText + 0.7, out = C.ep(t, s(14) + 0.2, 0.4, C.ease.inOut);
      const pageAt = browser.pageAt(0, 0.45, 0.06), bench0 = [WON[0] + 0.15, 0.95, WON[2] + 0.1];
      let p = pageAt, sc = 0.5, ry = C.yawTo(pageAt, camA) * 0.85;
      if (t < t0) sc = 0;
      else if (t < t0 + 0.5) { p = C.arc(t, t0, 0.5, pageAt, cord.pointAt(1), 0.1); sc = C.lerp(0.3, 0.5, C.prog(t, t0, 0.5)); }
      else if (t < t0 + 1.1) { const q = cord.pointAt(1 - C.prog(t, t0 + 0.5, 0.6)); p = [q[0], q[1] + 0.12, q[2]]; }
      else if (t < t0 + 1.55) p = C.arc(t, t0 + 1.1, 0.45, cord.pointAt(0), bench0, 0.15);
      else { const u = C.prog(t, t0 + 1.55, 0.55); p = C.arc(t, t0 + 1.55, 0.55, bench0, SHOT_AT, 0.3); sc = C.lerp(0.5, 1, C.ease.inOut(u)); ry = C.yawTo(SHOT_AT, camA) * 0.85; }
      shot.position.set(p[0], p[1] + Math.sin(t * 2.2) * 0.004, p[2]); shot.rotation.set(-0.06, ry, 0);
      shot.scale.setScalar(Math.max(1e-4, sc * 1.35 * (1 - out))); shot.visible = sc > 0.002 && out < 0.999;
      const k = C.ease.back(C.prog(t, tEvidence + 0.7, 0.45), 1.7) * (1 - out);
      jcard.position.set(JCARD.at[0], JCARD.at[1] + Math.sin(t * 1.9) * 0.005, JCARD.at[2]); jcard.rotation.set(-0.06, C.yawTo(JCARD.at, camA) * 0.88, 0);
      jcard.highlight(t > tEvidence + 1.3 ? 1 : -1);
      jcard.scale.setScalar(Math.max(1e-4, k)); jcard.visible = k > 0.002;
    }
    // ── 10: the cage ──
    {
      const k = C.ep(t, tContainer - 0.05, Math.max(0.5, tVm - tContainer + 0.05), (p) => p * p * (3 - 2 * p));
      cage.place({ drop: t < tContainer - 0.05 ? 0 : 0.0001 + 0.9999 * k, t, land: tVm });
      if (t > tVm) for (const [x, z] of cage.corners) events.push({ t0: tVm, pos: [x, 0, z], size: 1.0 });
    }
    // ── 12: the bank card (example) ──
    {
      const k = t < tLogged ? 0 : C.ease.back(C.prog(t, tLogged, 0.4), 2);
      const u = C.ep(t, tBank + 0.08, 0.4, C.ease.out), tip = C.ep(t, tBank + 0.25, 0.4, C.ease.inOut);
      const p = [C.lerp(BANK_AT[0], BANK_TO[0], u), 0, C.lerp(BANK_AT[2], BANK_TO[2], u)];
      bank.position.set(p[0], X.standY(D.pos.bank.h, 0.03, -0.1) * (1 - 0.6 * tip), p[2]);
      bank.rotation.set(-0.1 - 1.1 * tip, C.yawTo(BANK_AT, camA) * 0.85, 0.3 * u, 'YXZ'); bank.scale.setScalar(Math.max(1e-4, k)); bank.visible = k > 0.002;
    }

    dust.pose(t, events.slice(-8));
    if (!globalThis.__sweep) S.render(ctx, 1, t);

    // ── type ──
    const exK = 1 - C.ep(t, s(6) + 0.3, 0.3) * (1 - C.ep(t, s(7) + 0.4, 0.3)) - C.ep(t, tEnd - 0.1, 0.3);
    X.exampleTag(ctx, Math.max(0, exK));
    const SRC = [[0, 'README.md'], [tReadable - 0.05, D.files[1].path], [tMit - 0.1, 'LICENSE'], [s(2) + 0.3, 'README.md'], [s(5) + 0.2, D.ex.promptTurn.path],
      [s(6) + 0.3, 'README.md'], [s(10) + 0.2, D.ex.trustLogins.path], [s(12) + 0.3, D.ex.promptEvidence.path], [s(14) + 0.2, 'README.md'], [s(15) + 0.2, null], [tEnd - 0.3, null]];
    let cur = null, ch = -9;
    for (const [t0, lab] of SRC) if (t >= t0) { cur = lab; ch = t0; }
    const nextCh = SRC.find(([t0]) => t0 > t)?.[0] ?? 1e9;
    if (cur) C.source(ctx, D.srcTag(cur), { alpha: (ch <= 0 ? C.ep(t, 0.45, 0.4) : C.ep(t, ch, 0.35)) * (1 - C.ep(t, nextCh - 0.2, 0.2)) });

    const capTop = { y: 200, size: 44, width: 1500 };
    X.caption(ctx, D.ex.cloudDefault.show[0], { p: C.ep(t, s(2) + 0.6, 0.45) * (1 - C.ep(t, s(3) - 0.2, 0.3)), kicker: D.ex.cloudDefault.path, y: 148, size: 42, width: 1640 });
    X.caption(ctx, D.ex.free.show[1], { p: C.ep(t, s(3) + 0.6, 0.45) * (1 - C.ep(t, s(4) - 0.15, 0.3)), kicker: D.ex.free.path, ...capTop, size: 42, width: 1520 });
    const pTurn = C.ep(t, s(5) + 0.5, 0.45) * (1 - C.ep(t, s(6) - 0.15, 0.3));
    X.caption(ctx, D.ex.promptTurn.show, { p: pTurn, kicker: D.ex.promptTurn.path, y: 190, size: 54, width: 1300 });
    U.monoLine(ctx, `${D.numbers.modelPrice.shown} · at the pinned commit · MIGRATING.md`, 122, 248, { p: pTurn, size: 27 });
    X.caption(ctx, D.ex.trustLogins.show, { p: C.ep(t, s(10) + 0.6, 0.45) * (1 - C.ep(t, s(12) - 0.15, 0.3)), kicker: D.ex.trustLogins.path, y: 196, size: 40, width: 1560 });
    X.caption(ctx, D.ex.promptEvidence.show[0], { p: C.ep(t, tEvidence - 0.1, 0.4) * (1 - C.ep(t, s(14) - 0.1, 0.3)), kicker: D.ex.promptEvidence.path, y: 200, size: 50, width: 1300 });
    X.caption(ctx, D.ex.notSandbox.show[0], { p: C.ep(t, tSandbox - 0.1, 0.4) * (1 - C.ep(t, tContainer - 0.3, 0.3)), kicker: D.ex.notSandbox.path, y: 200, size: 52, width: 1400 });
    X.caption(ctx, D.ex.notSandbox.show[1], { p: C.ep(t, tContainer - 0.05, 0.4) * (1 - C.ep(t, s(15) - 0.1, 0.3)), kicker: D.ex.notSandbox.path, y: 200, size: 52, width: 1400 });
    X.caption(ctx, 'For Python developers automating sites with no API.', { p: C.ep(t, s(15) + 0.5, 0.45) * (1 - C.ep(t, s(16) + 0.5, 0.35)), y: 200, size: 52, width: 1300 });
    // labels: Browser('chrome') on the local browser, "runs as your user" on the worker, the opt-out on the lever
    U.tag2d(ctx, S, [U.LOCAL.at[0] - U.LOCAL.w * 0.28, U.LOCAL.at[1] + U.LOCAL.h + 0.01, U.LOCAL.at[2]], D.code.browsers[2].call, { p: C.ep(t, s(10) + 0.25, 0.4) * (1 - C.ep(t, s(12) - 0.15, 0.3)), mono: true, dx: -50, dy: -100, sub: D.code.browsers[2].what, subW: 560 });
    U.tag2d(ctx, S, [WON[0] + 0.1, WON[1] + 0.3, WON[2]], 'runs as your user', { p: C.ep(t, tUser - 0.05, 0.4) * (1 - C.ep(t, s(12) - 0.15, 0.3)), dx: 40, dy: -170, sub: 'model-written code', dot: PAL.cobalt });
    const lv = tele.leverAt();
    U.tag2d(ctx, S, lv, D.commands.telemetryOff, { p: C.ep(t, tEnvVar - 0.05, 0.4) * (1 - C.ep(t, s(10) + 0.2, 0.3)), mono: true, dx: 40, dy: -220, sub: { s: D.commands.telemetryOffCli, mono: true }, subW: 700 });

    C.endCard(ctx, META, { p: C.ep(t, tEnd, 0.6), line: 'Explained by Gitframe', dim: 0.95 });
    C.finish(ctx, t, { dur });
  },
};
