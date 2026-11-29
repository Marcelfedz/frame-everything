# Style: phosphor

**One sentence:** everything lives on an old CRT — amber phosphor on warm black, a monospace grid with box-drawing diagrams and TUI panels that type themselves, and now and then the camera pulls back to show the monitor glowing on a desk in a dark room.

Kit: `engine/styles/phosphor.js` (Canvas 2D for the screen and the room, one WebGL pass for the tube). Reference video: `examples/ffmpeg-skill/`. Voice `am_fenrir`. Procedure: `frames/git/playbook.md`.

## References

cool-retro-term (amber, soft bloom, scanlines, curvature), VT100/VT220 terminals (block cursor, inverse video, double-size lines), TUI tools drawn with box characters (┌─┐, ╭─╮, ═). Crisp and readable first: this is a terminal you could read, not a glitch effect.

## The world

- **The screen is a character grid.** `T.tube({ size: 30 })` makes a 1920 × 1080 screen canvas with a grid of about 93 × 20 cells (30 px SF Mono, 44 px rows). Everything is placed by `(col, row)`; fractional rows are fine for breathing room inside panels.
- **Diagrams are box drawing.** Panels (`box`, rounded or double), connectors (`path`, `arrow` with a ▶ head), separators (`rule`), progress (`bar`), a footer (`status`). They are drawn as vector lines through cell centres, so they always join, and they *draw themselves* (p) like a TUI redrawing.
- **Text types.** `typed(t, t0, cps)` gives the visible characters; commands type at 50–65 cps, output appears a line at a time (`lines()`), a block cursor blinks at the end of the last line.
- **The repo's name** is set in our own block letters (`banner`, a 5 × 7 dot font with a dim drop shadow) that print row by row.
- **The tube** (`render`): curvature, a scanline every 3 rows, bloom, vignette, rounded corners, a warm black floor, and a power-on squeeze (`power`). No flicker, no rolling bars, no noise bursts.
- **The room** (`room`): the monitor (warm dark plastic, bevel, top of the case receding, vents, power lamp, no logos) on a desk, a keyboard catching the glow, the wall lit by the screen. The tube sits at room coordinates (0, 0)–(1920, 1080): camera zoom 1 = inside the screen, ~0.49 = the whole monitor and keyboard.

## Palette (one hue, four intensities)

| Token | Amber | Meaning |
|---|---|---|
| `bright` | `#ffe2a8` | what's happening now: the command being run, titles, the payoff line |
| `fg` | `#ffb444` | normal text and frames |
| `dim` | `#b07226` | secondary: comments, waiting commands, labels |
| `faint` | `#5e3c14` | "example" tags, banner shadow, the status band |
| inverse (`inverse: true`) | amber cell, black text | the one thing that matters in this shot (a selected line, the running command) |

`T.tube({ phosphor: 'green' })` swaps in green phosphor with the same roles. Pick one per video. Never add a second hue.

## Camera and motion

- **Mostly inside the tube** (zoom 1). The camera holds still while the screen does the work — that's how a terminal feels.
- **Room shots are rare and deliberate:** open in the room and push in while the tube powers on (as `examples/ffmpeg-skill/scenes/01-hook.js` opens), and/or pull back out for the last beat of a segment. `T.camera(t, keys)` (room coordinates, zoom in log space, ~1.6 s `smooth` moves).
- **Transitions inside the tube:** a `clear` (rows blank top-down in 0.25 s, as in `examples/ffmpeg-skill/scenes/01-hook.js`), a scroll, or the next panel drawing over a cleared area. No crossfades on the screen.
- Something new every 2–3 s: a line typed, a panel drawn, a command lit, a tick appearing.
- Highlight with inverse video for ~0.7 s when a thing starts (the running command), then leave it bright.

## Type

- SF Mono, 30 px cells (≥ 26 px rule satisfied inside the tube at zoom 1). Bold (700) for `bright`.
- **Anything that must read in a room shot** uses `scale: 2` (VT100 double-width, double-height): at zoom 0.49 it is ~29 px on screen. Normal cells (~15 px there) are texture.
- Real commands, file names and README lines verbatim; illustrative content (sample tasks, the code blocks) carries a `faint` "example" tag in its panel.

## Kit API (`import * as T from '/engine/styles/phosphor.js'`)

**Time and data:** `T.cues(env)`, `T.typed(t, t0, cps = 32)`, `T.ep`, `T.ease.{linear,in,out,inOut,back}`, `T.prog`, `T.smooth`, `T.lerp`, `T.clamp`, `T.rnd`, `T.hash`, `T.noise`, `T.loadRepo(env)`, `T.W`, `T.H`, `T.PHOS`, `T.FONT`.

**The tube**
- `T.tube({ phosphor = 'amber'|'green', size = 30, lh = 1.46, pad = [112, 96] })` → `{ g, col, cw, ch, cols, rows, x0, y0, … }` — once, in `setup()`.
- `T.clear(tube)` — first call of the frame's screen drawing.
- `T.render(tube, { zoom, curve = 0.045, scan = 0.32, bloom = 0.9, vignette = 0.55, power = 1 })` → the lit tube image (canvas, transparent corners). Pass the camera's zoom: scanlines fade out as the tube gets small, so they don't moiré.
- `T.xy(tube, col, row)` → `{ x, y, cx, cy, by }` screen px of a cell (left/top, centre, text baseline).

**On the grid**
- `T.text(tube, col, row, str, { n, tone = 'fg'|'bright'|'dim'|'faint', inverse, weight, scale, alpha })` → next column.
- `T.lines(tube, col, row, list, { t, t0, cps, n })` → `[col, row]` of the last visible character (put the cursor there). Items: string or `{ s, tone, inverse, pause, gap }`.
- `T.cursor(tube, col, row, t, { on, tone })`.
- `T.box(tube, c0, r0, c1, r1, { p, title, titleTone, double, round = true, fill })`, `T.path(tube, cells, { p, tone, dash, lw })`, `T.arrow(tube, cells, { p, tone })`, `T.rule(tube, c0, c1, row, o)`, `T.bar(tube, col, row, w, frac, o)`, `T.status(tube, row, left, right, { p })`.
- `T.banner(tube, str, x, y, { px = 22, p, tone, shadow })` (screen px), `T.bannerWidth(str, px)`.
- `T.source(tube, text, { alpha, row })` — the source tag, dim, bottom right of the screen (or put it in `status`'s right side, as `examples/ffmpeg-skill/` does).
- `T.brand(tube, { alpha })` — the wordmark, top-left cell, first ~3 s of the hook.
- `T.endCard(tube, meta, { p, t, line })` — the closing screen: name in block letters, owner/name, URL, licence, stars as of the check date, commit and the credit line, typed, with a cursor.

**The room and the frame**
- `T.camera(t, keys, { drift })` → `{ x, y, zoom }` (room coordinates; keys `{ t, x, y, zoom, ease, cut }`).
- `T.room(ctx, cam, tubeImage, t, { glow, col })` — draws room, monitor and tube through the camera. At zoom 1 it is just the tube in its bezel.
- `T.finish(ctx, t, { dur, fadeIn = 0.35, fadeOut = 0.4, grain = 0.03 })` — last call.

## Scene skeleton

```js
import * as T from '/engine/styles/phosphor.js';
let tube;
export default {
  async setup() { tube = T.tube({ phosphor: 'amber' }); },
  draw(ctx, t, env) {
    const c = T.cues(env);
    T.clear(tube);
    T.text(tube, 0, 0, '$ ', { tone: 'dim' });
    const end = T.text(tube, 2, 0, 'npx ffmpeg-skill setup', { tone: 'bright', n: T.typed(t, 0.4, 50) });
    T.cursor(tube, end, 0, t);
    T.box(tube, 2, 3, 30, 9, { p: T.ep(t, c.s(1), 0.5), title: 'SKILL.md' });
    T.status(tube, tube.rows - 1, 'README.md:140', 'owner/repo @ sha7', { p: 1 });
    const cam = T.camera(t, [{ t: 0, zoom: 1 }]);
    T.room(ctx, cam, T.render(tube, { zoom: cam.zoom }), t);
    T.finish(ctx, t, { dur: env.dur });
  },
};
```

## What it suits

CLI tools, terminal workflows, slash-command pipelines, anything whose real life is text in a terminal or an agent's chat: install commands, sessions, file trees, generated files. Weak for big architectures (use `blueprint`).

## The voice

`am_fenrir` (Kokoro, American English): low, steady, a little deadpan — the friend who lives in the terminal. Plain words, the command names said as written, a dry joke at most once. Let the screen carry the detail; the voice carries the why.

## Gotchas

- **Cue words that are also the product name.** When the repo's name contains the cue word (a tool called Spec Kit, and the narration says "the spec"), `c.word('spec')` fires on the name: pass the occurrence, `c.word('spec', 2)`. Check `c.word()` against the timings when a cue fires too early.
- **Box titles need their knock-out:** `box()` blanks the cells under the title; text that overlaps a frame from outside won't. Keep labels a row clear of frames.
- **Status bars and long left text:** the right-hand text is placed from the right edge and will overprint the left one; keep `left.length + right.length + 3 ≤ cols`.
- **Scanline moiré** appears if the tube is drawn small with scanlines on; `render({ zoom: cam.zoom })` handles it — always pass the zoom.
- **The tube floor** (`col.floor`) lifts pure black to warm phosphor black; don't draw `#000` panels on the screen, they look like holes. Use `fill: true` on boxes (screen black).
- **Content near the edge** gets bent by the curvature and dimmed by the vignette; stay inside the default padding (≈ 112 × 96 px).
- **Performance:** each frame uploads the 1920 × 1080 screen to the GPU once (a few ms) plus a quarter-size blur; fine for parallel render workers. One WebGL context per page, created on first `render()`.
- The block-letter font covers A–Z, 0–9, `-`, `/`, `.` and space; other characters render blank.
