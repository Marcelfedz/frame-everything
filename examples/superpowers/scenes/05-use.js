// superpowers · 05 use — "One install command, then an ordinary request that comes back as a question; at the end your
// repo holds a dated design doc, a plan, a branch of tested commits, and a merge / PR / keep choice."
// Opens on the display (Claude Code terminal) with the corridor reset behind: the README's install command types.
// Three cards slide out with the other agents' install lines. The terminal clears, the acceptance-test message
// types in blue, the brainstorming skill fires and the answer is a question. Striking shot: the camera pulls off the
// screen and racks focus to gate 1, whose lintel and amber bar flare as the agent light glides in and stops. The
// example session runs on; the "your repo" card fills: design doc, approval (gate 1 green), plan, the two execution
// modes; a time-lapse lights gates 3 and 4 while commits with tests grow in the tree; the finish menu arrives; the
// git-ignored ledger flashes and dissolves.
import * as K from '/engine/gitkit.js';
import { D } from './_data.js';
import { corridor, rack, agentLight, subagentLight, stageDisplay, screen, COL, POS } from './_set.js';
import * as VP from './_verdict-parts.js';
const { THREE, UI, PAL, FONTS } = K;
const { V, facePt } = VP;

// ── geometry ────────────────────────────────────────────────────────────────
const SH = POS.display.w * 9 / 16, DC = [POS.display.at[0], 0.36 + SH / 2, POS.display.at[2]];   // screen centre
const RY = POS.display.ry, NRM = [Math.sin(RY), 0, Math.cos(RY)], RGT = [Math.cos(RY), 0, -Math.sin(RY)];
const scr = (d, dx = 0, dy = 0) => [DC[0] + NRM[0] * d + RGT[0] * dx, DC[1] + dy, DC[2] + NRM[2] * d + RGT[2] * dx];
// "your repo" card: moved right of the corridor (D.pos.repoTree stands just behind gate 1, whose bar and lintel would
// cross its face from every front camera). Same size.
const TREE = { at: [0.7, 0.7, 0.32], ry: -0.32, size: POS.repoTree.size };
const CHOICE_AT = scr(0.46, 0.02, -0.13);
const GZ = POS.corridor.z, BAR = POS.gate.barY;

// ── text ────────────────────────────────────────────────────────────────────
const CMD = D.install.claude;
const SZ_I = 56, SZ_C = 46;                       // install type / session type on the display canvas
const ex = (k) => D.artefacts.find((a) => a.key === k).example;
const split = (p) => { const i = p.lastIndexOf('/'); return [p.slice(0, i + 1), p.slice(i + 1)]; };
const [designDir, designFile] = split(ex('design')), [planDir, planFile] = split(ex('plan')), [ledgerDir, ledgerFile] = split(ex('ledger'));
const docsRoot = designDir.split('/').slice(0, 2).join('/') + '/';                 // docs/superpowers/
const sub = (dir) => dir.slice(docsRoot.length);                                     // specs/ · plans/
const COMMITS = ['feat: add todo item model', 'feat: persist todos to localStorage', 'feat: delete and complete'];   // example
const q1 = D.modes.subagent.slice(D.modes.subagent.indexOf('Most thorough'));
const q2 = D.modes.native.slice(D.modes.native.indexOf('Cheapest'), D.modes.native.indexOf('until the end.') + 'until the end.'.length);
const MODES = [{ name: 'Subagent-driven', quote: `… ${q1}` }, { name: 'Native', note: 'inline', quote: `… ${q2}` }];
const ASK = 'Which execution approach would you prefer?';                         // writing-plans/SKILL.md:189
const FS = 34;
// the menu verbatim; its first line wraps at the sentence boundary so the card stays narrow enough to sit beside the tree
const FIN = D.ex.finishMenu.text.split('\n').filter((l) => !l.startsWith('```')).flatMap((l) => (l.startsWith('Implementation complete. ') ? ['Implementation complete.', l.slice('Implementation complete. '.length)] : [l]));
const AGENTS = [
  { name: 'Codex CLI', cmd: [D.install.codexCli], then: 'superpowers', src: 'README.md:110-118' },
  { name: 'Cursor', cmd: [D.install.cursor], src: 'README.md:126-128' },
  { name: 'Gemini CLI', cmd: ['gemini extensions install', 'https://github.com/obra/superpowers'], src: 'README.md:164-166' },
];
if (AGENTS[2].cmd.join(' ') !== D.install.gemini) throw new Error('gemini line drifted from _data.js');

let S, C, R, A, subs = [], disp, tree, choice, finish, cards = [], LAY, CH, FINL;
const CRES = 1400;

// ── faces ───────────────────────────────────────────────────────────────────
function agentFace(a) {
  return (g, w, h) => {
    VP.head(g, w, h, {});
    const m = 46; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    g.font = `650 46px ${FONTS.sans}`; g.fillStyle = PAL.text; g.fillText(a.name, m, m + 44);
    g.font = `500 24px ${FONTS.mono}`; g.fillStyle = PAL.faint; g.textAlign = 'right'; g.fillText(a.src, w - m, m + 40); g.textAlign = 'left';
    let y = m + 80;
    const bh = a.cmd.length * 42 * 1.45 + 30;
    UI.rrect(g, m - 8, y, w - 2 * m + 16, bh, 14); g.fillStyle = 'rgba(255,255,255,0.05)'; g.fill();
    g.font = `500 42px ${FONTS.mono}`; g.fillStyle = PAL.text;
    a.cmd.forEach((l, i) => g.fillText(l, m + 16, y + 15 + 42 + i * 42 * 1.45 - 8));
    y += bh;
    if (a.then) {
      g.font = `500 34px ${FONTS.sans}`; g.fillStyle = PAL.dim; g.fillText('then search', m, y + 50);
      const tx = m + g.measureText('then search ').width; g.font = `500 36px ${FONTS.mono}`; g.fillStyle = PAL.text; g.fillText(a.then, tx, y + 50);
    }
  };
}
const agentH = (a) => (46 + 80 + a.cmd.length * 42 * 1.45 + 30 + (a.then ? 76 : 0) + 40) / CRES;

function choiceLayout() {
  const g = VP.measureCtx(), w = 1.02 * CRES, m = 60, inner = w - 2 * m - 48;
  const Ls = MODES.map((md) => VP.richLayout(g, md.quote, inner, 40, { lh: 1.34 }));
  const y0 = 30 * 1.5 + 30 * 1.45 + 3;
  let y = y0 + 34 + 46;            // the question
  const boxes = Ls.map((L) => { const top = y + 26, hgt = 46 * 1.5 + L.H + 34; y = top + hgt; return { top, hgt, L }; });
  return { w, m, boxes, H: y + 40, y0 };
}
function choiceFace(hl) {
  return (g, w, h) => {
    const y0 = VP.head(g, w, h, { title: 'skills/writing-plans/SKILL.md:189-192', size: 30 });
    const m = CH.m; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    g.font = `600 44px ${FONTS.sans}`; g.fillStyle = PAL.text; g.fillText(ASK, m, y0 + 34 + 40);
    CH.boxes.forEach((b, i) => {
      const k = hl[i] ?? 0;
      UI.rrect(g, m - 8, b.top, w - 2 * m + 16, b.hgt, 18); g.fillStyle = `rgba(90,169,255,${0.04 + 0.12 * k})`; g.fill();
      g.strokeStyle = k > 0.01 ? VP.rgba(COL.blue, 0.25 + 0.75 * k) : 'rgba(200,215,230,0.22)'; g.lineWidth = 3 + 3 * k; g.stroke();
      g.font = `700 46px ${FONTS.mono}`; g.fillStyle = PAL.text; g.fillText(MODES[i].name, m + 24, b.top + 62);
      if (MODES[i].note) { const nx = m + 24 + g.measureText(MODES[i].name).width + 22; g.font = `500 32px ${FONTS.sans}`; g.fillStyle = PAL.dim; g.fillText(`· ${MODES[i].note}`, nx, b.top + 60); }
      VP.richPaint(g, b.L, m + 24, b.top + 62 + 14, { color: '#d3dae1' });
    });
  };
}
function finishLayout() { const top = 28 * 1.5 + 28 * 1.45 + 3; return { top, H: top + 30 + FIN.length * FS * 1.62 + 36 }; }
function finishFace(hl) {
  return (g, w, h) => {
    const y0 = VP.head(g, w, h, { title: `${D.ex.finishMenu.path}:${D.ex.finishMenu.lines}`, size: 28 });
    const m = 54, L = FS * 1.62; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    FIN.forEach((ln, i) => {
      const y = y0 + 30 + i * L + FS * 1.05, opt = /^[123]\./.test(ln) ? +ln[0] - 1 : -1, k = opt >= 0 ? hl[opt] ?? 0 : 0;
      if (k > 0.01) { g.globalAlpha = k; g.fillStyle = 'rgba(90,169,255,0.17)'; g.fillRect(m - 14, y - FS * 1.02, w - 2 * m + 28, L * 0.98); g.fillStyle = COL.blue; g.fillRect(m - 14, y - FS * 1.02, 6, L * 0.98); g.globalAlpha = 1; }
      g.font = `${i === 0 || i === FIN.length - 1 ? 600 : 500} ${FS}px ${FONTS.mono}`; g.fillStyle = opt >= 0 ? (k > 0.5 ? '#ffffff' : '#d3dae1') : PAL.text;
      g.fillText(ln, m, y);
    });
  };
}

export default {
  async setup(env) {
    S = K.studio({ motes: 120 });
    C = corridor(); S.root.add(C);
    R = rack(); S.root.add(R);
    A = agentLight(); S.root.add(A);
    subs = [subagentLight(), subagentLight()]; subs.forEach((s) => S.root.add(s));
    disp = stageDisplay(); S.root.add(disp);
    const { pw, ph } = disp.userData, r = VP.contentRect(pw, ph);
    LAY = VP.chatLayout(D.session, r.w, SZ_C);
    tree = K.glass({ w: TREE.size[0], h: TREE.size[1], res: CRES, solid: true, draw: (g, w, h) => VP.head(g, w, h, { title: 'your repo', size: 30, tag: 'example' }) });
    tree.position.set(...TREE.at); tree.rotation.y = TREE.ry; S.root.add(tree);
    CH = choiceLayout();
    choice = K.glass({ w: CH.w / CRES, h: CH.H / CRES, res: CRES, solid: true, draw: choiceFace([0, 0]) }); S.root.add(choice);
    FINL = finishLayout();
    finish = K.glass({ w: 0.72, h: FINL.H / 1450, res: 1450, solid: true, draw: finishFace([0, 0, 0]) }); S.root.add(finish);
    cards = AGENTS.map((a) => { const c = K.glass({ w: 0.86, h: agentH(a), res: CRES, solid: true, draw: agentFace(a) }); S.root.add(c); return c; });
  },

  draw(ctx, t, env) {
    const c = K.cues(env), dur = env.dur, s = (i) => c.s(i), w = (x, n = 1) => c.word(x, n) ?? 0;
    const T = {
      codex: w('codex'), cursor: w('cursor'), gemini: w('gemini'), ask: w('ask'), accept: w('acceptance'), msg: w("let's"),
      install: w('install', 3), question: w('question'), asks: w('asks'), proposes: w('proposes'), design: w('design'), approve: w('approve'),
      plan: w('plan'), subagents: w('subagents'), inline: w('inline'), design2: w('design', 2), plan2: w('plan', 2), branch: w('branch'),
      commits: w('commits'), tests: w('tests'), choice: w('choice'), merge: w('merge'), pull: w('pull'), keep: w('keep'), ledger: w('ledger'),
    };

    // ── session turns: start times and typing speed (chars/s) ──
    const TT = [
      [T.ask + 0.45, 24], [T.install - 0.45, 400], [T.install - 0.1, 95],          // request · Skill: brainstorming · the question
      [T.asks + 0.3, 80], [T.proposes - 0.1, 150], [T.proposes + 1.1, 30],         // answer · approaches · "A."
      [T.proposes + 1.32, 125], [T.approve - 0.12, 26],                              // design written · Approved.
      [T.plan - 0.25, 400], [T.plan + 0.15, 115],                                    // Skill: writing-plans · plan saved
    ];
    const n = (i) => (t < TT[i][0] ? -1 : (t - TT[i][0]) * TT[i][1]);
    const typing = TT.some((x, i) => n(i) >= 0 && n(i) < LAY[i].text.length);

    // ── the display ──
    const { pw, ph } = disp.userData, rc = VP.contentRect(pw, ph);
    const tType0 = 0.55, CPS_I = 17, tType1 = tType0 + CMD.length / CPS_I;
    const tClear = s(2) - 0.05;
    const exampleOn = t >= T.question - 0.2;
    // choice card shrinks the readable part of the screen: the chat scrolls so its last turn sits above the card
    const chUp = K.ep(t, T.plan + 0.75, 0.8, K.ease.inOut) * (1 - K.ep(t, s(7) - 0.4, 0.7, K.ease.inOut));
    let chatYs = null;
    if (t < tClear) {
      const nc = Math.max(0, Math.min(CMD.length, Math.floor((t - tType0) * CPS_I)));
      const nl = t > tType1 + 0.35 ? 1 : 0, blink = Math.floor(t * 2.2) % 2;
      disp.paint((g, gw, gh) => {
        const r = screen(g, gw, gh, { title: VP.SCR.title });
        g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.font = `500 ${SZ_I}px ${FONTS.mono}`;
        const y = r.y + SZ_I + 6; g.fillStyle = PAL.dim; g.fillText('> ', r.x, y);
        const px = r.x + g.measureText('> ').width; g.fillStyle = PAL.text; g.fillText(CMD.slice(0, nc), px, y);
        if (blink === 0) {
          g.fillStyle = nl ? PAL.faint : PAL.text;
          const cx = nl ? r.x : px + g.measureText(CMD.slice(0, nc)).width + 4, cy = nl ? y + SZ_I * 1.6 : y;
          g.fillRect(cx, cy - SZ_I * 0.82, SZ_I * 0.55, SZ_I * 1.02);
        }
      }, `i${nc}|${nl}|${blink}`);
    } else {
      const ease = (x) => K.smooth(x);
      let content = 0;
      LAY.forEach((m, i) => { if (t >= TT[i][0]) content += m.h * ease((t - TT[i][0]) / 0.35); });
      const viewH = rc.h - K.lerp(0, 0.74 * rc.h, chUp) - 10;
      const scroll = Math.max(0, content - viewH);
      const st = LAY.map((m, i) => ({ n: n(i), flash: i === 0 ? Math.sin(Math.PI * K.prog(t, T.msg - 0.1, 1.7)) : i === 7 ? Math.sin(Math.PI * K.prog(t, TT[7][0] + 0.3, 1.0)) : 0 }));
      const key = st.map((x) => (x.n < 0 ? '-' : Math.min(9999, Math.floor(x.n)))).join('.') + `|${Math.round(scroll)}|${Math.round(st[0].flash * 8)}${Math.round(st[7].flash * 8)}|${exampleOn ? 1 : 0}|${typing ? 'T' : Math.floor(t * 2) % 2}`;
      disp.paint((g, gw, gh) => {
        const r = screen(g, gw, gh, { title: VP.SCR.title, tag: exampleOn ? 'example' : '' });
        VP.paintChat(g, r, LAY, st, { size: SZ_C, scroll, cursor: t });
      }, key);
      // canvas y of turn 0 (for the acceptance-test label)
      chatYs = rc.y + SZ_C - scroll;
    }
    disp.screenMat.color.setScalar(0.92);

    // ── install cards (beat 2): slide out of the display's right edge ──
    const cardT = [T.codex, T.cursor, T.gemini];
    const back = K.ep(t, tClear - 0.1, 0.7, K.ease.inOut);
    const COL_C = V(-0.08, 0.6, 0.38);
    {
      const hs = cards.map((cd) => cd.userData.h), gap = 0.028, tot = hs.reduce((a, b) => a + b, 0) + gap * 2;
      let yTop = COL_C.y + tot / 2;
      cards.forEach((cd, i) => {
        const yc = yTop - hs[i] / 2; yTop -= hs[i] + gap;
        const p = K.ep(t, cardT[i] - 0.25, 0.75, K.ease.out);
        const from = V(...scr(0.04, 0.5, 0.05 - i * 0.08)), to = V(COL_C.x + (i - 1) * 0.025, yc, COL_C.z - (i - 1) * 0.012);
        const pos = from.clone().lerp(to, p).lerp(from, back);
        cd.position.copy(pos); cd.scale.setScalar(K.lerp(0.35, 1, p) * K.lerp(1, 0.35, back));
        cd.glow(1, K.smooth(p * 2) * (1 - K.smooth(back * 1.4)));
      });
    }

    // ── corridor: reset (all bars amber, rack empty), then gate by gate ──
    const qk = K.ep(t, T.question - 0.05, 0.5, K.ease.out);                       // gate 1 flares on "question"
    const g1Pass = K.ep(t, T.approve + 0.15, 1.1, K.ease.inOut);
    const g2Pass = K.ep(t, s(7) - 0.5, 1.0, K.ease.inOut);
    const g3Pass = K.ep(t, s(7) + 0.75, 0.9, K.ease.inOut);
    const blinks = Array.from({ length: 6 }, (_, k) => s(7) + 1.7 + k * 0.66);
    const g4Pass = K.ep(t, T.tests - 0.25, 0.9, K.ease.inOut);
    const g5k = K.ep(t, T.choice - 0.1, 0.5, K.ease.out);
    const pass = [g1Pass, g2Pass, g3Pass, g4Pass, 0];
    const dimEnd = K.ep(t, T.merge - 0.3, 1.2, K.ease.inOut);               // the corridor steps back behind the finish menu
    C.gates.forEach((gt, i) => {
      const active = [qk * (1 - g1Pass), 0, 0, 0, g5k][i];
      gt.hold(1 + 1.2 * active);
      gt.pass(pass[i]);
      gt.lit((0.8 + 0.55 * active + 0.25 * pass[i]) * (1 - 0.45 * dimEnd));
      gt.show(1 - 0.3 * dimEnd);
    });
    C.entrance.lit(0.65 * K.ep(t, s(2) - 0.1, 0.8));
    R.show(1);

    // agent light: waits at the entrance once the session starts, then moves gate to gate
    {
      const stop = (i) => GZ[i] + 0.13;
      const legs = [
        [T.question - 0.05, 0.85, POS.entrance.at[2], stop(0)],
        [T.approve + 0.6, 0.9, stop(0), stop(1)],
        [s(7) - 0.05, 0.75, stop(1), stop(2)],
        [s(7) + 1.0, 0.65, stop(2), stop(3)],
        [T.tests + 0.25, 0.75, stop(3), stop(4)],
      ];
      let z = POS.entrance.at[2];
      legs.forEach(([a, d, z0, z1]) => { if (t >= a) z = K.lerp(z0, z1, K.ep(t, a, d, K.ease.inOut)); });
      A.along(z); A.show(K.ep(t, s(2) - 0.1, 0.7));
      A.pulse(Math.exp(-Math.pow((t - (T.question + 0.85)) * 3, 2)) + 0.6 * g5k);
    }
    // gate 4: implementer and reviewer lights blink in turn (three tasks, example)
    subs.forEach((sl, k) => {
      let a = 0, x = 0;
      blinks.forEach((b, j) => { if (j % 2 === k) { const pp = K.prog(t, b, 0.62); if (pp > 0 && pp < 1) { a = Math.sin(Math.PI * pp); x = k ? -0.2 : 0.2; } } });
      sl.place(x || (k ? -0.2 : 0.2), BAR + 0.12, GZ[3] + 0.05); sl.show(a); sl.pulse(a);
    });

    // ── "your repo" (beats 4–9) ──
    const treeIn = K.ep(t, T.proposes + 0.6, 0.9, K.ease.out);
    {
      const op = (a, d = 0.5) => K.ep(t, a, d, K.ease.inOut);
      const hlP = (a) => K.ep(t, a - 0.05, 0.3) * (1 - 0.65 * K.ep(t, a + 1.0, 0.8));
      const glow2 = (a) => Math.sin(Math.PI * K.prog(t, a - 0.1, 1.1));
      const dsg = Math.max(hlP(T.design), glow2(T.design2)), pln = Math.max(hlP(T.plan), glow2(T.plan2));
      const ledgerIn = op(s(7) + 0.5, 0.6), gone = op(T.ledger + 0.75, 0.9);
      const flash = Math.sin(Math.PI * K.prog(t, T.ledger - 0.05, 0.6));
      const lOpen = ledgerIn * (1 - gone);
      const rows = [
        { kind: 'dir', name: ledgerDir, depth: 0, open: lOpen, dim: 1, flash },
        { kind: 'file', name: ledgerFile, depth: 1, open: lOpen, dim: 1, note: 'git-ignored', flash },
        { kind: 'dir', name: docsRoot, depth: 0, open: op(T.design - 0.15) },
        { kind: 'dir', name: sub(planDir), depth: 1, open: op(T.plan - 0.15) },
        { kind: 'file', name: planFile, depth: 2, open: op(T.plan - 0.15), hl: pln },
        { kind: 'dir', name: sub(designDir), depth: 1, open: op(T.design - 0.15) },
        { kind: 'file', name: designFile, depth: 2, open: op(T.design - 0.15), hl: dsg },
        { kind: 'dir', name: 'src/', depth: 0 },
        { kind: 'file', name: 'App.tsx', depth: 1 },
        { kind: 'file', name: 'main.tsx', depth: 1 },
        { kind: 'file', name: 'package.json', depth: 0 },
        { kind: 'divider', open: op(T.branch - 0.1) },
        { kind: 'branch', name: 'todo-list', depth: 0, open: op(T.branch - 0.1) },
        ...COMMITS.map((m, i) => ({ kind: 'commit', name: m, depth: 0, open: op(T.commits - 0.1 + i * 0.24, 0.45), test: K.prog(t, T.tests - 0.05 + i * 0.2, 0.4) })),
      ];
      const key = rows.map((r) => `${Math.round((r.open ?? 1) * 20)}${Math.round((r.hl ?? 0) * 10)}${Math.round((r.flash ?? 0) * 8)}${Math.round((r.test ?? 0) * 10)}`).join('');
      let ys = null;
      tree.repaint((g, gw, gh) => { ys = VP.paintTree(g, gw, gh, rows, { size: 40, x0: 70 }); tree.userData.ys = ys; }, key);
      tree.position.set(TREE.at[0], TREE.at[1] - 0.06 * (1 - treeIn), TREE.at[2]);
      tree.glow(1, K.smooth(treeIn * 1.6));
    }

    // ── choice card (beat 6) rises in front of the display ──
    {
      const up = chUp, hl1 = K.ep(t, T.subagents - 0.1, 0.35) * (1 - K.ep(t, T.inline - 0.15, 0.35)), hl2 = K.ep(t, T.inline - 0.1, 0.35);
      choice.repaint(choiceFace([hl1, hl2]), `${Math.round(hl1 * 10)}.${Math.round(hl2 * 10)}`);
      choice.position.set(CHOICE_AT[0], CHOICE_AT[1] - 0.18 * (1 - K.ease.out(up)), CHOICE_AT[2]);
      choice.glow(1, K.smooth(up * 1.6));
    }

    // ── finish card (beat 8) slides in front of everything ──
    const finIn = K.ep(t, T.merge - 0.35, 0.8, K.ease.out);
    const FIN_AT = [-0.25, 0.71, 0.58];
    {
      const h1 = K.ep(t, T.merge + 0.15, 0.3) * (1 - K.ep(t, T.pull - 0.1, 0.3));
      const h2 = K.ep(t, T.pull - 0.05, 0.3) * (1 - K.ep(t, T.keep - 0.1, 0.3));
      const h3 = K.ep(t, T.keep - 0.05, 0.3) * (1 - 0.7 * K.ep(t, T.ledger - 0.6, 0.5));
      finish.repaint(finishFace([h1, h2, h3]), `${Math.round(h1 * 10)}.${Math.round(h2 * 10)}.${Math.round(h3 * 10)}`);
      finish.position.set(FIN_AT[0] - 0.35 * (1 - finIn), FIN_AT[1] - 0.05 * (1 - finIn), FIN_AT[2]);
      finish.glow(1, K.smooth(finIn * 1.5));
    }

    // ── light ──
    const acc = S.lights.accent;
    if (t < T.approve) { acc.color.set(COL.amber); acc.position.set(0, 1.25, 0.5); acc.intensity = 2.8 * qk * (1 - K.ep(t, s(4) + 0.5, 1.0)); }
    else { acc.color.set(COL.green); acc.position.set(0.4, 1.3, 0.8); acc.intensity = 0.9 * Math.sin(Math.PI * K.prog(t, T.approve + 0.15, 1.6)) + 0.5 * K.ep(t, s(7), 1.2); }

    // ── camera ──
    const E0 = { pos: [-1.05, 0.9, 1.45], look: [-0.95, 0.66, -1.0], fov: 34, blur: 0.9, focus: DC };
    const A0 = { pos: scr(1.42, 0.08, 0.04), look: scr(0, 0.08, 0.0), fov: 34, blur: 0.6, focus: DC };
    const B = { pos: [-0.62, 0.8, 2.25], look: [-0.36, 0.66, 0.0], fov: 34, blur: 0.5, focus: [-0.06, 0.66, 0.36] };
    const A1 = { pos: scr(1.5, 0.04, 0.06), look: scr(0, 0.04, 0.0), fov: 34, blur: 0.6, focus: DC };
    const G1 = { pos: [-0.44, 0.8, 1.85], look: [-0.24, 0.8, -0.2], fov: 36, blur: 2.2, focus: [0, 0.85, 0] };
    const A2 = { pos: scr(1.5, 0.04, 0.02), look: scr(0, 0.04, -0.04), fov: 34, blur: 0.6, focus: DC };
    const TS = { pos: [-0.25, 1.0, 2.55], look: [0.0, 0.66, -0.1], fov: 36, blur: 0.7, focus: [0.3, 0.7, 0.1] };
    const CHK = { pos: [CHOICE_AT[0] + NRM[0] * 1.42, CHOICE_AT[1] + 0.12, CHOICE_AT[2] + NRM[2] * 1.42], look: [CHOICE_AT[0], CHOICE_AT[1] + 0.1, CHOICE_AT[2]], fov: 34, blur: 0.7, focus: CHOICE_AT };
    const TL = { pos: [-0.35, 0.95, 2.3], look: [0.08, 0.66, -0.2], fov: 36, blur: 0.8, focus: [0.2, 0.7, -1.0] };
    const TC = { pos: [-0.1, 0.8, 1.82], look: [0.42, 0.68, -0.11], fov: 36, blur: 0.7, focus: TREE.at };
    const FK = { pos: [-0.116, 0.85, 2.07], look: [0.224, 0.745, 0.1], fov: 36, blur: 0.3, focus: FIN_AT };
    S.cam(t, [
      { t: 0, ...E0 },
      { t: 0.9, ...E0, pos: [-1.04, 0.9, 1.4] },
      { t: tType1 + 0.2, ...A0, ease: 'smooth' },
      { t: s(1) - 0.05, ...A0, pos: scr(1.36, 0.08, 0.04) },
      { t: T.cursor + 0.4, ...B },
      { t: tClear - 0.2, ...B, pos: [-0.6, 0.8, 2.15] },
      { t: tClear + 0.8, ...A1 },
      { t: T.question - 0.15, ...A1, pos: scr(1.42, 0.04, 0.06) },
      { t: T.question + 1.1, ...G1 },
      { t: s(4) + 0.1, ...G1, pos: [-0.42, 0.8, 1.76] },
      { t: s(4) + 1.1, ...A2 },
      { t: T.proposes + 0.55, ...A2, pos: scr(1.44, 0.04, 0.02) },
      { t: T.design - 0.2, ...TS },
      { t: T.plan + 0.4, ...TS, pos: [-0.22, 0.99, 2.45] },
      { t: T.plan + 1.6, ...CHK },
      { t: T.inline + 0.6, ...CHK, pos: [CHK.pos[0] - NRM[0] * 0.06, CHK.pos[1], CHK.pos[2] - NRM[2] * 0.06] },
      { t: s(7) + 0.6, ...TL },
      { t: T.design2 - 0.4, ...TL, pos: [-0.33, 0.95, 2.22] },
      { t: T.design2 + 0.5, ...TC },
      { t: T.choice - 0.4, ...TC, pos: [-0.11, 0.8, 1.76] },
      { t: T.merge + 0.5, ...FK },
      { t: dur, ...FK, pos: [-0.12, 0.85, 2.0], ease: 'smooth' },
    ]);
    cards.forEach((cd) => K.faceCamera(cd, S.camera));
    K.faceCamera(choice, S.camera); K.faceCamera(finish, S.camera);
    tree.rotation.y = TREE.ry; K.faceCamera(tree, S.camera, 0.8);
    S.render(ctx, 1, t);

    // ── type over the picture ──
    const cap = (txt, a0, a1, o = {}) => { const p = K.ep(t, a0, 0.6) * (1 - K.ep(t, a1, 0.4)); if (p > 0) { K.scrim(ctx, { x: 60, y: K.H - 110, w: 1300, h: 230, alpha: p * 0.7 }); K.caption(ctx, txt, { p, width: 1400, ...o }); } };
    cap('One command in Claude Code.', 1.0, s(1) - 0.1);
    // the acceptance test: the real message, tagged with its source
    if (chatYs != null) {
      const g = VP.measureCtx(); g.font = `500 ${SZ_C}px ${FONTS.mono}`;
      const x = rc.x + g.measureText(`> ${D.session[0].text}`).width + 20;
      K.label(ctx, S, disp.at(x, chatYs - SZ_C * 0.35), 'the project’s acceptance test', { sub: 'AGENTS.md:86', p: K.ep(t, T.accept - 0.1, 0.5), alpha: 1 - K.ep(t, T.install - 0.6, 0.4), dx: 70, dy: 150, size: 34, dot: COL.blue });
    }
    cap('A working install answers with a question.', T.question + 0.2, s(4) + 0.3);
    cap('You approve the design. Then the plan.', T.approve + 0.1, T.plan + 1.3);
    // the ledger: git-ignored, deleted after a clean final review
    if (tree.userData.ys) {
      const pwT = tree.userData.pw, yL = tree.userData.ys.ys[1];
      K.label(ctx, S, facePt(tree, pwT * 0.32, yL), 'git-ignored · deleted after a clean final review', { sub: 'references/final-review.md:44-46', p: K.ep(t, T.ledger - 0.25, 0.5), alpha: 1 - K.ep(t, T.ledger + 1.75, 0.5), dx: 40, dy: -185, size: 32, dot: PAL.text });
    }
    cap('What stays: a design, a plan, tested commits.', T.ledger + 1.2, dur + 1);

    let src = '';
    if (t < s(1)) src = D.srcTag(`${D.ex.installClaude.path}:${D.ex.installClaude.lines}`);
    else if (t < tClear) src = D.srcTag(D.install.src);
    else if (t < T.question) src = D.srcTag(`${D.ex.acceptance.path}:${D.ex.acceptance.lines}`);
    else if (t < T.design - 0.3) src = D.srcTag('skills/brainstorming/SKILL.md');
    else if (t < T.plan - 0.2) src = D.srcTag(D.artefacts[0].src);
    else if (t < s(7)) src = D.srcTag('skills/writing-plans/SKILL.md:16, 189-192');
    else if (t < T.merge - 0.3) src = D.srcTag('skills/subagent-driven-development/SKILL.md:113-123');
    else if (t < T.ledger - 0.3) src = D.srcTag(`${D.ex.finishMenu.path}:${D.ex.finishMenu.lines}`);
    else src = D.srcTag(`${D.ex.workspaceDelete.path}:${D.ex.workspaceDelete.lines}`);
    K.source(ctx, src, { alpha: K.ep(t, 0.6, 0.5) * (1 - K.ep(t, dur - 0.6, 0.3)) });
    K.finish(ctx, t, { dur });
  },
};
