# Example: superpowers

The reference video for the **glass** style: [`obra/superpowers`](https://github.com/obra/superpowers), fifteen markdown skills and one session-start hook that make a coding agent design, plan and test first (MIT, pinned at commit `22f0b46`, release v7.0.2). Six segments, about 4:40, voice `af_heart`. The repo's real files sit on lit glass in a dark studio: the fifteen skill cards fan out behind the repo card, the workflow becomes a corridor of five glass gates that a small white agent light walks through, each gate leaves an artefact on a stepped rack (design doc, plan, ledger, commits), and the end card closes over the darkened corridor.

## What is in this folder

| Committed (the source) | Built by the commands below (gitignored) |
|---|---|
| `briefing.md`: header, verified facts with file and line references at the pinned commit, guardrails, colour key, recurring objects, segment table | `repo/`: `meta.json`, `README.md`, `tree.txt`, `files.json` and `src/`, a shallow clone pinned to the commit (data only: nothing in it is run) |
| `narration.md`: the script, one `## segment` per heading, and `video.json`: frame, style and source | |
| `prompts/`: one brief per author pair (hook + problem, idea + inside, use + verdict) | `audio/`: one WAV per segment and `timings.json` |
| `scenes/`: one scene per segment, plus `_data.js` (verbatim excerpts, positions, colours), `_set.js` (the shared glass set), `_inside-parts.js` and `_verdict-parts.js` | `review/`: stills and contact sheets |
| `meta.pinned.json`: the GitHub metadata as read on the check date (`frame new` copies it over `repo/meta.json`, so the cards match the narration), 2026-11-26 | `render/` and `out/`: segment videos and the finished `out/superpowers.mp4` |

## Rebuild it

From the repo root, after `./install.sh` (`new` also needs an authenticated `gh` CLI):

```sh
bin/frame doctor
bin/frame new https://github.com/obra/superpowers examples/superpowers --ref 22f0b463e7a5e579904dd6211a520321035526f7 --style glass
bin/frame audio examples/superpowers
bin/frame stills examples/superpowers hook          # look at examples/superpowers/review/hook/contact.png
bin/frame preview examples/superpowers inside       # optional: live preview with sound
bin/frame render examples/superpowers all
bin/frame assemble examples/superpowers             # → examples/superpowers/out/superpowers.mp4
```

Use exactly this commit. Every path and line number in `briefing.md` and `scenes/_data.js` is at `22f0b46`, and the hook segment reads line 2 of `hooks/session-start` from the pinned clone while it renders.

Why `meta.pinned.json`: `new` writes today's GitHub numbers into `repo/meta.json`, and two things on screen read that file at render time: the repo card in the hook (description, stars, licence, language, "as of" date) and the end card (stars, check date, commit). The narration says "more than three hundred and twenty-seven thousand stars, as of November twenty-sixth, twenty twenty-six". `new` copies the snapshot back over `repo/meta.json` after fetching, so picture and voice stay in step.

## Credit and licence

The repository: [obra/superpowers](https://github.com/obra/superpowers), built by Jesse Vincent and the rest of the folks at Prime Radiant (its README's words). MIT licence, "Copyright (c) 2025 Jesse Vincent". The video quotes short excerpts of its README and skill files, each with a path and line tag, and shows its file and skill names in our own type. No logos, icons or images from the repository appear.

The files in this folder (briefing, narration, prompts, scenes) are part of Frame everything and MIT-licensed like the rest of the repo. The excerpts quoted in `briefing.md` and `scenes/_data.js` come from `obra/superpowers` at `22f0b46` and stay under its MIT licence and copyright notice. If you publish a render, credit the repository (owner/name, URL, licence, commit) in the description, as the end card does on screen.
