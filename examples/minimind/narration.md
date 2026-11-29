# Narration — jingyaogong/minimind

Gitframe video. Facts and guardrails: `briefing.md`.
voice: bf_emma

## hook

This is {MiniMind,|mini mind,} a repository that teaches you to train a language model from scratch.

(pause 1)

Not download one. Train one, from random numbers to a model you can chat with: about sixty-four million parameters.

The whole model is one file: under three hundred lines of {PyTorch|pie torch}.

As of November twenty-eighth, twenty twenty-six, it has about seventy-two thousand stars.

Its opening line says about three yuan and two hours. There's small print. We'll read it.

## problem

The usual way in: import a framework, write a dozen lines, and it loads a model, loads data and trains.

The {README|read-me} says it plainly: libraries like transformers, {TRL|T-R-L} and {PEFT|peft} are convenient, but they keep you away from what's underneath. You never touch a layer, a loss or a training step.

And you can't just train a big one. Models with tens or hundreds of billions of parameters are hard to train on a personal machine, and often hard even to run.

So, the {README|read-me} says, most attempts stop at fine-tuning someone else's model. It compares that to teaching Newton to use a smartphone: interesting, but it won't teach him physics.

(pause 1)

## idea

The {README's|read-me's} answer fits in one line: building an airplane from Lego bricks yourself is far more exciting than flying in first class.

So {MiniMind|mini mind} builds the whole plane, just small. Sixty-four million parameters, which the {README|read-me} puts at about one twenty-seven-hundredth the size of {GPT-3|G-P-T three}.

Small enough to train on one graphics card, and small enough to read every part.

And the parts are hand-made. The layers, the training loops, even the text generation are written directly in {PyTorch,|pie torch,} not hidden behind a library call.

## inside

Let's open the drawing. The model lives in one file, {model_minimind.py|model minimind dot pie}.

Text is chopped into tokens, small pieces from a fixed vocabulary, and each one becomes a vector.

The vectors pass up through eight identical blocks, stacked like bricks.

Open one block and you find two parts. First attention, where each token looks back at the tokens before it and pulls in what matters. Then a feed-forward layer, which works on each token on its own.

Before each part sits a normalisation step, and around each one runs a shortcut that adds the input back. That's the whole block, in nine lines of code.

Flip one setting and the feed-forward part becomes four experts with a router, and each token visits just one.

At the top, an output layer scores every possible next token.

Training lives in the trainer folder, one script per stage.

First, pretraining: the model reads plain text and learns to predict the next token.

Then {SFT,|S-F-T,} supervised fine-tuning: it trains on conversations, so it learns to answer like an assistant.

And those two scripts are nearly the same file. The loop doesn't change. What changes is the data, the starting weights and a few settings, and in fine-tuning, only the assistant's replies count toward the loss.

Later stages, like reinforcement learning, are optional, one script each.

One footnote: the model class sits on a transformers base, so it loads in the usual tools.

(pause 1)

## use

Clone the repo and install the requirements.

{PyTorch|pie torch} itself isn't in that file, so check your {GPU|G-P-U} setup first, as the {README|read-me} suggests.

Download two files into the dataset folder, the mini pretraining and fine-tuning sets, under three gigabytes together.

Then, from the trainer folder, run the pretraining script, then the fine-tuning script. Fine-tuning starts from the weights pretraining saved.

Then the eval script opens a chat with your model, right in the terminal.

The {README|read-me} assumes an {NVIDIA|en-vidia} card. Its numbers come from a single thirty-ninety, and more cards just share the work. A {CPU|C-P-U} or an Apple chip can run it too, but the {README|read-me} warns that speed and compatibility differ a lot.

One catch: both scripts default to two epochs, two full passes over the data. The {README's|read-me's} timings are for one.

## verdict

So what do you get? A small chat model you trained yourself, and you've seen every step that made it.

Don't expect a clever one. The {README|read-me} reports multiple-choice scores near random guessing, and calls them results only for fun. Its own review of the sixty-four million model: able to say something about everything, but fabricating details upon closer inspection.

Now, the small print. The {README|read-me} says two hours is one epoch of fine-tuning on a single thirty-ninety, and three yuan is the rent for that time. Its cost table, marked as estimates, puts pretraining plus fine-tuning on the mini data at about two hours twenty, still around three yuan.

It's for developers who want to see how a model is trained, not anyone who needs a good one.

The code is Apache two point oh: use it, change it, ship it, keep the notice. The weights are too, but the dataset card also lists a non-commercial licence, so check the data before building a product.

Lego, not first class. But you'll know where every brick goes.

(pause 2)
