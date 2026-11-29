# Prompt — superpowers · 03-idea + 04-inside

You write `scenes/03-idea.js` and `scenes/04-inside.js`. Read first: `frames/git/scene-author.md`, `briefing.md` (facts, guardrails, colour key, recurring objects), `narration.md`, `scenes/_data.js` (import `{ D }`), and `frames/git/style.md`. Time every beat from `K.cues(env)`; the times below are only for orientation (audio of 2026-11-26). `c.word(w)` returns the first occurrence in the segment; pass `n` for later ones (noted where it matters).

Colour key (from `D.colors`): green = passed / the repo's effect · red = failure · amber = waiting on you or cost · blue = your input · violet = a fresh subagent · white = the agent.

**The corridor (build it once, share the geometry with pair C):** five gates at x = 0, z = `D.pos.corridor.z` = 0, −1.1, −2.2, −3.3, −4.4, in `D.gates` order, facing +z. Gate = two glass posts (`D.pos.gate.post` square, `postH` 1.05 m tall, `opening` 0.66 m apart) + a glass lintel card 0.8 × 0.16 m at y 1.13 with the skill name in mono (≥ 30 px canvas text, readable from 2 m) + a light bar across the opening at y 0.55 (`K.beam`, amber = held for approval; green and sliding up = passed) + a thin base. Entrance plate at `D.pos.entrance` (z 0.95). Artefact rack at `D.pos.rack` with four stepped slots (design doc, plan, ledger, commits). Agent light: white, r 0.035, y 0.55, moves along x = 0. Subagent lights: violet, r 0.025. Consider a private helper `scenes/_corridor.js` that both your segments import (and pair C may copy): say so in your report.

---

## 03-idea (33.8 s)

**Question:** What is the one idea behind it?
**Answer:** A skill is a markdown file the agent loads when its description matches the task; superpowers chains skills like gates, each leaving something you can read for the next, and a startup hook makes the agent look for them.

| # | start | sentence |
|---|---|---|
| 0 | 0.00 | First, what a skill is. |
| 1 | 1.50 | A skill is one markdown file, SKILL.md, with a name and a line that says when to use it. |
| 2 | 7.26 | Your agent reads those lines, and when one matches the task, it opens the whole file and follows it. |
| 3 | 13.09 | Superpowers chains its skills like gates. |
| 4 | 15.44 | Each gate makes the agent produce something you can read: a design, then a plan, then tests it has watched fail. |
| 5 | 21.65 | The next gate starts from that. |
| 6 | 23.51 | A hook at the start of every session tells the agent to look for a skill before it does anything. |
| 7 | 28.41 | Without it, the project's own guide says, the skills are dead weight, present on disk but never invoked. |

**Beats**

1. `c.s(0)` — Open on the quote card at `D.pos.quoteCard` exactly as problem left it (quote side, title `skills/brainstorming/SKILL.md`). It turns 180° about y (eased, ~1 s) to its other face: `D.ex.brainstormFront.text` (lines 1–4: the `---` frontmatter with `name: brainstorming` and the `description:` line), mono, large.
2. `c.s(1)` — On `c.word('SKILL.md')` the title strip glows. On `c.word('name')` line 2 (`name: brainstorming`) highlights with `K.label` **"name"**; on `c.word('when')` line 3 (`description: …`) highlights with `K.label` **"when to use it"**. Caption: **"A skill is one markdown file."** `K.source(D.ex.brainstormFront.src)`.
3. `c.s(2)` — Pull back: the fifteen skill cards (`D.skills`, same cards as the hook, 0.36 × 0.5) stand in a straight row behind, only their `description` lines bright (what the agent reads first). A **blue request tile** `Let's make a react todo list` (`K.tile`, ink blue; the project's real acceptance message, `D.ex.acceptance.src`) glides along the row; as it passes `brainstorming`, that card lights and grows taller, its face extending to show `D.ex.brainstormOrder.text` (lines 26–32: "Before you start implementing, you must, in order: …"). `K.label`: **"description matches → the whole file is loaded"** with `K.source(D.ex.discoveryWhy.src)`.
4. `c.s(3)` — **Striking shot.** The five workflow cards (`D.gates[*].skill`) lift off the row and fly, one after another, into the corridor positions; as each card arrives at y 1.13 two glass posts grow up from the floor under it and it becomes the lintel; the light bar ignites amber across each opening. The other ten cards sink and dim to a faint row far behind. Camera rises and swings onto the corridor axis, from about (0.7, 1.05, 2.7) looking at (0, 0.6, −2.2), fov 34, blur 1.0 with focus on gate 1.
5. `c.s(4)` — Ghost artefacts (low-alpha glass outlines, labelled small) appear beside the gates on the words: `c.word('design')` a card beside gate 1 titled `design doc`; `c.word('plan')` beside gate 2 titled `plan`; `c.word('tests')` a red tile beside gate 4 that turns green on `c.word('fail')`. The rack plinth fades in at `D.pos.rack`, slots empty.
6. `c.s(5)` — A thin beam (`K.beam`, white) runs from each ghost artefact into the next gate's lintel: design → writing-plans, plan → subagent-driven-development. Caption: **"Each gate starts from what the last one produced."** By `c.s(6)` the ghosts fade out (the rack stays empty for inside).
7. `c.s(6)` — The **entrance plate** fades up on the floor at `D.pos.entrance` with `hooks/session-start` etched on it (mono, readable from the front-above camera) and glows white. The **agent light** rises out of it and hovers at the entrance. `K.label`: **"SessionStart: startup · clear · compact"** (from `D.ex.hooksJson`, line 5).
8. `c.s(7)` — Contrast: the plate light cuts out; all five lintels go dark and the amber bars die to grey; the agent light dims. A caption carries the guide's line: **"Without it, the skills are dead weight — present on disk but never invoked."** with `K.source(D.ex.deadWeight.src)` (AGENTS.md:82). In the last ~1.5 s the plate relights and the corridor comes back: lintels lit, bars amber.

**Repo material on screen:** `D.ex.brainstormFront`, `D.ex.brainstormOrder`, `D.ex.discoveryWhy` (source tag), `D.ex.acceptance` (the message), `D.ex.hooksJson` (matcher), `D.ex.deadWeight`; skill names and descriptions from `D.skills`.
**Illustrative:** the ghost artefacts (label them as a preview, e.g. small "preview" kicker), the beams.

**First frame:** the quote card from problem's last frame.
**Last frame (hand-over to inside):** wide view down the finished corridor, all five bars amber, lintels lit, entrance plate glowing, agent light waiting above it, rack plinth present and empty.

---

## 04-inside (79.8 s)

**Question:** How does it actually work?
**Answer:** The hook injects the 1 % rule; brainstorming reads, asks, proposes and writes a design behind a hard gate; writing-plans writes test-first tasks; subagent-driven development gives each task to a fresh implementer under TDD and a fresh two-verdict reviewer, caps fixes at five rounds, keeps a ledger, and ends with a whole-branch review.

| # | start | sentence |
|---|---|---|
| 0 | 0.00 | Here is the chain at the pinned commit. |
| 1 | 2.10 | On startup, after a clear and after compaction, the hook pastes the using-superpowers skill into the agent's context. |
| 2 | 8.70 | Its rule: if there is even a one percent chance a skill applies, the agent must invoke it. |
| 3 | 14.07 | Ask for anything new, and brainstorming fires. |
| 4 | 16.81 | It reads your code first, asks one question at a time, starting with why, and lays out the approaches with its recommendation. |
| 5 | 23.68 | Then it writes a design document into your repo, has a fresh subagent read it as a builder would, and stops. |
| 6 | 29.62 | Nothing gets built until you approve that document. |
| 7 | 32.79 | Approval hands off to writing-plans, and to no other skill. |
| 8 | 36.13 | The plan is a file of small tasks, each with its exact files and interfaces. |
| 9 | 40.73 | Every task follows one pattern: write the failing test, watch it fail, write the code, watch it pass, commit. |
| 10 | 46.90 | Then subagent-driven-development runs the plan. |
| 11 | 49.70 | Each task goes to a fresh subagent that sees only that task's brief. |
| 12 | 53.54 | It works test first, under the iron law of the test-driven development skill: no production code without a failing test first. |
| 13 | 60.74 | Code written before its test gets deleted. |
| 14 | 63.42 | A second fresh subagent reviews the diff and gives two verdicts: does it match the spec, and is it well built. |
| 15 | 69.36 | Failures go back for fixes, five rounds at most, and every decision lands in a ledger file. |
| 16 | 74.78 | When every task is done, one last reviewer, on the most capable model, reads the whole branch. |

**Beats**

1. `c.s(0)`–`c.s(1)` — Start on idea's last frame, then push down to the entrance plate. On `c.word('startup')` a glass card rises from the plate: `hooks/hooks.json` (`D.ex.hooksJson`, 18 lines, `UI.code` lang js) with line 5 `"matcher": "startup|clear|compact"` highlighted. On `c.word('using-superpowers')` a second card `skills/using-superpowers/SKILL.md` slides up from the plate and on `c.word('context')` glides into the agent light, which brightens (the text now lives in its context). Sources: `D.ex.hooksJson.src`, then `D.ex.usingRule.src`.
2. `c.s(2)` — Close on the using-superpowers card (bring it back out of the light, or a twin): `D.ex.usingRule.text` with line 2 ("If you think there is even a 1% chance a skill might apply to what you are doing, you ABSOLUTELY MUST invoke the skill.") at full brightness, the rest dimmed. `K.stat('1%', D.numbers.percent.line, { src: 'skills/using-superpowers/SKILL.md:11' })` (narrated number 3 of 4).
3. `c.s(3)`–`c.s(4)` — The blue request tile (`Let's make a react todo list`, same as idea) slides in; gate 1's lintel `brainstorming` flares; the agent light enters gate 1 and stops at the amber bar. Beside gate 1 (x ≈ +0.6), small cards appear one at a time, keyed to words: `c.word('code')` a small `UI.fileTree` of an example project (`src/App.tsx`, `src/main.tsx`, `package.json`, label "example"); `c.word('question')` a single question card "Why do you want it?" (example; only one question visible at a time); `c.word('approaches')` three approach cards fan out (A · B · C, example), one gets a green **"recommended"** tag on `c.word('recommendation')`. Optional source chip: `D.ex.askOneAtATime.src`.
4. `c.s(5)` — The approach cards fold into one **design doc** card (0.6 × 0.4, title `docs/superpowers/specs/YYYY-MM-DD-<topic>-design.md` from `D.artefacts[0].pattern`). On `c.word('subagent')` a **violet light** appears, scans the card top to bottom, and vanishes: `K.label` **"fresh subagent · builder check (for a project)"**, source `D.ex.builderCheck.src`.
5. `c.s(6)` — The gate-1 bar pulses amber. The **hard gate** card: `D.ex.hardGate.text` lines 1–5 (`<HARD-GATE>` … "Reading and exploring are fine.") readable, `K.source(D.ex.hardGate.src)`. Caption: **"Nothing gets built until you approve the design."**
6. `c.s(7)` — A **blue pulse** (your approval) runs from the camera side into the bar: it turns green and slides up. The design doc flies to rack slot 0 and gets a green edge. The hard-gate card scrolls to its last two lines ("After the design doc is approved, the next step is the plan: invoke superpowers:writing-plans and no other skill.") highlighted on `c.word('writing-plans')`. The agent light moves to gate 2.
7. `c.s(8)`–`c.s(9)` — At gate 2 the **plan** card (`D.artefacts[1].pattern`) unfolds into three thin task cards (example names), then one task card enlarges facing the camera with the real template `D.ex.taskTemplate.text` (show the first ~14 lines: `### Task N: [Component Name]`, **Files**, **Interfaces**; `UI.code` lang md, `blur: 0` while it is read). At `c.s(9)` five step chips (`D.planSteps`) light in sequence on `c.word('failing')` (red), `c.word('fail')` (red), `c.word('code', 2)` (white), `c.word('pass')` (green), `c.word('commit', 2)` (green; the first "commit" is in sentence 0). The plan card flies to rack slot 1. On the way to gate 4 the agent light passes gate 3: its bar flicks green with a small `K.label` **"isolated branch · asks first"** (`D.ex.worktreeAsk.src`); not narrated, keep it to ~1.5 s.
8. `c.s(10)`–`c.s(13)` — **Striking shot:** the camera arcs slowly around gate 4 (`subagent-driven-development`) while the task loop runs in the opening. The **ledger** card arrives at rack slot 2 (title `.superpowers/sdd/<plan>/progress.md`, first line `# SDD ledger — plan: <plan file path>` from `D.ledger.first`). A **task brief** card slides into a violet light (implementer) on `c.word('brief')`: `K.label` **"fresh subagent · this task's brief only"** (`D.ex.briefOnly.src`). At `c.s(12)` a red test tile appears (RED), then a green one (GREEN); the iron-law card `D.ex.tddIronLaw` with the boxed line `NO PRODUCTION CODE WITHOUT A FAILING TEST FIRST` large. At `c.s(13)`, on `c.word('deleted')`: a code tile that had slipped in *before* its test tile cracks into fragments that sink and fade; `K.label` quotes line 7 of the excerpt: **"Write code before the test? Delete it. Start over."**
9. `c.s(14)`–`c.s(15)` — A second violet light (task reviewer) passes over a small diff card (example). Two lamps light on `c.word('spec')` and `c.word('built', 2)` (the first "built" is in sentence 6): **"✅ Spec compliant"** and **"Task quality: Approved"** (`D.verdicts`; optionally a glimpse of `D.ex.reviewerOutput`). Then the next task's review lights **"❌ Issues found"** (red): the diff card loops back to the implementer light; a counter **"fix round 1/5"** ticks. `K.stat('5', D.numbers.rounds.line, { src: 'references/fix-loop.md:21' })` (narrated number 4 of 4). On `c.word('ledger')` the ledger card gains lines in the real formats (`D.ledger.ruling`, `D.ledger.fixRound`, `D.ledger.complete`, with example fill-ins). Thin green commit slabs stack in rack slot 3, one per finished task.
10. `c.s(16)` — Pull out to the wide corridor. A larger violet light travels from gate 1 to gate 4 along the whole branch: `K.label` **"final review · whole branch · most capable model"** (`D.ex.finalModel.src`). Gates 1–4 show green; gate 5 (`finishing-a-development-branch`) stays amber. The violet light fades in the last second.

**Repo material on screen (with `src`):** `hooksJson`, `usingRule`, `builderCheck`, `hardGate`, `taskTemplate`, `planSteps`, `worktreeAsk`, `briefOnly`, `tddIronLaw`, `reviewerOutput`/`verdicts`, `fixLoopCap`, `ledger` formats, `finalModel`; artefact paths from `D.artefacts`.
**Illustrative, label "example":** the project file tree, the question card, the approach cards, task names, the diff, ledger fill-ins, commit names.

**First frame:** idea's last frame (wide corridor, bars amber, plate glowing, agent at the entrance, empty rack).
**Last frame (hand-over to use):** wide corridor; gates 1–4 green, gate 5 amber; rack holds design doc, plan, ledger, commit slabs; violet light fading. use resets the corridor for a fresh example session, so match only the geometry.

---

## Guardrails (both segments)

- Say and show "the skill tells the agent", never "it enforces" or "it blocks". The hook only adds text (`hooks.json` has no other event).
- Builder check applies to a full design ("a project"), not to small changes.
- The worktree step asks for consent first (`D.ex.worktreeAsk`); don't show it as automatic.
- Don't show "2–5 minutes per task" or "complete code" (stale README lines, see briefing §5). The plan's code steps give signatures and tests, not full bodies.
- Exactly the narrated numbers: 1 % and 5 here. Don't add others on screen as big stats.
- Long excerpts: `blur: 0` while they are read, card turned to the camera, ≥ 26 px on the final frame. Cut excerpts only at line boundaries.
- ≤ ~40 glass cards visible at once: retire cards to the rack or fade them as the agent moves on.
