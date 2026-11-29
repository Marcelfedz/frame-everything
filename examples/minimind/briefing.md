# Briefing — jingyaogong/minimind

Gitframe video. Producer brief: `frames/git/producer.md`. Narration: `narration.md`. Shared data (excerpts, numbers, sheet regions, recurring objects): `scenes/_data.js`. Prompts: `prompts/`.

style: blueprint
voice: bf_emma

## 1. Header

| | |
|---|---|
| Repo | `jingyaogong/minimind` — https://github.com/jingyaogong/minimind |
| Owner | GitHub user `jingyaogong`, a person (the README's citation block names the author, README_en.md:2019-2025, author line :2021). **The video never letters or says the person's name**: the handle appears only inside the repo id (title block, source tags, end card). Narration says "the README" or "its author" |
| Licence | **Apache-2.0** (`LICENSE` is the unmodified Apache 2.0 text; `meta.json`; README_en.md:42 and :2030). In one line: use, change and redistribute it, commercially too, as long as you keep the licence and notices and mark changed files; includes a patent grant; not copyleft. **Other terms around the code:** the released weights are tagged `apache-2.0` on Hugging Face (`models/jingyaogong/minimind-3` and `minimind-3-pytorch`, API fetched 2026-11-28); the dataset card (`datasets/jingyaogong/minimind_dataset`, same date) lists **both `apache-2.0` and `cc-by-nc-2.0`**, and the README says the published data adheres to "Apache-2.0, CC-BY-NC-2.0, and other related license requirements" (README_en.md:461). So: code and weights permissive, data partly non-commercial |
| Pinned commit | `96de8920ad12d888fb5c1c8ab4a42065f4c2ed98` (96de892), 2026-11-26, "Merge pull request #960 from kustcl/fix/warmup-one-based-steps" |
| Version | main branch model `minimind-3` (64M, released 2026-04-01) and `minimind-3-moe` (198M-A64M) (README_en.md:134-137). Release tag `v2` "MiniMind Docs" 2025-10-21 (`meta.json`) |
| Check date | 2026-11-28 |
| Stars / forks | 72,297 stars · 9,456 forks · 69 open issues as of 2026-11-28 (GitHub API, `repo/meta.json`) |
| Primary language | Python (269,414 bytes, the only language GitHub counts) |
| Created | 2024-07-27 (`meta.json`); README changelog: "Project first open-sourced" 2024-08-27 (README_en.md:237-238). Last push 2026-11-26 |
| Size | 49 tracked files (`meta.json`). The code that matters: `model/model_minimind.py` 293 lines, `trainer/train_pretrain.py` 166, `trainer/train_full_sft.py` 167, `dataset/lm_dataset.py` 260, `eval_llm.py` 100 (counted at 96de892). `images/` holds the README art (logo, gif, structure diagrams, loss curves): never shown |
| READMEs | `README.md` (Chinese, the main one) and `README_en.md` (English), both 2,030 lines and aligned line for line in the passages we use. **On-screen quotes come from README_en.md.** Checked against README.md where it matters: the claim (:34), its condition (:42), the Lego line and the dozen lines (:112), the capability verdicts (:1561/:1563, :1622/:1624) say the same thing in both |

## 2. What it is, in one sentence

The README: "This open-source project aims to train MiniMind, an ultra-small language model with about 64M parameters, entirely from scratch" (README_en.md:34), and it calls itself "both an end-to-end open-source reproduction of the LLM training pipeline and a hands-on tutorial for learning how LLMs are built" (:39). Plainly: a small decoder-only transformer in one readable file, plus one PyTorch training script per stage (pretraining, fine-tuning, then optional LoRA, distillation and reinforcement learning), and the datasets to run them, so you can train a tiny chat model yourself and see every step.

## 3. The viewer

A developer who has used language models, maybe fine-tuned one with a framework, and has never seen what's inside. After the video they can: say what the repo is (a from-scratch training course in code, not a capable model); name the parts of a decoder block as this repo's code defines them (norm → attention → add back, norm → feed-forward → add back; MoE swaps the feed-forward for routed experts); say what pretraining and SFT each do in one sentence, and that the two scripts share the same loop; run the README's commands in order on an NVIDIA GPU; and judge the cost claim with its condition, the model's real capability and the licence terms (code and weights Apache-2.0, data partly non-commercial).

## 4. Verified facts

Paths are under `repo/src/` at 96de892 unless stated. "Self-reported" = the README says it about itself. "Computed" = we derived it on 2026-11-28 from the files (parameter counts from `MiniMindConfig` defaults; line counts with `awk 'END{print NR}'`; the trainer diff with `diff`).

| # | Claim in the video | Source |
|---|---|---|
| 1 | MiniMind teaches you to train a language model from scratch | README_en.md:34 ("entirely from scratch"), :39 ("a hands-on tutorial for learning how LLMs are built"), :112 ("train a tiny language model by hand from scratch") |
| 2 | Not download one: train one from random numbers | `trainer/train_pretrain.py:95` (`--from_weight` default `'none'`, help text "为none则从头开始" = "none means from scratch"); `trainer/trainer_utils.py:147-153` (weights are loaded only when `from_weight != 'none'`, otherwise the freshly initialised model is used) |
| 3 | ...to a model you can chat with | README_en.md:666 ("Can train a `minimind-3 Zero` dialogue model from scratch"); `eval_llm.py:67-70` (interactive prompt `💬: `) |
| 4 | About sixty-four million parameters | README_en.md:34, :136, :609 (*self-reported* 64M). **Computed:** 63,912,192 from the defaults in `model/model_minimind.py:12-30` (vocab 6,400 · hidden 768 · 8 layers · 8 query / 4 key-value heads · head dim 96 · feed-forward 2,432 · tied embeddings) |
| 5 | Where the 64M live (on screen only): feed-forward 44.8M (70 %), attention 14.2M (22 %), embedding 4.9M (8 %, shared with the output layer), norms 13,056 | Computed as #4: per layer attention 1,769,664, feed-forward 5,603,328, norms 1,536; embedding 6,400 × 768 = 4,915,200 |
| 6 | The whole model is one file, under three hundred lines of PyTorch | `model/model_minimind.py`, 293 lines (counted). It imports `torch` plus four names from `transformers` (lines 3-5): see #36 |
| 7 | About seventy-two thousand stars as of 28 Nov 2026 (72,297) | `repo/meta.json`, checked 2026-11-28 |
| 8 | Its opening line says about three yuan and two hours | README_en.md:34 "with only about RMB 3 in cost and 2 hours of training time" (*self-reported*); README.md:34 "仅用 3 块钱成本与 2 小时训练时间" |
| 9 | The usual way: import a framework, a dozen lines load a model, load data and train | README_en.md:112: "With just a dozen lines of code, one can complete the entire pipeline of "load model + load dataset + inference + reinforcement learning" training." (README.md:112 "只需短短十几行代码") |
| 10 | transformers, TRL and PEFT are convenient, but keep you away from what's underneath | README_en.md:112: "third-party LLM frameworks and toolkits such as `transformers` / `trl` / `peft` often expose only highly abstract interfaces" … "This kind of efficient encapsulation is convenient, but it also separates developers from the underlying implementation to some extent" |
| 11 | You never touch a layer, a loss or a training step | **Our framing** of #10. Not a claim that those libraries are closed: they are open source; the point is the interface hides them |
| 12 | Models with tens or hundreds of billions of parameters are hard to train on a personal machine, often hard even to run | README_en.md:110: "models with tens or hundreds of billions of parameters are not only difficult to train on personal devices, but often out of reach even for deployment" |
| 13 | Most attempts stop at fine-tuning someone else's model | README_en.md:110: "most explorations eventually stop at applying techniques such as LoRA to fine-tune existing large models on a few new instructions or specific tasks" |
| 14 | Like teaching Newton to use a smartphone: interesting, but it won't teach him physics | README_en.md:110: "This is more like teaching Newton how to use a 21st-century smartphone — interesting, but not quite the original goal of understanding the essence of physics." (narration paraphrases the end; Newton is narrated, never lettered or drawn) |
| 15 | "building an airplane from Lego bricks yourself is far more exciting than flying in first class" | README_en.md:112, verbatim (README.md:112 "用乐高自己拼出一架飞机，远比坐在头等舱里飞行更让人兴奋") |
| 16 | The README puts 64M at about one twenty-seven-hundredth the size of GPT-3 | README_en.md:35 "about $\frac{1}{2700}$ the size of GPT-3" (*self-reported*). Cross-check: GPT-3 has 175 billion parameters (Brown et al., "Language Models are Few-Shot Learners", arXiv:2005.14165 abstract, fetched 2026-11-28); 175e9 / 63.9e6 = 2,738. The scale drawing is by parameter count (area ∝ parameters) |
| 17 | Small enough to train on one graphics card | README_en.md:35 ("feasible even on ordinary personal GPUs"), :651-655 (cost table on a single 3090), :677 |
| 18 | Small enough to read every part | Our framing; README_en.md:112 ("start from understanding every line of code") |
| 19 | Hand-made: the layers, the training loops, even the text generation, written directly in PyTorch | README_en.md:38 ("All core algorithms are implemented directly in native PyTorch, without relying on high-level abstractions from third-party libraries"), :124. Code: layers `model/model_minimind.py:50-199` (RMSNorm, RoPE, Attention, FeedForward, MOEFeedForward, MiniMindBlock); training loop `trainer/train_pretrain.py:24-71` (manual loop: forward, `scaler.scale(loss).backward()`, clip, `optimizer.step`); text generation `model/model_minimind.py:261-293` (own `generate` with temperature, top-k, top-p sampling); LoRA `model/model_lora.py` (70 lines; README_en.md:796 "the entire pipeline is purely hand-written") |
| 20 | Text is chopped into tokens from a fixed vocabulary | `model/tokenizer.json` (byte-level BPE, 6,400 entries, 36 special tokens; inspected 2026-11-28); `MiniMindConfig.vocab_size` 6,400 (`model_minimind.py:18`); README_en.md:403 (tokenizer = the model's "dictionary"), :418 (6,400) |
| 21 | Each token becomes a vector | `model_minimind.py:206` `nn.Embedding(config.vocab_size, config.hidden_size)` (6,400 × 768), used at :219 |
| 22 | Eight identical blocks | `model_minimind.py:12` (`num_hidden_layers=8`), :208 (`nn.ModuleList([MiniMindBlock(l, config) for l in range(self.num_hidden_layers)])`); README_en.md:609 |
| 23 | Attention: each token looks back at the tokens before it | `model_minimind.py:99` (`self.is_causal = True`), :126 (`is_causal=self.is_causal`), :129 (upper-triangle −inf mask). On screen: 8 query heads, 4 key/value heads (:22-23, README_en.md:593), rotary positions (`apply_rotary_pos_emb`, :80-84, :119; README_en.md:592) |
| 24 | Feed-forward works on each token on its own | `model_minimind.py:136-146`: `down_proj(act_fn(gate_proj(x)) * up_proj(x))` (SwiGLU, README_en.md:591), act `silu` (:25). On screen: width 2,432 = `math.ceil(hidden_size * math.pi / 64) * 64` (:26) — yes, π |
| 25 | A normalisation step before each part, a shortcut that adds the input back | `model_minimind.py:186-198`: `input_layernorm` before `self_attn`, `post_attention_layernorm` before `mlp`, `hidden_states += residual` (:197) and `hidden_states + self.mlp(...)` (:198); RMSNorm :50-60; README_en.md:590 ("Pre-Normalization (Pre-Norm) + RMSNorm") |
| 26 | The whole block, in nine lines of code | `MiniMindBlock.forward`, `model_minimind.py:191-199` (9 lines) |
| 27 | One setting turns the feed-forward into four experts with a router; each token visits one | `model_minimind.py:12` (`use_moe=False`), :189 (`FeedForward(config) if not config.use_moe else MOEFeedForward(config)`), :41-42 (`num_experts` 4, `num_experts_per_tok` 1), :152 (router `self.gate`), :159-160 (softmax + top-k); README_en.md:597. On screen: 198M total, ~64M active (README_en.md:610 "198M-A64M"; computed 198,416,640 total) |
| 28 | An output layer scores every possible next token (reusing the input table's weights, on screen) | `model_minimind.py:246` (`lm_head = nn.Linear(hidden_size, vocab_size)`), :253, :247 (`embed_tokens.weight = lm_head.weight` when `tie_word_embeddings`, default True at :30) |
| 29 | Training lives in the trainer folder, one script per stage | `repo/tree.txt` (`trainer/train_tokenizer.py`, `train_pretrain.py`, `train_full_sft.py`, `train_lora.py`, `train_distillation.py`, `train_dpo.py`, `train_ppo.py`, `train_grpo.py`, `train_agent.py`, plus `trainer_utils.py`, `rollout_engine.py`); README_en.md:703 ("All training scripts are executed from the `cd ./trainer` directory") |
| 30 | Pretraining: reads plain text, learns to predict the next token | README_en.md:707-708 ("the core objective at this stage is **high-quality next-token continuation**"); `dataset/lm_dataset.py:50-58` (`{"text": …}` → tokens, labels = the tokens); loss `model_minimind.py:255-257` (logits shifted one step against labels, cross-entropy) |
| 31 | SFT: trains on conversations, learns to answer like an assistant | README_en.md:736-737 ("adapt to multi-turn dialogue … the role structure of `user / assistant / system / tool`"); `dataset/lm_dataset.py:61-122` (chat template applied to `conversations`) |
| 32 | The two scripts are nearly the same file; the loop doesn't change | **Computed** `diff trainer/train_pretrain.py trainer/train_full_sft.py`: 13 of 166 lines differ on the pretraining side (11 hunks), one of them only in formatting (:67). What changes: the dataset class (`PretrainDataset` → `SFTDataset`, :18, :129), `--save_weight` (`pretrain` → `full_sft`), `--batch_size` 32 → 16, `--learning_rate` 5e-4 → 1e-5, `--accumulation_steps` 8 → 1, `--max_seq_len` 340 → 768, `--data_path` (`pretrain_t2t_mini.jsonl` → `sft_t2t_mini.jsonl`), `--from_weight` (`none` → `pretrain`), descriptions and log names. `train_epoch` (:24-71) is identical |
| 33 | In fine-tuning only the assistant's replies count toward the loss | `dataset/lm_dataset.py:68` (`bos_id` = tokens of `<\|im_start\|>assistant\n`), :91-107 (`generate_labels`: every label −100 except the spans after `assistant\n` up to `<\|im_end\|>`); `model_minimind.py:257` (`ignore_index=-100`). Pretraining counts every non-padding token: `lm_dataset.py:56-57` |
| 34 | Later stages, like reinforcement learning, are optional, one script each | README_en.md:764 ("Other Training (Optional)": distillation, LoRA), :920 ("Reinforcement Learning (Optional)": DPO, PPO, GRPO/CISPO, Agentic RL); scripts in #29; all start from `full_sft` by default (`train_dpo.py:142`, `train_ppo.py:330`, `train_grpo.py:218`, `train_agent.py:391`, `train_lora.py:91`) |
| 35 | (On screen) The tokenizer ships ready-made; retraining it is not recommended | `model/tokenizer.json`; README_en.md:403 ("It is not recommended to retrain the tokenizer"); `trainer/train_tokenizer.py:1-2` (note: "for learning and reference only") |
| 36 | The model class sits on a transformers base, so it loads in the usual tools | `model_minimind.py:4` (`from transformers import PreTrainedModel, GenerationMixin, PretrainedConfig`), :239 (`class MiniMindForCausalLM(PreTrainedModel, GenerationMixin)`), :3 (`ACT2FN`), :5 (output dataclass); README_en.md:125 ("Compatible with mainstream frameworks such as `transformers` …"), :588 |
| 37 | Clone the repo and install the requirements | README_en.md:263-264 verbatim: `git clone --depth 1 https://github.com/jingyaogong/minimind` / `cd minimind && pip install -r requirements.txt -i https://mirrors.aliyun.com/pypi/simple` (the `-i` flag points pip at the Aliyun package mirror) |
| 38 | PyTorch itself isn't in that file; check your GPU setup first, as the README suggests | `requirements.txt` (`# torch==2.6.0` commented out, last lines); README_en.md:307-318 ("Note: Confirm Torch's available backend in advance", `torch.cuda.is_available()`) |
| 39 | Two files into the dataset folder, the mini pretraining and fine-tuning sets, under 3 GB together | README_en.md:323-325 (place in `./dataset`; "you only need to download `pretrain_t2t_mini.jsonl` and `sft_t2t_mini.jsonl`"), :530 (1.2GB), :533 (1.6GB) |
| 40 | From the trainer folder, run the pretraining script, then the fine-tuning script | README_en.md:354 `cd trainer && python train_pretrain.py`, :362 `cd trainer && python train_full_sft.py`; outputs :357 (`out/pretrain_*.pth`, default 768), :365 (`out/full_sft_*.pth`) |
| 41 | Fine-tuning starts from the weights pretraining saved | `train_full_sft.py:96` (`--from_weight` default `pretrain`); `trainer_utils.py:151` (loads `{save_dir}/{from_weight}_{hidden_size}.pth` = `../out/pretrain_768.pth`) |
| 42 | The eval script opens a chat with your model in the terminal | README_en.md:372 `python eval_llm.py --weight full_sft`; `eval_llm.py:67-70` (`[0] 自动测试` auto test / `[1] 手动输入` manual input; prompt `💬: `) |
| 43 | The README assumes an NVIDIA card; its numbers come from a single 3090; more cards share the work | README_en.md:315 (CUDA recommended), :651 ("empirical estimates … on a single `3090` GPU"), :382-386 (`torchrun --nproc_per_node N train_xxx.py`, DDP). The author's own machine: "NVIDIA GeForce RTX 3090 (24GB) * 8" (:251) |
| 44 | A CPU or an Apple chip can run it, but speed and compatibility differ a lot | README_en.md:316 ("you can still choose `CPU` or `MPS` … but training speed and compatibility will differ significantly"). "Apple chip" = MPS, our plain wording |
| 45 | Both scripts default to two epochs; the README's timings are for one | `train_pretrain.py:78`, `train_full_sft.py:79` (`--epochs` default 2); README_en.md:42 and :665 ("`1 epoch`") |
| 46 | Multiple-choice scores near random guessing; "the results are only for fun" | README_en.md:1620 ("random guessing is already a fairly strong lower bound, and models at this scale do tend to stay close to it for quite a while"), :1622 ("…the results are only for fun"); minimind-3 row :1626 (C-Eval 24.89, CMMLU 25.38, ARC-Easy 28.49, PIQA 50.65, OBQA 23.60, HellaSwag 28.28, SIQA 34.19). *Self-reported*, lm-evaluation-harness (:1603) |
| 47 | Its own review of the 64M model: "being able to say something about everything, but fabricating details upon closer inspection" | README_en.md:1561 (the author's "Comprehensive Evaluation 2"; model `A` = minimind-3 0.06B, :1445); README.md:1563 "什么都能说两句但细看全在编". Not the GPT-5.4 review in the README (:1505-1556): we don't use that |
| 48 | (On screen, optional) English is weak: the training mix is heavily Chinese | README_en.md:1622 |
| 49 | (On screen, optional) An early Zero-style sample answers an English question with "Introok's the believeations of theument." | README_en.md:679 ("an early Zero-style example conversation preserved for reference"), :691-692, :695 ("factual knowledge and generalization ability are still limited") |
| 50 | The small print: two hours is one epoch of fine-tuning on a single 3090, three yuan the rent for that time | README_en.md:42: ""2 hours" refers to the measured time for running `1 epoch` of the SFT stage on a single NVIDIA 3090, while "RMB 3" refers to the corresponding GPU rental cost." README.md:42 says the same |
| 51 | Its cost table, marked as estimates, puts pretraining plus fine-tuning on the mini data at about two hours twenty, still around three yuan | README_en.md:648-656 (estimates; 3090 rental ≈ ¥1.3/h, "actual prices may vary"; minimind-3: `pretrain_t2t_mini` ≈1.21 h ≈¥1.57, `sft_t2t_mini` ≈1.10 h ≈¥1.43), :663-666 (both, 1 epoch, ≈2.31 h, ≈¥3.0, "Can train a `minimind-3 Zero` dialogue model from scratch"), :673 ("estimates … rough reference"). 2.31 h = 2 h 19 min |
| 52 | It's for developers who want to see how a model is trained, not anyone who needs a good one | Our judgement from #1, #46, #47 |
| 53 | The code is Apache-2.0: use, change, ship, keep the notice | `LICENSE` (Apache License 2.0, sections 2-4); `meta.json`; README_en.md:2030 |
| 54 | The weights are too | Hugging Face API `models/jingyaogong/minimind-3` and `models/jingyaogong/minimind-3-pytorch`: `cardData.license = apache-2.0` (fetched 2026-11-28) |
| 55 | The dataset card also lists a non-commercial licence | Hugging Face API `datasets/jingyaogong/minimind_dataset`: `cardData.license = ['apache-2.0', 'cc-by-nc-2.0']` (fetched 2026-11-28); README_en.md:461 |

## 5. Guardrails

- **The cost claim always travels with its condition.** Wherever "≈ RMB 3 · 2 h" is lettered it carries the NOTE 1 flag, and NOTE 1 (verdict) states README_en.md:42 verbatim in substance: 2 h = 1 epoch of the SFT stage on one NVIDIA 3090; RMB 3 = the rental for that time. Never letter "an LLM in 2 hours", "on any machine", "on your laptop". **The README is not consistent with itself here** and the video doesn't hide it: its note (:42) puts 2 h on the SFT epoch alone, its cost table (:655) gives SFT ≈1.10 h, and its summary (:665) gives pretraining + SFT ≈2.31 h ≈ ¥3.0; :677 says "minimind zero" trains "in roughly 2 hours". We narrate the note's condition and the table's total, both attributed, and letter the table as "estimates · README". Don't resolve it for them.
- **Default epochs.** The scripts as shipped run 2 epochs (`--epochs` default 2), the README's times are for 1: NOTE 2 on sheet C. Don't letter a time next to the bare command.
- **"Plain PyTorch", honestly.** The layers, the training loops, the losses, LoRA and the sampling loop are hand-written PyTorch. But `transformers` is a dependency: the model class subclasses `PreTrainedModel` + `GenerationMixin` (:239), the activation comes from `ACT2FN` (:3), the tokenizer is loaded with `AutoTokenizer` (`trainer_utils.py:146`), JSONL is read with Hugging Face `datasets` (`lm_dataset.py:6`), and the tokenizer script trains BPE with Hugging Face `tokenizers` (`train_tokenizer.py:5`). Never letter "no libraries", "zero dependencies" or "pure PyTorch, nothing else". The inside footnote (s18) covers it.
- **The tokenizer is not retrained in the walkthrough.** It ships as `model/tokenizer.json`; the README advises against retraining (:403). Draw `train_tokenizer.py` dashed, "optional · for learning".
- **Capability.** A 64M model trained on a few GB. The README itself: near-chance multiple-choice scores, "only for fun", "fabricating details upon closer inspection", weak English. Never show a model answer we wrote. A chat on screen shows only the real prompt `💬: ` from `eval_llm.py:70`, or README samples verbatim with their line tag and "early zero-style sample" label.
- **Self-reported numbers are attributed**: 64M (also computed by us, say so), 1/2700 of GPT-3, the cost table, the benchmark row. Our computed numbers carry "computed at 96de892 · 28 nov 2026".
- **No names of real people on screen.** Not the author (citation block, LoRA identity example), not contributors (README acknowledgements), not Newton (narrated only; letter the README's phrase "teaching … to use a 21st-century smartphone" with the ellipsis, or "interesting, but not quite … physics"). No avatars, no contributor images.
- **No README images.** The logo, `minimind-3.gif`, `LLM-structure*.jpg`, loss curves, radar chart, dataset diagram stay off screen. The model structure is our own line art drawn from `model/model_minimind.py` (source-tag it), not a copy of `LLM-structure.jpg`.
- **No logos.** No Lego logo (the bricks are generic studded blocks), no NVIDIA, Hugging Face (and no 🤗 emoji), ModelScope, PyTorch or OpenAI marks. Names in our lettering are fine.
- **Sponsorship (README_en.md:75-104): left out entirely.** No sponsor name, no link, no line.
- **Comparisons with other people's models** (README Test 3, the benchmark table's other rows) stay out; only the minimind-3 row is shown.
- **Example material is labelled.** The "dozen lines" script in the problem is greeked rows, lettered "example · not from this repo"; no invented API calls. The personal GPU in the problem is "example". The brick airplane is an illustration of the README's line.
- **MoE**: show it as the option it is (`use_moe`); if a trade-off is lettered, use the README's: "about 50 % slower to train in native PyTorch" (:598).
- **No hype words.** No "revolutionary", "powerful", "unlock", "master", "game-changing".

## 6. Colour key (blueprint palette; no other colours)

| Ink | `D.ink` | Meaning in this video |
|---|---|---|
| white `INK.line` | `#f2f9ff` | the drawing: bricks, plates, docs, arrows, lettering |
| cyan `INK.cyan` | `#a9e2ff` | real names and sources: file paths, code, config values, README lines, source tags of counts, dimensions |
| dim / faint / ghost | white 62 / 30 / 15 % | examples (lettered "example"), construction, hidden lines ("internals not shown"), texture (greeked rows, the full-size datasets) |
| orange `INK.pencil` | `#ff9a45` | the one thing that matters in the shot: the NOTE 1 flag on the cost claim; "internals not shown"; "first class · not included"; the tiny 64M square; the 9-line block; the 13 differing lines; the assistant-only labels; NOTE 2 (`--epochs 2`); "only for fun"; NOTE 1's condition; "cc-by-nc-2.0". Never more than two marks in a shot; when the camera leaves a region its pencil settles to `INK.dim` |

## 7. Recurring objects

**The one metaphor: bricks.** The README's own line (Lego airplane vs first class) gives the video its object. A decoder block is drawn as a generic studded brick in elevation, and the model is eight of them stacked. The same brick appears small in the hook's general arrangement, full size in the inside stack and section, and as the trained model on sheet C. Geometry in `D.obj`.

- **The brick** (`D.obj.brick`): `plate()` 1000 × 120 with four studs on top (80 × 26, evenly spaced), title `MiniMindBlock` (mono 34) and `layer i` (cyan 28, i = 0…7, the `layer_id` of `model_minimind.py:208`). No logo, no lettering on the studs.
- **The stack** (`D.obj.stack`): from the bottom up: a token row (8 small cells, `token ids`), the embedding plate `embed_tokens · 6400 × 768`, eight bricks (gap 30), the final `norm` (thin plate), the output plate `lm_head → 6400 scores` with a dashed projection line back down to `embed_tokens` lettered `same weights` (tied). Dimension on the right: `≈ 64M parameters` (computed 63,912,192 · README 64M). Scaled to 0.32 in the hook's Fig. 1.
- **Section A–A, one brick opened**: `input_layernorm` (RMSNorm) → `self_attn` (q 8 heads · k/v 4 heads · RoPE) → ⊕ → `post_attention_layernorm` → `mlp` (gate · up · down, SiLU, width 2432) → ⊕. The two shortcuts are arcs from before each norm to its ⊕, lettered `+ residual`.
- **The weights files** (`D.obj.pth`): small docs 220 × 280 with a `.pth` tab: `out/pretrain_768.pth`, `out/full_sft_768.pth`. They ride the arrows of the trainer flow and reappear on sheet C.
- **The GPU card** (`D.obj.gpu`): a board 620 × 240 with two fan circles (r 70) and a bracket on the left edge, lettered `NVIDIA 3090 · 24 GB` (the README's reference card) — our line art, no logo. On sheet A it is a generic `personal GPU · example`.
- **NOTE flags** (`D.notes`): the draftsman's note flag, a pencil triangle (side 70) with the number inside. NOTE 1 sits on the cost claim from the hook onward and is resolved in the verdict; NOTE 2 sits on the train commands (default epochs).
- **Title block** on every sheet (`D.titleBlock(n, title)`): `MINIMIND — <sheet title>`, owner `jingyaogong`, licence `Apache-2.0`, scale `1 : 2700 of gpt-3 (readme)` (the drawing-room joke: README_en.md:35), commit `96de892`, checked `2026-11-28`, `sheet N of 3`.

**Three sheets, one per author pair** (`D.sheets`): the second segment of a pair starts on the first segment's last frame, on the same sheet with everything already drawn (`p: 1`), and travels to its own regions; the pair's second segment ends on the pull-out of the whole sheet. Put each sheet's drawing in a shared private helper (`scenes/_sheetA.js`, `_sheetB.js`, `_sheetC.js`), written by the pair's author.

| Sheet | Size (pull-out zoom) | Segments | Layout |
|---|---|---|---|
| A · general arrangement | 5120 × 2880 (0.375) | hook, problem | Top: title corner (title, star dimension, one line, the cost claim with NOTE 1) · Fig. 1 general arrangement (text → tokenizer → the stack → next token → chat; the two training stages under it). Bottom: Fig. 2 the usual way (a dozen greeked lines → a housing `transformers / trl / peft`, internals not shown) · Fig. 3 the big ones (a personal GPU beside a model slab with break lines, a small LoRA patch on it, a smartphone outline) · general note `internals not shown.` · title block |
| B · exploded view | 6400 × 3600 (0.3) | idea, inside | Left column: the Lego line (general note, three lines) · the brick airplane with `first class · not included` · Fig. 4 scale 1 : 2700 (GPT-3's square, MiniMind's 29 px square in its corner). Middle: hand-made parts list · Fig. 5 the stack · where the 64M live. Right: section A–A (one brick opened) · the 9-line forward · detail B (MoE) · Fig. 6 the trainers (tokenizer dashed → pretrain → SFT → optional six) with the two scripts overlaid and the loss labels. Title block bottom right |
| C · in use | 6000 × 3375 (0.32) | use, verdict | Top row: step 1 clone + install (+ PyTorch note) · step 2 the dataset folder · steps 3-5 train, train, chat (NOTE 2) · the GPU card and the hardware notes. Bottom rows: what you get · how capable (README's own words) · NOTE 1 resolved with the cost table redrawn · who it's for + licence box · general note `lego, not first class.` · title block |

**Lettering sizes (all segments).** Text the viewer must read is ≥ 26 px on screen: world size ≥ 26 / zoom.

| reading zoom | frame in world px | must-read lettering ≥ (world px) |
|---|---|---|
| 1.0 | 1920 × 1080 | 30 (prefer 32–44) |
| 0.9 | 2133 × 1200 | 30 |
| 0.8 | 2400 × 1350 | 34 |
| 0.75 | 2560 × 1440 | 36 |
| 0.6 | 3200 × 1800 | 44 |
| pull-out 0.3–0.375 | the sheet | 90–150 (only the general note and sheet title are meant to be read; the rest is texture) |

Every region in `D.sheets` fits the frame at its reading zoom (`read` field). If a beat needs a wider framing, the text read in it is sized for that framing.

## 8. Segments (durations from `audio/timings.json`, 2026-11-28)

| # | Segment | Dur | The question → one-sentence answer | Visual centrepiece | Lettering / excerpts |
|---|---|---|---|---|---|
| 1 | hook | 27.1 s | What is this? → A repo that teaches you to train a ~64M language model from scratch, from random numbers to a chat, with the whole model in one 293-line file; 72,297 stars (28 Nov 2026); the "≈ RMB 3 · 2 h" tagline has small print. | Title corner dimensioned by its stars; Fig. 1 general arrangement with the brick stack; the NOTE 1 flag | title, `D.numbers.stars`, `D.ex.claim`, `D.files` (model file), `D.numbers.params` |
| 2 | problem | 34.5 s | What hurts? → Frameworks train a model in a dozen lines but hide the inside, and real models are too big to train at home, so most people stop at fine-tuning someone else's. | Fig. 2 the housing "internals not shown"; Fig. 3 the slab too long for the sheet with a LoRA patch | `D.ex.dozen`, `D.ex.convenient`, `D.ex.bigModels`, `D.ex.newton` |
| 3 | idea | 28.5 s | What's the idea? → Build the whole plane, small: 64M parameters (~1/2700 of GPT-3, README), trainable on one GPU, every core part hand-written in PyTorch. | The Lego line lettered as the general note; the brick airplane; the scale shot (tiny square → GPT-3's square) | `D.ex.lego`, `D.ex.scale`, `D.ex.native`, `D.handmade` |
| 4 | inside | 78.5 s | How does it work? → Tokens → embedding → eight identical bricks (norm → attention → add, norm → feed-forward → add; MoE = routed experts) → output scores; trained by one script per stage, where pretraining and SFT share one loop and differ in data, start weights, settings and which tokens count. | Section A–A of one brick; the 9-line forward; the two trainer scripts overlaid with 13 differing lines | `D.code.block`, `D.code.ffn`, `D.code.moe`, `D.code.config`, `D.diff`, `D.code.labelsPretrain`, `D.code.labelsSft`, `D.trainers`, `D.code.base` |
| 5 | use | 44.1 s | How do I use it? → Clone, install (PyTorch separately), download two mini datasets (2.8 GB), run pretrain then SFT from `trainer/`, chat with `eval_llm.py`; NVIDIA GPU assumed (single 3090 in the README's numbers); defaults run 2 epochs. | The procedure drawing: five steps with the README's commands verbatim; weights files appearing; the GPU card | `D.ex.clone`, `D.ex.install`, `D.ex.data`, `D.ex.trainPretrain`, `D.ex.trainSft`, `D.ex.eval`, `D.ex.torchrun`, `D.ex.cpu`, `D.epochs` |
| 6 | verdict | 56.5 s | What do I get, what does it cost? → Your own tiny chat model and every step seen; not a clever model (README: near chance, "only for fun"); the 3-yuan/2-hour claim with its condition and the cost table; for learners; code and weights Apache-2.0, dataset card partly non-commercial. | Parts lists "what you get" / "how capable"; NOTE 1 resolved with the cost table redrawn; licence box; general note; end card | `D.ex.forFun`, `D.ex.fabricating`, `D.ex.bench`, `D.ex.condition`, `D.costTable`, `D.licences`, `D.endLine` |

Total 4:33 by the audio tool (269.1 s of segment audio including the pauses; the tool adds 0.6 s tail per segment to its printed total).

## 9. Author pairs and hand-overs

| Pair | Segments | Sheet | Hands over |
|---|---|---|---|
| A | `01-hook_02-problem` | A | hook ends close on the title corner (zoom ~1.0): title, star dimension and the cost claim with its pencil NOTE 1 flag complete; Fig. 1 complete just off-frame right. problem starts on that exact frame, pans down to Fig. 2, then Fig. 3, and ends on the pull-out of sheet A: general note `internals not shown.`, title block, one orange mark left (the NOTE 1 flag). |
| B | `03-idea_04-inside` | B | idea starts close on the empty quote region and letters the Lego line. idea ends at zoom ~0.9 on the hand-made parts list, its last row underlined. inside starts on that frame, travels down to the stack, right to section A–A, and down to the trainers, then pulls out to the whole sheet B (the Lego line readable as the general note). |
| C | `05-use_06-verdict` | C | use starts close on step 1 on sheet C. use ends close (zoom ~0.9) on NOTE 2 by the train commands (`--epochs` default 2). verdict starts there, travels down through what you get / how capable / NOTE 1 / licence, pulls out to the whole sheet C (general note `lego, not first class.`), then the end card (`B.endCard`, line `D.endLine`). |
