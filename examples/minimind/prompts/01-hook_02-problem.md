# Prompt — minimind · 01-hook + 02-problem

You write `scenes/01-hook.js` and `scenes/02-problem.js`. Read first: `frames/git/scene-author.md`, `briefing.md` (facts, guardrails, colour key, recurring objects, sheet plan, lettering table), `narration.md`, `scenes/_data.js` (import `{ D }` from `./_data.js`), and `frames/git/styles/blueprint.md` (kit API and gotchas). Kit: `import * as B from '/engine/styles/blueprint.js'`. Nothing from the glass kit.

Time every beat from `B.cues(env)`: `c.s(i)` sentence starts (exact), `c.word('x', n)` word starts (estimated inside each sentence, good to ~0.2 s; matched lower-case with **everything but letters and digits stripped**, so `seventy-two` → `c.word('seventytwo')`, `fine-tuning` → `c.word('finetuning')`). Occurrence numbers below are counted from the start of the segment. The times in the tables are for orientation only (audio of 2026-11-28).

**Your sheet: Sheet A · "general arrangement", 5120 × 2880** (`D.sheets.A`, pull-out zoom `B.W / 5120` = 0.375). Both segments draw the same sheet: hook draws the top row (`title`, `arrangement`), problem starts on hook's last frame with all of it at `p: 1` and draws the bottom row (`usual`, `big`, `note`, `titleBlock`), then pulls out. Put the shared drawing in a private helper, `scenes/_sheetA.js`, exporting e.g. `drawSheetA(ctx, t, c, { hookDone })`. Each region `{ r: [x, y, w, h], read }` fits the frame at its `read` zoom: frame it at that zoom when its text has to be read.

**Lettering sizes.** Must-read text ≥ 26 px on screen: world ≥ 30 at zoom 1, ≥ 34 at 0.85, ≥ 36 at 0.78, ≥ 44 at 0.62. The general note `internals not shown.` at 150 world px is what reads on the pull-out (0.375 → 56 px).

**Ink** (`D.ink`): white = the drawing; cyan = real names and sources (paths, the repo id, README lines, dimensions, source tags); dim = examples (lettered "example"), construction, hidden lines; **orange pencil = the one thing that matters in the shot, at most two marks per shot**; when the camera leaves a region its pencil marks settle to `INK.dim`, **except the NOTE 1 flag, which stays orange all video long on this sheet** (it is the hook's promise).

**The recurring brick** (`D.obj.brick`, `D.obj.stack`): a decoder block is a generic studded brick in elevation (plate 1000 × 120, four studs 80 × 26 on top, title `MiniMindBlock`). On this sheet the stack appears at `D.obj.stack.hookScale` = 0.32 (bricks 320 × 38, studs 26 × 8, gap 10). Sheet B draws the same stack full size: keep the proportions so it reads as the same object. No logo, no lettering on the studs.

---

## 01-hook (27.1 s)

**Question:** What is this repo, and why should I care?
**Answer:** MiniMind teaches you to train a ~64M-parameter language model from scratch, from random numbers to a model you chat with, and the whole model is one 293-line file; 72,297 stars on 28 Nov 2026; its "≈ RMB 3 · 2 h" tagline has small print we'll read later.

| # | start | sentence |
|---|---|---|
| 0 | 0.00 | This is MiniMind, a repository that teaches you to train a language model from scratch. |
| — | 4.42 | (pause 1) |
| 1 | 5.83 | Not download one. |
| 2 | 7.27 | Train one, from random numbers to a model you can chat with: about sixty-four million parameters. |
| 3 | 12.69 | The whole model is one file: under three hundred lines of PyTorch. |
| 4 | 16.68 | As of November twenty-eighth, twenty twenty-six, it has about seventy-two thousand stars. |
| 5 | 21.86 | Its opening line says about three yuan and two hours. |
| 6 | 24.74 | There's small print. |
| 7 | 26.10 | We'll read it. |

Word occurrences: `train` 1 = s0, 2 = s2; `model` 1 = s0, 2 = s2, 3 = s3; `about` 1 = s2, 2 = s4, 3 = s5; `three` 1 = s3 ("three hundred"), 2 = s5 ("three yuan").

**Beats**

1. `c.s(0)` — Open close on the title region (zoom ~1.3, centre ≈ (820, 520)); `B.brand(ctx)` for the first ~3 s. Guidelines, then the title `MINIMIND` (`B.title`, size 200, at (200, 480)) letters over ~1.5 s. On `c.word('repository')` the repo id `jingyaogong/minimind` (cyan mono 36) under it. On `c.word('scratch')` our one line (`D.oneLine`, 44, two lines): `train a 64M language model` / `from scratch, and read every part`. Settle to zoom 1.0 during the pause.
2. `c.s(1)` — Pan right to Fig. 1 (`regions.arrangement`, zoom ~0.62, centre ≈ (3470, 680)), ~1.2 s. On `c.word('download')` a dashed box at the far left of Fig. 1 lettered `download a trained model` (dim 44) with a dashed arrow towards the stack position.
3. `c.s(2)` — On `c.word('train', 2)` a **pencil cross** strikes the dashed download box (first orange mark of the shot). Then Fig. 1 draws left to right, construction → outline → lettering:
   - a small grid of random numbers (6 × 4 cells, values seeded, mono 28, dim) at the bottom left, lettered `random init · example` (dim 44) on `c.word('random')`;
   - the main row (y ≈ 620): a `text` doc (200 × 260) → arrow → a `tokenizer` doc (200 × 200, sub `model/tokenizer.json`, cyan mono 30 — texture at this zoom) → arrow → **the stack** (`D.obj.stack` at 0.32, bottom → top: token row, `embed_tokens` plate, eight bricks building up one by one in ~1.2 s, `norm`, `lm_head`) → arrow → `next token` → a speech-balloon outline lettered `chat` (44) on `c.word('chat')`;
   - under the row, the training line: from the random grid, two boxes `stage 1 · pretrain` and `stage 2 · sft` (44) with arrows up into the stack; subs `train_pretrain.py`, `train_full_sft.py` (cyan mono 30).
   On `c.word('parameters')` a vertical `B.dim()` along the stack: `≈ 64M parameters` (44).
4. `c.s(3)` — On `c.word('file')` a callout from the stack: **"the whole model · one file"** (44), sub `model/model_minimind.py · 293 lines` (cyan mono 40, `D.files[0]`). `B.source(ctx, D.srcTag('model/model_minimind.py'))` while it is the subject.
5. `c.s(4)` — Pan back left to the title corner (zoom 1.0, centre ≈ (1010, 640)), ~1.2 s. On `c.word('november')` a `B.dim()` starts under the title across its width and its value letters on `c.word('stars')`: `D.numbers.stars.dim` = `★ 72,297 stars · 28 Nov 2026` (cyan mono 34). Drawing-room humour: the repo is dimensioned by its stars.
6. `c.s(5)` — On `c.word('three', 2)` the claim letters under the one line: **`≈ RMB 3 · 2 h`** (60, white) and, on `c.word('hours')`, its source `README_en.md:34 · self-reported` (cyan 30). `B.source(ctx, D.ex.claim.src)`.
7. `c.s(6)` — **The striking shot is small and orange:** on `c.word('small')` the **NOTE 1 flag** (pencil triangle, side 70, a `1` inside, `D.obj.flag`) lands beside the claim with a short pencil leader, and `pencil.note` letters `see note 1 · sheet 3` (34). Let it sit. The flag stays orange for the rest of sheet A.
8. `c.s(7)` — Hold close (zoom 1.0) on the title corner with a slow drift; the meta line `D.meta` (`apache-2.0 · python · created 2024-07-27`, 32, dim) letters in the last second so the frame isn't static.

**Material on screen (with `src`):** repo id and stars (`repo/meta.json`), `D.oneLine` (ours), `D.files[0]` (293 lines, counted), `D.ex.claim` (README_en.md:34), `D.numbers.params` (README + computed).
**Illustrative ("example"):** the random-number grid; the download box; the text doc and balloon are diagram furniture, not real content.
**First frame:** close on the empty title region of sheet A.
**Last frame (hand-over to problem):** zoom 1.0 at ≈ (1010, 640): title, repo id, one line, star dimension, claim `≈ RMB 3 · 2 h` with the orange NOTE 1 flag and its note; Fig. 1 complete just off-frame right (the pencil cross on the download box settled to dim).

---

## 02-problem (34.5 s)

**Question:** What hurts without it?
**Answer:** Frameworks run the whole pipeline in about a dozen lines but hide the inside, and real models are too big to train at home, so most people stop at fine-tuning someone else's model.

| # | start | sentence |
|---|---|---|
| 0 | 0.00 | The usual way in: import a framework, write a dozen lines, and it loads a model, loads data and trains. |
| 1 | 5.78 | The README says it plainly: libraries like transformers, TRL and PEFT are convenient, but they keep you away from what's underneath. |
| 2 | 12.87 | You never touch a layer, a loss or a training step. |
| 3 | 15.82 | And you can't just train a big one. |
| 4 | 17.59 | Models with tens or hundreds of billions of parameters are hard to train on a personal machine, and often hard even to run. |
| 5 | 24.65 | So, the README says, most attempts stop at fine-tuning someone else's model. |
| 6 | 28.51 | It compares that to teaching Newton to use a smartphone: interesting, but it won't teach him physics. |
| — | 33.54 | (pause 1) → end 34.5 |

Word occurrences: `loads` 1 = "loads a model", 2 = "loads data" (both s0); `model` 1 = s0, 2 = s5; `readme` 1 = s1, 2 = s5; `hard` 1 = "hard to train", 2 = "hard even to run" (both s4); `train` 1 = s3, 2 = s4.

**Beats**

1. `c.s(0)` — Start on hook's last frame. Pan down to `regions.usual` (zoom ~0.85, centre ≈ (1280, 1850)), ~1.3 s. Fig. 2 titled `fig. 2 · the usual way` (40). On `c.word('dozen')` a doc (300 × 460 at ≈ (240, 1420)) draws with **12 greeked rows** (dim; no readable code: `D.example.dozenLines`), lettered `a dozen lines · example, not from this repo` (dim 32) with a small vertical `B.dim()` `≈ 12 lines`. On `c.word('loads', 1)` an arrow runs from the doc into **the housing** (`D.obj.housing`, 900 × 600 at ≈ (800, 1450)): construction → outline → hatched walls (`B.hatch`, 60 wide) → title band `transformers / trl / peft` (cyan mono 36). As the arrow arrives, four port labels letter on the housing's left face, staggered across `c.word('loads', 1)`, `c.word('loads', 2)` and `c.word('trains')`: `load model` · `load dataset` · `inference` · `reinforcement learning` (mono 30, the README's own four, from `D.ex.dozen`). On `c.word('trains')` one white ring pulses at the housing's output arrow.
2. `c.s(1)` — Under the housing, across the region (x 240–2360, y ≈ 2130–2330), the README letters in mono 30, soft-wrapped at spaces: on `c.word('readme')` `D.ex.dozen.text`, on `c.word('convenient')` `D.ex.convenient.text`. `B.source(ctx, D.ex.convenient.src)`. On `c.word('transformers')` the housing title re-strokes. On `c.word('underneath')` the **pencil stamp** `INTERNALS NOT SHOWN` (a pencil box, lettering 40) lands across the housing face: the orange mark of this shot.
3. `c.s(2)` — Inside the housing, three hidden-line drawings (dashed, `INK.ghost` / dim) appear on their words: `c.word('layer')` a small brick outline lettered `layer`; `c.word('loss')` a falling curve lettered `loss`; `c.word('step')` a loop arrow lettered `training step` (dim 30). Drafting joke: they exist, the drawing just doesn't show them. (Our framing, not a claim that the libraries are closed: they are open source.)
4. `c.s(3)` — Pan right to `regions.big` (zoom ~0.78, centre ≈ (3730, 1850)), ~1.2 s. Fig. 3 titled `fig. 3 · the big ones` (40). On `c.word('big')` **a personal GPU** (`D.obj.gpu` drawing at ≈ (2600, 1500), 620 × 240, two fan circles, bracket) lettered `personal gpu · example` (dim 36).
5. `c.s(4)` — **The striking shot: the slab that doesn't fit.** On `c.word('models')` the slab (`D.obj.slab`, 2000 × 180 at ≈ (2900, 1880)) draws, and **break lines** (the drafting zigzag pair) cut both of its ends: shortened, because it doesn't fit the sheet. A `B.dim()` along it that runs out through the break lines, lettered `tens to hundreds of billions of parameters` (40), sub `README_en.md:110` (cyan 30). Keep the GPU visibly tiny next to it. On `c.word('hard', 1)` a callout between the GPU and the slab `hard to train on a personal machine` (36); on `c.word('hard', 2)` a second line `often hard even to run` (36). `B.source(ctx, D.ex.bigModels.src)`.
6. `c.s(5)` — On `c.word('finetuning')` a small patch plate (160 × 60) lettered `lora · fine-tune` (cyan mono 30) clamps onto the slab's top edge with two short lines. Callout **"most attempts stop here"** (36), sub `README_en.md:110` (cyan 30). `B.source(ctx, D.ex.stopAt.src)`.
7. `c.s(6)` — On `c.word('smartphone')` a phone outline (`D.obj.phone`, 150 × 290 at ≈ (4620, 1460)) draws. Under it, mono 30, two lines: `“…interesting, but not quite the original goal` / `of understanding the essence of physics.”` and `README_en.md:110` (cyan 30). **Never letter or draw Newton** (a real person): the narration carries the name; the sheet carries the phone and the README's ending.
8. Pull-out to the whole sheet A (start ≈ `c.word('physics')`, `ease: 'smooth'`, ~1.8 s, zoom `B.W / 5120`, centre (2560, 1440)) and hold through the pause. During the pull-out: `B.frame()` zones; the general note `internals not shown.` (`D.generalNotes.A`, 150 world px) letters in `regions.note`; `B.titleBlock(ctx, …, D.titleBlock(1, 'general arrangement'))` in `regions.titleBlock`. Orange left on the sheet: the NOTE 1 flag and the `INTERNALS NOT SHOWN` stamp (all other pencil settled to dim).

**Material on screen (with `src`):** `D.ex.dozen`, `D.ex.convenient` (README_en.md:112), `D.ex.bigModels`, `D.ex.stopAt`, the end of `D.ex.newton` (README_en.md:110).
**Illustrative ("example"):** the dozen-line doc (greeked); the personal GPU; the three hidden-line drawings (our framing).
**First frame:** hook's last frame.
**Last frame:** the whole sheet A, complete; general note readable.

---

## Guardrails (both segments)

- **The claim never appears without its flag.** `≈ RMB 3 · 2 h` always has the NOTE 1 flag beside it; never letter "an LLM in 2 hours", "on any machine" or "on your laptop".
- **64M** is the README's figure and our computation (63,912,192 from the config): if you letter the exact number, add `computed at 96de892`.
- **No real people's names.** The repo id `jingyaogong/minimind` appears only as the repo id and in source tags; no person's name anywhere, and no Newton on screen.
- **No README images, no logos.** The logo, gif and structure diagrams stay off screen; the stack is our own drawing. No NVIDIA, Hugging Face, PyTorch or Lego marks. The housing's names are lettering only.
- **Example material is labelled**: the dozen lines are greeked, no invented API calls; the GPU is `personal gpu · example`.
- Quotes are verbatim (`D.ex.*.text`), soft-wrapped at spaces only; the only cut allowed is the opening ellipsis on the README's smartphone sentence, which drops the name.
- Something new is drawn every 2–3 s; reveals are strokes and letters, never fades of finished drawings; one pan per sentence at most.
- Mind the callout direction gotcha (pass `dir`), break projection lines around title bands, and keep stagger maths reaching ≥ 1 so no pen tip glows on a finished line.
