// Shared data for the minimind Gitframe video (style: blueprint, voice: bf_emma). Written by the producer.
// Excerpts are verbatim from jingyaogong/minimind @ 96de892 (96de8920ad12d888fb5c1c8ab4a42065f4c2ed98, 2026-11-26), read from
// repo/src/ by path and line range. D.ex.<key> (README_en.md) and D.code.<key> (source) = { path, lines, src, text, note }:
// show `text` exactly (the note says when markdown/LaTeX/HTML in the source is to be lettered cleaned); put `src` in B.source()
// while it is on screen. Long code lines may be soft-wrapped at spaces (indent the continuation); never cut or reorder a line.
// Numbers marked `computed` were derived by us on 2026-11-28: letter "computed at 96de892 · 28 nov 2026" next to them.
// Everything under D.example is illustrative: letter "example" next to it on the sheet.
// Sizes and positions are in sheet px (world). Screen px = world px × camera zoom. Must-read text ≥ 26 screen px, so world size
// ≥ 26 / zoom: ≥ 30 at zoom 1 and 0.9, ≥ 34 at 0.8, ≥ 36 at 0.75, ≥ 44 at 0.6; on a pull-out only the general note is read.

export const D = {
  repo: 'jingyaogong/minimind',
  name: 'minimind',
  url: 'https://github.com/jingyaogong/minimind',
  owner: 'jingyaogong',                      // a person's GitHub handle: shown ONLY inside the repo id (title block, source tags, end card). Never letter the person's name
  sha: '96de8920ad12d888fb5c1c8ab4a42065f4c2ed98',
  sha7: '96de892',
  commitDate: '2026-11-26',
  checked: '2026-11-28',
  created: '2024-07-27',
  license: 'Apache-2.0',
  stars: 72297,
  forks: 9456,
  srcTag: (path) => 'jingyaogong/minimind @ 96de892' + (path ? ` · ${path}` : ''),
  oneLine: ['train a 64M language model', 'from scratch, and read every part'],   // our lettering for the title corner
  meta: 'apache-2.0 · python · created 2024-07-27',

  // narrated numbers and their sources (keep big lettering for these only)
  numbers: {
    stars:  { value: 72297, shown: '72,297', spoken: 'about seventy-two thousand', dim: '★ 72,297 stars · 28 Nov 2026', src: 'GitHub API via repo/meta.json, checked 2026-11-28' },
    params: { value: 63912192, shown: '≈ 64M parameters', computed: '63,912,192', src: 'README_en.md:34 (64M, self-reported) · computed from MiniMindConfig defaults, model/model_minimind.py:12-30' },
    gpt3:   { ratio: '1 : 2700', shown: '≈ 1/2700 of GPT-3', gpt3: '175 billion parameters', src: 'README_en.md:35 (self-reported) · GPT-3 = 175B, Brown et al. 2020, arXiv:2005.14165', check: '175e9 / 63.9e6 = 2,738 (computed)' },
    claim:  { shown: '≈ RMB 3 · 2 h', flag: 1, src: 'README_en.md:34 (self-reported) · condition: README_en.md:42 (NOTE 1)' },
    table:  { shown: '≈ 2.31 h · ≈ 3.0 CNY', spoken: 'about two hours twenty, still around three yuan', src: 'README_en.md:663-666 (estimates, 1 epoch, single 3090)' },
  },
  // shown, not narrated as numbers
  counts: {
    modelLines: 293,                 // model/model_minimind.py (counted)
    blockForwardLines: 9,            // model_minimind.py:191-199
    trainerLines: { pretrain: 166, sft: 167 },
    diffLines: 13,                   // lines that differ on the pretraining side (diff, computed); one is formatting only (:67)
    vocab: 6400, hidden: 768, layers: 8, qHeads: 8, kvHeads: 4, headDim: 96, ffn: 2432,   // model_minimind.py:12-30
    moe: { experts: 4, topK: 1, total: '198M', active: '≈ 64M', computedTotal: 198416640, src: 'README_en.md:610 · model_minimind.py:41-42' },
    dataGB: { pretrain: 1.2, sft: 1.6, total: '2.8 GB' },   // README_en.md:530, :533
    trackedFiles: 49,
  },
  // where the 64M live (computed from the config; per layer × 8 + embedding)
  paramParts: [
    { part: 'feed-forward (mlp)', n: 44826624, shown: '44.8M', pct: 70, where: 'model_minimind.py:136-146 · × 8 layers' },
    { part: 'attention (self_attn)', n: 14157312, shown: '14.2M', pct: 22, where: 'model_minimind.py:91-134 · × 8 layers' },
    { part: 'embedding = output layer', n: 4915200, shown: '4.9M', pct: 8, where: 'model_minimind.py:206, :246-247 (tied)' },
    { part: 'norms', n: 13056, shown: '13K', pct: 0, where: 'RMSNorm · model_minimind.py:50-60' },
  ],

  // hook Fig. 1 / parts list: the real files that matter (line counts at 96de892)
  files: [
    { path: 'model/model_minimind.py', lines: 293, role: 'the whole model' },
    { path: 'model/tokenizer.json', lines: null, role: 'the tokenizer · 6,400 tokens' },
    { path: 'dataset/lm_dataset.py', lines: 260, role: 'turns jsonl into training pairs' },
    { path: 'trainer/train_pretrain.py', lines: 166, role: 'stage 1 · pretraining' },
    { path: 'trainer/train_full_sft.py', lines: 167, role: 'stage 2 · fine-tuning' },
    { path: 'eval_llm.py', lines: 100, role: 'chat with the result' },
  ],
  // idea: the hand-made parts list (README_en.md:38, :124)
  handmade: [
    { part: 'the layers', path: 'model/model_minimind.py:50-199' },
    { part: 'the training loop', path: 'trainer/train_pretrain.py:24-71' },
    { part: 'the text generation', path: 'model/model_minimind.py:261-293' },
    { part: 'lora', path: 'model/model_lora.py' },
  ],
  // inside Fig. 6: the trainer scripts in order (README_en.md:351-365, :764-1300; tree.txt)
  trainers: {
    tokenizer: { path: 'trainer/train_tokenizer.py', optional: true, out: 'model/tokenizer.json', note: 'ships ready-made · for learning only (README_en.md:403)' },
    main: [
      { path: 'trainer/train_pretrain.py', stage: 'pretrain', plain: 'read text · predict the next token', data: 'pretrain_t2t_mini.jsonl', from: 'none (random)', out: 'out/pretrain_768.pth' },
      { path: 'trainer/train_full_sft.py', stage: 'sft', plain: 'conversations · answer like an assistant', data: 'sft_t2t_mini.jsonl', from: 'pretrain', out: 'out/full_sft_768.pth' },
    ],
    optional: ['train_lora.py', 'train_distillation.py', 'train_dpo.py', 'train_ppo.py', 'train_grpo.py', 'train_agent.py'],   // all start from full_sft by default
    optionalNote: 'optional · each starts from full_sft',
  },
  // inside: what differs between the two trainer scripts (diff train_pretrain.py ↔ train_full_sft.py, computed). lines = pretrain side
  diff: [
    {
      "what": "dataset class",
      "pre": "PretrainDataset",
      "sft": "SFTDataset",
      "lines": [
        18,
        129
      ],
      "key": true
    },
    {
      "what": "--from_weight",
      "pre": "'none'",
      "sft": "'pretrain'",
      "lines": [
        95
      ],
      "key": true
    },
    {
      "what": "--data_path",
      "pre": "pretrain_t2t_mini.jsonl",
      "sft": "sft_t2t_mini.jsonl",
      "lines": [
        94
      ],
      "key": true
    },
    {
      "what": "--learning_rate",
      "pre": "5e-4",
      "sft": "1e-5",
      "lines": [
        80
      ],
      "key": true
    },
    {
      "what": "--batch_size",
      "pre": "32",
      "sft": "16",
      "lines": [
        79
      ]
    },
    {
      "what": "--accumulation_steps",
      "pre": "8",
      "sft": "1",
      "lines": [
        85
      ]
    },
    {
      "what": "--max_seq_len",
      "pre": "340",
      "sft": "768",
      "lines": [
        91
      ]
    },
    {
      "what": "--save_weight",
      "pre": "'pretrain'",
      "sft": "'full_sft'",
      "lines": [
        77
      ]
    },
    {
      "what": "names (description, wandb)",
      "pre": "MiniMind Pretraining",
      "sft": "MiniMind Full SFT",
      "lines": [
        75,
        98,
        124
      ]
    },
    {
      "what": "formatting only",
      "pre": "lm_checkpoint(…)",
      "sft": "same call, split over two lines",
      "lines": [
        67
      ]
    }
  ],
  diffHunks: [
    {
      "at": "18c18",
      "pretrain": [
        "from dataset.lm_dataset import PretrainDataset"
      ],
      "sft": [
        "from dataset.lm_dataset import SFTDataset"
      ]
    },
    {
      "at": "67c67,68",
      "pretrain": [
        "            lm_checkpoint(lm_config, weight=args.save_weight, model=model, optimizer=optimizer, scaler=scaler, epoch=epoch, step=step, wandb=wandb, save_dir='../checkpoints')"
      ],
      "sft": [
        "            lm_checkpoint(lm_config, weight=args.save_weight, model=model, optimizer=optimizer, ",
        "                         epoch=epoch, step=step, wandb=wandb, save_dir='../checkpoints', scaler=scaler)"
      ]
    },
    {
      "at": "75c76",
      "pretrain": [
        "    parser = argparse.ArgumentParser(description=\"MiniMind Pretraining\")"
      ],
      "sft": [
        "    parser = argparse.ArgumentParser(description=\"MiniMind Full SFT\")"
      ]
    },
    {
      "at": "77c78",
      "pretrain": [
        "    parser.add_argument('--save_weight', default='pretrain', type=str, help=\"保存权重的前缀名\")"
      ],
      "sft": [
        "    parser.add_argument('--save_weight', default='full_sft', type=str, help=\"保存权重的前缀名\")"
      ]
    },
    {
      "at": "79,80c80,81",
      "pretrain": [
        "    parser.add_argument(\"--batch_size\", type=int, default=32, help=\"batch size\")",
        "    parser.add_argument(\"--learning_rate\", type=float, default=5e-4, help=\"初始学习率\")"
      ],
      "sft": [
        "    parser.add_argument(\"--batch_size\", type=int, default=16, help=\"batch size\")",
        "    parser.add_argument(\"--learning_rate\", type=float, default=1e-5, help=\"初始学习率\")"
      ]
    },
    {
      "at": "85c86",
      "pretrain": [
        "    parser.add_argument(\"--accumulation_steps\", type=int, default=8, help=\"梯度累积步数\")"
      ],
      "sft": [
        "    parser.add_argument(\"--accumulation_steps\", type=int, default=1, help=\"梯度累积步数\")"
      ]
    },
    {
      "at": "91c92",
      "pretrain": [
        "    parser.add_argument('--max_seq_len', default=340, type=int, help=\"训练的最大截断长度（中文1token≈1.5~1.7字符）\")"
      ],
      "sft": [
        "    parser.add_argument('--max_seq_len', default=768, type=int, help=\"训练的最大截断长度（中文1token≈1.5~1.7字符）\")"
      ]
    },
    {
      "at": "94,95c95,96",
      "pretrain": [
        "    parser.add_argument(\"--data_path\", type=str, default=\"../dataset/pretrain_t2t_mini.jsonl\", help=\"预训练数据路径\")",
        "    parser.add_argument('--from_weight', default='none', type=str, help=\"基于哪个权重训练，为none则从头开始\")"
      ],
      "sft": [
        "    parser.add_argument(\"--data_path\", type=str, default=\"../dataset/sft_t2t_mini.jsonl\", help=\"训练数据路径\")",
        "    parser.add_argument('--from_weight', default='pretrain', type=str, help=\"基于哪个权重训练，为none则不基于任何权重训练\")"
      ]
    },
    {
      "at": "98c99",
      "pretrain": [
        "    parser.add_argument(\"--wandb_project\", type=str, default=\"MiniMind-Pretrain\", help=\"wandb项目名\")"
      ],
      "sft": [
        "    parser.add_argument(\"--wandb_project\", type=str, default=\"MiniMind-Full-SFT\", help=\"wandb项目名\")"
      ]
    },
    {
      "at": "124c125",
      "pretrain": [
        "        wandb_run_name = f\"MiniMind-Pretrain-Epoch-{args.epochs}-BatchSize-{args.batch_size}-LearningRate-{args.learning_rate}\""
      ],
      "sft": [
        "        wandb_run_name = f\"MiniMind-Full-SFT-Epoch-{args.epochs}-BatchSize-{args.batch_size}-LearningRate-{args.learning_rate}\""
      ]
    },
    {
      "at": "129c130",
      "pretrain": [
        "    train_ds = PretrainDataset(args.data_path, tokenizer, max_length=args.max_seq_len)"
      ],
      "sft": [
        "    train_ds = SFTDataset(args.data_path, tokenizer, max_length=args.max_seq_len)"
      ]
    }
  ],
  diffNote: '13 of 166 lines differ · train_epoch() (lines 24-71) identical · diff computed at 96de892',

  epochs: { default: 2, readme: 1, note: '--epochs default 2 · the readme\'s timings are for 1', src: 'trainer/train_pretrain.py:78 · train_full_sft.py:79 · README_en.md:42' },
  // verdict NOTE 1: the README's cost table, redrawn as our own (README_en.md:648-656, :663-666; estimates)
  costTable: {
    rate: '3090 rental ≈ 1.3 CNY/h (actual prices may vary)',
    rows: [ ['pretrain_t2t_mini', '≈ 1.21 h', '≈ 1.57 CNY'], ['sft_t2t_mini', '≈ 1.10 h', '≈ 1.43 CNY'], ['both · 1 epoch', '≈ 2.31 h', '≈ 3.0 CNY'] ],
    label: 'estimates · single 3090 · 1 epoch · README_en.md:648-666',
  },
  licences: [
    { what: 'code', licence: 'Apache-2.0', means: 'use · change · ship · keep the notice', src: 'LICENSE · README_en.md:2030' },
    { what: 'released weights', licence: 'apache-2.0', means: 'same terms', src: 'Hugging Face model cards minimind-3, minimind-3-pytorch · fetched 2026-11-28' },
    { what: 'dataset', licence: 'apache-2.0 + cc-by-nc-2.0', means: 'part non-commercial: check before a product', src: 'Hugging Face dataset card minimind_dataset · fetched 2026-11-28 · README_en.md:461' },
  ],

  ex: {
    "claim": {
      "path": "README_en.md",
      "lines": "34",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:34",
      "text": "* This open-source project aims to train MiniMind, an ultra-small language model with about 64M parameters, entirely from scratch with only about RMB 3 in cost and 2 hours of training time.",
      "note": "the opening line (markdown bullet \"* \" in source: drop it). Self-reported. Wherever \"RMB 3\" / \"2 hours\" is lettered, put the NOTE 1 flag beside it"
    },
    "condition": {
      "path": "README_en.md",
      "lines": "42",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:42",
      "text": "> Note: This project is released under the Apache 2.0 license and is completely free. \"2 hours\" refers to the measured time for running `1 epoch` of the SFT stage on a single NVIDIA 3090, while \"RMB 3\" refers to the corresponding GPU rental cost.",
      "note": "NOTE 1, the README's own condition (markdown quote \"> \" and backticks in source: letter without them). Same in README.md:42"
    },
    "scale": {
      "path": "README_en.md",
      "lines": "35",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:35",
      "text": "* The MiniMind series is intentionally lightweight. The smallest model on the main branch is about $\\frac{1}{2700}$ the size of GPT-3, making full training and reproduction feasible even on ordinary personal GPUs.",
      "note": "\"$\\frac{1}{2700}$\" is LaTeX in source: letter \"1/2700\". Self-reported"
    },
    "native": {
      "path": "README_en.md",
      "lines": "38",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:38",
      "text": "* All core algorithms are implemented directly in native PyTorch, without relying on high-level abstractions from third-party libraries.",
      "note": "drop the \"* \""
    },
    "frameworks": {
      "path": "README_en.md",
      "lines": "112",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:112",
      "text": "At the same time, third-party LLM frameworks and toolkits such as `transformers` / `trl` / `peft` often expose only highly abstract interfaces.",
      "note": "letter `transformers` / `trl` / `peft` in mono without backticks"
    },
    "dozen": {
      "path": "README_en.md",
      "lines": "112",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:112",
      "text": "With just a dozen lines of code, one can complete the entire pipeline of \"load model + load dataset + inference + reinforcement learning\" training."
    },
    "convenient": {
      "path": "README_en.md",
      "lines": "112",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:112",
      "text": "This kind of efficient encapsulation is convenient, but it also separates developers from the underlying implementation to some extent, reducing the opportunity to deeply understand the core code of LLMs."
    },
    "lego": {
      "path": "README_en.md",
      "lines": "112",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:112",
      "text": "I believe that \"building an airplane from Lego bricks yourself is far more exciting than flying in first class\".",
      "note": "letter the quoted part only: building an airplane from Lego bricks yourself is far more exciting than flying in first class"
    },
    "everyLine": {
      "path": "README_en.md",
      "lines": "112",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:112",
      "text": "For this reason, the original intention of this project is to lower the learning barrier of LLMs as much as possible, so that everyone can start from understanding every line of code and train a tiny language model by hand from scratch."
    },
    "bigModels": {
      "path": "README_en.md",
      "lines": "110",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:110",
      "text": "However, models with tens or hundreds of billions of parameters are not only difficult to train on personal devices, but often out of reach even for deployment."
    },
    "stopAt": {
      "path": "README_en.md",
      "lines": "110",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:110",
      "text": "Unfortunately, most explorations eventually stop at applying techniques such as LoRA to fine-tune existing large models on a few new instructions or specific tasks."
    },
    "newton": {
      "path": "README_en.md",
      "lines": "110",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:110",
      "text": "This is more like teaching Newton how to use a 21st-century smartphone — interesting, but not quite the original goal of understanding the essence of physics.",
      "note": "a real person's name: NEVER letter \"Newton\". If lettered, use \"interesting, but not quite the original goal of understanding the essence of physics.\""
    },
    "clone": {
      "path": "README_en.md",
      "lines": "263",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:263",
      "text": "git clone --depth 1 https://github.com/jingyaogong/minimind",
      "note": "inside a bash block under \"# Clone repository and install dependencies\" (:262)"
    },
    "install": {
      "path": "README_en.md",
      "lines": "264",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:264",
      "text": "cd minimind && pip install -r requirements.txt -i https://mirrors.aliyun.com/pypi/simple",
      "note": "-i = the Aliyun PyPI mirror"
    },
    "torchCheck": {
      "path": "README_en.md",
      "lines": "315",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:315",
      "text": "If you plan to use CUDA for training, it is recommended to first confirm whether the current environment has correctly recognized the GPU.  "
    },
    "data": {
      "path": "README_en.md",
      "lines": "325",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:325",
      "text": "> Currently, by default, you only need to download `pretrain_t2t_mini.jsonl` and `sft_t2t_mini.jsonl` to quickly reproduce the `MiniMind Zero` dialogue model.",
      "note": "markdown quote \"> \" and backticks in source"
    },
    "dataFiles": {
      "path": "README_en.md",
      "lines": "526-535",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:526-535",
      "text": "./dataset/\n├── agent_rl.jsonl (86MB)\n├── agent_rl_math.jsonl (18MB)\n├── dpo.jsonl (53MB)\n├── pretrain_t2t_mini.jsonl (1.2GB, ✨)\n├── pretrain_t2t.jsonl (10GB)\n├── rlaif.jsonl (24MB, ✨)\n├── sft_t2t_mini.jsonl (1.6GB, ✨)\n└── sft_t2t.jsonl (14GB)\n```",
      "note": "the ./dataset/ tree; ✨ marks the recommended files"
    },
    "trainPretrain": {
      "path": "README_en.md",
      "lines": "354",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:354",
      "text": "cd trainer && python train_pretrain.py"
    },
    "outPretrain": {
      "path": "README_en.md",
      "lines": "357",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:357",
      "text": "> After training, `out/pretrain_*.pth` will be produced as output weights (where `*` is the model dimension, default `768`)"
    },
    "trainSft": {
      "path": "README_en.md",
      "lines": "362",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:362",
      "text": "cd trainer && python train_full_sft.py"
    },
    "outSft": {
      "path": "README_en.md",
      "lines": "365",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:365",
      "text": "> After training, `out/full_sft_*.pth` will be produced as output weights (where `full` indicates full-parameter fine-tuning)"
    },
    "eval": {
      "path": "README_en.md",
      "lines": "372",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:372",
      "text": "python eval_llm.py --weight full_sft"
    },
    "torchrun": {
      "path": "README_en.md",
      "lines": "385",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:385",
      "text": "torchrun --nproc_per_node N train_xxx.py"
    },
    "cpu": {
      "path": "README_en.md",
      "lines": "316",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:316",
      "text": "If `cuda` is not available, you can still choose `CPU` or `MPS` to run based on your device, but training speed and compatibility will differ significantly.  ",
      "note": "trailing spaces in source"
    },
    "gpuAuthor": {
      "path": "README_en.md",
      "lines": "251",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:251",
      "text": "* GPU: NVIDIA GeForce RTX 3090 (24GB) * 8",
      "note": "the author's own machine, not a requirement"
    },
    "costUnits": {
      "path": "README_en.md",
      "lines": "648-651",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:648-651",
      "text": "- **Time unit**: hours (h)\n- **Cost unit**: CNY (￥); `7￥ ≈ 1 USD`\n- **3090 rental price**: approximately `1.3￥/h` (actual prices may vary)\n- **Note**: The following results are empirical estimates for the `minimind` model on a single `3090` GPU, intended to make the training cost easy to estimate"
    },
    "costTable": {
      "path": "README_en.md",
      "lines": "653-656",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:653-656",
      "text": "| Model Name | params | pretrain_t2t_mini | sft_t2t_mini | toolcall | RLAIF |\n|------------|--------|-------------------|--------------|----------|-------|\n| minimind-3 | 64M | ≈1.21h<br/>≈1.57￥ | ≈1.10h<br/>≈1.43￥ | ≈0.9h<br/>≈1.17￥ | ≈1.1h<br/>≈1.43￥ |\n| minimind-3-moe | 198M-A64M | ≈1.69h<br/>≈2.20￥ | ≈1.54h<br/>≈2.00￥ | ≈1.26h<br/>≈1.64￥ | ≈1.54h<br/>≈2.00￥ |",
      "note": "markdown table; <br/> = line break. Redraw as our own table, lettered \"estimates · README\""
    },
    "costSummary": {
      "path": "README_en.md",
      "lines": "663-666",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:663-666",
      "text": "> `minimind-3`\n>> `pretrain_t2t_mini` + `sft_t2t_mini`\n<br/>Single `3090` GPU, `1 epoch` estimated approximately `2.31` hours, cost approximately `3.0` CNY\n<br/>Can train a `minimind-3 Zero` dialogue model from scratch.",
      "note": "blockquote/HTML markup in source: letter \"pretrain_t2t_mini + sft_t2t_mini · single 3090 · 1 epoch ≈ 2.31 h · ≈ 3.0 CNY · can train a minimind-3 Zero dialogue model from scratch\""
    },
    "estimates": {
      "path": "README_en.md",
      "lines": "673",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:673",
      "text": "> The above values are estimates and are meant only as a rough reference for training cost."
    },
    "zero2h": {
      "path": "README_en.md",
      "lines": "677",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:677",
      "text": "On a single `NVIDIA 3090`, `minimind zero` can still be trained from scratch in roughly `2` hours, making the training process accessible to individual developers."
    },
    "tokenizer": {
      "path": "README_en.md",
      "lines": "403",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:403",
      "text": "A tokenizer can be roughly understood as a \"dictionary\" used by LLMs, responsible for mapping natural language to token ids and decoding token ids back to text; the project also provides `train_tokenizer.py` as a vocabulary training example."
    },
    "noRetrain": {
      "path": "README_en.md",
      "lines": "403",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:403",
      "text": "It is not recommended to retrain the tokenizer, because once the vocabulary and segmentation rules change, model weights, data formats, inference interfaces, and community ecosystem compatibility will all be affected, and the resulting model will also be harder to share."
    },
    "pretrainDef": {
      "path": "README_en.md",
      "lines": "708",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:708",
      "text": "In plain terms, the core objective at this stage is **high-quality next-token continuation**.",
      "note": "** bold markup in source"
    },
    "sftDef": {
      "path": "README_en.md",
      "lines": "736",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:736",
      "text": "If pretraining lets the model read broadly and acquire basic language ability, then SFT performs further processing on higher-quality and more targeted data."
    },
    "structure": {
      "path": "README_en.md",
      "lines": "588-593",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:588-593",
      "text": "`minimind-3` Dense uses a Transformer Decoder-Only architecture, with its overall configuration aligned with the `Qwen3` ecosystem for easier conversion to `transformers / llama.cpp / ollama / vllm`:\n\n* Uses Pre-Normalization (Pre-Norm) + RMSNorm.\n* Uses SwiGLU activation function.\n* Uses RoPE rotary positional encoding, with YaRN extrapolation support.\n* `q_heads=8`, `kv_heads=4`, `max_position_embeddings=32768`, `rope_theta=1e6`."
    },
    "moeLine": {
      "path": "README_en.md",
      "lines": "597",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:597",
      "text": "* The current default configuration is `4 experts / top-1 routing`, to achieve higher capacity with lower active parameters."
    },
    "moeSlow": {
      "path": "README_en.md",
      "lines": "598",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:598",
      "text": "Under the current implementation, the `4 experts / top-1` configuration is only about `50%` slower than the dense model."
    },
    "chance": {
      "path": "README_en.md",
      "lines": "1620",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:1620",
      "text": "In that sense, random guessing is already a fairly strong lower bound, and models at this scale do tend to stay close to it for quite a while."
    },
    "english": {
      "path": "README_en.md",
      "lines": "1622",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:1622",
      "text": "MiniMind is trained on far less data than the other models listed here, and its training mix is heavily skewed toward Chinese, so its English performance is relatively weak."
    },
    "forFun": {
      "path": "README_en.md",
      "lines": "1622",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:1622",
      "text": "It is also not specifically aligned to this multiple-choice evaluation format by default, so its performance is relatively weak, and the results are only for fun:",
      "note": "letter the end: \"…the results are only for fun\""
    },
    "benchHead": {
      "path": "README_en.md",
      "lines": "1624",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:1624",
      "text": "| model name | from | params | zh (ceval / cmmlu) | en (arc / piqa / obqa / hellaswag / siqa) |"
    },
    "bench": {
      "path": "README_en.md",
      "lines": "1626",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:1626",
      "text": "| minimind-3 | current | 64M | 24.89 / 25.38 | 28.49 / 50.65 / 23.60 / 28.28 / 34.19 |",
      "note": "only the minimind-3 row; zh = C-Eval / CMMLU, en = ARC-Easy / PIQA / OpenBookQA / HellaSwag / Social-IQa"
    },
    "fabricating": {
      "path": "README_en.md",
      "lines": "1561",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:1561",
      "text": "being able to say something about everything, but fabricating details upon closer inspection",
      "note": "quoted phrase inside the author's \"Comprehensive Evaluation 2\" sentence about model `A` = minimind-3 (0.06B, :1445)"
    },
    "zeroSample": {
      "path": "README_en.md",
      "lines": "691-692",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:691-692",
      "text": "👶: Introduce the history of the United States, please.\n🤖️: 您提到的\"Introok's the believeations of theument.\" 这个名字来源于中国古代的\"groty of of the change.\"",
      "note": "an \"early Zero-style example conversation preserved for reference\" (:679). Optional texture: letter the English question and the quoted nonsense \"Introok's the believeations of theument.\" only, labelled \"early zero-style sample · README.md:691-692\""
    },
    "dataLicence": {
      "path": "README_en.md",
      "lines": "461",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:461",
      "text": "Published versions ensure that data sources and processing pipelines comply with the transitivity constraints of corresponding open-source licenses, and adhere to Apache-2.0, CC-BY-NC-2.0, and other related license requirements."
    },
    "licence": {
      "path": "README_en.md",
      "lines": "2030",
      "src": "jingyaogong/minimind @ 96de892 · README_en.md:2030",
      "text": "This project is open-sourced under the [Apache License 2.0](LICENSE).",
      "note": "link markup in source: letter \"This project is open-sourced under the Apache License 2.0.\""
    }
  },

  code: {
    "imports": {
      "path": "model/model_minimind.py",
      "lines": "1-5",
      "src": "jingyaogong/minimind @ 96de892 · model/model_minimind.py:1-5",
      "text": "import math, torch, torch.nn.functional as F\nfrom torch import nn\nfrom transformers.activations import ACT2FN\nfrom transformers import PreTrainedModel, GenerationMixin, PretrainedConfig\nfrom transformers.modeling_outputs import MoeCausalLMOutputWithPast"
    },
    "config": {
      "path": "model/model_minimind.py",
      "lines": "12-30",
      "src": "jingyaogong/minimind @ 96de892 · model/model_minimind.py:12-30",
      "text": "    def __init__(self, hidden_size=768, num_hidden_layers=8, use_moe=False, **kwargs):\n        super().__init__(**kwargs)\n        self.hidden_size = hidden_size\n        self.num_hidden_layers = num_hidden_layers\n        self.use_moe = use_moe\n        self.dropout = kwargs.get(\"dropout\", 0.0)\n        self.vocab_size = kwargs.get(\"vocab_size\", 6400)\n        self.bos_token_id = kwargs.get(\"bos_token_id\", 1)\n        self.eos_token_id = kwargs.get(\"eos_token_id\", 2)\n        self.flash_attn = kwargs.get(\"flash_attn\", True)\n        self.num_attention_heads = kwargs.get(\"num_attention_heads\", 8)\n        self.num_key_value_heads = kwargs.get(\"num_key_value_heads\", 4)\n        self.head_dim = kwargs.get(\"head_dim\", self.hidden_size // self.num_attention_heads)\n        self.hidden_act = kwargs.get(\"hidden_act\", 'silu')\n        self.intermediate_size = kwargs.get(\"intermediate_size\", math.ceil(hidden_size * math.pi / 64) * 64)\n        self.max_position_embeddings = kwargs.get(\"max_position_embeddings\", 32768)\n        self.rms_norm_eps = kwargs.get(\"rms_norm_eps\", 1e-6)\n        self.rope_theta = kwargs.get(\"rope_theta\", 1e6)\n        self.tie_word_embeddings = kwargs.get(\"tie_word_embeddings\", True)",
      "note": "defaults that make the 64M model"
    },
    "ffnWidth": {
      "path": "model/model_minimind.py",
      "lines": "26",
      "src": "jingyaogong/minimind @ 96de892 · model/model_minimind.py:26",
      "text": "        self.intermediate_size = kwargs.get(\"intermediate_size\", math.ceil(hidden_size * math.pi / 64) * 64)",
      "note": "2432 = ceil(768·π/64)·64"
    },
    "block": {
      "path": "model/model_minimind.py",
      "lines": "183-199",
      "src": "jingyaogong/minimind @ 96de892 · model/model_minimind.py:183-199",
      "text": "class MiniMindBlock(nn.Module):\n    def __init__(self, layer_id: int, config: MiniMindConfig):\n        super().__init__()\n        self.self_attn = Attention(config)\n        self.input_layernorm = RMSNorm(config.hidden_size, eps=config.rms_norm_eps)\n        self.post_attention_layernorm = RMSNorm(config.hidden_size, eps=config.rms_norm_eps)\n        self.mlp = FeedForward(config) if not config.use_moe else MOEFeedForward(config)\n\n    def forward(self, hidden_states, position_embeddings, past_key_value=None, use_cache=False, attention_mask=None):\n        residual = hidden_states\n        hidden_states, present_key_value = self.self_attn(\n            self.input_layernorm(hidden_states), position_embeddings,\n            past_key_value, use_cache, attention_mask\n        )\n        hidden_states += residual\n        hidden_states = hidden_states + self.mlp(self.post_attention_layernorm(hidden_states))\n        return hidden_states, present_key_value",
      "note": "forward is lines 191-199: the \"nine lines\""
    },
    "blockForward": {
      "path": "model/model_minimind.py",
      "lines": "191-199",
      "src": "jingyaogong/minimind @ 96de892 · model/model_minimind.py:191-199",
      "text": "    def forward(self, hidden_states, position_embeddings, past_key_value=None, use_cache=False, attention_mask=None):\n        residual = hidden_states\n        hidden_states, present_key_value = self.self_attn(\n            self.input_layernorm(hidden_states), position_embeddings,\n            past_key_value, use_cache, attention_mask\n        )\n        hidden_states += residual\n        hidden_states = hidden_states + self.mlp(self.post_attention_layernorm(hidden_states))\n        return hidden_states, present_key_value"
    },
    "ffn": {
      "path": "model/model_minimind.py",
      "lines": "136-146",
      "src": "jingyaogong/minimind @ 96de892 · model/model_minimind.py:136-146",
      "text": "class FeedForward(nn.Module):\n    def __init__(self, config: MiniMindConfig, intermediate_size: int = None):\n        super().__init__()\n        intermediate_size = intermediate_size or config.intermediate_size\n        self.gate_proj = nn.Linear(config.hidden_size, intermediate_size, bias=False)\n        self.down_proj = nn.Linear(intermediate_size, config.hidden_size, bias=False)\n        self.up_proj = nn.Linear(config.hidden_size, intermediate_size, bias=False)\n        self.act_fn = ACT2FN[config.hidden_act]\n\n    def forward(self, x):\n        return self.down_proj(self.act_fn(self.gate_proj(x)) * self.up_proj(x))"
    },
    "moe": {
      "path": "model/model_minimind.py",
      "lines": "148-160",
      "src": "jingyaogong/minimind @ 96de892 · model/model_minimind.py:148-160",
      "text": "class MOEFeedForward(nn.Module):\n    def __init__(self, config: MiniMindConfig):\n        super().__init__()\n        self.config = config\n        self.gate = nn.Linear(config.hidden_size, config.num_experts, bias=False)\n        self.experts = nn.ModuleList([FeedForward(config, intermediate_size=config.moe_intermediate_size) for _ in range(config.num_experts)])\n        self.act_fn = ACT2FN[config.hidden_act]\n\n    def forward(self, x):\n        batch_size, seq_len, hidden_dim = x.shape\n        x_flat = x.view(-1, hidden_dim)\n        scores = F.softmax(self.gate(x_flat), dim=-1)\n        topk_weight, topk_idx = torch.topk(scores, k=self.config.num_experts_per_tok, dim=-1, sorted=False)",
      "note": "router + experts; top-1 by default (:42)"
    },
    "moeSwitch": {
      "path": "model/model_minimind.py",
      "lines": "189",
      "src": "jingyaogong/minimind @ 96de892 · model/model_minimind.py:189",
      "text": "        self.mlp = FeedForward(config) if not config.use_moe else MOEFeedForward(config)"
    },
    "attnHeads": {
      "path": "model/model_minimind.py",
      "lines": "100-103",
      "src": "jingyaogong/minimind @ 96de892 · model/model_minimind.py:100-103",
      "text": "        self.q_proj = nn.Linear(config.hidden_size, config.num_attention_heads * self.head_dim, bias=False)\n        self.k_proj = nn.Linear(config.hidden_size, self.num_key_value_heads * self.head_dim, bias=False)\n        self.v_proj = nn.Linear(config.hidden_size, self.num_key_value_heads * self.head_dim, bias=False)\n        self.o_proj = nn.Linear(config.num_attention_heads * self.head_dim, config.hidden_size, bias=False)"
    },
    "causal": {
      "path": "model/model_minimind.py",
      "lines": "99",
      "src": "jingyaogong/minimind @ 96de892 · model/model_minimind.py:99",
      "text": "        self.is_causal = True"
    },
    "model": {
      "path": "model/model_minimind.py",
      "lines": "201-212",
      "src": "jingyaogong/minimind @ 96de892 · model/model_minimind.py:201-212",
      "text": "class MiniMindModel(nn.Module):\n    def __init__(self, config: MiniMindConfig):\n        super().__init__()\n        self.config = config\n        self.vocab_size, self.num_hidden_layers = config.vocab_size, config.num_hidden_layers\n        self.embed_tokens = nn.Embedding(config.vocab_size, config.hidden_size)\n        self.dropout = nn.Dropout(config.dropout)\n        self.layers = nn.ModuleList([MiniMindBlock(l, config) for l in range(self.num_hidden_layers)])\n        self.norm = RMSNorm(config.hidden_size, eps=config.rms_norm_eps)\n        freqs_cos, freqs_sin = precompute_freqs_cis(dim=config.head_dim, end=config.max_position_embeddings, rope_base=config.rope_theta, rope_scaling=config.rope_scaling)\n        self.register_buffer(\"freqs_cos\", freqs_cos, persistent=False)\n        self.register_buffer(\"freqs_sin\", freqs_sin, persistent=False)"
    },
    "head": {
      "path": "model/model_minimind.py",
      "lines": "239-247",
      "src": "jingyaogong/minimind @ 96de892 · model/model_minimind.py:239-247",
      "text": "class MiniMindForCausalLM(PreTrainedModel, GenerationMixin):\n    config_class = MiniMindConfig\n    _tied_weights_keys = {\"lm_head.weight\": \"model.embed_tokens.weight\"}\n    def __init__(self, config: MiniMindConfig = None):\n        self.config = config or MiniMindConfig()\n        super().__init__(self.config)\n        self.model = MiniMindModel(self.config)\n        self.lm_head = nn.Linear(self.config.hidden_size, self.config.vocab_size, bias=False)\n        if self.config.tie_word_embeddings: self.model.embed_tokens.weight = self.lm_head.weight"
    },
    "loss": {
      "path": "model/model_minimind.py",
      "lines": "255-257",
      "src": "jingyaogong/minimind @ 96de892 · model/model_minimind.py:255-257",
      "text": "        if labels is not None:\n            x, y = logits[..., :-1, :].contiguous(), labels[..., 1:].contiguous()\n            loss = F.cross_entropy(x.view(-1, x.size(-1)), y.view(-1), ignore_index=-100)"
    },
    "sample": {
      "path": "model/model_minimind.py",
      "lines": "283",
      "src": "jingyaogong/minimind @ 96de892 · model/model_minimind.py:283",
      "text": "            next_token = torch.multinomial(torch.softmax(logits, dim=-1), num_samples=1) if do_sample else torch.argmax(logits, dim=-1, keepdim=True)"
    },
    "labelsPretrain": {
      "path": "dataset/lm_dataset.py",
      "lines": "50-58",
      "src": "jingyaogong/minimind @ 96de892 · dataset/lm_dataset.py:50-58",
      "text": "    def __getitem__(self, index):\n        sample = self.samples[index]\n        tokens = self.tokenizer(str(sample['text']), add_special_tokens=False, max_length=self.max_length - 2, truncation=True).input_ids\n        tokens = [self.tokenizer.bos_token_id] + tokens + [self.tokenizer.eos_token_id]\n        input_ids = tokens + [self.tokenizer.pad_token_id] * (self.max_length - len(tokens))\n        input_ids = torch.tensor(input_ids, dtype=torch.long)\n        labels = input_ids.clone()\n        labels[input_ids == self.tokenizer.pad_token_id] = -100\n        return input_ids, labels"
    },
    "sftBos": {
      "path": "dataset/lm_dataset.py",
      "lines": "68",
      "src": "jingyaogong/minimind @ 96de892 · dataset/lm_dataset.py:68",
      "text": "        self.bos_id = tokenizer(f'{tokenizer.bos_token}assistant\\n', add_special_tokens=False).input_ids"
    },
    "labelsSft": {
      "path": "dataset/lm_dataset.py",
      "lines": "91-107",
      "src": "jingyaogong/minimind @ 96de892 · dataset/lm_dataset.py:91-107",
      "text": "    def generate_labels(self, input_ids):\n        labels = [-100] * len(input_ids)\n        i = 0\n        while i < len(input_ids):\n            if input_ids[i:i + len(self.bos_id)] == self.bos_id:\n                start = i + len(self.bos_id)\n                end = start\n                while end < len(input_ids):\n                    if input_ids[end:end + len(self.eos_id)] == self.eos_id:\n                        break\n                    end += 1\n                for j in range(start, min(end + len(self.eos_id), self.max_length)):\n                    labels[j] = input_ids[j]\n                i = end + len(self.eos_id) if end < len(input_ids) else len(input_ids)\n            else:\n                i += 1\n        return labels"
    },
    "trainLoop": {
      "path": "trainer/train_pretrain.py",
      "lines": "33-47",
      "src": "jingyaogong/minimind @ 96de892 · trainer/train_pretrain.py:33-47",
      "text": "        with autocast_ctx:\n            res = model(input_ids, labels=labels)\n            loss = res.loss + res.aux_loss\n            loss = loss / args.accumulation_steps\n\n        scaler.scale(loss).backward()\n\n        if step % args.accumulation_steps == 0 or step == iters:\n            scaler.unscale_(optimizer)\n            torch.nn.utils.clip_grad_norm_(model.parameters(), args.grad_clip)\n\n            scaler.step(optimizer)\n            scaler.update()\n\n            optimizer.zero_grad(set_to_none=True)"
    },
    "fromWeightPre": {
      "path": "trainer/train_pretrain.py",
      "lines": "95",
      "src": "jingyaogong/minimind @ 96de892 · trainer/train_pretrain.py:95",
      "text": "    parser.add_argument('--from_weight', default='none', type=str, help=\"基于哪个权重训练，为none则从头开始\")"
    },
    "fromWeightSft": {
      "path": "trainer/train_full_sft.py",
      "lines": "96",
      "src": "jingyaogong/minimind @ 96de892 · trainer/train_full_sft.py:96",
      "text": "    parser.add_argument('--from_weight', default='pretrain', type=str, help=\"基于哪个权重训练，为none则不基于任何权重训练\")"
    },
    "epochsPre": {
      "path": "trainer/train_pretrain.py",
      "lines": "78",
      "src": "jingyaogong/minimind @ 96de892 · trainer/train_pretrain.py:78",
      "text": "    parser.add_argument(\"--epochs\", type=int, default=2, help=\"训练轮数\")"
    },
    "epochsSft": {
      "path": "trainer/train_full_sft.py",
      "lines": "79",
      "src": "jingyaogong/minimind @ 96de892 · trainer/train_full_sft.py:79",
      "text": "    parser.add_argument(\"--epochs\", type=int, default=2, help=\"训练轮数\")"
    },
    "tokenizerNote": {
      "path": "trainer/train_tokenizer.py",
      "lines": "2",
      "src": "jingyaogong/minimind @ 96de892 · trainer/train_tokenizer.py:2",
      "text": "# Note: It is not recommended to re-train the tokenizer. MiniMind already includes one. This script is for learning and reference only. Training models with different tokenizers will lead to inconsistent outputs and reduce model reusability in the community."
    },
    "vocab": {
      "path": "trainer/train_tokenizer.py",
      "lines": "9",
      "src": "jingyaogong/minimind @ 96de892 · trainer/train_tokenizer.py:9",
      "text": "VOCAB_SIZE = 6400"
    },
    "evalPrompt": {
      "path": "eval_llm.py",
      "lines": "67-70",
      "src": "jingyaogong/minimind @ 96de892 · eval_llm.py:67-70",
      "text": "    input_mode = int(input('[0] 自动测试\\n[1] 手动输入\\n'))\n    streamer = TextStreamer(tokenizer, skip_prompt=True, skip_special_tokens=True)\n    \n    prompt_iter = prompts if input_mode == 0 else iter(lambda: input('💬: '), '')"
    },
    "torchReq": {
      "path": "requirements.txt",
      "lines": "34",
      "src": "jingyaogong/minimind @ 96de892 · requirements.txt:34",
      "text": "# torch==2.6.0"
    }
  },

  // ILLUSTRATIVE — letter "example" beside these
  example: {
    dozenLines: { rows: 12, label: 'a dozen lines · example, not from this repo' },   // greeked rows only: NO invented API calls
    personalGpu: 'personal gpu · example',
    plane: 'illustration of README_en.md:112',          // the brick airplane: generic studded bricks, no logo
    sftRow: [   // inside: one conversation as tokens, to show which labels count. Structure is real (chat template roles); the words are an example
      { role: 'user', text: 'what is a token?', counts: false },
      { role: 'assistant', text: 'a small piece of text.', counts: true },
    ],
  },

  // blueprint ink (mirror of B.INK) and what each colour means in this video
  ink: {
    line:   { hex: '#f2f9ff', means: 'the drawing: bricks, plates, docs, arrows, lettering' },
    cyan:   { hex: '#a9e2ff', means: 'real names and sources: paths, code, config values, README lines, dimensions, source tags' },
    dim:    { means: 'examples ("example"), construction, hidden lines, texture' },
    pencil: { hex: '#ff9a45', means: 'the one thing that matters in the shot (≤ 2 marks per shot; settles to dim when the camera leaves)' },
  },

  // recurring objects — same drawing wherever they appear
  obj: {
    brick:   { w: 1000, h: 120, studs: 4, stud: [80, 26], gap: 30, title: 'MiniMindBlock', titleSize: 34, label: (i) => `layer ${i}` },
    stack:   { bricks: 8, tokens: 8, embed: 'embed_tokens · 6400 × 768', norm: 'norm', head: 'lm_head → 6400 scores', tied: 'same weights', dim: '≈ 64M parameters', hookScale: 0.32 },
    section: { parts: ['input_layernorm', 'self_attn', '+ residual', 'post_attention_layernorm', 'mlp', '+ residual'],
               attn: 'q 8 heads · k/v 4 heads · rope', mlp: 'gate · up · down · silu · width 2432', norm: 'RMSNorm' },
    moe:     { router: 'gate (router)', experts: 4, topK: 1, label: 'use_moe=True · 4 experts · top-1' },
    pth:     { w: 220, h: 280 },
    gpu:     { w: 620, h: 240, fanR: 70, label: 'NVIDIA 3090 · 24 GB', sub: "the readme's reference card" },
    flag:    { side: 70 },             // NOTE flags: pencil triangle with the number inside
    housing: { w: 900, h: 600, wall: 60, title: 'transformers / trl / peft', stamp: 'internals not shown' },
    slab:    { w: 2000, h: 180, label: 'tens to hundreds of billions of parameters' },   // drawn with break lines both ends
    scale:   { gpt3: 1500, mini: 28.9 },   // squares: area ∝ parameters; 1500 / √2700 = 28.9
    phone:   { w: 150, h: 290 },
  },
  notes: {
    1: { at: 'the cost claim (hook, sheet A)', text: ['"2 hours" = 1 epoch of the SFT stage', 'on a single NVIDIA 3090', '"RMB 3" = the GPU rental for that time'], src: 'README_en.md:42' },
    2: { at: 'the train commands (use, sheet C)', text: ['--epochs default 2', "the readme's timings are for 1"], src: 'trainer/train_pretrain.py:78 · train_full_sft.py:79' },
  },

  // three sheets, one per author pair. Regions: r = [x, y, w, h] in sheet px; read = the zoom the region's must-read text is read at
  // (the region fits the frame at that zoom). Fine-tune inside regions; keep the order, sides and reading zooms.
  sheets: {
    A: { w: 5120, h: 2880, n: 1, title: 'general arrangement', segments: ['hook', 'problem'], regions: {
      title:       { r: [160, 160, 1720, 1040], read: 1.0 },   // hook: title (200, 480) size 200; star dim; repo id (cyan mono 36); one line (44); claim '≈ RMB 3 · 2 h' (60) + NOTE 1 flag; meta (32)
      arrangement: { r: [1980, 160, 2980, 1040], read: 0.62 }, // hook: Fig. 1 text → tokenizer → stack (scale 0.32) → next token → chat; under it pretrain → sft. Lettering ≥ 44
      usual:       { r: [160, 1300, 2240, 1100], read: 0.85 }, // problem: Fig. 2 dozen-line doc (example) → housing 'transformers / trl / peft', internals hidden; README quotes (mono 32)
      big:         { r: [2500, 1300, 2460, 1100], read: 0.78 },// problem: Fig. 3 personal gpu (example) beside the slab with break lines; LoRA patch; phone outline + README phrase
      note:        { r: [160, 2470, 3200, 300], read: 0.375 }, // problem pull-out: general note 'internals not shown.' (150 world px)
      titleBlock:  { r: [3500, 2470, 1460, 300] },
    } },
    B: { w: 6400, h: 3600, n: 2, title: 'exploded view', segments: ['idea', 'inside'], regions: {
      quote:      { r: [160, 160, 2000, 640], read: 0.85 },  // idea: the Lego line in 3 lines at ~104 world px (the general note: reads at 0.3 → 31 px) + '— README_en.md:112' (cyan 36)
      plane:      { r: [160, 860, 2000, 560], read: 0.85 },  // idea: brick airplane (illustration) + a small first-class seat struck in pencil, 'first class · not included'
      scale:      { r: [160, 1500, 2000, 1940], read: 0.55 },// idea: Fig. 4 GPT-3 square 1500 at (410, 1640); minimind square 28.9 at (430, 1660); labels ≥ 48
      handmade:   { r: [2260, 160, 1400, 800], read: 0.9 },  // idea: parts list 'hand-made in pytorch' (D.handmade), README_en.md:38 under it
      stack:      { r: [2260, 1060, 1400, 1720], read: 0.6 },// inside: Fig. 5 the stack (bottom → top: tokens, embed, 8 bricks, norm, lm_head); dimension ≈ 64M; lettering ≥ 44
      params:     { r: [2260, 2840, 1400, 600], read: 0.85 },// inside: parts list 'where the 64M live' (D.paramParts), 'computed at 96de892'
      section:    { r: [3760, 160, 2480, 1100], read: 0.75 },// inside: section a–a, one brick opened left → right with two '+ residual' arcs
      code:       { r: [3760, 1320, 1500, 860], read: 0.9 }, // inside: D.code.block (mono 30, soft-wrap line 191), forward 191-199 underlined in pencil
      moe:        { r: [5320, 1320, 920, 860], read: 0.9 },  // inside: detail b, mlp → router + 4 experts, one path drawn
      train:      { r: [3760, 2240, 2480, 900], read: 0.75 },// inside: Fig. 6 trainers flow + the two scripts overlaid + label strip + optional brace
      titleBlock: { r: [4840, 3200, 1400, 240] },
    } },
    C: { w: 6000, h: 3375, n: 3, title: 'in use', segments: ['use', 'verdict'], regions: {
      clone:      { r: [160, 160, 1900, 760], read: 0.9 },   // use: step 1 D.ex.clone + D.ex.install (mono 30) + pytorch note (requirements.txt:34 '# torch==2.6.0')
      data:       { r: [160, 1000, 1900, 760], read: 0.9 },  // use: step 2 ./dataset/ with the two mini files to scale (1.2 / 1.6 GB), the rest ghosted
      train:      { r: [2160, 160, 2200, 1560], read: 0.68 },// use: steps 3–5 commands (mono 40) → .pth docs → eval chat prompt; NOTE 2 flag
      hardware:   { r: [4460, 160, 1380, 1560], read: 0.68 },// use: the GPU card; × N → torchrun; cpu / mps note (≥ 40)
      gets:       { r: [160, 1840, 1800, 760], read: 0.9 },  // verdict: parts list 'what you get'
      capable:    { r: [2060, 1840, 1900, 760], read: 0.9 }, // verdict: 'how capable · in the readme's words' (forFun, fabricating, bench row)
      note1:      { r: [4060, 1840, 1780, 760], read: 0.9 }, // verdict: NOTE 1 resolved + D.costTable redrawn
      who:        { r: [4400, 2680, 1440, 200], read: 0.9 }, // verdict: 'for: seeing how a model is trained' (one line)
      licence:    { r: [2060, 2680, 2240, 530], read: 0.85 }, // verdict: D.licences, three rows; pencil on cc-by-nc-2.0
      note:       { r: [160, 2680, 1800, 530], read: 0.32 }, // verdict pull-out: general note 'lego, not first class.' (150 world px)
      titleBlock: { r: [4400, 2900, 1440, 300] },
    } },
  },
  titleBlock: (n, title) => [
    [['title', `minimind — ${title}`, 1, true]],
    [['owner', 'jingyaogong', 0.34], ['licence', 'Apache-2.0', 0.33], ['scale', '1 : 2700 of gpt-3 (readme)', 0.33]],
    [['commit', '96de892', 0.34], ['checked', '2026-11-28', 0.33], ['sheet', `${n} of 3`, 0.33]],
  ],
  generalNotes: { A: 'internals not shown.', B: ['building an airplane from lego bricks', 'yourself is far more exciting than', 'flying in first class.'], C: 'lego, not first class.' },
  endLine: "You'll know where every brick goes.",
  // B.endCard reads meta.json (license 'Apache-2.0' is set there)
};
