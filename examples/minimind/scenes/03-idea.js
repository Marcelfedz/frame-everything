// 03-idea — minimind · style blueprint · sheet B (exploded view), left column + the hand-made list.
// The README's Lego line lettered big (the sheet's general note) → a brick airplane draws under it (an illustration of
// the line) and an airline seat beside it, struck out: first class · not included → the striking shot: the camera dives
// onto a 29 px square (minimind-3 · 64M) that looks full size, then pulls out while GPT-3's square draws round it
// (area ∝ parameters, scale 1 : 2700, the README's figure) → one graphics card, one readable file, and the parts that are
// written by hand in PyTorch. Shared drawing (also drawn, complete, by 04-inside): ./_sheetB.js
import * as B from '/engine/styles/blueprint.js';
import { D } from './_data.js';
import { SHEET, HAND, SC, ideaTimes, drawIdeaLayer, sources } from './_sheetB.js';

export default {
  async setup() {},

  draw(ctx, t, env) {
    const c = B.cues(env), end = env.dur, T = ideaTimes(c);
    const [zx, zy] = SC.zoomPt, tDive = T.s1 + 0.3, tOut = T.sixtyfour;
    const cam = B.camera(t, [
      { t: 0, x: 1160, y: 470, zoom: 0.85 },                                        // close on the empty quote region
      { t: T.airplane - 0.3, x: 1166, y: 488, zoom: 0.85, ease: 'smooth' },
      { t: T.airplane + 1.1, x: 1160, y: 800, zoom: 0.76 },                          // drift down: the plane joins the line
      { t: tDive, x: 1168, y: 812, zoom: 0.765, ease: 'smooth' },
      { t: tDive + 1.45, x: zx, y: zy, zoom: 4.0 },                                 // dive onto the tiny square
      { t: tOut, x: zx + 1, y: zy, zoom: 4.06, ease: 'smooth' },
      { t: tOut + 2.6, x: 1160, y: 2372, zoom: 0.55, ease: 'smooth' },              // the scale pull-out
      { t: T.s3 + 0.1, x: 1166, y: 2378, zoom: 0.553, ease: 'smooth' },
      { t: T.s3 + 1.5, ...HAND },                                                   // up and right: the hand-made parts
      { t: end, ...HAND, ease: 'smooth' },
    ]);

    B.paper(ctx, cam, { sheet: SHEET });
    B.view(ctx, cam, () => {
      drawIdeaLayer(ctx, t, T, { settle: {
        seat: B.ep(t, tDive + 0.6, 0.8, B.ease.linear),
        scale: B.ep(t, T.s3 + 0.7, 0.8, B.ease.linear),
        gen: 0,
      } });
    });

    sources(ctx, t, [
      [0.3, tDive + 0.5, D.ex.lego.src],
      [tOut + 0.6, T.gpt3 - 0.45, D.ex.scale.src],
      [T.gpt3 - 0.4, T.s3 + 0.9, 'GPT-3 = 175B parameters · Brown et al. 2020 · arXiv:2005.14165'],
      [T.s3 + 1.0, T.s4, D.srcTag('README_en.md:35 · :677 · model/model_minimind.py')],
      [T.s4 + 0.1, end + 1, D.ex.native.src],
    ]);
    B.finish(ctx, t, { dur: end });
  },
};
