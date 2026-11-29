// 06-verdict — kajisho5/ffmpeg-skill, style phosphor.
// Opens on use's last frame (the crop window moved) and clears it. What you get: "measured, not assumed" in double
// size over README.md:9 and the five report labels. What it costs (striking shot): three context bars filling to the
// README's own tools/list sizes, the default 12 lit on "eighteen"; the wall of 42 as a 12-bright / 30-dim strip; a
// timeline from 2026-09-03 to 4.20.2 raining 271 version ticks; the pinned install (e.g.). Then the unverified list
// (it measures, it doesn't judge), the Mac note and the licence; the end card; the camera pulls back to the room.
import * as T from '/engine/styles/phosphor.js';
import { D } from './_data.js';
import { flash, wipe, cursor2, statusSteps, marked, frameTag } from './_01-hook-parts.js';
import { at, cx, warnScreen, NUMBERS_LINE } from './_05-use-parts.js';

let S = null;
const SETTLED = { tFrame: -60, tCrop: -60, tThrows: -60, tFaces: -60, tPicks: -60 };   // use's last frame, fully drawn

export default {
  async setup() { S = T.tube({ phosphor: 'amber', size: 30 }); },

  draw(ctx, t, env) {
    const c = T.cues(env), w = (s, t0 = 0, fb = t0) => at(c, s, t0, fb), V = D.layout.verdict, last = S.rows - 1;
    const s1 = c.s(1), tReports = w('reports', s1, s1 + 3.8), tMeasured = w('measured', s1, s1 + 4.9);
    const s2 = c.s(2), s3 = c.s(3), tEighteen = w('eighteen', s3, s3 + 3.1), tEstimate = w('estimate', s3, s3 + 6.6);
    const s4 = c.s(4), tStable = w('stable', s4, s4 + 2.2), tBeta = w('beta', c.s(5), c.s(5) + 1);
    const s6 = c.s(6), tMonths = w('months', s6, s6 + 1), tVersions = w('versions', s6, s6 + 2.2), tDay = w('day', s6, s6 + 3.4), tSo = w('so', tDay, tDay + 0.25);
    const s7 = c.s(7), tD = s7 + 0.4, tJudge = w('judge', s7, s7 + 1), tCut = w('cut', c.s(8), c.s(8) + 0.5), tCap = w('caption', c.s(8), c.s(8) + 1.3);
    const s9 = c.s(9), tFull = w('full', s9, s9 + 1.4), tPlain = w('plain', s9, s9 + 2.8), tCap2 = w('caption', s9, s9 + 4);
    const s10 = c.s(10), tMit = w('mit', s10, s10 + 0.9), tKeeps = w('ffmpeg', s10, s10 + 2.2);
    const s11 = c.s(11), tPull = env.dur - 1.75;

    T.clear(S);
    if (t < 0.45) {
      // ── in: use's last frame, cleared top-down ──
      warnScreen(S, t, SETTLED);
      T.status(S, last, 'README.md:465,623-624', D.src('README.md'));
      wipe(S, t, 0.2);
    } else if (t < s2 + 0.25) {
      // ── what you get ──
      const cap = 'measured, not assumed', cc = cx(S, cap, 2), nCap = T.typed(t, s1, 30);
      T.text(S, cc, 4, cap, { scale: 2, tone: 'bright', n: nCap });
      // "measured" goes inverse when it is said
      if (flash(t, tMeasured)) T.text(S, cc, 4, 'measured', { scale: 2, tone: 'bright', inverse: true });
      if (nCap > 0 && nCap < cap.length) cursor2(S, cc + 2 * nCap, 4, t, { tone: 'bright', on: true });
      // README.md:9, a line at a time
      const sub = D.readme.sub, cut = sub.lastIndexOf(' ', 84), subL = [sub.slice(0, cut), sub.slice(cut + 1)];
      subL.forEach((s, i) => T.text(S, cx(S, s), 8.2 + i, s, { tone: 'fg', n: T.typed(t, s1 + 0.9 + i * 0.6, 150) }));
      // what the agent hands back: the five report labels (SKILL.md:87-91) and where their numbers come from (SKILL.md:84)
      const labs = ['Done:', 'Steps:', 'Check:', 'Look:', 'Notes:'], gap = 3, lw = labs.join(' '.repeat(gap)).length;
      let col = cx(S, 'x'.repeat(lw));
      labs.forEach((s, i) => { T.text(S, col, 12.4, s, { tone: 'dim', n: T.typed(t, tReports + i * 0.12, 40) }); col += s.length + gap; });
      const nNum = T.typed(t, tReports + 0.75, 60), ncol = cx(S, NUMBERS_LINE);
      T.text(S, ncol, 13.6, NUMBERS_LINE, { tone: 'fg', n: nNum });
      if (nNum > 0) T.cursor(S, ncol + Math.min(nNum, NUMBERS_LINE.length), 13.6, t, { on: nNum < NUMBERS_LINE.length ? true : undefined });
      statusSteps(S, t, [
        { t0: 0.5, left: 'README.md:9', right: D.src('README.md') },
        { t0: tReports, left: 'README.md:9 · SKILL.md:84-91', right: D.src() },
      ]);
      wipe(S, t, s2);
    } else if (t < tD + 0.25) {
      // ── what it costs: tools/list over MCP, the README's own measurement (README.md:431-438, self-reported) ──
      const h1 = 'tools/list over MCP', h2 = 'Measured JSON-RPC response · ' + D.readme.mcpNote;
      const e1 = T.text(S, 2, 1, h1, { tone: 'bright', n: T.typed(t, s2 + 0.3, 55) });
      T.text(S, e1 + 2, 1, h2, { tone: 'dim', n: T.typed(t, s2 + 0.75, 90) });
      const c0 = 2, bw = 86, MAX = D.readme.mcpTable[2].kB;
      D.readme.mcpTable.forEach((m, i) => {
        const r = V.barsRow + i * 2.5, t0 = s3 + 0.15 + i * 0.5, hot = !!m.narrated, lit = t >= tEighteen;
        const tone = !lit ? 'fg' : hot ? 'bright' : 'dim', inv = hot && flash(t, tEighteen);
        const num = `${m.kB.toFixed(1)} kB · ~${m.tokens.toLocaleString('en-US')} tokens`;
        T.text(S, c0, r - 1, m.label, { tone, inverse: inv, n: T.typed(t, t0 - 0.1, 70) });
        if (t >= t0) T.bar(S, c0, r, bw, (m.kB / MAX) * T.ease.out(T.prog(t, t0, 0.3)), { tone: lit && !hot ? 'dim' : hot && lit ? 'bright' : 'fg' });
        T.text(S, c0 + bw - num.length, r - 1, num, { tone, inverse: inv, n: T.typed(t, t0 + 0.3, 70) });
      });
      const note = 'self-reported · Token counts depend on the client and tokenizer.';   // README.md:437-438
      T.text(S, c0, V.barsRow + 6.2, note, { tone: 'faint', weight: 700, n: T.typed(t, tEighteen + 0.8, 70) });

      // the wall of 42 as one strip in D.toolList order: 12 stable (core) bright, 30 beta dim (README.md:392)
      const list = D.toolList, sc = 4, nShown = Math.floor(T.clamp((t - s4) / 1.1) * list.length + 1e-6);
      list.forEach((tl, i) => {
        if (i >= nShown) return;
        const p = T.xy(S, sc + i, V.stripRow);
        if (tl.core) { S.g.save(); S.g.fillStyle = S.col.bright; S.g.fillRect(p.x + 2, p.y + 7, S.cw - 4, S.ch - 14); S.g.restore(); }
        else T.text(S, sc + i, V.stripRow, '░', { tone: 'dim' });
      });
      const after = sc + list.length + 3;
      const e12 = T.text(S, after, V.stripRow, '12 stable', { tone: 'bright', inverse: flash(t, tStable), n: T.typed(t, tStable, 40) });
      T.text(S, e12 + 3, V.stripRow, '30 beta', { tone: 'dim', n: T.typed(t, tBeta, 40) });

      // young and fast: 2026-09-03 → 4.20.2 on 2026-11-27, with 271 tagged versions raining onto the line
      const r0 = 4, r1 = 88, tr = V.timelineRow, right = '2026-11-27 · v4.20.2';
      T.text(S, r0, tr - 1, '2026-09-03', { tone: 'dim', n: T.typed(t, s6 + 0.1, 50) });
      T.text(S, r1 + 1 - right.length, tr - 1, right, { tone: 'fg', n: T.typed(t, s6 + 0.3, 50) });
      const days = '85 days';
      T.text(S, cx(S, days), tr - 1, days, { tone: 'dim', n: T.typed(t, tMonths, 30) });
      T.rule(S, r0, r1, tr, { p: T.ep(t, s6 + 0.15, 0.6, T.ease.inOut), tone: 'fg', lw: 2 });
      const N = D.numbers.tags.value, x0 = T.xy(S, r0, tr).cx, x1 = T.xy(S, r1, tr).cx, cy = T.xy(S, r0, tr).cy, span = Math.max(0.6, tDay - tVersions);
      if (t > tVersions) {
        const g = S.g; g.save(); g.strokeStyle = S.col.fg; g.lineWidth = 1.7;
        for (let k = 0; k < N; k++) {
          const age = t - (tVersions + (k / N) * span); if (age <= 0) break;
          const u = (k + 0.5 + (T.hash(k * 1.7 + 3) - 0.5) * 0.7) / N, x = Math.round(T.lerp(x0, x1, u)) + 0.5;
          const dy = -28 * (1 - T.ease.out(T.clamp(age / 0.2))), h = 7 + 9 * T.hash(k * 4.1 + 1);
          g.globalAlpha = T.smooth(age / 0.08); g.beginPath(); g.moveTo(x, cy - 3 - h + dy); g.lineTo(x, cy - 3 + dy); g.stroke();
        }
        g.restore();
      }
      const cnt = '271 tagged versions · GitHub API · 27 Nov 2026', sch = ' · even spacing, schematic';
      const ec = T.text(S, r0, tr + 1, cnt, { tone: 'dim', n: T.typed(t, tVersions + 0.2, 80) });
      T.text(S, ec, tr + 1, sch, { tone: 'faint', weight: 700, n: T.typed(t, tVersions + 0.85, 80) });
      // so pin one (README.md:853,865; the README's own example pins 4.1.3, this version is an e.g.)
      const pin = 'npx ffmpeg-skill@4.20.2', nPin = T.typed(t, tSo, 65), pr = tr + 2.4;
      if (t > tSo - 0.15) T.text(S, r0, pr, '$ ', { tone: 'dim' });
      T.text(S, r0 + 2, pr, pin, { tone: 'bright', n: nPin });
      if (t > tSo - 0.15) T.cursor(S, r0 + 2 + Math.min(nPin, pin.length), pr, t, { on: nPin < pin.length ? true : undefined });
      T.text(S, r0 + 2 + pin.length + 4, pr, 'e.g. · README.md:853,865', { tone: 'faint', weight: 700, n: T.typed(t, tSo + 0.4, 60) });

      statusSteps(S, t, [
        { t0: s2 + 0.3, left: 'README.md:431-438', right: D.src('README.md') },
        { t0: s4, left: 'README.md:392 · scripts/_contract.py:2074', right: D.src('README.md') },
        { t0: s6, left: 'GitHub API tags, 27 Nov 2026 · README.md:865', right: D.src() },
      ]);
      wipe(S, t, tD);
    } else if (t < s11 + 0.25) {
      // ── it measures, it doesn't judge: UNVERIFIED (scripts/_common/emit.py:630-645, a subset) ──
      const b = [10, 2, 82, 10], title = 'unverified';
      T.box(S, ...b, { p: T.ep(t, tD + 0.25, 0.55, T.ease.inOut), title });
      frameTag(S, b[0] + 2 + title.length + 3, b[1], ' subset ', { n: T.typed(t, tD + 0.7, 30) });
      const named = { cut: tCut, caption: tCap };
      D.code.unverified.forEach(([tool, props], i) => {
        const t0 = named[tool], on = t0 != null && t >= t0, r = b[1] + 1 + i;
        const n = T.typed(t, tD + 0.55 + i * 0.07, 140);
        T.text(S, b[0] + 3, r, tool.padEnd(9) + props.join(', '), { tone: on ? 'bright' : 'dim', inverse: on && flash(t, t0), n });
      });
      const dec = D.skill.decides;
      T.text(S, cx(S, dec), 11.5, dec, { tone: 'bright', n: T.typed(t, tJudge + 0.1, 60) });
      // on a Mac: the full build (README.md:816)
      const lc = 2, vc = 11, mac = '$ brew install ffmpeg-full', macR = 13.6;
      T.text(S, lc, macR, 'macOS', { tone: 'dim', n: T.typed(t, s9 + 0.2, 40) });
      const nMac = T.typed(t, s9 + 0.35, 55);
      marked(S, vc, macR, mac, { tone: 'bright', mark: 'ffmpeg-full', markTone: 'bright', markInverse: flash(t, tFull), n: nMac });
      const plain = 'The plain ffmpeg formula lacks the subtitles, drawtext and zscale filters';
      marked(S, vc, macR + 1, plain, { tone: 'dim', mark: 'subtitles, drawtext and zscale', markTone: t >= tCap2 ? 'bright' : 'dim', markInverse: flash(t, tCap2), n: T.typed(t, tPlain, 85) });
      // licence (LICENSE; README.md:917)
      const licR = 16.3;
      T.text(S, lc, licR, 'licence', { tone: 'dim', n: T.typed(t, s10 + 0.1, 40) });
      if (t >= tMit - 0.1) T.text(S, vc, licR, 'MIT', { tone: 'bright', inverse: flash(t, tMit) });
      T.text(S, vc + 3, licR, ' · FFmpeg has its own license.', { tone: 'dim', n: T.typed(t, tKeeps, 50) });
      // the cursor follows the last thing printed
      const cur = t >= tKeeps ? [vc + 3 + Math.min(30, T.typed(t, tKeeps, 50)), licR] : t >= tPlain ? [vc + Math.min(plain.length, T.typed(t, tPlain, 85)), macR + 1] : t > s9 + 0.35 ? [vc + Math.min(mac.length, nMac), macR] : null;
      if (cur) T.cursor(S, cur[0], cur[1], t);
      statusSteps(S, t, [
        { t0: tD + 0.25, left: 'scripts/_common/emit.py:630-645 · SKILL.md:66', right: D.src() },
        { t0: s9 + 0.2, left: 'README.md:816', right: D.src('README.md') },
        { t0: s10 + 0.1, left: 'LICENSE · README.md:917', right: D.src('README.md') },
      ]);
      wipe(S, t, s11);
    } else {
      // ── the end card, typed; then the room ──
      T.endCard(S, D.meta, { p: T.ep(t, s11 + 0.2, 2.2, T.ease.linear), t, line: D.readme.tagline });
    }

    // camera: inside the tube; after the end card has been read, back out to the monitor glowing on its desk
    const cam = T.camera(t, [
      { t: 0, ...D.cam.inside },
      { t: tPull, ...D.cam.inside },
      { t: tPull + D.cam.move, ...D.cam.half, ease: 'smooth' },
    ]);
    T.room(ctx, cam, T.render(S, { zoom: cam.zoom }), t);
    T.finish(ctx, t, { dur: env.dur });
  },
};
