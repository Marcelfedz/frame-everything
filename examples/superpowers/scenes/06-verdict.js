// superpowers · 06 verdict — "You get a design, a plan, tests you saw fail and a review per task; it costs time and
// tokens; the rules are instructions the model can still skip; one telemetry default to know about; small clear
// requests go straight through. MIT."
// Opens on the artefact rack as the record: design doc, plan and commits light on their words, a red test tile turns
// green, two violet reviewer lamps light. The cost, in amber and illustrative: a row of six tasks spawning two violet
// lights each against one white light walking the inline row. Wide on the corridor: the bars go glass-clear and the
// agent light takes a dotted path around gate 2; the only hook beside it. The README's own admission and the
// diagnosing skill; the README's telemetry note in amber with its opt-out turning green. From behind gate 1, a small
// request passes straight through; a bigger one is held while a design card forms, and the camera pulls back through
// the corridor. Striking shot: behind gate 5 looking back up the corridor, all five gates lit, the rack glowing at the
// side, the spec-kit contrast in two lines. End card over the darkened corridor.
import * as K from '/engine/gitkit.js';
import { D } from './_data.js';
import { corridor, rack, agentLight, subagentLight, stageDisplay, screen, testTile, requestTile, artefactFace, skillFace, pill, COL, POS, RACK_KEYS } from './_set.js';
import * as VP from './_verdict-parts.js';
const { THREE, UI, PAL, FONTS } = K;
const { V, facePt } = VP;

const CRES = 1400;
const GZ = POS.corridor.z, BAR = POS.gate.barY;
const RK = POS.rack, RRY = RK.ry, RF = [Math.sin(RRY), 0, Math.cos(RRY)], RR = [Math.cos(RRY), 0, -Math.sin(RRY)];
const RC = [RK.at[0], 0.55, RK.at[2] + 0.02];
const rk = (d, dx = 0, dy = 0) => [RC[0] + RF[0] * d + RR[0] * dx, RC[1] + dy, RC[2] + RF[2] * d + RR[2] * dx];
// cost rows (illustrative) on the floor in front of the corridor
const ROW = { z: [1.44, 1.9], x0: -1.06, dx: 0.215, n: 6, meterX: 0.34 };
// README and telemetry cards
const README_AT = [-0.27, 0.74, 1.06], SKILL_AT = [0.6, 0.72, 1.1], TELE_AT = [0.0, 0.66, 0.66];
const HOOK_AT = [-1.3, 0.78, 0.55];
// quoted text (verbatim slices of _data.js excerpts)
const TEL = D.ex.readmeTelemetry.text;
const cut = (txt, a, b) => { const i = txt.indexOf(a), j = txt.indexOf(b, i) + b.length; if (i < 0 || j < b.length) throw new Error(`excerpt drifted: ${a}`); return txt.slice(i, j); };
const TEL12 = cut(TEL, 'By default,', 'Superpowers in use.');
const TELOFF = cut(TEL, 'To disable this,', 'any true value.');
const QUICK = cut(D.ex.quickTask.text, 'This is a quick, clear task.', 'say what you did.');
const DIAG = D.skills.find((s) => s.name === 'diagnosing-superpowers');
const TOP_Q = 'a fresh context per task and per review';                        // writing-plans/SKILL.md:191
const BOT_Q = 'one context (yours) plus one reviewer at the end';               // executing-plans/SKILL.md:14
if (!D.modes.subagent.includes(TOP_Q)) throw new Error('writing-plans quote drifted');

let S, meta, C, R, A, disp, tTile, lamps = [], slots = [[], []], meters = [], topLights = [], botWhite, botViolet, dots = [], hooks, readme, skill, tele, smallTile, bigTile, design;
const L = {};

// ── faces ───────────────────────────────────────────────────────────────────
function meterFace(name, frac) {
  return (g, w, h) => {
    VP.head(g, w, h, {});
    g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    g.font = `600 52px ${FONTS.mono}`; g.fillStyle = PAL.text; g.fillText(name, 40, 82);
    pill(g, w - 36, 34, 'illustrative', { size: 26 });
    UI.bar(g, 40, h - 62, w - 80, 26, frac, { color: COL.amber });
  };
}
function hooksFace(g, w, h) {
  const y0 = VP.head(g, w, h, { title: `${D.ex.hooksJson.path} · the only hook event`, size: 28 });
  const size = 27, Lh = size * 1.55, x = 40, y = y0 + 18;
  // white band on the "SessionStart" line (row 2), then the file
  g.fillStyle = 'rgba(255,255,255,0.13)'; g.fillRect(x - 12, y + 2 * Lh, w - 2 * x + 24, Lh);
  g.fillStyle = '#ffffff'; g.fillRect(x - 12, y + 2 * Lh, 5, Lh);
  UI.code(g, x, y, w - 2 * x, h - y - 20, D.ex.hooksJson.text, { lang: 'js', size, numbers: true, wrap: true });
}
function readmeFace(hl) {
  return (g, w, h) => {
    const y0 = VP.head(g, w, h, { title: `${D.ex.readmeWrong.path}:${D.ex.readmeWrong.lines}`, size: 30 });
    VP.richPaint(g, L.readme, 60, y0 + 26, { color: '#d3dae1', hl });
  };
}
function teleFace(st) {
  return (g, w, h) => {
    const y0 = VP.head(g, w, h, { title: `${D.ex.readmeTelemetry.path}:${D.ex.readmeTelemetry.lines}`, size: 30, edge: VP.rgba(COL.amber, 0.85), fill: 'rgba(14,12,8,1)' });
    const y1 = VP.richPaint(g, L.tel12, 60, y0 + 26, { color: '#e6e0d4', hl: st.hl, show: [{ s: L.s1, a: st.a1 }, { s: L.s2, a: st.a2 }] });
    if (st.a3 > 0.002) {
      g.globalAlpha = 1;
      VP.richPaint(g, L.teloff, 60, y1 + 30, { color: '#e6e0d4', code: st.v > 0.5 ? COL.green : PAL.text, show: [{ s: [0, L.teloff.plain.length], a: st.a3 }], hl: [{ s: L.varSpan, a: st.v, color: COL.green, band: 0.16 }] });
    }
  };
}
const dotGeo = new THREE.SphereGeometry(0.0075, 10, 8);

export default {
  async setup(env) {
    const RP = await K.loadRepo(env); meta = RP.meta;
    S = K.studio({ motes: 120 });
    C = corridor(); S.root.add(C);
    C.gates.forEach((gt, i) => VP.addBack(gt.lintel, VP.lintelFace(i, gt.skill), `lb${i}`));
    R = rack(); S.root.add(R); R.commits(3);
    [0, 1, 3].forEach((k) => VP.addBack(R.cards[k], artefactFace(RACK_KEYS[k], { commits: 3 }), `rb${k}`));
    A = agentLight(); S.root.add(A);
    disp = stageDisplay(); S.root.add(disp);
    disp.paint((g, w, h) => {
      const r = screen(g, w, h, { title: VP.SCR.title, tag: 'example' });
      g.font = `500 42px ${FONTS.mono}`; g.fillStyle = PAL.dim; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
      D.ex.finishMenu.text.split('\n').filter((l) => !l.startsWith('```')).forEach((l, i) => g.fillText(l, r.x, r.y + 42 + i * 64));
    }, 'end');
    disp.screenMat.color.setScalar(0.4);
    // beat 1: the test tile on the commits card, two reviewer lamps
    tTile = testTile('test', { h: 0.05 }); S.root.add(tTile);
    tTile.slab.renderOrder = 19; tTile.children[1].renderOrder = 20;   // drawn after the rack cards (renderOrder 10–13)
    lamps = [subagentLight(), subagentLight()]; lamps.forEach((l) => S.root.add(l));
    // beat 2: cost rows
    ROW.z.forEach((z, r) => {
      for (let i = 0; i < ROW.n; i++) {
        const tl = K.tile({ text: 'task', h: 0.05, color: 'rgba(16,20,26,0.92)', ink: PAL.dim, size: 56 });
        tl.position.set(ROW.x0 + i * ROW.dx, 0.016, z); tl.rotation.set(-Math.PI / 2, 0, 0); S.root.add(tl); slots[r].push(tl);
      }
      const m = K.glass({ w: 0.46, h: 0.14, res: 1600, solid: true, draw: meterFace(r ? 'inline' : 'subagent-driven', 0) });
      m.userData.name = r ? 'inline' : 'subagent-driven'; S.root.add(m); meters.push(m);
    });
    topLights = [subagentLight(), subagentLight()]; topLights.forEach((l) => S.root.add(l));
    botWhite = agentLight({ halo: 3.6 }); S.root.add(botWhite);
    botViolet = subagentLight(); S.root.add(botViolet);
    // beat 3: dotted path around gate 2, the hooks card
    const dm = new THREE.MeshBasicMaterial({ color: '#f4f7fb', toneMapped: false, transparent: true, opacity: 0 });
    for (let k = 0; k < 46; k++) { const d = new THREE.Mesh(dotGeo, dm.clone()); S.root.add(d); dots.push(d); }
    const g0 = VP.measureCtx();
    const hh = (28 * 1.5 + 28 * 1.45 + 3 + 18 + 22.4 * 27 * 1.55 + 30) / CRES;
    hooks = K.glass({ w: 0.8, h: hh, res: CRES, solid: true, draw: hooksFace }); S.root.add(hooks);
    // beat 4: README card + the diagnosing skill card
    L.readme = VP.richLayout(g0, D.ex.readmeWrong.text, 1.12 * CRES - 120, 44, { lh: 1.34 });
    L.rFire = VP.span(L.readme, 'a skill fires when it shouldn\'t,'); L.rSilent = VP.span(L.readme, 'stays silent when it should');
    L.rDiag = VP.span(L.readme, 'diagnosing-superpowers');
    readme = K.glass({ w: 1.12, h: (30 * 1.5 + 30 * 1.45 + 3 + 26 + L.readme.H + 40) / CRES, res: CRES, solid: true, draw: readmeFace([]) }); S.root.add(readme);
    skill = K.glass({ w: 0.44, h: 0.56, res: 2000, solid: true, draw: skillFace(DIAG) }); S.root.add(skill);
    // beat 5: telemetry note
    L.tel12 = VP.richLayout(g0, TEL12, 1.12 * CRES - 120, 44, { lh: 1.36 });
    L.s1 = [0, L.tel12.plain.indexOf('It includes')]; L.s2 = [L.s1[1], L.tel12.plain.length];
    L.hLogo = VP.span(L.tel12, 'loaded from our website.'); L.hVer = VP.span(L.tel12, 'It includes the version of Superpowers in use.');
    L.teloff = VP.richLayout(g0, TELOFF, 1.12 * CRES - 120, 44, { lh: 1.36 });
    L.varSpan = VP.span(L.teloff, D.telemetryEnv);
    tele = K.glass({ w: 1.12, h: (30 * 1.5 + 30 * 1.45 + 3 + 26 + L.tel12.H + 30 + L.teloff.H + 44) / CRES, res: CRES, solid: true, draw: teleFace({ a1: 0, a2: 0, a3: 0, v: 0, hl: [] }) }); S.root.add(tele);
    // beats 6–7: requests and the design card
    smallTile = requestTile(D.smallRequest, { h: 0.06 }); S.root.add(smallTile);
    bigTile = requestTile(D.session[0].text, { h: 0.06 }); S.root.add(bigTile);
    design = K.glass({ w: 0.42, h: 0.28, res: 2000, solid: true, draw: artefactFace('design') }); S.root.add(design);
  },

  draw(ctx, t, env) {
    const c = K.cues(env), dur = env.dur, s = (i) => c.s(i), w = (x, n = 1) => c.word(x, n) ?? 0;
    const T = {
      design: w('design'), plan: w('plan'), fail: w('fail'), eyes: w('eyes'), costs: w('costs'), inline: w('inline'), instr: w('instructions'),
      block: w('block'), fire: w('fire'), silent: w('silent'), diag: w('diagnosing'), logo: w('logo'), version: w('version'), variable: w('variable'),
      does: w('does'), bigger: w('bigger'), spec: w('spec'), speckit: w('spec-kit'), sp: w('superpowers'), mit: w('mit'),
    };
    const endP = K.ep(t, c.e(10) + 0.02, 0.9);
    const showA = (a0, a1, d0 = 0.5, d1 = 0.5) => K.ep(t, a0, d0, K.ease.inOut) * (1 - K.ep(t, a1, d1, K.ease.inOut));

    // ── beat 1: the rack as the record ──
    const recA = 1 - K.ep(t, s(2) + 0.6, 0.8, K.ease.inOut) * (1 - K.ep(t, s(9) + 0.6, 1.2));   // dims while away, glows again at the end
    {
      const word = [T.design, T.plan, null, T.fail];
      [0, 1, 3].forEach((k) => {
        R.reveal(k, 1);
        const on = K.ep(t, (word[k] ?? 0) - 0.1, 0.4), pulse = Math.sin(Math.PI * K.prog(t, (word[k] ?? 0) - 0.1, 1.0));
        const endGlow = K.ep(t, s(9) + 1.2, 1.0) * 0.8;
        R.lit(k, Math.max(0.15 + 0.35 * on + 0.9 * pulse, endGlow) * recA);
        R.cards[k].glow(K.lerp(0.62, 1.0, Math.max(on, endGlow)) + 0.25 * pulse, 1);
        R.cards[k].syncBack();
      });
      R.reveal(2, 0);
      // the test tile on the commits card: red (seen failing) → green
      const cc = R.cards[3]; R.updateMatrixWorld(true);
      tTile.position.copy(cc.localToWorld(V(0.19, 0.145, 0.03))); tTile.rotation.set(0, RRY, 0);
      const flip = K.ep(t, T.fail + 0.35, 0.35);
      tTile.state(flip, 0.6 + 0.9 * Math.sin(Math.PI * K.prog(t, T.fail - 0.15, 0.9)));
      tTile.glow(1, showA(0.5, s(2) + 0.4, 0.6));
      // two reviewer lamps
      lamps.forEach((l, i) => {
        l.place(...(cc.localToWorld(V(0.39, 0.155 - i * 0.1, 0.02)).toArray()));
        const on = K.ep(t, T.eyes - 0.25 + i * 0.25, 0.4, K.ease.out);
        l.show(on * (1 - K.ep(t, s(2) + 0.3, 0.5))); l.pulse(Math.sin(Math.PI * K.prog(t, T.eyes - 0.25 + i * 0.25, 0.8)));
      });
    }

    // ── beat 2: the cost (amber, illustrative) ──
    const costA = showA(s(2) + 0.05, s(4) - 0.5, 0.8, 0.6);
    {
      const tt = (i) => s(3) + 0.12 + i * 0.86;
      const walk = (u) => K.clamp((u - (s(3) + 0.1)) / 4.3);
      const wu = walk(t);
      slots.forEach((row, r) => row.forEach((tl, i) => {
        const done = r === 0 ? K.ep(t, tt(i) + 0.72, 0.25) : K.ep(t, s(3) + 0.1 + (i + 0.5) / ROW.n * 4.3, 0.25);
        const rise = K.ep(t, s(2) + 0.15 + i * 0.06 + r * 0.12, 0.6, K.ease.out);
        tl.position.y = 0.016 - 0.03 * (1 - rise);
        tl.rim(done > 0.5 ? COL.green : COL.amber, done > 0.5 ? 0.55 : 0.12 * costA);
        tl.faceMat.color.setScalar(K.lerp(0.7, 1.05, done));
        tl.glow(tl.faceMat.color.r, costA * K.smooth(rise * 1.5));
      }));
      // top row: per task an implementer then a reviewer light (both violet), then gone
      const cur = Math.max(-1, Math.min(ROW.n - 1, Math.floor((t - s(3) - 0.12) / 0.86)));
      topLights.forEach((l, k) => {
        if (cur < 0 || t > tt(ROW.n - 1) + 0.86) { l.show(0); return; }
        const t0 = tt(cur) + k * 0.36, pp = K.prog(t, t0, 0.5);
        l.place(ROW.x0 + cur * ROW.dx + (k ? 0.045 : -0.045), 0.07 + 0.06 * K.ease.out(pp), ROW.z[0]);
        l.show(Math.sin(Math.PI * pp) * costA); l.pulse(0.5);
      });
      // bottom row: one white light walks every task, one violet reviewer at the end
      botWhite.place(ROW.x0 + wu * (ROW.n - 1) * ROW.dx, 0.085, ROW.z[1]);
      botWhite.show(costA * K.ep(t, s(3) - 0.2, 0.4) * (1 - K.ep(t, s(3) + 4.6, 0.5)));
      const rv = K.prog(t, s(3) + 4.7, 1.6);
      botViolet.place(ROW.x0 + (ROW.n - 0.25) * ROW.dx, 0.08 + 0.05 * K.ease.out(rv), ROW.z[1]);
      botViolet.show(Math.sin(Math.PI * rv) * costA); botViolet.pulse(0.6);
      // meters (no numbers)
      const fTop = 0.1 + 0.8 * K.clamp((t - s(3) - 0.12) / (0.86 * ROW.n));
      const fBot = 0.07 + 0.2 * wu + 0.08 * K.smooth(rv * 2);
      meters.forEach((m, r) => {
        const f = r ? fBot : fTop;
        m.repaint(meterFace(m.userData.name, f), Math.round(f * 200));
        m.position.set(ROW.meterX, 0.1, ROW.z[r] - 0.02); m.glow(1, costA);
      });
    }

    // ── beat 3: wide corridor, bars go glass-clear, the agent light walks around gate 2 ──
    const wideA = showA(s(4) - 0.6, s(5) + 0.2, 0.6, 0.5);
    const clear = K.ep(t, T.instr - 0.1, 0.9, K.ease.inOut);
    {
      // the path: entrance → gate 1 → around gate 2 (outside its right post) → back on the axis
      const z0 = POS.entrance.at[2], z1 = -2.05;
      const P = (u) => { const z = K.lerp(z0, z1, u); const b = K.clamp((-0.45 - z) / 1.3); return [0.64 * Math.sin(Math.PI * b), BAR, z]; };
      const u = K.ease.inOut(K.prog(t, s(4) + 0.15, 3.1));
      const p = P(u);
      A.place(...p); A.show(K.ep(t, s(4) - 0.2, 0.4) * (1 - K.ep(t, s(5) + 0.2, 0.4)));
      dots.forEach((d, k) => {
        const uk = (k + 0.5) / dots.length, q = P(uk);
        d.position.set(q[0], 0.012, q[2]);
        d.material.opacity = K.smooth((u - uk) * 20) * (1 - K.ep(t, s(5) + 0.1, 0.5));
        d.visible = d.material.opacity > 0.01;
      });
      L.apex = P(0.5);
    }
    {
      const hi = K.ep(t, s(4) + 0.2, 0.6, K.ease.out), ho = K.ep(t, s(5) + 0.05, 0.5, K.ease.inOut);
      hooks.position.set(HOOK_AT[0] - 0.25 * ho, HOOK_AT[1] - 0.06 * (1 - hi), HOOK_AT[2]);
      hooks.glow(1, K.smooth(hi * 1.5) * (1 - ho));
    }

    // ── beat 4: README admission + diagnosing skill ──
    {
      const ri = K.ep(t, s(5) - 0.25, 0.7, K.ease.out), ro = K.ep(t, s(6) - 0.2, 0.6, K.ease.inOut);
      const h1 = K.ep(t, T.fire - 0.15, 0.5), h2 = K.ep(t, T.silent - 0.15, 0.5), h3 = K.ep(t, T.diag - 0.1, 0.4);
      const hl = [{ s: L.rFire, a: h1, under: true }, { s: L.rSilent, a: h2, under: true }, { s: L.rDiag, a: h3, band: 0.14 }];
      readme.repaint(readmeFace(hl), `${Math.round(h1 * 10)}.${Math.round(h2 * 10)}.${Math.round(h3 * 10)}`);
      readme.position.set(README_AT[0] - 0.6 * ro, README_AT[1] - 0.06 * (1 - ri), README_AT[2]);
      readme.glow(1, K.smooth(ri * 1.5) * (1 - ro));
      const si = K.ep(t, s(5) + 0.35, 0.7, K.ease.out), so = ro;
      const lit = Math.sin(Math.PI * K.prog(t, T.diag - 0.15, 1.2)), on = K.ep(t, T.diag - 0.15, 0.4);
      skill.position.set(SKILL_AT[0] + 0.5 * so, SKILL_AT[1] - 0.06 * (1 - si), SKILL_AT[2]);
      skill.glow(K.lerp(0.72, 1.05, on) + 0.3 * lit, K.smooth(si * 1.5) * (1 - so));
      skill.body.emissive.set(COL.white); skill.body.emissiveIntensity = 0.5 * lit;
    }

    // ── beat 5: the telemetry note (amber, README words only) ──
    {
      const ti = K.ep(t, s(6) + 0.05, 0.8, K.ease.out), to = K.ep(t, s(8) - 0.5, 0.4, K.ease.inOut);
      const a1 = K.ep(t, s(6) + 0.9, 0.7), a2 = K.ep(t, T.version - 1.3, 0.6), a3 = K.ep(t, s(7) - 0.05, 0.6), v = K.ep(t, T.variable - 0.05, 0.4);
      const hl = [{ s: L.hLogo, a: K.ep(t, T.logo - 0.1, 0.4), under: true, color: COL.amber, band: 0.12 }, { s: L.hVer, a: K.ep(t, T.version - 0.1, 0.4), under: true, color: COL.amber, band: 0.12 }];
      tele.repaint(teleFace({ a1, a2, a3, v, hl }), [a1, a2, a3, v, hl[0].a, hl[1].a].map((x) => Math.round(x * 10)).join('.'));
      tele.position.set(TELE_AT[0], TELE_AT[1] - 0.06 * (1 - ti), TELE_AT[2]);
      tele.glow(1, K.smooth(ti * 1.5) * (1 - to));
    }

    // ── corridor state ──
    const behind = t >= s(8) - 0.12;
    const g1Amber = K.ep(t, T.bigger + 0.1, 0.5);
    const wave = (i) => K.ep(t, T.spec - 0.4 + (i - 1) * 0.42, 0.5);
    C.gates.forEach((gt, i) => {
      let hold = 0.9 * (1 - clear) * wideA + 0.35 * (1 - wideA) * (t < s(4) ? 1 : 0);
      if (behind) hold = i === 0 ? g1Amber : wave(i);
      gt.hold(hold); gt.pass(0);
      gt.lit(behind ? 0.75 + 0.5 * (i === 0 ? g1Amber : wave(i)) : 0.85);
      gt.show(1);
      gt.lintel.syncBack();
    });
    C.entrance.lit(0.4 * wideA); C.entrance.show((1 - costA) * (behind ? 0 : 1));

    // ── beats 6–7: requests from behind gate 1 ──
    {
      const zIn = 1.35;
      // small request: straight through, then done (green edge)
      const sp = K.ease.inOut(K.prog(t, s(8) + 0.25, 1.6));
      const sz = K.lerp(zIn, -0.32, sp), done = K.ep(t, s(8) + 1.9, 0.5);
      smallTile.position.set(0, BAR + 0.02, sz);
      smallTile.rim(done > 0.5 ? COL.green : COL.blue, done > 0.5 ? 0.6 : 0.45);
      smallTile.glow(1, showA(s(8) + 0.05, s(9) - 0.1, 0.4, 0.5));
      // bigger request: held in front of gate 1 while the design card forms
      const bp = K.ease.inOut(K.prog(t, s(9) + 0.05, 1.1));
      bigTile.position.set(0, BAR + 0.02, K.lerp(zIn, 0.2, bp));
      bigTile.glow(1, showA(s(9) - 0.05, c.e(10) + 0.2, 0.4, 0.8));
      const di = K.ep(t, T.spec - 0.6, 0.8, K.ease.out);
      design.position.set(0.6, 0.64 + 0.05 * (1 - di), 0.22);
      design.glow(1, K.smooth(di * 1.5)); design.body.emissive.set(COL.green); design.body.emissiveIntensity = 0.35 * di;
    }

    // ── light ── (reverse shots: the key moves behind the camera so the floor ahead doesn't flare)
    const key = S.lights.key;
    if (behind) { key.position.set(2.6, 6.2, -9.0); key.target.position.set(0, 0.4, -2.0); key.intensity = 95; }
    else { key.position.set(-3.2, 6.5, 4.2); key.target.position.set(0, 0.4, 0); key.intensity = 120; }
    key.target.updateMatrixWorld();
    S.scene.environmentRotation.y = behind ? Math.PI : 0;              // the floor's grazing reflection stays as dark as from the front
    const acc = S.lights.accent;
    if (t < s(2)) { acc.color.set(COL.green); acc.position.set(rk(0.8)[0], 1.2, rk(0.8)[2]); acc.intensity = 0.9 * K.ep(t, 0.3, 1.0); }
    else if (t < s(4)) { acc.color.set(COL.amber); acc.position.set(-0.4, 0.9, 1.9); acc.intensity = 1.4 * costA; }
    else if (t < s(6)) { acc.color.set(COL.white); acc.position.set(0, 1.4, 1.2); acc.intensity = 0.5; }
    else if (t < s(8)) { acc.color.set(COL.amber); acc.position.set(0, 1.2, 1.3); acc.intensity = 0.7; }
    else { acc.color.set(COL.amber); acc.position.set(0, 1.3, -2.2); acc.intensity = 0.9 * wave(4); }

    // ── camera ──
    const R0 = { pos: rk(1.95, -0.05, 0.27), look: rk(0, 0, 0.04), fov: 36, blur: 0.8, focus: rk(0.1) };
    const R1 = { pos: rk(1.42, -0.12, 0.12), look: rk(0, -0.06, -0.04), fov: 36, blur: 0.9, focus: RK.slots[0] };
    const R2 = { pos: rk(1.3, 0.06, 0.34), look: rk(0, 0.08, 0.2), fov: 36, blur: 0.9, focus: RK.slots[3] };
    const R3 = { pos: rk(1.62, 0.2, 0.3), look: rk(0, 0.22, 0.16), fov: 36, blur: 0.8, focus: RK.slots[3] };
    const CK = { pos: [-0.33, 1.12, 3.22], look: [-0.33, 0.08, 1.62], fov: 38, blur: 0.5, focus: [-0.3, 0.05, 1.68] };
    const WK = { pos: [-1.35, 1.62, 2.75], look: [0.1, 0.38, -1.15], fov: 38, blur: 0.4, focus: [0.1, 0.5, -0.8] };
    const DK = { pos: [0.04, 0.86, 2.78], look: [0.04, 0.72, 1.06], fov: 36, blur: 0.4, focus: README_AT };
    const DK2 = { pos: [0.32, 0.82, 2.55], look: [0.3, 0.72, 1.08], fov: 36, blur: 0.5, focus: SKILL_AT };
    const TK = { pos: [0.1, 0.92, 2.42], look: [0.02, 0.78, 0.5], fov: 36, blur: 0.6, focus: TELE_AT };
    const TK2 = { pos: [0.08, 0.86, 2.3], look: [0.02, 0.7, 0.5], fov: 36, blur: 0.6, focus: TELE_AT };
    const BK = { pos: [0.08, 0.86, -1.48], look: [0.0, 0.68, 1.0], fov: 40, blur: 0.7, focus: [0, 0.75, 0] };
    const BK2 = { pos: [0.1, 0.86, -1.62], look: [0.0, 0.68, 1.0], fov: 40, blur: 0.7, focus: [0, 0.75, 0] };
    const EK = { pos: [0.1, 0.84, -5.6], look: [0.0, 0.66, 0.6], fov: 44, blur: 0.7, focus: [0, 0.75, -3.3] };
    S.cam(t, [
      { t: 0, ...R0 },
      { t: 0.5, ...R0 },
      { t: T.design + 0.4, ...R1 },
      { t: s(1) + 2.7, ...R1, pos: rk(1.38, -0.12, 0.12) },
      { t: T.fail + 0.2, ...R2 },
      { t: T.eyes - 0.6, ...R2, pos: rk(1.27, 0.06, 0.34) },
      { t: T.eyes + 0.3, ...R3 },
      { t: s(2) + 0.1, ...R3, pos: rk(1.58, 0.2, 0.3) },
      { t: s(3) - 0.2, ...CK },
      { t: s(4) - 0.6, ...CK, pos: [-0.32, 1.1, 3.12] },
      { t: s(4) + 0.6, ...WK },
      { t: s(5) - 0.2, ...WK, pos: [-1.3, 1.6, 2.62] },
      { t: s(5) + 0.8, ...DK },
      { t: T.diag - 0.6, ...DK, pos: [0.05, 0.86, 2.72] },
      { t: T.diag + 0.4, ...DK2 },
      { t: s(6) - 0.1, ...DK2, pos: [0.32, 0.82, 2.5] },
      { t: s(6) + 0.9, ...TK },
      { t: s(7) - 0.3, ...TK, pos: [0.1, 0.92, 2.34] },
      { t: s(7) + 0.6, ...TK2 },
      { t: s(8) - 0.12, ...TK2, pos: [0.08, 0.86, 2.24] },
      { t: s(8) - 0.12, ...BK, cut: true },
      { t: T.spec - 0.3, ...BK2 },
      { t: s(10) + 0.9, ...EK, ease: 'smooth' },
      { t: dur, ...EK, pos: [0.12, 0.88, -5.85], ease: 'smooth' },
    ]);
    [hooks, readme, skill, tele, smallTile, bigTile, design].forEach((o) => K.faceCamera(o, S.camera));
    meters.forEach((m) => m.lookAt(S.camera.position));
    S.render(ctx, 1, t);

    // ── type over the picture ──
    const cap = (txt, a0, a1, o = {}) => { const p = K.ep(t, a0, 0.6) * (1 - K.ep(t, a1, 0.4)); if (p > 0) { K.scrim(ctx, { x: 60, y: K.H - 110, w: 1300, h: 230, alpha: p * 0.7 }); K.caption(ctx, txt, { p, width: 1400, ...o }); } };
    cap('What you get: a record you can read.', 0.5, s(2) - 0.1);
    {
      const cc = R.cards[3];
      K.label(ctx, S, lamps[0].position, D.verdicts.spec[0], { p: K.ep(t, T.eyes - 0.1, 0.5), alpha: 1 - K.ep(t, s(2) + 0.2, 0.4), dx: 60, dy: -60, size: 34, dot: COL.violet });
      K.label(ctx, S, lamps[1].position, `Task quality: ${D.verdicts.quality[0]}`, { sub: 'task-reviewer-prompt.md:163-185', p: K.ep(t, T.eyes + 0.15, 0.5), alpha: 1 - K.ep(t, s(2) + 0.2, 0.4), dx: 60, dy: 50, size: 34, dot: COL.violet });
      K.label(ctx, S, cc.localToWorld(V(0.19, 0.18, 0.03)), 'a test you saw fail, then pass', { p: K.ep(t, T.fail + 0.1, 0.5), alpha: 1 - K.ep(t, T.eyes - 0.4, 0.4), dx: 70, dy: -110, size: 32, dot: COL.green });
    }
    // cost labels quote the sources
    K.label(ctx, S, [ROW.x0 + 2.5 * ROW.dx, 0.03, ROW.z[0]], TOP_Q, { sub: 'skills/writing-plans/SKILL.md:191', p: K.ep(t, s(3) + 0.3, 0.5), alpha: costA, dx: -40, dy: -170, size: 34, dot: COL.violet });
    K.label(ctx, S, [ROW.x0 + 2.5 * ROW.dx, 0.03, ROW.z[1]], BOT_Q, { sub: 'skills/executing-plans/SKILL.md:14', p: K.ep(t, T.inline - 0.6, 0.5), alpha: costA, dx: -40, dy: 120, size: 34, dot: PAL.text });
    // instructions, not checks
    K.label(ctx, S, hooks.localToWorld(V(0.05, hooks.userData.h / 2 - 0.012, 0.02)), 'the only hook: it adds text, it blocks nothing', { sub: 'our reading of hooks/hooks.json', p: K.ep(t, T.instr + 0.2, 0.5), alpha: 1 - K.ep(t, s(5) - 0.15, 0.3), dx: -30, dy: -120, size: 32, dot: PAL.text });
    if (L.apex) K.label(ctx, S, [L.apex[0], 0.02, L.apex[2]], 'illustrative', { p: K.ep(t, T.block - 0.4, 0.4), alpha: 1 - K.ep(t, s(5) - 0.15, 0.3), dx: 60, dy: 70, size: 28, dot: PAL.text });
    // small request
    K.label(ctx, S, smallTile.position.clone().add(V(0, 0.035, 0)), `“${QUICK}”`, { sub: 'skills/brainstorming/SKILL.md:22-23', p: K.ep(t, s(8) + 1.6, 0.5), alpha: 1 - K.ep(t, s(9) - 0.2, 0.4), dx: -60, dy: -190, size: 32, dot: COL.blue });
    cap('Small, clear requests go straight through.', s(8) + 0.4, s(9) - 0.1);
    K.label(ctx, S, bigTile.position.clone().add(V(0, 0.035, 0)), 'the acceptance-test message', { sub: 'AGENTS.md:86', p: K.ep(t, s(9) + 0.6, 0.5), alpha: 1 - K.ep(t, s(10) - 0.3, 0.4), dx: -60, dy: -150, size: 30, dot: COL.blue });
    // the spec-kit contrast (our type, no logos)
    {
      const a = K.ep(t, s(10) + 0.1, 0.6) * (1 - K.ep(t, c.e(10) - 0.1, 0.5)), b = K.ep(t, T.sp - 0.1, 0.5) * (1 - K.ep(t, c.e(10) - 0.1, 0.5));
      if (a > 0) {
        K.scrim(ctx, { x: 60, y: K.H - 150, w: 1500, h: 420, alpha: a * 0.85 });
        ctx.save(); ctx.globalAlpha = a; ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = 16; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
        const x = 120, y0 = K.H - 360;
        ctx.font = `600 46px ${FONTS.sans}`; ctx.fillStyle = PAL.text; ctx.fillText('spec-kit: you run each step', x, y0);
        ctx.font = `500 30px ${FONTS.sans}`; ctx.fillStyle = '#c3ccd5';
        const q = `“${D.specKit.line}”`, words = q.split(' '); let line = '', yy = y0 + 48;
        for (const wd of words) { if (ctx.measureText(`${line} ${wd}`).width > 1150 && line) { ctx.fillText(line, x, yy); yy += 38; line = wd; } else line = line ? `${line} ${wd}` : wd; }
        ctx.fillText(line, x, yy);
        ctx.font = `500 22px ${FONTS.mono}`; ctx.fillStyle = PAL.dim; ctx.fillText(D.specKit.src, x, yy + 34);
        ctx.globalAlpha = b; ctx.font = `600 46px ${FONTS.sans}`; ctx.fillStyle = PAL.text; ctx.fillText('superpowers: the skills trigger themselves', x, yy + 110);
        ctx.restore();
      }
    }

    let src = '';
    if (t < T.eyes - 0.2) src = D.srcTag(`${D.artefacts[0].src} · ${D.artefacts[1].src}`);
    else if (t < s(2) + 0.5) src = D.srcTag('skills/subagent-driven-development/task-reviewer-prompt.md:163-185');
    else if (t < s(4) - 0.3) src = D.srcTag('skills/writing-plans/SKILL.md:191 · skills/executing-plans/SKILL.md:14');
    else if (t < s(5) - 0.2) src = D.srcTag(`${D.ex.hooksJson.path}:${D.ex.hooksJson.lines}`);
    else if (t < s(6) - 0.2) src = D.srcTag(`README.md:328 · ${DIAG.path}`);
    else if (t < s(8) - 0.12) src = D.srcTag(`${D.ex.readmeTelemetry.path}:${D.ex.readmeTelemetry.lines}`);
    else if (t < s(9)) src = D.srcTag(`${D.ex.quickTask.path}:22-23`);
    else if (t < s(10)) src = D.srcTag('AGENTS.md:86 · skills/brainstorming/SKILL.md:245-246');
    else src = '';
    K.source(ctx, src, { alpha: K.ep(t, 0.6, 0.5) * (1 - endP) });

    K.endCard(ctx, meta, { p: endP, line: 'Skills that make your coding agent design, plan and test first.' });
    K.finish(ctx, t, { dur });
  },
};
