# Style: glass, and its kit

**One sentence:** the repository made physical in a dark studio — its real files on lit glass over a reflective floor, beside real objects, filmed by a slow camera with depth of field.

`glass` is the git frame's default look. Kit: `engine/gitkit.js` (three.js) with `engine/gitui.js` (2D faces and screens). Reference video: `examples/superpowers/`. Voice: `af_heart`. Procedure: `frames/git/playbook.md`.

The paper frame is paper on a light desk. `glass` is glass and light in a dark room. Keep them apart: no paper textures, no highlighter, no cream backgrounds here.

## The world

- **The studio** (`K.studio()`): near-black room, a floor that mirrors softly and fades into haze, a warm key light from the upper left, a cool rim from behind, a faint glow on the far backdrop, slow dust in the light. It is always the same room: it is the style's signature.
- **Glass cards** (`K.glass`): the unit of a repository. A file, a skill, a spec, a message, a step. Dark translucent face with self-lit text (always readable), clear-coated glass body that catches the lights and reflects in the floor. Cards stack, fan out, slide, line up, light up. Their face shows *real* content: file paths, code, markdown, quoted from `repo/src/`.
- **The display** (`K.display`): a real studio display on a stand. Its screen shows the repo in use: a terminal, an agent session, an editor. Terminal text is real commands from the README; sessions that are invented are labelled "example".
- **Real objects** when a metaphor needs one: keycap tiles for tokens (`K.tile`), a plinth, a gauge, a stack of documents, a crowd of small lights. Build them from simple meshes with real materials (matte, metal, glass). No people, no mascots, no faces, no cartoon characters.
- **Light as meaning.** The accent light (`S.lights.accent`, green by default) and emissive beams (`K.beam`) mark what is active. Green = the repo's effect / success, amber = attention / cost, red = the problem, blue = data / input. One meaning per colour in the whole video (the briefing's colour key).

## Camera and motion

- Slow, eased moves (`S.cam(t, keys)` with `K.camKeys`): push-ins on what the voice names, pull-outs to show the whole mechanism, orbits for a reveal. Cuts (`cut: true`) are allowed at sentence starts.
- Depth of field is part of the look: `blur` 0.8–1.4 on most shots, focus on the object the voice talks about (`focus: [x,y,z]`). `blur: 0` when the viewer must read a lot of text across the frame.
- Motion has weight: things arrive with `K.ease.out` or `K.ease.back`, travel with `K.ease.inOut`, never linear, never pop. Stagger groups (`i * 0.05 s`).
- Every 3–4 seconds something changes: a card arrives, the camera moves, a line types, a light comes on. Never a frozen frame.

## Type over the picture (2D, drawn after `S.render`)

- `K.scrim(ctx, { x, y, w, h, alpha })` — soft dark ellipse behind type when the picture under it is busy.
- `K.caption(ctx, text, { kicker })` — the line to remember, lower left, one at a time. Not subtitles.
- `K.label(ctx, S, at, text)` — a short tag on a 3D point with a leader line.
- `K.stat(ctx, value, line, { src })` — the moment the voice says a number.
- `K.chapter(ctx, kicker, title)` — optional opener for a segment.
- `K.source(ctx, 'owner/repo @ sha7 · path')` — whenever repo content is on screen.
- Sans (system SF Pro) for captions and labels, mono (SF Mono/Menlo) for anything that is code, a path, a command or a repo name.
- Minimum readable size: 26 px on the final frame for text the viewer must read; screen and card text must be large enough after perspective (check stills at 100 %).

## Kit API (`/engine/gitkit.js`, `/engine/gitui.js`)

```js
import * as K from '/engine/gitkit.js';
const { THREE, UI, PAL, FONTS } = K;
```

**Set and camera**
- `const S = K.studio({ fog: [7, 20], reflect: 0.22, env: 0.35, motes: 140 })` → `{ scene, camera, root, lights: { key, rim, fill, accent }, cam(t, keys), shot(k, t), render(ctx, alpha, t), project(p) }`. Add your meshes to `S.root`. Several studios per scene are fine (cut between them).
- `S.cam(t, [{ t, pos:[x,y,z], look:[x,y,z], fov?, focus?, blur?, cut?, ease? }, …])` — eased keys in segment seconds; `ease` on the destination key: `'inOut'` (default, cubic) · `'smooth'` (gentler peak speed, for long glides) · `'out'` · `'linear'`.
- `K.orbit(target, angle, dist, height, { fov, blur })` → a key.
- `S.render(ctx, 1, t)` — renders and composites into the frame; pass `t` so the dust moves.
- `S.project([x,y,z] | Object3D)` → `{ x, y, behind }` screen px.

**Props**
- `K.glass({ w, h, d, res, tint, opacity, clearcoat, solid, draw: (g, pw, ph) => … })` (`solid: true` = the face hides what is behind it; `clearcoat` < 1 = softer reflections) → Group with `.repaint(fn, key)`, `.glow(brightness, alpha)`, `.face` (CanvasTexture). `res` = canvas px per metre (default 1400). Repaint only when content changes and give a key (`Math.floor(t * 30)` for typing, a string for static).
- `K.display({ w = 1.2, res = 1600, bright })` → Group with `.paint(fn, key)`, `.at(px, py)` (world point of a screen pixel), `.userData { sw, sh, yC, pw, ph }`. Screen centre is at height `yC` above the group origin.
- `K.tile({ text, h, color, ink, tint, clearcoat })` → a keycap-like glass block with a word (tokens, chunks, labels in 3D); `.rim(color, k)` tints its edge.
- `K.setOpacity(object3D, a)` — fade a whole prop.
- `K.facePt(card, px, py)` — world point of a pixel on a card's face (aim labels and beams at a line of text).
- `K.faceCamera(obj, S.camera, k, base)` — turn a card about its y axis toward the camera (call after `S.cam`), so read text faces the viewer. With k < 1 pass `base` (the card's own angle) or set `rotation.y` every frame first: blending from last frame's value is not pure.
- `K.fan(i, n, p, { from, center, radius, spread, lift, stagger })` → `{ pos, ry, p }` for a stack of cards unfolding on an arc.
- `K.plinth(w, h, d, color)`, `K.beam(color, r)` (`.set(a, b, p, alpha)`), `K.rb(w, h, d, r)`, `K.mat(color, { rough, metal, emissive, ei, alpha })`, `K.add(parent, geo, mat, x, y, z, { rx, ry, rz, cast, receive })`, `K.canvasTex(w, h)`.

**Time and narration**
- `const c = K.cues(env)` → `c.s(i)` / `c.e(i)` sentence start/end, `c.word('skill', n)` start of the n-th occurrence, `c.at(t)` sentence index, `c.list`.
- `K.ep(t, start, dur, ease)` eased progress, `K.prog`, `K.smooth`, `K.lerp`, `K.clamp`, `K.ease.{out,inOut,back,spring}`, `K.rnd(seed)` seeded random, `K.hash(n)`.

**2D on faces and screens** (`UI.*`, all draw into a rect and return the y where they ended)
- `UI.glassFace(g, w, h, { title, size, r })` → standard card face; returns the y where content starts.
- `UI.windowFrame(g, x, y, w, h, { title, s })` → window chrome; returns the content rect.
- `UI.terminal(g, x, y, w, h, lines, { size, typed, cursor, from })` — lines `{ t, c: 'cmd'|'out'|'dim'|'ok'|'err'|'warn'|'info'|'claude'|'user', p?, gap? }`; `typed` = visible characters (typing effect).
- `UI.code(g, x, y, w, h, src, { lang: 'md'|'js'|'py'|'sh'|'yaml', size, from, scroll (fractional lines), numbers, numberFrom (real number of the first line), wrap (soft wrap), hl: [lineIdx], reveal, dimOthers })`.
- `UI.md(g, x, y, w, h, markdown, { size, reveal })` — rendered markdown.
- `UI.chat(g, x, y, w, h, [{ who: 'user'|'agent'|'tool', text, n }], { size })` — an agent session.
- `UI.fileTree(g, x, y, w, h, paths, { size, hl, reveal, dim })`.
- `UI.repoHead(g, x, y, w, meta, { size })` — owner/name, description, stars · licence · language.
- `UI.bar(g, x, y, w, h, frac, { color })`, `UI.rrect`, `UI.wrap`.
- `PAL` colours: `bg panel panel2 line text dim faint green amber red blue violet cyan pink`. `FONTS`: `sans mono serif`.

**Repo data and brand**
- `const R = await K.loadRepo(env)` in `setup` → `{ meta, paths, readme, file(path) }` (`file` fetches from `repo/src/` at the pinned commit).
- `K.brand(ctx, { alpha })` — the wordmark, top left: the first ~3 s of `hook`.
- `K.endCard(ctx, meta, { p, line })` — the closing card, last ~5 s of `verdict` (over the final `(pause 2)`). Every video uses it unchanged.

**Finish**
- `K.finish(ctx, t, { dur: env.dur, fadeIn: 0.4, fadeOut: 0.4 })` — last call of every `draw`: vignette, grain, fades from/to black at the segment edges.
- `K.dip(t, t0)` + `K.black(ctx, k)` — a dip to black inside a segment.

## Scene skeleton

```js
import * as K from '/engine/gitkit.js';
import { D } from './_data.js';            // shared excerpts, numbers, palette for this video
const { THREE, UI, PAL, FONTS } = K;
let S, card;
export default {
  async setup(env) {
    S = K.studio();
    card = K.glass({ w: 0.9, h: 0.6, draw: (g, w, h) => { const y = UI.glassFace(g, w, h, { title: 'skills/brainstorming/SKILL.md' }); UI.code(g, 40, y, w - 80, h - y - 30, D.skill, { lang: 'md', size: 24, numbers: false }); } });
    S.root.add(card);
  },
  draw(ctx, t, env) {
    const c = K.cues(env);
    const p = K.ep(t, c.word('skill') ?? 1, 0.8, K.ease.back);
    card.position.set(0, 0.6 + (1 - p) * 0.3, 0); card.glow(1, p);
    S.cam(t, [{ t: 0, pos: [0, 0.8, 2.4], look: [0, 0.6, 0], blur: 1 }, { t: env.dur, pos: [0.3, 0.7, 1.8], look: [0, 0.6, 0], blur: 1.2 }]);
    S.render(ctx, 1, t);
    K.caption(ctx, 'The whole skill is one markdown file.', { p: K.ep(t, c.s(1), 0.6) });
    K.source(ctx, 'obra/superpowers @ 22f0b46 · skills/brainstorming/SKILL.md', { alpha: p });
    K.finish(ctx, t, { dur: env.dur });
  },
};
```

## Set pieces

If several segments show the same object (a gate, a store, a meter), the producer or the first author puts its builder in `scenes/_set.js` and every segment imports it, so the object looks the same across cuts (`examples/superpowers/scenes/_set.js` holds that video's gates, shelf and rack). Never let a recurring object be a blank glowing slab: every object the narration names carries its name or its content on a face.

## Gotchas

- World positions (`getWorldPosition`, `localToWorld`, helpers like `gate.center()`) read stale matrices until something updates them: call `S.scene.updateMatrixWorld(true)` after positioning props and before reading world points in `draw`.
- A camera in front of a gate or frame's plane gets its posts through the subject: check the camera side of every opening.
- three.js r186 reserves `Object3D.pivot` and `.static`: assigning either on your own Group silently gives it NaN world positions (the object vanishes). Store custom data under `userData` or other names.
- Solid cards alpha-test their face at 0.5, so fading them by alpha across 0.5 pops. Dim them by brightness (`card.glow(k, 1)`, as `examples/superpowers/scenes/01-hook.js` does), or lower the alpha test with the opacity: `card.faceMat.alphaTest = Math.max(0.001, 0.5 * a); card.faceMat.depthWrite = a > 0.99; card.glow(k, a)`.
- Additive or transparent objects that don't write depth get blurred by the depth of field as if they sat at the backdrop's depth (a light cone becomes a white pillar). Give such objects `depthWrite: true`, or keep them out of strong blur.
- A card face with fill alpha below 1 lets bright text behind it show through: use `solid: true` **and** a fill alpha of 1 for cards that overlap other cards.
- Pills/tags reading "example" or "illustration" are neutral grey: amber and red carry meaning in the colour key.
- `draw` is a pure function of `t`: frames render out of order on parallel workers. No state that accumulates between frames; compute positions from `t`.
- Build meshes, materials and canvas textures once in `setup`. Repainting a big canvas every frame is slow: repaint only when the visible content changes (typing → key `Math.floor(t * 30)`; static → a string key).
- Transparent glass sorts by distance: cards very close together can flicker in order. Keep ≥ 1 cm between parallel cards or set `renderOrder`.
- Text on a card seen at a steep angle becomes unreadable: turn the card to the camera (`card.lookAt(camera.position)` on its y axis) when the viewer must read it.
- The floor mirrors everything: a looking-down camera sees reflections upside down; frame so the real object, not its reflection, carries the shot.
- Anything near the frame edge gets clipped by labels and vignette: keep text 80 px inside the frame.
- `fetch` repo files in `setup` (`/${env.ep}/repo/src/<path>`) or put excerpts in `_data.js`; never make up file contents.
- Git videos render with the GPU on by default (`frames/git/frame.json`). A scene that needs more than 3 s per frame is too heavy: fewer cards, smaller canvases.
