// 05-use — kajisho5/ffmpeg-skill, style phosphor.
// A: `npx ffmpeg-skill setup` types and runs; example installer output a line at a time (agents found, FFmpeg via the
//    package manager, doctor, Done), with the three real install commands and what it touches in two boxes below.
// B (striking shot): "you just talk" — the camera pulls back to the monitor and keyboard while the README's own
//    request types in double size, the keys catching the light under each character.
// C: back in — the six tools the agent runs tick one by one; the crop diagram draws beside them; the result line.
// D: SKILL.md's report format, five labels landing on the narration. E: the warning — the crop keeps the centre
//    and throws away 70 % of the width; nothing tracks faces; the window moves (example: --crop-x).
import * as T from '/engine/styles/phosphor.js';
import { D } from './_data.js';
import { flash, wipe, cursor2, statusSteps, marked, frameTag } from './_01-hook-parts.js';
import { at, cx, cropDiagram, warnScreen, wrapReport, keyPresses } from './_05-use-parts.js';

let S = null;
const SMALL = D.layout.crop.small;

export default {
  async setup() { S = T.tube({ phosphor: 'amber', size: 30 }); },

  draw(ctx, t, env) {
    const c = T.cues(env), w = (s, t0 = 0, fb = t0) => at(c, s, t0, fb), U = D.layout.use, I = D.install;
    // cues
    const tNpx = w('npx', 0, 1.8), tSetup = w('setup', tNpx, 3.3);
    const s2 = c.s(2), tAgents = I.targets.map((g, i) => w(g.cue, s2, s2 + 4 + i * 0.7));
    const s3 = c.s(3), tMissing = w('missing', s3, s3 + 0.8), tPrints = w('prints', s3, s3 + 1.5), tPackage = w('package', s3, s3 + 3.7), tRuns = w('runs', s3, s3 + 5);
    const s4 = c.s(4), tDoctor = w('doctor', s4, s4 + 1.2), s5 = c.s(5), tNode = w('node', s5, s5 + 0.7), t310 = w('310', s5, s5 + 2.5);
    const tRoom = c.s(6), s7 = c.s(7), s8 = c.s(8), tReel = w('reel', s8, s8 + 4.3);
    const tPipe = c.s(9), tRun = D.readme.agentRuns.map((r, i) => w(r.cue, tPipe, tPipe + 0.6 + i * 1.4)), tCrops = tRun[2];
    const tRep = c.s(11) + 0.55, tLab = D.skill.reportCues.map((s, i) => w(s, c.s(11), c.s(11) + 2 + i * 0.7));
    const tWarn = c.s(12), warnK = { tFrame: tWarn + 0.3, tCrop: w('crop', tWarn, tWarn + 1.2), tThrows: w('throws', tWarn, tWarn + 2.5), tFaces: w('faces', c.s(14), c.s(14) + 0.8), tPicks: w('picks', c.s(14), c.s(14) + 1.8) };

    T.clear(S);
    const last = S.rows - 1;

    if (t < tRoom + 0.25) {
      // ── in: a sketch of inside's last screen (JSON + contact sheet) clearing top-down, under the fade from black ──
      if (t < 0.32) {
        T.box(S, 52, 3, 92, 10, { title: 'result' });
        D.example.json.forEach((s, i) => T.text(S, 54, 4 + i, s, { tone: i === 3 ? 'bright' : 'fg' }));
        T.box(S, 52, 11, 92, 18, { title: 'contact sheet' });
        T.status(S, last, 'scripts/_common/emit.py', D.src('scripts/_common/emit.py'));
        wipe(S, t, 0.04, 0.26);
      }
      // ── A: setup in the terminal (rows 1–10), the two boxes below (rows 12–17), requirements (row 18) ──
      if (t > 0.12) T.text(S, 0, 1, '$ ', { tone: 'dim' });
      const cmd = I.setup, nCmd = T.typed(t, tNpx, 50);
      T.text(S, 2, 1, cmd, { tone: 'bright', inverse: flash(t, tSetup), n: nCmd });
      let cur = [2 + Math.min(nCmd, cmd.length), 1], typing = nCmd > 0 && nCmd < cmd.length;

      // what setup looks for (README.md:137, as a comment of ours), then one line per agent it found (bin/install.js:404)
      const look = '# every agent it finds: ~/.claude, ~/.cursor, ~/.codex or ~/.agents', nLook = T.typed(t, s2 + 0.2, 25);   // typed at a talking pace through the sentence
      if (nLook > 0) { T.text(S, 0, 2, look, { tone: 'dim', n: nLook }); cur = [Math.min(nLook, look.length), 2]; typing = nLook < look.length; }
      I.targets.forEach((g, i) => {
        if (t < tAgents[i]) return;
        const s = `installed ${g.label}: ${g.dir}`;
        marked(S, 0, 3 + i, s, { tone: 'fg', mark: g.label, markTone: 'bright' }); cur = [s.length, 3 + i];
      });
      const tagA = 'example output', tagB = 'depends on what is installed';
      T.text(S, S.cols - tagA.length - 1, 3, tagA, { tone: 'faint', n: T.typed(t, tAgents[0] + 0.3, 40), weight: 700 });
      T.text(S, S.cols - tagB.length - 1, 4, tagB, { tone: 'faint', n: T.typed(t, tAgents[0] + 0.6, 50), weight: 700 });

      // FFmpeg missing: what it prints before it runs the package manager (bin/install.js:223; macOS as the example)
      if (t >= tMissing) {
        const s = I.runningLine('brew install ffmpeg-full');
        T.text(S, 0, 6, s, { tone: 'dim' }); cur = [s.length, 6];
        T.text(S, s.length + 3, 6, 'example: macOS', { tone: 'faint', n: T.typed(t, tMissing + 0.3, 40), weight: 700 });
      }
      // doctor (README.md:244 component names, README.md:447 states; this machine's states are an example)
      const doc = [
        [['doctor  ', 'dim'], ['libx264 available', 'fg'], [' · ', 'dim'], ['libass available', 'fg'], [' · ', 'dim'], ['zscale missing', 'dim']],
        [['        ', 'dim'], ['loudnorm available', 'fg'], [' · ', 'dim'], ['xfade available', 'fg']],
      ];
      doc.forEach((parts, i) => {
        if (t < tDoctor + i * 0.22) return;
        let col = 0; for (const [s, tone] of parts) col = T.text(S, col, 7 + i, s, { tone });
        cur = [col, 7 + i];
        if (i === 0) T.text(S, col + 3, 7, 'example', { tone: 'faint', n: T.typed(t, tDoctor + 0.4, 30), weight: 700 });
      });
      // Done (bin/install.js:426, after a blank line)
      const nDone = T.typed(t, s5, 170);
      if (nDone > 0) { T.text(S, 0, 10, I.done, { tone: 'fg', n: nDone }); cur = [Math.min(nDone, I.done.length), 10]; typing = nDone < I.done.length; }
      if (t > 0.3) T.cursor(S, cur[0], cur[1], t, { on: typing ? true : undefined });

      // the three real install commands (bin/install.js:188-201) and what it touches (SECURITY.md, package.json)
      // (D.layout.use boxes moved 0.4 row up and the divide 2 cols left, so the 31-char touches line clears its frame
      //  and the requirements row clears the status bar)
      const [a0, ar0, a1, ar1] = [0, 11.6, 54, 16.6], [b0, br0, b1, br1] = [57, 11.6, 92, 16.6];
      T.box(S, a0, ar0, a1, ar1, { p: T.ep(t, tPrints, 0.55, T.ease.inOut), title: 'setup installs FFmpeg with' });
      I.ffmpeg.forEach((f, i) => {
        if (t < tPackage + i * 0.18) return;
        T.text(S, a0 + 2, ar0 + 1 + i, f.os.padEnd(15), { tone: 'dim' });
        T.text(S, a0 + 17, ar0 + 1 + i, f.cmd, { tone: 'bright', n: T.typed(t, tPackage + i * 0.18, 110) });
      });
      T.text(S, a0 + 2, ar0 + 4, I.noFfmpeg, { tone: 'dim', n: T.typed(t, tPackage + 0.75, 80) });
      T.box(S, b0, br0, b1, br1, { p: T.ep(t, tRuns - 0.45, 0.55, T.ease.inOut), title: 'what it touches' });
      I.touches.forEach((s, i) => T.text(S, b0 + 2, br0 + 1 + i, s, { tone: 'fg', n: T.typed(t, tRuns + i * 0.28, 90) }));

      // requirements (README.md:857-859), Node and Python lighting as they are named
      const req = [['Node 16+', tNode], [' only for the npx installer · ', null], ['Python 3.10+', t310], [', standard library only · ', null], ['FFmpeg 6.1+', null]];
      const reqLen = req.reduce((n, [s]) => n + s.length, 0);
      let left = T.typed(t, s5 + 0.35, 120), col = cx(S, 'x'.repeat(reqLen));
      for (const [s, t0] of req) {
        if (left <= 0) break;
        const on = t0 != null && t >= t0;
        T.text(S, col, 17.7, s, { tone: on ? 'bright' : 'dim', inverse: on && flash(t, t0), n: Math.min(left, s.length) });
        col += s.length; left -= s.length;
      }

      statusSteps(S, t, [
        { t0: 0.3, left: 'README.md:137-140', right: D.src('bin/install.js') },
        { t0: s2, left: 'bin/install.js:180-183,292-297,404', right: D.src('bin/install.js') },
        { t0: tPrints, left: 'bin/install.js:188-223 · SECURITY.md', right: D.src('bin/install.js') },
        { t0: s4, left: 'bin/install.js:419 · README.md:244,447', right: D.src('bin/install.js') },
        { t0: s5, left: 'README.md:855-859 · bin/install.js:426', right: D.src('bin/install.js') },
      ]);
      wipe(S, t, tRoom);
    } else if (t < tPipe + 0.2) {
      // ── B: you just talk — a chat prompt, the README's own request in double size (README.md:167) ──
      const R = U.request2, stream = R.join(' '), wide = Math.max(...R.map((s) => s.length)), c0 = cx(S, 'x'.repeat(wide + 2), 2);
      const cps = (stream.length + 1) / Math.max(2, tReel + 0.3 - s8), n = T.typed(t, s8, cps);
      const lbl = "the README's own example";
      T.text(S, c0, 2, lbl, { scale: 2, tone: 'dim', n: T.typed(t, s7 + 0.1, 30) });
      T.text(S, c0, U.requestRows[0], '> ', { scale: 2, tone: 'dim' });
      let off = 0, cur = [c0 + 4, U.requestRows[0]];
      R.forEach((s, i) => {
        const k = Math.min(s.length, n - off);
        if (k > 0) { T.text(S, c0 + 4, U.requestRows[i], s, { scale: 2, tone: 'bright', n: k }); cur = [c0 + 4 + 2 * k, U.requestRows[i]]; }
        if (k >= s.length && i < R.length - 1 && n > off + s.length) cur = [c0 + 4, U.requestRows[i + 1]];
        off += s.length + 1;
      });
      const done = n >= stream.length;
      cursor2(S, cur[0], cur[1], t, { tone: 'bright', on: n > 0 && !done ? true : undefined });
      T.text(S, c0 + 4, U.requestRows[2] + 2.4, 'README.md:167', { tone: 'faint', n: T.typed(t, s8 + 0.5, 30) });
      statusSteps(S, t, [{ t0: tRoom + 0.25, left: 'README.md:167', right: D.src('README.md') }]);
      wipe(S, t, tPipe - 0.05);
    } else if (t < tRep + 0.25) {
      // ── C: the six tools the agent runs (README.md:169), the crop beside them, the result ──
      T.text(S, 0, 0, '> ', { tone: 'dim' });
      T.text(S, 2, 0, D.readme.request, { tone: 'fg', n: T.typed(t, tPipe + 0.2, 220) });
      const [p0, pr0, p1, pr1] = U.pipeline;
      T.box(S, p0, pr0, p1, pr1, { p: T.ep(t, tPipe + 0.3, 0.55, T.ease.inOut), title: 'agent' });
      D.readme.agentRuns.forEach((r, i) => {
        const row = pr0 + 1.5 + i * 1.5, t0 = tRun[i], tIn = tPipe + 0.55 + i * 0.07;
        if (t < tIn) return;
        const live = t >= t0, tick = t >= t0 + 0.5;
        T.text(S, p0 + 2, row, tick ? '[x]' : '[ ]', { tone: tick ? 'bright' : 'dim' });
        T.text(S, p0 + 6, row, r.cmd, { tone: live ? 'bright' : 'dim', inverse: flash(t, t0), n: T.typed(t, tIn, 140) });
      });
      // the result the README reports, after look.py ticks
      const res = '→ ' + D.readme.result, tRes = tRun[5] + 0.6, nRes = T.typed(t, tRes, 90);
      if (nRes > 0) {
        T.text(S, p0 + 2, pr0 + 11.5, res, { tone: 'bright', n: nRes });
        T.cursor(S, p0 + 2 + Math.min(nRes, res.length), pr0 + 11.5, t, { on: nRes < res.length ? true : undefined });
      }
      // the crop on "crops": the 16:9 frame, its centred 9:16 window, the sides gone faint (README.md:560-561)
      cropDiagram(S, SMALL, {
        p: T.ep(t, tCrops, 0.5, T.ease.inOut), reveal: T.prog(t, tCrops + 0.2, 0.4), winP: T.ep(t, tCrops + 0.45, 0.4, T.ease.inOut),
        discard: T.prog(t, tCrops + 0.8, 0.7), nx: 44,
      });
      const ck = D.numbers.cropKept, lab = `${ck.from} → ${ck.crop} → ${ck.to}`;
      const lc = Math.round((SMALL.x + SMALL.w / 2 - S.x0) / S.cw - lab.length / 2);
      marked(S, lc, 12.5, lab, { tone: 'fg', mark: ck.crop, markTone: 'bright', n: T.typed(t, tCrops + 1.0, 60) });
      statusSteps(S, t, [{ t0: tPipe + 0.25, left: 'README.md:167-169,560', right: D.src('README.md') }]);
      wipe(S, t, tRep);
    } else if (t < tWarn + 0.25) {
      // ── D: SKILL.md's report format, its own example, one label per narrated word (SKILL.md:82-91) ──
      T.text(S, 0, 1, D.skill.reportTitle, { tone: 'dim', n: T.typed(t, tRep + 0.3, 60) });
      const [q0, qr0, q1, qr1] = U.report, title = 'report';
      T.box(S, q0, qr0, q1, qr1, { p: T.ep(t, tRep + 0.35, 0.6, T.ease.inOut), title });
      frameTag(S, q0 + 2 + title.length + 3, qr0, " SKILL.md's own example of the format ", { n: T.typed(t, tRep + 0.8, 40) });
      const rows = [qr0 + 1.5, qr0 + 3, qr0 + 5.5, qr0 + 7, qr0 + 8.5], max = q1 - q0 - 3;
      let cur = null;
      D.skill.report.forEach((line, i) => {
        const t0 = tLab[i]; if (t < t0) return;
        const parts = wrapReport(line, max), lab = line.slice(0, line.indexOf(':') + 1);
        let left = T.typed(t, t0, 170);
        parts.forEach((s, j) => {
          if (left <= 0) return;
          const k = Math.min(s.length, left), r = rows[i] + j;
          if (j === 0) { T.text(S, q0 + 2, r, lab, { tone: 'bright', inverse: flash(t, t0), n: k }); T.text(S, q0 + 2 + lab.length, r, s.slice(lab.length), { tone: 'fg', n: k - lab.length }); }
          else T.text(S, q0 + 2, r, s, { tone: 'fg', n: k });
          cur = [q0 + 2 + k, r]; left -= s.length + 2;
        });
      });
      if (cur) T.cursor(S, cur[0], cur[1], t);
      statusSteps(S, t, [{ t0: tRep + 0.25, left: 'SKILL.md:82-91', right: D.src('SKILL.md') }]);
      wipe(S, t, tWarn);
    } else {
      // ── E: one warning — the crop keeps the centre and throws away the sides; nothing tracks; the window moves ──
      warnScreen(S, t, warnK);
      statusSteps(S, t, [
        { t0: tWarn + 0.25, left: 'README.md:465', right: D.src('README.md') },
        { t0: warnK.tFaces, left: 'README.md:465,623-624', right: D.src('README.md') },
      ]);
    }

    // camera: inside; out to the monitor and keyboard for "you just talk"; back in for the pipeline
    const cam = T.camera(t, [
      { t: 0, ...D.cam.inside },
      { t: tRoom, ...D.cam.inside },
      { t: tRoom + D.cam.move, ...D.cam.wide, ease: 'smooth' },
      { t: tPipe, ...D.cam.wide },
      { t: tPipe + D.cam.move, ...D.cam.inside, ease: 'smooth' },
    ]);
    // the keyboard glows a little brighter while the request types, as if you were typing it
    const stream = U.request2.join(' '), cps = (stream.length + 1) / Math.max(2, tReel + 0.3 - s8), tEnd = s8 + stream.length / cps;
    const typingK = T.smooth(T.prog(t, s8 - 0.2, 0.4)) * (1 - T.smooth(T.prog(t, tEnd + 0.1, 0.6)));
    T.room(ctx, cam, T.render(S, { zoom: cam.zoom }), t, { glow: 1 + 0.3 * typingK });
    if (t > s8 && t < tEnd + 0.5) keyPresses(ctx, cam, t, s8, cps, stream, 1);
    T.finish(ctx, t, { dur: env.dur });
  },
};
