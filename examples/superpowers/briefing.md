# Briefing — obra/superpowers

Gitframe video. Producer brief: `frames/git/producer.md`. Narration: `narration.md`. Shared data (excerpts, positions, colours): `scenes/_data.js`.

## 1. Header

| | |
|---|---|
| Repo | `obra/superpowers` — https://github.com/obra/superpowers |
| Owner | GitHub account `obra` (Jesse Vincent). README: "built by Jesse Vincent and the rest of the folks at Prime Radiant" (README.md:334). LICENSE: "Copyright (c) 2025 Jesse Vincent" |
| Licence | MIT (`LICENSE`, `meta.json`). Use, copy, modify, sell; keep the copyright notice. No copyleft obligations |
| Pinned commit | `22f0b463e7a5e579904dd6211a520321035526f7` (22f0b46), 2026-11-03, "Release v7.0.2: brainstorming tuning, harness bootstrap fixes, SDD helper fixes (#2657)" |
| Version at commit | 7.0.2 (`.claude-plugin/plugin.json:4`) |
| Check date | 2026-11-26 |
| Stars / forks | 327,380 stars · 29,034 forks as of 2026-11-26 (GitHub API, `repo/meta.json`) |
| Primary language | Shell (GitHub's byte count; the product itself is markdown skills plus small shell/JS helpers) |
| Created | 2025-10-09 (same day as the release announcement the README links, blog.fsck.com/2025/10/09/superpowers/) |
| Last push | 2026-11-26 (active) |

## 2. What it is, in one sentence

In the README's words: "a complete software development methodology for your coding agents, built on top of a set of composable skills and some initial instructions that make sure your agent uses them" (README.md:3). Plainly: fifteen markdown skills plus a session-start hook that make a coding agent brainstorm a design, write a plan, then build it test first with a review after every task.

## 3. The viewer

A developer who uses Claude Code (or Codex, Cursor, Gemini CLI…) and has watched the agent rush into code, drift from what they asked, or skip tests. After the video they can say what a skill is (a `SKILL.md` file with a name and a "when to use" description that the agent loads on demand), walk through the superpowers workflow in order (brainstorming → writing-plans → git worktree → subagent-driven development with TDD and per-task review → finishing the branch), name the files it leaves in their repo, and install it with one command.

## 4. Verified facts

Paths are at commit 22f0b46 under `repo/src/` unless stated.

| # | Claim in the video | Source |
|---|---|---|
| 1 | Repository by Jesse Vincent | README.md:334; LICENSE:3; `.claude-plugin/plugin.json:5-8` |
| 2 | 327,380 stars as of 2026-11-26 (narrated "more than three hundred and twenty-seven thousand") | `repo/meta.json` (GitHub API, checked 2026-11-26) |
| 3 | Fifteen skills | 15 directories with `SKILL.md` under `skills/` at 22f0b46 (counted); RELEASE-NOTES.md v7.0.2 also says "all 15 skills" |
| 4 | One startup hook | `hooks/hooks.json`: a single `SessionStart` entry, matcher `startup\|clear\|compact`, runs `hooks/session-start` (via `run-hook.cmd`). No other hook events (no PreToolUse etc.) |
| 5 | The hook pastes the using-superpowers skill into the agent's context on startup, after clear, after compaction | `hooks/session-start:25-28` reads `skills/using-superpowers/SKILL.md`; line 49 wraps it in `<EXTREMELY_IMPORTANT>You have superpowers…`; lines 76-88 emit it as `additionalContext` |
| 6 | Rule: "even a 1% chance a skill might apply… you ABSOLUTELY MUST invoke the skill" | `skills/using-superpowers/SKILL.md:11` |
| 7 | A skill is a markdown file with `name` + `description` frontmatter; the agent reads the description to decide whether to load it, then follows the whole file | `skills/writing-skills/references/discovery.md:7-15, 59`; frontmatter of every `SKILL.md` (e.g. `skills/brainstorming/SKILL.md:1-4`); `hooks/session-start:49` "For all other skills, use the 'Skill' tool" |
| 8 | Without the bootstrap, "the skills are dead weight — present on disk but never invoked" | `AGENTS.md:82` (the project's contributor guide) |
| 9 | "Ask for anything new and brainstorming fires" | brainstorming description, `skills/brainstorming/SKILL.md:3` ("before any creative work - creating features… or planning anything new"); `skills/using-superpowers/SKILL.md:30` ("Let's build X" → brainstorming first) |
| 10 | Brainstorming reads your code first | `skills/brainstorming/SKILL.md:42-50` ("Look Before You Ask") |
| 11 | One question at a time, starting with why | `SKILL.md:106` ("Ask one at a time"); `SKILL.md:66-67` (if they haven't said why, ask about that); RELEASE-NOTES v7.0.2 "When you haven't said why you want something, that's the first thing it asks" |
| 12 | Lays out the approaches with a recommendation | `SKILL.md:156-167` ("Recommend one and say why") |
| 13 | Writes a design document into your repo | `SKILL.md:245-246`: `docs/superpowers/specs/YYYY-MM-DD-<topic>-design.md`, committed |
| 14 | A fresh subagent reads it as a builder would (for a project) | `SKILL.md:250-253` (builder check); `skills/brainstorming/builder-check-prompt.md:7-22` |
| 15 | Nothing gets built until you approve the design document | `SKILL.md:269-274` (`<HARD-GATE>`) |
| 16 | Approval hands off to writing-plans "and no other skill" | `SKILL.md:281-282` |
| 17 | Plan = file of small tasks with exact files and interfaces; each task: write failing test, run to see it fail, implement, run to see it pass, commit | `skills/writing-plans/SKILL.md:16` (`docs/superpowers/plans/YYYY-MM-DD-<feature-name>.md`), `:34-50`, `:94-138` (task template) |
| 18 | Execution choice: subagent-driven ("Most thorough") or native/inline ("Cheapest and fastest") | `skills/writing-plans/SKILL.md:187-204`; README.md:316 |
| 19 | Fresh subagent per task that sees only that task's brief | `skills/subagent-driven-development/SKILL.md:8-12, 203-215` ("Never make a subagent read the whole plan file"); `scripts/task-brief` |
| 20 | It works test first; iron law "NO PRODUCTION CODE WITHOUT A FAILING TEST FIRST"; "Write code before the test? Delete it. Start over." | `skills/test-driven-development/SKILL.md:31-45`; implementer report must include TDD evidence (`implementer-prompt.md:133-135`) |
| 21 | A second fresh subagent reviews the diff and gives two verdicts: spec compliance and code quality | `skills/subagent-driven-development/task-reviewer-prompt.md:1-8, 161-187`; `SKILL.md:253-259` |
| 22 | Failures go back for fixes, five rounds at most | `references/fix-loop.md:20-21` ("Five rounds maximum per task"), `:59-77` (the breaker) |
| 23 | Every decision lands in a ledger file | `SKILL.md:19-24` (`Ruling: … — … — …`), `:113-126` (`<workspace>/progress.md`) |
| 24 | One last reviewer, on the most capable model, reads the whole branch | `SKILL.md:148-150`; `references/final-review.md:6-16` |
| 25 | Install in Claude Code: `/plugin install superpowers@claude-plugins-official`, via "the official Claude plugin marketplace" | README.md:58-66 (README's claim; not checked against the marketplace page) |
| 26 | Other agents (Codex, Cursor, Gemini CLI…) have their own install lines | README.md:84-306 (16 harnesses listed) |
| 27 | Acceptance test: "Let's make a react todo list" must auto-trigger brainstorming before any code | `AGENTS.md:84-88`; README.md:306 |
| 28 | Artefacts: dated design doc, plan, a branch of commits with tests, final choice merge / PR / keep | rows 13, 17; `skills/using-git-worktrees/SKILL.md` (branch via native tool or `git worktree add -b`); SDD `SKILL.md:105-106` (never on main without consent); `skills/finishing-a-development-branch/SKILL.md:57-65` (exactly three options) |
| 29 | Ledger sits in a git-ignored folder, deleted once the final review is clean | `scripts/sdd-workspace:1-4, 100-103` (`.superpowers/sdd/<plan>/`, self-ignoring `.gitignore`); `references/final-review.md:44-46` |
| 30 | Subagent mode costs a fresh context per task and per review | `skills/writing-plans/SKILL.md:191`; `skills/executing-plans/SKILL.md:12-15` |
| 31 | The rules are instructions the model reads, not checks that block it | Inference from the code: the only hook is SessionStart (row 4); skills are markdown. Phrase it as our reading |
| 32 | README admits skills sometimes fire when they shouldn't or stay silent when they should; diagnosing-superpowers skill | README.md:328-330; `skills/diagnosing-superpowers/SKILL.md` |
| 33 | Visual companion loads the Prime Radiant logo from their website by default, which includes the version; env var turns it off | README.md:400 (`SUPERPOWERS_DISABLE_TELEMETRY`; also honours `DISABLE_TELEMETRY`, `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC`); `skills/brainstorming/scripts/server.cjs:106-108` |
| 34 | When the request already says everything, brainstorming just does it ("make the icon cornflower blue") | `skills/brainstorming/SKILL.md:22-23` |
| 35 | spec-kit has you run each step yourself | github/spec-kit @ f201054 README.md:106-107: "Run these skills in your agent's chat… one at a time, reviewing each result before continuing." |
| 36 | MIT licence | LICENSE; meta.json |

**Self-reported, available but not narrated:** RELEASE-NOTES.md v7.0.2 blind-graded brainstorming evals on the project's own scenarios (filler questions 41 → 23 against 7.0.1; "the reason behind the request came out before any approach in 33 of 33 conversations"). If a scene uses them, attribute ("the release notes report… on their own test scenarios").

## 5. Guardrails

- **Prompted, not enforced.** Say "the skill tells the agent", "the rule says", never "it guarantees" or "it blocks". The only code-level piece is the SessionStart hook that injects text. The README's "Mandatory workflows, not suggestions" (README.md:324) is the project's framing, not a mechanism.
- **Agent support varies.** Bootstrap delivery differs per harness (Hermes loses it after compaction, README.md:277-279; Antigravity relies on skill descriptions, README.md:92-94). Don't claim identical behaviour everywhere. The video shows Claude Code.
- **Stale README lines — do not repeat on screen:** "bite-sized tasks (2-5 minutes each)… complete code" (README.md:314) contradicts the current writing-plans skill (tasks sized by test cycle; code steps give signatures, not bodies, SKILL.md:142-161). "presents options (merge/PR/keep/discard)" (README.md:322): the skill presents exactly three; discard only when asked (finishing SKILL.md:78-82).
- **Example material.** The todo-list session, its dated file names (`2026-11-26-todo-list-…`), task names, commit messages and the rushed session in `problem` are illustrative: label "example" on screen. The message "Let's make a react todo list" itself is real (AGENTS.md:86); say so with its source tag when shown alone.
- **Worktree is consent-based.** using-git-worktrees asks before creating one (SKILL.md:41-45); don't show it as automatic. SDD refuses main/master without explicit consent.
- **Builder check is for "a project"** (full design), not for a small change.
- **Telemetry: exact words.** "By default, the Prime Radiant logo on brainstorming's optional visual companion feature is loaded from our website. It includes the version." No project, prompt or agent details (README.md:400). No alarm, no reassurance beyond that.
- **No logos.** No Anthropic/Claude, OpenAI, GitHub, Google, Cursor or Prime Radiant marks; no `assets/app-icon.png` or `assets/superpowers-small.svg`. Names in our typography only.
- **"Official marketplace"** is the README's claim (README.md:58); we did not check the marketplace page. Fine to say as the README says it; don't add more.
- **spec-kit:** one sentence only (verdict). Don't characterise spec-kit beyond its README line.
- **Not hype.** Don't repeat "that works" (repo description) or "It's not uncommon for your agent to work autonomously for a couple hours at a time without deviating from the plan" (README.md:44: self-reported anecdote without conditions).

## 6. Colour key (one meaning per colour, whole video)

| Colour | `D.colors` | Meaning |
|---|---|---|
| green | `#3fd17a` | passed / the repo's effect: an approved gate, a passing test, an approved review, an artefact that now exists |
| red | `#f0524f` | failure: the rushed code in `problem`, a failing test (the RED step), a review finding |
| amber | `#f2b33d` | waiting on you, or cost: a gate held for approval, the cost meter, the telemetry note |
| blue | `#5aa9ff` | your input: your request, your answers, your approval |
| violet | `#a98bff` | a fresh subagent: builder check, implementer, task reviewer, final reviewer |
| white | `#eef3f8` | the agent (the main session) |

## 7. Recurring objects

**The one metaphor: the workflow is a corridor of glass gates.** Five gates stand one behind another on the studio floor, each a skill. The agent (a small white light) can only move to the next gate after the current one has produced its artefact, and the artefacts collect on a stepped rack beside the corridor. Positions are in `D.pos`.

- **The skills shelf** (hook, idea): fifteen glass cards, one per skill, real `name` on top and real `description` on the face (`D.skills`). Fanned behind the repo card with `K.fan` (`D.pos.shelf`). In `idea` the five workflow cards leave the shelf and become the gates' lintels.
- **The hook card / entrance plate:** in `hook`, one separate card `hooks/session-start` (`D.pos.hookCard`). From `idea` on, the hook is a thin glass floor plate at the corridor entrance (`D.pos.entrance`, z = 0.95) that lights when a session starts.
- **The gate corridor:** gates at x = 0, z = 0, −1.1, −2.2, −3.3, −4.4 in `D.gates` order: `brainstorming`, `writing-plans`, `using-git-worktrees`, `subagent-driven-development`, `finishing-a-development-branch`. Each: two glass posts 1.05 m tall, 0.66 m apart; a glass lintel card 0.8 × 0.16 m at y 1.13 with the skill name in mono; a horizontal light bar across the opening at y 0.55 (amber = held for your approval, turns green and slides up when passed); a thin base. `test-driven-development` and `requesting-code-review` live inside gate 4 as the task loop, not as gates.
- **The agent light:** white sphere r 0.035 m at y 0.55, travelling along x = 0. **Subagent lights:** violet, r 0.025, appear beside a gate, do one job, vanish.
- **The artefact rack:** a matte plinth at (1.3, 0, −1.05), turned −0.38 rad toward the camera, with four stepped slots (`D.pos.rack.slots`): design doc, plan, ledger, commits. Newer cards stand behind and higher, so every title stays visible. Artefact cards are 0.6 × 0.4 m glass with the real path pattern as title (`D.artefacts`).
- **The display:** `K.display` at (−1.35, 0, −0.75), ry 0.42, w 1.25: the agent session (rushed example in `problem`, install + example session in `use`).
- **Request tile:** a blue `K.tile` with the user's words. **Test tiles:** red (failing) turning green (passing). **Code tiles:** in `problem`, red, piling up.
- **"Your repo" card** (use, verdict): a tall glass card (`D.pos.repoTree`) with `UI.fileTree` that gains the artefact files.

## 8. Segments (durations from `audio/timings.json`)

| # | Segment | Dur | The question → one-sentence answer | Visual centrepiece | On the display / cards |
|---|---|---|---|---|---|
| 1 | hook | 25.9 s | What is this? → Fifteen skills and one startup hook that give your coding agent a design-plan-test-review way of working. | Repo card, the fifteen skill cards fanning out behind it, the single hook card apart | `UI.repoHead` with stars; skill names; stat 327,380 |
| 2 | problem | 35.7 s | What hurts without it? → The agent codes before it understands, fills gaps with guesses, skips or fakes tests, and loses agreements on compaction. | The display typing an example rushed session while red code tiles pile up on the floor | example terminal (`D.rushed`); the brainstorming quote card (`D.ex.brainstormCause`) |
| 3 | idea | 33.8 s | What is the one idea? → Skills are files the agent loads when their description matches; superpowers chains them like gates that each leave a readable artefact. | The five workflow skill cards rise off the shelf and become the lintels of a corridor of glass gates | `brainstormFront` frontmatter; `deadWeight` |
| 4 | inside | 79.8 s | How does it work? → The hook injects the 1% rule; brainstorming writes a design behind a hard gate; writing-plans writes test-first tasks; subagent-driven development runs each task with a fresh implementer under TDD and a two-verdict reviewer, capped fix loop, ledger, final review. | The camera travels down the corridor; the agent light passes each gate as its artefact lands on the rack | `hooksJson`, `usingRule`, `hardGate`, `taskTemplate`, `tddIronLaw`, `reviewerOutput`, `fixLoopCap` |
| 5 | use | 46.9 s | What does using it look like? → One install command, then an ordinary request that comes back as a question, and a repo that ends with a design, a plan, tested commits and a merge/PR/keep choice. | Display running install + example session, "your repo" file tree filling up, corridor lighting gate by gate behind | `installClaude`, `acceptance`, `D.session`, `planHandoff`/`D.modes`, `finishMenu` |
| 6 | verdict | 55.2 s | What do I get, what does it cost, when not? → A record you can read; more time and tokens; rules the model can still skip; telemetry opt-out; small requests go straight through. MIT. | The rack lit as "the record", the amber cost of extra subagent lights, a gate the agent light could walk around, end card | `readmeWrong`, `readmeTelemetry`, `quickTask`, `D.specKit`, end card |

Total 4:41 (280.9 s).

## 9. Author pairs and hand-overs

| Pair | Segments | Hands over |
|---|---|---|
| A | `01-hook_02-problem` | hook ends: camera pulled back from the fanned shelf; the five workflow cards glowing white, the other ten dimmed; the display visible dark at left. problem starts: on the display (same position) as its screen wakes. problem ends: the brainstorming quote card floating in front of the display, the red tile heap dim on the floor. |
| B | `03-idea_04-inside` | idea starts: on that same brainstorming card (real `skills/brainstorming/SKILL.md`), turned to show its frontmatter. idea ends: wide view of the finished corridor of five gates, bars amber, entrance plate glowing, agent light waiting at the entrance, empty rack. inside starts there; inside ends: wide corridor, gates 1–4 green, gate 5 amber, rack holding design doc, plan, ledger and commit slabs, final reviewer's violet light fading. |
| C | `05-use_06-verdict` | use starts: display at left in focus (Claude Code terminal), corridor reset (all bars amber, rack empty) soft behind. use ends: "your repo" card with the new files and the three-option finish card in front; ledger file fading from the tree. verdict starts on the rack as "the record" (design, plan, commits lit green) and ends on the end card. |
