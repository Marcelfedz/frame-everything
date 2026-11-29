# Narration — browser-use/browser-use

Gitframe video. Facts and guardrails: `briefing.md`.
voice: am_puck

## hook

This is {browser-use,|browser use,} an open-source Python library that lets an AI model drive a real web browser.

(pause 1)

You give it a task in plain words. It reads the page, clicks, types, and keeps going until the job is done.

As of November twenty-eighth, twenty twenty-six, it has about one hundred and twenty-two thousand stars.

Here's the twist. Since version one point oh, the model doesn't pick one action at a time from a list. It writes Python, and that code drives the browser.

## problem

Plenty of what you do on the web has no {API|A-P-I}. Booking a slot. Copying numbers out of a dashboard. Filling in the same form for the hundredth time.

The classic fix is a script: click exactly here, type exactly there. Then the site moves one button, and your script clicks thin air.

What you actually want is something that looks at the page, works out the next step, and checks that it worked. Like you do, minus the sighing.

## idea

Here's the idea: give a model eyes and hands on a real browser, and run it in a loop.

The {README|read me} puts it in one line. The model, a {REPL|repple} and {CDP|C-D-P}. That's the whole agent.

The model is the brain, but it never touches the browser. It writes small cells of Python.

The {REPL|repple} is a Python session that runs each cell and remembers variables between them.

And {CDP,|C-D-P,} the Chrome {DevTools|dev tools} Protocol, is how that code reaches into Chrome to click, type and read.

Whatever comes back, text or a screenshot, goes to the model, and it writes the next cell. Round and round, until it calls finish.

## inside

Let's open it up, at the pinned commit.

Version one point oh replaced the engine. In the migration guide's words, the agent no longer picks one action per step from a {DOM|dom} dump.

The new loop lives in {loop.py,|loop dot pie,} built on {Pydantic AI|pie-dantic A-I}.

By default the model gets one tool to work with, python, plus finish to hand in the answer.

Each python call goes to a worker, a separate process, so a cell that hangs can be killed without losing the browser.

What does the model see? Whatever its cell prints, cut at twelve thousand characters, plus a screenshot when it takes one.

The system prompt tells it to find things in the accessibility tree: each element's role, name and id.

Say the page has a Book button, with id forty-one. The model scrolls it into view, measures its box, and clicks the middle with real mouse events.

Then comes the rule that makes it work: verify the actual outcome after every mutation. So it reads the page again.

That's one step. A run gets up to a hundred of them by default.

When the slot is booked, it calls finish with the result. Then the judge, one more call to the same model, grades the run against your task and flags any page that tried to give it orders.

## use

So how do you use it?

You need Python three point eleven or newer. Add the package with {uv,|U-V,} pinned to the exact version, one point oh point nine. The {README|read me} insists, because releases move fast.

Sign in once with {browser-use|browser use} login. Then it's three lines: import Agent, give it a task, run it, print the result.

By default, that runs their model in their cloud browser, and one Browser Use key pays for both.

Want the browser on your machine? Pass Browser chromium, for a fresh local Chrome with a throwaway profile. Bring your own model too, even a local one.

There's also a {CLI|C-L-I} for handing a browser to your coding agent.

## verdict

So what do you get? A readable agent loop, {MIT|M-I-T} licensed, that works with many models and many browsers.

But with the Python library, Browser with no arguments is a cloud browser by default. The library is free; model calls and cloud browsers are billed. The hosted Cloud also offers stealth, captcha solving and proxies; websites' terms still apply.

Every step is a full model call, and the judge adds one more. On their own hard benchmark, a task costs a few cents to several dollars, depending on the model.

Telemetry is on by default. Each run reports the model, steps, cost, and the {URLs|U-R-Ls} it visited, minus query strings. One environment variable turns it off.

Point it at the Chrome you have open, and it drives your real logins. The model's code runs as your user, and can read those cookies.

And any page can carry text aimed at the model. The prompt says page content is evidence, not instructions. Helpful, not a sandbox: the {README|read me} says to run untrusted tasks in a container or a {VM|V-M}.

It's for Python developers automating sites with no {API,|A-P-I,} who'll watch the bill and the browser. Give it eyes and hands. Maybe just not in the browser where you're logged into your bank.

(pause 2)
