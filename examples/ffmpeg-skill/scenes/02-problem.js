// 02-problem — kajisho5/ffmpeg-skill, style phosphor.
// An example agent session writes one long, half-remembered ffmpeg command and says "Done!"; under it the README's
// own list of what goes wrong (README.md:121), two of them pointed back into the session. Then exit 0 in double
// size, a before/after picture that washes out while the run still "finishes" (schematic), and the hand-over line
// "exit 0 is not a check" — the camera pulls out to the monitor glowing on an empty desk.
import * as T from '/engine/styles/phosphor.js';
import { D } from './_data.js';
import { flash, wipe, cursor2, statusSteps, marked, frameTag, picture, PIC } from './_01-hook-parts.js';

let S = null;

export default {
  async setup() { S = T.tube({ phosphor: 'amber', size: 30 }); },

  draw(ctx, t, env) {
    const c = T.cues(env), w = (s, n = 1, fb = 0) => c.word(s, n) ?? fb, L = D.layout.problem;
    const wAsk = w('ask', 1, c.s(2)), wWrites = w('writes', 1, c.s(2) + 1.6), wRem = w('remembers', 1, c.s(2) + 4.0);
    const tDone = c.s(3), tWhy = c.s(4), wLists = w('lists', 1, tWhy + 1.0);
    const tFail = [c.s(5), c.s(6), c.s(7), c.s(8)], wFrame = w('frame', 1, tFail[0] + 1.0), wDoneW = w('done', 1, tFail[3] + 0.6);
    const tNasty = c.s(9), tWrong = c.s(10), wExits = w('exits', 1, tWrong + 2.2), wZero = w('zero', 1, tWrong + 3.2);
    const tPics = c.s(11), wColour = w('colour', 1, tPics + 0.3), wWashed = w('washedout', 1, tPics + 2.8);
    const tLast = c.s(12), wCheck = w('check', 1, tLast + 1.0), tPull = tLast + 0.8;
    const cx2 = (str) => Math.floor((S.cols - 2 * str.length) / 2), cx1 = (str) => Math.floor((S.cols - str.length) / 2);

    T.clear(S);
    if (t < tNasty + 0.25) {
      // ── 1–5: the example session and the README's list ──
      const [s0, sr0, s1, sr1] = L.session, sp = T.ep(t, 0.15, 0.55, T.ease.inOut);
      T.box(S, s0, sr0, s1, sr1, { p: sp, title: 'agent session' });
      frameTag(S, s0 + 2 + ' agent session '.length, sr0, ' example ', { n: T.typed(t, 0.42, 30) });

      const ses = D.example.session, col = s0 + 2, row0 = sr0 + 1;
      // the request: a '> ' prompt waits, then the ask types bright (55 cps)
      const req = ses[0].s, nReq = T.typed(t, wAsk, 55);
      if (t > 0.5) T.text(S, col, row0, '> ', { tone: 'dim' });
      T.text(S, col + 2, row0, req.slice(2), { tone: 'bright', n: nReq });
      let cur = [col + 2 + Math.min(nReq, req.length - 2), row0];
      // ● Running: and the half-remembered command, fast and dim (65 cps); -r 30 marked on "frame"
      const cmd = ses.slice(1, 5);
      let left = T.typed(t, wWrites, 65);
      cmd.forEach((ln, i) => {
        if (left <= 0) return;
        const n = Math.min(ln.s.length, left);
        marked(S, col, row0 + 1 + i, ln.s, { n, tone: ln.tone, mark: ln.mark, markTone: t >= wFrame ? 'bright' : ln.tone, markInverse: flash(t, wFrame) });
        cur = [col + n, row0 + 1 + i]; left -= ln.s.length + 3;
      });
      // exit 0 a line at a time, then the deadpan "Done!"
      if (t >= wRem) { T.text(S, col, row0 + 5, ses[5].s, { tone: ses[5].tone }); cur = [col + ses[5].s.length, row0 + 5]; }
      const dl = ses[6], nD = T.typed(t, tDone, 60);
      if (nD > 0) {
        marked(S, col, row0 + 6, dl.s, { n: nD, tone: dl.tone, mark: dl.mark, markTone: t >= wDoneW ? 'bright' : dl.tone, markInverse: flash(t, wDoneW) });
        cur = [col + Math.min(nD, dl.s.length), row0 + 6];
      }
      const cmdLen = cmd.reduce((a, ln) => a + ln.s.length + 3, 0);
      const typing = (t > wAsk && nReq < req.length - 2) || (t > wWrites && T.typed(t, wWrites, 65) < cmdLen) || (nD > 0 && nD < dl.s.length);
      if (t > 0.5 && t < tWhy) T.cursor(S, cur[0], cur[1], t, { on: typing ? true : undefined });

      // the README's own list (README.md:121, verbatim), one failure per sentence
      const [w0, wr0, w1, wr1] = L.why, why = D.readme.why;
      T.box(S, w0, wr0, w1, wr1, { p: T.ep(t, tWhy, 0.55, T.ease.inOut), title: 'README.md · Why' });
      const leadRow = wr0 + 1.05, lineRow = (i) => wr0 + 2.4 + i * 1.1;
      T.text(S, w0 + 2, leadRow, why.lead, { tone: 'fg', n: T.typed(t, wLists, 60) });
      why.lines.forEach((s, i) => {
        T.text(S, w0 + 4, lineRow(i), s, { tone: flash(t, tFail[i], 0.9) ? 'bright' : 'fg', inverse: flash(t, tFail[i], 0.9), n: T.typed(t, tFail[i], 90) });
      });
      // two pointers back into the session, and only these two: the frame rate (-r 30) and "Done!"
      const ptr = (i, sesRow, sesLen, via, t0) => {
        const r = lineRow(i), c0 = w0 + 4 + why.lines[i].length + 1;
        T.arrow(S, [[c0, r], [via, r], [via, sesRow], [col + sesLen + 1.4, sesRow]], { p: T.ep(t, t0, 0.7, T.ease.inOut), tone: 'dim', dash: [9, 7], lw: 2.2 });
      };
      ptr(0, row0 + 4, cmd[3].s.length, 62, wFrame);
      ptr(3, row0 + 6, dl.s.length, 66, wDoneW);

      statusSteps(S, t, [{ t0: c.s(1), left: 'example session · README.md:121', right: D.src('README.md:121') }]);
      wipe(S, t, tNasty);
    } else if (t < tLast + 0.25) {
      // ── 6: exit 0 ──
      const big = 'exit 0', bc = cx2(big), nBig = T.typed(t, wExits, 14);
      T.text(S, bc, 3, big, { scale: 2, tone: 'bright', inverse: flash(t, wZero), n: nBig });
      if (t < tPics) cursor2(S, bc + 2 * Math.min(nBig, big.length), 3, t, { on: nBig > 0 && nBig < big.length ? true : undefined });
      const q = D.readme.exit0;
      T.text(S, cx1(q), 6, q, { tone: 'dim', n: Math.round(q.length * T.prog(t, tWrong, Math.max(0.6, wExits - tWrong))) });

      // ── 7: what you asked for / what came out (schematic) ──
      const ba = D.example.beforeAfter;
      [[ba.left, null], [ba.right, [wColour, wWashed]]].forEach(([title, wash], i) => {
        const [b0, br0, b1, br1] = L.pictures[i], tb = tPics + i * 0.25;
        T.box(S, b0, br0, b1, br1, { p: T.ep(t, tb, 0.5, T.ease.inOut), title });
        const pc = Math.round((b0 + b1 + 1 - PIC.w) / 2), pr = (br0 + br1 + 1) / 2 - PIC.h / 2;
        picture(S, pc, pr, t, { reveal: (t - tb - 0.35) * 18, w0: wash?.[0], w1: wash?.[1] });
      });
      T.text(S, cx1('schematic'), L.pictures[0][3] + 1, 'schematic', { tone: 'faint', n: T.typed(t, tPics + 0.8, 24) });

      statusSteps(S, t, [
        { t0: tNasty + 0.25, left: 'README.md:515', right: D.src('README.md:515') },
        { t0: tPics, left: 'README.md:515,518', right: D.src('README.md:515,518') },
      ]);
      wipe(S, t, tLast);
    } else {
      // ── 8–9: the hand-over line, alone, double size, row 8 ──
      const H = D.layout.handoverLine, hc = cx2(H.text), tType = tLast + 0.3;
      const cps = Math.max(24, H.text.length / Math.max(0.4, wCheck + 0.15 - tType));
      const n = T.typed(t, tType, cps);
      T.text(S, hc, H.row, H.text, { scale: H.scale, tone: 'bright', n });
      cursor2(S, hc + 2 * Math.min(n, H.text.length), H.row, t, { tone: 'bright', on: n > 0 && n < H.text.length ? true : undefined });
    }

    // camera: inside the tube until the line lands, then out to the monitor glowing on an empty desk (shot C)
    const cam = T.camera(t, [
      { t: 0, ...D.cam.inside },
      { t: tPull, ...D.cam.inside },
      { t: tPull + D.cam.move, ...D.cam.half, ease: 'smooth' },
    ]);
    T.room(ctx, cam, T.render(S, { zoom: cam.zoom }), t);
    T.finish(ctx, t, { dur: env.dur });
  },
};
