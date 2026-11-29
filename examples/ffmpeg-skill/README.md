# Example: ffmpeg-skill

The reference video for the **phosphor** style: [`kajisho5/ffmpeg-skill`](https://github.com/kajisho5/ffmpeg-skill), an Agent Skill and MCP server that gives a coding agent 42 typed command-line tools over a local FFmpeg, each measuring its own output (MIT, pinned at commit `e918123`, version 4.20.2). Six segments, about 4:27, voice `am_fenrir`. Everything happens on one amber CRT in a dark room: raw `ffmpeg` is dim, half-remembered text, the skill's tools are bright, boxed and ticked. The hook powers the tube on and prints the name in block letters, the idea builds the wall of 42 tools and the probe → edit → check → verify ring, the inside traces one flag through argparse, the contract and the MCP tool list, and the room only shows itself at four deliberate moments.

## What is in this folder

| Committed (the source) | Built by the commands below (gitignored) |
|---|---|
| `briefing.md`: header, verified facts with file and line references at the pinned commit, install and security findings, guardrails, tone key, recurring objects, segment table | `repo/`: `meta.json`, `README.md`, `tree.txt`, `files.json` and `src/`, a shallow clone pinned to the commit (data only: nothing in it is run) |
| `narration.md`: the script, one `## segment` per heading, and `video.json`: frame, style and source | |
| `prompts/`: one brief per author pair (hook + problem, idea + inside, use + verdict) | `audio/`: one WAV per segment and `timings.json` |
| `scenes/`: one scene per segment, plus `_data.js` (verbatim excerpts, numbers, tube layout, camera keys) and the parts files `_01-hook-parts.js`, `_03-idea-parts.js`, `_05-use-parts.js` | `review/`: stills and contact sheets |
| | `render/` and `out/`: segment videos and the finished `out/ffmpeg-skill.mp4` |

## Rebuild it

From the repo root, after `./install.sh` (`new` also needs an authenticated `gh` CLI):

```sh
bin/frame doctor
bin/frame new https://github.com/kajisho5/ffmpeg-skill examples/ffmpeg-skill --ref e91812304d55e648da7f45342155b1faf2ea1e94 --style phosphor
bin/frame audio examples/ffmpeg-skill
bin/frame stills examples/ffmpeg-skill hook          # look at examples/ffmpeg-skill/review/hook/contact.png
bin/frame preview examples/ffmpeg-skill inside       # optional: live preview with sound
bin/frame render examples/ffmpeg-skill all
bin/frame assemble examples/ffmpeg-skill             # → examples/ffmpeg-skill/out/ffmpeg-skill.mp4
```

Use exactly this commit: every path and line number in `briefing.md` and `scenes/_data.js` is at `e918123`. The scenes read nothing from `repo/` while they render. The stars ("almost twelve thousand", 11,794 as of 27 Nov 2026, with 3,229 of them that week), the release count and the end card all come from `scenes/_data.js`, so a fresh `new` doesn't change the picture. `new` is still the first step: it lays out the folder as a git video, and the clone is what the briefing's references point at.

## Credit and licence

The repository: [kajisho5/ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill), by kajisho5. MIT licence, "Copyright (c) 2026 kajisho5". FFmpeg is not part of the repository and keeps its own licence. The video quotes short excerpts of its README, `SKILL.md` and code, each with a path and line tag. The block-letter banner is our own typography. No logos, demo GIFs or site media from the project, FFmpeg or any agent vendor appear.

The files in this folder (briefing, narration, prompts, scenes) are part of Frame everything and MIT-licensed like the rest of the repo. The excerpts quoted in `briefing.md` and `scenes/_data.js` come from `kajisho5/ffmpeg-skill` at `e918123` and stay under its MIT licence and copyright notice. If you publish a render, credit the repository (owner/name, URL, licence, commit) in the description, as the end card does on screen.
