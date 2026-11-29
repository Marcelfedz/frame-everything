// 06-verdict — minimind · style blueprint · sheet C (in use), bottom rows.
// What do I get, what does it cost, when not to use it? Starts on use's last frame (NOTE 2 on the train commands), pans
// down-left to "what you get", right to "how capable" (the README's own scores and words, one pencil underline under
// "only for fun"), right to NOTE 1 resolved — the README's note (2 h = 1 SFT epoch on one 3090, RMB 3 = the rent) beside
// its cost table (estimates: both stages ≈ 2.31 h ≈ 3.0 CNY), neither picked — down to who it's for, left to the licence
// box (pencil on cc-by-nc-2.0), then pulls out to the whole sheet C with the general note and hands to the kit's end card.
import * as B from '/engine/styles/blueprint.js';
import { D } from './_data.js';
import { SHEET, PULL, CAM, drawUse, verdictTimes, drawVerdict, sources, loadMeta, hop } from './_sheetC.js';

let meta = null;

export default {
  async setup(env) { meta = await loadMeta(env); },

  draw(ctx, t, env) {
    const c = B.cues(env), dur = env.dur, V = verdictTimes(c);
    let cam = B.camera(t, [
      { t: 0, ...CAM.end },                                                           // = use's last frame
      { t: 0.15, ...CAM.end, ease: 'smooth' },
      { t: 1.4, ...CAM.gets },                                                        // what you get
      { t: V.s2 - 0.1, ...CAM.gets, x: CAM.gets.x + 14, ease: 'smooth' },
      { t: V.s2 + 1.1, ...CAM.cap },                                                  // how capable
      { t: V.s5 - 0.1, ...CAM.cap, x: CAM.cap.x + 14, ease: 'smooth' },
      { t: V.s5 + 1.1, ...CAM.n1 },                                                   // NOTE 1, the small print
      { t: V.s8 - 0.05, ...CAM.n1, x: CAM.n1.x + 12, ease: 'smooth' },
      { t: V.s8 + 1.0, ...CAM.who },                                                  // who it's for
      { t: V.s9 - 0.05, ...CAM.who, x: CAM.who.x - 10, ease: 'smooth' },
      { t: V.s9 + 1.15, ...CAM.lic },                                                 // licence
      { t: V.pull, ...CAM.lic, x: CAM.lic.x + 12, ease: 'smooth' },
      { t: V.pull + 1.8, x: SHEET.w / 2, y: SHEET.h / 2, zoom: PULL, ease: 'smooth' },   // the whole sheet
      { t: dur, x: SHEET.w / 2 + 6, y: SHEET.h / 2, zoom: PULL * 1.006, ease: 'smooth' },
    ]);
    cam = hop(cam, t, 0.15, 1.25, 0.22);                                              // the long pan down-left
    const pe = B.ep(t, V.endIn, 2.2, B.ease.linear), ea = B.smooth(B.prog(t, V.endIn + 0.3, 1.2));   // the sheet recedes as the card letters

    B.paper(ctx, cam, { sheet: SHEET });
    ctx.save(); ctx.globalAlpha = 1 - 0.92 * ea;
    B.view(ctx, cam, () => { drawUse(ctx, t, null, { done: true, settleN2: B.ep(t, 0.3, 0.9, B.ease.linear) }); drawVerdict(ctx, t, V); });
    ctx.restore();
    sources(ctx, t, [
      [0, 0.9, D.srcTag('trainer/train_pretrain.py:78 · train_full_sft.py:79 · README_en.md:42')],
      [V.small - 0.3, V.s2 + 0.4, D.srcTag('README_en.md:365 · model/, dataset/, trainer/')],
      [V.s3 - 0.1, V.review - 0.15, D.srcTag('README_en.md:1620-1626 · self-reported')],
      [V.review - 0.13, V.s5 + 0.35, D.ex.fabricating.src],
      [V.s5 + 0.37, V.table - 0.15, D.ex.condition.src],
      [V.table - 0.13, V.s8 + 0.4, D.srcTag('README_en.md:648-666 · estimates')],
      [V.s9 + 0.3, V.weights - 0.12, D.srcTag('LICENSE · README_en.md:2030')],
      [V.weights - 0.1, V.dataset - 0.12, 'Hugging Face model cards · fetched 2026-11-28'],
      [V.dataset - 0.1, V.pull + 0.4, `Hugging Face dataset card · fetched 2026-11-28 · ${D.srcTag('README_en.md:461')}`],
    ]);
    if (meta) B.endCard(ctx, meta, { p: pe, line: D.endLine });
    B.finish(ctx, t, { dur, vignette: B.lerp(0.45, 0.26, B.smooth(B.prog(t, V.pull + 0.4, 1.4))) });   // lighter corners on the pull-out: the general note sits bottom-left
  },
};
