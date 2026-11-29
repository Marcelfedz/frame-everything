// Shared data for the superpowers Gitframe video. Generated from the pinned clone (read-only) by the producer.
// Every excerpt is verbatim from obra/superpowers @ 22f0b46 (commit 22f0b463e7a5e579904dd6211a520321035526f7, 2026-11-03).
// Excerpts: D.ex.<key> = { path, lines, src, text, note? } — show `text` exactly; put `src` in K.source() while it is on screen.
// Anything marked example below is illustrative and must be labelled "example" on screen.

export const D = {
  repo: "obra/superpowers",
  url: "https://github.com/obra/superpowers",
  sha: "22f0b463e7a5e579904dd6211a520321035526f7",
  sha7: "22f0b46",
  commitDate: "2026-11-03",
  checked: "2026-11-26",
  license: "MIT",
  stars: 327380,
  version: '7.0.2',
  author: 'Jesse Vincent',
  description: "An agentic skills framework & software development methodology that works.",
  srcTag: (path) => `${D.repo} @ ${D.sha7}` + (path ? ` · ${path}` : ''),

  // narrated numbers (exactly these four) and their sources
  numbers: {
    stars:   { value: 327380, shown: '327,380', spoken: 'more than three hundred and twenty-seven thousand', line: 'stars on GitHub, as of 26 Nov 2026', src: 'GitHub API via repo/meta.json, checked 2026-11-26' },
    skills:  { value: 15, shown: '15', line: 'skills in skills/ at 22f0b46', src: 'skills/*/SKILL.md at 22f0b46 (15 directories)' },
    percent: { value: 1, shown: '1%', line: 'chance a skill applies → the agent must invoke it', src: 'obra/superpowers @ 22f0b46 · skills/using-superpowers/SKILL.md:11' },
    rounds:  { value: 5, shown: '5', line: 'fix rounds at most per task, then the controller rules', src: 'obra/superpowers @ 22f0b46 · skills/subagent-driven-development/references/fix-loop.md:21' },
  },

  // the workflow as gates (order from README.md:310-322 and the hand-offs inside each skill)
  gates: [
    { skill: 'brainstorming',                  path: 'skills/brainstorming/SKILL.md',                  makes: 'design doc',      handoff: 'invoke superpowers:writing-plans and no other skill (SKILL.md:281-282)' },
    { skill: 'writing-plans',                  path: 'skills/writing-plans/SKILL.md',                  makes: 'plan',            handoff: 'REQUIRED SUB-SKILL: subagent-driven-development or executing-plans (SKILL.md:200-204)' },
    { skill: 'using-git-worktrees',            path: 'skills/using-git-worktrees/SKILL.md',            makes: 'isolated branch', handoff: 'called by subagent-driven-development setup (SKILL.md:103-104)' },
    { skill: 'subagent-driven-development',    path: 'skills/subagent-driven-development/SKILL.md',    makes: 'tested commits',  handoff: 'Use superpowers:finishing-a-development-branch (references/final-review.md:49)', inside: ['test-driven-development', 'requesting-code-review'] },
    { skill: 'finishing-a-development-branch', path: 'skills/finishing-a-development-branch/SKILL.md', makes: 'merge / PR / keep', handoff: 'end' },
  ],

  // what lands in your repo (paths are the real patterns; the dated names are an example)
  artefacts: [
    { key: 'design', pattern: 'docs/superpowers/specs/YYYY-MM-DD-<topic>-design.md', example: 'docs/superpowers/specs/2026-11-26-todo-list-design.md', kept: 'committed', src: 'skills/brainstorming/SKILL.md:245-246' },
    { key: 'plan',   pattern: 'docs/superpowers/plans/YYYY-MM-DD-<feature-name>.md', example: 'docs/superpowers/plans/2026-11-26-todo-list.md', kept: 'in the repo', src: 'skills/writing-plans/SKILL.md:16' },
    { key: 'ledger', pattern: '.superpowers/sdd/<plan-basename>/progress.md', example: '.superpowers/sdd/2026-11-26-todo-list/progress.md', kept: 'git-ignored, deleted after a clean final review', src: 'skills/subagent-driven-development/SKILL.md:113-123 · references/final-review.md:44-46' },
    { key: 'briefs', pattern: '.superpowers/sdd/<plan-basename>/task-<N>-brief.md · task-<N>-report.md · review-<base7>..<head7>.diff', kept: 'git-ignored scratch', src: 'scripts/task-brief:7 · scripts/review-package:8 · SKILL.md:216-217' },
    { key: 'commits', pattern: 'one or more commits per task, each with its test', kept: 'on the work branch', src: 'skills/writing-plans/SKILL.md:132-137' },
  ],

  // ledger line formats (real formats; fill-ins on screen are examples)
  ledger: {
    first: '# SDD ledger — plan: <plan file path>',
    ruling: 'Ruling: <what you decided> — <why> — <what it costs if wrong>',
    fixRound: 'Task <N>: fix round <R>/5 (<X> addressed, <Y> open — <finding one-liners>; commits <a7>..<b7>)',
    complete: 'Task <N>: complete (commits <base7>..<head7>, review clean)',
    src: 'skills/subagent-driven-development/SKILL.md:23,123,313 · references/fix-loop.md:54',
  },

  // the two execution modes offered at the end of writing-plans (verbatim, writing-plans/SKILL.md:191-192)
  modes: {
    subagent: 'Subagent-driven - A fresh subagent implements each task and a fresh reviewer checks it before the next one starts, then a whole-branch review at the end. Most thorough; costs a fresh context per task and per review.',
    native: 'Native - I implement every task myself in this session, the way this harness runs work, then one fresh reviewer on the most capable model checks the whole branch. Cheapest and fastest; no independent review until the end. Runs well with a mid-tier session model, since the plan carries the design.',
  },

  // the five plan-step labels (writing-plans/SKILL.md:108-132), in order
  planSteps: ['Step 1: Write the failing test', 'Step 2: Run test to verify it fails', 'Step 3: Implement', 'Step 4: Run test to verify it passes', 'Step 5: Commit'],

  // reviewer verdict labels (task-reviewer-prompt.md:163-185)
  verdicts: { spec: ['✅ Spec compliant', '❌ Issues found'], quality: ['Approved', 'Needs fixes'] },

  // example session (ILLUSTRATIVE — label "example" on screen). The first user line is the project's real acceptance test (AGENTS.md:86).
  session: [
    { who: 'user',  text: "Let's make a react todo list" },
    { who: 'tool',  text: 'Skill: superpowers:brainstorming' },
    { who: 'agent', text: 'Before I build anything: who is this list for, and what should it do for them that a sticky note does not?' },
    { who: 'user',  text: 'Just me. Quick capture during the day, and I want it to survive a page reload.' },
    { who: 'agent', text: 'Two ways to build it. A: one component, state in localStorage. B: a small store with a reducer. I recommend A: fewer parts, nothing you said needs B.' },
    { who: 'user',  text: 'A.' },
    { who: 'agent', text: 'Design written to docs/superpowers/specs/2026-11-26-todo-list-design.md. A reviewer read it first. Please approve it.' },
    { who: 'user',  text: 'Approved.' },
    { who: 'tool',  text: 'Skill: superpowers:writing-plans' },
    { who: 'agent', text: 'Plan complete and saved to docs/superpowers/plans/2026-11-26-todo-list.md. Which execution approach would you prefer?' },
  ],
  // problem segment: the rushed session (ILLUSTRATIVE — label "example")
  rushed: [
    { t: 'add a todo list to my app', c: 'user' },
    { t: 'Write src/TodoList.tsx', c: 'dim', p: '  ' },
    { t: 'Write src/store/todos.ts', c: 'dim', p: '  ' },
    { t: 'Write src/hooks/useSync.ts', c: 'dim', p: '  ' },
    { t: 'Edit src/App.tsx', c: 'dim', p: '  ' },
    { t: 'Done! The todo list is ready with sync, filters and drag-and-drop. All tests pass.', c: 'claude', gap: 0.4 },
  ],
  // the small request that goes straight through (real example from brainstorming/SKILL.md:22-23)
  smallRequest: 'make the icon cornflower blue',

  // install commands, verbatim from README.md
  install: {
    claude: '/plugin install superpowers@claude-plugins-official',
    claudeAlt: ['/plugin marketplace add obra/superpowers-marketplace', '/plugin install superpowers@superpowers-marketplace'],
    cursor: '/add-plugin superpowers',
    gemini: 'gemini extensions install https://github.com/obra/superpowers',
    codexCli: '/plugins',
    src: 'README.md:58-66 (Claude Code) · 126-128 (Cursor) · 108-118 (Codex CLI) · 164-166 (Gemini CLI)',
  },
  telemetryEnv: 'SUPERPOWERS_DISABLE_TELEMETRY',

  // spec-kit, for the one comparison sentence in verdict (github/spec-kit @ f201054 README.md:106-107)
  specKit: { line: "Run these skills in your agent's chat, not your terminal, one at a time, reviewing each result before continuing.", src: 'github/spec-kit @ f201054 · README.md:106-107' },

  // colour key — one meaning per colour for the whole video
  colors: {
    green:  '#3fd17a', // passed / the repo's effect: an approved gate, a passing test, an approved review, an artefact that now exists
    red:    '#f0524f', // failure: the rushed code in problem, a failing test (RED), a review finding
    amber:  '#f2b33d', // waiting on you, or cost: a gate held for approval, the cost meter, the telemetry note
    blue:   '#5aa9ff', // your input: your request, your answers, your approval
    violet: '#a98bff', // a fresh subagent: builder check, implementer, task reviewer, final reviewer
    white:  '#eef3f8', // the agent (main session) light
  },

  // recurring objects — geometry and positions in metres (y up, camera usually at +z looking toward -z)
  pos: {
    display:  { at: [-1.35, 0, -0.75], ry: 0.42, w: 1.25 },            // K.display: the agent session (all segments that show a session)
    repoCard: { at: [0, 0.62, 0.12], w: 1.25, h: 0.5 },                // hook: UI.repoHead card
    shelf:    { from: [0, 0.62, -0.05], center: [0, 0.66, 2.6], radius: 3.1, spread: 1.3, lift: 0.08, card: [0.36, 0.5] }, // hook: 15 skill cards fanned (K.fan); idea: same cards
    hookCard: { at: [0.95, 0.3, 0.55], ry: -0.35, size: [0.42, 0.3] },  // hook: the single hooks/session-start card, set apart from the shelf, amber-free neutral glass
    corridor: { x: 0, z: [0, -1.1, -2.2, -3.3, -4.4] },                 // the 5 gates, in D.gates order, facing +z
    gate:     { opening: 0.66, postH: 1.05, post: 0.035, lintel: [0.8, 0.16], lintelY: 1.13, barY: 0.55, base: [0.8, 0.02, 0.12] },
    entrance: { at: [0, 0.006, 0.95], size: [0.9, 0.012, 0.5] },         // the SessionStart hook as a floor plate before gate 1
    agent:    { y: 0.55, r: 0.035 },                                     // white light; travels along x = 0 through the gates
    subagent: { r: 0.025 },                                              // violet lights, appear beside a gate and vanish when done
    rack:     { at: [1.3, 0, -1.05], ry: -0.38, plinth: [0.85, 0.12, 0.75],
                 slots: [[1.3, 0.42, -0.85], [1.3, 0.5, -0.97], [1.3, 0.58, -1.09], [1.3, 0.66, -1.21]], card: [0.6, 0.4] }, // stepped rack: artefact k on slot k, newer behind and higher so every title stays visible
    repoTree: { at: [0.15, 0.7, -0.35], ry: -0.18, size: [0.78, 0.9] },  // use: "your repo" card (UI.fileTree) beside the display
    quoteCard: { at: [-0.6, 0.8, 0.05], ry: 0.18, size: [1.0, 0.52] },   // problem end / idea start: the skills/brainstorming/SKILL.md card in front of the display (quote side, then frontmatter side)
  },

  ex: {
  "hooksJson": {
    "path": "hooks/hooks.json",
    "lines": "1-18",
    "src": "obra/superpowers @ 22f0b46 · hooks/hooks.json",
    "text": "{\n  \"hooks\": {\n    \"SessionStart\": [\n      {\n        \"matcher\": \"startup|clear|compact\",\n        \"hooks\": [\n          {\n            \"type\": \"command\",\n            \"command\": \"\\\"${CLAUDE_PLUGIN_ROOT}/hooks/run-hook.cmd\\\" session-start\",\n            \"powershell\": \"& \\\"${CLAUDE_PLUGIN_ROOT}/hooks/run-hook.cmd\\\" session-start\",\n            \"shell\": \"bash\",\n            \"async\": false\n          }\n        ]\n      }\n    ]\n  }\n}",
    "note": "the only hook event superpowers registers for Claude Code: SessionStart on startup|clear|compact"
  },
  "sessionStart": {
    "path": "hooks/session-start",
    "lines": "25",
    "src": "obra/superpowers @ 22f0b46 · hooks/session-start",
    "text": "skill_md=\"${PLUGIN_ROOT}/skills/using-superpowers/SKILL.md\"",
    "note": "the hook reads using-superpowers/SKILL.md ..."
  },
  "sessionContext": {
    "path": "hooks/session-start",
    "lines": "49",
    "src": "obra/superpowers @ 22f0b46 · hooks/session-start",
    "text": "session_context=\"<EXTREMELY_IMPORTANT>\\nYou have superpowers.\\n\\n**Below is the full content of your 'superpowers:using-superpowers' skill - your introduction to using skills. For all other skills, use the 'Skill' tool:**\\n\\n${using_superpowers_escaped}\\n</EXTREMELY_IMPORTANT>\"",
    "note": "... and wraps it in this context block (one long line; wrap it on screen, do not edit it)"
  },
  "usingRule": {
    "path": "skills/using-superpowers/SKILL.md",
    "lines": "10-24",
    "src": "obra/superpowers @ 22f0b46 · skills/using-superpowers/SKILL.md",
    "text": "<EXTREMELY-IMPORTANT>\nIf you think there is even a 1% chance a skill might apply to what you are doing, you ABSOLUTELY MUST invoke the skill.\n\nIF A SKILL APPLIES TO YOUR TASK, YOU DO NOT HAVE A CHOICE. YOU MUST USE IT.\n\nThis is not negotiable. You cannot rationalize your way out of this.\n</EXTREMELY-IMPORTANT>\n\n## The Rule\n\n**Invoke relevant or requested skills BEFORE any response or action** — including clarifying questions, exploring the codebase, or checking files. If it turns out wrong for the situation, you don't have to use it.\n\n**Before entering plan mode:** if you haven't already brainstormed, invoke the brainstorming skill first.\n\nThen announce \"Using [skill] to [purpose]\" and follow the skill exactly. If it has a checklist, create a todo per item."
  },
  "usingFront": {
    "path": "skills/using-superpowers/SKILL.md",
    "lines": "1-4",
    "src": "obra/superpowers @ 22f0b46 · skills/using-superpowers/SKILL.md",
    "text": "---\nname: using-superpowers\ndescription: Use when starting any conversation - establishes how to find and use skills, requiring skill invocation before ANY response including clarifying questions\n---"
  },
  "usingPriority": {
    "path": "skills/using-superpowers/SKILL.md",
    "lines": "28-31",
    "src": "obra/superpowers @ 22f0b46 · skills/using-superpowers/SKILL.md",
    "text": "When multiple skills apply, process skills come first — they set the approach, then implementation skills (frontend-design, etc.) carry it out. Brainstorming and systematic-debugging are Superpowers' most common process skills, but the rule holds for any of them.\n\n- \"Let's build X\" → superpowers:brainstorming first, then implementation skills.\n- \"Fix this bug\" → superpowers:systematic-debugging first, then domain skills."
  },
  "deadWeight": {
    "path": "AGENTS.md",
    "lines": "82",
    "src": "obra/superpowers @ 22f0b46 · AGENTS.md",
    "text": "A real integration loads the `using-superpowers` bootstrap at session start. The bootstrap is what causes skills to auto-trigger at the right moments. Without it, the skills are dead weight — present on disk but never invoked."
  },
  "acceptance": {
    "path": "AGENTS.md",
    "lines": "84-88",
    "src": "obra/superpowers @ 22f0b46 · AGENTS.md",
    "text": "**The acceptance test.** Open a clean session in the new harness and send exactly this user message:\n\n> Let's make a react todo list\n\nA working integration auto-triggers the `brainstorming` skill before any code is written. Paste the complete transcript in the PR."
  },
  "notProse": {
    "path": "AGENTS.md",
    "lines": "101",
    "src": "obra/superpowers @ 22f0b46 · AGENTS.md",
    "text": "Skills are not prose — they are code that shapes agent behavior. If you modify skill content:"
  },
  "brainstormFront": {
    "path": "skills/brainstorming/SKILL.md",
    "lines": "1-4",
    "src": "obra/superpowers @ 22f0b46 · skills/brainstorming/SKILL.md",
    "text": "---\nname: brainstorming\ndescription: \"You MUST use this before any creative work - creating features, building components, adding functionality, modifying behavior, or planning anything new, in software or out of it (a talk, a business, a renovation).\"\n---"
  },
  "discoveryWhy": {
    "path": "skills/writing-skills/references/discovery.md",
    "lines": "59",
    "src": "obra/superpowers @ 22f0b46 · skills/writing-skills/references/discovery.md",
    "text": "**Purpose:** Your agent reads the description to decide which skills to load for a given task. Make it answer: \"Should I read this skill right now?\"",
    "note": "how agents use the description line"
  },
  "brainstormCause": {
    "path": "skills/brainstorming/SKILL.md",
    "lines": "8-11",
    "src": "obra/superpowers @ 22f0b46 · skills/brainstorming/SKILL.md",
    "text": "You are very good at building. You build what you believe your human\npartner wants, and that belief is usually thinner than it feels. This\nskill is for finding out what they actually want, and why, before\nanything gets built."
  },
  "quickTask": {
    "path": "skills/brainstorming/SKILL.md",
    "lines": "22-24",
    "src": "obra/superpowers @ 22f0b46 · skills/brainstorming/SKILL.md",
    "text": "- **Everything that matters is in the request** (\"make the icon cornflower\n  blue\"). This is a quick, clear task. Do it, and say what you did.\n- **Something non-trivial is missing.** Start the conversation."
  },
  "brainstormOrder": {
    "path": "skills/brainstorming/SKILL.md",
    "lines": "26-32",
    "src": "obra/superpowers @ 22f0b46 · skills/brainstorming/SKILL.md",
    "text": "Before you start implementing, you must, in order:\n\n1. Lay out the approaches in a message of their own, and have your\n   human partner pick one (see Lay out the approaches).\n2. Write the design doc, short or full (see Size the Work).\n3. Get their approval of that doc.\n4. Invoke the superpowers:writing-plans skill."
  },
  "askOneAtATime": {
    "path": "skills/brainstorming/SKILL.md",
    "lines": "101-107",
    "src": "obra/superpowers @ 22f0b46 · skills/brainstorming/SKILL.md",
    "text": "Ask a question only when the answer would change what gets built and\nneither the request nor the project answers it. Otherwise, state your\ncall and your reason as a proposal they can correct, and move the work\nforward. Process steps are always your calls: writing things up, where\nfiles go, looking further, how to show something. Do them and say so.\nAsk one at a time. Use plain language, pitched just a little above where\nyour human partner is. Match their vocabulary; never use process jargon."
  },
  "approaches": {
    "path": "skills/brainstorming/SKILL.md",
    "lines": "156-164",
    "src": "obra/superpowers @ 22f0b46 · skills/brainstorming/SKILL.md",
    "text": "**Lay out the approaches.** Once you understand what they want, and\nbefore you write anything up, put the ways of building it in a message\nof its own. Come up with several real alternatives and drop the weak\nones, including any that work against why they want it and any the\nexisting work rules out. Sketch the two or three that remain concretely\nenough to picture, grounded in what the project actually does, with what\neach trades off. Recommend one and say why, then ask which way they want\nto go; if they've handed you the how, say you'll go with your pick\ninstead. When there's genuinely one sensible way, say so in that"
  },
  "designWhere": {
    "path": "skills/brainstorming/SKILL.md",
    "lines": "245-248",
    "src": "obra/superpowers @ 22f0b46 · skills/brainstorming/SKILL.md",
    "text": "**Where it goes:** in a software repo,\n`docs/superpowers/specs/YYYY-MM-DD-<topic>-design.md`, committed.\nOtherwise, pick a sensible place and say where. Your human partner's\npreferences override both."
  },
  "builderCheck": {
    "path": "skills/brainstorming/SKILL.md",
    "lines": "250-253",
    "src": "obra/superpowers @ 22f0b46 · skills/brainstorming/SKILL.md",
    "text": "**Builder check** (for a project): dispatch a fresh subagent with\n`builder-check-prompt.md` in this directory. When you tell your human\npartner you're writing it up, say a reviewer will read it first and you\nmay come back once with a few questions. Don't hand over the document"
  },
  "builderPrompt": {
    "path": "skills/brainstorming/builder-check-prompt.md",
    "lines": "7-12",
    "src": "obra/superpowers @ 22f0b46 · skills/brainstorming/builder-check-prompt.md",
    "text": "You are a talented [DOMAIN, e.g. \"software engineer\", \"event planner\",\n\"bakery consultant\"]. You've been handed a design document and asked to\nput together a plan to build what it describes. You will not be able to\ntalk to the person who wrote it.\n\nRead [DOCUMENT_PATH]."
  },
  "hardGate": {
    "path": "skills/brainstorming/SKILL.md",
    "lines": "269-283",
    "src": "obra/superpowers @ 22f0b46 · skills/brainstorming/SKILL.md",
    "text": "<HARD-GATE>\nNothing gets built until your human partner approves the design doc:\nthe short one for a small change, the full one for a project.\nBuilding includes writing product code, scaffolding, installing\ndependencies, creating projects, and invoking an implementation skill.\nReading and exploring are fine.\n\nTwo exceptions. If they opted out of the questions, the skill is done\nand the gate goes with it. A spike they said yes to may be built; it\nstays labeled throwaway, and keeping what it produced is a new request\nthat comes back through this gate.\n\nAfter the design doc is approved, the next step is the plan: invoke\nsuperpowers:writing-plans and no other skill.\n</HARD-GATE>"
  },
  "planWhere": {
    "path": "skills/writing-plans/SKILL.md",
    "lines": "16-17",
    "src": "obra/superpowers @ 22f0b46 · skills/writing-plans/SKILL.md",
    "text": "**Save plans to:** `docs/superpowers/plans/YYYY-MM-DD-<feature-name>.md`\n- (User preferences for plan location override this default)"
  },
  "planHeader": {
    "path": "skills/writing-plans/SKILL.md",
    "lines": "57-68",
    "src": "obra/superpowers @ 22f0b46 · skills/writing-plans/SKILL.md",
    "text": "# [Feature Name] Implementation Plan\n\n> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.\n\n**Goal:** [One sentence describing what this builds]\n\n**Architecture:** [2-3 sentences about approach]\n\n**Tech Stack:** [Key technologies/libraries]\n\n**Spec:** [path to the spec/design doc this plan implements — the plan\nargues from the spec, so the spec travels with it; executors read both]"
  },
  "taskTemplate": {
    "path": "skills/writing-plans/SKILL.md",
    "lines": "95-132",
    "src": "obra/superpowers @ 22f0b46 · skills/writing-plans/SKILL.md",
    "text": "### Task N: [Component Name]\n\n**Files:**\n- Create: `exact/path/to/file.py`\n- Modify: `exact/path/to/existing.py:123-145`\n- Test: `tests/exact/path/to/test.py`\n\n**Interfaces:**\n- Consumes: [what this task uses from earlier tasks — exact signatures]\n- Produces: [what later tasks rely on — exact function names, parameter\n  and return types. A task's implementer sees only their own task; this\n  block is how they learn the names and types neighboring tasks use.]\n\n- [ ] **Step 1: Write the failing test**\n\n```python\ndef test_specific_behavior():\n    result = function(input)\n    assert result == expected\n```\n\n- [ ] **Step 2: Run test to verify it fails**\n\nRun: `pytest tests/path/test.py::test_name -v`\nExpected: FAIL with \"function not defined\"\n\n- [ ] **Step 3: Implement `function(input: InputType) -> ResultType` in `exact/path/to/file.py`**\n\nOne line on the approach when the signature and the test leave a choice\n(which library call, which data structure); a code block only for an\nalgorithm they do not determine.\n\n- [ ] **Step 4: Run test to verify it passes**\n\nRun: `pytest tests/path/test.py::test_name -v`\nExpected: PASS\n\n- [ ] **Step 5: Commit**"
  },
  "planHandoff": {
    "path": "skills/writing-plans/SKILL.md",
    "lines": "189-194",
    "src": "obra/superpowers @ 22f0b46 · skills/writing-plans/SKILL.md",
    "text": "**\"Plan complete and saved to `docs/superpowers/plans/<filename>.md`. Please review the plan. Which execution approach would you prefer?**\n\n- **Subagent-driven** - A fresh subagent implements each task and a fresh reviewer checks it before the next one starts, then a whole-branch review at the end. Most thorough; costs a fresh context per task and per review.\n- **Native** - I implement every task myself in this session, the way this harness runs work, then one fresh reviewer on the most capable model checks the whole branch. Cheapest and fastest; no independent review until the end. Runs well with a mid-tier session model, since the plan carries the design.\n\n**For this plan I recommend <one of the two>, because <one sentence from the plan: how much the tasks depend on each other's interfaces, how many there are, what a shipped mistake would cost>. Does the plan capture what you want, and which approach should we use?\"**"
  },
  "worktreeCore": {
    "path": "skills/using-git-worktrees/SKILL.md",
    "lines": "10-12",
    "src": "obra/superpowers @ 22f0b46 · skills/using-git-worktrees/SKILL.md",
    "text": "Ensure work happens in an isolated workspace. Prefer your platform's native worktree tools. Fall back to manual git worktrees only when no native tool is available.\n\n**Core principle:** Detect existing isolation first. Then use native tools. Then fall back to git. Never fight the harness."
  },
  "worktreeAsk": {
    "path": "skills/using-git-worktrees/SKILL.md",
    "lines": "41-43",
    "src": "obra/superpowers @ 22f0b46 · skills/using-git-worktrees/SKILL.md",
    "text": "Has the user already indicated their worktree preference in your instructions? If not, ask for consent before creating a worktree:\n\n> \"Would you like me to set up an isolated worktree? It protects your current branch from changes.\""
  },
  "sddCore": {
    "path": "skills/subagent-driven-development/SKILL.md",
    "lines": "8-12",
    "src": "obra/superpowers @ 22f0b46 · skills/subagent-driven-development/SKILL.md",
    "text": "Execute plan by dispatching a fresh implementer subagent per task, a task review (spec compliance + code quality) after each, and a broad whole-branch review at the end.\n\n**Why subagents:** You delegate tasks to specialized agents with isolated context. By precisely crafting their instructions and context, you ensure they stay focused and succeed at their task. They should never inherit your session's context or history — you construct exactly what they need. This also preserves your own context for coordination work.\n\n**Core principle:** Fresh subagent per task + task review (spec + quality) + broad final review = high quality, fast iteration"
  },
  "sddMainBranch": {
    "path": "skills/subagent-driven-development/SKILL.md",
    "lines": "103-106",
    "src": "obra/superpowers @ 22f0b46 · skills/subagent-driven-development/SKILL.md",
    "text": "Ensure the work happens in an isolated workspace: use\nsuperpowers:using-git-worktrees to create one or verify the existing one.\nNever start implementation on a main/master branch without your human\npartner's explicit consent."
  },
  "compaction": {
    "path": "skills/subagent-driven-development/SKILL.md",
    "lines": "108-111",
    "src": "obra/superpowers @ 22f0b46 · skills/subagent-driven-development/SKILL.md",
    "text": "Conversation memory does not survive compaction. In real sessions,\ncontrollers that lost their place have re-dispatched entire completed task\nsequences — the single most expensive failure observed. Track progress in\na ledger file, not only in todos."
  },
  "ledgerFirstLine": {
    "path": "skills/subagent-driven-development/SKILL.md",
    "lines": "113-123",
    "src": "obra/superpowers @ 22f0b46 · skills/subagent-driven-development/SKILL.md",
    "text": "- Each plan owns a workspace: at skill start, run this skill's\n  `bash scripts/sdd-workspace PLAN_FILE` by its absolute path, from the\n  working tree you're executing in — it prints the plan's git-ignored\n  directory (under `<repo-root>/.superpowers/sdd/`), home to\n  every artifact for THIS plan: ledger, briefs, reports, review packages.\n  Another plan's directory is never yours to read or write.\n- Check for this plan's ledger at `<workspace>/progress.md`. If one exists,\n  read [references/resuming.md](references/resuming.md) before anything\n  else: it says whose ledger it is and where to resume.\n- Create the ledger with its identity as the first line:\n  `# SDD ledger — plan: <plan file path>`."
  },
  "briefOnly": {
    "path": "skills/subagent-driven-development/SKILL.md",
    "lines": "213-215",
    "src": "obra/superpowers @ 22f0b46 · skills/subagent-driven-development/SKILL.md",
    "text": "  (5) the report-file path and report contract. Exact values (numbers,\n  magic strings, signatures, test cases) appear only in the brief. Never\n  make a subagent read the whole plan file."
  },
  "neverParallel": {
    "path": "skills/subagent-driven-development/SKILL.md",
    "lines": "235",
    "src": "obra/superpowers @ 22f0b46 · skills/subagent-driven-development/SKILL.md",
    "text": "- Never dispatch multiple implementation subagents in parallel (conflicts)."
  },
  "reviewGate": {
    "path": "skills/subagent-driven-development/SKILL.md",
    "lines": "255-259",
    "src": "obra/superpowers @ 22f0b46 · skills/subagent-driven-development/SKILL.md",
    "text": "Per-task reviews are task-scoped gates. The broad review happens once, at the\nfinal whole-branch review. Never skip the task review, and never accept a\nreport missing either verdict — spec compliance AND task quality are both\nrequired. Implementer self-review never replaces the task review; both are\nneeded."
  },
  "ruling": {
    "path": "skills/subagent-driven-development/SKILL.md",
    "lines": "19-24",
    "src": "obra/superpowers @ 22f0b46 · skills/subagent-driven-development/SKILL.md",
    "text": "**Rulings, not stalls.** A running plan does not wait on a human. Conflicts,\nambiguities, plan defects, a cap you would have asked to exceed — decide\nthem. The spec is the binding authority, the plan is its argument, and your\njudgment settles what neither answers. Record every decision in the ledger as\n`Ruling: <what you decided> — <why> — <what it costs if wrong>`, and keep\ngoing. A wrong ruling costs rework your human partner can see and undo; a"
  },
  "taskComplete": {
    "path": "skills/subagent-driven-development/SKILL.md",
    "lines": "313-314",
    "src": "obra/superpowers @ 22f0b46 · skills/subagent-driven-development/SKILL.md",
    "text": "- `Task <N>: complete (commits <base7>..<head7>, review clean)`\n- `Task <N>: complete (commits <base7>..<head7>, <K> parked)` after a"
  },
  "finalModel": {
    "path": "skills/subagent-driven-development/SKILL.md",
    "lines": "148-150",
    "src": "obra/superpowers @ 22f0b46 · skills/subagent-driven-development/SKILL.md",
    "text": "**Architecture and design tasks**: use the most capable available model.\nThe final whole-branch review is one of these — dispatch it on the most\ncapable available model, not the session default."
  },
  "implementerJob": {
    "path": "skills/subagent-driven-development/implementer-prompt.md",
    "lines": "34-40",
    "src": "obra/superpowers @ 22f0b46 · skills/subagent-driven-development/implementer-prompt.md",
    "text": "    Once you're clear on requirements:\n    1. Implement exactly what the task specifies\n    2. Write tests (following TDD if task says to)\n    3. Verify implementation works\n    4. Commit your work\n    5. Self-review (see below)\n    6. Report back"
  },
  "reviewerOutput": {
    "path": "skills/subagent-driven-development/task-reviewer-prompt.md",
    "lines": "161-187",
    "src": "obra/superpowers @ 22f0b46 · skills/subagent-driven-development/task-reviewer-prompt.md",
    "text": "    ## Output Format\n\n    ### Spec Compliance\n\n    - ✅ Spec compliant | ❌ Issues found: [what's missing/extra/misunderstood,\n      with file:line references]\n    - ⚠️ Cannot verify from diff: [requirements you could not verify from the\n      diff alone, and what the controller should check — report alongside the\n      ✅/❌ verdict for everything you could verify]\n\n    ### Strengths\n    [What's well done? Be specific.]\n\n    ### Issues\n\n    #### Critical (Must Fix)\n    #### Important (Should Fix)\n    #### Minor (Nice to Have)\n\n    For each issue: file:line, what's wrong, why it matters, how to fix\n    (if not obvious).\n\n    ### Assessment\n\n    **Task quality:** [Approved | Needs fixes]\n\n    **Reasoning:** [1-2 sentence technical assessment]"
  },
  "doNotTrust": {
    "path": "skills/subagent-driven-development/task-reviewer-prompt.md",
    "lines": "64-67",
    "src": "obra/superpowers @ 22f0b46 · skills/subagent-driven-development/task-reviewer-prompt.md",
    "text": "    ## Do Not Trust the Report\n\n    Treat the implementer's report as unverified claims about the code. It\n    may be incomplete, inaccurate, or optimistic. Verify the claims against"
  },
  "fixLoopCap": {
    "path": "skills/subagent-driven-development/references/fix-loop.md",
    "lines": "20-21",
    "src": "obra/superpowers @ 22f0b46 · skills/subagent-driven-development/references/fix-loop.md",
    "text": "Everything else enters the loop. A fix round is one fix dispatch plus one\nscoped re-review. Five rounds maximum per task:"
  },
  "fixLoopLedger": {
    "path": "skills/subagent-driven-development/references/fix-loop.md",
    "lines": "53-54",
    "src": "obra/superpowers @ 22f0b46 · skills/subagent-driven-development/references/fix-loop.md",
    "text": "**After each round,** append to the ledger:\n`Task <N>: fix round <R>/5 (<X> addressed, <Y> open — <finding one-liners>; commits <a7>..<b7>)`"
  },
  "workspaceDelete": {
    "path": "skills/subagent-driven-development/references/final-review.md",
    "lines": "44-47",
    "src": "obra/superpowers @ 22f0b46 · skills/subagent-driven-development/references/final-review.md",
    "text": "When the final whole-branch review is clean and its fixes are merged,\ndelete this plan's workspace (`rm -rf <workspace>`) — the git history is\nthe record now. Sibling directories belong to other plans; leave them\nalone."
  },
  "workspaceIgnore": {
    "path": "skills/subagent-driven-development/scripts/sdd-workspace",
    "lines": "1-4",
    "src": "obra/superpowers @ 22f0b46 · skills/subagent-driven-development/scripts/sdd-workspace",
    "text": "#!/usr/bin/env bash\n# Resolve and ensure the working-tree directory SDD uses for one plan's\n# short-lived artifacts: task briefs, implementer reports, review packages,\n# and the progress ledger. Print the plan directory's absolute path."
  },
  "tddIronLaw": {
    "path": "skills/test-driven-development/SKILL.md",
    "lines": "31-45",
    "src": "obra/superpowers @ 22f0b46 · skills/test-driven-development/SKILL.md",
    "text": "## The Iron Law\n\n```\nNO PRODUCTION CODE WITHOUT A FAILING TEST FIRST\n```\n\nWrite code before the test? Delete it. Start over.\n\n**No exceptions:**\n- Don't keep it as \"reference\"\n- Don't \"adapt\" it while writing tests\n- Don't look at it\n- Delete means delete\n\nImplement fresh from tests. Period."
  },
  "tddCore": {
    "path": "skills/test-driven-development/SKILL.md",
    "lines": "10-12",
    "src": "obra/superpowers @ 22f0b46 · skills/test-driven-development/SKILL.md",
    "text": "Write the test first. Watch it fail. Write minimal code to pass.\n\n**Core principle:** If you didn't watch the test fail, you don't know if it tests the right thing."
  },
  "verifyLaw": {
    "path": "skills/verification-before-completion/SKILL.md",
    "lines": "14-20",
    "src": "obra/superpowers @ 22f0b46 · skills/verification-before-completion/SKILL.md",
    "text": "## The Iron Law\n\n```\nNO COMPLETION CLAIMS WITHOUT FRESH VERIFICATION EVIDENCE\n```\n\nIf you haven't run the verification command in this message, you cannot claim it passes."
  },
  "verifyRedFlags": {
    "path": "skills/verification-before-completion/SKILL.md",
    "lines": "50-55",
    "src": "obra/superpowers @ 22f0b46 · skills/verification-before-completion/SKILL.md",
    "text": "## Red Flags - STOP\n\n- Using \"should\", \"probably\", \"seems to\"\n- Expressing satisfaction before verification (\"Great!\", \"Perfect!\", \"Done!\", etc.)\n- About to commit/push/PR without verification\n- Trusting agent success reports"
  },
  "finishTests": {
    "path": "skills/finishing-a-development-branch/SKILL.md",
    "lines": "16-18",
    "src": "obra/superpowers @ 22f0b46 · skills/finishing-a-development-branch/SKILL.md",
    "text": "Run the project's full test suite (`npm test` / `cargo test` / `pytest` / `go test ./...`).\n\n**If tests fail**, report the failures and stop — the menu comes after a green suite:"
  },
  "finishMenu": {
    "path": "skills/finishing-a-development-branch/SKILL.md",
    "lines": "57-65",
    "src": "obra/superpowers @ 22f0b46 · skills/finishing-a-development-branch/SKILL.md",
    "text": "```\nImplementation complete. What would you like to do?\n\n1. Merge back to <base-branch> locally\n2. Push and create a Pull Request\n3. Keep the branch as-is (I'll handle it later)\n\nWhich option?\n```"
  },
  "readmeHowStart": {
    "path": "README.md",
    "lines": "38",
    "src": "obra/superpowers @ 22f0b46 · README.md",
    "text": "It starts from the moment you fire up your coding agent. As soon as it sees that you're building something, it *doesn't* just jump into trying to write code. Instead, it steps back and asks you what you're really trying to do. "
  },
  "installClaude": {
    "path": "README.md",
    "lines": "64-66",
    "src": "obra/superpowers @ 22f0b46 · README.md",
    "text": "  ```bash\n  /plugin install superpowers@claude-plugins-official\n  ```"
  },
  "installMarket": {
    "path": "README.md",
    "lines": "74-82",
    "src": "obra/superpowers @ 22f0b46 · README.md",
    "text": "  ```bash\n  /plugin marketplace add obra/superpowers-marketplace\n  ```\n\n- Install the plugin from this marketplace:\n\n  ```bash\n  /plugin install superpowers@superpowers-marketplace\n  ```"
  },
  "installCursor": {
    "path": "README.md",
    "lines": "126-128",
    "src": "obra/superpowers @ 22f0b46 · README.md",
    "text": "  ```text\n  /add-plugin superpowers\n  ```"
  },
  "installGemini": {
    "path": "README.md",
    "lines": "164-166",
    "src": "obra/superpowers @ 22f0b46 · README.md",
    "text": "  ```bash\n  gemini extensions install https://github.com/obra/superpowers\n  ```"
  },
  "installCodexCli": {
    "path": "README.md",
    "lines": "110-118",
    "src": "obra/superpowers @ 22f0b46 · README.md",
    "text": "  ```bash\n  /plugins\n  ```\n\n- Search for Superpowers:\n\n  ```bash\n  superpowers\n  ```"
  },
  "readmeWorkflow": {
    "path": "README.md",
    "lines": "310-324",
    "src": "obra/superpowers @ 22f0b46 · README.md",
    "text": "1. **brainstorming** - Activates before building anything. Draws out what you actually want, and why, through questions that get you describing it, then plays its understanding back for correction. Small changes get agreed in chat; projects get a written design document a builder could plan from.\n\n2. **using-git-worktrees** - Activates after design approval. Creates isolated workspace on new branch, runs project setup, verifies clean test baseline.\n\n3. **writing-plans** - Activates with approved design. Breaks work into bite-sized tasks (2-5 minutes each). Every task has exact file paths, complete code, verification steps.\n\n4. **subagent-driven-development** or **executing-plans** - Activates with plan. Either dispatches a fresh subagent per task with a review after each (most thorough), or implements every task inline in the current session with one fresh review of the whole branch at the end (cheapest).\n\n5. **test-driven-development** - Activates during implementation. Enforces RED-GREEN-REFACTOR: write failing test, watch it fail, write minimal code, watch it pass, commit. Deletes code written before tests.\n\n6. **requesting-code-review** - Activates between tasks. Reviews against plan, reports issues by severity. Critical issues block progress.\n\n7. **finishing-a-development-branch** - Activates when tasks complete. Verifies tests, presents options (merge/PR/keep/discard), cleans up worktree.\n\n**The agent checks for relevant skills before any task.** Mandatory workflows, not suggestions."
  },
  "readmeWrong": {
    "path": "README.md",
    "lines": "328",
    "src": "obra/superpowers @ 22f0b46 · README.md",
    "text": "Sometimes a session misbehaves: a skill fires when it shouldn't, stays silent when it should, or the agent ignores its plan, repeats work, or burns more tokens than you'd expect. Ask your coding agent to \"figure out what went wrong with superpowers in this session\" and it will invoke the **diagnosing-superpowers** skill. To examine an earlier session, name it: \"figure out what went wrong with superpowers in session `<id>`\"."
  },
  "readmeTelemetry": {
    "path": "README.md",
    "lines": "400",
    "src": "obra/superpowers @ 22f0b46 · README.md",
    "text": "Because skills and plugins don't provide any feedback to creators, we have no idea how many of you are using Superpowers. By default, the Prime Radiant logo on brainstorming's optional visual companion feature is loaded from our website. It includes the version of Superpowers in use. It does not include any details about your project, prompt, or coding agent. We don't see your clicks or anything about what you're building. This helps us have a rough idea of how many folks are using Superpowers and which version of Superpowers they're using. It's 100% optional. To disable this, set the environment variable `SUPERPOWERS_DISABLE_TELEMETRY` to any true value. Superpowers also honors Claude Code's `DISABLE_TELEMETRY` and `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC` opt-outs."
  },
  "readmeAuthor": {
    "path": "README.md",
    "lines": "334",
    "src": "obra/superpowers @ 22f0b46 · README.md",
    "text": "Superpowers is built by [Jesse Vincent](https://blog.fsck.com) and the rest of the folks at [Prime Radiant](https://primeradiant.com)."
  }
},

  skills: [
  {
    "name": "brainstorming",
    "path": "skills/brainstorming/SKILL.md",
    "description": "You MUST use this before any creative work - creating features, building components, adding functionality, modifying behavior, or planning anything new, in software or out of it (a talk, a business, a renovation)."
  },
  {
    "name": "diagnosing-superpowers",
    "path": "skills/diagnosing-superpowers/SKILL.md",
    "description": "Use when a superpowers session went wrong and your human partner wants to know why — repeated work, ignored plans, stumbles, poor results, a skill that didn't fire, \"it took too long\", \"why is it so expensive\", \"what is it doing\" — or wants to build a bug report for the superpowers maintainers, for the current session or a past one identified by id or path, on any harness."
  },
  {
    "name": "dispatching-parallel-agents",
    "path": "skills/dispatching-parallel-agents/SKILL.md",
    "description": "Use when facing 2+ independent tasks that can be worked on without shared state or sequential dependencies"
  },
  {
    "name": "executing-plans",
    "path": "skills/executing-plans/SKILL.md",
    "description": "Use when executing an implementation plan in the current session as the implementer yourself — your human partner chose inline execution, or no subagent tool is available"
  },
  {
    "name": "finishing-a-development-branch",
    "path": "skills/finishing-a-development-branch/SKILL.md",
    "description": "Use when implementation is complete, all tests pass, and you need to decide how to integrate the work"
  },
  {
    "name": "receiving-code-review",
    "path": "skills/receiving-code-review/SKILL.md",
    "description": "Use when receiving code review feedback, before implementing suggestions, especially if feedback seems unclear or technically questionable - requires technical rigor and verification, not performative agreement or blind implementation"
  },
  {
    "name": "requesting-code-review",
    "path": "skills/requesting-code-review/SKILL.md",
    "description": "Use when completing tasks, implementing major features, or before merging to verify work meets requirements"
  },
  {
    "name": "subagent-driven-development",
    "path": "skills/subagent-driven-development/SKILL.md",
    "description": "Use when executing implementation plans with independent tasks in the current session"
  },
  {
    "name": "systematic-debugging",
    "path": "skills/systematic-debugging/SKILL.md",
    "description": "Use when encountering any bug, test failure, or unexpected behavior, before proposing fixes"
  },
  {
    "name": "test-driven-development",
    "path": "skills/test-driven-development/SKILL.md",
    "description": "Use when implementing any feature or bugfix, before writing implementation code"
  },
  {
    "name": "using-git-worktrees",
    "path": "skills/using-git-worktrees/SKILL.md",
    "description": "Use when starting feature work that needs isolation from current workspace or before executing implementation plans - ensures an isolated workspace exists via native tools or git worktree fallback"
  },
  {
    "name": "using-superpowers",
    "path": "skills/using-superpowers/SKILL.md",
    "description": "Use when starting any conversation - establishes how to find and use skills, requiring skill invocation before ANY response including clarifying questions"
  },
  {
    "name": "verification-before-completion",
    "path": "skills/verification-before-completion/SKILL.md",
    "description": "Use when about to claim work is complete, fixed, or passing, before committing or creating PRs - requires running verification commands and confirming output before making any success claims; evidence before assertions always"
  },
  {
    "name": "writing-plans",
    "path": "skills/writing-plans/SKILL.md",
    "description": "Use when you have a spec or requirements for a multi-step task, before touching code"
  },
  {
    "name": "writing-skills",
    "path": "skills/writing-skills/SKILL.md",
    "description": "Use when creating new skills, editing existing skills, or verifying skills work before deployment"
  }
],
};
