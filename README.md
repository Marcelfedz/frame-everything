<div align="center">

<img src="assets/readme/cover.jpg" width="100%" alt="A miniature tabletop split by a diagonal seam of light. On the left, a warm paper desk with research pages, a highlighted line and a chart rising into paper bars. On the right, a dark studio with lit glass panels of code and a terminal. A strip of film frames curves across the seam, its left frames showing the desk and its right frames the studio." />

<h1>Frame everything</h1>

<p><em>Research papers and GitHub repositories, turned into short explainer videos on your own machine.</em></p>

<p>
<a href="https://github.com/Marcelfedz/frame-everything/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/Marcelfedz/frame-everything/actions/workflows/ci.yml/badge.svg" /></a>
<a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-blue" /></a>
<img alt="Platform: macOS and Linux" src="https://img.shields.io/badge/platform-macOS%20%7C%20Linux-lightgrey" />
<a href="https://claude.com/claude-code"><img alt="Runs in Claude Code" src="https://img.shields.io/badge/runs%20in-Claude%20Code-D97757" /></a>
</p>

<p>
<a href="#quick-start">Quick start</a> ·
<a href="#the-studio">Studio</a> ·
<a href="#how-it-works">How it works</a> ·
<a href="#requirements-and-cost">Cost</a> ·
<a href="#commands">Commands</a> ·
<a href="#rights">Rights</a> ·
<a href="#contributing">Contributing</a>
</p>

</div>

---

> **Paste a link to a paper or a repo. Get back a five-minute video that shows the real thing: the paper's own pages, the repo's own files.**

Frame everything reads the source, writes a script where every claim points to a page or to a file and line, records the voice locally, animates one scene per segment and renders the video. Each kind of source is a **frame** with its own story and look. Both run on one engine, one CLI and one local studio.

## Two frames

### Papers

The real pages lie on a light desk, a highlighter follows the voice over the line being read, and figures stand up in 3D. The story follows the order a paper is made in: **context, gap, hypothesis, approach, findings, limits**.

<p align="center">
  <img src="assets/readme/hero.gif" width="720" alt="A line chart on a printed page rises into a row of 3D bars that form a U shape, from 75.8% down to 53.8% and back up to 63.2%.">
</p>
<p align="center"><sub>Figure 1 of <i>Lost in the Middle</i> (Liu et al., TACL 2024, CC BY 4.0) standing up into 3D.</sub></p>

### Repositories

The repo's real files, commands and numbers, read at a pinned commit, in one of four styles. Pick one with `--style`, or let the producer choose after reading the repo. The story: **hook, problem, idea, inside, use, verdict**.

<table>
<tr>
<td width="50%" valign="top"><img src="assets/readme/styles/glass.gif" width="100%" alt="The repo's hooks.json on a lit glass panel in a dark studio, a corridor of glowing gates behind it."><br><b>glass</b> · the repo's real files on lit glass in a dark studio<br><sub>obra/superpowers</sub></td>
<td width="50%" valign="top"><img src="assets/readme/styles/crew.gif" width="100%" alt="A small clay figure without hands stands by task cards (copy the numbers, book a slot) next to an appointments form on a cream set."><br><b>crew</b> · small clay agents working on a cream set<br><sub>browser-use/browser-use</sub></td>
</tr>
<tr>
<td width="50%" valign="top"><img src="assets/readme/styles/blueprint.gif" width="100%" alt="On a blue engineering sheet, a box labelled embed_tokens is drawn over a row of token IDs: vocabulary, 6,400 tokens."><br><b>blueprint</b> · engineering sheets on blue paper, drawn as you watch<br><sub>jingyaogong/minimind</sub></td>
<td width="50%" valign="top"><img src="assets/readme/styles/phosphor.gif" width="100%" alt="Four amber panels on a CRT, one per tool the repo ships: silence, caption, fit and loudness."><br><b>phosphor</b> · a warm-black terminal with amber glow and scanlines<br><sub>kajisho5/ffmpeg-skill</sub></td>
</tr>
</table>

Every frame above is from a video in [`examples/`](examples/), made with this repo.

## Quick start

**1. Install** (macOS or Linux). It checks your tools, installs the engine and the local voice model into `~/frame-everything`, and prints the `brew` or `apt` command for anything missing:

```sh
curl -fsSL https://raw.githubusercontent.com/Marcelfedz/frame-everything/main/install.sh | sh
```

**2. Open it in [Claude Code](https://claude.com/claude-code):**

```sh
cd ~/frame-everything && claude
```

**3. Give it a link:**

```
/frame https://arxiv.org/abs/2210.03629 --lite
/frame https://github.com/obra/superpowers --style crew
```

The link decides the frame: a github.com URL is a repo, an arXiv link, PDF URL or local PDF is a paper. `--lite` makes a paper video of about three minutes. The finished video lands in `papers/<slug>/out/` or `repos/<slug>/out/`. Claude Code asks before running commands; allowing `bin/frame` for the project saves most of the prompts.

## The studio

Prefer to watch each stage? `bin/frame studio` opens a local web front at http://127.0.0.1:4747.

<p align="center">
  <img src="assets/readme/studio-video.png" width="100%" alt="The studio's page for one repository video: five stages down the left (source, script and voice, scenes, render, credits), and on the right the stills of each segment with their times, a button to take them again, and a green button to make the whole video.">
</p>

<table>
<tr>
<td width="50%" valign="top"><img src="assets/readme/studio-new.png" width="100%" alt="The new video form: a GitHub link pasted, the studio naming it a repository and showing its folder, and five style cards (auto and the four styles) with crew selected."><br><sub>Paste a link. The studio says what it is, and for a repo you pick a style.</sub></td>
<td width="50%" valign="top"><img src="assets/readme/studio-library.png" width="100%" alt="The library: five video cards, four repositories in blueprint, phosphor, glass and crew and one paper in folio, each with a progress bar of five stages and the next step."><br><sub>Your videos, how far each one has got, and what comes next.</sub></td>
</tr>
</table>

Each stage runs on its own and stops so you can look at what it made: the source, the script with its audio, contact sheets of every segment, the finished video, the credits. If something is off, write what to change and the same Claude Code session picks it up. "Make the whole video" runs every remaining stage in one go.

- **No database.** A video's state is read from its folder, so the studio, the CLI and the `/frame` skill always agree.
- **Your Claude Code login, not an API key.** `ANTHROPIC_API_KEY` is removed from the stages' environment unless you opt in.
- **Localhost only**, one render at a time. Details in [`app/README.md`](app/README.md).

## How it works

<p align="center">
  <img src="assets/readme/how-it-works.svg" width="100%" alt="Five steps: the source (a paper or a repo, pinned), the script and facts, the voice, the scenes, the video. You start it with /frame or the studio; a producer agent writes the script and audio, scene authors write the scenes in parallel, and a coordinator reviews and renders.">
</p>

1. **Source.** A paper becomes page images, plain text and the box of every word, so highlights land on the real line. A repo becomes a shallow clone pinned to one commit, with its README, file tree and GitHub metadata. The clone is data: nothing in it is ever run.
2. **Script and facts.** A producer agent reads the source and writes a briefing: verified facts with their page, or file and line, the guardrails, the rights decision and the segment plan. Then it writes the narration.
3. **Voice.** The narration is spoken first, by [Kokoro](https://github.com/thewh1teagle/kokoro-onnx) running locally, with a timestamp for every word. Everything after this is keyed to those timestamps.
4. **Scenes.** Scene-author agents write one scene per segment in parallel. A scene is a JavaScript function of time: canvas and a small 3D kit for papers, three.js for repos. The authors check their work on review stills.
5. **Video.** The coordinator reviews the stills of every segment, renders the frames with Playwright (on the GPU for repos), and joins them with ffmpeg at −16 LUFS.

The procedure is plain markdown in `frames/paper/playbook.md` and `frames/git/playbook.md`, so any coding agent, or a person, can run it. The Claude Code part is a thin layer over it: the `/frame` skill and three subagents in `.claude/`.

## Requirements and cost

- **System:** macOS or Linux, with git, Node 20 or later, Python 3.10 or later and ffmpeg, plus poppler for papers. The installer checks all of them. Windows is untested.
- **Disk:** about 350 MB for the voice model, plus Playwright's Chromium.
- **Machine:** repo videos render WebGL. On a 16 GB machine, keep the defaults: three render workers and at most three scene authors at a time.
- **Claude Code** on your own plan. Nothing here calls a paid API: the voice and the rendering run on your machine. ElevenLabs is an optional paid voice.
- **Tokens:**
  - A full paper video (eight segments, one producer and four scene authors) measured about **2.3M tokens**. `--lite` (four segments, one producer, one author) has not been measured; expect well under half.
  - A repo video (six segments, one producer and three scene authors) came to about **1.5–1.8M tokens** on the first ones made: around 290k for the producer and 400–500k for each author.
  - On a Pro plan, start with a lite paper: a full run can hit the usage limit midway. If it does, run the same command later. Every stage is saved to disk, and the run picks up where it stopped.
- **Time:** on a 16 GB Mac a repo video takes one to one and a half hours: the producer about 18 minutes, the scene authors 30 to 60 minutes in parallel, the render 6 to 8 minutes.

## Commands

Everything runs from the repo root. `<video>` is a slug (`papers/<slug>` or `repos/<slug>`) or a path (`examples/react`).

<p align="center">
  <img src="assets/readme/cli-new.png" width="100%" alt="Terminal output of frame new, once with a GitHub URL and once with an arXiv link. Each run says which frame and style it picked, where the folder is and what it prepared.">
</p>

| Command | What it does |
|---|---|
| `bin/frame doctor` | Checks every dependency and says how to fix what's missing |
| `bin/frame new <url> [<slug>] [--style <name>] [--pages 1-N] [--ref <sha>]` | Picks the frame from the link, creates the folder, prepares the source |
| `bin/frame styles` | Lists each frame's styles |
| `bin/frame studio` | The local web front |
| `bin/frame audio <video> [seg …]` | Narration to speech, with word timings (Kokoro by default) |
| `bin/frame stills <video> <seg> [--stills N \| --at t1,t2]` | Review stills and a contact sheet in `review/<seg>/` |
| `bin/frame preview <video> <seg>` | Live preview with audio, in your browser |
| `bin/frame render <video> [seg\|all] [--workers N] [--gpu\|--cpu]` | Renders segments to `render/` |
| `bin/frame assemble <video>` | Joins the segments into `out/<slug>.mp4` and prints chapter marks |

## Examples

Seven reference videos, source parts only (briefing, narration, prompts, scenes). Each folder's README has the commands to rebuild it.

| Example | Frame · style | Length | Source licence |
|---|---|---|---|
| [ReAct](examples/react/) | paper · folio | about 6:00 | CC BY 4.0 |
| [LLaMA](examples/llama/) | paper · folio | 6:14 | CC BY 4.0 |
| [Chain-of-Thought Prompting](examples/chain-of-thought/) | paper · folio | 6:13 | CC BY 4.0 |
| [obra/superpowers](examples/superpowers/) | repo · glass | about 4:40 | MIT |
| [browser-use/browser-use](examples/browser-use/) | repo · crew | about 4:25 | MIT |
| [jingyaogong/minimind](examples/minimind/) | repo · blueprint | about 4:33 | Apache-2.0 |
| [kajisho5/ffmpeg-skill](examples/ffmpeg-skill/) | repo · phosphor | about 4:27 | MIT |

## Rights

**Papers.** The real pages appear in a public video only when the paper's licence allows it. CC BY and CC0 allow it with credit. Most arXiv papers carry arXiv's default licence, which does not. For those, each scene has a one-line switch (`PAGES = false`) that replaces the pages with stand-ins of the same layout and uses redrawn figures. Figures a paper reprints from someone else are never shown.

**Repos.** Short excerpts of the repo's code and text appear with a source tag (`owner/repo @ commit · path`), and the end card carries the URL, the licence and the commit. The project's logo, banner art and README screenshots are never shown, and no third-party brand logos are drawn. Claims a README makes about itself are attributed and keep their conditions; numbers we count ourselves carry their date. Copyleft licences are explained in the verdict in one plain sentence.

The details are in each frame's playbook. It is practical guidance, not legal advice. This repository never contains PDFs, page images, repo snapshots, audio or rendered video, apart from the credited README visuals.

## Make it frame something else

A new look for repos is a style of the git frame: [`frames/git/styles/README.md`](frames/git/styles/README.md). A new kind of source (a dataset, a standard, a talk) is a new frame: a `frame.json`, a prep script, a playbook and a kit. [`docs/frames.md`](docs/frames.md) explains how the two frames are put together and what adding a third takes.

## Contributing

Send a video (its briefing, narration, prompts and scenes, never the source files or audio), improve a kit, propose a style or a frame. [`CONTRIBUTING.md`](CONTRIBUTING.md) explains how, and the bar a contribution has to clear.

## Credits

Built on [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) (Apache-2.0) through [kokoro-onnx](https://github.com/thewh1teagle/kokoro-onnx) (MIT), [three.js](https://threejs.org/) (MIT), [MathJax](https://www.mathjax.org/) (Apache-2.0), [Playwright](https://playwright.dev/) (Apache-2.0) and [ffmpeg](https://ffmpeg.org/). The paper frame started as its own repo, [Paperframe](https://github.com/Marcelfedz/paperframe).

README visuals:

- The cover is an AI-generated illustration. Everything else is a frame from a video made with Frame everything, or a screenshot of the tool.
- Paper GIF: Nelson F. Liu, Kevin Lin, John Hewitt, Ashwin Paranjape, Michele Bevilacqua, Fabio Petroni, Percy Liang. "Lost in the Middle: How Language Models Use Long Contexts". *TACL* 12:157–173 (2024). [doi:10.1162/tacl_a_00638](https://doi.org/10.1162/tacl_a_00638). Figure 1, p. 2. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), shown with highlights and a 3D adaptation.
- Style GIFs: the example videos of [obra/superpowers](https://github.com/obra/superpowers) (MIT), [browser-use/browser-use](https://github.com/browser-use/browser-use) (MIT), [jingyaogong/minimind](https://github.com/jingyaogong/minimind) (Apache-2.0) and [kajisho5/ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill) (MIT), with excerpts of each repo at its pinned commit.
- Studio screenshots: videos of [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify), [blader/humanizer](https://github.com/blader/humanizer), [HKUDS/CLI-Anything](https://github.com/HKUDS/CLI-Anything), [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) and the paper "When Agents Fail: Model or Harness—Who's to Blame?" (Zhang et al., [arXiv:2610.32483](https://arxiv.org/abs/2610.32483), CC BY 4.0).

## License

[MIT](LICENSE), © 2026 Marcel Fernández Serrano ([Marcelfedz](https://github.com/Marcelfedz)). Papers and repositories shown in videos keep their own licences.
