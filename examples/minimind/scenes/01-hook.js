// 01-hook — minimind · style blueprint · sheet A (general arrangement), top row.
// Title corner (MINIMIND, the repo id, our one line) → Fig. 1 general arrangement: "download a trained model" dashed and
// crossed out in pencil, then the drawing builds left to right: random numbers, text → tokenizer → the brick stack
// (eight bricks, one by one) → next token → chat, the two training stages under it, ≈ 64M dimensioned up the stack, the
// whole model in one file → back to the title corner: dimensioned by its stars, the claim ≈ RMB 3 · 2 h lettered, and the
// orange NOTE 1 flag lands beside it (the small print, read on sheet 3).
// Shared drawing (also drawn, complete, by 02-problem): ./_sheetA.js
import * as B from '/engine/styles/blueprint.js';
import { D } from './_data.js';
import { SHEET, HAND, F1CAM, STKCAM, TCAM, drawHookLayer, hookTimes } from './_sheetA.js';

export default {
  async setup() {},

  draw(ctx, t, env) {
    const c = B.cues(env), T = hookTimes(c), end = env.dur;
    const cam = B.camera(t, [
      { t: 0, x: 560, y: 500, zoom: 1.3 },                                          // close on the empty title corner
      { t: c.e(0) - 0.3, x: 590, y: 560, zoom: 1.22, ease: 'smooth' },
      { t: T.s1, x: 760, y: 640, zoom: 1.04, ease: 'smooth' },                        // settle during the pause
      { t: T.s1 + 1.2, x: 2700, y: 560, zoom: 0.8 },                                 // Fig. 1, its left end: the download box
      { t: T.s2 + 0.3, x: 2706, y: 566, zoom: 0.805, ease: 'smooth' },
      { t: T.model2 + 0.55, x: F1CAM.x, y: F1CAM.y, zoom: F1CAM.zoom, ease: 'smooth' },  // open up as the drawing builds
      { t: T.s3, x: F1CAM.x + 8, y: F1CAM.y + 4, zoom: F1CAM.zoom * 1.008, ease: 'smooth' },
      { t: T.s3 + 1.4, x: STKCAM.x, y: STKCAM.y, zoom: STKCAM.zoom, ease: 'smooth' },  // lean in on the stack and its file
      { t: T.s4, x: STKCAM.x + 6, y: STKCAM.y + 4, zoom: STKCAM.zoom * 1.006, ease: 'smooth' },
      { t: T.s4 + 1.25, x: TCAM.x, y: TCAM.y, zoom: TCAM.zoom },                     // back to the title corner
      { t: T.s5, x: TCAM.x - 10, y: TCAM.y + 12, zoom: TCAM.zoom * 1.02, ease: 'smooth' },
      { t: end, x: HAND.x, y: HAND.y, zoom: HAND.zoom, ease: 'smooth' },             // a slow push onto the claim and its flag
    ]);

    B.paper(ctx, cam, { sheet: SHEET });
    B.view(ctx, cam, () => { drawHookLayer(ctx, t, c); });

    // source tags while repo facts are on screen
    const fade = (a, b, k = 0.4) => B.smooth(B.prog(t, a, k)) * (1 - B.smooth(B.prog(t, b, k)));
    B.source(ctx, D.srcTag('meta.json'), { alpha: fade(T.repository - 0.1, T.s1 + 0.3) });
    B.source(ctx, D.srcTag('tree.txt · trainer/train_pretrain.py:95'), { alpha: fade(T.s2 + 0.2, T.parameters - 0.75) });
    B.source(ctx, D.srcTag('README_en.md:34 · model/model_minimind.py:12-30'), { alpha: fade(T.parameters - 0.55, T.file - 0.4) });
    B.source(ctx, D.srcTag('model/model_minimind.py'), { alpha: fade(T.file - 0.2, T.s4 + 0.4) });
    B.source(ctx, D.numbers.stars.src, { alpha: fade(T.november + 0.2, T.three2 - 0.6) });
    B.source(ctx, D.ex.claim.src, { alpha: fade(T.three2 - 0.4, end + 1) });
    B.brand(ctx, { alpha: B.smooth(B.prog(t, 0.2, 0.5)) * (1 - B.smooth(B.prog(t, 2.6, 0.6))) });
    B.finish(ctx, t, { dur: end });
  },
};
