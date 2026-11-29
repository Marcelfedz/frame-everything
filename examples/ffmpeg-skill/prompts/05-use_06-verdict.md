# Prompt — kajisho5/ffmpeg-skill · segments 05-use and 06-verdict

You write `scenes/05-use.js` and `scenes/06-verdict.js`. **Style: phosphor.** Read first: `frames/git/scene-author.md`, `briefing.md` (facts, guardrails, tone key, recurring objects, §5 install/security), `narration.md`, `scenes/_data.js` (import `{ D }` from `./_data.js`), and `frames/git/styles/phosphor.md` (kit API). Build with `engine/styles/phosphor.js` only; nothing from the glass kit. Time every beat from `T.cues(env)`; the times below are for orientation.

**Tone key** (amber, one hue, `D.tone`): `bright` = what the skill does or measured (the running command, ticks `[x]`, results, the narrated number) · `fg` = normal text and frames · `dim` = waiting commands, labels, beta tools, `unverified` items · `faint` = "example"/"e.g."/"schematic" tags, the discarded part of a crop · inverse ~0.7 s on the thing being named, then `bright`. Never a second hue.

**Kit habits:** one `T.tube({ phosphor: 'amber', size: 30 })` in `setup()`; `T.clear` first; tube transitions are top-down clears (0.25 s), no crossfades; commands type at 50–65 cps, output appears a line at a time (`T.lines`), block cursor after the last line; status bar on the last row (`left.length + right.length + 3 ≤ cols`); in room shots only `scale: 2` text reads; always `T.render(tube, { zoom: cam.zoom })`; room moves ~1.6 s `smooth` (`D.cam`).

---

## 05-use (53.4 s)

**Question:** What does using it look like?
**Answer:** One command installs it for every agent on your machine (and FFmpeg if missing); then you ask in plain words, the agent runs six tools, and you get a checked file and a five-line report.

### Narration timings

| # | start | sentence |
|---|---|---|
| 0 | 0.00 | Using it starts with one command. |
| 1 | 1.81 | npx ffmpeg-skill setup. |
| 2 | 4.12 | It copies the skill into the skills folder of every agent it finds: Claude Code, Cursor or Codex. |
| 3 | 10.26 | If FFmpeg is missing, it prints the install command for your package manager, and runs it. |
| 4 | 16.00 | Then it checks your machine with doctor. |
| 5 | 17.76 | You'll need Node to install it, and Python 3.10 or newer to run it. |
| 6 | 22.24 | After that, you just talk. |
| 7 | 23.66 | Here's the README's own example. |
| 8 | 25.37 | Take interview.mp4, keep two stretches, and make it a sixty-second Reel. |
| 9 | 30.25 | The agent probes the file, cuts both segments, and crops to 9:16. |
| 10 | 34.64 | It exports with the Reels preset, checks the file against Reels limits, and renders a contact sheet. |
| 11 | 40.07 | Then it reports in five short lines: what it made, the steps, the check, what it looked at, and any notes. |
| 12 | 45.93 | One warning. |
| 13 | 46.89 | That crop keeps the centre and throws away most of the width. |
| 14 | 50.21 | Nothing tracks faces, so your agent picks the spot, or you do. |

Useful words: `npx` 1.81 · `setup` 3.31 · `copies` 4.30 · `claude` 8.24 · `cursor` 9.03 · `codex` 9.63 · `missing` 11.05 · `package` 13.98 · `runs` 15.26 · `doctor` 17.25 · `node` 18.48 · `310` 20.33 · `talk` 23.19 · `example` 24.76 · `take` 25.37 · `reel` 29.67 · `probes` 30.87 · `cuts` 31.93 · `crops` 33.44 · `exports` 34.79 · `checks` 36.40 · `renders` 38.58 · `made` 42.36 · `steps` 42.87 · `check` 43.43 · `looked` 44.20 · `notes` 45.16 · `warning` 46.16 · `throws` 48.45 · `width` 49.66 · `faces` 50.98 · `picks` 52.05.

### Beats

1. **0 → c.s(1).** Zoom 1. First frame: the tube mid top-down clear (inside's last screen going away), ending at ~0.3 s on an empty `$ ` prompt at row 1 with a blinking cursor. Status: left `README.md:137-140`, right `D.src('bin/install.js')`.
2. **c.s(1) the command.** `D.install.setup` (`npx ffmpeg-skill setup`) types `bright` at ~50 cps from `c.word('npx')`; on `c.word('setup')` the whole command goes inverse ~0.7 s (Enter), then `bright`.
3. **c.s(2) what it copies.** Output lines, a line at a time: `installed Claude Code: ~/.claude/skills/ffmpeg-skill` on `c.word('claude')`, then Cursor on `c.word('cursor')` and Codex on `c.word('codex')` (`D.install.targets`, format `bin/install.js:404`). Before the first one lands (c.s(2) → `claude`) a `dim` line `looking for ~/.claude ~/.cursor ~/.codex ~/.agents` keeps the screen moving. `faint` tag on the block: `example output · depends on what is installed`.
4. **c.s(3) FFmpeg.** On `c.word('missing')` the terminal prints `D.install.runningLine('brew install ffmpeg-full')` (`dim`, `faint` "example: macOS"). Two boxes draw across the bottom (rows 12–17; the terminal keeps rows 1–10): left (cols 0–56) `setup installs FFmpeg with`, listing `D.install.ffmpeg` on `c.word('package')` (OS `dim`, command `bright`) and `D.install.noFfmpeg` `dim`; right (cols 59–92) `what it touches`, the four `D.install.touches` lines (`fg`). Status left `bin/install.js:188-223 · SECURITY.md`.
5. **c.s(4) doctor.** On `c.word('doctor')` a two-line `doctor` block prints in the terminal: the five `D.install.doctorExamples` names, each followed by a state from `D.install.doctorStates` (mostly `available`, one `missing` in `dim`), `faint` "example". Keep the terminal inside rows 1–10.
6. **c.s(5) requirements.** The terminal prints `D.install.done` (verbatim, `fg`). Under the bottom boxes, row 18: `Node 16+ (installer only) · Python 3.10+ · FFmpeg 6.1+` (`D.readme.requirements`), where `Node 16+` lights `bright` on `c.word('node')` and `Python 3.10+` on `c.word('310')`. Status left `README.md:855-859`.
7. **c.s(6) "you just talk" — the room (striking shot).** The camera pulls back to `D.cam.wide` over 1.6 s while the screen clears to a `> ` chat prompt. On c.s(8) the request types in **double size** (`scale: 2`, `bright`), three lines `D.layout.use.request2` on rows 6, 8, 10, paced so it finishes near `c.word('reel')`. The keyboard glows a little brighter while it types (`T.room` `glow`), as if you were typing it. `faint` (texture at this zoom) under it: `README.md:167`.
8. **c.s(9) back in: the pipeline.** The camera pushes in to `D.cam.inside` (1.6 s). The screen shows a box titled `agent` (`D.layout.use.pipeline`) with the six `D.readme.agentRuns` as `[ ] ` + command, `dim`, waiting. Each runs on its `cue` word: the line goes inverse ~0.7 s, then `bright`, and its box ticks `[x]` 0.5 s later. On `c.word('crops')` the small crop diagram draws on the right (`D.layout.crop.small`, screen px): a 16:9 frame (`fg`), the centred 9:16 window (`bright` outline, width `D.layout.crop.windowFrac` of the frame), the sides filling with `faint ░`; under it `1920×1080 → 608×1080 → 1080×1920` (`D.numbers.cropKept`). After `look.py` ticks, a `bright` line under the list: `→ ` + `D.readme.result` ("final.mp4: 60.00 s, 1080×1920, 30 fps, AAC stereo"). Status left `README.md:167-169,560`.
9. **c.s(11) the report.** Top-down clear. Box `report` (`D.layout.use.report`) with `faint` `SKILL.md's own example of the format`. The five `D.skill.report` lines appear one at a time on `D.skill.reportCues` (`made`, `steps`, `check`, `looked`, `notes`), each label (`Done:`, `Steps:`, `Check:`, `Look:`, `Notes:`) inverse ~0.7 s as it lands, then `bright`, the rest `fg`. The `Steps:` line is 108 characters: wrap it once with a 7-space hanging indent. Status left `SKILL.md:87-91`.
10. **c.s(12) "One warning."** Top-down clear. The big crop diagram (`D.layout.crop.big`): the 16:9 frame and its centred window (inverse outline for ~0.7 s, then `bright`). On `c.word('throws')` the two sides fill with `faint ░` from the outside in; row 17.5, `bright`: `D.readme.cropWarn` ("Cropping 16:9 to 9:16 discards 70 % of the width."). Status left `README.md:465`.
11. **c.s(14) no tracking.** On `c.word('faces')` a `dim` line above the frame (row 1): `nothing follows a face or a subject · --crop-x / --crop-y move the window` (from `D.readme.noTracking`). On `c.word('picks')` the window slides left by about 20 % of the frame width (`T.ease.inOut`, 0.8 s), the `░` areas re-flowing with it, and a `faint` "example: --crop-x" appears over it. Last frame: the window off-centre.

**Labels:** "example output" on the installer lines; "example" on the brew line, the doctor block and the crop move. The install command, the request, the six commands, the result line and the report lines are real.

---

## 06-verdict (46.3 s)

**Question:** What do I get, what does it cost, when not to use it?
**Answer:** You get edits made by typed tools and reported from measured numbers; you pay about 18,000 tokens of context over MCP and take on a three-month-old tool with only 12 stable tools; it measures, you and your agent judge.

### Narration timings

| # | start | sentence |
|---|---|---|
| 0 | 0.00 | So what do you get? |
| 1 | 1.15 | An agent that edits video through tools it can't easily misuse, and reports built from measured numbers. |
| 2 | 7.44 | What does it cost? |
| 3 | 8.47 | Over MCP, the twelve default tools take roughly eighteen thousand tokens of context, by the README's own estimate. |
| 4 | 15.94 | Those twelve are also the only ones promised stable. |
| 5 | 18.76 | The other thirty are beta. |
| 6 | 20.20 | And it's under three months old, shipping new versions more than once a day, so pin one. |
| 7 | 24.88 | It measures, it doesn't judge. |
| 8 | 26.40 | Whether a cut works, or a caption reads well, is still up to you and your agent. |
| 9 | 30.61 | On a Mac, install the full FFmpeg build: the plain one lacks the caption filters. |
| 10 | 35.93 | The skill is MIT licensed, and FFmpeg keeps its own licence. |
| 11 | 40.61 | If you already let your agent touch video, this is a careful way to do it. |
| — | 44.35–46.3 | (pause 2) |

Useful words: `misuse` 4.28 · `measured` 6.02 · `cost` 8.01 · `twelve` 9.41 · `eighteen` 11.54 · `tokens` 12.67 · `estimate` 15.12 · `stable` 18.16 · `thirty` 19.22 · `beta` 19.73 · `months` 21.21 · `versions` 22.41 · `day` 23.65 · `pin` 24.04 · `judge` 25.90 · `cut` 26.89 · `caption` 27.68 · `mac` 30.92 · `full` 31.98 · `filters` 35.17 · `mit` 36.84 · `licence` 39.57 · `careful` 43.25.

### Beats

1. **0 → c.s(1).** First frame = use's last frame (big crop diagram, window off-centre). At c.s(0) + 0.2 s a top-down clear. Status: left `README.md:9`, right `D.src()`.
2. **c.s(1) what you get.** Row 3, `scale: 2`, `bright`: `measured, not assumed` (our caption) typed ~30 cps; on `c.word('measured')` it goes inverse ~0.7 s. Row 7, `fg`: `D.readme.sub` (README.md:9, wraps to two lines) prints a line at a time. Under it, a miniature of the five report labels `Done: Steps: Check: Look: Notes:` in `dim` on one line, as a reminder of what the agent hands back.
3. **c.s(2) "What does it cost?" — the striking shot, the context bars.** Top-down clear. Row 1: `tools/list over MCP` `bright` + `dim` `measured response size · rough tokens at 4 bytes per token`. Three rows (4, 6, 8; `D.layout.verdict`): label (cols 0–33, from `D.readme.mcpTable`), a `T.bar` 50 cells wide with `frac = kB / 190.9`, then `24.0 kB · ~6,000 tokens` style text. The bars fill one after another from c.s(3) (0.3 s each). On `c.word('eighteen')` the `default 12` row goes inverse ~0.7 s, then stays `bright`; the other two rows settle to `dim`. `faint` under them: `self-reported · depends on the client and tokenizer`. Status left `README.md:431-438`.
4. **c.s(4) stable vs beta.** Row 12: a strip of 42 cells in `D.toolList` order, each `█` (`bright`) for the 12 core tools and `░` (`dim`) for the 30 others, drawn left to right from c.s(4). `12 stable` prints `bright` to its right on `c.word('stable')`; `30 beta` `dim` on `c.word('beta')`. Status left `README.md:392`.
5. **c.s(6) young and fast.** Row 15: a timeline (`T.rule`, cols 4 → 88) with `2026-09-03` at the left end and `2026-11-27 · v4.20.2` at the right. From `c.word('versions')` to `c.word('day')`, 271 thin tick marks rain onto it left to right (draw them as short vector lines at px positions, ~3 per cell: dense, like a barcode filling in); `dim` under it: `271 tagged versions · GitHub API · 27 Nov 2026`. On `c.word('pin')` row 17: `$ npx ffmpeg-skill@4.20.2` types `bright` with `faint` `e.g. · README.md:853,865`.
6. **c.s(7) "It measures, it doesn't judge."** Top-down clear. Box `unverified` (cols 10–82, rows 2–10) lists `D.code.unverified` as `tool  property` rows, `dim`. On `c.word('cut')` the `cut  picture_content` row goes inverse ~0.7 s; on `c.word('caption')` (first) the `caption  rendered_placement, legibility` row does the same; both then `bright`. Row 12, `bright`: `D.skill.decides` ("It executes an edit; it does not decide one."). Status left `scripts/_common/emit.py:630-645 · SKILL.md:66`.
7. **c.s(9) the Mac note.** Row 14.5: `$ brew install ffmpeg-full` (`bright`), and `dim` beside or under it: `the plain ffmpeg formula lacks subtitles, drawtext, zscale` (README.md:816). Status left `README.md:816`.
8. **c.s(10) licence.** Row 16.5: `MIT` (`bright`) `· FFmpeg has its own license` (`dim`, README.md:917). Status left `LICENSE · README.md:917`.
9. **c.s(11) the end card.** Top-down clear. `T.endCard(tube, D.meta, { p: T.ep(t, c.s(11) + 0.2, 2.2, T.ease.linear), t })`: the name in block letters, owner/name, URL, `MIT · ★ 11,794 as of 27 Nov 2026 · commit e918123`, "explained by gitframe", typed, cursor blinking. It must sit fully readable at zoom 1 for at least 2.5 s (roughly 42.6 → 45.2).
10. **Last ~1.6 s — the room (C).** The camera pulls back to `D.cam.half` (1.6 s, `smooth`) so the video ends on the monitor glowing on its desk, the block-letter name still legible. `T.finish` fades out.

**Labels:** "e.g." on the pinned version; "self-reported" on the token bars; the caption "measured, not assumed" is ours (no source tag needed).

---

## Hand-overs

- **inside → use (in):** inside ends at zoom 1 on runner box, JSON, unverified list and contact sheet. Open on that screen clearing top-down to `$ `; you don't need to redraw it exactly, the fade through black covers the first 0.35 s.
- **use → verdict (yours):** use ends on the big crop diagram with the window moved; verdict opens on it and clears.
- **verdict out:** the end card, then the room.

## Guardrails

- Token figures are the README's own measurement and rule of thumb: keep "self-reported" and "rough" on screen. Don't present 18,000 as exact.
- "More than once a day" rests on 271 tags in 85 days (our count, GitHub API, 27 Nov 2026). Show the count and its date; don't write "daily releases guaranteed" or similar.
- The pinned version on screen is `e.g.`: the README's own example pins 4.1.3 (README.md:853).
- Installer output depends on the machine: "example output". The three install targets and the three FFmpeg commands are real (bin/install.js).
- The crop move is an example of `--crop-x`; nothing in the skill tracks a subject. Don't draw a face or a person in the frame: keep it abstract (block patterns).
- `setup` can run `sudo apt-get` on Linux: if you show it, show it as printed text, not as something hidden.
- No logos of FFmpeg, Homebrew, npm, Claude, Cursor or Codex; names in text only. No second hue. No flicker.
