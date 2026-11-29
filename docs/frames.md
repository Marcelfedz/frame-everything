# Frames

A frame is one kind of source turned into video: the paper frame takes a research paper, the git frame takes a public GitHub repository. Each frame has its own preparation step, story arc, rights rules, producer and visual kits. Everything else is shared: the CLI (`bin/frame`), the scene contract, the narration and audio pipeline (`engine/audio.py`), the renderer (`engine/render.mjs`, `engine/frame.html`, `engine/runtime.js`) and the assembler (`engine/assemble.mjs`).

A style is a look inside a frame. A new look for repos is a style of the git frame (see `frames/git/styles/README.md`), not a new frame. A new frame is needed when the source itself is different: what it is made of, how its rights work, and which story a video about it should tell.

## The parts of a frame

| Part | Paper frame | Git frame |
|---|---|---|
| Config | `frames/paper/frame.json` | `frames/git/frame.json` |
| Prep script | `engine/paper_prep.py` → `<video>/paper/` | `engine/repo_prep.py` → `<video>/repo/` |
| Kit (scenes import it) | `engine/folio.js` (with `engine/b1b.js`) | `engine/gitkit.js` + `engine/gitui.js`, `engine/styles/{crew,blueprint,phosphor}.js` |
| Docs | `frames/paper/{playbook,producer,scene-author,style}.md` | `frames/git/{playbook,producer,scene-author,style}.md`, `frames/git/styles/` |
| Examples | `examples/{react,llama,chain-of-thought}/` | `examples/{superpowers,browser-use,minimind,ffmpeg-skill}/` |
| Claude Code producer | `.claude/agents/paper-producer.md` | `.claude/agents/repo-producer.md` |

The scene author (`.claude/agents/scene-author.md`) and the `/frame` skill (`.claude/skills/frame/SKILL.md`) serve both frames.

### `frame.json`

| Field | Meaning |
|---|---|
| `name` | The frame's id: `paper`, `git`. It is what `video.json` records as `frame`. |
| `title` | Display name (Paperframe, Gitframe). |
| `folder` | Where `bin/frame new` puts this frame's videos: `papers/`, `repos/`. Both are gitignored. |
| `source` | What the frame accepts, in words, for help text. |
| `prep` | The script `bin/frame new` runs to prepare the source. |
| `voice` | The default Kokoro voice (`am_michael`, `af_heart`). A `voice:` line in a narration header overrides it. |
| `render` | `{ workers, gpu }`: default worker count and whether the hardware GPU is on (paper 6 and off; git 3 and on, because its scenes are WebGL). `--workers`, `--gpu` and `--cpu` override them. |
| `styles` | Each style's name and a one-line description. `bin/frame styles` prints them. |
| `default_style` | The style when `--style` isn't given: `folio` for papers, `auto` for repos (the producer chooses). |
| `arc` | The story arc's segment names, in order, as the frame's playbook defines them. |
| `docs` | The frame's playbook, where every agent starts. |

### The video folder

`bin/frame new <url> [<slug>] [--style <name>]` picks the frame from the URL (a github.com URL is a repo, anything else is a paper), creates `<folder>/<slug>/`, writes `video.json` (`{frame, slug, source, style, created}`) and runs the prep script. From then on, every command that takes `<video>` accepts a slug (looked up in `papers/`, then `repos/`) or a path such as `examples/react`. The renderer and the audio script read `video.json` to find the frame, and so its render defaults and voice; a folder without one counts as git if it has a `repo/` folder, and as paper otherwise.

Every video has the same source parts, whatever the frame: `briefing.md`, `narration.md`, `prompts/`, `scenes/` (one `NN-seg.js` per segment, plus `_data.js`). Prepared source, audio, stills and renders are build output and are never committed.

### The prep script

It turns the source into plain data inside the video folder and treats the source as data: the paper prep lets only poppler read the PDF; the repo prep clones with symlinks, hooks and LFS smudge off, and nothing in the clone is ever run. Its output is what the producer writes the briefing against (page text and word boxes; file tree, files and GitHub metadata at a pinned commit) and what scenes load at setup.

### The kit

ES modules in `engine/` that scenes import root-absolute (`/engine/folio.js`); the renderer serves the repo root as `/`. Every scene, in every frame, has the same contract: `export default { async setup(env), draw(ctx, t, env) }`, with `draw` a pure function of `t` (frames render out of order on parallel workers) and every beat keyed to a word in `audio/timings.json`. A frame can have several kits, one per style; a video uses exactly one.

### The docs

- `playbook.md`: the coordinator's procedure. The story arc, rights, the video folder, the numbered steps, review and the quality bar.
- `producer.md`: the brief for the agent that writes the briefing, narration, audio, prompts and shared data.
- `scene-author.md`: the brief for the agents that write scenes.
- `style.md` (and `styles/<name>.md` when there are several): the visual language, the kit API and its gotchas.

They are tool-neutral. `CLAUDE.md`, `AGENTS.md` and `.claude/` only point at them.

## Adding a third frame

Say a frame for datasets, or for standards documents. It takes:

1. **A story arc and rights rules**, written first in `frames/<name>/playbook.md`. What does a viewer need to understand about this kind of source, in which order? What may be shown on screen, and how is it credited? Copy the shape of the two existing playbooks.
2. **A prep script**, `engine/<name>_prep.py`: source in, plain data out under the video folder, the source treated as data.
3. **A kit**, or reuse of an existing one if the look fits. New kit code goes in its own file so existing scenes are untouched.
4. **`frames/<name>/frame.json`** with the fields above.
5. **Recognition in `bin/frame new`**, so it routes the right URLs or files to the new frame.
6. **The briefs**: `producer.md`, `scene-author.md`, `style.md`.
7. **Agent packaging**: a producer agent in `.claude/agents/<name>-producer.md`, and a routing line in `.claude/skills/frame/SKILL.md`. The shared scene-author agent reads `frames/<name>/scene-author.md` once it is told the frame.
8. **One complete example** in `examples/<slug>/` that meets the bar in `CONTRIBUTING.md`. A frame is accepted when a whole video has been made with it.
