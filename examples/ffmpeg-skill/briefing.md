# Briefing — kajisho5/ffmpeg-skill

style: phosphor
voice: am_fenrir

## 1. Header

| | |
|---|---|
| Repo | `kajisho5/ffmpeg-skill` — https://github.com/kajisho5/ffmpeg-skill |
| Owner | `kajisho5`, a personal GitHub account (`LICENSE:3` "Copyright (c) 2026 kajisho5"; `package.json:29` author). Account created 2016-07-25 (`gh api users/kajisho5`, checked 2026-11-27). The narration names the account only. |
| Licence | MIT (`LICENSE`): use, copy, modify and redistribute freely, keeping the copyright and licence notice. FFmpeg is not shipped and keeps its own licence (`README.md:917-923`). |
| Commit | `e91812304d55e648da7f45342155b1faf2ea1e94` (e918123), 2026-11-27 15:10 UTC, "chore(release): bump version to 4.20.2 [skip ci]" — package version 4.20.2 (`package.json:3`) |
| Check date | 2026-11-27 |
| Stars / forks | 11,794 / 976 as of 2026-11-27 (`repo/meta.json`, GitHub API). +3,229 stars this week (github.com/trending?since=weekly, fetched 2026-11-27) |
| Primary language | Python (scripts, standard library only, Python 3.10+); a Node installer (`bin/install.js`, Node 16+) |
| Created | 2026-09-03 (`repo/meta.json`). 271 git tags by 2026-11-27 (GitHub API, tags endpoint); 307 version headings in `CHANGELOG.md` (0.1.0 → 4.20.2); five tagged releases on 2026-11-27 alone (`repo/meta.json` releases) |

## 2. What it is, in one sentence

"Give your coding agent a video editor" (`README.md:8`): an Agent Skill plus an MCP server that hands Claude Code, Cursor, Codex or any MCP client 42 typed command-line tools that run your local FFmpeg and measure their own output, so the agent edits from real numbers instead of guessing at raw `ffmpeg` commands.

## 3. The viewer

A developer who uses a coding agent (Claude Code, Cursor or Codex) and has footage to trim, reframe, caption or level, and who has either typed long `ffmpeg` commands by hand or watched an agent do it. After watching they can say what the skill installs and what it touches, why it is 42 small tools instead of "let the agent write ffmpeg", how the contract keeps the CLI, the schema and the MCP tool list identical, what `verified` and `unverified` mean in a result, the one install command, and what it does not do (judge, track faces, promise stability beyond 12 tools).

## 4. Verified facts

All paths are in `repo/src/` at e918123 unless marked otherwise. Line numbers are at that commit.

| Claim in the video | Source |
|---|---|
| ffmpeg-skill is a repository by kajisho5 | `repo/meta.json` (`repo`); `LICENSE:3`; `package.json:29` |
| "Give your coding agent a video editor." | `README.md:8` |
| It runs FFmpeg on your own machine, then checks its own output; no cloud, no API keys, Python standard library | `README.md:9-10`; `README.md:127` ("Local first. No cloud, no API keys, no Python dependencies.") |
| 42 tools (narrated "forty-two") | `README.md:81,252`; our count of `scripts/*.py` without a leading underscore at e918123 = 42; `README.md:504-512` (group table, total 12 / 42) |
| Cuts, captions, vertical crops, loudness (the hook's four examples) | The README's four demo commands: `caption.py --animate pop --karaoke`, `fit.py --aspect 9:16 --fit crop`, `silence.py --threshold -35`, `loudness.py -I -14 --tp -1` (`README.md:56-61`) |
| Works with Claude Code, Cursor, Codex or any MCP client | `README.md:9,81`; installer targets `bin/install.js:292-299` |
| Almost twelve thousand stars as of 2026-11-27 (narrated "almost twelve thousand") | `repo/meta.json` `stars: 11794`, `checked: 2026-11-27` |
| More than a quarter of them arrived this week | 3,229 stars this week on github.com/trending?since=weekly (fetched 2026-11-27) ÷ 11,794 = 27 % — **our computation** |
| An agent that "knows FFmpeg" still guesses: assumes a frame rate, picks a codec the container cannot hold, re-encodes a file that only needed a stream copy, reports "done" without opening the result | `README.md:121` (the README's own framing) |
| A raw ffmpeg mistake often still exits 0; with a wrong colour tag the run finishes and the picture comes out washed out | `README.md:515,518` |
| The agent's raw ffmpeg session in the problem segment | **illustrative example** (labelled "example" on screen). The command is ours, plausible, and only `-r 30` is pointed at (a frame rate set without probing) |
| Don't let the agent write FFmpeg: named options, the tool builds the command | `README.md:86` ("The agent supplies named options such as `--aspect 9:16` and `--fit pad`. The tool builds the FFmpeg command and filter graph.") |
| No shell, no filter string from the caller | `README.md:124` ("Nothing runs through a shell; no filter graph is accepted from the caller."); `README.md:488` (FAQ); our grep: no `shell=True`, `os.system` or `os.popen` anywhere in `scripts/`, `mcp/`, `bin/` |
| Every tool measures its own promise after the run; loudness is measured again; cut reports how far a cut snapped to a keyframe | `README.md:499` ("One tool per job, because each job promises something different, and the tool measures that promise after the run. `loudness.py` re-measures integrated loudness and true peak. `cut.py` reports how far a cut snapped to a keyframe.") |
| 42 tools instead of one tool with a mode for everything | `README.md:499` ("One tool with a mode flag would need as large a schema, and its checks would be vaguer.") — the "mode for everything" wording is our paraphrase |
| Probe first, edit, check, verify: the same loop for every job | `README.md:81` ("probe → edit losslessly where possible → check → verify"); `SKILL.md:23-52` |
| The agent reads SKILL.md every session; it holds the workflow, a request→tool table and a report format | `README.md:358-360` ("the file the agent loads every session keeps the workflow, the request→script table…"); `SKILL.md:23` (Workflow), `:101` (Request → script), `:82` (Report format) |
| Scripts folder: 42 Python files, standard library only | `README.md:252` ("42 public tools, all Python 3.10+ standard library"); `README.md:858` |
| Each tool declares its options with argparse | `README.md:348-352`; our check: every one of the 42 scripts builds an `argparse` parser (e.g. `scripts/fit.py:407,423-424`) |
| The author calls the pattern SPEC (Self-Producing Execution Contract) | `README.md:89,342-345` |
| A function in the contract module imports every script and stops it at `parse_args()` to grab the live parser | `scripts/_contract.py:343-364` (`_capture_parser`: swaps `ArgumentParser.parse_args` for a function that raises with the parser, then runs `module.main()`); `README.md:350-352` |
| From that parser it writes each tool's input schema | `scripts/_contract.py:379-420` (`input_schema(parser)`); `README.md:353` |
| The MCP server builds its tool list from the same contract | `mcp/server.py:41-54` (`_contract.build(...)["tools"]`), `:218-234` (`tool_list`); `README.md:233,243,361-362` |
| Add a flag and the schema and MCP tool definition pick it up with no second edit; if docs fall behind, the build fails | `README.md:367-369`; `README.md:364-365` (`tests/test_contract.py` fails the build on drift: "it catches drift, it doesn't fix it for you") |
| A shared runner builds the ffmpeg arguments as a list, never through a shell, and lets FFmpeg open local files only | `scripts/_common/runner.py:2953` (`subprocess.run(exec_cmd, …)` with an argument list), `:3705` (`PROTOCOL_WHITELIST = "file"`), `:3709-3732` (added to every input); `SECURITY.md:35-42` |
| It refuses to overwrite an existing file unless told to (`--overwrite`) | `scripts/_common/runner.py:2210-2213` (`refuse("input", "output_exists", …)`); `README.md:479`; `README.md:248` (no tool overwrites its input) |
| After FFmpeg finishes the tool probes the written file and returns JSON with `verified` | `README.md:87,526`; `scripts/_common/emit.py:956-964` (`"status": "completed"`, `output`, `wrote`) |
| A list called `unverified`: properties it could not measure, e.g. subject framing after a crop | `scripts/_common/emit.py:625-646` (`UNVERIFIED`, `"fit": ["subject_framing"]`); `README.md:528` |
| For the picture it renders a contact sheet; the agent's own vision inspects it | `README.md:246` ("'Inspects' means the calling agent's own vision, not a feature of this skill: `look.py` only renders a PNG"); `SKILL.md:50-51` (step 8, `look.py OUTPUT --tiles 3x2`) |
| Install: `npx ffmpeg-skill setup` | `README.md:137,140` |
| setup copies the skill into the skills folder of every agent it finds (Claude Code, Cursor, Codex; Claude Code when it finds none) | `README.md:137`; `bin/install.js:180-183,285,290-299` (`~/.claude/skills/ffmpeg-skill`, `~/.cursor/skills/ffmpeg-skill`, `~/.agents/skills/ffmpeg-skill`) |
| If FFmpeg is missing it prints the package-manager command and runs it; `--no-ffmpeg` never runs one | `README.md:137`; `bin/install.js:188-202` (`brew install ffmpeg-full` / `winget install --id Gyan.FFmpeg -e` / `sudo apt-get install -y ffmpeg`), `:223` (prints "running: …" before it runs) |
| Then it checks the machine with doctor | `README.md:137`; `bin/install.js:419` |
| Node to install it; Python 3.10+ to run it (FFmpeg 6.1+) | `README.md:137,855-859` |
| Installer output lines shown on screen | `bin/install.js:404` (`installed <label>: <dir>`), `:223`, `:426` ("Done. Ask your agent things like "make this video 60 seconds and add captions"."); which lines appear depends on the machine → the block is labelled "example output" |
| The README's example request: interview.mp4, keep 0:45–1:20 and 5:00–5:25, a 60-second Reel; the six tools the agent runs; the result "final.mp4: 60.00 s, 1080×1920, 30 fps, AAC stereo" | `README.md:167-169` |
| It reports in five short lines (Done, Steps, Check, Look, Notes) | `SKILL.md:82-93`; `references/report.md:28` ("Keep these five lines as the report itself") |
| A 16:9 → 9:16 crop keeps the centre and throws away most of the width (about 70 %) | `README.md:465`; `SKILL.md:204`; `README.md:560-561` (1920×1080 → 608×1080 → 1080×1920) |
| Nothing tracks faces; the agent (or you) picks the crop position with `--crop-x` / `--crop-y` | `README.md:246,621-630` |
| Over MCP the 12 default tools take roughly 18,000 tokens of context, by the README's own estimate | `README.md:431-438` (measured response 71.0 kB; "Rough tokens at 4 bytes per token"; "Token counts depend on the client and tokenizer") — **self-reported** |
| Five-tool list ≈ 6,000 tokens (24.0 kB); all 42 ≈ 48,000 (190.9 kB) — on screen only | `README.md:433-435` — self-reported, same conditions |
| Only those 12 are promised stable; the other 30 are beta | `README.md:392,865`; `scripts/_contract.py:2074-2076` (`STABLE_TOOLS = MCP_CORE_TOOLS`) |
| Under three months old, shipping new versions more than once a day, so pin one | created 2026-09-03 (`repo/meta.json`); 271 tags by 2026-11-27 (GitHub API) = 3.2 a day; five releases on 2026-11-27 (`repo/meta.json`) — **our computation**. "Pin a tagged version, not main" (`README.md:865`); `npx ffmpeg-skill@<version>` syntax (`README.md:853`) |
| It measures, it doesn't judge: whether a cut works or a caption reads well is up to you and your agent | `SKILL.md:64-75` ("It executes an edit; it does not decide one."); `UNVERIFIED` includes `legibility`, `picture_content` (`scripts/_common/emit.py:631-645`) |
| On a Mac use `ffmpeg-full`; the plain formula lacks the subtitles, drawtext and zscale filters | `README.md:816`; `README.md:820` (keg-only, the skill finds it in the same Homebrew prefix) |
| MIT licensed; FFmpeg keeps its own licence | `LICENSE`; `README.md:913-923` |
| "An agent that edits video through tools it can't easily misuse, and reports built from measured numbers" | **our assessment**, grounded in `README.md:86,124` (typed options, no shell, no filter strings) and `SKILL.md:84` ("Numbers come from `--json` or a probe") |
| "A careful way to do it" | **our assessment** (closing line) |

## 5. Install and security findings (checked 2026-11-27)

No red flags. Nothing obfuscated, no install-time scripts, no remote binaries fetched by the project's own code, no credential reads. Details:

- **Install path.** `npx ffmpeg-skill` runs `bin/install.js`, which only copies files (SKILL.md, `scripts/`, `templates/`, `mcp/`, a list of `references/` files, `docs/contract.md`, `package.json`, `LICENSE`) into `~/.claude/skills/ffmpeg-skill` (or the Cursor/Codex/project/custom target) through a temp dir and an atomic rename (`bin/install.js:36-54,357-412`). Unknown flags are refused before anything is touched (`:56-72`). `--uninstall` removes only those target dirs.
- **`setup` runs a package manager.** When `ffmpeg` does not run, `npx ffmpeg-skill setup` prints and runs `brew install ffmpeg-full` (macOS), `winget install --id Gyan.FFmpeg -e` (Windows) or `sudo apt-get install -y ffmpeg` (Debian/Ubuntu, so expect a sudo prompt); every program is resolved to an absolute path from absolute `PATH` entries only (`bin/install.js:105-135,188-239`). `--no-ffmpeg` skips it. Then it runs `doctor` (`:419`).
- **No install scripts.** `package.json` has no `preinstall`/`install`/`postinstall`; its scripts are dev-only (test, demo, contract, doctor). The published npm package 4.20.2 matches: no lifecycle scripts, no dependencies, 92 files, 3.5 MB, with an SLSA provenance attestation (registry.npmjs.org/ffmpeg-skill/latest, read 2026-11-27; `.github/workflows/release.yml` publishes with `--provenance`, `README.md:885`).
- **Network.** No module in `scripts/` or `mcp/` imports `socket`, `urllib`, `http.client` or an HTTP library (our grep, and `SECURITY.md:43-48`). The only URLs in that code are ffmpeg.org help links and one GitHub issue link in messages. FFmpeg inputs are forced to `-protocol_whitelist file`; URL-like paths, playlists, pipes and devices are refused (`SECURITY.md:37-42`, `scripts/_common/runner.py:3705-3732`). What does use the network: `npx`/`setup` (package and FFmpeg downloads) and the optional speech engines (parakeet-mlx, faster-whisper, openai-whisper) that download model weights on first `--transcribe` (`SECURITY.md:45-48`, `PRIVACY.md:10-16`).
- **Process execution.** Tools start `ffmpeg`, `ffprobe`, fontconfig helpers and an optional speech engine, always as argument lists; no `shell=True`, `os.system`, `eval`/`exec` of strings, base64 or compressed blobs (our grep across `scripts/`, `mcp/`, `bin/`). The MCP server runs the named script only (`mcp/server.py:165-215`). `scripts/_contract.py:343-364` does import each tool and run its `main()` up to `parse_args()` to read the parser: that is the SPEC mechanism, it runs the skill's own code.
- **Credentials and env.** Env vars read: `FFMPEG_SKILL_*` switches, `PARAKEET_MODEL`, `PARAKEET_CPP_MODEL`, `PATH`, `PATHEXT`, `WINDIR`/`SystemRoot` (our grep; `PRIVACY.md:19-21`). No API keys, tokens or home-directory secrets are read. `PRIVACY.md:6-7`: no telemetry.
- **Scope controls.** Over MCP the tools run with your user's permissions and any path works unless `FFMPEG_SKILL_ROOTS` limits inputs/outputs to named directories (`README.md:402-406`, `SECURITY.md:49-56`). All tools except `probe`, `check`, `cropdetect` are annotated `destructiveHint` because `--overwrite` can replace a file (`README.md:420`).
- **What we could not inspect.** The Claude Code / Codex plugin routes install from a release-built `plugin` branch (`.claude-plugin/marketplace.json`, `ref: "plugin"`), which is not in our pinned clone. The Gemini route clones the whole repository (about 28 MB, `README.md:801`).
- **Not part of the install.** The repo's own `.claude/skills/` (17 maintainer skills: code review, git hygiene, CI…) and `.claude/settings.json` (enables six Trail of Bits plugins from `trailofbits/skills`) only affect someone who opens a clone of the repo in Claude Code. `npx` never copies them (`package.json` `files`).
- **Agent-facing text.** `SKILL.md` and the shipped `references/` contain no instructions to fetch, install or contact anything beyond FFmpeg tools; they tell the agent to treat text read from files as data (`SKILL.md:77`) and mention sibling skills by the same author (e.g. `SKILL.md:72`).
- **Owner signals.** One personal account; repo 85 days old at 4.20.2; very fast automated releases; a large self-graded eval history. None of this is a code-level red flag; it is why the verdict says "pin a version".

## 6. Guardrails

- **Stars:** say "almost twelve thousand, as of November twenty-seventh, twenty twenty-six" once. Do not say "number two on GitHub's weekly ranking": GitHub's weekly trending page lists it 15th in its own order; it is second only when that list is sorted by stars gained (3,229, behind last30days-skill's 5,090). On screen: `+3,229 this week` with the date.
- **Self-reported numbers** keep their conditions: the token sizes are the README's measured bytes and its 4-bytes-per-token rule of thumb ("depends on the client and tokenizer"). Say "by the README's own estimate".
- **Do not repeat the eval tables** (100/100, 72/72, 108/108…): model-graded runs on older versions (0.8.4 to 1.18.3), not 4.20.2. Do not repeat the benchmark rows (sync 40/40, silence 0 missed gaps, scenes F1 0.97) unless attributed "measured by the maintainer on Linux"; this video does not use them.
- **"Video editor" is the README's tagline,** not a GUI. Everything is command-line tools the agent calls. Don't draw a timeline editor.
- **It does not see.** `look.py` renders a PNG; the agent's own vision inspects it. Nothing detects faces, subjects or "the good part". `scenes.py --highlights` ranks by loudness or duration, not meaning.
- **"No network" precisely:** the scripts and the MCP server open no connections themselves. `npx`/`setup` download the package and FFmpeg; optional speech engines download models.
- **OS coverage:** tests run on Linux, macOS and Windows CI, but the real-device corpus has not been run on Windows (`README.md:657-660`, issue #143). Don't say "tested on every OS".
- **Not in any official plugin directory** (`README.md:761`): don't imply a listing or endorsement.
- **Example material** (the agent's raw ffmpeg session, the extra flag in the SPEC diagram, the `tools/call` arguments, the JSON values, the installer output on a given machine, the probe numbers in the run trace, crop window moves, the schematic pictures) carries a `faint` "example" or "schematic" tag.
- **No logos.** Not the ffmpeg-skill logo (`brand/`, `assets/`), not its og image, demo GIFs or site media, not FFmpeg's logo, not Claude, Cursor, Codex, GitHub or npm logos. Names in our own type only. The block-letter banner is our typography.
- **Licence:** MIT for the skill, notice-keeping only. FFmpeg builds with libx264/x265/vid.stab are GPL; the video says only "FFmpeg keeps its own licence". No legal advice.
- **The person:** the narration says "kajisho5". The profile's real name stays out of the video.

## 7. Tone key (phosphor: one hue, four intensities)

Amber phosphor (`T.tube({ phosphor: 'amber' })`). No second hue, ever.

| Tone | Meaning in this video |
|---|---|
| `bright` (bold) | what the skill does or measured: the command running now, the tool that runs, `verified`, ticks `[x]`, the payoff line of each shot |
| `fg` | normal text, frames, file contents |
| `dim` | the unmeasured and the guessed: the agent's raw ffmpeg, waiting commands, labels, `unverified` items, the 30 beta tools |
| `faint` | "example" / "schematic" tags, banner shadow, the discarded part of a crop |
| inverse | the one thing in focus for ~0.7 s: the flag being named, the tool running, the line being quoted, `-r 30` when "frame rate" is said |

## 8. Recurring objects (positions in `scenes/_data.js` → `D.layout`, `D.cam`)

**The metaphor:** the agent's terminal, seen on one CRT in a dark room. Raw ffmpeg is dim, half-remembered text; the skill's typed tools are bright, boxed and ticked. The room appears only at four deliberate moments: the hook's power-on push-in, the problem's pull-out ("Somebody has to look": the screen glowing on an empty desk), the use segment's "you just talk" (keyboard catching the glow while the request types in double size), and the verdict's final pull-out after the end card.

Shared set pieces:
- **The tube** — `T.tube({ phosphor: 'amber', size: 30 })`, about 93 × 20 cells; status bar on the last row with the source tag on the right (`D.src(path)`).
- **Camera keys** — `D.cam.inside` (zoom 1), `D.cam.wide` (whole monitor + keyboard, zoom 0.485), `D.cam.half` (zoom 0.5 for pull-outs). Moves ~1.6 s, `smooth`.
- **The raw command** — `D.example.rawCommand`, the same dim, wrapped ffmpeg line in problem (the agent writes it) and idea (it gets struck out).
- **The problem/idea hand-over line** — `D.layout.handoverLine`: "exit 0 is not a check", `scale: 2`, centred on row 8. Problem ends with it on screen in the room; idea opens on the same frame.
- **The wall of 42** — `D.tools` (6 groups, core 12 flagged), laid out by `D.layout.wall` (6 columns × 7 rows). Idea builds it; verdict reuses its order as a 42-cell strip (12 bright, 30 dim).
- **The loop ring** — `D.layout.loop`: four boxes probe → edit → check → verify, clockwise from top-left. Idea ends on it; inside opens on it and clears it.
- **The crop diagram** — `D.layout.crop`: a 16:9 frame (pixel geometry, not cells) with the centred 9:16 window (608 of 1920 px wide = 31.7 %); used in use (twice) and referenced by the verdict.
- **The tree** — `D.tree`: the real paths that matter, drawn with box characters in inside.

## 9. Segments

Durations from `audio/timings.json` (Kokoro `am_fenrir`, atempo 1.1). Total 4:27 (267.0 s) including the 0.6 s tail per segment.

| # | Segment | Duration | The one sentence it answers | Visual centrepiece | On the screen |
|---|---|---|---|---|---|
| 1 | hook | 25.1 s | ffmpeg-skill gives your coding agent 42 local FFmpeg tools that check their own work. | Room → push-in, power-on; `FFMPEG-SKILL` prints in block letters; four README demo commands as live 2×2 panels; a star bar whose last quarter lights "this week" | banner, `D.meta`, `D.readme.tagline`, `D.demos`, `D.numbers.stars` |
| 2 | problem | 34.2 s | An agent writing raw ffmpeg guesses, and a wrong command still exits 0. | Example agent session beside the README's four failures; `exit 0` in double size; before/after pictures (schematic); pull-out to the empty room | `D.example.session`, `D.readme.why`, `D.readme.exit0`, `D.layout.handoverLine` |
| 3 | idea | 31.7 s | One typed tool per job; each measures its own promise; same loop every time. | The raw command struck out → a typed `fit.py` command → the wall of 42 typing itself → the probe-edit-check-verify ring | `D.skill.rows.vertical`, `D.readme.namedOptions`, `D.readme.noShell`, `D.tools`, `D.readme.oneToolPerJob`, `D.layout.loop` |
| 4 | inside | 72.6 s | SKILL.md steers the agent; argparse → contract → MCP keeps every surface identical; each call runs without a shell and returns verified + unverified. | Tree + file panel; the SPEC diagram where one example flag pulses through every arrow; a call trace ending in JSON and an ASCII contact sheet | `D.tree`, `D.skill.*`, `D.code.*`, `D.readme.spec*`, `D.example.call`, `D.example.json` |
| 5 | use | 53.4 s | One command installs it; then you ask in plain words and get a checked file and a five-line report. | Setup in the terminal; room shot while the request types in double size; the six-tool pipeline ticking beside the crop diagram; the five-line report; crop warning | `D.install.*`, `D.readme.request`, `D.readme.agentRuns`, `D.readme.result`, `D.skill.report`, `D.layout.crop` |
| 6 | verdict | 46.3 s | You get checked edits; you pay ~18k tokens of context over MCP and accept a young, beta-heavy tool; it measures, you judge. | MCP context bars; 12 bright / 30 dim strip; a timeline dense with 271 version ticks; the `unverified` list; end card; final pull-out | `D.readme.mcpTable`, `D.numbers.*`, `D.code.unverified`, `D.readme.macos`, `T.endCard(D.meta)` |

## 10. Author pairs and hand-overs

| Pair | Segments | Hand-over |
|---|---|---|
| `01-hook_02-problem` | hook, problem | hook → problem (internal): hook ends inside the tube (zoom 1) on the demo panels + star bar; problem opens on a cleared tube with an agent prompt. **Out:** problem's last frame = room at `D.cam.half`/`D.cam.wide`, screen showing only `D.layout.handoverLine` ("exit 0 is not a check", double size, row 8). |
| `03-idea_04-inside` | idea, inside | **In:** idea opens on that same room frame and pushes in while the line clears top-down. idea → inside (internal): idea ends on the loop ring (`D.layout.loop`) with a cursor travelling round it; inside opens on the same ring and clears it. **Out:** inside's last frame = zoom 1, the JSON result panel (`D.example.json`) and the ASCII contact sheet, status bar with `D.src('scripts/_common/emit.py')`. |
| `05-use_06-verdict` | use, verdict | **In:** use opens at zoom 1, a top-down clear to an empty `$ ` prompt. use → verdict (internal): use ends on the big crop diagram with the window moved off-centre; verdict opens clearing it. **Out:** the end card, then the room. |

Segments fade through black (0.35 s in, 0.4 s out), so matching means: same tube, same tone, same positions, same zoom.
