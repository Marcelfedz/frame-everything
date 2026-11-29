# Narration — obra/superpowers

Gitframe video. Facts and guardrails: `briefing.md`.
voice: af_heart

## hook

This is superpowers, a repository by Jesse Vincent.

(pause 1)

It gives your coding agent a way of working. Talk the design through, write a plan, then build it test first, with a review after every task.

Under the hood it is fifteen skills and one startup hook. As of November twenty-sixth, twenty twenty-six, it has more than three hundred and twenty-seven thousand stars on GitHub.

This is how it does spec-driven development, and how you install it.

## problem

You know the pattern. You ask your agent for a feature, and before you finish explaining, it is writing code.

It guesses what you meant. It fills every gap with its own assumptions, and you find out when you read the diff. By then the wrong thing is already built.

Tests come after the code, if they come at all. And at the end it says "Done, all tests pass," without having run them. In a long session the context gets compacted, and the details you agreed on can go with it.

The brainstorming skill in this repo names the cause in its first lines. "You are very good at building. You build what you believe your human partner wants, and that belief is usually thinner than it feels."

## idea

First, what a skill is. A skill is one markdown file, {SKILL.md|skill dot M-D}, with a name and a line that says when to use it. Your agent reads those lines, and when one matches the task, it opens the whole file and follows it.

Superpowers chains its skills like gates. Each gate makes the agent produce something you can read: a design, then a plan, then tests it has watched fail. The next gate starts from that.

A hook at the start of every session tells the agent to look for a skill before it does anything. Without it, the project's own guide says, the skills are dead weight, present on disk but never invoked.

## inside

Here is the chain at the pinned commit.

On startup, after a clear and after compaction, the hook pastes the {using-superpowers|using superpowers} skill into the agent's context. Its rule: if there is even a one percent chance a skill applies, the agent must invoke it.

Ask for anything new, and brainstorming fires. It reads your code first, asks one question at a time, starting with why, and lays out the approaches with its recommendation. Then it writes a design document into your repo, has a fresh subagent read it as a builder would, and stops. Nothing gets built until you approve that document.

Approval hands off to {writing-plans|writing plans}, and to no other skill. The plan is a file of small tasks, each with its exact files and interfaces. Every task follows one pattern: write the failing test, watch it fail, write the code, watch it pass, commit.

Then {subagent-driven-development|subagent driven development} runs the plan. Each task goes to a fresh subagent that sees only that task's brief. It works test first, under the iron law of the test-driven development skill: no production code without a failing test first. Code written before its test gets deleted.

A second fresh subagent reviews the diff and gives two verdicts: does it match the spec, and is it well built. Failures go back for fixes, five rounds at most, and every decision lands in a ledger file. When every task is done, one last reviewer, on the most capable model, reads the whole branch.

## use

In Claude Code, you install it from the official plugin marketplace with one command. Other agents, from Codex and Cursor to Gemini, have their own install lines in the README.

Then you just ask. The project's own acceptance test is the message {Let's make a react todo list,|Let's make a React to-do list,} and a working install answers with a question, not with code.

In this example session, it asks what the list is for, proposes approaches and writes the design. You approve. The plan follows, and you choose how to run it: with subagents, the most thorough, or inline, the cheapest.

When it is done, your repo holds a dated design document and a plan, a branch of small commits with their tests, and a final choice. Merge, open a pull request, or keep the branch. The working ledger sits in a git-ignored folder, deleted once the final review is clean.

## verdict

What you get is a record. You read a design and a plan before any code exists, every task has a test you saw fail, and every task gets a second pair of eyes.

It costs time and tokens. Subagent mode pays for a fresh context per task and per review, which is why the cheaper inline mode exists.

The rules are instructions the model reads, not checks that block it. The README admits skills sometimes fire when they shouldn't or stay silent when they should, and ships a diagnosing skill to find out why. One more thing to know: the optional browser companion in brainstorming loads a logo from Prime Radiant's website, which tells them your version. An environment variable turns that off.

When your request already says everything, brainstorming just does it. For anything bigger, your agent writes the spec before the code. Where spec-kit has you run each step yourself, superpowers lets the agent trigger them.

Superpowers is {MIT|M-I-T} licensed.

(pause 2)
