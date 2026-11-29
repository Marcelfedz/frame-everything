// superpowers · 04 inside — "The hook injects the 1% rule; brainstorming reads, asks, proposes and writes a design
// behind a hard gate; writing-plans writes test-first tasks; subagent-driven development gives each task to a fresh
// implementer under TDD and a fresh two-verdict reviewer, caps fixes at five rounds, keeps a ledger, and ends with a
// whole-branch review."
// From idea's wide corridor the camera drops to the session-start plate: hooks/hooks.json rises (matcher line lit),
// then using-superpowers, whose twin glides into the agent light; close on the 1% line. The request arrives, gate 1
// flares, the example exploration (code, one question, three approaches) folds into the design doc, a violet builder
// check scans it, the hard gate holds until a blue approval turns the bar green; the design lands on the rack. Gate 2:
// the plan unfolds into tasks, the real task template, the five steps lit in the opening. Gate 3 flicks green (asks
// first). Striking shot: the camera arcs round gate 4 while the task loop runs — brief into a fresh implementer, red
// then green test, the iron law, code written first cracks and sinks; a fresh reviewer, two verdict lamps, a failing
// review loops back (fix round 1/5), the ledger fills. Pull out: the final reviewer travels the whole branch.
import * as K from '/engine/gitkit.js';
import { D } from './_data.js';
import { corridor, shelf, rack, agentLight, subagentLight, stageDisplay, screen, requestTile, testTile, tileInk, artefactFace, pill, COL, POS, WIDE } from './_set.js';
import { V, layoutCode, rowOf, rowY, paintCode, cardHead, facePt, pulseOrb, shards, measureCtx } from './_inside-parts.js';
const { THREE, UI, PAL, FONTS } = K;

const GZ = POS.corridor.z, BAR = POS.gate.barY;
const stop = (i) => GZ[i] + 0.14;                         // where the agent waits in front of gate i
const FAR_NAMES = ['systematic-debugging', 'receiving-code-review', 'test-driven-development', 'dispatching-parallel-agents', 'executing-plans',
  'requesting-code-review', 'using-superpowers', 'verification-before-completion', 'writing-skills', 'diagnosing-superpowers'];
const FAR = { z: -6.0, xs: [-2.3, -1.9, -1.5, -1.1, -0.7, 0.7, 1.1, 1.5, 1.9, 2.3] };
const EX = D.ex;
const HG = EX.hardGate;
const USING7 = EX.usingRule.text.split('\n').slice(0, 7).join('\n');          // SKILL.md lines 10–16
const TASK14 = EX.taskTemplate.text.split('\n').slice(0, 14).join('\n');      // SKILL.md lines 95–108
const IRON = EX.tddIronLaw.text.split('\n');                                  // lines 31–45
const LEDGER_EX = [   // real formats (D.ledger), example fill-ins
  'Task 1: complete (commits 0c1d2e3..1a2b3c4, review clean)',
  'Ruling: keep todos in localStorage — the design names one device — a later sync needs a migration',
  'Task 2: fix round 1/5 (1 addressed, 0 open — empty title accepted; commits 1a2b3c4..5e6f7a8)',
  'Task 2: complete (commits 1a2b3c4..5e6f7a8, review clean)',
];
const TASKS_EX = ['Task 1: Todo list component', 'Task 2: Save to localStorage', 'Task 3: Survive a page reload'];
const HJ_AT = [-0.37, 0.66, 0.82], US_AT = [0.4, 0.64, 0.82], HG_AT = [-0.42, 0.86, 0.45];
const SIDE = [0.7, 0.0, 0.26];                                              // brainstorming's side cards, right of gate 1
const LOOP = { im: [-0.11, 0.9, GZ[3] + 0.02], rv: [0.16, 0.92, GZ[3] + 0.02], test: [-0.14, 0.69, GZ[3] + 0.04], code: [0.14, 0.69, GZ[3] + 0.04] };

let S, disp, far, C, R, A, hj, us, twin, req, ft, qc, ap = [], dd, sb, hg, bp, bpTrail, pl, tks = [], tt, chips = [], lg, im, rv, br, tTest, tCode, tBad, cracks, il, df, lamps = [], counter, frv;
const L = {};

const bez = (a, b, c, p) => a.clone().multiplyScalar((1 - p) * (1 - p)).addScaledVector(b, 2 * (1 - p) * p).addScaledVector(c, p * p);
const arc = (a, c, lift, p) => { const A0 = V(...a), C0 = V(...c), M = A0.clone().lerp(C0, 0.5); M.y += lift; return bez(A0, M, C0, p); };
function cap(ctx, text, o = {}) {
  const a = K.smooth(o.p ?? 1);
  if (a > 0) K.scrim(ctx, { x: 100, y: K.H - 110, w: Math.min(1400, (o.width ?? 1100) + 220), h: 240, alpha: a * 0.85 });
  K.caption(ctx, text, o);
}
const mono = (s, w = 500) => `${w} ${s}px ${FONTS.mono}`;
const sans = (s, w = 600) => `${w} ${s}px ${FONTS.sans}`;

// ── faces ───────────────────────────────────────────────────────────────────
function codeCard(path, lines, Lk, size = 30, m = 56) {
  return (o = {}) => (g, w, h) => {
    const y = cardHead(g, w, h, { path, lines, size, m, glow: o.glow ?? 0, tag: o.tag ?? '' });
    paintCode(g, m, y, w - 2 * m, h - y - 18, L[Lk], o);
  };
}
function ironFace(box) {
  return (g, w, h) => {
    const m = 60, y0 = cardHead(g, w, h, { path: EX.tddIronLaw.path, lines: 'lines 31–37', size: 30, m });
    g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    g.font = mono(34, 700); g.fillStyle = '#ffffff'; g.fillText(IRON[0], m, y0 + 46);
    g.font = mono(28, 400); g.fillStyle = PAL.faint; g.fillText(IRON[2], m, y0 + 100);
    const bx = m, by = y0 + 118, bw = w - 2 * m, bh = 104;
    UI.rrect(g, bx, by, bw, bh, 14); g.fillStyle = `rgba(238,243,248,${0.06 + 0.1 * box})`; g.fill();
    g.strokeStyle = `rgba(238,243,248,${0.35 + 0.6 * box})`; g.lineWidth = 3 + 2 * box; g.stroke();
    let s = 46; g.font = mono(s, 800); while (g.measureText(IRON[3]).width > bw - 40 && s > 30) { s -= 1; g.font = mono(s, 800); }
    g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.fillText(IRON[3], bx + bw / 2, by + bh / 2 + s * 0.36); g.textAlign = 'left';
    g.font = mono(28, 400); g.fillStyle = PAL.faint; g.fillText(IRON[4], m, by + bh + 46);
    g.font = mono(36, 600); g.fillStyle = '#ffffff'; g.fillText(IRON[6], m, by + bh + 110);
  };
}
function ledgerFace(n) {
  const A = D.artefacts.find((a) => a.key === 'ledger');
  return (g, w, h) => {
    UI.glassFace(g, w, h, { r: 26, fill: 'rgba(9,12,17,1)' });
    const m = 42; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    g.font = sans(54, 700); g.fillStyle = PAL.text; g.fillText('ledger', m, 74);
    if (n > 0) pill(g, w - m, 32, 'example', { size: 26 });
    g.fillStyle = PAL.line; g.fillRect(m, 100, w - 2 * m, 3);
    g.font = mono(22, 500); g.fillStyle = PAL.dim; g.fillText(A.pattern, m, 140);
    let y = 186;
    g.font = mono(26, 700); g.fillStyle = '#ffffff'; g.fillText(D.ledger.first, m, y); y += 40;
    g.font = mono(26, 400);
    LEDGER_EX.slice(0, n).forEach((ln, i) => {
      g.fillStyle = i === n - 1 ? '#ffffff' : '#c3ccd5';
      UI.wrap(g, ln, w - 2 * m - 20).forEach((r, j) => { g.fillText((j ? '  ' : '') + r, m, y); y += 33; });
      y += 5;
    });
  };
}
function lampFace(text, color, on) {
  return (g, w, h) => {
    UI.glassFace(g, w, h, { r: 22, fill: 'rgba(9,12,17,1)' });
    const cx = h * 0.5, r = h * 0.2;
    g.fillStyle = on ? color : '#2a3038'; g.beginPath(); g.arc(cx, h / 2, r, 0, Math.PI * 2); g.fill();
    if (on) { g.globalAlpha = 0.35; g.beginPath(); g.arc(cx, h / 2, r * 1.8, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1; }
    g.textAlign = 'left'; g.textBaseline = 'middle';
    let s = Math.round(h * 0.42); g.font = sans(s, 600); while (g.measureText(text).width > w - h - 30 && s > 20) { s -= 1; g.font = sans(s, 600); }
    g.fillStyle = on ? '#ffffff' : PAL.faint; g.fillText(text, h, h / 2 + 2);
  };
}
function smallCard(title, body) {
  return (g, w, h) => {
    UI.glassFace(g, w, h, { r: 24, fill: 'rgba(9,12,17,1)' });
    pill(g, w - 26, 22, 'example', { size: 26 });
    g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    if (title) { g.font = mono(30, 600); g.fillStyle = PAL.dim; g.fillText(title, 32, 52); }
    body(g, w, h);
  };
}

export default {
  async setup() {
    S = K.studio();
    const g = measureCtx();
    L.hooks = layoutCode(g, EX.hooksJson.text, 0.66 * 1600 - 112, 26, { numberFrom: 1, lh: 1.45 });
    L.using = layoutCode(g, USING7, 0.72 * 1600 - 112, 31, { numberFrom: 10, lh: 1.45 });
    L.gate = layoutCode(g, HG.text, 0.98 * 1600 - 112, 32, { numberFrom: 269, lh: 1.45 });
    L.task = layoutCode(g, TASK14, 0.9 * 1600 - 112, 28, { numberFrom: 95, lh: 1.42 });

    disp = stageDisplay(); S.root.add(disp);
    disp.paint((gg, w, h) => { const r = screen(gg, w, h, { title: 'claude — ~/my-app', tag: 'example' }); UI.terminal(gg, r.x, r.y, r.w, r.h, D.rushed, { size: 44 }); }, 'dim');
    disp.screenMat.color.setScalar(0.05);

    const sh = shelf(); S.root.add(sh);
    far = FAR_NAMES.map((n) => sh.byName(n));
    sh.cards.forEach((cd) => { if (!far.includes(cd)) cd.glow(1, 0); });

    C = corridor(); S.root.add(C);
    R = rack(); S.root.add(R);
    A = agentLight(); S.root.add(A);

    // the hook: hooks/hooks.json and using-superpowers rise from the plate
    hj = K.glass({ w: 0.66, h: 0.62, res: 1600, solid: true }); S.root.add(hj);
    L.hjFace = codeCard('hooks/hooks.json', 'lines 1–18', 'hooks', 30, 56);
    us = K.glass({ w: 0.72, h: 0.44, res: 1600, solid: true }); S.root.add(us);
    L.usFace = codeCard(EX.usingRule.path, 'lines 10–16', 'using', 30, 56);
    twin = K.glass({ w: 0.72, h: 0.44, res: 800, opacity: 0.2, draw: L.usFace({}) }); S.root.add(twin);

    req = requestTile("Let's make a react todo list", { h: 0.058 }); S.root.add(req);

    // brainstorming's example exploration (labelled example)
    ft = K.glass({ w: 0.38, h: 0.3, res: 1400, solid: true, draw: smallCard('my-app/', (gg, w, h) => UI.fileTree(gg, 34, 92, w - 60, h - 100, ['src/App.tsx', 'src/main.tsx', 'package.json'], { size: 34 })) }); S.root.add(ft);
    qc = K.glass({ w: 0.46, h: 0.17, res: 1400, solid: true, draw: smallCard('', (gg, w, h) => { gg.font = sans(62, 600); gg.fillStyle = '#ffffff'; gg.fillText('Why do you want it?', 34, h * 0.68); }) }); S.root.add(qc);
    ap = ['A', 'B', 'C'].map((letter, i) => {
      const draw = (rec) => smallCard('', (gg, w, h) => {
        gg.font = sans(120, 700); gg.fillStyle = '#ffffff'; gg.fillText(letter, 34, 178);
        gg.globalAlpha = 0.45; gg.fillStyle = PAL.dim; [0.8, 0.6, 0.7].forEach((f, j) => { UI.rrect(gg, 34, 214 + j * 30, (w - 68) * f, 12, 6); gg.fill(); }); gg.globalAlpha = 1;
        if (rec) { gg.font = sans(30, 700); const tw = gg.measureText('recommended').width + 30; UI.rrect(gg, w - 30 - tw, h - 66, tw, 44, 22); gg.fillStyle = 'rgba(63,209,122,0.18)'; gg.fill(); gg.strokeStyle = COL.green; gg.lineWidth = 3; gg.stroke(); gg.fillStyle = COL.green; gg.textAlign = 'center'; gg.fillText('recommended', w - 30 - tw / 2, h - 33); gg.textAlign = 'left'; }
      });
      const c = K.glass({ w: 0.26, h: 0.24, res: 1400, solid: true, draw: draw(false) }); c.userData.draw = draw; S.root.add(c); return c;
    });
    dd = K.glass({ w: 0.6, h: 0.4, res: 1400, solid: true, draw: artefactFace('design') }); S.root.add(dd);
    sb = subagentLight(); S.root.add(sb);
    hg = K.glass({ w: 0.98, h: 0.31, res: 1600, solid: true }); S.root.add(hg);
    L.hgFace = codeCard(HG.path, 'lines 269–283', 'gate', 30, 56);
    bp = pulseOrb(COL.blue, 0.022); S.root.add(bp);
    bpTrail = K.beam(COL.blue, 0.004); S.root.add(bpTrail);

    // writing-plans
    pl = K.glass({ w: 0.6, h: 0.4, res: 1400, solid: true, draw: artefactFace('plan') }); S.root.add(pl);
    tks = TASKS_EX.map((name) => {
      const c = K.glass({ w: 0.62, h: 0.085, res: 1600, solid: true, draw: (gg, w, h) => {
        UI.glassFace(gg, w, h, { r: 18, fill: 'rgba(9,12,17,1)' });
        gg.font = mono(44, 600); gg.fillStyle = '#ffffff'; gg.textAlign = 'left'; gg.textBaseline = 'middle'; gg.fillText(name, 30, h / 2 + 2);
        pill(gg, w - 20, (h - 30 * 1.45) / 2, 'example', { size: 30 });
      } });
      S.root.add(c); return c;
    });
    tt = K.glass({ w: 0.9, h: 0.5, res: 1600, solid: true }); S.root.add(tt);
    L.ttFace = codeCard(EX.taskTemplate.path, 'lines 95–108', 'task', 28, 56);
    tt.repaint(L.ttFace({}), 'tt');
    chips = D.planSteps.map((txt) => { const c = K.tile({ text: txt, h: 0.042, size: 64, color: 'rgba(14,18,24,0.94)', ink: PAL.dim }); S.root.add(c); return c; });

    // subagent-driven-development: the loop in gate 4
    lg = R.card('ledger');
    im = subagentLight(); S.root.add(im);
    rv = subagentLight(); S.root.add(rv);
    br = K.glass({ w: 0.28, h: 0.16, res: 1400, solid: true, draw: (gg, w, h) => {
      UI.glassFace(gg, w, h, { r: 18, fill: 'rgba(9,12,17,1)' });
      gg.font = mono(34, 600); gg.fillStyle = '#ffffff'; gg.textAlign = 'left'; gg.textBaseline = 'alphabetic'; gg.fillText('task-<N>-brief.md', 26, 56);
      gg.globalAlpha = 0.45; gg.fillStyle = PAL.dim; [0.8, 0.55, 0.7].forEach((f, j) => { UI.rrect(gg, 26, 92 + j * 30, (w - 52) * f, 11, 5); gg.fill(); }); gg.globalAlpha = 1;
    } }); S.root.add(br);
    tTest = testTile('test', { h: 0.06 }); S.root.add(tTest);
    tCode = K.tile({ text: 'code', h: 0.06, color: 'rgba(18,24,32,0.92)', ink: PAL.text }); S.root.add(tCode);
    tBad = K.tile({ text: 'code', h: 0.06, color: 'rgba(46,14,13,0.92)', ink: COL.red }); tBad.rim(COL.red, 0.5); S.root.add(tBad);
    cracks = shards(COL.red, tBad.userData.w, 0.06, { n: 10, seed: 9 }); S.root.add(cracks);
    il = K.glass({ w: 0.78, h: 0.33, res: 1600, solid: true, draw: ironFace(0) }); S.root.add(il);
    df = K.glass({ w: 0.34, h: 0.22, res: 1400, solid: true }); S.root.add(df);
    lamps = [0, 1].map(() => { const c = K.glass({ w: 0.46, h: 0.085, res: 1600, solid: true }); S.root.add(c); return c; });
    counter = K.tile({ text: 'fix round 1/5', h: 0.055, size: 64, color: 'rgba(14,18,24,0.94)', ink: PAL.text }); S.root.add(counter);
    frv = subagentLight({ halo: 9 }); frv.scale.setScalar(1.8); S.root.add(frv);
  },

  draw(ctx, t, env) {
    const c = K.cues(env), dur = env.dur, s = (i) => c.s(i), w = (x, n = 1) => c.word(x, n);
    const T = {
      startup: w('startup') ?? s(1) + 0.15, clear: w('clear') ?? s(1) + 1.1, using: w('using-superpowers') ?? s(1) + 3.7, context: w('context') ?? s(1) + 5.9,
      percent: w('percent') ?? s(2) + 1.8, brain: w('brainstorming') ?? s(3) + 1.4, fires: w('fires') ?? s(3) + 2.2,
      code: w('code') ?? s(4) + 0.7, question: w('question') ?? s(4) + 1.8, approaches: w('approaches') ?? s(4) + 4.8, rec: w('recommendation') ?? s(4) + 5.8,
      design: w('design') ?? s(5) + 0.9, sub: w('subagent') ?? s(5) + 3.2, builder: w('builder') ?? s(5) + 4.4, approve: w('approve') ?? s(6) + 1.5,
      wplans: w('writing-plans') ?? s(7) + 1.1, plan: w('plan') ?? s(8) + 0.2, small: w('small') ?? s(8) + 1.3, exact: w('exact') ?? s(8) + 2.8,
      failing: w('failing') ?? s(9) + 2.2, fail: w('fail') ?? s(9) + 3.4, code2: w('code', 2) ?? s(9) + 4.2, pass: w('pass') ?? s(9) + 5.0, commit: w('commit', 2) ?? s(9) + 5.3,
      sdd: w('subagent-driven-development') ?? s(10) + 0.3, fresh: w('fresh', 2) ?? s(11) + 1.0, brief: w('brief') ?? s(11) + 3.2,
      iron: w('iron') ?? s(12) + 1.7, prod: w('production') ?? s(12) + 4.4, deleted: w('deleted') ?? s(13) + 1.8,
      diff: w('diff') ?? s(14) + 1.8, spec: w('spec') ?? s(14) + 4.3, built: w('built', 2) ?? s(14) + 5.4, fixes: w('fixes') ?? s(15) + 1.2,
      five: w('five') ?? s(15) + 1.6, ledger: w('ledger') ?? s(15) + 4.5, reviewer: w('reviewer') ?? s(16) + 1.8,
    };
    const ep = (a, d, f) => K.ep(t, a, d, f), io = K.ease.inOut;

    // ── camera (first: some objects are placed relative to it) ──
    const orb = (a, d, y) => [Math.sin(a) * d, y, GZ[3] + Math.cos(a) * d];
    const RS = POS.rack.slots[2], RN = [Math.sin(POS.rack.ry), 0, Math.cos(POS.rack.ry)];
    const keys = [
      { t: 0, ...WIDE },
      { t: T.startup + 0.4, pos: [0.0, 1.06, 2.5], look: [-0.15, 0.55, 0.72], fov: 36, blur: 0.8, focus: HJ_AT },
      { t: T.clear + 0.6, pos: [-0.27, 0.8, 1.98], look: [-0.34, 0.63, HJ_AT[2]], fov: 34, blur: 0.3, focus: HJ_AT },
      { t: T.using - 0.2, pos: [-0.25, 0.81, 1.95], look: [-0.33, 0.63, HJ_AT[2]], fov: 34, blur: 0.3, focus: HJ_AT, ease: 'smooth' },
      { t: T.context - 0.3, pos: [0.42, 0.86, 2.05], look: [0.22, 0.62, 0.82], fov: 34, blur: 0.5, focus: US_AT },
      { t: s(2) + 0.7, pos: [0.17, 0.74, 2.12], look: [0.17, 0.7, 0.82], fov: 34, blur: 0.3, focus: US_AT },
      { t: s(3) - 0.3, pos: [0.17, 0.75, 2.07], look: [0.17, 0.7, 0.82], fov: 34, blur: 0.3, focus: US_AT, ease: 'smooth' },
      { t: s(3) + 1.3, pos: [1.02, 0.95, 1.9], look: [0.36, 0.66, -0.02], fov: 36, blur: 0.75, focus: [0.4, 0.66, 0.15] },
      { t: s(5) + 4.6, pos: [1.06, 0.97, 1.84], look: [0.4, 0.66, 0.0], fov: 36, blur: 0.7, focus: [0.6, 0.7, 0.2], ease: 'smooth' },
      { t: s(6) + 0.5, pos: [-0.22, 0.88, 1.72], look: [-0.39, 0.8, HG_AT[2]], fov: 34, blur: 0.25, focus: HG_AT },
      { t: T.wplans + 0.7, pos: [-0.2, 0.89, 1.68], look: [-0.38, 0.8, HG_AT[2]], fov: 34, blur: 0.25, focus: HG_AT, ease: 'smooth' },
      { t: s(8) - 0.2, pos: [0.85, 1.28, 2.35], look: [0.45, 0.62, -0.75], fov: 38, blur: 0.7, focus: [0.9, 0.6, -0.9] },
      { t: T.small, pos: [1.05, 0.9, -0.2], look: [0.1, 0.8, -0.6], fov: 36, blur: 0.5, focus: [0, 0.8, -0.55] },
      { t: T.exact + 0.6, pos: [1.0, 0.86, -0.25], look: [0.02, 0.77, -0.52], fov: 34, blur: 0.15, focus: [0, 0.78, -0.48] },
      { t: s(9) + 0.2, pos: [0.98, 0.87, -0.26], look: [0.01, 0.77, -0.52], fov: 34, blur: 0.15, focus: [0, 0.78, -0.48], ease: 'smooth' },
      { t: T.failing - 0.1, pos: [0.58, 0.86, -0.12], look: [0.02, 0.8, -1.07], fov: 36, blur: 0.35, focus: [0, 0.8, -1.07] },
      { t: T.commit + 0.1, pos: [0.6, 0.87, -0.08], look: [0.03, 0.8, -1.07], fov: 36, blur: 0.35, focus: [0, 0.8, -1.07], ease: 'smooth' },
      { t: s(10) + 1.0, pos: [1.85, 1.45, 0.55], look: [0.15, 0.6, -2.4], fov: 40, blur: 0.7, focus: [0.4, 0.6, -2.0] },
      { t: s(10) + 2.0, pos: [1.8, 1.42, 0.45], look: [0.12, 0.6, -2.45], fov: 40, blur: 0.7, focus: [0.4, 0.6, -2.0], ease: 'smooth' },
      { t: s(11) + 0.6, pos: orb(0.86, 1.4, 1.02), look: [0.0, 0.78, GZ[3] + 0.02], fov: 36, blur: 0.6, focus: [0, 0.8, GZ[3]] },
      { t: s(12) + 0.6, pos: orb(0.74, 1.3, 1.0), look: [-0.04, 0.76, GZ[3] + 0.02], fov: 36, blur: 0.55, focus: [0, 0.75, GZ[3]], ease: 'smooth' },
      { t: T.iron + 0.4, pos: orb(0.6, 1.18, 1.0), look: [-0.4, 0.8, GZ[3] + 0.3], fov: 36, blur: 0.35, focus: [-0.62, 0.86, GZ[3] + 0.45] },
      { t: s(13) + 0.3, pos: orb(0.6, 1.2, 1.01), look: [-0.39, 0.8, GZ[3] + 0.3], fov: 36, blur: 0.35, focus: [-0.62, 0.86, GZ[3] + 0.45], ease: 'smooth' },
      { t: T.deleted - 0.4, pos: orb(0.6, 1.2, 1.02), look: [-0.04, 0.74, GZ[3] + 0.05], fov: 36, blur: 0.45, focus: [0, 0.7, GZ[3]] },
      { t: s(14) + 1.0, pos: orb(0.62, 1.3, 1.06), look: [-0.14, 0.8, GZ[3] + 0.15], fov: 36, blur: 0.5, focus: [-0.1, 0.8, GZ[3] + 0.1] },
      { t: T.ledger - 1.3, pos: orb(0.6, 1.3, 1.08), look: [-0.22, 0.8, GZ[3] + 0.22], fov: 36, blur: 0.5, focus: [-0.1, 0.8, GZ[3] + 0.1], ease: 'smooth' },
      { t: T.ledger - 0.05, pos: [RS[0] + RN[0] * 1.62, 1.08, RS[2] + RN[2] * 1.62], look: [RS[0], 1.0, RS[2]], fov: 34, blur: 0.3, focus: [RS[0], 1.0, RS[2]] },
      { t: s(16) + 0.1, pos: [RS[0] + RN[0] * 1.7, 1.1, RS[2] + RN[2] * 1.7], look: [RS[0], 0.99, RS[2]], fov: 34, blur: 0.3, focus: [RS[0], 1.0, RS[2]], ease: 'smooth' },
      { t: s(16) + 2.7, ...WIDE, ease: 'smooth' },
      { t: dur, ...WIDE, pos: [WIDE.pos[0] + 0.05, WIDE.pos[1] + 0.03, WIDE.pos[2] + 0.08] },
    ];
    S.cam(t, keys);
    S.scene.updateMatrixWorld(true);
    const cam = S.camera.position;

    // ── idea's far row sinks away; the display stays dark ──
    far.forEach((cd, j) => {
      const sink = ep(0.8 + j * 0.05, 1.4, io);
      cd.position.set(FAR.xs[j], K.lerp(0.62, -0.4, sink), FAR.z); cd.rotation.set(0, 0, 0);
      cd.glow(0.3, sink < 1 ? 1 : 0);
    });

    // ── gates ──
    const passT = [s(7) + 0.3, T.commit + 0.5, null, T.reviewer + 1.75, null];
    passT[2] = s(10) + 0.25;
    const flare = [T.brain, T.wplans, -9, T.sdd, -9];
    C.gates.forEach((gt, i) => {
      gt.build(1); gt.lintelShow(1); gt.lintel.scale.set(1, 1, 1);
      gt.hold(1 + (i === 0 ? 0.6 * Math.sin(Math.PI * K.prog(t, s(6) + 0.2, 1.2)) + 0.5 * Math.sin(Math.PI * K.prog(t, s(6) + 1.5, 1.0)) : 0));
      gt.pass(passT[i] != null ? ep(passT[i], i === 2 ? 0.7 : 1.1) : 0);
      gt.lit(1 + 0.9 * Math.sin(Math.PI * K.prog(t, flare[i] - 0.1, 0.9)));
    });
    C.entrance.show(1); C.entrance.lit(1 - 0.5 * ep(s(3), 1.5), COL.white);
    const acc = S.lights.accent;   // idea hands over a white accent above the plate
    acc.color.set(COL.white); acc.position.set(0, 0.5, 1.3); acc.intensity = 0.9 * (1 - ep(s(3), 1.5));
    R.show(1);

    // ── the agent light ──
    {
      let z = POS.entrance.at[2];
      z = K.lerp(z, stop(0), ep(T.brain - 0.6, 1.2, io));
      z = K.lerp(z, stop(1), ep(s(7) + 1.2, 1.6, io));
      z = K.lerp(z, stop(3), ep(s(10) - 0.05, 2.1, io));
      z = K.lerp(z, stop(4), ep(T.reviewer + 2.3, 0.9, io));
      A.along(z, Math.sin(t * 1.7) * 0.005);
      A.show(1);
      A.pulse(0.35 * ep(T.context, 0.4) + 0.9 * Math.sin(Math.PI * K.prog(t, T.context, 0.9)));
    }

    // ── the hook: hooks.json rises (matcher lit), then using-superpowers; its twin goes into the agent light ──
    const sinkHook = ep(s(3) - 0.5, 1.0, io);
    {
      const up = ep(T.startup - 0.1, 0.9, K.ease.out);
      const hjSink = Math.max(sinkHook, ep(T.context - 0.4, 1.0, io));
      hj.position.set(HJ_AT[0], K.lerp(-0.32, HJ_AT[1], up) - 0.95 * hjSink, HJ_AT[2]);
      const hl = ep(T.clear - 0.2, 0.4);
      hj.repaint(L.hjFace({ hl: [4], hlK: hl, dim: hl * 0.75 }), `hj${Math.round(hl * 8)}`);
      hj.glow(K.lerp(1, 0.45, ep(T.using, 0.8)), up > 0.02 && hjSink < 0.99 ? 1 : 0);
      K.faceCamera(hj, S.camera, 1);
    }
    {
      const up = ep(T.using - 0.15, 0.9, K.ease.out);
      us.position.set(US_AT[0], K.lerp(-0.25, US_AT[1], up) - 0.9 * sinkHook, US_AT[2]);
      const hl = ep(s(2) + 0.2, 0.5);
      us.repaint(L.usFace({ hl: [1], hlK: hl, dim: hl * 0.8 }), `us${Math.round(hl * 8)}`);
      us.glow(1 + 0.3 * Math.sin(Math.PI * K.prog(t, T.context - 0.5, 1.0)), up > 0.02 && sinkHook < 0.99 ? 1 : 0);
      K.faceCamera(us, S.camera, 1);
      const tw = ep(T.context - 0.55, 0.75, io);
      const p = arc(US_AT, [0, POS.agent.y, POS.entrance.at[2]], 0.08, tw);
      twin.position.copy(p); twin.rotation.y = us.rotation.y; twin.scale.setScalar(K.lerp(1, 0.04, tw));
      twin.glow(1.6, tw > 0 && tw < 1 ? 0.85 * (1 - tw * 0.4) : 0);
    }

    // ── the request; gate 1 flares; the example exploration beside gate 1 ──
    {
      const inP = ep(s(3) + 0.1, 1.0, io), out = ep(T.fires + 0.2, 0.7, io);
      req.position.set(K.lerp(1.3, 0.0, inP), 0.3, K.lerp(0.9, 0.5, inP) - 0.3 * out);
      req.rotation.set(-0.2, 0, 0); K.faceCamera(req, S.camera, 1);
      req.glow(1.1, K.smooth(inP * 2) * (1 - out));
    }
    const fold = ep(T.design - 0.35, 0.75, io);
    {
      const a = ep(T.code - 0.1, 0.5, K.ease.out), away = ep(T.question - 0.2, 0.6, io);
      ft.position.set(SIDE[0] - 0.05, 0.66 + 0.05 * (1 - a), SIDE[2] - 0.25 * away);
      ft.glow(K.lerp(1, 0.45, away), a > 0.02 && fold < 0.6 ? 1 : 0); K.faceCamera(ft, S.camera, 1);
      ft.scale.setScalar(K.lerp(1, 0.75, away));
      ft.position.x += 0.28 * away;
      const q = ep(T.question - 0.05, 0.5, K.ease.out), qOut = ep(T.approaches - 0.35, 0.5, io);
      qc.position.set(SIDE[0], 0.84 + 0.04 * (1 - q), SIDE[2] + 0.05);
      qc.glow(1, q > 0.02 && qOut < 0.6 ? 1 : 0); K.faceCamera(qc, S.camera, 1);
      ap.forEach((card, i) => {
        const f = ep(T.approaches - 0.1 + i * 0.12, 0.6, K.ease.out);
        const x = SIDE[0] + (i - 1) * 0.29 * f, y = 0.76;
        const p = V(x, y, SIDE[2] + 0.02 + Math.abs(i - 1) * -0.03).lerp(V(SIDE[0] + 0.02, 0.72, SIDE[2]), fold);
        card.position.copy(p); card.scale.setScalar(K.lerp(1, 0.4, fold));
        const rec = i === 0 && t >= T.rec;
        card.repaint(card.userData.draw(rec), rec ? 'rec' : 'plain');
        card.glow(1 + (i === 0 ? 0.35 * Math.sin(Math.PI * K.prog(t, T.rec, 0.8)) : 0), f > 0.02 && fold < 0.85 ? 1 : 0);
        K.faceCamera(card, S.camera, 1);
      });
    }

    // ── the design doc: forms from the approaches, builder check, then flies to rack slot 0 ──
    const ddFly = ep(s(7) + 0.75, 1.15, io);
    {
      const a = ep(T.design - 0.05, 0.6, K.ease.back);
      const home = V(SIDE[0] + 0.02, 0.72, SIDE[2]);
      const slot = R.slot(0);
      dd.position.copy(bez(home, home.clone().lerp(slot, 0.5).add(V(0, 0.35, 0)), slot, ddFly));
      dd.scale.setScalar(K.lerp(0.4, 1, a));
      K.faceCamera(dd, S.camera, 1); dd.rotation.y = K.lerp(dd.rotation.y, POS.rack.ry, ddFly);
      const seated = ddFly >= 1;
      dd.glow(1 + 0.6 * Math.sin(Math.PI * K.prog(t, T.design - 0.05, 0.7)), a > 0.02 && !seated ? 1 : 0);
      R.reveal(0, seated ? 1 : 0);
      // the builder check: a violet light scans the card top to bottom
      const scan = ep(T.sub + 0.15, 1.6, io), sa = ep(T.sub - 0.1, 0.4) * (1 - ep(T.builder + 0.6, 0.5));
      dd.updateMatrixWorld(true);
      const pt = dd.localToWorld(V(0.22 * Math.cos(scan * Math.PI * 3), K.lerp(0.17, -0.17, scan), 0.045));
      sb.place(pt); sb.show(sa); sb.pulse(0.4 + 0.3 * Math.sin(t * 9));
      dd.body.emissive.set(COL.violet); dd.body.emissiveIntensity = 0.5 * sa;
    }

    // ── the hard gate card; the blue approval; the last two lines on "writing-plans" ──
    {
      const a = ep(s(6) - 0.15, 0.6, K.ease.out), out = ep(s(8) - 0.6, 0.6, io);
      hg.position.set(HG_AT[0], HG_AT[1] + 0.04 * (1 - a), HG_AT[2] - 0.25 * out);
      const sc = ep(s(7) + 0.2, 1.1, io) * 8;
      const hl = ep(T.wplans - 0.15, 0.4);
      hg.repaint(L.hgFace({ scroll: sc, hl: [12, 13], hlK: hl, dim: hl * 0.7 }), `hg${Math.round(sc * 10)}|${Math.round(hl * 8)}`);
      hg.glow(1, a > 0.02 && out < 0.98 ? 1 : 0); K.faceCamera(hg, S.camera, 1);
      if (out > 0) hg.position.y -= 0.9 * out;
    }
    // blue approval pulses (your input): gate 1 (approval), gate 2 (choose how to run), gate 3 (worktree consent)
    {
      const shots = [[s(7) - 0.05, 0], [T.commit - 0.15, 1], [s(10) - 0.15, 2]];
      let shown = false;
      shots.forEach(([t0, gi]) => {
        const p = K.prog(t, t0, gi === 0 ? 0.55 : 0.4);
        if (p <= 0 || p >= 1 || shown) return;
        shown = true;
        const fwd = S.camera.getWorldDirection(V(0, 0, 0)), right = fwd.clone().cross(V(0, 1, 0)).normalize();
        const from = cam.clone().addScaledVector(fwd, 0.7).addScaledVector(right, 0.22).add(V(0, -0.16, 0)), to = C.gates[gi].center();
        const e = K.ease.inOut(p), head = from.clone().lerp(to, e), tail = from.clone().lerp(to, Math.max(0, e - 0.3));
        bp.place([head.x, head.y, head.z]); bp.show(1); bp.pulse(0.5);
        bpTrail.set([tail.x, tail.y, tail.z], [head.x, head.y, head.z], 1, 0.7);
      });
      if (!shown) { bp.show(0); bpTrail.visible = false; }
    }

    // ── writing-plans: the plan unfolds into tasks; one task opens as the real template; five steps in gate 2 ──
    const plFly = ep(s(9) + 0.15, 1.1, io);
    {
      const a = ep(T.plan - 0.1, 0.6, K.ease.back), unf = ep(T.small - 0.1, 0.8, io);
      const home = V(-0.02, K.lerp(0.8, 1.02, unf), -0.62), slot = R.slot(1);
      pl.position.copy(bez(home, home.clone().lerp(slot, 0.5).add(V(0, 0.4, 0)), slot, plFly));
      pl.scale.setScalar(K.lerp(0.4, 1, a) * K.lerp(1, 0.62, unf * (1 - plFly)));
      K.faceCamera(pl, S.camera, 1); pl.rotation.y = K.lerp(pl.rotation.y, POS.rack.ry, plFly);
      const seated = plFly >= 1;
      const hideRead = ep(T.exact - 0.1, 0.4);
      pl.glow(K.lerp(1, 0.35, hideRead), a > 0.02 && !seated ? 1 : 0);
      R.reveal(1, seated ? 1 : 0); R.lit(1, seated ? 1 - 0.4 * ep(T.commit + 3, 1) : 0);
      R.lit(0, ddFly >= 1 ? 0.6 : 0);
      tks.forEach((tk, i) => {
        const f = ep(T.small - 0.05 + i * 0.12, 0.6, K.ease.out), gone = ep(s(9) + 0.0, 0.5, io);
        tk.position.set(-0.02, 0.86 - i * 0.105 - 0.04 * (1 - f), -0.6 + 0.01 * i);
        const isOpen = i === 1 && t >= T.exact - 0.15;
        tk.glow(K.lerp(1, 0.35, hideRead), f > 0.02 && !isOpen && gone < 0.6 ? 1 : 0);
        K.faceCamera(tk, S.camera, 1);
      });
      // the middle task opens as the template
      const op = ep(T.exact - 0.15, 0.75, io), aside = 0, go = ep(s(9) + 0.05, 0.7, io);
      const from = V(-0.02, 0.755, -0.59), front = V(0.0, 0.78, -0.48), side = V(-0.62, 0.86, -0.75);
      tt.position.copy(from.clone().lerp(front, op).lerp(side, aside)); tt.position.y -= 0.9 * go;
      tt.scale.setScalar(K.lerp(0.56 / 0.9, 1, op) * K.lerp(1, 0.62, aside));
      tt.glow(1 + 0.5 * Math.sin(Math.PI * K.prog(t, T.exact - 0.15, 0.6)) - 0.35 * aside, op > 0.01 && go < 0.98 ? 1 : 0);
      K.faceCamera(tt, S.camera, 1);
      // the five steps light in sequence inside gate 2's opening
      const tOn = [T.failing, T.fail, T.code2, T.pass, T.commit], cols = [COL.red, COL.red, COL.white, COL.green, COL.green];
      const fills = ['rgba(50,14,14,0.94)', 'rgba(50,14,14,0.94)', 'rgba(30,36,44,0.94)', 'rgba(12,40,24,0.94)', 'rgba(12,40,24,0.94)'];
      const show = ep(s(9) + 0.3, 0.6) * (1 - ep(T.commit + 0.15, 0.45));
      chips.forEach((ch, i) => {
        const on = t >= tOn[i] - 0.05;
        tileInk(ch, D.planSteps[i], on ? { ink: cols[i], color: fills[i] } : { ink: PAL.dim, color: 'rgba(14,18,24,0.94)' });
        ch.rim(cols[i], on ? 0.5 + 0.8 * Math.exp(-(t - tOn[i]) * 3) : 0);
        ch.position.set(0, 0.97 - i * 0.075, GZ[1] + 0.03 + 0.04 * (1 - K.ease.out(K.clamp(show * 2 - i * 0.15))));
        ch.rotation.set(0, 0, 0); K.faceCamera(ch, S.camera, 0.25);
        ch.glow(on ? 1.15 : 0.8, show);
      });
    }

    // ── subagent-driven-development: the ledger, the implementer, TDD, the iron law, deletion ──
    {
      const tl = [T.ledger, T.ledger + 0.3, T.ledger + 0.6, T.ledger + 0.9];
      const nL = tl.filter((x) => t >= x).length;
      lg.repaint(ledgerFace(nL), `lg${nL}`);
      R.reveal(2, ep(s(10) + 0.9, 0.7)); R.lit(2, t >= s(10) + 1.5 ? 0.6 : 0);
      R.reveal(1, plFly >= 1 ? 1 : 0); R.lit(1, plFly >= 1 ? 0.6 : 0);
      const nC = [T.built + 0.3, T.ledger + 0.95, s(16) + 1.6, s(16) + 2.8].filter((x) => t >= x).length;
      R.reveal(3, nC > 0 ? ep(T.built + 0.3, 0.6) : 0); R.commits(Math.max(1, nC)); R.lit(3, nC > 0 ? 0.6 + 0.6 * Math.exp(-Math.max(0, t - (T.ledger + 0.95)) * 3) * (nC > 1 ? 1 : 0) : 0);
      // lift the ledger out of its slot while it fills, then settle back
      const up = ep(T.ledger - 0.8, 0.7, io) * (1 - ep(s(16) + 0.5, 0.9, io));
      const sl = R.slot(2);
      lg.position.set(sl.x, sl.y + 0.45 * up, sl.z + 0.08 * up);
      lg.scale.setScalar(1 + 0.3 * up);
      lg.rotation.y = POS.rack.ry; K.faceCamera(lg, S.camera, up);
      const flash = Math.max(...tl.map((x) => Math.exp(-Math.pow((t - x - 0.15) * 4, 2))));
      if (up > 0) lg.glow(1 + 0.3 * flash, 1);
    }
    {
      // implementer: appears on "fresh subagent", takes the brief, works, comes back for the fix round
      const a = Math.max(ep(T.fresh - 0.05, 0.5) * (1 - ep(s(14) - 0.3, 0.5)), ep(T.fixes - 0.6, 0.4) * (1 - ep(T.ledger - 0.6, 0.5)));
      im.place(LOOP.im); im.position.y += Math.sin(t * 2.1) * 0.008; im.show(a);
      im.pulse(0.3 + 0.9 * Math.sin(Math.PI * K.prog(t, T.brief, 0.7)));
      const bIn = ep(T.brief - 0.75, 0.8, io), bA = ep(T.brief - 0.95, 0.3) * (bIn < 1 ? 1 : 0);
      const bp0 = [0.02, BAR + 0.12, stop(3) + 0.12];
      br.position.copy(arc(bp0, LOOP.im, 0.12, bIn)); br.scale.setScalar(K.lerp(1, 0.08, K.smooth((bIn - 0.5) * 2)));
      br.glow(1.1, bA > 0.02 ? 1 : 0); K.faceCamera(br, S.camera, 1);
      // TDD: the test (red), the code, the test passes; cleared before the bad tile
      const tA = ep(s(12) + 0.35, 0.45, K.ease.back), clear = ep(s(13) - 0.35, 0.4, io);
      tTest.position.set(LOOP.test[0], LOOP.test[1] + 0.05 * (1 - tA), LOOP.test[2]);
      tTest.state(ep(s(12) + 2.0, 0.35)); tTest.glow(1, tA > 0.02 && clear < 0.99 ? 1 - clear : 0);
      const cA = ep(s(12) + 1.3, 0.45, K.ease.back);
      tCode.position.set(LOOP.code[0], LOOP.code[1] + 0.05 * (1 - cA), LOOP.code[2]);
      tCode.glow(1.1, cA > 0.02 && clear < 0.99 ? 1 - clear : 0);
      [tTest, tCode].forEach((x) => K.faceCamera(x, S.camera, 1));
      // code written before its test: slips in, then cracks on "deleted"
      const bA2 = ep(s(13) + 0.1, 0.5, K.ease.out), crack = K.prog(t, T.deleted, 1.3);
      tBad.position.set(0.0, LOOP.code[1] + 0.06 * (1 - bA2), LOOP.code[2]);
      K.faceCamera(tBad, S.camera, 1);
      tBad.rim(COL.red, 0.5 + 0.8 * Math.sin(Math.PI * K.prog(t, T.deleted - 0.5, 0.5)));
      tBad.glow(1.1, bA2 > 0.02 && crack <= 0 ? 1 : 0);
      cracks.set(crack, [tBad.position.x, tBad.position.y, tBad.position.z], tBad.rotation.y);
      // the iron law card
      const iA = ep(T.iron - 0.15, 0.6, K.ease.out), iOut = ep(s(13) + 0.6, 0.6, io);
      il.position.set(-0.62, 0.86 + 0.04 * (1 - iA) - 0.9 * iOut, GZ[3] + 0.45);
      const box = ep(T.prod - 0.35, 0.5);
      il.repaint(ironFace(box), `il${Math.round(box * 8)}`);
      il.glow(1 + 0.25 * Math.sin(Math.PI * K.prog(t, T.prod - 0.3, 1.2)), iA > 0.02 && iOut < 0.98 ? 1 : 0); K.faceCamera(il, S.camera, 1);
    }
    {
      // the task reviewer: a second fresh subagent over the diff; two verdict lamps; a failing review loops back
      const rA = ep(s(14) + 0.05, 0.5) * (1 - ep(s(16) + 0.2, 0.5));
      const sweep = ep(T.diff - 0.4, 1.4, io), reSweep = ep(T.ledger - 1.4, 0.9, io);
      const dfHome = V(0.02, 0.72, GZ[3] + 0.06);
      const loop = Math.sin(Math.PI * ep(T.fixes - 0.2, 1.4, io));               // the diff goes back to the implementer and returns
      const dfp = dfHome.clone().lerp(V(...LOOP.im).add(V(0.0, -0.06, 0.02)), loop);
      df.position.copy(dfp); df.scale.setScalar(K.lerp(1, 0.55, loop)); K.faceCamera(df, S.camera, 1);
      const second = t >= s(15) - 0.15;
      df.repaint((g, w, h) => {
        UI.glassFace(g, w, h, { r: 20, fill: 'rgba(9,12,17,1)' });
        pill(g, w - 22, 20, 'example', { size: 24 });
        g.font = mono(28, 600); g.fillStyle = PAL.dim; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillText(second ? 'task 2 · diff' : 'task 1 · diff', 26, 46);
        const r = K.rnd(second ? 21 : 12);
        for (let i = 0; i < 6; i++) { const add = r() > 0.3; g.fillStyle = add ? 'rgba(200,214,226,0.75)' : 'rgba(140,150,160,0.5)'; g.font = mono(26, 700); g.fillText(add ? '+' : '−', 26, 96 + i * 34); UI.rrect(g, 58, 84 + i * 34, (w - 90) * (0.35 + r() * 0.6), 12, 6); g.fill(); }
      }, second ? 'df2' : 'df1');
      df.glow(1, ep(T.diff - 0.9, 0.5) > 0.02 && rA > 0.3 ? 1 : 0);
      const rx = K.lerp(dfHome.x - 0.2, dfHome.x + 0.2, sweep > 0 && sweep < 1 ? sweep : reSweep > 0 && reSweep < 1 ? reSweep : (t > T.diff ? 1 : 0));
      const sweeping = (sweep > 0 && sweep < 1) || (reSweep > 0 && reSweep < 1);
      const ry = sweeping ? 0.84 + 0.05 * Math.sin((sweep + reSweep) * Math.PI * 4) : K.lerp(0.84, 0.95, ep(T.diff + 1.0, 0.4));
      rv.place([rx, ry, GZ[3] + 0.12]); rv.show(rA); rv.pulse(0.4 + 0.3 * Math.sin(t * 8));
      // lamps
      const V1 = D.verdicts;
      const fixed = t >= T.ledger - 0.45;
      const on0 = second ? t >= s(15) + 0.05 : t >= T.spec - 0.05, on1 = second ? t >= s(15) + 0.25 : t >= T.built - 0.05;
      const l0 = !on0 ? ['Spec Compliance', COL.green, false] : second && !fixed ? [V1.spec[1], COL.red, true] : [V1.spec[0], COL.green, true];
      const l1 = !on1 ? ['Task quality:', COL.green, false] : second && !fixed ? [`Task quality: ${V1.quality[1]}`, COL.red, true] : [`Task quality: ${V1.quality[0]}`, COL.green, true];
      [l0, l1].forEach(([txt, col, on], i) => {
        const lp = lamps[i];
        lp.repaint(lampFace(txt, col, on), `${txt}|${on}`);
        lp.position.set(-0.4, 0.96 - i * 0.11, GZ[3] + 0.44);
        lp.glow(on ? 1.1 : 0.85, ep(T.diff + 0.2, 0.5) > 0.02 && rA > 0.3 ? 1 : 0); K.faceCamera(lp, S.camera, 1);
        lp.body.emissive.set(col); lp.body.emissiveIntensity = on ? 0.55 : 0;
      });
      const cA = ep(T.fixes - 0.05, 0.5, K.ease.back), cOut = ep(T.ledger - 0.4, 0.5);
      counter.position.set(-0.4, 0.96 - 0.23 + 0.03 * (1 - cA), GZ[3] + 0.44); K.faceCamera(counter, S.camera, 1);
      counter.rim(COL.white, 0.5 * (1 - cOut)); counter.glow(1.1, cA > 0.02 && cOut < 0.98 ? 1 : 0);
    }
    {
      // the final reviewer, on the most capable model, travels the whole branch
      const p = ep(T.reviewer - 0.6, 2.6, io), a = ep(T.reviewer - 0.9, 0.5) * (1 - ep(dur - 1.0, 0.9));
      frv.place([0, 0.82 + 0.03 * Math.sin(t * 2), K.lerp(stop(0) + 0.1, GZ[3] - 0.1, p)]); frv.show(a); frv.pulse(0.6 + 0.4 * Math.sin(t * 6));
    }
    S.render(ctx, 1, t);

    // ── type over the picture ──
    const lab = (x0, x1, d = 0.5) => K.ep(t, x0, d) * (1 - K.ep(t, x1, 0.45));
    const hlRow = (Lk, i, y0) => rowY(L[Lk], rowOf(L[Lk], i), y0);
    K.label(ctx, S, facePt(hj, hj.userData.pw - 50, hlRow('hooks', 4, 122)), 'runs on startup · clear · compact', { p: lab(T.clear + 0.1, T.using - 0.2), dx: 70, dy: -40, size: 32, dot: COL.white });
    K.label(ctx, S, A, 'using-superpowers, pasted into the agent’s context', { p: lab(T.context + 0.05, s(2) + 0.2), dx: -60, dy: 140, size: 32, dot: COL.white });
    {
      const n = D.numbers.percent, sp = lab(T.percent - 0.1, s(3) - 0.2, 0.6);
      K.scrim(ctx, { x: 60, y: 380, w: 1150, h: 360, alpha: sp * 0.9 });
      K.stat(ctx, n.shown, n.line, { p: sp, x: 120, y: 250, src: 'skills/using-superpowers/SKILL.md:11' });
    }
    K.label(ctx, S, facePt(qc, qc.userData.pw - 40, 40), 'one question at a time', { p: lab(T.question + 0.2, T.approaches - 0.4), dx: 40, dy: -80, size: 32, dot: COL.white });
    K.label(ctx, S, sb, 'fresh subagent · builder check (for a project)', { p: lab(T.sub + 0.05, s(6) - 0.2), dx: -80, dy: -110, size: 32, dot: COL.violet });
    cap(ctx, 'Nothing gets built until you approve the design.', { p: lab(s(6) + 0.2, s(7) + 0.6, 0.6), width: 1300 });
    K.label(ctx, S, C.gates[2].localToWorld(V(0.33, 0.85, 0)), 'isolated branch · asks first', { p: lab(s(10) + 0.1, s(10) + 1.9, 0.4), dx: 80, dy: 40, size: 32, dot: COL.white });
    K.label(ctx, S, im, 'fresh subagent · this task’s brief only', { p: lab(T.fresh + 0.2, s(12) + 0.2), dx: -90, dy: -120, size: 32, dot: COL.violet });
    K.label(ctx, S, [tBad.position.x, tBad.position.y, tBad.position.z], '“Write code before the test? Delete it. Start over.”', { p: lab(T.deleted, s(14) + 0.5), dx: -40, dy: 150, size: 34, dot: COL.red });
    K.label(ctx, S, rv, 'second fresh subagent · reviews the diff', { p: lab(s(14) + 0.5, T.spec - 0.3), dx: 60, dy: -120, size: 32, dot: COL.violet });
    {
      const n = D.numbers.rounds, sp = lab(T.five - 0.1, T.ledger - 0.3, 0.6);
      K.scrim(ctx, { x: 80, y: K.H - 130, w: 1150, h: 330, alpha: sp * 0.8 });
      K.stat(ctx, n.shown, n.line, { p: sp, x: 120, y: K.H - 250, src: 'skills/subagent-driven-development/references/fix-loop.md:21' });
    }
    K.label(ctx, S, facePt(lg, lg.userData.pw - 30, 60), 'every decision lands in the ledger', { p: lab(T.ledger + 0.1, s(16) + 0.4), dx: 40, dy: -70, size: 32, dot: COL.white });
    K.label(ctx, S, frv, 'final review · whole branch · most capable model', { p: lab(T.reviewer - 0.3, dur - 0.6), dx: 60, dy: -120, size: 32, dot: COL.violet });

    K.source(ctx, EX.hooksJson.src, { alpha: lab(T.startup, T.using - 0.1) });
    K.source(ctx, EX.usingRule.src, { alpha: lab(T.using, s(3) - 0.1) });
    K.source(ctx, `${EX.acceptance.src}:86`, { alpha: lab(s(3) + 0.2, T.code - 0.2) });
    K.source(ctx, EX.askOneAtATime.src, { alpha: lab(T.code, T.design - 0.2) });
    K.source(ctx, EX.builderCheck.src, { alpha: lab(T.design, s(6) - 0.1) });
    K.source(ctx, HG.src, { alpha: lab(s(6), s(8) - 0.3) });
    K.source(ctx, EX.taskTemplate.src, { alpha: lab(s(8) - 0.2, s(10) - 0.1) });
    K.source(ctx, EX.worktreeAsk.src, { alpha: lab(s(10), s(10) + 1.7) });
    K.source(ctx, EX.briefOnly.src, { alpha: lab(s(10) + 1.8, s(12) + 0.3) });
    K.source(ctx, EX.tddIronLaw.src, { alpha: lab(s(12) + 0.4, s(14) + 0.3) });
    K.source(ctx, EX.reviewerOutput.src, { alpha: lab(s(14) + 0.4, T.five - 0.2) });
    K.source(ctx, D.srcTag(D.ledger.src), { alpha: lab(T.ledger, s(16) + 0.2) });
    K.source(ctx, EX.finalModel.src, { alpha: lab(s(16) + 0.3, dur - 0.3) });
    K.finish(ctx, t, { dur });
  },
};

function gateLintel(Cr, i) { const gt = Cr.gates[i]; gt.updateMatrixWorld(true); return gt.lintel.getWorldPosition(V(0, 0, 0)); }
