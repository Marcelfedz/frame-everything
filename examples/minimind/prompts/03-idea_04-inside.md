# Prompt — minimind · 03-idea + 04-inside

You write `scenes/03-idea.js` and `scenes/04-inside.js`. Read first: `frames/git/scene-author.md`, `briefing.md` (facts, guardrails, colour key, recurring objects, sheet plan, lettering table), `narration.md`, `scenes/_data.js` (import `{ D }` from `./_data.js`) and `frames/git/styles/blueprint.md` (kit API and gotchas, especially "Exploding a drawn part" and "Lines converging on a row"; the platform explode there is the model for section A–A). Kit: `import * as B from '/engine/styles/blueprint.js'`. Nothing from the glass kit.

Time every beat from `B.cues(env)`: `c.s(i)` sentence starts (exact), `c.word('x', n)` word starts (estimated inside each sentence, good to ~0.2 s; matched lower-case with **everything but letters and digits stripped**: `feed-forward` → `c.word('feedforward')`, `fine-tuning` → `c.word('finetuning')`, `GPT-3` → `c.word('gpt3')`, `twenty-seven-hundredth` → `c.word('twentysevenhundredth')`, `model_minimind.py` → `c.word('modelminimindpy')`). **Many words repeat in inside: use the occurrence numbers below, counted from the start of the segment.** The times are for orientation only (audio of 2026-11-28).

**Your sheet: Sheet B · "exploded view", 6400 × 3600** (`D.sheets.B`, pull-out zoom `B.W / 6400` = 0.3). Both segments draw the same sheet. idea draws the left column and the hand-made list (`quote`, `plane`, `scale`, `handmade`); inside starts on idea's last frame with all of it at `p: 1` and draws the rest (`stack`, `params`, `section`, `code`, `moe`, `train`, `titleBlock`), then pulls out. Put the shared drawing in a private helper, `scenes/_sheetB.js`, exporting e.g. `drawSheetB(ctx, t, c, { ideaDone })`. Each region `{ r: [x, y, w, h], read }` fits the frame at its `read` zoom: frame it at that zoom when its text has to be read.

**Lettering sizes.** Must-read ≥ 26 px on screen: world ≥ 30 at zoom 0.9, ≥ 31 at 0.85, ≥ 36 at 0.75, ≥ 44 at 0.6, ≥ 48 at 0.55. The Lego line at ~104 world px is the sheet's general note and must read on the pull-out (0.3 → 31 px). Everything else is texture on the pull-out.

**Ink** (`D.ink`): white = the drawing; cyan = real names and sources (paths, code, config values, README lines, dimensions, source tags); dim = examples, construction, texture; **orange pencil = the one thing that matters in the shot, at most two marks per shot**; when the camera leaves a region its pencil marks settle to `INK.dim`.

**The recurring brick** (`D.obj.brick`): a decoder block = a generic studded brick in elevation, plate 1000 × 120 with four studs 80 × 26 on top, title `MiniMindBlock` (mono 34), `layer i` (cyan 28). Sheet A drew the same stack at 0.32. No logo, no lettering on the studs. The airplane in idea is built from smaller bricks of the same design.

---

## 03-idea (28.5 s)

**Question:** What is the one idea behind it?
**Answer:** Build the whole plane yourself, just small: 64M parameters, which the README puts at about 1/2700 of GPT-3, small enough to train on one graphics card and to read every part, with the layers, the training loops and even the text generation written by hand in PyTorch.

| # | start | sentence |
|---|---|---|
| 0 | 0.00 | The README's answer fits in one line: building an airplane from Lego bricks yourself is far more exciting than flying in first class. |
| 1 | 7.00 | So MiniMind builds the whole plane, just small. |
| 2 | 9.61 | Sixty-four million parameters, which the README puts at about one twenty-seven-hundredth the size of GPT-3. |
| 3 | 15.89 | Small enough to train on one graphics card, and small enough to read every part. |
| 4 | 20.38 | And the parts are hand-made. |
| 5 | 22.01 | The layers, the training loops, even the text generation are written directly in PyTorch, not hidden behind a library call. |

Word occurrences: `small` 1 = s1, 2 = s3 ("small enough to train"), 3 = s3 ("small enough to read"); `enough` 1, 2 = s3; `are` 1 = s4, 2 = s5; `readme` 1 = s2 (s0 has `readmes`).

**Beats**

1. `c.s(0)` — Open close on `regions.quote` (zoom ~0.85, centre ≈ (1160, 470)). The Lego line letters big, three lines at ~104 world px (`D.generalNotes.B`): line 1 on `c.word('building')`, line 2 on `c.word('yourself')`, line 3 on `c.word('flying')`; then the attribution `— README_en.md:112` (cyan 36). `B.source(ctx, D.ex.lego.src)`. This lettering is the sheet's general note; it stays.
2. `c.s(0)` cont. — Drift down to include `regions.plane` (zoom ~0.8, centre ≈ (1160, 760)). On `c.word('airplane')` **a brick airplane** draws in `regions.plane`: fuselage = three long bricks end to end, wings = two bricks crossing it, tail fin = one brick upright, stabiliser = one small brick (same stud design as `D.obj.brick`, scaled), construction → outline → studs; lettered `illustration · README_en.md:112` (dim 30). On `c.word('first')` a small airline-seat outline to the right of the plane (back, cushion, armrest: generic line art); on `c.word('class')` a **pencil cross** over the seat and `pencil.note` `first class · not included` (34). The segment's dry joke.
3. `c.s(1)` — **Set up the striking shot.** Fast move down into `regions.scale` and **zoom right in** (~1.4 s, `inOut`) to zoom ~3.0 on the point ≈ (444, 1674). On `c.word('small', 1)` the tiny square draws (28.9 × 28.9 at (430, 1660), `D.obj.scale.mini`), lettered beside it `minimind-3 · 64M` (mono 13 world px → ~39 px on screen at zoom 3). Nothing else is in frame: it looks like a full-size part.
4. `c.s(2)` — **The striking shot: the scale pull-out.** On `c.word('sixtyfour')` the camera pulls out over ~2.6 s (`ease: 'smooth'`) to zoom ~0.55, centre ≈ (1160, 2390), and as it pulls out the outline of GPT-3's square draws around the tiny one (1500 × 1500 at (410, 1640), `D.obj.scale.gpt3`; area ∝ parameters): construction lines first, then the outline, the tiny square sitting in its top-left corner. On `c.word('gpt3')` the big square is lettered in its middle `GPT-3 · 175 billion parameters` (60) with `arXiv:2005.14165` (cyan 34). On `c.word('twentysevenhundredth')` a leader from the tiny square out of the big one to a readable callout `minimind-3 · 64M` (48) with `scale 1 : 2700 · by parameter count · README_en.md:35` (cyan 36), and a **pencil circle** round the tiny square. `B.source(ctx, D.ex.scale.src)`.
5. `c.s(3)` — Pan up and right to `regions.handmade` (zoom ~0.9, centre ≈ (2960, 560)), ~1.4 s. On `c.word('card')` a GPU card (`D.obj.gpu` at 0.8 scale, top-left of the region) lettered `one graphics card` (36) with `README_en.md:35 · :677` (cyan 30). On `c.word('read')` a doc to its right (220 × 300, greeked rows) titled `model/model_minimind.py` (cyan mono 32) with `293 lines` (cyan 30); on `c.word('part')` a `B.span()` boxes a band of its rows.
6. `c.s(4)` — Below them a parts list draws (box, header `hand-made in pytorch · part · where`, 34).
7. `c.s(5)` — Rows letter on their words (`D.handmade`, name 32 · path cyan mono 30): `c.word('layers')` → `the layers · model/model_minimind.py:50-199`; `c.word('loops')` → `the training loop · trainer/train_pretrain.py:24-71`; `c.word('generation')` → `the text generation · model/model_minimind.py:261-293`, with a **pencil underline** under this row (the surprising one: the sampling loop is the repo's own, not a library's); `c.word('pytorch')` → `lora · model/model_lora.py`. On `c.word('hidden')` the README line under the list, `D.ex.native.text` (mono 30, soft-wrapped, drop the "* "), source `README_en.md:38` (cyan 30). `B.source(ctx, D.ex.native.src)`.

**Material on screen (with `src`):** `D.ex.lego` (README_en.md:112), `D.ex.scale` (README_en.md:35), GPT-3's 175B (arXiv:2005.14165), `D.handmade`, `D.ex.native` (README_en.md:38), `D.counts.modelLines`.
**Illustrative:** the brick airplane and the seat (an illustration of the README's line).
**First frame:** close on the empty quote region of sheet B (sheet A's pull-out fades through black before it).
**Last frame (hand-over to inside):** zoom ~0.9 at ≈ (2960, 560): GPU card, model doc, the hand-made list with its pencil underline under "the text generation", the README line under it. The scale circle has settled to dim.

---

## 04-inside (78.5 s)

**Question:** How does it actually work?
**Answer:** Tokens become vectors, pass up through eight identical blocks (each: norm → attention → add back, norm → feed-forward → add back; MoE swaps the feed-forward for four routed experts) and an output layer scores the next token; training is one script per stage, and pretraining and SFT share one loop, differing in data, start weights, a few settings and which tokens count.

| # | start | sentence |
|---|---|---|
| 0 | 0.00 | Let's open the drawing. |
| 1 | 1.54 | The model lives in one file, model_minimind.py. |
| 2 | 4.95 | Text is chopped into tokens, small pieces from a fixed vocabulary, and each one becomes a vector. |
| 3 | 10.48 | The vectors pass up through eight identical blocks, stacked like bricks. |
| 4 | 14.27 | Open one block and you find two parts. |
| 5 | 16.60 | First attention, where each token looks back at the tokens before it and pulls in what matters. |
| 6 | 21.65 | Then a feed-forward layer, which works on each token on its own. |
| 7 | 25.24 | Before each part sits a normalisation step, and around each one runs a shortcut that adds the input back. |
| 8 | 30.96 | That's the whole block, in nine lines of code. |
| 9 | 33.62 | Flip one setting and the feed-forward part becomes four experts with a router, and each token visits just one. |
| 10 | 39.66 | At the top, an output layer scores every possible next token. |
| 11 | 43.23 | Training lives in the trainer folder, one script per stage. |
| 12 | 46.60 | First, pretraining: the model reads plain text and learns to predict the next token. |
| 13 | 51.28 | Then SFT, supervised fine-tuning: it trains on conversations, so it learns to answer like an assistant. |
| 14 | 57.43 | And those two scripts are nearly the same file. |
| 15 | 59.74 | The loop doesn't change. |
| 16 | 61.26 | What changes is the data, the starting weights and a few settings, and in fine-tuning, only the assistant's replies count toward the loss. |
| 17 | 68.73 | Later stages, like reinforcement learning, are optional, one script each. |
| 18 | 72.88 | One footnote: the model class sits on a transformers base, so it loads in the usual tools. |
| — | 77.50 | (pause 1) → end 78.48 |

Word occurrences: `open` 1 = s0, 2 = s4; `file` 1 = s1, 2 = s14; `text` 1 = s2, 2 = s12; `tokens` 1 = s2, 2 = s5; `token` 1 = s5, 2 = s6, 3 = s9, 4 = s10, 5 = s12; `block` 1 = s4, 2 = s8; `two` 1 = s4, 2 = s14; `first` 1 = s5, 2 = s12; `back` 1 = s5, 2 = s7; `feedforward` 1 = s6, 2 = s9; `layer` 1 = s6, 2 = s10; `part` 1 = s7, 2 = s9; `next` 1 = s10, 2 = s12; `model` 1 = s1, 2 = s12, 3 = s18; `learns` 1 = s12, 2 = s13; `finetuning` 1 = s13, 2 = s16; `script` 1 = s11, 2 = s17; `scripts` = s14; `like` 1 = s3, 2 = s13, 3 = s17; `then` 1 = s6, 2 = s13; `what` 1 = s5, 2 = s16.

**Beats — the model (s0–s10)**

1. `c.s(0)` — Start on idea's last frame. Pan down (~1.3 s) to `regions.stack` at zoom ~0.6, centre ≈ (2960, 1920).
2. `c.s(1)` — On `c.word('file', 1)` the figure title `fig. 5 · minimind-3 · decoder-only transformer` (48) and, on `c.word('modelminimindpy')`, `model/model_minimind.py · 293 lines` (cyan mono 44) at the top of the region. `B.source(ctx, D.srcTag('model/model_minimind.py'))`.
3. `c.s(2)` — Bottom of the stack (y ≈ 2600–2720). On `c.word('text', 1)` a strip lettered `text` (44); on `c.word('tokens', 1)` it splits into a row of 8 token cells with small ids inside (dim, `token ids · example`) and the sub `vocabulary · 6,400 tokens · model/tokenizer.json` (cyan 44). On `c.word('vector')` the embedding plate above them, `embed_tokens · 6400 × 768` (mono 44), with one short arrow up per token, lettered `each token → 768 numbers` (44).
4. `c.s(3)` — On `c.word('eight')` the eight bricks build up one by one from the bottom (`layer 0` … `layer 7`, `D.obj.brick`, gap 30), ~2.5 s, construction → outline → studs → title; the token arrows run up the left side. On `c.word('bricks')` a brace on the right `8 × MiniMindBlock` (44) with `num_hidden_layers=8 · :12, :208` (cyan mono 36).
5. `c.s(4)` — **Section A–A.** On `c.word('open', 2)` a cutting-plane line with arrowheads, lettered `a–a`, crosses brick `layer 3`; projection lines run from it up-right as the camera pans to `regions.section` (zoom ~0.75, centre ≈ (5000, 710)), ~1.3 s. There the brick redraws long and horizontal (≈ 2300 × 360) and, on `c.word('two', 1)`, **splits into two parts** that slide apart along a horizontal centreline (draw the moving copies whole with an alpha ramp; letter titles after they stop): left `attention · self_attn`, right `feed-forward · mlp` (40), a ⊕ circle after each. Title `section a–a · one block, opened` (40).
6. `c.s(5)` — In the attention part: a row of six token circles. On `c.word('looks')` arcs run from the last circle back to each earlier one, **only backwards**; on `c.word('matters')` two of the arcs thicken. Sub `q 8 heads · k/v 4 heads · rope` (cyan mono 36) and `looks back only · is_causal = True · :99` (cyan 34). `B.source(ctx, D.code.causal.src)`.
7. `c.s(6)` — On `c.word('feedforward', 1)` in the mlp part: the same six circles, each with its own small up-and-down arrow (one token at a time, no arcs between them). Sub `gate · up · down · silu` (cyan mono 36). A dimension along the part: `width 2432 = ⌈768·π/64⌉·64 · :26` (cyan 34) and a **pencil note** `yes, π` (34). (`D.code.ffnWidth`.)
8. `c.s(7)` — On `c.word('normalisation')` two thin plates `RMSNorm` draw in front of each part (`input_layernorm`, `post_attention_layernorm`, mono 34). On `c.word('shortcut')` two arcs above, each from before its norm to its ⊕, lettered `+ residual` (36); the input arrow enters left, the output leaves right.
9. `c.s(8)` — Pan down to `regions.code` (zoom ~0.9, centre ≈ (4510, 1750)). On `c.word('nine')` `D.code.block.text` letters (mono 30; soft-wrap line 191 at spaces with an indented continuation); a **pencil bracket** along lines 191-199 with `pencil.note` `9 lines · :191-199` (34). While it letters, `B.code`'s highlight follows the words above: `input_layernorm` / `self_attn` / `+= residual` / `mlp`. `B.source(ctx, D.code.block.src)`.
10. `c.s(9)` — Pan right to `regions.moe` (zoom ~0.9, centre ≈ (5780, 1750)). Title `detail b · use_moe=True` (36) and `:189` (cyan 30). On `c.word('feedforward', 2)` a copy of the mlp part appears; on `c.word('experts')` it redraws as four expert plates `expert 0 … 3` (mono 30); on `c.word('router')` a small box `gate · router` (mono 30) in front of them with four thin paths; on `c.word('visits')` one token arrow takes exactly one path (a single white ring on `expert 2`; the other three paths dashed). Lettered `top-1 · :42` and `198M total · ≈ 64M active · README_en.md:610` (cyan 30). Optional small dim line: `README: ~50 % slower to train in native pytorch · :598`.
11. `c.s(10)` — Pan back to the top of the stack (zoom ~0.6, centre ≈ (2960, 1600)). On `c.word('output')` the thin `norm` plate and the `lm_head → 6400 scores` plate draw above `layer 7`; on `c.word('scores')` a fan of ~40 short bars rises above it (texture), the tallest marked `next token` (44). A dashed projection line runs down the stack's left side from `lm_head` to `embed_tokens`, lettered `same weights · tied · :247` (cyan 36). Then the camera eases down (~1 s, centre ≈ (2960, 2400)) while the vertical `B.dim()` on the stack letters `≈ 64M parameters` (44) and the parts list in `regions.params` letters fast (`D.paramParts`: `feed-forward 44.8M · 70 %`, `attention 14.2M · 22 %`, `embedding = output 4.9M · 8 %`, `norms 13K`, 44; header `where the 64M live · computed at 96de892`, 36). On screen only, not narrated.

**Beats — the training (s11–s18)**

12. `c.s(11)` — Pan to `regions.train` (zoom ~0.75, centre ≈ (5000, 2690)). Title `fig. 6 · the trainer folder, in order` (40). At the left a dashed doc `train_tokenizer.py` with a dashed arrow to `model/tokenizer.json` and the note `optional · ships ready-made` (dim 36). On `c.word('stage')` the main line's skeleton: two script docs (≈ 400 × 520) `trainer/train_pretrain.py` (x ≈ 4100) and `trainer/train_full_sft.py` (x ≈ 4650), an arrow between them, and a `.pth` doc (`D.obj.pth`) under each.
13. `c.s(12)` — On `c.word('pretraining')` the pretraining doc fills with greeked rows; a data doc `pretrain_t2t_mini.jsonl` (cyan mono 36) feeds it with `from: none · random` (36). On `c.word('predict')` its plain line `read text · predict the next token` (40). On `c.word('token', 5)` a tiny strip above it: four cells `t1 t2 t3 t4` and the same cells shifted one place `t2 t3 t4 t5`, lettered `labels = every token, one step ahead · lm_dataset.py:56-57 · :255-257` (cyan 30). `out/pretrain_768.pth` letters on its doc.
14. `c.s(13)` — On `c.word('sft')` the SFT doc fills; data `sft_t2t_mini.jsonl` feeds it; an arrow from `out/pretrain_768.pth` into it lettered `from: pretrain` (36). On `c.word('assistant')` its plain line `conversations · answer like an assistant` (40). `out/full_sft_768.pth` letters on its doc.
15. `c.s(14)`–`c.s(16)` — **The striking shot of inside: the overlay.** On `c.word('same')` the SFT doc slides left onto the pretraining doc (moving copy whole, alpha ramp), the two outlines coincide, projection lines at the corners. On `c.word('loop')` a white brace along the shared middle rows: `train_epoch() · lines 24-71 · identical` (36). On `c.word('changes')` **13 pencil ticks** appear on the docs' left edge at the real heights of the differing lines (pretraining-side line numbers in `D.diffHunks[].at` / `D.diff[].lines`, scaled over 166 lines), with `pencil.note` `13 of 166 lines differ` (34) and `diff at 96de892` (cyan 30). In the freed space to the right (x ≈ 4650–6200) a small table letters row by row on the words (mono 30, from `D.diff`): `c.word('data')` → `--data_path   pretrain_t2t_mini.jsonl → sft_t2t_mini.jsonl`; `c.word('weights')` → `--from_weight   'none' → 'pretrain'`; `c.word('settings')` → `--learning_rate 5e-4 → 1e-5 · --batch_size 32 → 16 · …`; `c.word('replies')` → `dataset   PretrainDataset → SFTDataset`. Under the table, the label strip: a conversation as token cells, `user · what is a token?` cells hatched and dim lettered `-100 · ignored`, `assistant · a small piece of text.` cells white lettered `counted` (the words are `D.example.sftRow`: letter `example`), source `dataset/lm_dataset.py:68, :91-107` (cyan 30). On `c.word('loss')` a **pencil underline** under the counted cells (second orange mark; the tick note is the first). `B.source(ctx, D.code.labelsSft.src)`.
16. `c.s(17)` — Under the docs (y ≈ 2930–3100) the six optional scripts letter in a row, staggered on `c.word('later')` (`D.trainers.optional`, mono 30), a brace over them `optional · each starts from full_sft` (36) and **one** arrow from `out/full_sft_768.pth` to the brace. On `c.word('reinforcement')` the four RL names (`train_dpo.py`, `train_ppo.py`, `train_grpo.py`, `train_agent.py`) re-stroke.
17. `c.s(18)` — Ease up (centre ≈ (4600, 2150), zoom ~0.75) to the bottom of the code region. On `c.word('footnote')` a boxed note letters under the code: `class MiniMindForCausalLM(PreTrainedModel, GenerationMixin):` (mono 30, the first line of `D.code.head`) with `transformers base · model_minimind.py:4, :239` (cyan 30) and, on `c.word('tools')`, `loads in the usual tools` (36). `B.source(ctx, D.code.head.src)`.
18. Pull out to the whole sheet B (start ≈ `c.word('usual')`, `ease: 'smooth'`, ~1.8 s, zoom `B.W / 6400`, centre (3200, 1800)) and hold through the final pause. During the pull-out: `B.frame()` zones; `B.titleBlock(ctx, …, D.titleBlock(2, 'exploded view'))` in `regions.titleBlock`. The Lego line is the readable general note. At most two orange marks remain visible (keep `13 of 166 lines differ` and the counted-cells underline; the others have settled to dim).

**Repo material on screen (with `src`):** `D.code.block` / `blockForward`, `D.code.causal`, `D.code.ffnWidth`, `D.code.moeSwitch`, `D.code.head`, `D.code.labelsPretrain`, `D.code.labelsSft`, `D.code.sftBos`, `D.diff` / `D.diffHunks`, `D.trainers`, `D.counts`, `D.paramParts` (computed), `D.ex.structure` (for wording), README_en.md:610 (MoE totals).
**Illustrative ("example"):** the token ids in the cells; the six token circles; the user/assistant words in the label strip; the bar fan of scores.
**First frame:** idea's last frame.
**Last frame:** the whole sheet B, complete; the Lego line readable.

---

## Guardrails (both segments)

- **"Hand-made in PyTorch", honestly.** The layers, loops, losses, LoRA and sampling are the repo's own PyTorch. But the model class subclasses `transformers`' `PreTrainedModel` + `GenerationMixin` (the footnote, s18), the tokenizer is loaded with `AutoTokenizer`, and `train_tokenizer.py` uses Hugging Face `tokenizers`. Never letter "no libraries", "zero dependencies" or "nothing but PyTorch".
- **The structure is drawn from `model/model_minimind.py`**, not copied from the README's `LLM-structure.jpg` (which stays off screen). Show only what the code holds: pre-norm RMSNorm, causal attention with 8 query / 4 key-value heads and RoPE, SwiGLU feed-forward, residuals, 8 layers, tied embedding, MoE as an option.
- **1/2700** is the README's comparison (`README_en.md:35`); GPT-3's 175B comes from its paper. The squares are scaled by parameter count; letter `by parameter count`.
- **The tokenizer** is drawn dashed: it ships ready-made, and the README advises against retraining it.
- **Computed numbers** (64M breakdown, 13 of 166 lines) carry `computed` / `diff at 96de892`.
- **Example material is labelled** (token ids, the user/assistant words, the airplane as an illustration).
- **No logos** (Lego, PyTorch, Hugging Face, NVIDIA, OpenAI), no README images, no real people's names.
- Code is verbatim from `D.code`; soft-wrap long lines at spaces only, never cut a line short or reorder lines.
- Something new is drawn every 2–3 s; reveals are strokes and letters, never fades of finished drawings (except moving copies drawn whole with an alpha ramp, per the gotcha); one pan per sentence at most.
- Mind the callout direction gotcha (pass `dir`), break projection lines around title bands, avoid spaghetti (one brace + one arrow for the optional six), and keep stagger maths reaching ≥ 1 so no pen tip glows on a finished line.
