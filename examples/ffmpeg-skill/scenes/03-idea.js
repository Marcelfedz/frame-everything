// 03-idea — kajisho5/ffmpeg-skill, style phosphor.
// From the room ("exit 0 is not a check") the camera pushes into the tube. The agent's raw ffmpeg line (example) is
// struck out; the real typed command from SKILL.md:124 replaces it, and a three-box flow shows the tool building the
// command itself (README.md:86,124). Striking shot: the wall of 42 tools typing itself in one breath (12 core bright,
// 30 beta dim), two of them called out with the promise each one measures (README.md:499), a wave across all 42.
// It ends on the probe → edit → check → verify ring with a packet running round it (README.md:81).
import * as T from '/engine/styles/phosphor.js';
import { D } from './_data.js';
import { flash, wipe, cursor2, statusSteps } from './_01-hook-parts.js';
import { ring, mix, wipeInside } from './_03-idea-parts.js';

const RAW = (() => { const s = D.example.rawCommand, i = s.indexOf(' -r '); return [s.slice(0, i), '    ' + s.slice(i + 1)]; })();
const CMD = D.example.typedCommand;                                   // real: SKILL.md:124
const OPTS = ['--aspect 9:16', '--width 1080', '--fit crop'];        // substrings of CMD
const WHY = (() => { const s = D.readme.oneToolPerJob, k = s.indexOf('different,') + 'different,'.length; return [s.slice(0, k), s.slice(k + 1)]; })();
const WALL = D.toolList;                                             // 42, reading order, core flagged
let S = null;

export default {
  async setup() { S = T.tube({ phosphor: 'amber', size: 30 }); },

  draw(ctx, t, env) {
    const c = T.cues(env), w = (s, n = 1, fb = 0) => c.word(s, n) ?? fb;
    const F = D.layout.idea.flow, WL = D.layout.wall, LOOP = D.layout.loop;
    const wWrite = w('write', 1, 2.41), wAll = w('all', 1, 3.33);
    const tS2 = c.s(2), wTyped = w('typed', 1, 4.62), wNamed = w('named', 1, 6.29), wAspect = w('aspect', 1, 7.62), wFit = w('fit', 1, 8.69);
    const tS3 = c.s(3), wBuilds = w('builds', 1, 10.03), wCommand = w('command', 1, 10.87), wNever = w('never', 1, 11.7), wRaw = w('raw', 1, 12.44);
    const tS4 = c.s(4), tS5 = c.s(5), wLoud = w('loudness', 1, 17.83), tS6 = c.s(6), wCut = w('cut', 1, 20.09), tS7 = c.s(7), w42 = w('fortytwo', 1, 24.1);
    const tS8 = c.s(8), tS9 = c.s(9), wRing = ['probe', 'edit', 'check', 'verify'].map((s, i) => w(s, 1, tS8 + i * 0.45));
    const tClear1 = 0.5, tClear2 = tS4 - 0.05, tClear3 = tS8 - 0.3;

    T.clear(S);
    if (t < tClear1 + 0.25) {
      // ── 1: problem's last frame — the hand-over line alone, then a top-down clear while the camera pushes in ──
      const H = D.layout.handoverLine, hc = Math.floor((S.cols - 2 * H.text.length) / 2);
      T.text(S, hc, H.row, H.text, { scale: H.scale, tone: 'bright' });
      cursor2(S, hc + 2 * H.text.length, H.row, t, { tone: 'bright' });
      wipe(S, t, tClear1);
    } else if (t < tClear2 + 0.25) {
      // ── 2: the agent's raw ffmpeg (example), typed fast and dim, struck out on "all" ──
      const tR = wWrite - 0.05, cpsR = 105, nR = T.typed(t, tR, cpsR), rawLen = RAW[0].length + 4 + RAW[1].length;
      const tStrike = Math.max(wAll, tR + rawLen / cpsR + 0.05), kFade = T.ep(t, tStrike + 0.35, 0.45, T.ease.inOut);
      const rawTone = kFade > 0 ? mix(S, 'dim', 'faint', kFade) : 'dim';
      if (t > 0.9) T.text(S, 0, 0, D.example.session[1].s, { tone: rawTone, n: T.typed(t, 0.9, 40) });   // '● Running:' as in problem
      const endR = T.lines(S, 0, 1, RAW.map((s) => ({ s, tone: rawTone })), { n: nR });
      if (t > tR + 0.65) T.text(S, RAW[0].length + 3, 1, 'example', { tone: 'faint', n: T.typed(t, tR + 0.65, 30) });
      const ruleTone = mix(S, 'bright', 'fg', T.ep(t, tStrike + 0.6, 0.5));
      T.rule(S, -0.4, RAW[0].length - 0.6, 1, { p: T.ep(t, tStrike, 0.18, T.ease.inOut), tone: ruleTone, lw: 3 });
      T.rule(S, 3.6, RAW[1].length - 0.6, 2, { p: T.ep(t, tStrike + 0.12, 0.18, T.ease.inOut), tone: ruleTone, lw: 3 });
      // the waiting cursor, then the cursor riding the raw line
      if (t > 1.2 && t < tR) T.cursor(S, 0, 1, t);
      else if (endR && nR < rawLen) T.cursor(S, endR[0], endR[1], t, { on: true });

      // ── 3: one typed tool per job — the real command (SKILL.md:124), its named options marked ──
      if (t > tS2 - 0.1) T.text(S, 0, 4, '$ ', { tone: 'dim' });
      const nC = T.typed(t, wTyped, 55), endC = T.text(S, 2, 4, CMD, { tone: 'bright', n: nC });
      if (t > tS2 - 0.1 && t < tS3 + 0.3) T.cursor(S, t < wTyped ? 2 : endC, 4, t, { on: nC > 0 && nC < CMD.length ? true : undefined });
      OPTS.forEach((o, i) => {
        const k = 2 + CMD.indexOf(o);
        T.rule(S, k - 0.35, k + o.length - 0.65, 4.47, { p: T.ep(t, wNamed + i * 0.12, 0.3, T.ease.inOut), tone: 'dim', lw: 2 });
      });
      [[OPTS[0], wAspect], [OPTS[2], wFit]].forEach(([o, t0]) => { if (flash(t, t0)) T.text(S, 2 + CMD.indexOf(o), 4, o, { tone: 'bright', inverse: true }); });

      // ── 4: the tool builds the real command: named options ──▶ fit.py ──▶ ffmpeg argv ──
      const [o0, or0, o1, or1] = F.options, [f0, fr0, f1, fr1] = F.tool, [a0, ar0, a1, ar1] = F.argv;
      T.box(S, o0, or0, o1, or1, { p: T.ep(t, tS3 - 0.05, 0.4, T.ease.inOut), title: 'named options', titleTone: 'fg' });
      T.text(S, o0 + 2, or0 + 1.5, OPTS[0], { n: T.typed(t, tS3 + 0.3, 50) });
      T.text(S, o0 + 2, or0 + 2.5, OPTS[2], { n: T.typed(t, tS3 + 0.55, 50) });
      T.box(S, f0, fr0, f1, fr1, { p: T.ep(t, tS3 + 0.2, 0.4, T.ease.inOut), title: 'fit.py' });
      T.text(S, f0 + 2, fr0 + 1.5, 'builds the', { tone: 'fg', n: T.typed(t, wBuilds + 0.2, 45) });
      T.text(S, f0 + 2, fr0 + 2.5, 'real command', { tone: 'fg', n: T.typed(t, wBuilds + 0.45, 45) });
      T.arrow(S, [[o1 + 1, 8], [f0 - 1, 8]], { p: T.ep(t, wBuilds - 0.1, 0.35, T.ease.inOut) });
      T.arrow(S, [[f1 + 1, 8], [a0 - 1, 8]], { p: T.ep(t, wCommand - 0.25, 0.35, T.ease.inOut) });
      T.box(S, a0, ar0, a1, ar1, { p: T.ep(t, wCommand - 0.05, 0.4, T.ease.inOut), title: 'ffmpeg argv', titleTone: 'fg' });
      T.text(S, a0 + 2, ar0 + 1.5, 'a list', { tone: 'fg', n: T.typed(t, wCommand + 0.3, 40) });
      T.text(S, a0 + 2, ar0 + 2.5, 'no shell', { tone: 'bright', n: T.typed(t, wCommand + 0.5, 40) });

      // the README's own line (README.md:124), then a raw filter string aimed at the tool, stopped short: refused
      T.text(S, 2, 15.5, D.readme.noShell, { tone: 'dim', n: T.typed(t, wNever, 75) });
      const lab = '-vf "…"', nL = T.typed(t, wRaw - 0.1, 60);
      T.text(S, 2, 13, lab, { tone: 'fg', n: nL });
      T.text(S, 2 + lab.length, 13, '  raw filter string', { tone: 'dim', n: nL - lab.length });
      const tShot = wRaw + 0.55, tRef = tShot + 0.5;
      T.arrow(S, [[28.7, 13], [41, 13], [41, 11.7]], { p: T.ep(t, tShot, 0.5, T.ease.inOut), tone: 'dim', dash: [9, 7], lw: 2.2 });
      if (t > tRef) T.text(S, 43, 11.7, 'refused', { tone: 'bright', inverse: flash(t, tRef) });

      wipe(S, t, tClear2);
    } else if (t < tClear3 + 0.25) {
      // ── 5: the wall of 42 — every name types itself, 25 a second; core 12 bright, 30 beta dim ──
      const tW = tS4 + 0.4, rate = 25, r0 = WL.r0 - 1;   // a row higher than D.layout.wall: room for legend + two-line callout
      const c0 = WL.c0 + 1;   // centred: 5 × 15 + 'stabilize' = 84 of 93 columns
      // the header counts the names as they land and stops at 42
      const landed = T.clamp(Math.floor((t - tW) * rate) + 1, 1, WALL.length), head = `${String(landed).padStart(2)} tools · one per job`;
      T.text(S, c0, WL.headerRow - 0.3, head, { tone: 'bright', n: T.typed(t, tW - 0.05, 60) });
      let last = null;
      WALL.forEach((tool, i) => {
        const cI = i % WL.cols, rI = Math.floor(i / WL.cols), col = c0 + cI * WL.colW, row = r0 + rI * WL.rowStep;
        const tc = tW + i / rate, n = T.typed(t, tc, 110); if (n <= 0) return;
        const named = (tool.name === 'loudness' && t >= wLoud && t < tS6) || (tool.name === 'cut' && t >= wCut && t < tS7);
        const wave = flash(t, w42 + cI * 0.1 + rI * 0.03, 0.3);
        T.text(S, col, row, tool.name, { n, tone: named || wave ? 'bright' : tool.core ? 'bright' : 'dim', inverse: named || wave });
        if (t - tc < 0.14) last = [col + Math.min(n, tool.name.length), row];
      });
      if (last) T.cursor(S, last[0], last[1], t, { on: true });
      // legend (README.md:392, 504-512): the tone is the key
      const nLg = T.typed(t, tW + WALL.length / rate + 0.1, 80), legend = [['bright', 'bright'], [' = 12 core (MCP default, stable) · ', 'dim'], ['dim', 'dim'], [' = 30 beta', 'dim']];
      let lc = c0, left = nLg;
      for (const [s, tone] of legend) { T.text(S, lc, r0 + 6 * WL.rowStep + 1.6, s, { tone, n: left }); lc += s.length; left -= s.length; }

      // the callout: what two of them promise to measure (README.md:499), then why there are 42
      const B = [c0, 14.9, 88, 17.9];
      T.box(S, ...B, { p: T.ep(t, wLoud + 0.05, 0.45, T.ease.inOut) });
      const tA = wLoud + 0.35, tB = wCut + 0.2, tC = tS7 + 0.25;
      if (t < tB) { T.text(S, B[0] + 2, 16.4, D.readme.loudnessPromise, { tone: 'bright', n: T.typed(t, tA, 65) }); wipeInside(S, t, tB - 0.22, B); }
      else if (t < tC) { T.text(S, B[0] + 2, 16.4, D.readme.cutPromise, { tone: 'bright', n: T.typed(t, tB, 65) }); wipeInside(S, t, tC - 0.22, B); }
      else T.lines(S, B[0] + 2, 15.9, WHY.map((s) => ({ s, tone: 'bright' })), { t, t0: tC, cps: 75, n: undefined });

      wipe(S, t, tClear3);
    } else {
      // ── 6: probe → edit → check → verify, each box on its word; a packet runs round the ring to the end ──
      ring(S, t, { tb: wRing, ta: wRing.map((x) => x + 0.28), tp: Math.max(tS9, wRing[3] + 0.65), lap: 2.0 });
      const cap = D.readme.workflow, cc = Math.floor((S.cols - cap.length) / 2), nCap = T.typed(t, tS9 + 0.15, 55);
      T.text(S, cc, LOOP.captionRow, cap, { tone: 'dim', n: nCap });
      if (nCap > 0) T.cursor(S, cc + Math.min(nCap, cap.length), LOOP.captionRow, t, { tone: 'dim', on: nCap < cap.length ? true : undefined });
    }

    statusSteps(S, t, [
      { t0: tS2, left: 'SKILL.md:124 · README.md:86', right: D.src() },
      { t0: tS3, left: 'README.md:86,124', right: D.src() },
      { t0: tS4, left: 'README.md:392,504-512', right: D.src() },
      { t0: tS5, left: 'README.md:499', right: D.src() },
      { t0: tS8, left: 'README.md:81', right: D.src() },
    ]);

    // camera: out in the room on the hand-over line, then in through the glass; inside to the end
    const cam = T.camera(t, [
      { t: 0, ...D.cam.half },
      { t: 0.12, ...D.cam.half },
      { t: 0.12 + D.cam.move, ...D.cam.inside, ease: 'smooth' },
    ]);
    T.room(ctx, cam, T.render(S, { zoom: cam.zoom }), t);
    T.finish(ctx, t, { dur: env.dur });
  },
};
