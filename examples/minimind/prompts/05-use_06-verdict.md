# Prompt — minimind · 05-use + 06-verdict

You write `scenes/05-use.js` and `scenes/06-verdict.js`. Read first: `frames/git/scene-author.md`, `briefing.md` (facts, guardrails, colour key, recurring objects, sheet plan, lettering table), `narration.md`, `scenes/_data.js` (import `{ D }` from `./_data.js`), and `frames/git/styles/blueprint.md` (kit API and gotchas; the end card is `B.endCard`). Kit: `import * as B from '/engine/styles/blueprint.js'`. Nothing from the glass kit.

Time every beat from `B.cues(env)`: `c.s(i)` sentence starts (exact), `c.word('x', n)` word starts (estimated inside each sentence, good to ~0.2 s; matched lower-case with **everything but letters and digits stripped**: `fine-tuning` → `c.word('finetuning')`, `README's` → `c.word('readmes')`, `non-commercial` → `c.word('noncommercial')`, `thirty-ninety` → `c.word('thirtyninety')`). Occurrence numbers below are counted from the start of the segment. The times are for orientation only (audio of 2026-11-28).

**Your sheet: Sheet C · "in use", 6000 × 3375** (`D.sheets.C`, pull-out zoom `B.W / 6000` = 0.32). Both segments draw the same sheet: use draws the top row (`clone`, `data`, `train`, `hardware`), verdict starts on use's last frame with all of it at `p: 1` and draws the bottom rows (`gets`, `capable`, `note1`, `who`, `licence`, `note`, `titleBlock`), pulls out, then shows the end card. Put the shared drawing in a private helper, `scenes/_sheetC.js`, exporting e.g. `drawSheetC(ctx, t, c, { useDone })`. Each region `{ r: [x, y, w, h], read }` fits the frame at its `read` zoom.

**Lettering sizes.** Must-read ≥ 26 px on screen: world ≥ 30 at zoom 0.9, ≥ 31 at 0.85, ≥ 39 at 0.68. Commands in `regions.train` are mono 40. The general note `lego, not first class.` at 150 world px reads on the pull-out (0.32 → 48 px).

**Ink** (`D.ink`): white = the drawing; cyan = real names and sources (commands, paths, file sizes, README lines, source tags); dim = examples, construction, texture; **orange pencil = the one thing that matters in the shot, at most two marks per shot**; when the camera leaves a region its pencil marks settle to `INK.dim`.

**Recurring objects** (`D.obj`): the brick stack (here small, as "your model"), the `.pth` weights docs, the GPU card (`NVIDIA 3090 · 24 GB`, our line art, no logo), and the NOTE flags (pencil triangles with a number: NOTE 2 on the train commands in use; NOTE 1 resolved in the verdict — the same flag that sat on the claim on sheet A).

---

## 05-use (44.1 s)

**Question:** What does using it look like?
**Answer:** Clone and install (PyTorch separately), put the two mini datasets (2.8 GB) in `./dataset`, run the pretraining then the fine-tuning script from `trainer/`, then chat with `eval_llm.py`; the README assumes an NVIDIA GPU (single 3090 in its numbers), CPU/MPS works with big differences, and the scripts default to two epochs while the README's timings are for one.

| # | start | sentence |
|---|---|---|
| 0 | 0.00 | Clone the repo and install the requirements. |
| 1 | 2.54 | PyTorch itself isn't in that file, so check your GPU setup first, as the README suggests. |
| 2 | 8.01 | Download two files into the dataset folder, the mini pretraining and fine-tuning sets, under three gigabytes together. |
| 3 | 14.57 | Then, from the trainer folder, run the pretraining script, then the fine-tuning script. |
| 4 | 18.82 | Fine-tuning starts from the weights pretraining saved. |
| 5 | 21.75 | Then the eval script opens a chat with your model, right in the terminal. |
| 6 | 25.64 | The README assumes an NVIDIA card. |
| 7 | 27.87 | Its numbers come from a single thirty-ninety, and more cards just share the work. |
| 8 | 31.99 | A CPU or an Apple chip can run it too, but the README warns that speed and compatibility differ a lot. |
| 9 | 38.00 | One catch: both scripts default to two epochs, two full passes over the data. |
| 10 | 42.31 | The README's timings are for one. |

Word occurrences: `readme` 1 = s1, 2 = s6, 3 = s8 (s10 is `readmes`); `two` 1 = s2, 2 = "two epochs", 3 = "two full" (both s9); `folder` 1 = s2, 2 = s3; `pretraining` 1 = s2, 2 = s3, 3 = s4; `finetuning` 1 = s2, 2 = s3, 3 = s4; `script` 1 = "pretraining script", 2 = "fine-tuning script" (both s3), 3 = s5; `then` 1 = "Then, from", 2 = "then the fine-tuning" (both s3), 3 = s5; `run` 1 = s3, 2 = s8.

**Beats**

1. `c.s(0)` — Open close on `regions.clone` (zoom ~1.1, centre ≈ (1110, 420)), settling to 0.9. Title `step 1 · clone and install` (40). The commands letter like typing (mono 32, cyan): `D.ex.clone.text` on `c.word('clone')`, `D.ex.install.text` on `c.word('install')`; source `README_en.md:263-264`. A small dim note under the install line: `-i … = a package mirror (aliyun)` (30). `B.source(ctx, D.srcTag('README_en.md:263-264'))`.
2. `c.s(1)` — To the right of the commands, a small doc `requirements.txt` (220 × 300, greeked rows) whose last rows are lettered: `# torch==2.6.0` (cyan mono 30, `D.code.torchReq`, requirements.txt:34) — commented out. On `c.word('pytorch')` a **pencil circle** round that row and `pencil.note` `pytorch: install it yourself` (34). On `c.word('gpu')` the README line `D.ex.torchCheck.text` letters under the commands (mono 30, soft-wrapped), source `README_en.md:315` (cyan 30).
3. `c.s(2)` — Pan down to `regions.data` (zoom ~0.9, centre ≈ (1110, 1380)). Title `step 2 · data into ./dataset/` (40). A folder outline `./dataset/` (cyan mono 34). On `c.word('two', 1)` two docs draw inside it **with heights to scale of their size**: `pretrain_t2t_mini.jsonl · 1.2 GB` and `sft_t2t_mini.jsonl · 1.6 GB` (mono 30; heights 300 : 400). On `c.word('gigabytes')` a brace `2.8 GB together` (40). The other six files from `D.ex.dataFiles` (`agent_rl`, `agent_rl_math`, `dpo`, `pretrain_t2t` 10GB, `rlaif`, `sft_t2t` 14GB) draw as ghost docs to the right, lettered `full sets and rl data · optional` (dim 30). Source `README_en.md:325, :526-535`.
4. `c.s(3)` — Pan to `regions.train` (zoom ~0.68, centre ≈ (3260, 940)), ~1.3 s. Title `steps 3–5 · train, train, chat` (48). On `c.word('trainer')` a folder tab `trainer/` (cyan mono 40). On `c.word('pretraining', 2)` `D.ex.trainPretrain.text` letters (`cd trainer && python train_pretrain.py`, mono 40) with an arrow to a `.pth` doc `out/pretrain_768.pth` (cyan mono 36); on `c.word('finetuning', 2)` `D.ex.trainSft.text` (`cd trainer && python train_full_sft.py`, mono 40). Sources `README_en.md:354, :362`.
5. `c.s(4)` — On `c.word('weights')` an arrow from `out/pretrain_768.pth` into the SFT line, lettered `--from_weight pretrain · default` (cyan 36, `train_full_sft.py:96`). At the end of the SFT arrow `out/full_sft_768.pth` and, beside it, **the brick stack** (`D.obj.stack` at ~0.3) building up fast, lettered `your model` (44).
6. `c.s(5)` — On `c.word('eval')` `D.ex.eval.text` (`python eval_llm.py --weight full_sft`, mono 40, `README_en.md:372`). Under it a terminal outline with the real input prompt only: `💬: ` and a blinking cursor (`eval_llm.py:70`), lettered `chat in the terminal` (44). **Never write a model reply.**
7. `c.s(6)`–`c.s(7)` — Pan right to `regions.hardware` (zoom ~0.68, centre ≈ (5150, 940)). On `c.word('nvidia')` the GPU card (`D.obj.gpu`, 620 × 240) draws: board, two fans, bracket; lettered `NVIDIA 3090 · 24 GB` (44) and `the readme's reference card · README_en.md:651` (cyan 36). On `c.word('single')` a small `× 1` beside it. On `c.word('cards')` two ghost cards stack behind it, with `D.ex.torchrun.text` (`torchrun --nproc_per_node N train_xxx.py`, mono 36, `README_en.md:385`) and `more cards share the work · ddp` (40).
8. `c.s(8)` — Below, on `c.word('cpu')` two small chip outlines `cpu` and `mps · apple` (dim 40); on `c.word('warns')` the README's words `training speed and compatibility will differ significantly` (mono 34, from `D.ex.cpu`, `README_en.md:316`).
9. `c.s(9)`–`c.s(10)` — Pan back to the train commands (zoom ~0.9, centre ≈ (3100, 700)), ~1.2 s. On `c.word('catch')` the **NOTE 2 flag** (pencil triangle with `2`, side 70) lands beside the two train commands. On `c.word('epochs')` `pencil.note` `--epochs default 2` (34) and the code line `D.code.epochsPre.text` (mono 30) with `train_pretrain.py:78 · train_full_sft.py:79` (cyan 30). On `c.word('readmes')` the second pencil line `the readme's timings are for 1` (34). Hold.

**Material on screen (with `src`):** `D.ex.clone`, `D.ex.install`, `D.code.torchReq`, `D.ex.torchCheck`, `D.ex.dataFiles`, `D.ex.trainPretrain`, `D.ex.trainSft`, `D.code.fromWeightSft`, `D.ex.eval`, `D.code.evalPrompt` (the `💬: ` prompt only), `D.ex.torchrun`, `D.ex.cpu`, `D.ex.gpuAuthor` (optional small line: `the author's own machine: 8 × 3090 · README_en.md:251`), `D.code.epochsPre` / `epochsSft`, `D.notes[2]`.
**Illustrative:** none beyond diagram furniture (the terminal outline, the chip outlines).
**First frame:** close on the empty step-1 region of sheet C (sheet B's pull-out fades through black before it).
**Last frame (hand-over to verdict):** zoom ~0.9 at ≈ (3100, 700): the two train commands, the `.pth` docs, NOTE 2 flag with its two pencil lines.

---

## 06-verdict (56.5 s)

**Question:** What do I get, what does it cost, when not to use it?
**Answer:** A small chat model you trained yourself and every step seen; not a clever one (README: near-chance multiple-choice scores, "only for fun", "fabricating details upon closer inspection"); the 3-yuan/2-hour claim means one SFT epoch on a single rented 3090, the cost table puts both stages at ≈ 2.31 h ≈ ¥3.0 (estimates); for learners, not for anyone who needs a capable model; code and weights Apache-2.0, dataset card partly CC-BY-NC.

| # | start | sentence |
|---|---|---|
| 0 | 0.00 | So what do you get? |
| 1 | 1.42 | A small chat model you trained yourself, and you've seen every step that made it. |
| 2 | 5.63 | Don't expect a clever one. |
| 3 | 7.33 | The README reports multiple-choice scores near random guessing, and calls them results only for fun. |
| 4 | 12.68 | Its own review of the sixty-four million model: able to say something about everything, but fabricating details upon closer inspection. |
| 5 | 20.21 | Now, the small print. |
| 6 | 21.71 | The README says two hours is one epoch of fine-tuning on a single thirty-ninety, and three yuan is the rent for that time. |
| 7 | 27.96 | Its cost table, marked as estimates, puts pretraining plus fine-tuning on the mini data at about two hours twenty, still around three yuan. |
| 8 | 35.49 | It's for developers who want to see how a model is trained, not anyone who needs a good one. |
| 9 | 40.30 | The code is Apache two point oh: use it, change it, ship it, keep the notice. |
| 10 | 44.38 | The weights are too, but the dataset card also lists a non-commercial licence, so check the data before building a product. |
| 11 | 51.07 | Lego, not first class. |
| 12 | 52.73 | But you'll know where every brick goes. |
| — | 54.55 | (pause 2) → end 56.53 |

Word occurrences: `small` 1 = s1, 2 = s5; `model` 1 = s1, 2 = s4, 3 = s8; `every` 1 = s1, 2 = s12; `readme` 1 = s3, 2 = s6; `two` 1 = "two hours" (s6), 2 = "two hours twenty" (s7), 3 = "two point oh" (s9); `hours` 1 = s6, 2 = s7; `three` / `yuan` 1 = s6, 2 = s7; `finetuning` 1 = s6, 2 = s7; `data` 1 = s7, 2 = s10; `about` 1 = s4, 2 = s7; `trained` 1 = s1, 2 = s8.

**Beats**

1. `c.s(0)` — Start on use's last frame. Pan down-left to `regions.gets` (zoom ~0.9, centre ≈ (1060, 2220)), ~1.3 s. A parts list `what you get` (header 40) draws; rows letter on their words (32, paths cyan mono 30): `c.word('small', 1)` → `a small chat model · out/full_sft_768.pth` with a tiny brick stack beside it; `c.word('every', 1)` → `every step, in code you've read` with `model_minimind.py · lm_dataset.py · train_*.py`.
2. `c.s(2)`–`c.s(3)` — Pan right to `regions.capable` (zoom ~0.9, centre ≈ (3010, 2220)). Header `how capable · in the readme's words` (40). On `c.word('scores')` the README's benchmark row redrawn as our own small table (mono 30): `minimind-3 · 64M` with `c-eval 24.89 · cmmlu 25.38 · arc-e 28.49 · piqa 50.65 · obqa 23.60 · hellaswag 28.28 · siqa 34.19` (`D.ex.bench`, README_en.md:1626, self-reported). On `c.word('guessing')` `D.ex.chance.text` (mono 30, soft-wrapped). On `c.word('fun')` `“…the results are only for fun”` (mono 32) with a **pencil underline**. Source `README_en.md:1620-1626`.
3. `c.s(4)` — On `c.word('review')` the author's own verdict letters bigger (40, two lines, in quotes): `“being able to say something about everything, / but fabricating details upon closer inspection”` (`D.ex.fabricating`), sub `README_en.md:1561 · about minimind-3` (cyan 30). Optional texture if it fits without crowding: the early sample `“Introok's the believeations of theument.”` (mono 30, dim) labelled `early zero-style sample · README_en.md:691-692`. `B.source(ctx, D.ex.fabricating.src)`.
4. `c.s(5)` — Pan right to `regions.note1` (zoom ~0.9, centre ≈ (4950, 2220)). On `c.word('small', 2)` **the NOTE 1 flag** draws (the same pencil triangle with `1` as on sheet A), header `note 1 · the small print` (40).
5. `c.s(6)` — The condition letters line by line (36, `D.notes[1].text`): on `c.word('hours', 1)` `"2 hours" = 1 epoch of the SFT stage`, on `c.word('thirtyninety')` `on a single NVIDIA 3090`, on `c.word('yuan', 1)` `"RMB 3" = the GPU rental for that time`; source `README_en.md:42` (cyan 30). On `c.word('epoch')` a **pencil underline** under `1 epoch of the SFT stage`. `B.source(ctx, D.ex.condition.src)`.
6. `c.s(7)` — On `c.word('table')` the README's cost table redrawn under it (`D.costTable`, mono 30): header `stage · time · cost`, rows `pretrain_t2t_mini ≈ 1.21 h ≈ 1.57 CNY`, `sft_t2t_mini ≈ 1.10 h ≈ 1.43 CNY`, `both · 1 epoch ≈ 2.31 h ≈ 3.0 CNY`; the rate line `3090 rental ≈ 1.3 CNY/h (actual prices may vary)` and the label `estimates · single 3090 · 1 epoch · README_en.md:648-666` (cyan 30). On `c.word('twenty')` the total row re-strokes in heavier white. The README's two statements now sit side by side: the narration says both; the drawing doesn't pick one.
7. `c.s(8)` — Ease down (centre ≈ (4700, 2600), zoom ~0.85). In `regions.who`: on `c.word('developers')` `for: seeing how a model is trained` (40); on `c.word('good')` a dim second line `not for: a capable assistant` (36).
8. `c.s(9)`–`c.s(10)` — Pan left to `regions.licence` (zoom ~0.85, centre ≈ (3180, 2945)). A box with three rows from `D.licences` (32, sources cyan 28): on `c.word('apache')` `code · Apache-2.0 · use · change · ship · keep the notice` (`LICENSE`); on `c.word('weights')` `released weights · apache-2.0 · same terms` (`hugging face model cards · fetched 2026-11-28`); on `c.word('noncommercial')` `dataset · apache-2.0 + cc-by-nc-2.0 · part non-commercial: check before a product` (`hugging face dataset card · fetched 2026-11-28 · README_en.md:461`), with a **pencil circle** round `cc-by-nc-2.0`.
9. `c.s(11)` — Pull out to the whole sheet C (start ≈ `c.s(11)`, `ease: 'smooth'`, ~1.8 s, zoom `B.W / 6000`, centre (3000, 1688)). On `c.word('lego')` the general note `lego, not first class.` (`D.generalNotes.C`, 150 world px) letters in `regions.note`; `B.frame()` zones; `B.titleBlock(ctx, …, D.titleBlock(3, 'in use'))` in `regions.titleBlock`. Orange left: NOTE 1 and NOTE 2 flags, the `cc-by-nc-2.0` circle settles to dim.
10. End card: `B.endCard(ctx, meta, { p, line: D.endLine })` from ≈ `c.word('brick') - 0.4` to the end (~3.8 s, through the 2 s pause); `meta` from `B.loadRepo(env)` (its `license` is `Apache-2.0`, no override needed). `D.endLine` = `You'll know where every brick goes.`

**Material on screen (with `src`):** `D.ex.bench`, `D.ex.chance`, `D.ex.forFun`, `D.ex.fabricating`, `D.ex.zeroSample` (optional), `D.ex.condition`, `D.costTable` (README_en.md:648-666), `D.licences`, `D.notes[1]`.
**Illustrative:** none. The benchmark row and cost table are the README's numbers, redrawn and attributed.
**First frame:** use's last frame.
**Last frame:** the end card.

---

## Guardrails (both segments)

- **Commands are verbatim** from `D.ex` (README_en.md:263-264, :354, :362, :372, :385). Never letter a time next to a bare command; NOTE 2 sits on them.
- **The claim's condition.** NOTE 1 states README_en.md:42 in substance; the cost table is lettered `estimates · README`. Don't letter "an LLM in 2 hours", "any laptop", or a cost without "estimate". Both README statements (the note and the table) are shown; don't resolve the inconsistency for the viewer.
- **Capability, in the README's own words only.** No invented model answers; the terminal shows only the `💬: ` prompt. The benchmark row is self-reported and shown only for minimind-3 (no other people's models).
- **Licences.** Code Apache-2.0 (permissive, keep licence and notices); weights `apache-2.0` per their Hugging Face cards; dataset card lists `apache-2.0` and `cc-by-nc-2.0`. Plain statement, not legal advice: "check before a product".
- **Hardware.** The README's numbers are for a single 3090 (24 GB); the author's own machine (8 × 3090) is context, not a requirement. CPU/MPS: the README says speed and compatibility "will differ significantly" — don't promise more.
- **No sponsor, no ad.** The README's sponsorship section never appears.
- **No logos** (NVIDIA, Apple, Hugging Face, Lego), no README images, no real people's names (the repo id only inside source tags, title block and end card).
- Something new is drawn every 2–3 s; reveals are strokes and letters, never fades of finished drawings; one pan per sentence at most.
- Mind the callout direction gotcha (pass `dir`) and keep stagger maths reaching ≥ 1 so no pen tip glows on a finished line.
