# Example: minimind

The reference video for the **blueprint** style: [`jingyaogong/minimind`](https://github.com/jingyaogong/minimind), a course in code for training a ~64M-parameter language model from scratch in plain PyTorch (Apache-2.0, pinned at commit `96de892`). Six segments, about 4:33, voice `bf_emma`. Three engineering sheets on blue paper, drawn as you watch: the README's own line about building an airplane from Lego bricks gives the video its object, so a decoder block is a studded brick and the model is eight of them stacked. Sheet A is the general arrangement, sheet B the exploded view (section A–A through one brick, the nine-line forward, the two trainer scripts overlaid), sheet C the procedure in use. A pencil NOTE 1 flag rides on the "≈ 3 yuan · 2 hours" claim from the hook until the verdict resolves it.

## What is in this folder

| Committed (the source) | Built by the commands below (gitignored) |
|---|---|
| `briefing.md`: header, verified facts with file and line references at the pinned commit, guardrails, ink key, recurring objects, sheet plan, segment table | `repo/`: `meta.json`, `README.md`, `tree.txt`, `files.json` and `src/`, a shallow clone pinned to the commit (data only: nothing in it is run) |
| `narration.md`: the script, one `## segment` per heading, and `video.json`: frame, style and source | |
| `prompts/`: one brief per author pair (hook + problem, idea + inside, use + verdict) | `audio/`: one WAV per segment and `timings.json` |
| `scenes/`: one scene per segment, plus `_data.js` (verbatim excerpts, computed numbers, sheet regions) and `_sheetA.js`, `_sheetB.js`, `_sheetC.js` (one shared drawing per sheet) | `review/`: stills and contact sheets |
| `meta.pinned.json`: the GitHub metadata as read on the check date (`frame new` copies it over `repo/meta.json`, so the cards match the narration), 2026-11-28 | `render/` and `out/`: segment videos and the finished `out/minimind.mp4` |

## Rebuild it

From the repo root, after `./install.sh` (`new` also needs an authenticated `gh` CLI):

```sh
bin/frame doctor
bin/frame new https://github.com/jingyaogong/minimind examples/minimind --ref 96de8920ad12d888fb5c1c8ab4a42065f4c2ed98 --style blueprint
bin/frame audio examples/minimind
bin/frame stills examples/minimind hook          # look at examples/minimind/review/hook/contact.png
bin/frame preview examples/minimind inside       # optional: live preview with sound
bin/frame render examples/minimind all
bin/frame assemble examples/minimind             # → examples/minimind/out/minimind.mp4
```

Use exactly this commit: every path, line number, parameter count and diff in `briefing.md` and `scenes/_data.js` is at `96de892`.

Why `meta.pinned.json`: the hook letters the stars from `scenes/_data.js` (72,297 as of 28 Nov 2026), but the end card reads `repo/meta.json` at render time, and `new` writes today's numbers there. `new` copies the snapshot back over `repo/meta.json` after fetching, so the end card keeps the same count and date as the hook and the narration. Without any `repo/meta.json` the end card falls back to the values in `_data.js`.

On the Mac where this was built, rendering took 1.5 to 4.5 minutes per segment.

## Credit and licence

The repository: [jingyaogong/minimind](https://github.com/jingyaogong/minimind). The code is under the Apache License 2.0. The released weights are tagged `apache-2.0` on Hugging Face; the dataset card lists both `apache-2.0` and `cc-by-nc-2.0` (checked 2026-11-28; the video says so in its verdict). The video quotes short excerpts of `README_en.md` and the code, each with a path and line tag, and redraws the model structure as its own line art. None of the README's images, logo or diagrams appear.

The files in this folder (briefing, narration, prompts, scenes) are part of Frame everything and MIT-licensed like the rest of the repo. The excerpts quoted in `briefing.md` and `scenes/_data.js` come from `jingyaogong/minimind` at `96de892` and stay under its Apache-2.0 licence. If you publish a render, credit the repository (owner/name, URL, licence, commit) in the description, as the end card does on screen.
