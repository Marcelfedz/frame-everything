# Example: browser-use

The reference video for the **crew** style: [`browser-use/browser-use`](https://github.com/browser-use/browser-use), an open-source Python library in which a model drives a real browser by writing Python (MIT, pinned at commit `456ff15`, package version 1.0.9). Six segments, about 4:25, voice `am_puck`. Small clay agents work a cream set as a workshop loop: the model stands on its pedestal and writes cell cards, the REPL worker runs them on its bench, a clay cord printed `CDP` carries them to a big browser window and brings the output back. The example page peels into its accessibility-tree lines in `inside`, the browser's platform turns out to be Browser Use Cloud in `use`, and `verdict` walks through the costs, telemetry, real logins and prompt injection.

## What is in this folder

| Committed (the source) | Built by the commands below (gitignored) |
|---|---|
| `briefing.md`: header, verified facts with file and line references at the pinned commit, guardrails, crew and colour key, recurring objects, segment table | `repo/`: `meta.json`, `README.md`, `tree.txt`, `files.json` and `src/`, a shallow clone pinned to the commit (data only: nothing in it is run) |
| `narration.md`: the script, one `## segment` per heading, and `video.json`: frame, style and source | |
| `prompts/`: one brief per author pair (hook + problem, idea + inside, use + verdict) | `audio/`: one WAV per segment and `timings.json` |
| `scenes/`: one scene per segment, plus `_data.js` (verbatim excerpts, numbers, positions, example material), `_crew-set.js` (the shared set and cast), `_inside-parts.js` and `_use-parts.js` | `review/`: stills and contact sheets |
| | `render/` and `out/`: segment videos and the finished `out/browser-use.mp4` |

## Rebuild it

From the repo root, after `./install.sh` (`new` also needs an authenticated `gh` CLI):

```sh
bin/frame doctor
bin/frame new https://github.com/browser-use/browser-use examples/browser-use --ref 456ff150afb8fd09fc32db1a0d4d64bd85c505cd --style crew
bin/frame audio examples/browser-use
bin/frame stills examples/browser-use hook          # look at examples/browser-use/review/hook/contact.png
bin/frame preview examples/browser-use inside       # optional: live preview with sound
bin/frame render examples/browser-use all
bin/frame assemble examples/browser-use             # → examples/browser-use/out/browser-use.mp4
```

Use exactly this commit: every path and line number in `briefing.md` and `scenes/_data.js` is at `456ff15`. The scenes read nothing from `repo/` while they render. Every string and number on screen, the stars and the end card included, comes from `scenes/_data.js`, dated 2026-11-28, so a fresh `new` doesn't change the picture. `new` is still the first step: it lays out the folder as a git video, and the clone is what the briefing's references point at.

On the Mac where this was built, rendering took from under a minute to a little over two minutes per segment.

## Credit and licence

The repository: [browser-use/browser-use](https://github.com/browser-use/browser-use), by the Browser Use project and its contributors. MIT licence; the copyright notice is in the repository's `LICENSE`. The licence covers the library and CLI. Browser Use Cloud is a separate hosted product and is not covered. The video quotes short excerpts of its README, migration guide and code, each with a path and line tag. It shows no logos, badges, README images or benchmark chart, and every web page in it is a generic clay page on `example.com`.

The files in this folder (briefing, narration, prompts, scenes) are part of Frame everything and MIT-licensed like the rest of the repo. The excerpts quoted in `briefing.md` and `scenes/_data.js` come from `browser-use/browser-use` at `456ff15` and stay under its MIT licence and copyright notice. If you publish a render, credit the repository (owner/name, URL, licence, commit) in the description, as the end card does on screen.
