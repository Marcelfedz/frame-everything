# Git frame styles

Every repo video picks its own look. The pipeline, the story arc, the rights rules and the facts discipline stay the same for every style; the world, the motion vocabulary, the tone and the voice change. `bin/frame styles` lists them, and `frames/git/frame.json` holds the same list.

| Style | One line | Kit | Guide | Reference video | Voice | Suits |
|---|---|---|---|---|---|---|
| `glass` (default look) | The repo as lit glass in a dark studio, real objects, slow camera. | `engine/gitkit.js` + `engine/gitui.js` | `frames/git/style.md` | `examples/superpowers/` | `af_heart` | infrastructure, proxies, serious tools |
| `crew` | Small clay agents in a bright daylight studio, each role its own colour. | `engine/styles/crew.js` | `frames/git/styles/crew.md` | `examples/browser-use/` | `am_puck` | multi-agent repos, subagents, workflows with roles |
| `blueprint` | An engineer's blueprint that draws itself: line art, callouts, exploded views. | `engine/styles/blueprint.js` | `frames/git/styles/blueprint.md` | `examples/minimind/` | `bf_emma` | architecture, "how it's built", from-scratch repos |
| `phosphor` | Everything on a CRT: amber phosphor glow, ASCII diagrams, TUI panels (a green tube is a variant). | `engine/styles/phosphor.js` | `frames/git/styles/phosphor.md` | `examples/ffmpeg-skill/` | `am_fenrir` | CLI tools, terminal workflows |

## Choosing a style

The style is chosen from what the repo is about. `bin/frame new <github-url> --style <name>` pins it at intake. With `--style auto` (the default) the producer picks it and writes `style: <name>` in the briefing header with one line of why. Either way, the briefing header's `style:` line is the authority from then on. A video uses one style throughout; mixing kits inside a video is not allowed.

Rough guide: if the explanation has a *who* (agents, workers, reviewers), `crew`. If the *arrangement* is the explanation (layers, pipelines, a model built from scratch), `blueprint`. If the repo's real life is text in a terminal, `phosphor`. Otherwise, or when the honest picture is plumbing, `glass`. Don't invent characters for a repo that has none.

## Rules that hold in every style

- No coloured accent stripes on cards and no decorative number pills.
- No third-party logos, no project logos or README banner art as images.
- No isometric floating islands.
- No figures with hands unless the hands are anatomically believable (`crew` agents have none).
- Not gamey: no HUDs, sprites, quest logs, score counters or health bars.
- Text the viewer must read is at least 26 px on the final frame.

## Adding a style

1. Build a lab first: the kit in `engine/styles/<name>.js`, the guide in `frames/git/styles/<name>.md` (in the shape of the existing guides: the world, palette, camera and motion, type, kit API, scene skeleton, what it suits, the voice, gotchas), and a 15–20 s three-shot scene (the repo introduced, the mechanism, the payoff) in a local video folder such as `repos/_lab-<name>/`, with its contact sheet.
2. Open an issue or a pull request with the contact sheet and a short render. A real video uses the style only after the stills have been reviewed.
3. Add the style to `frames/git/frame.json` (`styles`) and a row to the table above.

A style is accepted into the repo once a whole video has been made in it and meets the bar in `CONTRIBUTING.md`; that video becomes its reference example.
