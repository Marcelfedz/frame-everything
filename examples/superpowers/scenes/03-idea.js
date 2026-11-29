// superpowers · 03 idea — "A skill is a markdown file the agent loads when its description matches the task;
// superpowers chains skills like gates, each leaving something you can read for the next, and a startup hook makes
// the agent look for them."
// The brainstorming card from problem turns over to its frontmatter (name, when to use it). It drops back into a row
// of the fifteen skill cards rising from the floor; the project's acceptance message glides along the row, the
// brainstorming card lights and opens into the whole file. Striking shot: the five workflow cards fly off the row one
// after another and become the lintels of a corridor of glass gates, posts growing under each, bars igniting amber,
// while the other ten sink away to a faint row far behind. Preview ghosts of what each gate leaves, beams to the next
// gate, then the session-start plate lights and the agent light rises; without it the corridor goes dark.
import * as K from '/engine/gitkit.js';
import { D } from './_data.js';
import { corridor, shelf, rack, agentLight, stageDisplay, screen, quoteCard, heap, requestTile, testTile, skillFace, COL, POS, WIDE, QUOTE_SHOT } from './_set.js';
import { V, layoutCode, rowOf, rowY, paintCode, cardHead, facePt, ghostCard, measureCtx, INK } from './_inside-parts.js';
const { THREE, UI, PAL, FONTS } = K;

const Q = POS.quoteCard;
const FRONT = D.ex.brainstormFront, ORDER = D.ex.brainstormOrder;
// the row: workflow cards interleaved with others so the request passes skills that don't match
const ROW = ['brainstorming', 'writing-plans', 'systematic-debugging', 'using-git-worktrees', 'receiving-code-review', 'subagent-driven-development',
  'test-driven-development', 'finishing-a-development-branch', 'dispatching-parallel-agents', 'executing-plans', 'requesting-code-review',
  'using-superpowers', 'verification-before-completion', 'writing-skills', 'diagnosing-superpowers'];
const ROW_X = (k) => -0.6 + 0.42 * k, ROW_Y = 0.62, ROW_Z = -0.55, SINK = -0.36;
const FAR = { z: -6.0, xs: [-2.3, -1.9, -1.5, -1.1, -0.7, 0.7, 1.1, 1.5, 1.9, 2.3], k: 0.3 };
const BIG = { w: 0.74, h: 0.58, res: 1600, at: [-0.4, 0.74, -0.08] };
const [SW, SH] = POS.shelf.card;
const GATE_X = 0.38;   // right end of a lintel (beam target)

let S, disp, hp, qc, sh, big, req, C, R, A, ghosts, tTile, beams = [];
const L = {};

const bezier = (a, b, c, p) => a.clone().multiplyScalar((1 - p) * (1 - p)).addScaledVector(b, 2 * (1 - p) * p).addScaledVector(c, p * p);

function cap(ctx, text, o = {}) {
  const a = K.smooth(o.p ?? 1);
  if (a > 0) K.scrim(ctx, { x: 100, y: K.H - 110, w: Math.min(1400, (o.width ?? 1100) + 220), h: 240, alpha: a * 0.85 });
  K.caption(ctx, text, o);
}

/** back of the quote card: frontmatter with the title strip glow and line highlights */
function backPaint(glow, hl, hlK, dim) {
  return (g, w, h) => {
    cardHead(g, w, h, { path: FRONT.path, lines: `lines ${FRONT.lines}`, size: 34, glow, m: 70 });
    paintCode(g, 70, 140, w - 140, h - 160, L.front, { hl, hlK, dim });
  };
}

/** the opened brainstorming file: grows out of the small card's footprint (e 0 → 1) */
function bigPaint(e) {
  const sk = D.skills.find((s) => s.name === 'brainstorming');
  return (g, pw, ph) => {
    const rw = K.lerp(SW * BIG.res, pw, e), rh = K.lerp(SH * BIG.res, ph, e), x0 = (pw - rw) / 2, y0 = (ph - rh) / 2;
    g.save(); g.translate(x0, y0);
    UI.glassFace(g, rw, rh, { r: 30, fill: 'rgba(9,12,17,1)' });
    const a1 = 1 - K.smooth(e * 2.4), a2 = K.smooth((e - 0.3) / 0.55);
    if (a1 > 0) { g.globalAlpha = a1; skillFace(sk, { fill: 'rgba(0,0,0,0)' })(g, rw, rh); }
    if (a2 > 0) {
      g.globalAlpha = a2; g.beginPath(); g.rect(0, 0, rw, rh); g.clip();
      const m = 64; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
      g.font = `600 34px ${FONTS.mono}`; g.fillStyle = '#ffffff'; g.fillText(FRONT.path, m, 76);
      g.font = `500 28px ${FONTS.mono}`; g.fillStyle = PAL.faint; g.textAlign = 'right'; g.fillText('lines 1–4 · 26–32', pw - m, 76); g.textAlign = 'left';
      g.fillStyle = PAL.line; g.fillRect(m, 100, rw - 2 * m, 3);
      g.globalAlpha = a2 * 0.55; paintCode(g, m, 120, pw - 2 * m, L.bigH1, L.bigFront, {});
      g.globalAlpha = a2;
      const y2 = 120 + L.bigH1;
      g.font = `500 28px ${FONTS.mono}`; g.fillStyle = PAL.faint; g.fillText('⋮', m + 10, y2 + 22);
      paintCode(g, m, y2 + 40, pw - 2 * m, ph - y2 - 60, L.bigOrder, { reveal: K.clamp((e - 0.45) / 0.55) });
    }
    g.restore();
  };
}

export default {
  async setup() {
    S = K.studio();
    const g = measureCtx();
    L.front = layoutCode(g, FRONT.text, 1600 - 140, 38, { numberFrom: 1 });
    L.bigFront = layoutCode(g, FRONT.text, BIG.w * BIG.res - 128, 25, { numberFrom: 1, lh: 1.42 });
    L.bigH1 = L.bigFront.rows.length * L.bigFront.LH;
    L.bigOrder = layoutCode(g, ORDER.text, BIG.w * BIG.res - 128, 31, { numberFrom: 26, lh: 1.45 });

    disp = stageDisplay(); S.root.add(disp);
    disp.paint((gg, w, h) => { const r = screen(gg, w, h, { title: 'claude — ~/my-app', tag: 'example' }); UI.terminal(gg, r.x, r.y, r.w, r.h, D.rushed, { size: 44 }); }, 'dim');

    hp = heap(); hp.settle(1); hp.dimAll(0.4); S.root.add(hp);

    qc = quoteCard(); qc.quote(1, 1); S.root.add(qc);
    qc.backFace.paint(backPaint(0, [], 0, 0), 'b0');

    sh = shelf(); S.root.add(sh);
    L.rowCards = ROW.map((n) => sh.byName(n));
    L.wf = D.gates.map((gt) => ROW.indexOf(gt.skill));          // row index of each gate's card
    L.others = ROW.map((_, k) => k).filter((k) => !L.wf.includes(k));

    big = K.glass({ w: BIG.w, h: BIG.h, res: BIG.res, solid: true, draw: bigPaint(0) }); S.root.add(big);

    req = requestTile("Let's make a react todo list", { h: 0.058 }); S.root.add(req);

    C = corridor(); S.root.add(C);
    R = rack(); S.root.add(R);
    A = agentLight(); S.root.add(A);

    ghosts = [['design doc', 0], ['plan', 1], ['tests', 3]].map(([title, gi]) => {
      const gc = ghostCard(0.4, 0.26, title); gc.userData.gate = gi;
      gc.position.set(0.8 + 0.1 * gi / 3, 0.45, POS.corridor.z[gi] + 0.1); S.root.add(gc); return gc;
    });
    tTile = testTile('test', { h: 0.075 }); S.root.add(tTile);
    for (let i = 0; i < 2; i++) {
      const b = K.beam(COL.white, 0.006), hl = K.beam(COL.white, 0.02);
      hl.material.blending = THREE.AdditiveBlending; S.root.add(b, hl); beams.push([b, hl]);
    }
  },

  draw(ctx, t, env) {
    const c = K.cues(env), dur = env.dur, s = (i) => c.s(i), w = (x, n = 1) => c.word(x, n);
    const T = {
      skillmd: w('SKILL.md') ?? s(1) + 1.8, name: w('name') ?? s(1) + 3, when: w('when') ?? s(1) + 4.6,
      matches: w('matches') ?? s(2) + 2.3, opens: w('opens') ?? s(2) + 3.4,
      design: w('design') ?? s(4) + 3.2, plan: w('plan') ?? s(4) + 4, tests: w('tests') ?? s(4) + 4.6, fail: w('fail') ?? s(4) + 5.7,
      hook: w('hook') ?? s(6) + 0.1, dead: w('dead') ?? s(7) + 2.9,
    };
    const relight = dur - 1.5;

    // ── the display: problem's session dims to black ──
    disp.screenMat.color.setScalar(K.lerp(0.35, 0.05, K.ep(t, 0.2, 3.0, K.ease.inOut)));

    // ── problem's red heap sinks away under the quote card ──
    const hs = K.ep(t, 1.0, 2.0, K.ease.inOut);
    hp.visible = hs < 1;
    if (hp.visible) hp.tiles.forEach((tl, i) => {
      const e = K.ease.inOut(K.clamp(hs * 1.4 - (i % 7) * 0.06));
      tl.position.copy(tl.userData.slot); tl.position.y -= 0.12 * e;
      tl.glow(0.4, 1 - e); tl.rim(COL.red, 0.14 * (1 - e));
    });

    // ── the quote card turns over to its frontmatter, then drops back into the row ──
    {
      const turn = K.ep(t, 0.25, 1.1, K.ease.inOut);
      const fly = K.ep(t, s(2) + 0.1, 1.0, K.ease.inOut);
      const from = V(...Q.at), to = V(ROW_X(0), ROW_Y, ROW_Z + 0.03);
      const mid = from.clone().lerp(to, 0.5); mid.y += 0.12;
      qc.position.copy(bezier(from, mid, to, fly)); qc.position.y += Math.sin(t * 1.1) * 0.003 * (1 - fly);
      qc.rotation.set(0, K.lerp(Q.ry + Math.PI * turn, Math.PI, fly), 0);
      qc.scale.setScalar(K.lerp(1, 0.32, fly));
      qc.glow(K.lerp(1, 1.3, fly), fly < 0.98 ? 1 : 0);
      const glowT = K.ep(t, T.skillmd - 0.1, 0.4) * (1 - K.ep(t, T.name - 0.1, 0.5) * 0.6);
      const hName = K.ep(t, T.name - 0.05, 0.35), hDesc = K.ep(t, T.when - 0.05, 0.35);
      const hl = hDesc > 0 ? [2] : hName > 0 ? [1] : [];
      const hk = hDesc > 0 ? hDesc : hName;
      const q = (x) => Math.round(x * 8);
      qc.backFace.paint(backPaint(glowT, hl, hk, hk), `b${q(glowT)}|${hl.join()}|${q(hk)}`);
    }

    // ── the row of fifteen skill cards rises from the floor; the request glides along it ──
    const tRow = s(2) - 0.05;
    const reqX = K.lerp(2.55, ROW_X(0), K.ep(t, tRow + 0.5, 1.75, K.ease.inOut));
    const match = K.ep(t, T.matches - 0.1, 0.35);
    const tSwap = T.opens - 0.08, grow = K.ep(t, tSwap, 0.8, K.ease.inOut);
    const dimRow = K.ep(t, tSwap, 0.6) * (1 - K.ep(t, s(3) - 0.3, 0.4));
    const absorb = Math.sin(Math.PI * K.prog(t, s(2) + 1.0, 0.5));
    const launch = (i) => s(3) - 0.15 + i * 0.34, arrive = (i) => launch(i) + 1.1;
    L.rowCards.forEach((cd, k) => {
      const rise = K.ep(t, tRow + k * 0.045, 0.85, K.ease.out);
      const gi = L.wf.indexOf(k), oi = L.others.indexOf(k);
      let pos = V(ROW_X(k), K.lerp(SINK, ROW_Y, rise), ROW_Z), sc = 1, ry = 0, bright = 0.74, vis = rise > 0.02;
      const scan = Math.exp(-Math.pow((reqX - ROW_X(k)) / 0.2, 2)) * K.ep(t, tRow + 0.5, 0.3);
      bright += 0.5 * scan - 0.62 * dimRow;
      cd.body.emissive.set(COL.white); cd.body.emissiveIntensity = 0;
      if (k === 0) {
        bright += 0.75 * match + 0.6 * absorb;
        cd.body.emissiveIntensity = 0.7 * match;
        if (t >= tSwap) vis = false;                 // the opened file takes over
      }
      if (gi > 0) {                                  // a workflow card flies to its gate and becomes the lintel
        const p = K.ep(t, launch(gi), 1.1, K.ease.inOut);
        if (p > 0) {
          const to = V(0, POS.gate.lintelY, POS.corridor.z[gi]);
          const mid = pos.clone().lerp(to, 0.5); mid.y = Math.max(pos.y, to.y) + 0.42;
          pos = bezier(pos, mid, to, p); sc = K.lerp(1, 0.32, p); bright = K.lerp(bright, 1.4, p);
          cd.body.emissiveIntensity = 0.6 * Math.sin(Math.PI * p);
          if (t >= arrive(gi)) vis = false;
        }
      }
      if (oi >= 0) {                                 // the other ten sink, then stand dim in a far row
        const sink = K.ep(t, s(3) - 0.05 + oi * 0.04, 0.9, K.ease.inOut);
        const up = K.ep(t, s(3) + 1.75 + oi * 0.05, 1.3, K.ease.out);
        if (up > 0) { pos = V(FAR.xs[oi], K.lerp(SINK - 0.1, ROW_Y, up), FAR.z); bright = FAR.k; }
        else if (sink > 0) { pos.y = K.lerp(pos.y, SINK - 0.1, sink); bright = K.lerp(bright, 0.4, sink); }
        if (sink >= 1 && up <= 0) vis = false;
      }
      cd.position.copy(pos); cd.rotation.set(0, ry, 0); cd.scale.setScalar(sc);
      cd.glow(Math.max(0.1, bright), vis ? 1 : 0);
    });
    {
      const a = K.ep(t, tRow + 0.5, 0.4) * (1 - K.ep(t, T.opens + 0.1, 0.5));
      req.position.set(reqX, 0.315, ROW_Z + 0.09 + 0.1 * K.ep(t, T.opens, 0.6));
      req.rotation.set(-0.1, 0, 0);
      req.glow(1 + 0.4 * match, a);
    }

    // ── the opened file: grows out of the brainstorming card, read, then flies to gate 1 ──
    {
      const fly = K.ep(t, launch(0), 1.1, K.ease.inOut);
      const from = V(ROW_X(0), ROW_Y, ROW_Z + 0.01), front = V(...BIG.at), gate = V(0, POS.gate.lintelY, 0);
      const mid = front.clone().lerp(gate, 0.5); mid.y += 0.35;
      const pos = fly > 0 ? bezier(front, mid, gate, fly) : from.clone().lerp(front, grow);
      big.position.copy(pos);
      const sc = K.lerp(1, POS.gate.lintel[1] / BIG.h, fly);
      big.scale.setScalar(sc);
      const e = Math.round(grow * 40) / 40;
      big.repaint(bigPaint(e), `big${e}`);
      big.slab.scale.set(K.lerp(SW / BIG.w, 1, e), K.lerp(SH / BIG.h, 1, e), 1);
      big.glow(1 + 0.55 * Math.sin(Math.PI * K.prog(t, tSwap - 0.1, 0.5)) + 0.4 * fly, t >= tSwap && t < arrive(0) ? 1 : 0);
      big.body.emissive.set(COL.white); big.body.emissiveIntensity = 0.5 * Math.sin(Math.PI * fly);
      L.bigFace = 1 - fly;   // faceCamera weight (applied after the camera)
    }

    // ── the corridor: each card lands as a lintel, posts grow, the bar ignites amber ──
    const dark = K.ep(t, s(7) + 0.05, 0.4) * (1 - K.ep(t, relight, 0.7, K.ease.inOut));
    C.gates.forEach((gt, i) => {
      const a = arrive(i), on = t >= a;
      gt.lintelShow(on ? 1 : 0);
      const s0 = (i === 0 ? (BIG.w * POS.gate.lintel[1] / BIG.h) : SW * 0.32) / POS.gate.lintel[0];
      gt.lintel.scale.set(K.lerp(s0, 1, K.ep(t, a, 0.3, K.ease.out)), 1, 1);
      gt.build(K.ep(t, a + 0.05, 0.6, K.ease.inOut));
      const flash = 1 - K.ep(t, a, 0.7);
      gt.lit((1 + 1.1 * flash) * K.lerp(1, 0.16, dark));
      gt.hold(K.ep(t, a + 0.62, 0.35) * (1 - dark));
    });
    C.entrance.show(K.ep(t, s(6) + 0.05, 0.8, K.ease.inOut));
    const plate = K.ep(t, T.hook + 0.3, 0.7) * (1 - K.ep(t, s(7) + 0.02, 0.25)) + K.ep(t, relight, 0.6);
    C.entrance.lit(Math.min(1, plate), COL.white);
    R.show(K.ep(t, s(6) - 0.2, 1.2, K.ease.inOut));

    // ── the agent light rises out of the plate and waits ──
    {
      const rise = K.ep(t, T.hook + 0.9, 1.1, K.ease.out);
      A.along(POS.entrance.at[2], K.lerp(-0.5, 0, rise) + Math.sin(t * 1.7) * 0.006 * rise);
      A.show(K.smooth(rise * 2) * K.lerp(1, 0.35, dark));
      A.pulse(0.6 * Math.sin(Math.PI * K.prog(t, T.hook + 1.6, 0.8)) + 0.5 * Math.sin(Math.PI * K.prog(t, relight + 0.2, 0.8)));
    }
    const acc = S.lights.accent, accQ = 1 - K.ep(t, 0.3, 2.0, K.ease.inOut);   // problem hands over a white accent on the quote card
    acc.color.set(COL.white);
    acc.position.set(K.lerp(0, Q.at[0], accQ), K.lerp(0.5, 1.0, accQ), K.lerp(1.3, 0.75, accQ));
    acc.intensity = Math.max(1.2 * accQ, 0.9 * Math.min(1, plate));

    // ── preview ghosts beside gates 1, 2 and 4; beams into the next gate ──
    const gIn = [T.design, T.plan, T.tests].map((x) => K.ep(t, x - 0.05, 0.5));
    const gOut = K.ep(t, s(6) - 0.4, 0.7, K.ease.inOut);
    ghosts.forEach((gc, i) => { gc.glow(1, gIn[i] * (1 - gOut)); gc.position.y = 0.45 + 0.05 * (1 - K.ease.out(gIn[i])); });
    {
      const gc = ghosts[2];
      tTile.position.set(gc.position.x, 0.42, gc.position.z + 0.06);
      tTile.state(K.ep(t, T.fail, 0.3));
      tTile.glow(1, gIn[2] * (1 - gOut));
    }
    const nextGate = [1, 3];   // design → writing-plans, plan → subagent-driven-development
    beams.forEach(([b, hl], i) => {
      const gc = ghosts[i], p = K.ep(t, s(5) + 0.05 + i * 0.35, 0.75, K.ease.inOut), a = (1 - gOut) * K.ep(t, s(5), 0.2);
      const from = [gc.position.x - 0.2, gc.position.y + 0.05, gc.position.z], to = [GATE_X, POS.gate.lintelY, POS.corridor.z[nextGate[i]]];
      if (a > 0.002 && p > 0) { b.set(from, to, p, a); hl.set(from, to, p, a * 0.35); } else b.visible = hl.visible = false;
    });

    // ── camera ──
    const QN = [Math.sin(Q.ry), 0, Math.cos(Q.ry)];
    const keys = [
      { t: 0, ...QUOTE_SHOT },
      { t: s(1) + 0.6, pos: [Q.at[0] + QN[0] * 1.3 - 0.14, 0.82, Q.at[2] + QN[2] * 1.3], look: [Q.at[0] - 0.14, 0.8, Q.at[2]], fov: 34, blur: 0.45, focus: Q.at },
      { t: s(2) + 0.05, pos: [Q.at[0] + QN[0] * 1.26 - 0.15, 0.83, Q.at[2] + QN[2] * 1.26], look: [Q.at[0] - 0.15, 0.8, Q.at[2]], fov: 34, blur: 0.45, focus: Q.at, ease: 'smooth' },
      { t: s(2) + 1.7, pos: [0.42, 1.02, 2.15], look: [0.3, 0.58, ROW_Z], fov: 34, blur: 0.9, focus: [0, 0.6, ROW_Z] },
      { t: tSwap - 0.1, pos: [0.22, 0.97, 2.02], look: [0.08, 0.6, ROW_Z], fov: 34, blur: 0.9, focus: [ROW_X(0), 0.6, ROW_Z], ease: 'smooth' },
      { t: tSwap + 0.95, pos: [-0.38, 0.8, 1.18], look: [-0.2, 0.74, BIG.at[2]], fov: 34, blur: 0.25, focus: BIG.at },
      { t: s(3) - 0.2, pos: [-0.36, 0.81, 1.12], look: [-0.2, 0.74, BIG.at[2]], fov: 34, blur: 0.25, focus: BIG.at, ease: 'smooth' },
      { t: s(3) + 0.85, pos: [0.62, 0.74, 2.05], look: [0.02, 1.0, -1.2], fov: 38, blur: 0.8, focus: [0, 1.13, 0] },
      { t: s(3) + 2.45, pos: [1.0, 1.0, 2.75], look: [0.0, 0.88, -1.9], fov: 38, blur: 0.85, focus: [0, 1.0, -1.1], ease: 'smooth' },
      { t: s(3) + 4.1, pos: [0.75, 1.62, 3.35], look: [-0.05, 0.62, -1.8], fov: 36, blur: 0.9, focus: [0, 0.8, -0.6], ease: 'smooth' },
      { t: s(5) + 1.0, pos: [0.92, 1.7, 3.25], look: [0.05, 0.56, -1.7], fov: 36, blur: 0.85, focus: [0.6, 0.5, -0.8], ease: 'smooth' },
      { t: T.hook + 1.6, pos: [0.42, 1.62, 2.75], look: [0, 0.08, 0.35], fov: 36, blur: 0.85, focus: [0, 0.05, POS.entrance.at[2]] },
      { t: s(7) + 0.2, pos: [0.4, 1.66, 2.72], look: [0, 0.1, 0.32], fov: 36, blur: 0.85, focus: [0, 0.05, POS.entrance.at[2]], ease: 'smooth' },
      { t: dur, ...WIDE, ease: 'smooth' },
    ];
    S.cam(t, keys);
    big.rotation.set(0, 0, 0); K.faceCamera(big, S.camera, K.ep(t, tSwap, 0.9) * L.bigFace);
    ghosts.forEach((gc) => K.faceCamera(gc, S.camera, 1));
    K.faceCamera(tTile, S.camera, 1);
    S.render(ctx, 1, t);

    // ── type over the picture ──
    const lab = (x0, x1, d = 0.5) => K.ep(t, x0, d) * (1 - K.ep(t, x1, 0.45));
    {
      const r1 = rowOf(L.front, 1), r2 = rowOf(L.front, 2);
      K.label(ctx, S, facePt(qc, 58, rowY(L.front, r1, 140), true), 'name', { p: lab(T.name, s(2) - 0.2), dx: -120, dy: -30, size: 36, dot: COL.white });
      K.label(ctx, S, facePt(qc, 58, rowY(L.front, r2, 140), true), 'when to use it', { p: lab(T.when, s(2) - 0.2), dx: -120, dy: 30, size: 36, dot: COL.white });
    }
    cap(ctx, 'A skill is one markdown file.', { p: lab(s(1) + 0.3, s(2) - 0.15, 0.6) });
    {
      const rw = K.lerp(SW * BIG.res, big.userData.pw, Math.round(grow * 40) / 40), rh = K.lerp(SH * BIG.res, big.userData.ph, Math.round(grow * 40) / 40);
      const pt = facePt(big, (big.userData.pw + rw) / 2, (big.userData.ph - rh) / 2 + rh * 0.3);
      K.label(ctx, S, pt, 'description matches', { p: lab(T.matches + 0.1, s(3) - 0.25), dx: 70, dy: -60, size: 36, dot: COL.white, sub: 'the whole file is loaded' });
    }
    const gl = [['design doc', T.design], ['plan', T.plan], ['tests', T.tests]];
    ghosts.forEach((gc, i) => K.label(ctx, S, facePt(gc, gc.userData.pw * 0.97, gc.userData.ph * 0.25), gl[i][0], { p: lab(gl[i][1], s(6) - 0.4), dx: 70, dy: -36, size: 30, dot: COL.white, sub: 'preview' }));
    cap(ctx, 'Each gate starts from what the last one produced.', { p: lab(s(5) + 0.05, s(6) - 0.1, 0.6), width: 1300 });
    K.label(ctx, S, [0.36, 0.02, POS.entrance.at[2]], 'SessionStart: startup · clear · compact', { p: lab(T.hook + 1.2, s(7) - 0.1), dx: 90, dy: -150, size: 32, dot: COL.white, mono: true });
    cap(ctx, '“Without it, the skills are dead weight — present on disk but never invoked.”', { p: lab(s(7) + 0.2, dur - 0.95, 0.6), width: 1400, size: 46 });

    K.source(ctx, FRONT.src, { alpha: lab(0.4, s(2) + 0.2) });
    K.source(ctx, `${D.ex.acceptance.src}:86`, { alpha: lab(tRow + 0.6, T.matches) });
    K.source(ctx, D.ex.discoveryWhy.src, { alpha: lab(T.matches + 0.1, s(3) - 0.2) });
    K.source(ctx, D.srcTag('skills/*/SKILL.md'), { alpha: lab(s(3) + 0.1, s(4) + 2.5) });
    K.source(ctx, D.ex.hooksJson.src, { alpha: lab(T.hook + 1.2, s(7) - 0.1) });
    K.source(ctx, `${D.ex.deadWeight.src}:82`, { alpha: lab(s(7) + 0.2, dur - 0.5) });
    K.finish(ctx, t, { dur });
  },
};
