# Narration — kajisho5/ffmpeg-skill

Gitframe video. Facts and guardrails: `briefing.md`.
voice: am_fenrir

## hook

This is {ffmpeg-skill|F F M peg skill}, a repository by {kajisho5|kah jee show five}.

(pause 1)

It gives your coding agent a video editor. Forty-two small tools that run {FFmpeg|F F M peg} on your own machine, then check their own work. Cuts, captions, vertical crops, loudness: you ask, and the agent runs the tools. As of November twenty-seventh, twenty twenty-six, it has almost twelve thousand stars, and more than a quarter of them arrived this week.

## problem

Here's the problem it solves. Your agent already knows {FFmpeg|F F M peg}, sort of. Ask for a vertical clip, and it writes one long command, full of flags it half remembers. Like the rest of us.

The project's {README|read-me} lists what goes wrong. The agent assumes a frame rate. It picks a codec the container can't hold. It re-encodes a whole file that only needed a copy. Then it says done, without ever opening the result.

And here's the nasty part. A wrong {FFmpeg|F F M peg} command often still exits with code zero. Get a colour tag wrong, and the run finishes fine, with a washed-out picture. Exit zero is not a check. Somebody has to look.

## idea

The idea is simple. Don't let the agent write {FFmpeg|F F M peg} at all. Give it one typed tool per job, with named options, like aspect {9:16|nine by sixteen} and fit crop. The tool builds the real command, and it never takes a raw filter string from the agent.

Then every tool measures its own promise after it runs. The loudness tool measures the loudness again. The cut tool reports how far a cut snapped to a keyframe. That's why there are forty-two of them, instead of one giant tool with a mode for everything. Probe first, edit, check, verify. Every job runs the same loop.

## inside

Let's open it up. Your agent reads {SKILL.md|skill dot M D} every session. It holds the workflow, a table that maps plain requests to tools, and a fixed report format. The tools live in the scripts folder: forty-two Python files, standard library only. Each one declares its options with {argparse|arg parse}, the usual Python way to build a command line.

Now the clever bit, which the author calls {SPEC|spec}. A function in the contract module imports every script and stops it right at parse args, so it can grab the live parser. From that parser it writes each tool's input schema. The {MCP|M C P} server builds its tool list from the same contract. Add a flag to a script, and the schema and the {MCP|M C P} tools pick it up with no second edit. If the docs fall behind, the build fails.

Now follow one call. A shared runner turns the options into a list of arguments for {FFmpeg|F F M peg}, never a shell command, and lets it open local files only. It refuses to overwrite an existing file unless you say so. When {FFmpeg|F F M peg} finishes, the tool probes the file it wrote and returns {JSON|jason} with a verified flag. Next to it sits a list called unverified: what it could not measure, like whether the subject is still in frame. For that, it renders a contact sheet, and your agent has to look with its own eyes.

## use

Using it starts with one command. {npx|N P X} {ffmpeg-skill|F F M peg skill} setup. It copies the skill into the skills folder of every agent it finds: Claude Code, Cursor or Codex. If {FFmpeg|F F M peg} is missing, it prints the install command for your package manager, and runs it. Then it checks your machine with doctor. You'll need Node to install it, and {Python 3.10|Python three point ten} or newer to run it.

After that, you just talk. Here's the {README's|read-me's} own example. Take {interview.mp4|interview dot M P four}, keep two stretches, and make it a sixty-second Reel. The agent probes the file, cuts both segments, and crops to {9:16|nine by sixteen}. It exports with the Reels preset, checks the file against Reels limits, and renders a contact sheet. Then it reports in five short lines: what it made, the steps, the check, what it looked at, and any notes.

One warning. That crop keeps the centre and throws away most of the width. Nothing tracks faces, so your agent picks the spot, or you do.

## verdict

So what do you get? An agent that edits video through tools it can't easily misuse, and reports built from measured numbers.

What does it cost? Over {MCP|M C P}, the twelve default tools take roughly eighteen thousand tokens of context, by the {README's|read-me's} own estimate. Those twelve are also the only ones promised stable. The other thirty are beta. And it's under three months old, shipping new versions more than once a day, so pin one.

It measures, it doesn't judge. Whether a cut works, or a caption reads well, is still up to you and your agent. On a Mac, install the full {FFmpeg|F F M peg} build: the plain one lacks the caption filters. The skill is {MIT|M I T} licensed, and {FFmpeg|F F M peg} keeps its own licence.

If you already let your agent touch video, this is a careful way to do it.

(pause 2)
