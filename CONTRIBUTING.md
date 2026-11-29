# Contributing

There are five ways to help: send a video, improve the kit, improve the docs, propose a style, or propose a frame. In every case the bar is the same. Every claim traces back to the source (the paper's pages, or the repository at its pinned commit), every segment has been looked at frame by frame, and nothing is committed that the source's licence doesn't allow.

Plain, direct English everywhere: no hype words, no emojis.

## Send a video

A contributed video is a folder in `examples/<slug>/` with its source parts only:

```
examples/<slug>/
├── README.md         the source, its licence, and the commands to rebuild the video
├── video.json        frame, slug, source, style (as `bin/frame new` wrote it)
├── briefing.md       header, rights, verified facts, guardrails, segment table
├── narration.md
├── prompts/
├── scenes/           NN-seg.js per segment, plus _data.js (and any shared helpers such as _set.js)
└── meta.pinned.json  repos only, optional: repo/meta.json as read on the check date
```

Model the README on an existing example: `examples/react/README.md` for a paper, `examples/superpowers/README.md` for a repo.

**Never commit** build output: for a paper, the PDF, page images and `words.json` (`paper/`); for a repo, the snapshot (`repo/`); for both, audio, review stills and renders. `paper/`, `repo/`, `audio/`, `review/`, `render/` and `out/` are gitignored in `examples/*/`, so `git status` should show only the files above. Anyone can rebuild them from the commands in your folder's README.

How to get there:

1. Make the video in `papers/<slug>/` or `repos/<slug>/` as usual (`/frame <url>`, or the frame's playbook by hand).
2. Copy the source parts into `examples/<slug>/`, and write its `README.md`.
3. Check the imports: the kit root-absolute (`/engine/folio.js`, `/engine/gitkit.js`, `/engine/styles/crew.js`), the video's own files relative (`./_data.js`). If a scene imports `/papers/<slug>/…` or `/repos/<slug>/…`, change it.
4. Rebuild from the copy to prove it works: prepare the source into `examples/<slug>/` (the README's commands), run `bin/frame audio examples/<slug>`, then take stills of every segment.

**In the pull request description**, include:

- the source (paper: title, authors, version, URL; repo: owner/name, URL, pinned commit) and its licence;
- the frame, the style, the total duration and the segment list;
- a contact sheet for every segment, attached to the description, not committed;
- optionally, a link to the rendered video hosted somewhere else;
- anything you could not verify.

### Paper videos

Three examples show what a finished folder looks like: `examples/react/`, `examples/llama/` and `examples/chain-of-thought/`. The last two also show the full-mode shape (paired prompt files, an author-pair table in the briefing) and the `PAGES` switch with `standIn` redraws.

**Which papers.** Only papers whose licence allows showing the pages publicly, which in practice means CC BY or CC0. Name the licence and where you checked it in the briefing. For any other paper, the video can still be contributed with `PAGES = false` in every scene (stand-in pages and redrawn figures), but it has to look complete that way. The LLaMA and Chain-of-Thought scenes show how the redraws are wired (`standIn(page, { blank, draw })`). Third-party figures inside an open paper ("reprinted with permission") never appear. See the Rights section of `frames/paper/playbook.md`.

**The bar for a paper video:**

- Facts sourced: every claim on screen and in the narration is in the briefing's facts table, with a page, section, table or figure, or a URL for anything outside the paper. Inconsistencies inside the paper are noted in the guardrails, not resolved by guessing.
- Quotes are highlighted on the real page in sync with the voice, never retyped.
- Stills reviewed: every segment passes the checklist in `frames/paper/playbook.md`, step 7.
- The source stamp is on whenever paper content is, and the end card carries the full citation and licence.
- The house rules in `frames/paper/style.md` hold: no coloured edge stripes on cards, no numbered pill badges, no emojis, no logos in our diagrams, nothing gamey.
- No hype in the narration, and self-reported results are framed as "the authors report".

### Repo videos

Four examples show a finished folder, one per style: `examples/superpowers/` (glass), `examples/browser-use/` (crew), `examples/minimind/` (blueprint) and `examples/ffmpeg-skill/` (phosphor).

**Which repositories.** Public ones only (repo prep refuses private repositories). Follow the Rights and claims section of `frames/git/playbook.md`: short excerpts with the source tag, no project logos, banners or README screenshots as images, no third-party brand logos, self-reported claims attributed with their conditions, copyleft explained in the verdict, and the dual-use limits for security tooling. The README of your example pins the commit (`--ref <sha>`), so the rebuild shows the same files. When scenes read `repo/meta.json` at render time (a repo card, the end card's star count), commit that file as `meta.pinned.json`, so a rebuild shows the numbers and the check date the narration says; `examples/superpowers/README.md` explains how.

**The bar for a repo video:**

- Facts sourced: every claim is in the briefing's facts table with `path:line` at the pinned commit, a README section, `meta.json` or a URL. Self-reported numbers are attributed and keep their conditions; star counts carry their date.
- Real material: every file name, code line, command and README sentence on screen is quoted exactly; invented sessions and sample projects are labelled "example".
- Stills reviewed: every segment passes the review list in `frames/git/playbook.md`, step 7.
- The source tag is on whenever repo content is, and the end card carries the repo URL, licence, commit and check date.
- One style throughout, and the rules in `frames/git/styles/README.md` hold.
- No hype in the narration.

## Improve the kit

The engine is `engine/` and `bin/frame`. Shared by both frames: the renderer (`render.mjs`, `frame.html`, `runtime.js`), the audio script (`audio.py`) and the assembler (`assemble.mjs`). Per frame: `folio.js`, `b1b.js` and `paper_prep.py` for papers; `gitkit.js`, `gitui.js`, `styles/*.js` and `repo_prep.py` for repos.

- **Keep it backward compatible.** Existing scenes must render unchanged. Before and after your change, take the same stills of the examples that use what you touched, and compare them. For the shared engine or folio: `bin/frame stills examples/react cover --at 5,20,30`, and the same for `examples/llama` (A4 pages) and `examples/chain-of-thought`. For a git kit: the example of that style, for instance `bin/frame stills examples/superpowers hook --at 2,8,15`. Each call replaces `review/<seg>/`, so copy the before stills somewhere else first.
- **Keep scenes pure.** Anything a scene calls must be a pure function of time and its inputs, with seeded randomness, because frames render out of order in parallel.
- **Keep dependencies small.** The engine depends on Playwright, MathJax and three.js on the Node side, and on kokoro-onnx, numpy and soundfile on the Python side. A new dependency needs a strong reason.
- **Document what you add.** Every new export gets a doc comment with its signature, and a line in the kit reference of its style guide (`frames/paper/style.md`, `frames/git/style.md` or `frames/git/styles/<name>.md`).
- **Good first candidates** are helpers that scene authors keep writing inside their scenes. They list them as "kit candidates" in their reports.

## Improve the docs

`frames/` and `docs/` are the source of truth for the procedure. `CLAUDE.md`, `AGENTS.md` and the files in `.claude/` are thin adapters that point at them. A rule that lives only in an adapter is a bug: put it in `frames/` or `docs/` and point at it from the adapter.

Gotchas are the most useful contribution. If something cost you an hour, add it to the gotchas of the style guide it belongs to, with the fix.

## Propose a style

A style is a new look inside a frame. It keeps the frame's principle: everything on screen traces back to the source.

- **Git frame:** follow "Adding a style" in `frames/git/styles/README.md`: a lab first (kit, guide, a short three-shot scene and its contact sheet), then review, then a whole video.
- **Paper frame:** folio is the one style today. A new one (a dark desk, a different way of standing figures up) follows the same shape: open an issue first, build a lab on one CC BY paper, write its guide in the shape of `frames/paper/style.md` (canvas and palette, type, devices, motion, house rules, gotchas), keep its kit code in its own file under `engine/` so folio scenes are untouched, and add it to `frames/paper/frame.json`.

A style is accepted once a whole video has been made in it and has met the bar above.

## Propose a frame

A frame is a new kind of source (datasets, standards, talks…). `docs/frames.md` lists what one takes: a story arc and rights rules, a prep script, a kit, `frame.json`, the briefs, the agent packaging and one complete example. Open an issue first with the story arc and the rights rules: they decide whether the frame can work.

## Licence

Contributions are under the repo's [MIT licence](LICENSE). The papers and repositories shown in videos keep their own licences; your briefing records which one applies.
