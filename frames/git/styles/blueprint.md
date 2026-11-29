# Style: blueprint

**One sentence:** the repository as an engineer's drawing that draws itself — white line art, lettering and callouts on deep blueprint paper, one orange pencil mark for the thing that matters, and a camera that travels across a single sheet.

Kit: `engine/styles/blueprint.js` (pure Canvas 2D, no three.js). Reference video: `examples/minimind/` (three sheets shared across segments in `scenes/_sheetA.js`, `_sheetB.js`, `_sheetC.js`). Voice `bf_emma`. Procedure: `frames/git/playbook.md`.

## References

Engineering general-arrangement drawings and their furniture (title block, zone frame, parts list, dimensions, leaders, centre and projection lines); the clarity of Animagraffs (one mechanism, labelled where it happens); draftsman's lettering on guidelines. Not "techy HUD": nothing glows except the pen tip, nothing scans, no circuit traces.

## The world

- **One sheet per segment.** Lay the whole segment out on one sheet first (`SHEET` default 4800 × 2700; a 4400 × 2475 sheet makes the pull-out read at zoom 0.44), then move the camera over it. Neighbouring segments may share a sheet and keep drawing on it, as `examples/minimind/` does. Everything that has been drawn stays drawn: the last shot of a segment is usually the camera pulling out to show the whole sheet, complete — that frame is the thumbnail.
- **The paper:** blueprint blue with an uneven wash, paper tooth, a 40 px grid (hairlines that stay 1 screen px at any zoom), fold creases, a vignette. `paper()` every frame, first.
- **Line art draws itself.** Construction lines first (faint, overshooting the corners), then the outline in white, then lettering, then the dimension or callout that explains it. A pen tip glows at the moving end of a stroke.
- **Drawing vocabulary** for software: a file or input = `doc()` (folded corner, greeked rows, `span()` to box "this part of the text"); a component or platform = `plate()` (a slab in elevation); several of the same thing = a row of `circle()`s; flow = `arrow()`; grouping = `brace()`; "the same thing in another place" = `projection()` lines; an assembly axis = `centerline()`; exploded views = plates separated along an axis (`explode()`); real code = `code()`; the real files = a parts list (`letter` + `line`, see `examples/minimind/scenes/_sheetB.js`); the repo facts = `titleBlock()`.
- **The orange pencil is the accent, and it is rare:** at most one or two marks per shot (`pencil.underline` under the code line that runs every round, `pencil.cross` + `pencil.note` for "not included"). If everything is orange nothing is.

## Palette (one job per colour)

| Token | Colour | Meaning |
|---|---|---|
| `INK.paper` | `#113f72` | the sheet (and knock-outs behind lettering) |
| `INK.line` | `#f2f9ff` | the drawing: outlines, lettering, arrows |
| `INK.cyan` | `#a9e2ff` | secondary information: file paths, sub-labels, dimensions, code labels |
| `INK.dim` / `faint` / `ghost` | white at 62 / 30 / 15 % | quiet labels / construction lines / guides |
| `INK.pencil` | `#ff9a45` | the one thing that matters in this shot |

No other colours. Meaning beyond that comes from line weight (3 px outline, 2 px leaders, 1.2 px construction) and lettering size.

## Camera and motion

- `B.camera(t, keys)` → `{ x, y, zoom, rot }` with keys `{ t, x, y, zoom, ease, cut }` in sheet px; zoom interpolates in log space, a slow drift is built in. `B.view(ctx, cam, fn)` draws world-space content.
- **Moves:** start close on the first thing drawn (zoom ~1.3), settle to zoom 1, pan to the next region at a sentence start (~1.2 s, `inOut`), drift slightly while things draw, pull out to the whole sheet at the end (`ease: 'smooth'`, ~1.8 s). One pan per sentence is plenty.
- **Reveal order inside a shot:** construction → outline → lettering → callout. Stagger groups by 0.14–0.3 s. A reveal is a stroke or letters appearing — never a fade-in of a finished drawing.
- **Pulses** (an agent acting, news travelling) are a single white ring expanding and fading (`ring()` in `examples/minimind/scenes/_sheetB.js`); no glow, no colour.
- Something new is drawn every 2–3 s. While the narrator explains one thing, the drawing of that thing is what moves.

## Type

- **Lettering** (`letter`, `title`, `callout`, labels): DIN Condensed Bold, UPPERCASE, 2 px tracking. Titles via `title()` (guidelines, outline, ink).
- **Mono** (SF Mono): file paths, code, action names, values — exact case, never uppercased.
- **Sizes are world px:** screen size = world size × zoom. Plan each region for the zoom it is read at: at zoom 0.95 nothing the viewer must read is under 30 world px; anything that must read on the pull-out (zoom ~0.4) is ≥ 150 world px. Small text on the pull-out is texture, and that's fine.
- Captions are usually lettered *into the sheet* (the general note). `B.caption()` exists for a screen-space NOTE box when the drawing under it is too busy.

## Kit API (`import * as B from '/engine/styles/blueprint.js'`)

**Time and data:** `B.cues(env)` (`.s(i)`, `.e(i)`, `.word('x', n)`, `.at(t)`), `B.ep(t, start, dur, ease)`, `B.ease.{linear,in,out,inOut,back,spring}`, `B.prog`, `B.smooth`, `B.lerp`, `B.clamp`, `B.rnd(seed)`, `B.hash`, `B.noise`, `B.loadRepo(env)`, `B.W`, `B.H`, `B.INK`, `B.FONT`, `B.SHEET`.

**Camera and sheet**
- `B.camera(t, keys, { drift })`, `B.view(ctx, cam, fn)`, `B.toScreen(cam, x, y)`, `B.visible(cam, margin)`.
- `B.paper(ctx, cam, { sheet, grid = 40, major = 5, folds = true })` — first call of every draw.
- `B.frame(ctx, sheet, { p, zones: [8, 4] })` — the border with zone numbers/letters (world space).

**Strokes** (all world space, all take `p` 0..1 and `seed`; `w` = stroke width, `color`, `wob` = wobble px, `tip` = pen tip on/off)
- `B.path(ctx, pts, { p, w = 3, color, wob = 1.1, seed, close, dash, alpha, tip, bow })` — the base: a hand-drawn polyline revealed along its length.
- `B.line(ctx, x1, y1, x2, y2, { over })`, `B.construct(...)` (faint, overshooting), `B.centerline(...)`, `B.projection(...)`.
- `B.curve(a, b, bend, n)` → points of a bent path (feed to `path`/`arrow`).
- `B.arrow(ctx, pts, { p, head = 24 })` — the head lands when the stroke arrives. `B.arrowhead(ctx, x, y, ang, { size })`.
- `B.box(ctx, x, y, w, h, { p, construct = true, fill })`, `B.circle(ctx, cx, cy, r, { p, mark = true, fill })`, `B.hatch(ctx, x, y, w, h, { p, gap, angle })`, `B.brace(ctx, x, y0, y1, { p, dir })` → tip `[x, y]`.

**Lettering**
- `B.letter(ctx, text, x, y, { size = 32, font = 'title'|'mono'|'sans', align, color, p, tracking, upper })` → width. Characters appear one by one.
- `B.measure(ctx, text, opts)`, `B.guides(ctx, x, y, w, size, { p })`, `B.title(ctx, text, x, y, { size = 200, p })` → width.

**Furniture**
- `B.dim(ctx, [x1,y1], [x2,y2], text, { off = -56, p, size, font = 'mono' })` — dimension: extension lines, a line growing from its middle, value lettered on it. `examples/minimind/scenes/_sheetA.js` dimensions the repo's title with its star count.
- `B.callout(ctx, at, knee, text, { p, size = 34, sub, subSize = 28, subFont = 'mono', marker = 'dot'|'arrow'|'none', dir })` — leader to a knee, a shelf, lettering on the shelf, sub-line under it. The shelf runs away from `at` unless `dir` says otherwise: check that the leader doesn't cross its own text.
- `B.doc(ctx, x, y, w, h, { p, title, rows, gap, seed })` → rows `[{ x, y, w }]`; `B.span(ctx, row, from, to, { p })` → `{ x, y, w, h, cx, cy }`.
- `B.plate(ctx, x, y, w, h, { p, pText, alpha, title, sub, thick })`, `B.explode(i, n, p, { gap })`.
- `B.network(ctx, nodes, edges, { p })`, `B.code(ctx, x, y, text, { p, size = 28, label, hl, hlP })`, `B.titleBlock(ctx, x, y, w, rows, { p, rowH })`.

**Pencil (the accent)** — `B.pencil.path(ctx, pts, o)`, `.circle(ctx, cx, cy, rx, ry, o)`, `.underline(ctx, x, y, w, o)`, `.cross(ctx, cx, cy, s, o)`, `.tick(ctx, x, y, s, o)`, `.arrow(ctx, a, b, o)`, `.note(ctx, text, x, y, { size, align, p })`. Textured orange strokes with a slight double line.

**Screen space** — `B.source(ctx, text, { alpha })` (bottom right, on a knock-out), `B.caption(ctx, text, { kicker, p })`, `B.brand(ctx, { alpha })` (first ~3 s of the hook), `B.endCard(ctx, meta, { p, line })` (last ~5 s of the verdict: the title block, full screen), `B.finish(ctx, t, { dur, fadeIn, fadeOut, vignette = 0.45, grain = 0.04 })` — last call of every draw.

## Scene skeleton

```js
import * as B from '/engine/styles/blueprint.js';
const SHEET = { w: 4400, h: 2475 };
export default {
  async setup(env) { /* build data: node positions, rows, excerpts */ },
  draw(ctx, t, env) {
    const c = B.cues(env);
    const cam = B.camera(t, [{ t: 0, x: 900, y: 600, zoom: 1.2 }, { t: c.s(1), x: 2600, y: 1200, zoom: 0.95 }, { t: env.dur - 1, x: SHEET.w / 2, y: SHEET.h / 2, zoom: B.W / SHEET.w, ease: 'smooth' }]);
    B.paper(ctx, cam, { sheet: SHEET });
    B.view(ctx, cam, () => {
      B.frame(ctx, SHEET);
      B.title(ctx, 'repo-name', 170, 520, { size: 250, p: B.ep(t, 0, 1.5) });
      B.box(ctx, 2200, 900, 600, 300, { p: B.ep(t, c.word('engine') ?? 6, 0.8, B.ease.inOut) });
      B.callout(ctx, [2800, 1000], [2900, 820], 'the engine', { p: B.ep(t, 7, 0.8), sub: 'src/engine.py' });
    });
    B.source(ctx, 'owner/repo @ sha7 · src/engine.py', { alpha: 1 });
    B.finish(ctx, t, { dur: env.dur });
  },
};
```

## What it suits

Architecture and "how it's built": pipelines, services talking to each other, layered systems, from-scratch implementations, anything where the *arrangement* is the explanation. Weaker for CLI-session repos (use `phosphor`).

## The voice

`bf_emma` (Kokoro, British English): calm, a little dry. The tone is a friendly engineer walking you round the drawing: "you", plain words, one dry joke per segment at most (in `examples/minimind/scenes/03-idea.js`, the README's Lego line is lettered big, a brick airplane draws under it, and an airline seat beside it is struck out: *first class · not included*). A drawn object crossed out in pencil is a good way to say what a repo is not. Drawing-room humour works well: dimension the repo name by its stars, "scale: not to scale", parts lists with a deadpan row.

## Gotchas

- **Staggered reveals and float residue.** `clamp(x * 1.3 - 0.3)` can stop at 0.9999999 and leave a pen tip glowing on a finished line. `path()` snaps p > 0.999 to 1; keep your own stagger maths reaching ≥ 1 at the end (`clamp(p * (1 + k) - i * k / n)`).
- **Exploding a drawn part:** don't redraw the moving copy with a reveal — its top edge strikes through whatever it passes. Draw the copy whole with an alpha ramp (`plate({ p: 1, alpha })`) and letter its title once it has left (`pText`).
- **Callout direction:** the shelf runs away from `at` by default; when the knee is left of the target the text goes left and can land on your drawing. Pass `dir` explicitly and check the leader doesn't cut through the sub-line.
- **Projection lines through text:** break them around title bands (draw two segments instead of one line).
- **Lines converging on a row** (many sources → many targets) turn into spaghetti. Group with `brace()` and one arrow, or nest curves so they never cross.
- **Plan for the pull-out from the start.** Lay out regions so the full sheet balances (title top-left, mechanism centre, payoff and title block right); leave no quadrant empty, or fill it with honest furniture (parts list of real files, general note).
- **Vignette** darkens the frame edges; at zoom 1 a title near the left edge greys out if the vignette is strong. Default 0.45 is the ceiling.
- `B.view` sets the zoom the primitives use for hairlines and the pen tip: draw world content only inside it.
- Repainting is not an issue (pure 2D, ~10 ms per frame), but keep densified paths reasonable: thousands of lines per frame start to cost.
