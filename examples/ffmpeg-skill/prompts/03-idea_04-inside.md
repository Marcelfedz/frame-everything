# Prompt — kajisho5/ffmpeg-skill · segments 03-idea and 04-inside

You write `scenes/03-idea.js` and `scenes/04-inside.js`. **Style: phosphor.** Read first: `frames/git/scene-author.md`, `briefing.md` (facts, guardrails, tone key, recurring objects), `narration.md`, `scenes/_data.js` (import `{ D }` from `./_data.js`), and `frames/git/styles/phosphor.md` (kit API). Build with `engine/styles/phosphor.js` only; nothing from the glass kit. Time every beat from `T.cues(env)`; the times below are for orientation.

**Tone key** (amber, one hue, `D.tone`): `bright` = what the skill does or measured (the tool that runs, `verified`, ticks, payoff lines) · `fg` = normal text and frames · `dim` = raw ffmpeg, labels, `unverified` items, the 30 beta tools · `faint` = "example"/"derived"/"schematic" tags · inverse ~0.7 s on the thing being named, then `bright`. Never a second hue.

**Kit habits:** one `T.tube({ phosphor: 'amber', size: 30 })` in `setup()`; `T.clear` first; tube transitions are top-down clears (0.25 s), no crossfades; diagrams are `T.box` / `T.arrow` / `T.path` that draw themselves (`p`); output appears a line at a time (`T.lines`), commands type at 50–65 cps; status bar last row (`left.length + right.length + 3 ≤ cols`); box text runs from `c0 + 2` to `c1 - 2`; keep labels a row clear of frames (titles knock out their cells, other text does not). These two segments stay inside the tube except idea's opening push-in.

---

## 03-idea (31.7 s)

**Question:** What is the one idea behind it?
**Answer:** Don't let the agent write FFmpeg: give it one typed tool per job, have every tool measure its own promise, and run the same probe-edit-check-verify loop every time.

### Narration timings

| # | start | sentence |
|---|---|---|
| 0 | 0.00 | The idea is simple. |
| 1 | 1.27 | Don't let the agent write FFmpeg at all. |
| 2 | 3.81 | Give it one typed tool per job, with named options, like aspect 9:16 and fit crop. |
| 3 | 9.56 | The tool builds the real command, and it never takes a raw filter string from the agent. |
| 4 | 14.62 | Then every tool measures its own promise after it runs. |
| 5 | 17.66 | The loudness tool measures the loudness again. |
| 6 | 19.89 | The cut tool reports how far a cut snapped to a keyframe. |
| 7 | 23.00 | That's why there are forty-two of them, instead of one giant tool with a mode for everything. |
| 8 | 28.11 | Probe first, edit, check, verify. |
| 9 | 30.07 | Every job runs the same loop. |

Useful words: `write` 2.41 · `all` 3.33 · `typed` 4.62 · `named` 6.29 · `aspect` 7.62 · `916` 8.09 · `fit` 8.69 · `crop` 8.96 · `builds` 10.03 · `command` 10.87 · `never` 11.70 · `raw` 12.44 · `filter` 12.65 · `measures` 15.43 · `promise` 16.29 · `loudness` 17.83 · `again` 19.39 · `cut` 20.09 · `snapped` 21.65 · `keyframe` 22.30 · `fortytwo` 24.10 · `everything` 27.28 · `probe` 28.11 · `edit` 28.78 · `check` 29.09 · `verify` 29.46 · `loop` 31.36.

### Beats

1. **0 → ~1.6 s, out of the room.** First frame = problem's last frame: the room at `D.cam.half`, the screen showing only `D.layout.handoverLine` ("exit 0 is not a check", `scale: 2`, row 8). The camera pushes in to `D.cam.inside` over `D.cam.move` (1.6 s, `smooth`); at ~0.5 s the line clears top-down.
2. **c.s(1) "Don't let the agent write FFmpeg at all."** `D.example.rawCommand` types fast (~80 cps, `dim`, wrapped over rows 1–2, `D.layout.idea.rawRows`) on `c.word('write')`; on `c.word('all')` a `bright` `T.rule` strikes through both rows (0.3 s), then the command fades to `faint` (one tone step, not a crossfade). Tag `faint` "example" at its right.
3. **c.s(2) "one typed tool per job".** Row 4: `$ ` + `D.example.typedCommand` (`fit.py in.mp4 --aspect 9:16 --width 1080 --fit crop`, real: SKILL.md:124) types `bright` at ~55 cps from `c.word('typed')`. On `c.word('aspect')` `--aspect 9:16` goes inverse ~0.7 s; on `c.word('fit')` `--fit crop` does the same. Status: left `SKILL.md:124 · README.md:86`, right `D.src()`.
4. **c.s(3) "The tool builds the real command…".** A three-box flow draws itself (`D.layout.idea.flow`): `named options` (inside: `--aspect 9:16`, `--fit crop`) ──▶ `fit.py` ──▶ `ffmpeg argv` (inside: `a list`, `no shell`). Arrows draw on `c.word('builds')` and `c.word('command')`. Then on `c.word('raw')`: at row 12.5 a `dim` label `-vf "…"  raw filter string` with an arrow that runs toward the `fit.py` box and stops two cells short, where `refused` prints inverse, then `bright`. Row 14.5, `dim`: `D.readme.noShell` ("Nothing runs through a shell; no filter graph is accepted from the caller.", README.md:124).
5. **c.s(4) "every tool measures its own promise" — the striking shot, the wall of 42.** Top-down clear. Header at row 1.5: `42 tools · one per job` (`bright`). Then all 42 names from `D.toolList` cascade onto the grid in reading order (`D.layout.wall`: 6 columns × 7 rows, column width 15, row step 1.5), ~25 names a second, each typed in a few frames: the 12 core tools `bright`, the 30 others `dim`. A `faint` legend at row 14.5: `bright = 12 core (MCP default, stable) · dim = 30 beta`. It should feel like a terminal filling with tools in one breath.
6. **c.s(5) "The loudness tool measures the loudness again."** On `c.word('loudness')` the `loudness` cell goes inverse; a callout box draws across the bottom (rows 15.5–17.5) with `D.readme.loudnessPromise` ("loudness.py re-measures integrated loudness and true peak."), `bright`. Status left `README.md:499`.
7. **c.s(6) "The cut tool reports…".** `loudness` returns to `bright`; on `c.word('cut')` the `cut` cell goes inverse and the callout text is replaced (clear the box's inside, then type) by `D.readme.cutPromise` ("cut.py reports how far a cut snapped to a keyframe.").
8. **c.s(7) "That's why there are forty-two…".** On `c.word('fortytwo')` a brightness wave runs across all 42 cells left to right (each cell `bright` for ~0.3 s, staggered, then back to its tone); the callout now holds `D.readme.oneToolPerJob` (wraps to two lines).
9. **c.s(8) "Probe first, edit, check, verify."** Top-down clear. The loop ring (`D.layout.loop`): four boxes clockwise from top-left, each drawing on its word (`probe`, `edit`, `check`, `verify`) with its label inverse ~0.7 s as it lands, then `bright`; each arrow (`D.layout.loop.arrows`) draws right after its source box.
10. **c.s(9) "Every job runs the same loop."** A short bright dashed segment (or a block cursor) travels round the ring clockwise, one lap ≈ 2 s, and keeps going to the end. Row 17, `dim`: `D.readme.workflow` ("probe → edit losslessly where possible → check → verify"); status left `README.md:81`. Last frame: the ring with the packet moving.

**Labels:** "example" on the raw command only. The typed command is real.

---

## 04-inside (72.6 s)

**Question:** How does it actually work?
**Answer:** SKILL.md tells the agent what to do; each tool's argparse parser is captured to generate the contract, so the CLI, the schema and the MCP tool list cannot drift; every call runs ffmpeg without a shell on local files only and returns JSON with `verified` and an `unverified` list, plus a contact sheet for the agent to look at.

### Narration timings

| # | start | sentence |
|---|---|---|
| 0 | 0.00 | Let's open it up. |
| 1 | 1.15 | Your agent reads SKILL.md every session. |
| 2 | 3.87 | It holds the workflow, a table that maps plain requests to tools, and a fixed report format. |
| 3 | 9.35 | The tools live in the scripts folder: forty-two Python files, standard library only. |
| 4 | 14.28 | Each one declares its options with argparse, the usual Python way to build a command line. |
| 5 | 19.92 | Now the clever bit, which the author calls SPEC. |
| 6 | 22.34 | A function in the contract module imports every script and stops it right at parse args, so it can grab the live parser. |
| 7 | 28.90 | From that parser it writes each tool's input schema. |
| 8 | 31.60 | The MCP server builds its tool list from the same contract. |
| 9 | 35.25 | Add a flag to a script, and the schema and the MCP tools pick it up with no second edit. |
| 10 | 40.57 | If the docs fall behind, the build fails. |
| 11 | 42.92 | Now follow one call. |
| 12 | 44.24 | A shared runner turns the options into a list of arguments for FFmpeg, never a shell command, and lets it open local files only. |
| 13 | 52.43 | It refuses to overwrite an existing file unless you say so. |
| 14 | 56.16 | When FFmpeg finishes, the tool probes the file it wrote and returns JSON with a verified flag. |
| 15 | 62.34 | Next to it sits a list called unverified: what it could not measure, like whether the subject is still in frame. |
| 16 | 68.38 | For that, it renders a contact sheet, and your agent has to look with its own eyes. |

Useful words: `skillmd` 2.20 · `workflow` 4.61 · `table` 5.29 · `report` 8.30 · `scripts` 10.57 · `fortytwo` 11.46 · `standard` 12.80 · `argparse` 16.27 · `spec` 21.83 · `function` 22.44 · `imports` 24.12 · `stops` 25.44 · `parse` 26.38 · `grab` 27.54 · `schema` 31.02 · `mcp` 31.83 · `flag` 35.59 · `pick` 38.53 · `docs` 40.89 · `fails` 42.19 · `call` 43.72 · `runner` 44.80 · `list` (2nd) 46.76 · `shell` 49.16 · `local` 51.13 · `refuses` 52.61 · `existing` 54.02 · `finishes` 56.92 · `probes` 58.11 · `json` 60.44 · `verified` 61.19 · `unverified` 63.89 · `subject` 66.78 · `frame` 67.81 · `contact` 69.54 · `eyes` 72.34. Note `list`, `flag`, `file`, `open` occur more than once: use `c.word('list', 2)` for the argument list.

### Beats — A. the files (0 → 19.9 s)

1. **0 → c.s(1).** First frame = idea's last frame: the loop ring at `D.layout.loop` (draw it complete; the packet can sit anywhere). At c.s(0) + 0.3 s a top-down clear, then two panels draw: the tree (`D.layout.inside.tree`, cols 0–26, title `ffmpeg-skill`) and the file panel (`D.layout.inside.file`, cols 28–92). `D.tree` prints a line at a time. Status: left `the files that matter`, right `D.src()`.
2. **c.s(1) SKILL.md.** On `c.word('skillmd')` the tree line `├─ SKILL.md` goes inverse ~0.7 s, then stays `bright` while it is open; the file panel's title becomes `SKILL.md`. Inside, three sections that fit without scrolling:
   - on `c.word('workflow')`: `D.skill.workflowTitle` and the eight `D.skill.workflow` steps in two columns of four (rows 2.5–5.5);
   - on `c.word('table')`: `D.skill.tableTitle` and one row, `D.skill.rows.vertical` (`says` on one line, `→ does` under it, rows 7–9.5);
   - on `c.word('report')`: `D.skill.reportTitle` and the five labels only (`Done: …`, `Steps: …`, `Check: …`, `Look: …`, `Notes: …`, rows 11–16, `dim`, labels `bright`).
   Status left `SKILL.md:23,82,101`.
3. **c.s(3) the scripts folder.** `├─ scripts/` selected; on `c.word('fortytwo')` its note `42 tools` lights `bright`. The file panel clears and the real script names (`D.toolList`, as `fit.py`, `cut.py`, … ) cascade in four columns, a line at a time; on `c.word('standard')` a `bright` line at the panel's foot: `Python 3.10+ · standard library only` (README.md:252).
4. **c.s(4) argparse.** `│  ├─ fit.py` selected; the panel title becomes `scripts/fit.py` and `D.code.fitParser.lines` type (code `fg`, `--aspect` and `--fit` `bright` once typed). On `c.word('argparse')` `argparse.ArgumentParser` goes inverse ~0.7 s. Status left `scripts/fit.py:407-424 (trimmed)`.

### Beats — B. SPEC, the striking shot (19.9 → 42.9 s)

5. **c.s(5) "which the author calls SPEC".** Top-down clear of the whole tube. Row 1.5 (`D.layout.inside.spec.titleRow`): `D.readme.specName` ("SPEC (Self-Producing Execution Contract)") types `bright` on `c.word('spec')`.
6. **c.s(6) capture.** Box `scripts/*.py` (`spec.parser`) draws with `argparse parser` and two lines `--aspect`, `--fit`; box `_capture_parser()` (`spec.capture`) draws on `c.word('function')` with `imports the script` / `stops at parse_args()`. Arrow parser → capture on `c.word('imports')`. On `c.word('stops')` `parse_args()` goes inverse; on `c.word('grab')` a bright pulse runs back along the arrow (the parser being grabbed). Meanwhile the lower half (rows 11–18) shows the real code: `D.code.captureParser.lines` print a line at a time (fast), `raise _Captured(self)` and `return cap.parser` `bright`; status left `scripts/_contract.py:343-360 (trimmed)`.
7. **c.s(7) schema.** The code clears from the lower half. Box `input_schema` (`spec.schema`) draws with arrow capture → schema; inside: `aspect: string` and `fit: enum [pad, crop, blur]` with a `faint` "derived" tag (choices → enum, `scripts/_contract.py:379-389`).
8. **c.s(8) MCP.** Box `mcp/server.py · tools/list` (`spec.mcp`) draws with an arrow down from the schema; inside: `core 12 by default` and `D.code.serverDoc` ("this file is only the transport.", `dim`). Status left `mcp/server.py:9,52`.
9. **c.s(9) one flag, everywhere.** On `c.word('flag')` a new line `--example-flag` (`D.example.extraFlag`) types `bright` inside the parser box, with a `faint` "example". On `c.word('pick')` a bright pulse runs parser → capture → schema → mcp (≈0.25 s per arrow) and `example_flag` appears in the schema box and the MCP box the moment the pulse arrives. This is the shot to remember: one edit, every surface updated. Status left `README.md:367-368`.
10. **c.s(10) docs and CI.** Box `docs + tests` (`spec.docs`) draws with an arrow from the schema; inside, `dim`: `docs/contract.md`, `README tool table`, `tests/test_contract.py`, and a `dim` `example_flag ?` line (the docs have not caught up). On `c.word('fails')` the line `CI: build fails` prints inverse ~0.7 s, then `bright`. Status left `README.md:364-365`.

### Beats — C. one call (42.9 → 72.6 s)

11. **c.s(11) "Now follow one call."** Top-down clear. Row 1: `D.example.call` types `bright`, `faint` "example" after it. Layout from here: `D.layout.inside.trace` (left column cols 0–49, right column cols 52–92).
12. **c.s(12) the runner.** Box `scripts/_common/runner.py` (`trace.runner`) draws on `c.word('runner')`. On `c.word('list', 2)` the argument list appears under it as small bracketed tokens, one per frame-step (`D.example.argv`, wrapping over `trace.argvRows`), `faint` "shape only". On `c.word('shell')`, inside the runner box: a `dim` line `sh -c "ffmpeg …"` with a `bright` rule striking it and `never` printed `bright` beside it. On `c.word('local')` the runner box types `D.code.whitelist` (`PROTOCOL_WHITELIST = "file"`, `bright`) and the `-protocol_whitelist` `file` tokens go inverse ~0.7 s. Status left `runner.py:2953,3705`.
13. **c.s(13) refusal.** Row 15.5 (`trace.refuseRow`): `interview_fit.mp4 exists →` (`dim`, `faint` "example") then `error.reason: output_exists` inverse on `c.word('refuses')`, then `bright`, and `dim` `--overwrite to replace` on `c.word('say')`. Status left `runner.py:2210 · README.md:479`.
14. **c.s(14) finish, probe, JSON.** On `c.word('finishes')` a `T.bar` labelled `ffmpeg` fills at row 17 (~1 s). On `c.word('probes')` the line `probe → ` + `D.example.probe` prints `dim` beside or under it. On `c.word('json')` the JSON box (`trace.json`, title `--json`) draws and `D.example.json` prints a line at a time, `faint` "example values" in its frame. On `c.word('verified')` the `"verified": true,` line goes inverse ~0.7 s, then `bright`. Status left `scripts/_common/emit.py:956`.
15. **c.s(15) unverified.** On `c.word('unverified')` the `"unverified": ["subject_framing"]` line goes inverse ~0.7 s, then `bright`. The left column's rows 13–17 clear (argv, refusal, bar) and a `dim` list prints there, a line at a time: the other tools' unmeasured properties from `D.code.unverified` (`cut  picture_content`, `caption  rendered_placement, legibility`, `color  grade_look`, `sync  lip_sync` …). On `c.word('frame')` `subject_framing` in the JSON flashes `bright`. Status left `scripts/_common/emit.py:630-645`.
16. **c.s(16) the contact sheet.** On `c.word('contact')` a box titled `look.py --tiles 3x2` (`trace.sheet`) draws, and a 3×2 grid of small tiles fills with different `▒▓░` block patterns (schematic frames, `faint` "schematic"). On `c.word('eyes')` a `dim` line under or beside it: `a PNG for the agent's own eyes` (README.md:246). Last frame: runner box, JSON, unverified list, contact sheet; status right `D.src('scripts/_common/emit.py')`.

**Labels:** "example" on the call, the extra flag, the refusal scenario and the JSON values; "derived" on the schema lines; "shape only" on the argv tokens; "schematic" on the contact sheet. All code lines, file names and quotes come from `D` and are verbatim.

---

## Hand-overs

- **problem → idea (in):** open on the room at `D.cam.half` with `D.layout.handoverLine` alone on the screen; push in.
- **idea → inside (yours):** idea's last frame is the loop ring; inside's first frame is the same ring, then a top-down clear.
- **inside → use (out):** your last frame is zoom 1: runner box (left top), JSON (right top), unverified list (left bottom), contact sheet (right bottom), status bar. The use author opens with a top-down clear to an empty `$ ` prompt.

## Guardrails

- The README calls the pattern SPEC (README.md:89, 342-345); say "the author calls it", not "the industry calls it".
- "Add a flag and it shows up with no second edit" applies to `input_schema` and the MCP tool definition. The docs do **not** update themselves: tests fail the build when they drift ("it catches drift, it doesn't fix it for you", README.md:365). The diagram must show docs lagging, not updating.
- `look.py` only renders a PNG; the skill does not see or judge. Never draw it "detecting" anything (no boxes around faces, no ticks on the sheet).
- No `-c:v`/codec claims, no performance numbers, no eval scores.
- The MCP tool list "core 12 by default" is true; all 42 stay callable by name (README.md:410). Don't imply the other 30 are missing.
- No logos. No second hue. No flicker.
