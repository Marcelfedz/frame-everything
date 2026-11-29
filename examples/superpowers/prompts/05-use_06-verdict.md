# Prompt — superpowers · 05-use + 06-verdict

You write `scenes/05-use.js` and `scenes/06-verdict.js`. Read first: `frames/git/scene-author.md`, `briefing.md` (facts, guardrails, colour key, recurring objects), `narration.md`, `scenes/_data.js` (import `{ D }`), and `frames/git/style.md`. Time every beat from `K.cues(env)`; the times below are only for orientation (audio of 2026-11-26). `c.word(w)` returns the first occurrence in the segment; pass `n` for later ones.

Colour key (from `D.colors`): green = passed / the repo's effect · red = failure · amber = waiting on you or cost · blue = your input · violet = a fresh subagent · white = the agent.

**Shared geometry with pair B:** the gate corridor (five gates at x = 0, z = 0 … −4.4, in `D.gates` order, lintels with skill names, light bars at y 0.55), entrance plate, artefact rack and display are defined in `D.pos` and described in `briefing.md` §7. If pair B wrote `scenes/_corridor.js`, you may import it read-only; otherwise build the same geometry from `D.pos`.

---

## 05-use (46.9 s)

**Question:** What does using it look like?
**Answer:** One install command, then an ordinary request that comes back as a question; at the end your repo holds a dated design doc, a plan, a branch of tested commits, and a merge / PR / keep choice.

| # | start | sentence |
|---|---|---|
| 0 | 0.00 | In Claude Code, you install it from the official plugin marketplace with one command. |
| 1 | 4.68 | Other agents, from Codex and Cursor to Gemini, have their own install lines in the README. |
| 2 | 10.13 | Then you just ask. |
| 3 | 11.44 | The project's own acceptance test is the message Let's make a react todo list, and a working install answers with a question, not with code. |
| 4 | 19.43 | In this example session, it asks what the list is for, proposes approaches and writes the design. |
| 5 | 24.90 | You approve. |
| 6 | 25.94 | The plan follows, and you choose how to run it: with subagents, the most thorough, or inline, the cheapest. |
| 7 | 31.80 | When it is done, your repo holds a dated design document and a plan, a branch of small commits with their tests, and a final choice. |
| 8 | 39.44 | Merge, open a pull request, or keep the branch. |
| 9 | 42.16 | The working ledger sits in a git-ignored folder, deleted once the final review is clean. |

**Beats**

1. `c.s(0)` — The **display** at `D.pos.display` in focus, close (screen fills ~70 % of the frame), corridor soft behind it with all bars amber and the rack empty (a fresh session). Window title `claude — ~/my-app`. The command types in large mono (≥ 40 px on the final frame): `/plugin install superpowers@claude-plugins-official` (`D.install.claude`), then one `ok`-style output line is fine only if generic (e.g. a dim cursor); don't invent installer output. `K.source('obra/superpowers @ 22f0b46 · README.md:64-66')`. Caption: **"One command in Claude Code."**
2. `c.s(1)` — Three small glass cards slide out to the right of the display, one per agent, name in sans and the line in mono, verbatim from the README: **Cursor** `/add-plugin superpowers` · **Gemini CLI** `gemini extensions install https://github.com/obra/superpowers` · **Codex CLI** `/plugins` (then search "superpowers"). Keyed to `c.word('Codex')`, `c.word('Cursor')`, `c.word('Gemini')`. No logos. Source `D.install.src`.
3. `c.s(2)`–`c.s(3)` — The terminal clears. The user line types in blue: `Let's make a react todo list` (`D.session[0]`); a small tag beside it **"the project's acceptance test · AGENTS.md:86"**. Then the tool line `Skill: superpowers:brainstorming` (dim) and the agent's reply, a question (`D.session[2]`). **Striking shot:** on `c.word('question')` the camera rack-focuses from the screen to the corridor behind: gate 1's lintel `brainstorming` lights and its amber bar brightens, the agent light stops at it. Then back to the screen. From here to the end of the session, a small **"example"** tag sits in the screen's top-right corner.
4. `c.s(4)` — The chat runs on (`D.session[3..6]`, `UI.chat` or `UI.terminal`, readable but brisk). The **"your repo"** card appears at `D.pos.repoTree` (glass 0.78 × 0.9, `UI.fileTree`) with an example project: `package.json`, `src/App.tsx`, `src/main.tsx`. On `c.word('design')` the line `docs/superpowers/specs/2026-11-26-todo-list-design.md` appears in the tree with a green highlight (example name, real pattern `D.artefacts[0].pattern`).
5. `c.s(5)` — `You approve.`: the blue line `Approved.` (`D.session[7]`); behind, gate 1's bar turns green and slides up.
6. `c.s(6)` — The tree gains `docs/superpowers/plans/2026-11-26-todo-list.md`. A **choice card** rises in front of the display with the two modes, quoted (cut only at sentence boundaries, with "…"): **"Subagent-driven … Most thorough; costs a fresh context per task and per review."** and **"Native … Cheapest and fastest; no independent review until the end."** (`D.modes`, source `skills/writing-plans/SKILL.md:191-192`). Highlight the first on `c.word('subagents')`, the second on `c.word('inline')`. Gate 2 goes green behind.
7. `c.s(7)` — Time-lapse. Behind, gates 3 and 4 go green in turn with small violet lights blinking inside gate 4. In the tree, keyed to words: `c.word('design', 2)` and `c.word('plan', 2)` re-glow the two docs; `c.word('commits')` a commit list grows under the tree (example subjects, e.g. `feat: add todo item model`, `feat: persist todos to localStorage`, `feat: delete and complete`), each with a small green test tile on `c.word('tests')`; the branch name line (example `todo-list`) appears; `.superpowers/sdd/2026-11-26-todo-list/progress.md` appears dimmed and greyed (git-ignored). On `c.word('choice')` gate 5's bar glows amber.
8. `c.s(8)` — The **finish card** slides in front of everything: `D.ex.finishMenu.text` verbatim ("Implementation complete. What would you like to do?" + the three options + "Which option?"), `blur: 0`, ≥ 30 px. Highlight option 1 on `c.word('Merge')`, option 2 on `c.word('pull')`, option 3 on `c.word('keep')`. `K.source(D.ex.finishMenu.src)`.
9. `c.s(9)` — On `c.word('ledger')` the dimmed `progress.md` line in the tree flashes once and dissolves; `K.label` **"git-ignored · deleted after a clean final review"** (`D.ex.workspaceDelete.src`). Caption: **"What stays: a design, a plan, tested commits."**

**Repo material on screen (with `src`):** `D.install.*`, `D.ex.acceptance` (the message), `D.modes`, `D.ex.finishMenu`, artefact patterns from `D.artefacts`, `D.ex.workspaceDelete`.
**Illustrative, label "example":** the whole chat after the first user line (`D.session[1..]`), the project files, the dated file names, branch and commit names.

**First frame:** display at left in focus, corridor reset behind (all bars amber, rack empty). Not a match of inside's last frame (inside ended with the corridor done); a fade through black separates them.
**Last frame (hand-over to verdict):** the "your repo" card with design doc, plan and commits, the finish card in front, the ledger line gone.

---

## 06-verdict (55.2 s)

**Question:** What do I get, what does it cost, and when not to use it?
**Answer:** You get a design, a plan, tests you saw fail and a review per task; it costs time and tokens; the rules are instructions the model can still skip; one telemetry default to know about; small clear requests go straight through. MIT.

| # | start | sentence |
|---|---|---|
| 0 | 0.00 | What you get is a record. |
| 1 | 1.50 | You read a design and a plan before any code exists, every task has a test you saw fail, and every task gets a second pair of eyes. |
| 2 | 9.47 | It costs time and tokens. |
| 3 | 11.09 | Subagent mode pays for a fresh context per task and per review, which is why the cheaper inline mode exists. |
| 4 | 17.99 | The rules are instructions the model reads, not checks that block it. |
| 5 | 21.65 | The README admits skills sometimes fire when they shouldn't or stay silent when they should, and ships a diagnosing skill to find out why. |
| 6 | 29.23 | One more thing to know: the optional browser companion in brainstorming loads a logo from Prime Radiant's website, which tells them your version. |
| 7 | 37.33 | An environment variable turns that off. |
| 8 | 39.73 | When your request already says everything, brainstorming just does it. |
| 9 | 43.27 | For anything bigger, your agent writes the spec before the code. |
| 10 | 46.57 | Where spec-kit has you run each step yourself, superpowers lets the agent trigger them. |
| 11 | 51.25 | Superpowers is MIT licensed. |
| – | 53.2–55.2 | (pause 2: end card) |

**Beats**

1. `c.s(0)`–`c.s(1)` — Open on the **artefact rack** (`D.pos.rack`) as "the record": design doc (slot 0), plan (slot 1), commit slabs (slot 3), all with green edges; slot 2 (ledger) empty, as use left it. Each lights on its word: `c.word('design')`, `c.word('plan')`; on `c.word('fail')` a red tile on the top commit slab turns green; on `c.word('eyes')` two violet lamps light beside the commits, labelled **"✅ Spec compliant"** and **"Task quality: Approved"** (`D.verdicts`). Caption: **"What you get: a record you can read."**
2. `c.s(2)`–`c.s(3)` — Cost, in amber. Two rows of task slots on the floor (illustrative, label "illustrative"): the top row "subagent-driven" spawns two violet lights per task (implementer + reviewer) for six tasks, an amber `UI.bar` meter beside it filling high; the bottom row "inline" is one white light walking all six tasks and a single violet light at the end, its meter lower. No numbers on the meters. Labels quote the sources: **"a fresh context per task and per review"** (`skills/writing-plans/SKILL.md:191`) and **"one context (yours) plus one reviewer at the end"** (`skills/executing-plans/SKILL.md:14`).
3. `c.s(4)` — Wide on the corridor. The light bars turn glass-clear; the agent light takes a dotted path *around* gate 2 instead of through it, and nothing stops it. A small card shows `D.ex.hooksJson` with `"SessionStart"` highlighted and `K.label` **"the only hook: it adds text, it blocks nothing"**.
4. `c.s(5)` — A README card: `D.ex.readmeWrong.text` (README.md:328) with "a skill fires when it shouldn't, stays silent when it should" highlighted; beside it the `diagnosing-superpowers` skill card (name + description from `D.skills`), lit on `c.word('diagnosing')`.
5. `c.s(6)`–`c.s(7)` — An amber note card: the two key sentences of `D.ex.readmeTelemetry` ("By default, the Prime Radiant logo on brainstorming's optional visual companion feature is loaded from our website. It includes the version of Superpowers in use."), then on `c.s(7)` the opt-out line "To disable this, set the environment variable `SUPERPOWERS_DISABLE_TELEMETRY` to any true value." with the variable in mono, green once shown. Cut only at sentence boundaries. Source `D.ex.readmeTelemetry.src`.
6. `c.s(8)` — The small request: a blue tile `make the icon cornflower blue` (`D.smallRequest`, the skill's own example, `D.ex.quickTask.src`) enters gate 1 and comes straight out, no design card, no bars; `K.label` quoting `D.ex.quickTask` line 2–3: **"This is a quick, clear task. Do it, and say what you did."** Caption: **"Small, clear requests go straight through."**
7. `c.s(9)` — A bigger blue request tile enters; gate 1's bar goes amber and a design card forms beside it; the camera starts to pull back along the corridor.
8. `c.s(10)` — **Striking shot:** the camera, now behind gate 5 looking back up the corridor toward the entrance, all five gates lit and the rack glowing at the side. A small two-line text block (our type, no logos): **"spec-kit: you run each step"** with its README line in small quotes (`D.specKit.line`, source `D.specKit.src`) and **"superpowers: the skills trigger themselves"**. Keep it light; one beat.
9. `c.s(11)` → end — `K.endCard(ctx, meta, { p: K.ep(t, c.s(11), 0.9), line: 'Skills that make your coding agent design, plan and test first.' })` (meta from `K.loadRepo(env)`); it must be fully readable for at least 3 s before the fade-out. `K.finish` last.

**Repo material on screen (with `src`):** `D.verdicts`, `writing-plans:191` and `executing-plans:14` quotes, `D.ex.hooksJson`, `D.ex.readmeWrong`, `diagnosing-superpowers` from `D.skills`, `D.ex.readmeTelemetry`, `D.ex.quickTask`, `D.specKit`.
**Illustrative, label it:** the cost rows and meters ("illustrative"), the dotted path around the gate, the requests other than the quoted ones.

**First frame:** the rack as "the record" (design, plan, commits lit green). use ended on the "your repo" card; a fade through black separates them, so match the artefacts' look (same card titles), not the camera.
**Last frame:** the end card over the darkened corridor.

---

## Guardrails (both segments)

- "Official plugin marketplace" is the README's claim (README.md:58); show the command verbatim, nothing more about the marketplace.
- No logos for Claude, Codex, Cursor, Gemini, GitHub, Prime Radiant or spec-kit; names in our type only.
- Finish menu: exactly the three options of `D.ex.finishMenu`. Do not add "discard" (the README's line 322 says so; the skill does not offer it unprompted).
- Worktrees ask for consent; you can show the branch, not an automatic worktree creation.
- Telemetry: the README's own words only, amber, no alarm and no reassurance beyond them.
- Cost visuals carry no numbers: the narration gives none, and we have no measurement.
- "Instructions, not checks" is our reading of the code (the only hook is SessionStart); keep the visual matter-of-fact.
- Exactly the four narrated numbers in the whole video; none are new here.
