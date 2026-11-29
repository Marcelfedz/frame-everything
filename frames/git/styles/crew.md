# Style: crew

**One sentence:** the repository's agents as a crew of tiny clay characters at work in a bright daylight studio — each role its own colour and accessory, the work itself as chunky printed cards and blocks, the payoff a whole floor of them.

Kit: `engine/styles/crew.js` · reference video: `examples/browser-use/` (shared set pieces in `scenes/_crew-set.js`) · voice `am_puck`. Procedure: `frames/git/playbook.md`.

It must never look like `glass` (dark room, lit glass, reflective floor) or the paper frame (paper on a desk). No isometric floating islands, no HUDs, no health bars, no pixel sprites. Playful, but every shot explains something.

## References

- **Primer's blob simulations**, for the spirit only: simple round characters whose eyes do the acting, crowds that make a system visible. Our characters are our own design (gumdrop body, lids, blush, role accessories).
- **Product photography on a cyclorama sweep**: one continuous pastel surface, a big soft key, contact shadows. The studio is the style's signature, the same way the dark room is for `glass`.
- **Stop-motion clay** for materials and timing: matte plasticine with a faint lumpy surface, anticipation and squash before every move.

## The world

- **The cyclorama** (`C.studio()`): a round bowl with no seams, warm sand floor `PAL.floor` sweeping up through a 4.5 m cove into a lighter wall `PAL.wall`. Any camera angle sees an endless soft studio; a light warm haze (fog 11–34 m) gives wide shots depth.
- **Light**: one big soft spot key from the upper left front (a pool of daylight on the floor that falls off into the cove, soft VSM shadows), a warm hemisphere bounce, a cool rim from behind. GTAO adds the gentle contact darkening where things meet the floor; every agent also carries a contact blob that shrinks and fades when it leaves the ground.
- **Objects are clay**: `C.block` (chunky rounded block with a printed face), `C.card` (thick rounded card, printed front and back), `C.blocks` (instanced desks/crates), `C.check` / `C.cross` (a roll of clay bent into ✓ or ✗). Print is dark ink on cream: real file names, paths, skill names, quoted from `repo/src/`.
- **The work moves physically**: cards are tossed, carried on heads, stood on desks; checks pop above what passed; a desk rises when its task starts.

## Palette

| Token | Hex | Meaning |
|---|---|---|
| `floor` / `wall` | `#F3E3D1` / `#F8EEE3` | the studio (never a meaning) |
| `paper` / `clay` | `#FFFAF1` / `#F7EDDF` | cards, blocks, desks |
| `ink` / `ink2` | `#2B2421` / `#6E625A` | type and print |
| `check` | `#34B567` | done, passing, approved (the clay ✓) |
| `fail` | `#E5484D` | failing, problem (the clay ✗) |
| `sun` | `#FFC23A` | the lead / orchestrator |
| `cobalt` | `#3F78FF` | implementer (hard hat) |
| `grape` | `#9063F2` | reviewer (magnifier) |
| `aqua` | `#27BFD9` | planner (clipboard) |
| `tangerine` | `#FF8A3D` | tester (sideways cap) |
| `bubble` | `#FF7DB8` | scout / researcher (beanie) |

Rules: agent colours are identities, never meanings, so green and red are never agent bodies. In a hero shot each role keeps its colour; in a crowd (`C.CROWD`) bodies vary across the palette and the accessory carries the role. `sun` stays the lead's. Builders are never tangerine (it fights the orange hard hat). Segment edges dip to `PAL.fade` (cream), not to black.

## The characters

**Anatomy** (an agent is 0.364 m tall, 0.286 m wide; `C.AGENT`): a gumdrop of clay, widest low down, a flat contact patch. Two big glossy eyes set close together in the upper third, black pupils with a catchlight, body-coloured clay eyelids (upper and lower), a small dark mouth, two soft blush dots. **No arms, no hands, no feet.** Agents push with their body, carry things balanced on their head, or a prop floats beside them (magnifier, clipboard).

**Roles and accessories** (`C.ROLES`): `lead` headset with a mic boom · `builder` orange hard hat · `reviewer` floating brass magnifier · `planner` floating clipboard · `tester` cap worn sideways · `scout` knitted beanie with a pompom. Add a role by adding a case to `accParts()` in the kit; keep the accessory readable as a silhouette from the front.

**Expressions** (all `pose()` fields, 0..1 unless noted):
- `look` — the pupils aim at a world point (the camera, another agent, the card being read). Eyes alone cover ±0.75 rad; for anything further, turn the body with `yaw`. Tiny automatic saccades keep the gaze alive.
- `blink` is automatic (seeded, ~every 3 s, sometimes double); `lid` lowers the upper lids (0.3–0.4 = focused at work, 0.6 = sleepy); `happy` raises the lower lids into a smile squint; `wink` closes the eye on the viewer's left.
- `smile` −1 (frown) … 1 (big grin), default 0.55; `open` opens the mouth (surprise, cheer, catching something).
- `inspect` brings the magnifier in front of the eye, which grows behind the lens.

**Motion vocabulary** (pure functions of `t`, combine freely):
- `C.drop(t, landAt, pos)` — falls in from above, stretched, big squash on landing, settles. Pair with `C.puffs` for clay crumbs.
- `C.pop(t, t0)` — appears out of the floor with overshoot: a **fresh** agent (a new subagent, a spawned worker).
- `C.hop` / `C.hops` — anticipation squash, stretch in the air, squash on landing, damped spring; `tilt` leans into the travel and follows through.
- `C.idle(t, seed)` — breathing and a slow sway: multiply it into every pose so nobody is ever frozen.
- `C.wiggle(t, t0)` — a happy shimmy for a success; a bow is `bow: 0.4` eased up and back; a nudge/shove is a quick `tilt` toward the thing pushed.
- Working = small rapid hops in place + `lid ≈ 0.4`. Done = `happy` + look at the camera.
- Groups move with stagger (`i * 0.05 s`); waves across a crowd use a fixed step (0.09–0.13 s).

## Camera and motion

- Eye level a little above the agents: camera 1.0–1.2 m high, 3–4.5 m away, `fov` 30, `blur` 0.45–0.9 (focus on whoever the narration names). Wide payoffs: `fov` 34, `blur` ≤ 0.55, camera ~1.5 m high over a foreground subject's shoulder.
- Slow eased moves with `S.cam(t, keys)`; a straight cut (`cut: true`) on a sentence start is the clean way to reset a composition (and to move props or extras out of shot). The kit adds a slow drift, so the frame is never still.
- Something changes every 3–4 s: a drop, a toss, a hop, a check, a label, the camera.
- Characters face the camera more than they face their travel: blend at most ~0.35 of the travel direction into `yaw`, and stage entrances so agents come toward the lens, not away from it.
- A crowd shot must be honest about concurrency. If the repo runs workers one at a time (superpowers' subagent-driven development does), show the crowd as a time-lapse wave, not a simultaneous swarm.

## Type

- Words: **Poppins** 700/800 when it is installed on the rendering machine (the kit falls back to Avenir Next, then Helvetica), dark warm ink with a soft cream halo. Paths, commands, skill and repo names: SF Mono.
- `C.caption` lower left by default; move it up (`y: 230`) when the lower left is busy. One caption at a time; a mono kicker can carry the real file or skill name.
- `C.label` pins a name to an agent or object (dot in the agent's colour, leader line, optional mono `sub`). Labels clamp inside the frame.
- Read text ≥ 26 px on screen. A card 0.44 m wide read from ≤ 3 m with 60–74 px canvas type (res 1800) lands at ~30 px. Cards the viewer only needs to recognise (a crowd's briefs) can be smaller.
- No coloured accent stripes, no decorative number pills, no third-party logos. Hierarchy from size, weight and mono/sans.

## Kit API (`/engine/styles/crew.js`)

```js
import * as C from '/engine/styles/crew.js';
const { THREE, PAL } = C;      // also re-exported from gitkit: cues, ep, ease, rnd, hash, clamp, lerp, smooth, prog, camKeys, loadRepo
```

**Set and camera**
- `const S = C.studio({ floor, wall, key = 3.9, fill = 0.64, rim = 1.0, ao = 0.75, env = 0.45, fog: [11, 34], center: [1.2, 0, -0.5], span = 6.5 })` → `{ scene, camera, root, cyc, lights: { key, fill, rim }, cam(t, keys), shot(k, t), render(ctx, alpha, t), project(p), lightAt(center, span) }`. Add meshes to `S.root`. `lightAt` aims the pool of light (and its shadows) where the action is.
- `S.cam(t, [{ t, pos, look, fov?, focus?, blur?, cut?, ease? }, …])` · `C.orbit(target, angle, dist, height, o)` → a key.
- `S.render(ctx, 1, t)` · `S.project([x,y,z] | Vector3 | Object3D)` → `{ x, y, behind }`.

**Agents**
- `C.agent({ role, color?, acc?, seed? })` → one character; `.pose(P)`, `.top()` → `{ pos, quat }` (head top, for carrying).
- `C.crowd([{ role, color?, acc?, seed? }, …])` → many characters, instanced (one draw call per body part for the whole crowd); `.pose(i, P)`, `.top(i)`.
- `P = { pos: [x,y,z], yaw, tilt: [dx, dz], bow, sy, scale, ground, look, t, blink?, lid, happy, smile, open, inspect, wink, hide }` — `pos` is the feet; `sy` squash/stretch with volume kept; `ground` = floor height under the agent (for its contact blob); always pass `t`.
- `C.ROLES`, `C.CROWD`, `C.AGENT` (`height`, `radius`, `eyeY`).

**Motion** (all → `{ pos, sy, tilt, … }` you feed into `pose`)
- `C.hop(t, t0, from, to, { dur = 0.4, h = 0.14, antic = 0.12, squash = 0.2 })` → `{ pos, sy, tilt, air, done }`
- `C.hops(t, t0, from, to, n = 2, { gap, …hop })`
- `C.drop(t, landAt, to, { h = 1.4, fall = 0.42, squash = 0.3 })` → `{ pos, sy, tilt, vis, air }` (hide while `vis === 0`)
- `C.pop(t, t0, { dur = 0.5 })` → `{ scale, sy }` · `C.wiggle(t, t0, dur)` → `{ yaw, sy }` · `C.idle(t, seed)` → `{ sy, tilt }` · `C.blink(t, seed)`
- `C.yawTo(from, to)` · `C.yawMix(a, b, k)` · `C.arc(t, t0, dur, a, b, h)` → `[x,y,z]` (tosses) · `C.carry(obj, agent, t, { h, lift, yaw, wobble })`

**Props**
- `C.block({ w, h, d, r, color, res, draw(g, pw, ph) })` → origin at the floor; `.paint(fn, key)`, `.face` (its print: fade with `.face.material.opacity`), `.top`.
- `C.card({ w = 0.34, h = 0.23, d = 0.026, color, res = 1800, draw, back })` → origin at its centre; `.paint`, `.paintBack`.
- `C.check({ size, color })`, `C.cross({ size, color })`, `C.CHECK_GEO()`, `C.CROSS_GEO()` (for instancing).
- `C.blocks(n, { w, h, d, r, color })` → InstancedMesh, `.place(i, x, y, z, ry, s)` (s = 0 hides).
- `C.instanced(geo, n, material)` → `.place(i, x, y, z, rx, ry, rz, s)`.
- `C.puffs(maxEvents, { balls = 6, r = 0.018 })` → `.pose(t, [{ t0, pos, size }])` clay crumbs on landings.
- Materials and geometry: `C.clay(color, { rough, bump, sheen })`, `C.plastic(color)`, `C.rb(w, h, d, r)`, `C.slab(w, h, d, rc)`, `C.canvasTex(w, h)`, `C.setOpacity(obj, a)`.
- Printing inside `draw` callbacks: `C.text(g, str, x, y, { size, weight, font: 'round'|'mono', color, align, maxW, tracking })`, `C.wrap(g, str, maxW)`.

**Type over the picture**
- `C.caption(ctx, str, { p, kicker, y, size = 54, width })` · `C.label(ctx, S, at, str, { p, dx, dy, dot, sub, subMono })` · `C.title(ctx, kicker, str, { p })` · `C.source(ctx, 'owner/repo @ sha7 · path', { alpha })` · `C.brand(ctx, { alpha })` · `C.endCard(ctx, meta, { p, line })`.
- `C.finish(ctx, t, { dur: env.dur })` last in every `draw` (warm vignette, cream fades) · `C.dip(t, t0)` + `C.wash(ctx, k)` for a soft cut inside a segment.

## Scene skeleton

```js
import * as C from '/engine/styles/crew.js';
let S, lead, card;
export default {
  async setup(env) {
    try { await document.fonts.load('700 40px Poppins'); } catch { /**/ }
    S = C.studio();
    lead = C.agent({ role: 'lead', seed: 3 }); S.root.add(lead);
    card = C.card({ w: 0.44, h: 0.3, draw: (g, w, h) => C.text(g, 'task-1-brief.md', w * 0.06, h * 0.35, { font: 'mono', size: 70 }) });
    S.root.add(card);
  },
  draw(ctx, t, env) {
    const c = C.cues(env);
    S.cam(t, [{ t: 0, pos: [0.3, 1.1, 4.2], look: [0, 0.35, 0], blur: 0.6 }, { t: env.dur, pos: [0.1, 1.0, 3.8], look: [0, 0.35, 0], blur: 0.6 }]);
    const d = C.drop(t, 0.4, [0, 0, 0]), id = C.idle(t, 0);
    lead.pose({ pos: d.pos, sy: d.sy * id.sy, tilt: id.tilt, look: S.camera.position, happy: C.ep(t, c.s(1), 0.3), t, hide: d.vis === 0 });
    card.position.set(0, lead.top().pos.y + 0.15, 0);          // pose first, then read top()
    S.render(ctx, 1, t);
    C.caption(ctx, 'One line to keep.', { p: C.ep(t, c.s(1), 0.5) });
    C.finish(ctx, t, { dur: env.dur });
  },
};
```

## Which repos it suits

Anything where the explanation has a *who*: multi-agent frameworks and orchestrators, subagent workflows, agent crews and swarms, job queues and worker pools, CI pipelines with stages, review/approval flows, plugins that dispatch tasks. Roles map to accessories; the mechanism becomes a hand-off between characters; scale becomes a floor full of them.

Poor fit: a single-binary CLI with no actors (use `phosphor`), a data structure or algorithm library (`blueprint`), infrastructure where the honest picture is plumbing (`glass`). Don't invent characters for a repo that has none.

## Voice and tone

Kokoro `am_puck`, narration header `voice: am_puck`. Talk to the viewer as "you", plain words, short sentences, one light joke when it lands ("give your coding agent a crew, and some manners"). Still educational and still sourced: every claim from the briefing or README, attributed when it is the repo's own claim. The characters can be cheeky; the facts can't.

## Gotchas

- **VSM shadow acne**: three.js renders every shadow *receiver* into the VSM map too, in half floats. With a perspective spot at near 2 / far 40 the depth steps were ~4 cm: rings on the cove and stripes on the floor. The kit keeps near/far tight (5.5–21) around the default light position; if you move the light far (`lightAt` with a big span, or a custom position), check the floor for stripes.
- **GTAO sees transparent meshes as solid.** The kit's AO pass skips anything with `userData.noAO = true` (decals, contact blobs, lenses). Set it on any transparent or decal mesh you add, or it casts dark halos.
- **Pose before you read.** `agent.top()` returns the pose from the last `pose()` call: pose an agent before anything that rides on it or looks at it in the same frame. Pose every agent and every instanced prop every frame: an unposed instance keeps the previous frame's matrix, which is not pure on parallel render workers.
- **Canvas font sizes are pixels**, not metres: when one `draw` function paints cards at different `res`, scale the sizes with the canvas width (`examples/browser-use/scenes/_crew-set.js` does `k = w / 1000`).
- **Hats must clear the eyes.** A brim at eye height makes the character look sleepy or cross. The kit's hats sit at y ≈ 0.29 and tip back; keep any new accessory above `AGENT.eyeY + 0.055`.
- **Low cameras exaggerate the resting lids.** At eye level the upper lid cap reads heavy; keep the camera a little above the agents (1.0–1.2 m for agents on the floor).
- **Travel hides faces.** An agent hopping away from the camera shows its back for the whole move. Stage entrances toward the lens.
- **A titled block in a wide or angled shot** reads as a skewed, cut-off word. Fade its print (`block.face.material.opacity`) once the title has done its job, ideally at a cut.
- **Falling agents cast their shadow far from where they land** (key from the upper left): a nice anticipation cue, but keep drops away from the brand corner and captions.
- **Poppins is a local font.** A machine without it falls back down the font stack (Avenir Next is slightly wider): leave `maxW` on printed text so nothing overflows.
- Cost: ~1 s per frame on the GPU with 55 agents on screen. A hero agent is ~20 draw calls; a crowd of any size is ~25.
