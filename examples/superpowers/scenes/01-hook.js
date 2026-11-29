// superpowers · 01 hook — the repo card rises out of the haze under a sweeping key light; four plain word tiles
// (design · plan · test first · review) light one by one as the white agent light passes them; then the fifteen
// skill cards burst out from behind the repo card into an arc around the camera, which pulls back and up to show
// the whole crescent (striking shot). The hooks/session-start card slides in apart, the stars land as a stat, and
// the five workflow cards step forward while the other ten dim and the dark display appears at left.
import * as K from '/engine/gitkit.js';
import { D } from './_data.js';
import { shelf, repoCard, hookCard, stageDisplay, agentLight, COL, POS } from './_set.js';
const { THREE, PAL } = K;

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const RC = POS.repoCard.at;
const WORDS = [['design', 'design'], ['plan', 'plan'], ['test first', 'test'], ['review', 'review']];
const TILE_H = 0.075, TILE_Z = 0.62, TILE_GAP = 0.07;

let S, card, sh, hk, disp, orb;
const tiles = [];

export default {
  async setup(env) {
    S = K.studio({ motes: 150 });
    const R = await K.loadRepo(env);
    const line2 = (await R.file('hooks/session-start')).split('\n')[1] ?? '';

    card = repoCard(R.meta); S.root.add(card);
    sh = shelf(); S.root.add(sh);
    hk = hookCard(line2); S.root.add(hk);
    disp = stageDisplay(); S.root.add(disp);
    disp.screenMat.color.setScalar(0);
    disp.paint((g, w, h) => { g.fillStyle = '#050608'; g.fillRect(0, 0, w, h); }, 'dark');
    orb = agentLight({ halo: 4, gain: 1.2 }); S.root.add(orb);

    // the four word tiles: our summary words, standing on the floor in a row in front of the card
    WORDS.forEach(([w]) => { const t = K.tile({ text: w, h: TILE_H, d: 0.03, color: 'rgba(14,18,24,0.9)' }); tiles.push(t); S.root.add(t); });
    const total = tiles.reduce((s, t) => s + t.userData.w, 0) + TILE_GAP * (tiles.length - 1);
    let x = -total / 2;
    tiles.forEach((t) => { t.userData.x = x + t.userData.w / 2; x += t.userData.w + TILE_GAP; });
  },

  draw(ctx, t, env) {
    const c = K.cues(env), dur = env.dur;
    const tS1 = c.s(1), tS2 = c.s(2), tS3 = c.s(3), tS4 = c.s(4), tS5 = c.s(5);
    const tW = WORDS.map(([, w], i) => c.word(w) ?? tS2 + 0.5 + i * 1.1);
    const tFifteen = c.word('fifteen') ?? tS3 + 1.0, tHook = c.word('hook') ?? c.e(3) - 0.3;
    const tThree = c.word('three') ?? tS4 + 3.4, tSpec = c.word('spec-driven') ?? tS5 + 0.9;

    // ── atmosphere: haze lifts, the key light sweeps across the glass
    const haze = K.ep(t, 0, 2.8, K.ease.inOut);
    S.scene.fog.near = K.lerp(0.8, 7, haze); S.scene.fog.far = K.lerp(3.4, 20, haze);
    S.lights.key.position.set(K.lerp(-6.8, -3.0, K.ep(t, 0, 5.4, K.ease.inOut)), 6.5, 4.2);
    S.lights.key.intensity = K.lerp(30, 120, K.ep(t, 0, 2.0));

    // ── the repo card rises from its reflection
    const rise = K.ep(t, 0.05, 2.6, K.ease.out);
    const tFan = tS3 + 0.12, fanD = 2.0;
    const step = K.ep(t, tFan - 0.1, 1.4, K.ease.inOut);           // steps down 12 cm so the arc's titles clear it
    const cardY = K.lerp(0.3, RC[1], rise) - 0.12 * step;
    card.position.set(RC[0], cardY + Math.sin(t * 1.1) * 0.003, RC[2]);
    card.glow(K.lerp(0.45, 1, rise) * K.lerp(1, 0.9, K.ep(t, tS5, 1.2)), K.smooth(rise * 1.6));

    // ── word tiles: rise on sentence 2, light white as the agent light reaches each, settle green on "review"
    const up = K.ep(t, tS2 - 0.1, 0.9, K.ease.out), sink = K.ep(t, tS3 + 0.05, 0.9, K.ease.inOut);
    const green = K.ep(t, tW[3] + 0.55, 0.8, K.ease.inOut);
    tiles.forEach((tl, i) => {
      const e = K.ease.out(K.clamp(up * 1.6 - i * 0.18));
      tl.position.set(tl.userData.x, TILE_H / 2 + 0.002 + (1 - e) * -0.05 - sink * 0.09, TILE_Z + i * 0.0005);
      tl.rotation.set(0, 0, 0);
      const on = K.ep(t, tW[i] - 0.08, 0.35, K.ease.out);
      const flash = on * (1 - 0.55 * green);
      tl.faceMat.color.setScalar(K.lerp(0.55, 1.35, flash) * (1 - 0.15 * green));
      const rimC = new THREE.Color(COL.white).lerp(new THREE.Color(COL.green), green);
      tl.rim(`#${rimC.getHexString()}`, 0.9 * on * (1 - green) + 0.55 * green);
      tl.glow(tl.faceMat.color.r, K.smooth(e * 1.4) * (1 - sink));
    });
    // the agent light glides along the row, one hop per word, then slips away behind the card
    const xs = tiles.map((tl) => tl.userData.x), y0 = TILE_H + 0.085;
    let ox = xs[0] - 0.4, oy = y0;
    if (t >= tW[0] - 0.45) {
      ox = K.lerp(xs[0] - 0.4, xs[0], K.ep(t, tW[0] - 0.45, 0.4, K.ease.inOut));
      for (let i = 1; i < 4; i++) { const p = K.ep(t, tW[i] - 0.4, 0.38, K.ease.inOut); ox = K.lerp(ox, xs[i], p); oy += Math.sin(Math.PI * p) * 0.05; }
    }
    const leave = K.ep(t, tS3 - 0.2, 0.9, K.ease.inOut);
    orb.place(ox + leave * 0.25, oy + leave * 0.35, TILE_Z + 0.02 - leave * 0.6);
    orb.show(K.ep(t, tS2 + 0.15, 0.5) * (1 - leave));
    orb.pulse(Math.max(...tW.map((tw) => Math.exp(-Math.pow((t - tw) * 4, 2)))));

    // ── the fifteen skill cards burst out from behind the repo card into an arc (striking shot)
    const pf = K.prog(t, tFan, fanD);
    const wf = new Set(sh.workflow);
    const pick = K.ep(t, tSpec - 0.75, 1.1, K.ease.inOut);   // five step forward, ten dim
    const settle = K.ep(t, tFan + fanD - 0.3, 1.4, K.ease.inOut);
    sh.cards.forEach((cd, i) => {
      if (pf <= 0) { cd.visible = false; return; }
      const f = sh.pose(i, pf, { from: [0, cardY, POS.shelf.from[2]] });
      cd.position.copy(f.pos); cd.position.y += Math.sin(Math.PI * f.p) * 0.1;
      cd.rotation.set(0, f.ry, 0);
      const isW = wf.has(i);
      if (isW) { const n = V(Math.sin(f.ry), 0, Math.cos(f.ry)); cd.position.addScaledVector(n, 0.1 * pick); cd.position.y += 0.035 * pick; }
      const a = K.smooth((f.p - 0.04) * 3.5);
      const k = K.lerp(1.3, 0.95, settle) * (isW ? K.lerp(1, 1.3, pick) : K.lerp(1, 0.34, pick));
      cd.glow(k, a * (isW ? 1 : K.lerp(1, 0.72, pick)));   // solid faces alpha-test at 0.5: dim by brightness, not alpha
      cd.body.emissive.set(COL.white); cd.body.emissiveIntensity = isW ? 0.6 * pick : 0;
    });
    const acc = S.lights.accent;
    acc.color.set(COL.white); acc.position.set(0, 1.3, 1.4);
    acc.intensity = 1.6 * K.ep(t, tFan + 0.2, 1.2) * (1 - 0.5 * settle);

    // ── the hooks/session-start card slides in, set apart
    const hp = K.ep(t, tHook - 0.25, 1.0, K.ease.out);
    const H = POS.hookCard.at;
    hk.position.set(H[0] + (1 - hp) * 0.55, H[1] + Math.sin(t * 1.3) * 0.003, H[2]);
    hk.rotation.y = POS.hookCard.ry;
    hk.glow(K.lerp(1.2, 1, K.ep(t, tHook + 0.6, 1)) * K.lerp(1, 0.85, pick), K.smooth(hp * 1.5));

    // ── the display appears at left, screen dark
    K.setOpacity(disp, K.ep(t, tS5 + 0.2, 1.3, K.ease.inOut));

    // ── camera: close on the card → the word tiles → in among the bursting cards → back and up → stars → wide left
    const TILES = [0, 0.05, TILE_Z];
    const keys = [
      { t: 0, pos: [0, 0.6, 1.52], look: [0, 0.6, RC[2]], fov: 32, blur: 1.3 },
      { t: tS1 - 0.1, pos: [0, 0.68, 1.86], look: [0, 0.6, RC[2]], fov: 32, blur: 1.3, ease: 'smooth' },
      { t: tS2 + 0.6, pos: [0, 0.7, 2.2], look: [0, 0.3, 0.42], fov: 34, blur: 1.1, focus: TILES },
      { t: tS3 - 0.05, pos: [0.05, 0.72, 2.28], look: [0, 0.31, 0.42], fov: 34, blur: 1.1, focus: TILES, ease: 'smooth' },
      { t: tFan + 1.3, pos: [2.12, 0.86, 1.18], look: [-0.3, 0.68, -0.42], fov: 36, blur: 1.0, focus: [1.1, 0.7, -0.25] },
      { t: tHook - 0.35, pos: [2.04, 0.88, 1.3], look: [-0.3, 0.68, -0.42], fov: 36, blur: 1.0, focus: [0.9, 0.7, -0.3], ease: 'smooth' },
      { t: tHook + 1.1, pos: [1.78, 1.36, 3.75], look: [-0.22, 0.6, -0.15], fov: 36, blur: 0.9, focus: [0.4, 0.62, 0], ease: 'smooth' },
      { t: tThree - 0.3, pos: [1.62, 1.16, 3.18], look: [-0.15, 0.7, -0.12], fov: 36, blur: 0.9, focus: [0.2, 0.62, 0.05], ease: 'smooth' },
      { t: tS5 + 0.05, pos: [1.56, 1.17, 3.12], look: [-0.15, 0.7, -0.12], fov: 36, blur: 0.9, focus: [0.2, 0.62, 0.05] },
      { t: dur, pos: [0.08, 1.52, 4.45], look: [-0.25, 0.58, -0.2], fov: 38, blur: 0.9, focus: [-0.2, 0.62, 0], ease: 'smooth' },
    ];
    S.cam(t, keys);
    S.render(ctx, 1, t);

    // ── type over the picture
    K.brand(ctx, { alpha: K.ep(t, 0.3, 0.6) * (1 - K.ep(t, 2.9, 0.6)) });
    const cap1 = K.ep(t, tS1, 0.7) * (1 - K.ep(t, tS2 - 0.15, 0.5));   // hands over to the word tiles
    K.scrim(ctx, { x: 120, y: K.H - 120, w: 1100, h: 230, alpha: cap1 * 0.6 });
    K.caption(ctx, 'A way of working for your coding agent.', { kicker: 'gitframe · superpowers', p: cap1 });

    const lab1 = K.ep(t, tFifteen - 0.05, 0.6) * (1 - K.ep(t, tThree - 0.6, 0.5));
    const c2 = sh.cards[2];
    K.label(ctx, S, c2.localToWorld(V(0, 0.25, 0.02)), '15 skills · skills/*/SKILL.md', { p: lab1, dx: 40, dy: -110, size: 36, dot: PAL.text });
    const lab2 = K.ep(t, tHook + 0.45, 0.6) * (1 - K.ep(t, tS5 - 0.4, 0.5));
    K.label(ctx, S, hk.localToWorld(V(0.21, 0.08, 0.02)), 'runs when every session starts', { p: lab2, dx: 70, dy: -120, size: 36, dot: PAL.text });

    const n = D.numbers.stars;
    const sp = K.ep(t, tThree - 0.15, 0.7) * (1 - K.ep(t, tS5 - 0.15, 0.5));
    K.scrim(ctx, { x: 80, y: 380, w: 1000, h: 380, alpha: sp * 0.7 });
    K.stat(ctx, n.shown, n.line, { x: 120, y: 250, src: 'GitHub · checked 2026-11-26', p: sp });

    const cap2 = K.ep(t, tS5 + 0.1, 0.7);
    K.scrim(ctx, { x: 120, y: K.H - 120, w: 1300, h: 230, alpha: cap2 * 0.6 });
    K.caption(ctx, 'How it does spec-driven development, and how to install it.', { p: cap2, width: 1500 });

    const sRepo = K.ep(t, 0.9, 0.6) * (1 - K.ep(t, tFan - 0.2, 0.4));
    const sSkills = K.ep(t, tFan + 0.8, 0.5) * (1 - K.ep(t, tHook - 0.2, 0.3)) + K.ep(t, tS5 - 0.1, 0.5);
    const sHook = K.ep(t, tHook, 0.4) * (1 - K.ep(t, tS5 - 0.4, 0.3));
    K.source(ctx, D.srcTag(), { alpha: sRepo });
    K.source(ctx, D.srcTag('skills/*/SKILL.md'), { alpha: Math.min(1, sSkills) });
    K.source(ctx, D.srcTag('hooks/session-start'), { alpha: sHook });
    K.finish(ctx, t, { dur });
  },
};
