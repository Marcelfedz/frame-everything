# Prompt — superpowers · 01-hook + 02-problem

You write `scenes/01-hook.js` and `scenes/02-problem.js`. Read first: `frames/git/scene-author.md`, `briefing.md` (facts, guardrails, colour key, recurring objects), `narration.md`, `scenes/_data.js` (import `{ D }`), and `frames/git/style.md`. Time every beat from `K.cues(env)`; the times below are only for orientation (audio of 2026-11-26).

Colour key (from `D.colors`): green = passed / the repo's effect · red = failure · amber = waiting on you or cost · blue = your input · violet = a fresh subagent · white = the agent.

---

## 01-hook (25.9 s)

**Question:** What is this repo, and why should I care?
**Answer:** superpowers is fifteen skills and one startup hook that give your coding agent a way of working: design, plan, test first, review.

| # | start | sentence |
|---|---|---|
| 0 | 0.00 | This is superpowers, a repository by Jesse Vincent. |
| – | 3.16 | (pause, ~1.4 s) |
| 1 | 4.57 | It gives your coding agent a way of working. |
| 2 | 6.98 | Talk the design through, write a plan, then build it test first, with a review after every task. |
| 3 | 12.55 | Under the hood it is fifteen skills and one startup hook. |
| 4 | 15.68 | As of November twenty-sixth, twenty twenty-six, it has more than three hundred and twenty-seven thousand stars on GitHub. |
| 5 | 22.56 | This is how it does spec-driven development, and how you install it. |

**Beats**

1. `c.s(0)` — Open close on the **repo card** at `D.pos.repoCard` (glass 1.25 × 0.5 m, `UI.glassFace` + `UI.repoHead` with `repo/meta.json` via `K.loadRepo(env)`). Camera starts ~1.4 m in front at card height, fov ~32, blur 1.3, and drifts back. The key light sweeps across the glass. `K.brand` top left fades in; `K.caption('A way of working for your coding agent.', { kicker: 'gitframe · superpowers' })` arrives at `c.s(1)`.
2. `c.s(2)` — Four plain word tiles (`K.tile`, h 0.07, neutral glass) rise in a row on the floor in front of the card and light one by one on `c.word('design')`, `c.word('plan')`, `c.word('test')`, `c.word('review')`: **design · plan · test first · review**. They are our words (a preview of the gates), not repo quotes. Each lights white, then all four settle to a soft green glow on "review".
3. `c.s(3)` — **Striking shot.** The fifteen **skill cards** (`D.skills`, glass 0.36 × 0.5, title = `name` in mono, face = `description` in sans ~26 px canvas text) unfold from behind the repo card into an arc around the camera with `K.fan(i, 15, p, D.pos.shelf)`, stagger ~0.05 s. Camera pulls back and up so the whole arc reads, then settles. `K.label` on the arc: **"15 skills · skills/*/SKILL.md"** (narrated number 1 of 4, `D.numbers.skills`). The word tiles sink away.
4. `c.word('hook')` — One separate card `hooks/session-start` (glass 0.42 × 0.3) slides in at `D.pos.hookCard`, set apart from the arc, a slightly cooler tint, face: its title plus line 2 of the file shown small (`# SessionStart hook for superpowers plugin` — fetch `hooks/session-start` and take line 2, or use the title only). `K.label`: **"runs when every session starts"**.
5. `c.s(4)` — `K.stat('327,380', 'stars on GitHub, as of 26 Nov 2026', { src: 'GitHub · checked 2026-11-26' })` (narrated number 2 of 4, `D.numbers.stars`). Keep the repo card's own star figure visible; the stat sits upper left, clear of the arc.
6. `c.s(5)` — Pull back further and slightly left. The five **workflow cards** (`D.gates[*].skill`: brainstorming, writing-plans, using-git-worktrees, subagent-driven-development, finishing-a-development-branch) brighten to full white and slide 5 cm forward out of the arc; the other ten dim to ~30 %. The **display** (`D.pos.display`) is revealed at left, screen dark. Caption: "How it does spec-driven development, and how to install it."

**Repo material on screen:** `repo/meta.json` (repo card), `D.skills` names and descriptions (verbatim), `hooks/session-start` title. `K.source(D.srcTag())` while skill text is legible.
**Illustrative:** none (the four word tiles are our summary words, not a quote).

**Last frame (hand-over to problem):** camera pulled back from the arc; five workflow cards lit, ten dimmed, repo card centre, the dark display visible at left (`D.pos.display`). Fade out 0.4 s.

---

## 02-problem (35.7 s)

**Question:** What hurts without it?
**Answer:** The agent codes before it understands, fills gaps with guesses, skips or fakes tests, and can lose what you agreed when the context is compacted.

| # | start | sentence |
|---|---|---|
| 0 | 0.00 | You know the pattern. |
| 1 | 1.23 | You ask your agent for a feature, and before you finish explaining, it is writing code. |
| 2 | 6.00 | It guesses what you meant. |
| 3 | 7.46 | It fills every gap with its own assumptions, and you find out when you read the diff. |
| 4 | 11.60 | By then the wrong thing is already built. |
| 5 | 13.87 | Tests come after the code, if they come at all. |
| 6 | 16.45 | And at the end it says "Done, all tests pass," without having run them. |
| 7 | 20.26 | In a long session the context gets compacted, and the details you agreed on can go with it. |
| 8 | 25.48 | The brainstorming skill in this repo names the cause in its first lines. |
| 9 | 29.33 | "You are very good at building. |
| 10 | 30.92 | You build what you believe your human partner wants, and that belief is usually thinner than it feels." |

**Beats**

1. `c.s(0)` — Open on the **display** at `D.pos.display` (same place it was revealed at the end of hook). Its screen wakes from black. Window frame title `claude — ~/my-app`; a small **"example"** tag in the screen's top-right corner for the whole session. Medium shot, camera ~1.6 m from the screen, blur 0.9.
2. `c.s(1)` — The user line types in blue: `add a todo list to my app` (from `D.rushed[0]`). Before it is fully typed, the tool lines (`D.rushed[1..4]`: `Write src/TodoList.tsx`, `Write src/store/todos.ts`, `Write src/hooks/useSync.ts`, `Edit src/App.tsx`) fire fast. **Code tiles** (red-tinted `K.tile`, ink `D.colors.red`, h 0.06; words like `useState`, `useEffect`, `reducer`, `sync()`, `filters`, `dragDrop`, `useSync`, `todos.ts`) start flying out of the screen (`disp.at(px, py)`) onto the floor in front of it, in arcs. Example only.
3. `c.s(2)`–`c.s(3)` — To the right of the heap, three **blue tiles** stand apart: `just me` · `quick capture` · `survives a reload` (what the user meant; example). The heap keeps growing with tiles that match none of them. Camera tilts down toward the heap; at `c.word('diff')` the screen scrolls a short example diff (`+` lines in green-grey text, many of them), so the size reads. Caption: **"It fills the gaps with guesses."**
4. `c.s(4)` — The heap settles; a low red accent light (`S.lights.accent`, red) comes up under it. **Striking shot:** a slow low push past the red heap, the display glowing above it, reflections in the floor.
5. `c.s(5)` — A small glass tray labelled `tests/` (plinth 0.4 × 0.03 × 0.25, beside the heap) stays empty; one grey tile drops in late, after a beat, and does not light.
6. `c.s(6)` — The terminal prints the final line `Done! The todo list is ready with sync, filters and drag-and-drop. All tests pass.` (`D.rushed[5]`). No test command appears anywhere above it. A red ✕ tag appears next to "All tests pass." with `K.label`: **"no test command was run"**. Optional, small and brief: the repo's own counter-rule `D.ex.verifyLaw` lines 16–18 (`NO COMPLETION CLAIMS WITHOUT FRESH VERIFICATION EVIDENCE`) on a glass card with its `src` — only if it does not crowd the frame.
7. `c.s(7)` — Compaction: the terminal's earlier lines squeeze vertically and fade (generic squash, no invented UI text), and the three blue intent tiles dim and slide off the back edge of their plinth, one by one. The red heap stays. Caption: **"Long sessions forget what you agreed."**
8. `c.s(8)` — The camera lifts from the heap. A glass **quote card** (`D.pos.quoteCard`, 1.0 × 0.52 m, facing the camera) rises in front of the display; title strip `skills/brainstorming/SKILL.md` in mono; the red accent fades as the card's white light comes up (a moment of light).
9. `c.s(9)`–`c.s(10)` — `D.ex.brainstormCause.text` (lines 8–11) reveals in large type (≥ 34 px on the final frame), synced to the words. On `c.word('thinner')` the phrase "usually thinner than it feels" lifts to full white while the rest dims slightly. `K.source(D.ex.brainstormCause.src)`.

**Repo material on screen:** `D.ex.brainstormCause` (+ optional `D.ex.verifyLaw`), with `src` tags.
**Illustrative, label "example":** the whole terminal session (`D.rushed`), the code-tile words, the diff, the blue intent tiles.

**First frame:** the dark display at `D.pos.display` (match the hook's last frame), screen waking.
**Last frame (hand-over to idea):** the quote card centred at `D.pos.quoteCard`, quote fully revealed, the red heap dim on the floor below, display dim behind. idea starts on this same card and turns it over.

---

## Guardrails (both segments)

- Star count once, with its date (`D.numbers.stars`). "15 skills" is our count at commit 22f0b46.
- The problem session is an example: say so on screen. Don't put any real company, product or person in it.
- No logos (Anthropic/Claude, GitHub, Prime Radiant, the repo's `assets/` icons). Names in our type only.
- The README describes the agent's default habit as jumping "into trying to write code" (`D.ex.readmeHowStart`); stay with that framing, no exaggeration ("always", "never tests").
- Text you must read ≥ 26 px on the final frame, 80 px inside the edges, cards turned to the camera.
