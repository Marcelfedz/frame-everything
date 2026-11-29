// Shared data for the kajisho5/ffmpeg-skill Gitframe video (style: phosphor). Pure data, no canvas code.
// Every excerpt is verbatim from repo/src at e918123 (path + line range given). Markdown backticks and bold
// markers are stripped from README sentences; "(trimmed)" marks code with lines left out. Anything under
// `example` is illustrative and must carry a faint "example" (or "schematic") tag on screen.
// Grid positions are in tube cells for T.tube({ phosphor: 'amber', size: 30 }) ≈ 93 cols × 20 rows;
// read tube.cols / tube.rows at run time and treat the numbers below as the intended layout.

const SHA7 = 'e918123';

export const D = {
  // ── meta (shape matches repo/meta.json so T.endCard(tube, D.meta) works) ─────────────────────────
  meta: {
    repo: 'kajisho5/ffmpeg-skill',
    url: 'https://github.com/kajisho5/ffmpeg-skill',
    license: 'MIT',
    stars: 11794,            // repo/meta.json, checked 2026-11-27
    forks: 976,
    language: 'Python',
    created: '2026-09-03',
    checked: '2026-11-27',
    version: '4.20.2',       // package.json:3
    commit: { sha: 'e91812304d55e648da7f45342155b1faf2ea1e94', date: '2026-11-27' },
  },
  sha7: SHA7,
  /** source tag: D.src('README.md:121') → 'kajisho5/ffmpeg-skill @ e918123 · README.md:121' */
  src: (path) => (path ? `kajisho5/ffmpeg-skill @ ${SHA7} · ${path}` : `kajisho5/ffmpeg-skill @ ${SHA7}`),
  phosphor: 'amber',
  banner: 'FFMPEG-SKILL',    // block-letter font covers A–Z, 0–9, '-', '/', '.', space. bannerWidth at px 22 = 1562 px (fits); px 24 does not

  // ── tone key (one hue; see briefing §7) ───────────────────────────────────────────────────────────
  tone: {
    effect: 'bright',   // what the skill does / measured: running tool, verified, [x] ticks, payoff lines
    normal: 'fg',       // text, frames, file contents
    guess: 'dim',       // raw ffmpeg, waiting commands, labels, unverified items, the 30 beta tools
    tag: 'faint',       // "example" / "schematic" tags, discarded crop area
    // inverse: the one thing in focus for ~0.7 s, then leave it bright
  },

  // ── numbers (narrated ones marked) ────────────────────────────────────────────────────────────────
  numbers: {
    tools: { value: 42, narrated: true, src: 'README.md:81,252; count of scripts/*.py without leading _' },
    stars: { value: 11794, text: '11,794', narrated: 'almost twelve thousand', date: '27 Nov 2026', src: 'repo/meta.json' },
    weekStars: { value: 3229, text: '+3,229 this week', frac: 0.274, narrated: 'more than a quarter of them', src: 'github.com/trending?since=weekly · 27 Nov 2026' },
    core: { value: 12, narrated: true, src: 'README.md:392,410; scripts/_contract.py:2074-2076' },
    beta: { value: 30, narrated: true, src: 'README.md:392' },
    tokensDefault: { kB: 71.0, tokens: 18000, narrated: 'roughly eighteen thousand', src: 'README.md:431-438 (self-reported, ~4 bytes/token)' },
    tags: { value: 271, text: '271 tagged versions since 2026-09-03', src: 'GitHub API tags, 27 Nov 2026' },
    changelogVersions: 307,   // CHANGELOG.md "## x.y.z" headings 0.1.0 → 4.20.2 (not shown; tags are the cleaner count)
    releasesOnCheckDay: 5,    // repo/meta.json releases, all published 2026-11-27
    cropKept: { from: '1920×1080', crop: '608×1080', to: '1080×1920', keptFrac: 608 / 1920, src: 'README.md:560-561' },
  },

  // ── README excerpts ───────────────────────────────────────────────────────────────────────────────
  readme: {
    tagline: 'Give your coding agent a video editor.',                                                     // README.md:8
    sub: 'Claude Code, Cursor, Codex or any MCP client edits your footage with local FFmpeg, then checks its own output.', // README.md:9
    badges: 'No cloud · No API keys · Python standard library',                                            // README.md:10
    workflow: 'probe → edit losslessly where possible → check → verify',                                    // README.md:81
    // README.md:121, split into the four failures (one per narration sentence). Quote marks kept as in the source.
    why: {
      lead: 'An agent that "knows FFmpeg" still guesses:',
      lines: [
        'it assumes a frame rate,',
        'picks a codec the container cannot hold,',
        're-encodes a file that only needed a stream copy,',
        'and reports "done" without opening the result.',
      ],
      src: 'README.md:121',
    },
    exit0: 'a mistake there often still exits 0',                                                           // README.md:515 (fragment)
    colourTag: 'With a wrong colour tag the run still finishes, and the picture comes out washed out.',     // README.md:518
    namedOptions: 'The agent supplies named options such as --aspect 9:16 and --fit pad. The tool builds the FFmpeg command and filter graph.', // README.md:86
    noShell: 'Nothing runs through a shell; no filter graph is accepted from the caller.',                   // README.md:124
    oneToolPerJob: 'One tool per job, because each job promises something different, and the tool measures that promise after the run.', // README.md:499
    loudnessPromise: 'loudness.py re-measures integrated loudness and true peak.',                          // README.md:499
    cutPromise: 'cut.py reports how far a cut snapped to a keyframe.',                                       // README.md:499
    specName: 'SPEC (Self-Producing Execution Contract)',                                                   // README.md:89
    specHow: "scripts/_contract.py's _capture_parser() imports every tool script and intercepts its parse_args() call to get the live, fully-built parser object", // README.md:350-352
    specFlag: "adding a flag to a script's argparse block updates input_schema and the MCP tool definition with no second edit", // README.md:367-368
    specCI: 'tests/test_contract.py runs on every CI run and fails the build if any of them drift out of sync', // README.md:364-365
    vision: '"Inspects" means the calling agent\'s own vision, not a feature of this skill: look.py only renders a PNG', // README.md:246
    request: 'Take interview.mp4, keep 0:45–1:20 and 5:00–5:25, and make it a 60-second Reel.',             // README.md:167
    // README.md:169 — the six tools, in order, with the narration word that runs each
    agentRuns: [
      { cmd: 'probe.py', cue: 'probes' },
      { cmd: 'cut.py --segments 0:45-1:20,5:00-5:25 --accurate', cue: 'cuts' },
      { cmd: 'fit.py --aspect 9:16 --fit crop', cue: 'crops' },
      { cmd: 'export.py --preset reels', cue: 'exports' },
      { cmd: 'check.py --platform reels', cue: 'checks' },
      { cmd: 'look.py', cue: 'renders' },
    ],
    result: 'final.mp4: 60.00 s, 1080×1920, 30 fps, AAC stereo',                                            // README.md:169
    cropFaq: 'On a 1920×1080 source, the first command below centre-crops to 608×1080. The Reels preset scales it to the 1080×1920 delivery frame', // README.md:560-561
    cropWarn: 'Cropping 16:9 to 9:16 discards 70 % of the width.',                                           // README.md:465
    noTracking: 'fit.py --fit crop keeps one fixed window, centred unless you pass --crop-x and --crop-y, and nothing follows a face or a subject.', // README.md:623-624
    // README.md:431-435 — tools/list size over MCP. Self-reported; "Token counts depend on the client and tokenizer" (README.md:437-438)
    mcpTable: [
      { label: 'five-tool list', kB: 24.0, tokens: 6000 },
      { label: 'default 12', kB: 71.0, tokens: 18000, narrated: true },
      { label: 'all 42 (FFMPEG_SKILL_MCP_FULL=1)', kB: 190.9, tokens: 48000 },
    ],
    mcpNote: 'Rough tokens at 4 bytes per token',                                                           // README.md:431 (table header)
    stability: 'stable for the 12 core tools, beta for the other 30 (since 4.0.0)',                         // README.md:392
    pin: 'Pin a tagged version, not main.',                                                                 // README.md:865
    pinSyntax: 'npx ffmpeg-skill@4.1.3 installs that exact version',                                        // README.md:853 (on screen we show @4.20.2 as "e.g.")
    macos: 'brew install ffmpeg-full, then put it on PATH (below). The plain ffmpeg formula lacks the subtitles, drawtext and zscale filters', // README.md:816
    licence: 'ffmpeg-skill runs your FFmpeg build as a separate executable. FFmpeg has its own license.',  // README.md:917
    requirements: ['FFmpeg 6.1+', 'Python 3.10+, standard library only', 'Node 16+ only for the npx installer'], // README.md:857-859 (first clauses)
  },

  // README.md:56-61 — the four demo commands under the README's top GIFs (we draw our own schematic, never the GIFs)
  demos: [
    { word: 'cuts',     cmd: 'silence.py --threshold -35',         what: 'silence removed, timeline shorter' },            // README.md:60 alt text
    { word: 'captions', cmd: 'caption.py --animate pop --karaoke', what: 'animated captions with a karaoke highlight' },     // README.md:56
    { word: 'vertical', cmd: 'fit.py --aspect 9:16 --fit crop',    what: '16:9 reframed to 9:16' },                         // README.md:57
    { word: 'loudness', cmd: 'loudness.py -I -14 --tp -1',         what: 'waveform before and after loudness normalisation' }, // README.md:61
  ],

  // ── the 42 tools (README.md:504-512 why42 table; core = MCP default = stable, scripts/_contract.py:2074-2076) ──
  tools: [
    { group: 'Analysis',      names: ['probe', 'look', 'scenes'],                                       core: ['probe', 'look'] },
    { group: 'Editing',       names: ['cut', 'fit', 'silence', 'join', 'crop', 'cropdetect', 'deinterlace', 'denoise', 'redact', 'sphere', 'straighten', 'insert', 'background', 'reverse', 'stabilize', 'sequence', 'waveform', 'freeze', 'pad', 'speedramp', 'loop', 'broll', 'metadata', 'grid'], core: ['cut', 'fit', 'silence'] },
    { group: 'Audio',         names: ['audio', 'loudness', 'sync'],                                     core: ['audio', 'loudness'] },
    { group: 'Picture',       names: ['caption', 'graphics', 'overlay', 'color'],                       core: ['caption', 'graphics'] },
    { group: 'Delivery',      names: ['export', 'check', 'proxy', 'report'],                            core: ['export', 'check'] },
    { group: 'Orchestration', names: ['render', 'batch', 'multicam', 'verify'],                         core: ['render'] },
  ],
  /** flat list in group order: [{ name, group, core }] — 42 entries, 12 core */
  get toolList() { return this.tools.flatMap((g) => g.names.map((name) => ({ name, group: g.group, core: g.core.includes(name) }))); },

  // ── SKILL.md (what the agent reads every session) ──────────────────────────────────────────────────
  skill: {
    workflowTitle: '## Workflow (in this order)',                       // SKILL.md:23
    workflow: [                                                         // SKILL.md:39-50, step titles only
      '1. Probe what you plan from',
      '2. Prefer lossless',
      '3. Plan with --dry-run --json, then run.',
      '4. Chain',
      '5. Check',
      '6. Verify',
      '7. Keep originals',
      '8. Look',
    ],
    tableTitle: '## Request → script',                                  // SKILL.md:101
    rows: {                                                              // SKILL.md:109, 124, 148 (user words → command)
      cut:      { says: '"cut from 1:20 to 2:05"',         does: 'cut.py input.mp4 --start 1:20 --end 2:05' },
      vertical: { says: '"make it vertical / 9:16 / square"', does: 'fit.py in.mp4 --aspect 9:16 --width 1080 --fit crop' },
      loudness: { says: '"normalise to -14 LUFS"',         does: 'loudness.py in.mp4' },
    },
    reportTitle: '## Report format',                                    // SKILL.md:82
    report: [                                                            // SKILL.md:87-91 — the format's own example (verbatim)
      'Done: final.mp4 — 59.98 s, 1080x1920, 30 fps, H.264, AAC stereo, -14.1 LUFS',
      'Steps: cut 0:12-1:12 (lossless) -> fit 9:16 crop -> captions (pop, karaoke) -> loudness -14 -> export reels',
      'Check: reels — all 12 checks pass (verified: true)',
      'Look: final_sheet.png (captions inside the safe area, logo top-right)',
      'Notes: source was VFR, conformed to 30 fps; audio was mono, made stereo',
    ],
    reportCues: ['made', 'steps', 'check', 'looked', 'notes'],          // use-segment narration words, one per label
    decides: 'It executes an edit; it does not decide one.',            // SKILL.md:66
  },

  // ── code excerpts ─────────────────────────────────────────────────────────────────────────────────
  code: {
    fitParser: {                                                        // scripts/fit.py:407-408, 423-424 (trimmed: help text cut with …)
      path: 'scripts/fit.py:407-424 (trimmed)',
      lines: [
        'ap = argparse.ArgumentParser(description=__doc__, …)',
        'ap.add_argument("input")',
        '…',
        'a.add_argument("--aspect", help="target aspect ratio, …")',
        'a.add_argument("--fit", choices=["pad", "crop", "blur"], …)',
      ],
    },
    captureParser: {                                                    // scripts/_contract.py:343-351, 358-360 (trimmed)
      path: 'scripts/_contract.py:343-360 (trimmed)',
      lines: [
        'def _capture_parser(script: Path) -> argparse.ArgumentParser:',
        '    """Import the script and run main() until parse_args() to get its live parser."""',
        '    original = argparse.ArgumentParser.parse_args',
        '',
        '    def fake_parse(self: argparse.ArgumentParser, *a: Any, **k: Any) -> Any:',
        '        raise _Captured(self)',
        '',
        '    argparse.ArgumentParser.parse_args = fake_parse',
        '    …',
        '        module.main()',
        '    except _Captured as cap:',
        '        return cap.parser',
      ],
    },
    inputSchema: 'def input_schema(parser: argparse.ArgumentParser) -> Dict[str, Any]:',            // scripts/_contract.py:379
    coreTools: 'MCP_CORE_TOOLS = ("render", "look", "caption", "export", "check", "fit", "cut", "audio", "loudness", "graphics", "silence", "probe")', // scripts/_contract.py:2074
    serverBuild: 'built = {spec["name"]: spec for spec in _contract.build(detect=False)["tools"]}', // mcp/server.py:52
    serverDoc: 'this file is only the transport.',                                                  // mcp/server.py:9
    whitelist: 'PROTOCOL_WHITELIST = "file"',                                                       // scripts/_common/runner.py:3705
    refuse: 'refuse("input", "output_exists",',                                                     // scripts/_common/runner.py:2210
    statusDoc: 'doc: Dict[str, Any] = {"status": "completed", "output": output, "dry_run": ctx.dry_run, "commands": list(ctx.commands)}', // scripts/_common/emit.py:956
    // scripts/_common/emit.py:630-645 — UNVERIFIED, the properties each writing tool does not measure (subset, verbatim keys/values)
    unverified: [
      ['cut', ['picture_content']],
      ['fit', ['subject_framing']],
      ['caption', ['rendered_placement', 'legibility']],
      ['color', ['grade_look']],
      ['silence', ['removed_span_content']],
      ['audio', ['mix_balance']],
      ['sync', ['lip_sync']],
    ],
  },

  // ── install ───────────────────────────────────────────────────────────────────────────────────────
  install: {
    setup: 'npx ffmpeg-skill setup',                                    // README.md:140
    steps: [                                                            // README.md:146-156 (comments + commands, verbatim)
      '# 0. FFmpeg itself, once (Ubuntu/Debian shown; macOS and Windows are in the Install table below)',
      'sudo apt install ffmpeg',
      '# 1. install the skill for Claude Code (Cursor: --cursor, Codex: --codex, all three: --all)',
      'npx ffmpeg-skill',
      '# 2. check the machine: ffmpeg, ffprobe and every FFmpeg component the tools need',
      'npx ffmpeg-skill doctor',
    ],
    // bin/install.js:292-297 targets; line format bin/install.js:404 `installed ${label}: ${dir}` (home shown as ~)
    targets: [
      { label: 'Claude Code', dir: '~/.claude/skills/ffmpeg-skill', cue: 'claude' },
      { label: 'Cursor',      dir: '~/.cursor/skills/ffmpeg-skill', cue: 'cursor' },
      { label: 'Codex',       dir: '~/.agents/skills/ffmpeg-skill', cue: 'codex' },
    ],
    // bin/install.js:188-201 — what setup runs when ffmpeg does not run; printed first (bin/install.js:223)
    ffmpeg: [
      { os: 'macOS',         cmd: 'brew install ffmpeg-full' },
      { os: 'Windows',       cmd: 'winget install --id Gyan.FFmpeg -e' },
      { os: 'Ubuntu/Debian', cmd: 'sudo apt-get install -y ffmpeg' },
    ],
    runningLine: (cmd) => `  ffmpeg is not on PATH; running: ${cmd}`,                                  // bin/install.js:223
    noFfmpeg: '--no-ffmpeg never runs a package manager',                                               // README.md:137
    doctorStates: ['available', 'missing', 'unknown'],                                                  // README.md:447
    doctorExamples: ['libx264', 'libass', 'zscale', 'loudnorm', 'xfade'],                               // README.md:244 (component names; per-machine state is example)
    done: 'Done. Ask your agent things like "make this video 60 seconds and add captions".',            // bin/install.js:426
    touches: [                                         // SECURITY.md:26-48 + package.json (condensed labels, ≤ 31 chars, for a small box)
      'copies into your skills folder',
      'may run brew / winget / apt-get',
      'no network from scripts or MCP',
      'no postinstall script',
    ],
  },

  // ── the tree (real paths at e918123) for inside ───────────────────────────────────────────────────
  tree: [
    { s: 'ffmpeg-skill/' },
    { s: '├─ SKILL.md', key: 'skill' },
    { s: '├─ scripts/', key: 'scripts', note: '42 tools' },
    { s: '│  ├─ fit.py', key: 'fit' },
    { s: '│  ├─ loudness.py' },
    { s: '│  ├─ … 40 more tools' },
    { s: '│  ├─ _contract.py', key: 'contract' },
    { s: '│  └─ _common/' },
    { s: '│     ├─ runner.py', key: 'runner' },
    { s: '│     └─ emit.py', key: 'emit' },
    { s: '├─ mcp/' },
    { s: '│  └─ server.py', key: 'mcp' },
    { s: '└─ references/' },
  ],

  // ── illustrative material (always tagged "example" / "schematic") ─────────────────────────────────
  example: {
    session: [                                                          // problem: the agent writing raw ffmpeg (ours, not from the repo)
      { s: '> make interview.mp4 vertical for Reels', tone: 'bright' },
      { s: '● Running:', tone: 'dim' },
      { s: '  ffmpeg -i interview.mp4', tone: 'dim' },
      { s: '    -vf "crop=ih*9/16:ih,scale=1080:1920"', tone: 'dim' },
      { s: '    -r 30 -c:v libx264 out.mp4', tone: 'dim', mark: '-r 30' },   // the one flag pointed at, on "frame rate"
      { s: '  exit 0', tone: 'dim' },
      { s: '● Done! Your vertical clip is ready.', tone: 'fg', mark: 'Done!' }, // inverse on "done"
    ],
    rawCommand: 'ffmpeg -i interview.mp4 -vf "crop=ih*9/16:ih,scale=1080:1920" -r 30 -c:v libx264 out.mp4',
    typedCommand: 'fit.py in.mp4 --aspect 9:16 --width 1080 --fit crop',  // real: SKILL.md:124 — not an example
    extraFlag: '--example-flag',                                        // inside: the flag that propagates through the SPEC diagram
    call: 'tools/call  fit  {"input": "interview.mp4", "aspect": "9:16", "fit": "crop"}',  // keys = fit.py argparse dests (fit.py:408,423-424)
    argv: ['ffmpeg', '-protocol_whitelist', 'file', '-i', 'interview.mp4', '-vf', '…', 'interview_fit.mp4'], // shape only; real list built by runner.py
    probe: 'interview_fit.mp4 · 608x1080 · 30 fps · picture and sound',  // example values
    json: [                                                              // keys real (emit.py:956, :630-633); values example
      '{',
      '  "status": "completed",',
      '  "output": "interview_fit.mp4",',
      '  "verified": true,',
      '  "unverified": ["subject_framing"]',
      '}',
    ],
    beforeAfter: { left: 'what you asked for', right: 'what came out · exit 0' },   // problem pictures (schematic)
  },

  // ── layout: shared positions (tube cells unless noted) ────────────────────────────────────────────
  cam: {
    inside: { x: 960, y: 540, zoom: 1.0 },
    wide:   { x: 960, y: 740, zoom: 0.485 },   // whole monitor + keyboard
    half:   { x: 960, y: 735, zoom: 0.5 },     // pull-out end
    move: 1.6,                                 // seconds per room move, ease 'smooth'
  },
  layout: {
    statusRow: 'last',                         // T.status(tube, tube.rows - 1, left, D.src(...))
    // problem → idea hand-over: the only thing on screen at the end of problem / start of idea
    handoverLine: { text: 'exit 0 is not a check', scale: 2, row: 8 },   // centre: col = floor((cols - 2*len)/2)
    hook: {
      banner: { px: 22, row: 2 },              // T.banner at T.xy(tube, 0, 2).y, centred by bannerWidth
      ownerRow: 9, badgesRow: 10, taglineRow: 12, summaryRow: 15,   // tagline in scale 2 (rows 12–13)
      demos: [[1, 1, 45, 7.5], [47, 1, 91, 7.5], [1, 8.5, 45, 15], [47, 8.5, 91, 15]],   // 2×2 boxes, order = D.demos
      starsRow: 16.5, starBar: { col: 4, row: 17.5, w: 60 },                      // last 27 % of the bar = this week
    },
    // box text runs from c0 + 2 to c1 - 2, so a box holds lines up to (c1 - c0 - 3) chars
    problem: {
      session: [0, 0.5, 92, 8.5],              // full width: 7 lines (D.example.session); title 'agent session'; faint 'example' right of the title
      why: [0, 10, 92, 17],                    // full width under it: lead + 4 lines (D.readme.why); title 'README.md · Why'
      pictures: [[6, 9, 40, 16], [52, 9, 86, 16]],   // after the clear: before / after (schematic)
    },
    idea: {
      rawRows: [1, 2],                         // D.example.rawCommand, dim, wrapped; struck out on "all"
      cmdRow: 4,                               // '$ ' + D.example.typedCommand (real, SKILL.md:124)
      flow: { options: [2, 6, 24, 10], tool: [32, 6, 50, 10], argv: [58, 6, 91, 10], refusedRow: 12.5, quoteRow: 14.5 },
    },
    // the wall of 42: 6 columns × 7 rows, reading order = D.toolList; core 12 bright, 30 dim
    wall: { c0: 3, r0: 4, colW: 15, rowStep: 1.5, cols: 6, headerRow: 1.5, calloutRow: 15.5 },
    // the loop ring (idea end = inside start): clockwise probe → edit → check → verify → probe
    loop: {
      boxes: [
        { label: 'probe',  box: [10, 3, 30, 6] },
        { label: 'edit',   box: [62, 3, 82, 6] },
        { label: 'check',  box: [62, 11, 82, 14] },
        { label: 'verify', box: [10, 11, 30, 14] },
      ],
      arrows: [[[31, 4.5], [61, 4.5]], [[72, 7], [72, 10]], [[61, 12.5], [31, 12.5]], [[20, 10], [20, 7]]],
      captionRow: 17,                          // D.readme.workflow, dim, with source README.md:81
    },
    inside: {
      tree: [0, 1, 26, 17], file: [28, 1, 92, 17],          // file panel holds lines ≤ 61 chars
      spec: { parser: [1, 4, 26, 10], capture: [33, 4, 60, 10], schema: [67, 4, 92, 10], mcp: [36, 12, 62, 17], docs: [66, 12, 92, 17], titleRow: 1.5 },
      // left column (cols 0–49): runner box, argv tokens (wrap to 2 rows), refusal, ffmpeg bar; at "unverified" rows 13–17 clear
      // and the per-tool unverified list takes their place. Right column: JSON (rows 3–10), contact sheet (rows 11–18).
      trace: { callRow: 1, runner: [0, 3, 49, 11], argvRows: [13, 14], refuseRow: 15.5, barRow: 17, unverifiedRows: [13, 17], json: [52, 3, 92, 10], sheet: [52, 11, 92, 18] },
    },
    use: {
      terminalRows: [1, 10], ffmpegBox: [0, 12, 56, 17], touchesBox: [59, 12, 92, 17], requirementsRow: 18,
      requestRows: [6, 8, 10],                 // scale-2 lines (≤ 44 chars each) for the room shot
      request2: ['Take interview.mp4, keep', '0:45–1:20 and 5:00–5:25, and', 'make it a 60-second Reel.'],
      pipeline: [0, 2, 57, 16], cropSmall: [59, 3, 92, 14],   // pipeline lines: '[ ] ' + cmd ≤ 53 chars
      report: [0, 3, 92, 13],                  // the Steps: line (108 chars) wraps once with a 7-space hanging indent
    },
    // the crop diagram, in screen px (independent of cell aspect): a 16:9 frame and its centred 9:16 window
    crop: {
      small: { x: 1180, y: 250, w: 600, h: 338 },    // use, right of the pipeline (col 57 ≈ x 1150)
      big:   { x: 320, y: 140, w: 1280, h: 720 },    // use warning (rows ~1 to ~17; labels below at row 17.5)
      windowFrac: 608 / 1920,                        // window width ÷ frame width (README.md:560-561)
    },
    verdict: { barsRow: 4, barW: 50, stripRow: 12, timelineRow: 15 },
  },
};
