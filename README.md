# Frame everything

Turn a research paper or a public GitHub repository into a short, narrated, animated video, on your own machine.

Each kind of source is a **frame**:

| Frame | Source | Look | Story |
|---|---|---|---|
| Paperframe (`paper`) | arXiv link, PDF URL or local PDF | `folio`: the paper's real pages on a desk, a highlighter that follows the voice, figures standing up in 3D | cover · context · gap · hypothesis · approach · findings · limits |
| Gitframe (`git`) | public GitHub repo | `glass`, `crew`, `blueprint` or `phosphor` (or let the producer pick) | hook · problem · idea · inside · use · verdict |

> This README is provisional. The full one (gallery, how it works, cost, rights) comes with the first public release.

## Quick start

```sh
./install.sh                      # node deps, Playwright Chromium, Python venv, Kokoro voice model
bin/frame doctor                  # check everything
claude                            # then, in Claude Code:
/frame https://arxiv.org/abs/2210.03629
/frame https://github.com/<owner>/<repo> --style crew
```

Or open the studio, a local web front that runs and reviews each stage: `bin/frame studio` (see `app/README.md`).

Without Claude Code, follow `frames/<paper|git>/playbook.md` and run `bin/frame` by hand:

```sh
bin/frame new <url> [<slug>] [--style <name>]   # papers/<slug>/ or repos/<slug>/
bin/frame audio <video>                         # narration.md → Kokoro audio + word timings
bin/frame stills <video> <seg>                  # review stills
bin/frame render <video>                        # segments → render/NN-seg.mp4
bin/frame assemble <video>                      # → out/<slug>.mp4
bin/frame styles                                # every frame's styles
```

## Layout

```
bin/frame        the CLI
app/             the studio: a local web front over bin/frame and Claude Code
engine/          shared render pipeline (runtime, render, assemble, audio) + each frame's kit and prep script
frames/<name>/   frame.json (folder, voice, render defaults, styles, story arc) + playbook, producer, scene-author and style docs
examples/        reference videos (source parts only): three papers, one repo per style
papers/ repos/   your videos (gitignored)
```

`docs/frames.md` explains how a frame is put together and what adding another one takes.

## Licence

MIT. Paperframe, the paper frame, started as its own repo: https://github.com/Marcelfedz/paperframe
