# Prompt — kajisho5/ffmpeg-skill · segments 01-hook and 02-problem

You write `scenes/01-hook.js` and `scenes/02-problem.js`. **Style: phosphor.** Read first: `frames/git/scene-author.md`, `briefing.md` (facts, guardrails, tone key, recurring objects), `narration.md`, `scenes/_data.js` (import `{ D }` from `./_data.js`), and `frames/git/styles/phosphor.md` (kit API). Build with `engine/styles/phosphor.js` only (`import * as T from '/engine/styles/phosphor.js'`); nothing from the glass kit. Time every beat from `T.cues(env)` (`c.s(i)`, `c.word('x', n)`); the times below are for orientation and can move if the audio is regenerated.

**Tone key** (amber, one hue, `D.tone`): `bright` = what the skill does or measured, the payoff line · `fg` = normal text and frames · `dim` = guesses, the agent's raw ffmpeg, labels · `faint` = "example"/"schematic" tags · inverse for ~0.7 s on the one thing being named, then leave it bright. Never a second hue.

**Kit habits that apply to both segments:** `T.tube({ phosphor: 'amber', size: 30 })` once in `setup()`; `T.clear` first each frame; transitions inside the tube are a top-down `clear` (0.25 s), never a crossfade; something new every 2–3 s; status bar on the last row (`T.status`, keep `left.length + right.length + 3 ≤ tube.cols`); anything that must read in a room shot uses `scale: 2`; always pass `zoom: cam.zoom` to `T.render`; box text runs from `c0 + 2` to `c1 - 2`.

---

## 01-hook (25.1 s)

**Question:** What is this repo, and why should I care?
**Answer:** ffmpeg-skill gives your coding agent 42 small local FFmpeg tools that check their own work.

### Narration timings

| # | start | sentence |
|---|---|---|
| 0 | 0.00 | This is ffmpeg-skill, a repository by kajisho5. |
| — | 4.19–5.60 | (pause) |
| 1 | 5.60 | It gives your coding agent a video editor. |
| 2 | 7.93 | Forty-two small tools that run FFmpeg on your own machine, then check their own work. |
| 3 | 13.33 | Cuts, captions, vertical crops, loudness: you ask, and the agent runs the tools. |
| 4 | 18.03 | As of November twenty-seventh, twenty twenty-six, it has almost twelve thousand stars, and more than a quarter of them arrived this week. |

Useful words: `ffmpegskill` 0.67 · `kajisho5` 3.27 · `editor` 7.33 · `fortytwo` 7.93 · `ffmpeg` 9.80 · `check` 11.80 · `cuts` 13.33 · `captions` 13.66 · `vertical` 14.22 · `loudness` 15.11 · `ask` 15.88 · `runs` 16.94 · `twelve` 21.31 · `stars` 22.13 · `quarter` 23.31 · `week` 24.80.

### Beats

1. **0 → ~2.0 s, the room (A).** Open on `D.cam.wide`: the monitor dark on its desk, the keyboard below. The tube powers on at ~0.1 s (`power: T.ep(t, 0.1, 0.4, T.ease.out)`, room `glow` rising) and the camera pushes in to `D.cam.inside` by ~2.0 s. `T.brand` for the first ~3 s.
2. **`c.word('ffmpegskill')` → c.s(0) end.** `D.banner` ("FFMPEG-SKILL") prints row by row in block letters, `px: 22`, centred (`T.bannerWidth`), top at `T.xy(tube, 0, 2).y` (`D.layout.hook.banner`). On `c.word('kajisho5')` the line `kajisho5/ffmpeg-skill` types `bright` at row 9 under the banner's left edge; then `D.readme.badges` ("No cloud · No API keys · Python standard library", README.md:10) types `dim` at row 10. `$ ` prompt and blinking cursor at row 18 through the pause.
3. **c.s(1) "a video editor".** The payoff line `D.readme.tagline` ("Give your coding agent a video editor.", README.md:8) types in `scale: 2`, `bright`, at row 12, ~30 cps. This is the line people remember from the hook: give it a beat of stillness after it lands (cursor blinking at its end).
4. **c.s(2) "Forty-two small tools…".** Under the tagline, a `dim` line types at row 15: `42 tools · local FFmpeg · checks its own output` with `42` `bright` (our summary of README.md:9,81). On `c.word('check')` the words `checks its own output` go inverse for ~0.7 s, then `bright`.
5. **c.s(3) − 0.3 s: clear, then four live panels.** Top-down clear. Four boxes in a 2×2 grid (`D.layout.hook.demos`), each drawing itself on its word: `cuts`, `captions`, `vertical`, `loudness`. Box title = the README's own demo command (`D.demos[i].cmd`, README.md:56-61). Inside each, a small **schematic** animation drawn with block characters, looping until the clear:
   - `silence.py --threshold -35`: a waveform of `▁▂▅▇▅▂` bars with two flat gaps; the gaps close up and the row gets shorter (silence removed, timeline shorter).
   - `caption.py --animate pop --karaoke`: a caption line of four `▒▒▒` words; each word turns inverse in turn, karaoke style.
   - `fit.py --aspect 9:16 --fit crop`: a wide 16:9 frame; a centred tall window brightens while the sides fade to `faint ░`.
   - `loudness.py -I -14 --tp -1`: uneven vertical bars settle to an even height under a dim `-14` rule.
   While the grid is up the status bar's left text reads `schematic · README.md:56-61`. On `c.word('runs')` the four box titles flash inverse one after another (0.15 s stagger), then stay `bright`.
6. **c.s(4) the stars.** Row 16.5: `★ 11,794 stars · MIT · Python   (27 Nov 2026)` types (`dim`, the number `bright`; `D.numbers.stars`). Row 17.5: a `T.bar` 60 cells wide (`D.layout.hook.starBar`) fills from 0 to 1 between `c.word('almost')` and `c.word('stars')`.
7. **`c.word('quarter')` — the hook's striking moment.** The last 27 % of that bar (`D.numbers.weekStars.frac`) turns inverse, and `+3,229 this week` types `bright` to its right. Status bar from c.s(4): left `README.md:8,56-61 · trending 27 Nov`, right `D.src()`. Hold to the end; `T.finish` fades out.

**On screen text:** banner, owner/name, badges line, tagline, one summary line, four commands, stars line. Nothing else.

---

## 02-problem (34.2 s)

**Question:** What hurts without it?
**Answer:** An agent writing raw ffmpeg guesses at frame rates and codecs and says "done" without looking, and a wrong command still exits 0.

### Narration timings

| # | start | sentence |
|---|---|---|
| 0 | 0.00 | Here's the problem it solves. |
| 1 | 1.50 | Your agent already knows FFmpeg, sort of. |
| 2 | 4.20 | Ask for a vertical clip, and it writes one long command, full of flags it half remembers. |
| 3 | 9.02 | Like the rest of us. |
| 4 | 10.38 | The project's README lists what goes wrong. |
| 5 | 12.59 | The agent assumes a frame rate. |
| 6 | 14.36 | It picks a codec the container can't hold. |
| 7 | 16.48 | It re-encodes a whole file that only needed a copy. |
| 8 | 19.46 | Then it says done, without ever opening the result. |
| 9 | 22.33 | And here's the nasty part. |
| 10 | 23.73 | A wrong FFmpeg command often still exits with code zero. |
| 11 | 27.50 | Get a colour tag wrong, and the run finishes fine, with a washed-out picture. |
| 12 | 31.52 | Exit zero is not a check. |
| 13 | 33.10 | Somebody has to look. |

Useful words: `knows` 2.60 · `ask` 4.20 · `writes` 5.84 · `remembers` 8.25 · `lists` 11.34 · `frame` 13.57 · `codec` 14.86 · `reencodes` 16.64 · `done` 20.07 · `nasty` 23.00 · `exits` 25.92 · `zero` 26.93 · `colour` 27.79 · `washedout` 30.34 · `check` 32.53 · `somebody` 33.10 · `look` 33.90.

### Beats

1. **0 → c.s(1).** Zoom 1, empty tube. The session box draws (`D.layout.problem.session`, full width, rows 0.5–8.5) with title `agent session` and a `faint` "example" right after the title. A `> ` prompt and cursor inside. Status bar: left `example session · README.md:121`, right `D.src('README.md:121')`.
2. **`c.word('ask')` → `c.word('remembers')`.** The session plays as an output log (`D.example.session`): the request line types `bright` (55 cps) on "Ask"; on `c.word('writes')` `● Running:` and the three ffmpeg lines type fast (65 cps, `dim`: this is the half-remembered command); `exit 0` appears a line at a time on `c.word('remembers')`.
3. **c.s(3) "Like the rest of us."** `● Done! Your vertical clip is ready.` prints (`fg`). The screen stays deadpan: let the voice carry the joke, cursor blinking after "ready."
4. **c.s(4) "The project's README lists…".** The quote box draws under the session (`D.layout.problem.why`, full width, rows 10–17), title `README.md · Why`. On `c.word('lists')` the lead `D.readme.why.lead` ('An agent that "knows FFmpeg" still guesses:') types `fg`.
5. **c.s(5) → c.s(8), one failure per sentence.** Each of the four `D.readme.why.lines` (README.md:121, verbatim) prints on its sentence start, inverse for ~0.7 s, then `fg`. Two pointers back into the session, and only these two:
   - on `c.word('frame')` the `-r 30` in the session's last ffmpeg line goes inverse for ~0.7 s, then `bright` (a frame rate set without measuring);
   - on `c.word('done')` `Done!` goes inverse for ~0.7 s, then `bright`.
   Do **not** point at `-c:v libx264` for the codec line: H.264 in MP4 is fine, and the example must not claim otherwise.
6. **c.s(9) "nasty part" → c.s(10).** Top-down clear. On `c.word('exits')` the words `exit 0` type in `scale: 2`, `bright`, centred at row 3; on `c.word('zero')` they go inverse for ~0.7 s. Under it, `dim`, row 6: `D.readme.exit0` ("a mistake there often still exits 0") with `README.md:515` in the status bar.
7. **c.s(11) the washed-out picture (before/after).** Two boxes (`D.layout.problem.pictures`), titled `D.example.beforeAfter.left` and `.right`. Inside both, the same simple picture made of block characters (a horizon line, a sun disc, dense `▓▒` fill). On `c.word('colour')` the right one starts losing contrast and by `c.word('washedout')` it is all `░` in `dim`/`faint`, while the left stays `fg`. `faint` "schematic" under the pair; status left `README.md:515,518`.
8. **c.s(12) "Exit zero is not a check."** Top-down clear. `D.layout.handoverLine` ("exit 0 is not a check") types in `scale: 2`, `bright`, centred on row 8 (`col = floor((cols − 2·len) / 2)`), cursor after it. Nothing else on screen.
9. **c.s(12) + ~0.9 s → end — the striking shot, the room (C).** The camera pulls back out to `D.cam.half` over `D.cam.move` (1.6 s, `smooth`) as "Somebody has to look" plays: the monitor glowing on an empty desk, the line still readable in double size, the keyboard catching the glow. Hold the room to the end.

**Labels/captions:** "example" on the session, "schematic" on the pictures. Source tags in the status bar only.

---

## Hand-overs

- **hook → problem (yours):** hook ends inside the tube on the demo grid + star bar; problem opens on an empty tube at zoom 1 that draws the session box. Both fade through black.
- **problem → idea (pair 2):** your last frame is the room at `D.cam.half` with only `D.layout.handoverLine` on the screen (double size, row 8, `bright`, cursor blinking). The idea author opens on exactly that frame, so keep the line's position and size as in `_data.js`.

## Guardrails

- The session in problem is **our illustrative example**, not from the repo: keep the "example" tag on its box the whole time it is visible. The only things you point at are `-r 30` and `Done!`.
- The four failure lines and the `exit 0` fragment are README quotes (README.md:121, :515, :518): keep them verbatim.
- Stars: `11,794` and `+3,229 this week` with the date `27 Nov 2026`; never write "#2" or "trending #1".
- No logos of any kind (ffmpeg-skill's own logo, FFmpeg, Claude, Cursor, Codex, GitHub). The block-letter banner is our typography.
- Never draw the README's GIFs or screenshots; the demo panels are our schematic, tagged "schematic".
- No flicker, no rolling bars, no glitch noise: crisp and readable first.
