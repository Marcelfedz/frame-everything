// 01-hook — kajisho5/ffmpeg-skill, style phosphor.
// A: the CRT powers on in the dark room, the camera pushes in, FFMPEG-SKILL prints in block letters, the tagline lands.
// B: a top-down clear, then the README's four demo commands as live schematic panels; the star bar, whose last
//    27 % (this week's stars) goes inverse on "quarter".
import * as T from '/engine/styles/phosphor.js';
import { D } from './_data.js';
import { flash, wipe, cursor2, statusSteps, marked, panelSilence, panelCaption, panelFit, panelLoudness } from './_01-hook-parts.js';

const PANELS = [panelSilence, panelCaption, panelFit, panelLoudness];   // order = D.demos
let S = null;

export default {
  async setup() { S = T.tube({ phosphor: 'amber', size: 30 }); },

  draw(ctx, t, env) {
    const c = T.cues(env), w = (s, n = 1, fb = 0) => c.word(s, n) ?? fb, L = D.layout.hook;
    const tName = w('ffmpegskill', 1, 0.67), tOwner = w('kajisho5', 1, 3.27);
    const tTag = c.s(1), tSum = c.s(2);
    const w42 = w('fortytwo', 1, tSum), wFF = w('ffmpeg', 1, tSum + 1.9), wThen = w('then', 1, tSum + 3.6), wCheck = w('check', 1, tSum + 3.9);
    const tClear = c.s(3) - 0.3, tB = tClear + 0.25;
    const wDemo = D.demos.map((d, i) => w(d.word, 1, c.s(3) + i * 0.6)), wRuns = w('runs', 1, c.s(3) + 3.6);
    const tStars = c.s(4), wAlmost = w('almost', 1, tStars + 2.9), wStars = w('stars', 1, tStars + 4.1), wQuarter = w('quarter', 1, tStars + 5.3);

    T.clear(S);
    const bw = T.bannerWidth(D.banner, L.banner.px), bx = Math.round((T.W - bw) / 2), col0 = Math.round((bx - S.x0) / S.cw);

    if (t < tB) {
      // ── A: the name, the tagline, the summary ──
      T.brand(S, { alpha: T.smooth(T.prog(t, 0.6, 0.4)) * (1 - T.smooth(T.prog(t, 3.0, 0.5))) });
      T.banner(S, D.banner, bx, T.xy(S, 0, L.banner.row).y, { px: L.banner.px, p: T.ep(t, tName, 1.0, T.ease.linear) });
      T.text(S, col0, L.ownerRow, D.meta.repo, { tone: 'bright', n: T.typed(t, tOwner, 30) });
      const tBadge = tOwner + D.meta.repo.length / 30 + 0.15;
      T.text(S, col0, L.badgesRow, D.readme.badges, { tone: 'dim', n: T.typed(t, tBadge, 60) });
      statusSteps(S, t, [{ t0: tBadge + 0.3, left: 'README.md:8,10', right: D.src() }]);

      // the empty prompt waits through the pause; the cursor leaves it when the tagline starts
      const pa = T.smooth(T.prog(t, 0.9, 0.3)) * (1 - T.smooth(T.prog(t, tTag, 0.25)));
      if (pa > 0) T.text(S, col0, 18, '$ ', { tone: 'dim', alpha: pa });
      if (t < tTag) { if (t > 0.9) T.cursor(S, col0 + 2, 18, t); }

      // the payoff line, double size: "Give your coding agent a video editor." (README.md:8)
      const nTag = T.typed(t, tTag, 30);
      T.text(S, col0, L.taglineRow, D.readme.tagline, { scale: 2, tone: 'bright', n: nTag });
      if (t >= tTag && t < w42) cursor2(S, col0 + 2 * nTag, L.taglineRow, t, { on: nTag < D.readme.tagline.length ? true : undefined });

      // our summary of README.md:9,81, typed with the voice: 42 · local · checks
      const parts = [
        { s: '42', tone: 'bright', t0: w42, cps: 40 },
        { s: ' tools', tone: 'dim', t0: w42 + 0.05, cps: 40 },
        { s: ' · local FFmpeg', tone: 'dim', t0: wFF, cps: 45 },
        { s: ' · ', tone: 'dim', t0: wThen, cps: 50 },
        { s: 'checks its own output', tone: t >= wCheck ? 'bright' : 'dim', inverse: flash(t, wCheck), t0: wThen + 0.06, cps: 50 },
      ];
      let col = col0, end = null;
      for (const p of parts) {
        const n = Math.min(p.s.length, T.typed(t, p.t0, p.cps));
        if (n > 0) { T.text(S, col, L.summaryRow, p.s, { tone: p.tone, inverse: p.inverse, n }); end = col + n; }
        col += p.s.length;
      }
      if (t >= w42 && end != null) T.cursor(S, end, L.summaryRow, t);

      wipe(S, t, tClear);
    } else {
      // ── B: four live panels, each titled with the README's own demo command (README.md:56-61) ──
      D.demos.forEach((d, i) => {
        const [c0, r0, c1, r1] = L.demos[i], tb = Math.max(tB, wDemo[i] - 0.1), tf = wRuns + i * 0.15;
        T.box(S, c0, r0, c1, r1, { p: T.ep(t, tb, 0.45, T.ease.inOut), title: d.cmd, titleTone: t >= tf ? 'bright' : 'fg', titleInverse: flash(t, tf, 0.5) });
        PANELS[i](S, L.demos[i], t, tb + 0.4);
      });

      // the stars: 11,794 as of 27 Nov 2026 (repo/meta.json); the last 27 % arrived this week (+3,229, GitHub trending)
      const sb = L.starBar, starLine = `★ ${D.numbers.stars.text} stars · ${D.meta.license} · ${D.meta.language}   (${D.numbers.stars.date})`;
      marked(S, sb.col, L.starsRow, starLine, { tone: 'dim', mark: D.numbers.stars.text, markTone: 'bright', n: T.typed(t, tStars, 45) });
      const shown = Math.round(sb.w * T.ep(t, tStars + 0.7, 0.5, T.ease.inOut));
      const fill = Math.round(sb.w * T.ease.inOut(T.prog(t, wAlmost, wStars - wAlmost)));
      const hot0 = sb.w - Math.round(sb.w * D.numbers.weekStars.frac), hot = t >= wQuarter;
      const p = T.xy(S, sb.col, sb.row), g = S.g;
      g.save();
      for (let i = 0; i < shown; i++) {
        g.fillStyle = i >= fill ? S.col.faint : hot && i >= hot0 ? S.col.bright : S.col.fg;
        g.fillRect(p.x + i * S.cw + 1, p.y + 8, S.cw - 2, S.ch - 16);
      }
      if (flash(t, wQuarter)) { g.fillStyle = S.col.bright; g.fillRect(p.x + hot0 * S.cw - 2, p.y + 3, (sb.w - hot0) * S.cw + 4, S.ch - 6); }
      g.restore();
      const wk = D.numbers.weekStars.text, nWk = T.typed(t, wQuarter + 0.1, 40), wkCol = sb.col + sb.w + 2;
      T.text(S, wkCol, sb.row, wk, { tone: 'bright', n: nWk });
      if (nWk > 0) T.cursor(S, wkCol + Math.min(nWk, wk.length), sb.row, t, { on: nWk < wk.length ? true : undefined });

      statusSteps(S, t, [
        { t0: tB, left: 'schematic · README.md:56-61', right: D.src() },
        { t0: tStars, left: 'README.md:8,56-61 · trending 27 Nov', right: D.src() },
      ]);
    }

    // camera: the room, then in through the glass while the tube powers on; inside to the end
    const cam = T.camera(t, [
      { t: 0, ...D.cam.wide },
      { t: 0.35, ...D.cam.wide },
      { t: 2.0, ...D.cam.inside },
    ]);
    const img = T.render(S, { zoom: cam.zoom, power: T.ep(t, 0.1, 0.4, T.ease.out) });
    T.room(ctx, cam, img, t, { glow: T.smooth(T.prog(t, 0.1, 0.5)) });
    T.finish(ctx, t, { dur: env.dur });
  },
};
