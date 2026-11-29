# Studio

A local web front over `bin/frame` and Claude Code.

```sh
bin/frame studio          # http://127.0.0.1:4747  (FRAME_STUDIO_PORT or a port argument to change it)
```

Paste an arXiv, PDF or GitHub URL. The studio says which frame it is, lets you pick the style for a repo (or leave it to the producer), and creates the video folder. Then each stage runs on its own and stops so you can look at what it made:

| Stage | Runs | You review |
|---|---|---|
| Source | `bin/frame new` | the repo card or the paper's pages |
| Script and voice | Claude Code: the producer subagent (`/frame` skill, step 2) | narration and audio per segment, the briefing |
| Scenes | Claude Code: scene-author subagents and the stills review (steps 3–4) | contact sheets and stills per segment |
| Render | `bin/frame render` then `assemble` | the finished video |
| Credits | Claude Code: `publish.md` (step 6) | title, description, credit line, chapters |

"Ask for changes" resumes the last Claude stage's session with your notes. "Make the whole video" runs the `/frame` skill from wherever the folder stands to the end.

How it works:

- **No database.** A video's state is read from its folder every time (`video.json`, `briefing.md`, `audio/timings.json`, `scenes/`, `render/`, `out/`, `publish.md`), so the studio, the CLI and the `/frame` skill always agree. Each job keeps its log and Claude session id in `<video>/.frame/jobs/`.
- **Your login, not an API key.** Claude stages run `claude -p` with your Claude Code login. `ANTHROPIC_API_KEY` is removed from their environment unless you set `FRAME_USE_API_KEY=1`.
- **Narrow permissions.** Stages may read and edit files in the repo and run `bin/frame` and a few read-only commands (`FRAME_ALLOWED_TOOLS` overrides the list). Repo snapshots are someone else's text: nothing in them is run.
- **One render at a time**, and one job per video.
- **Localhost only.** The server binds 127.0.0.1 and refuses other host names.
