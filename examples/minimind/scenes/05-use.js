// 05-use — minimind · style blueprint · sheet C (in use), top row.
// What does using it look like? Step 1 clone + install (torch is commented out in requirements.txt: install it yourself;
// the README's GPU check) · step 2 the two mini datasets into ./dataset/, drawn to scale (2.8 GB together; the full sets
// ghosted) · steps 3–5 the README's commands: pretrain → out/pretrain_768.pth → SFT (from those weights) →
// out/full_sft_768.pth = the brick stack "your model" → the 💬 prompt in the terminal · the README's reference 3090, more
// cards via torchrun, cpu / mps with the README's warning · back to the train commands for NOTE 2 (default 2 epochs, the
// README's timings are for 1). Ends close on NOTE 2 (verdict starts on that frame).
import * as B from '/engine/styles/blueprint.js';
import { D } from './_data.js';
import { SHEET, CAM, useTimes, drawUse, sources, hop } from './_sheetC.js';

export default {
  async setup() {},

  draw(ctx, t, env) {
    const c = B.cues(env), dur = env.dur, T = useTimes(c);
    let cam = B.camera(t, [
      { t: 0, ...CAM.open0 },                                                         // close on the empty step-1 region
      { t: T.reqs - 0.15, ...CAM.open0, x: CAM.open0.x + 12, ease: 'smooth' },
      { t: T.pytorch + 0.55, ...CAM.clone },                                          // settle to 0.9: commands + requirements.txt
      { t: T.s2 - 0.05, ...CAM.clone, x: CAM.clone.x + 14, ease: 'smooth' },
      { t: T.s2 + 1.2, ...CAM.data },                                                 // step 2 · the dataset folder
      { t: T.s3 - 0.05, ...CAM.data, x: CAM.data.x + 14, ease: 'smooth' },
      { t: T.s3 + 1.3, ...CAM.train },                                                // steps 3–4 · the train commands
      { t: T.s5 - 0.05, ...CAM.train, x: CAM.train.x + 12, ease: 'smooth' },
      { t: T.s5 + 1.1, ...CAM.eval },                                                 // step 5 · chat
      { t: T.s6 - 0.05, ...CAM.eval, x: CAM.eval.x + 12, ease: 'smooth' },
      { t: T.s6 + 1.25, ...CAM.gpu },                                                 // the README's reference card
      { t: T.s8 - 0.05, ...CAM.gpu, x: CAM.gpu.x + 12, ease: 'smooth' },
      { t: T.s8 + 1.0, ...CAM.cpu },                                                  // cpu / mps
      { t: T.s9 - 0.05, ...CAM.cpu, x: CAM.cpu.x + 10, ease: 'smooth' },
      { t: T.s9 + 1.2, ...CAM.end, x: CAM.end.x - 14, zoom: CAM.end.zoom * 0.985 },   // back to the train commands, NOTE 2
      { t: dur, ...CAM.end, ease: 'smooth' },                                         // = verdict's first frame
    ]);
    cam = hop(cam, t, T.s3 - 0.05, 1.35, 0.14);                                       // the long pan up-right
    cam = hop(cam, t, T.s6 - 0.05, 1.3, 0.1);
    cam = hop(cam, t, T.s9 - 0.05, 1.25, 0.12);

    B.paper(ctx, cam, { sheet: SHEET });
    B.view(ctx, cam, () => drawUse(ctx, t, T));
    sources(ctx, t, [
      [0.3, T.s1 + 0.3, D.srcTag('README_en.md:263-264')],
      [T.s1 + 0.32, T.gpu - 0.1, D.code.torchReq.src],
      [T.gpu - 0.08, T.s2 + 0.45, D.ex.torchCheck.src],
      [T.s2 + 0.5, T.s3 + 0.45, D.srcTag('README_en.md:325, 526-535')],
      [T.s3 + 0.5, T.weights - 0.1, D.srcTag('README_en.md:354, 357, 362, 365')],
      [T.weights - 0.08, T.s5 + 0.25, D.code.fromWeightSft.src],
      [T.s5 + 0.27, T.s6 + 0.35, D.srcTag('README_en.md:372 · eval_llm.py:70')],
      [T.s6 + 0.37, T.share - 0.15, D.srcTag('README_en.md:651')],
      [T.share - 0.13, T.s8 + 0.35, D.ex.torchrun.src],
      [T.s8 + 0.37, T.s9 + 0.35, D.ex.cpu.src],
      [T.s9 + 0.37, dur + 1, D.srcTag('trainer/train_pretrain.py:78 · train_full_sft.py:79 · README_en.md:42')],
    ]);
    B.finish(ctx, t, { dur });
  },
};
