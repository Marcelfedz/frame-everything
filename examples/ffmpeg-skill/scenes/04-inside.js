// 04-inside — kajisho5/ffmpeg-skill, style phosphor.
// A, the files: idea's loop ring clears into a file tree beside a file panel — SKILL.md (workflow, request → script
//    table, report labels), the 42 scripts, then fit.py's argparse block (scripts/fit.py:407-424, trimmed).
// B, SPEC (the striking shot): parser → _capture_parser() → input_schema → mcp/server.py, drawn as the narration names
//    them, with the real capture code underneath; then one example flag pulses through every arrow and lands in the
//    schema and the MCP tool list, while the docs lag behind and CI fails (README.md:342-369).
// C, one call: an example tools/call through scripts/_common/runner.py (argument list, no shell, file protocol only,
//    output_exists refusal), the --json result with verified and unverified, the other tools' UNVERIFIED lists and a
//    schematic look.py contact sheet. Ends on runner / JSON / unverified / sheet for the use segment.
import * as T from '/engine/styles/phosphor.js';
import { D } from './_data.js';
import { flash, wipe, statusSteps, marked, frameTag, cellGlyph } from './_01-hook-parts.js';
import { ring, pulse, glowBox, wipeArea, wipeInside, boxTitle } from './_03-idea-parts.js';

const LI = D.layout.inside, TRB = LI.tree, FP = LI.file;
const SCRIPTS = D.toolList.map((x) => ({ s: `${x.name}.py`, core: x.core }));
// blank lines and the restore bookkeeping (original = …) left out so nine verbatim lines fit under the diagram
const CAPC = D.code.captureParser.lines.filter((l) => l !== '' && !l.trim().startsWith('original ='));
const UNV = D.code.unverified.filter(([k]) => k !== 'fit');                 // fit's own entry is in the JSON
// SPEC diagram: the top row follows D.layout.inside.spec; the boxes are widened so every label fits inside its frame,
// and the lower row is re-placed so each connector has a clear run
const SP = { parser: [1, 4, 25, 10], capture: [31, 4, 56, 10], schema: [62, 4, 92, 10], mcp: [56, 12.5, 92, 17.5], docs: [6, 12.5, 50, 17.5] };
const AR = { pc: [[26, 7], [30, 7]], cs: [[57, 7], [61, 7]], sm: [[77, 10.6], [77, 12]], sd: [[66, 10.6], [66, 11.5], [30, 11.5], [30, 12.1]] };
const RUN = [0, 3, 49, 10], JSB = LI.trace.json, SHB = LI.trace.sheet;
let S = null;

/** a tree line: box-drawing connectors as full-height glyphs (they join row to row), the name in its own tone */
function treeLine(S, col, row, s, { tone = 'fg', inverse = false } = {}) {
  const k = s.search(/[^│├└─ ]/), pre = k < 0 ? s : s.slice(0, k), name = k < 0 ? '' : s.slice(k);
  for (let i = 0; i < pre.length; i++) cellGlyph(S, col + i, row, pre[i], 'dim');
  if (name) T.text(S, col + pre.length, row, name, { tone, inverse });
}
/** argv tokens laid out greedily over rows of the given widths: [{ tok, col, row, i }] */
function layoutTokens(toks, col0, rows, widths) {
  const out = []; let r = 0, c = 0;
  toks.forEach((tok, i) => { const w = tok.length + 2; if (c + w > widths[r] && c > 0) { r++; c = 0; } out.push({ tok, col: col0 + c, row: rows[r], i }); c += w + 1; });
  return out;
}
const TOKS = layoutTokens(D.example.argv, 0, [11.4, 12.4], [38, 50]);

export default {
  async setup() { S = T.tube({ phosphor: 'amber', size: 30 }); },

  draw(ctx, t, env) {
    const c = T.cues(env), w = (s, n = 1, fb = 0) => c.word(s, n) ?? fb;
    // A
    const wSkill = w('skillmd', 1, 2.2), wWork = w('workflow', 1, 4.61), wTable = w('table', 1, 5.29), wReport = w('report', 1, 8.3);
    const wScripts = w('scripts', 1, 10.57), w42 = w('fortytwo', 1, 11.46), wStd = w('standard', 1, 12.8), tS4 = c.s(4), wArg = w('argparse', 1, 16.27);
    // B
    const tS5 = c.s(5), wAuthor = w('author', 1, 21.25), wSpec = w('spec', 1, 21.83), tS6 = c.s(6), wFunc = w('function', 1, 22.44);
    const wImports = w('imports', 1, 24.12), wParse = w('parse', 1, 26.38), wGrab = w('grab', 1, 27.54);
    const tS7 = c.s(7), wWrites = w('writes', 1, 29.84), wSchema1 = w('schema', 1, 31.02);
    const tS8 = c.s(8), wMcp1 = w('mcp', 1, 31.83), wBuilds = w('builds', 1, 32.46), wList1 = w('list', 1, 33.38), wSame = w('same', 1, 34.19);
    const tS9 = c.s(9), wFlag = w('flag', 1, 35.59), wSchema2 = w('schema', 2, 37.09), wMcp2 = w('mcp', 2, 37.95), wSecond = w('second', 1, 39.62);
    const tS10 = c.s(10), wDocs = w('docs', 1, 40.89), wBehind = w('behind', 1, 41.35), wFails = w('fails', 1, 42.19);
    // C
    const tS11 = c.s(11), wRunner = w('runner', 1, 44.8), wList2 = w('list', 2, 46.76), wShell = w('shell', 1, 49.16), wLocal = w('local', 1, 51.13);
    const tS13 = c.s(13), wRefuses = w('refuses', 1, 52.61), wSay = w('say', 1, 55.49);
    const tS14 = c.s(14), wFinish = w('finishes', 1, 56.92), wProbes = w('probes', 1, 58.11), wJson = w('json', 1, 60.44), wVer = w('verified', 1, 61.19);
    const tS15 = c.s(15), wUnver = w('unverified', 1, 63.89), wFrame = w('frame', 1, 67.81), tS16 = c.s(16), wContact = w('contact', 1, 69.54), wLook = w('look', 1, 71.42);
    const tClear0 = 0.3, tClearB = wAuthor - 0.05, tClearC = tS11 - 0.1;

    T.clear(S);
    if (t < tClear0 + 0.25) {
      // ── idea's last frame: the ring, its packet still running, the caption; then a top-down clear ──
      ring(S, t, { tp: -0.7 });
      const cap = D.readme.workflow, cc = Math.floor((S.cols - cap.length) / 2);
      T.text(S, cc, D.layout.loop.captionRow, cap, { tone: 'dim' });
      T.cursor(S, cc + cap.length, D.layout.loop.captionRow, t, { tone: 'dim' });
      wipe(S, t, tClear0);
    } else if (t < tClearB + 0.25) {
      // ── A: the tree and the file panel ──
      const tPan = tClear0 + 0.25;
      T.box(S, ...TRB, { p: T.ep(t, tPan, 0.45, T.ease.inOut), title: 'ffmpeg-skill' });
      T.box(S, ...FP, { p: T.ep(t, tPan + 0.15, 0.45, T.ease.inOut) });
      const state = (key) => {
        if (key === 'skill') return { inverse: flash(t, wSkill), tone: t >= wSkill && t < wScripts ? 'bright' : 'fg' };
        if (key === 'scripts') return { inverse: flash(t, wScripts), tone: t >= wScripts && t < tS4 ? 'bright' : 'fg' };
        if (key === 'fit') return { inverse: flash(t, tS4), tone: t >= tS4 ? 'bright' : 'fg' };
        if (key === 'contract') return { inverse: flash(t, tS5), tone: t >= tS5 ? 'bright' : 'fg' };
        return { tone: 'fg' };
      };
      D.tree.forEach((L, i) => {
        if (t < tPan + 0.25 + i * 0.09) return;
        const row = TRB[1] + 1 + i;
        treeLine(S, TRB[0] + 2, row, L.s, state(L.key));
        if (L.note) T.text(S, TRB[0] + 2 + L.s.length + 2, row, L.note, { tone: t >= w42 ? 'bright' : 'dim', inverse: flash(t, w42, 0.6) });
      });

      // the file panel: SKILL.md → scripts/ → scripts/fit.py, each clearing the last
      const [f0, fr0] = FP, fc = f0 + 2;
      if (t >= wSkill && t < wScripts) {
        boxTitle(S, f0, fr0, 'SKILL.md', { n: T.typed(t, wSkill, 30) });
        frameTag(S, fc, FP[3], ' the file the agent loads every session ', { n: T.typed(t, wSkill + 0.35, 45), tone: 'dim' });   // README.md:358
        const sk = D.skill;
        T.text(S, fc, 2.2, sk.workflowTitle, { tone: 'bright', n: T.typed(t, wWork, 70) });
        sk.workflow.forEach((s, i) => T.text(S, i < 4 ? fc : fc + 43, 3.3 + (i % 4), s, { n: T.typed(t, wWork + 0.3 + i * 0.12, 80) }));
        T.text(S, fc, 7.8, sk.tableTitle, { tone: 'bright', n: T.typed(t, wTable, 70) });
        const row = sk.rows.vertical, tDoes = wTable + 0.3 + row.says.length / 70 + 0.1;
        T.text(S, fc, 8.8, row.says, { n: T.typed(t, wTable + 0.3, 70) });
        T.text(S, fc, 9.8, '→ ', { tone: 'dim', n: T.typed(t, tDoes, 70) });
        T.text(S, fc + 2, 9.8, row.does, { tone: 'bright', n: T.typed(t, tDoes + 0.03, 70) });
        T.text(S, fc, 11.2, sk.reportTitle, { tone: 'bright', n: T.typed(t, wReport, 70) });
        sk.report.forEach((s, i) => {
          const lab = s.slice(0, s.indexOf(':') + 1), t0 = wReport + 0.3 + i * 0.12;
          T.text(S, fc, 12.2 + i, lab, { tone: 'bright', n: T.typed(t, t0, 80) });
          T.text(S, fc + lab.length, 12.2 + i, ' …', { tone: 'dim', n: T.typed(t, t0 + lab.length / 80, 80) });
        });
        wipeInside(S, t, wScripts - 0.2, FP);
      } else if (t >= wScripts && t < tS4) {
        boxTitle(S, f0, fr0, 'scripts/', { n: T.typed(t, wScripts, 30) });
        SCRIPTS.forEach((x, i) => {
          if (t < wScripts + 0.15 + Math.floor(i / 4) * 0.08) return;   // a line (four names) at a time
          T.text(S, fc + (i % 4) * 15, 2.2 + Math.floor(i / 4), x.s, { tone: x.core ? 'bright' : 'dim' });
        });
        const foot = D.readme.requirements[1];   // 'Python 3.10+, standard library only' (README.md:858)
        T.text(S, fc, 14.4, foot, { tone: 'bright', n: T.typed(t, wStd, 55) });
        wipeInside(S, t, tS4 - 0.2, FP);
      } else if (t >= tS4) {
        boxTitle(S, f0, fr0, 'scripts/fit.py', { n: T.typed(t, tS4, 40) });
        const L = D.code.fitParser.lines, cps = 70, marks = ['argparse.ArgumentParser', null, null, '"--aspect"', '"--fit"'];
        let t0 = tS4 + 0.3, cur = null;
        L.forEach((s, i) => {
          const n = T.typed(t, t0, cps), row = 2.4 + i * 1.2;
          if (n > 0) {
            const isArg = i === 0;
            marked(S, fc, row, s, { n, tone: 'fg', mark: marks[i], markTone: isArg ? (t >= wArg ? 'bright' : 'fg') : 'bright', markInverse: isArg && flash(t, wArg) });
            if (n < s.length) cur = [fc + n, row];
          }
          t0 += (s.length + 4) / cps;
        });
        if (cur) T.cursor(S, cur[0], cur[1], t, { on: true });
        // the command line that parser reads: the request → script row for "vertical" (SKILL.md:124)
        const wCmd = w('command', 1, 18.72), cmd = D.example.typedCommand, nCmd = T.typed(t, wCmd, 60);
        T.rule(S, fc, FP[2] - 2, 9.3, { p: T.ep(t, wCmd - 0.3, 0.4, T.ease.inOut), tone: 'faint' });
        if (t > wCmd - 0.1) T.text(S, fc, 10.5, '$ ', { tone: 'dim' });
        marked(S, fc + 2, 10.5, cmd, { n: nCmd, tone: 'fg', mark: '--aspect 9:16', markTone: 'bright' });
        if (nCmd >= cmd.length) T.text(S, fc + 2 + cmd.indexOf('--fit crop'), 10.5, '--fit crop', { tone: 'bright' });
        if (t > wCmd - 0.1) T.cursor(S, fc + 2 + Math.min(nCmd, cmd.length), 10.5, t, { on: nCmd > 0 && nCmd < cmd.length ? true : undefined });
      }
      wipe(S, t, tClearB);
    } else if (t < tClearC + 0.25) {
      // ── B: SPEC ──
      T.text(S, 1, LI.spec.titleRow, D.readme.specName, { tone: 'bright', n: T.typed(t, wSpec, 40) });
      if (t > wSecond) T.text(S, S.cols - 15, LI.spec.titleRow, 'no second edit', { tone: 'bright', n: T.typed(t, wSecond, 30) });   // README.md:368

      // the flow: parser → capture → schema → MCP
      const P = SP.parser, C = SP.capture, Sc = SP.schema, M = SP.mcp, Dk = SP.docs;
      T.box(S, ...P, { p: T.ep(t, tS6 - 0.05, 0.45, T.ease.inOut), title: 'scripts/*.py' });
      T.text(S, P[0] + 2, 5, 'argparse parser', { tone: 'dim', n: T.typed(t, tS6 + 0.3, 50) });
      T.text(S, P[0] + 2, 6.3, '--aspect', { n: T.typed(t, tS6 + 0.5, 50) });
      T.text(S, P[0] + 2, 7.3, '--fit', { n: T.typed(t, tS6 + 0.7, 50) });
      const flagS = D.example.extraFlag, nFlag = T.typed(t, wFlag, 40);
      T.text(S, P[0] + 2, 8.5, flagS, { tone: 'bright', n: nFlag });
      if (nFlag > 0) frameTag(S, P[0] + 2, P[3], ' example ', { n: T.typed(t, wFlag + 0.3, 30) });

      T.box(S, ...C, { p: T.ep(t, wFunc, 0.45, T.ease.inOut), title: '_capture_parser()' });
      T.text(S, C[0] + 2, 6.0, 'imports the script', { n: T.typed(t, wImports - 0.1, 50) });
      const st = 'stops at ', nSt = T.typed(t, wImports + 1.1, 50);
      T.text(S, C[0] + 2, 7.4, st, { n: nSt });
      T.text(S, C[0] + 2 + st.length, 7.4, 'parse_args()', { n: nSt - st.length, tone: t >= wParse ? 'bright' : 'fg', inverse: flash(t, wParse) });
      T.arrow(S, AR.pc, { p: T.ep(t, wImports, 0.35, T.ease.inOut) });
      // grab: a pulse runs back along the arrow, the parser being carried off
      if (t > wGrab && t < wGrab + 0.45) pulse(S, [[30.6, 7], [25.4, 7]], T.ease.inOut(T.prog(t, wGrab, 0.4)), { len: 44 });
      glowBox(S, t, wGrab + 0.38, P, 0.6, 'scripts/*.py');

      // the real code underneath while the capture is described (scripts/_contract.py:343-360, trimmed)
      if (t < tS7 + 0.3) {
        CAPC.forEach((s, i) => {
          if (t < wFunc + 0.35 + i * 0.11) return;
          const hot = s.includes('raise _Captured') || s.includes('return cap.parser');
          T.text(S, 1, 10.9 + i * 0.85, s, { tone: hot ? 'bright' : s.trim() === '…' ? 'dim' : 'fg' });
        });
        wipeArea(S, t, tS7 - 0.05, 0, 10.6, 92, 18.95, 0.25);
      }

      // schema, derived from the parser (choices → enum, no type → string: scripts/_contract.py:367-392)
      T.arrow(S, AR.cs, { p: T.ep(t, wWrites, 0.35, T.ease.inOut) });
      T.box(S, ...Sc, { p: T.ep(t, wWrites + 0.15, 0.45, T.ease.inOut), title: 'input_schema' });
      T.text(S, Sc[0] + 2, 5, 'properties:', { tone: 'dim', n: T.typed(t, wWrites + 0.5, 50) });
      T.text(S, Sc[0] + 2, 6.3, 'aspect: string', { n: T.typed(t, wWrites + 0.75, 50) });
      T.text(S, Sc[0] + 2, 7.3, 'fit: enum [pad, crop, blur]', { n: T.typed(t, wWrites + 1.0, 50) });
      if (t > wSchema1) frameTag(S, Sc[0] + 2, Sc[3], ' derived ', { n: T.typed(t, wSchema1 + 0.1, 30) });

      // MCP: its tool list comes from the same contract (mcp/server.py:9,52)
      T.arrow(S, AR.sm, { p: T.ep(t, wMcp1 - 0.05, 0.3, T.ease.inOut) });
      T.box(S, ...M, { p: T.ep(t, wMcp1 + 0.1, 0.45, T.ease.inOut), title: 'mcp/server.py · tools/list' });
      T.text(S, M[0] + 2, 13.7, 'lists core 12 by default', { n: T.typed(t, wBuilds, 50) });
      const base = 'fit(…, aspect, fit', nB = T.typed(t, wList1, 50);

      // one flag, every surface: a pulse from the new flag through parser → capture → schema → MCP
      const tP = wSchema2 - 0.6, tArrS = wSchema2, tLeg3 = Math.max(tArrS + 0.15, wMcp2 - 0.3), tArrM = tLeg3 + 0.3;
      if (t > tP && t < tP + 0.35) pulse(S, [[P[0] + 2 + flagS.length, 8.5], [25.4, 8.5], [25.4, 7], [30.6, 7]], T.prog(t, tP, 0.33), { len: 56 });
      glowBox(S, t, tP, P, 0.7, 'scripts/*.py'); glowBox(S, t, tP + 0.33, C, 0.7, '_capture_parser()');
      if (t > tP + 0.33 && t < tArrS + 0.05) pulse(S, [[56.4, 7], [61.6, 7]], T.prog(t, tP + 0.33, tArrS - tP - 0.33), { len: 44 });
      glowBox(S, t, tArrS, Sc, 0.8, 'input_schema');
      if (t > tLeg3 && t < tArrM + 0.05) pulse(S, [[77, 10.5], [77, 12.45]], T.prog(t, tLeg3, 0.3), { len: 44 });
      glowBox(S, t, tArrM, M, 0.8, 'mcp/server.py · tools/list');
      // the frame tags sit on the frame lines: put them back on top of any glow
      if (nFlag > 0) frameTag(S, P[0] + 2, P[3], ' example ', { n: T.typed(t, wFlag + 0.3, 30) });
      if (t > wSchema1) frameTag(S, Sc[0] + 2, Sc[3], ' derived ', { n: T.typed(t, wSchema1 + 0.1, 30) });
      if (t >= tArrS) T.text(S, Sc[0] + 2, 8.5, 'example_flag: string', { tone: 'bright', inverse: flash(t, tArrS) });
      if (nB > 0) {
        const e = T.text(S, M[0] + 2, 14.8, base, { n: nB });
        if (nB >= base.length) {
          let col = e;
          if (t >= tArrM) col = T.text(S, col, 14.8, ', example_flag', { tone: 'bright', inverse: flash(t, tArrM) });
          T.text(S, col, 14.8, ')');
        }
      }
      T.text(S, M[0] + 2, 16.0, D.code.serverDoc, { tone: 'dim', n: T.typed(t, wSame, 50) });

      // docs + tests: they describe the same shape but do not update themselves; CI catches the drift
      T.arrow(S, AR.sd, { p: T.ep(t, tS10 - 0.05, 0.6, T.ease.inOut), tone: 'dim', dash: [9, 7], lw: 2.2 });
      T.box(S, ...Dk, { p: T.ep(t, wDocs - 0.1, 0.45, T.ease.inOut), title: 'docs + tests', titleTone: 'fg', tone: 'dim' });
      [['docs/contract.md · README tool table', 0.2], ['tests/test_contract.py', 0.45]].forEach(([s, d], i) => T.text(S, Dk[0] + 2, 13.5 + i, s, { tone: 'dim', n: T.typed(t, wDocs + d, 70) }));
      T.text(S, Dk[0] + 2, 15.5, 'example_flag ?', { tone: 'dim', n: T.typed(t, wBehind, 40) });
      if (t >= wFails) T.text(S, Dk[0] + 2, 16.5, 'CI: build fails', { tone: 'bright', inverse: flash(t, wFails) });

      wipe(S, t, tClearC);
    } else {
      // ── C: one call ──
      const call = D.example.call, tCall = tS11 + 0.2, nCall = T.typed(t, tCall, 62);
      T.text(S, 0, LI.trace.callRow, call, { tone: 'bright', n: nCall });
      if (nCall >= call.length) T.text(S, call.length + 2, LI.trace.callRow, 'example', { tone: 'faint', n: T.typed(t, tCall + call.length / 62 + 0.05, 30) });
      else if (t > tS11 + 0.05) T.cursor(S, nCall, LI.trace.callRow, t, { on: nCall > 0 ? true : undefined });

      // the shared runner (scripts/_common/runner.py:2953, 3705, 2210)
      T.box(S, ...RUN, { p: T.ep(t, wRunner - 0.05, 0.45, T.ease.inOut), title: 'scripts/_common/runner.py' });
      const rc = RUN[0] + 2;
      T.text(S, rc, 4.4, 'proc = subprocess.run(exec_cmd, …)', { n: T.typed(t, wRunner + 0.45, 60) });
      const sh = 'sh -c "ffmpeg …"';
      T.text(S, rc, 5.9, sh, { tone: 'dim', n: T.typed(t, wShell - 0.15, 60) });
      T.rule(S, rc - 0.4, rc + sh.length - 0.6, 5.9, { p: T.ep(t, wShell + 0.25, 0.22, T.ease.inOut), tone: 'bright', lw: 3 });
      T.text(S, rc + sh.length + 2, 5.9, 'never', { tone: 'bright', n: T.typed(t, wShell + 0.45, 30) });
      T.text(S, rc, 7.4, D.code.whitelist, { tone: 'bright', n: T.typed(t, wLocal - 0.1, 60) });
      marked(S, rc, 8.9, D.code.refuse, { n: T.typed(t, wRefuses, 70), tone: 'fg', mark: '"output_exists"', markTone: 'bright' });

      // under the runner until "unverified": argv tokens, the refusal, ffmpeg running, the probe
      const tSwap = wUnver + 0.05;
      if (t < tSwap + 0.3) {
        const tTok = wList2 + 0.05, tInv = wLocal + 0.45;
        TOKS.forEach(({ tok, col, row, i }) => {
          if (t < tTok + i * 0.07) return;
          const hot = tok === '-protocol_whitelist' || tok === 'file', inv = hot && flash(t, tInv);
          T.text(S, col, row, '[', { tone: 'dim' });
          T.text(S, col + 1, row, tok, { tone: hot && t >= tInv ? 'bright' : 'fg', inverse: inv });
          T.text(S, col + 1 + tok.length, row, ']', { tone: 'dim' });
        });
        if (t > tTok + TOKS.length * 0.07) T.text(S, 39, TOKS[0].row, 'shape only', { tone: 'faint', n: T.typed(t, tTok + TOKS.length * 0.07, 30) });

        const ex = 'interview_fit.mp4 exists →', nEx = T.typed(t, wRefuses - 0.1, 70);
        T.text(S, 0, 14.2, ex, { tone: 'dim', n: nEx });
        if (nEx >= ex.length) T.text(S, ex.length + 2, 14.2, 'example', { tone: 'faint', n: T.typed(t, wRefuses + 0.3, 30) });
        const reason = 'error.reason: output_exists', tReason = wRefuses + 0.3;   // README.md:479
        if (t >= tReason) T.text(S, 0, 15.2, reason, { tone: 'bright', inverse: flash(t, tReason) });
        T.text(S, reason.length + 1, 15.2, '--overwrite to replace', { tone: 'dim', n: T.typed(t, wSay, 60) });
        wipeArea(S, t, tSwap, 0, 10.9, 50, 18.95, 0.25);
      }
      if (t >= tSwap + 0.25) {
        // the other tools' unmeasured properties (scripts/_common/emit.py:630-645, subset)
        const hd = 'UNVERIFIED', nHd = T.typed(t, tSwap + 0.3, 50);
        T.text(S, 0, 11.3, hd, { tone: 'fg', n: nHd });
        T.text(S, hd.length, 11.3, ' · other writing tools', { tone: 'dim', n: nHd - hd.length });
        UNV.forEach(([k, v], i) => {
          if (t < tSwap + 0.55 + i * 0.18) return;
          T.text(S, 2, 12.4 + i, k.padEnd(9), { tone: 'fg' });
          T.text(S, 11, 12.4 + i, v.join(', '), { tone: 'dim' });
        });
      }

      // ffmpeg runs, then the tool probes what it wrote (right column, until the contact sheet takes the space)
      if (t < wContact) {
        const rc2 = JSB[0], bw = 24, fr = T.ease.inOut(T.prog(t, wFinish, 1.0));
        if (t >= wFinish - 0.1) {
          T.text(S, rc2, 11.8, 'ffmpeg', { tone: 'dim' });
          T.bar(S, rc2 + 7, 11.8, bw, fr, { tone: fr >= 1 ? 'bright' : 'fg' });
          if (fr >= 1) T.text(S, rc2 + 7 + bw + 2, 11.8, 'example', { tone: 'faint', n: T.typed(t, wFinish + 1.05, 30) });
        }
        const pr = D.example.probe, k = pr.indexOf(' · '), file = pr.slice(0, k), rest = pr.slice(k + 3), nPr = T.typed(t, wProbes, 70);
        T.text(S, rc2, 13.0, 'probe → ', { tone: 'dim', n: nPr });
        T.text(S, rc2 + 8, 13.0, file, { tone: 'fg', n: nPr - 8 });
        T.text(S, rc2 + 2, 14.0, rest, { tone: 'fg', n: nPr - 8 - file.length });
        wipeArea(S, t, wContact - 0.35, JSB[0] - 1, 10.9, 92, 18.95, 0.22);
      }

      // the result document (keys real: emit.py:956, :630-633; values example)
      T.box(S, ...JSB, { p: T.ep(t, wJson - 0.1, 0.45, T.ease.inOut), title: '--json' });
      if (t > wJson + 0.3) frameTag(S, JSB[0] + 2, JSB[3], ' example values ', { n: T.typed(t, wJson + 0.3, 30) });
      D.example.json.forEach((s, i) => {
        if (t < wJson + 0.25 + i * 0.1) return;
        const row = JSB[1] + 1 + i, body = s.trimStart(), ind = s.length - body.length, col = JSB[0] + 2 + ind;
        if (s.includes('"verified"')) T.text(S, col, row, body, { tone: t >= wVer ? 'bright' : 'fg', inverse: flash(t, wVer) });
        else if (s.includes('"unverified"')) {
          T.text(S, col, row, body, { tone: t >= wUnver ? 'bright' : 'dim', inverse: flash(t, wUnver) });
          const k = body.indexOf('subject_framing');
          if (flash(t, wFrame, 0.6)) T.text(S, col + k, row, 'subject_framing', { tone: 'bright', inverse: true });
        } else T.text(S, col, row, s.slice(ind), { tone: body === '{' || body === '}' ? 'dim' : 'fg' });
      });

      // look.py renders a contact sheet; the agent looks at it (schematic tiles, nothing marked on them)
      T.box(S, ...SHB, { p: T.ep(t, wContact - 0.1, 0.45, T.ease.inOut), title: 'look.py --tiles 3x2' });
      if (t > wContact + 0.3) frameTag(S, SHB[0] + 2, SHB[3], ' schematic ', { n: T.typed(t, wContact + 0.3, 30) });
      // six thumbnails, each a framed 8 × 2 picture: dark sky, textured ground, one figure a step further on each
      for (let k = 0; k < 6; k++) {
        const tk = wContact + 0.3 + k * 0.12, a = T.smooth(T.prog(t, tk - 0.05, 0.2)), vis = Math.floor(8 * T.prog(t, tk, 0.22)); if (a <= 0) continue;
        const c0 = SHB[0] + 5 + (k % 3) * 11, r0 = SHB[1] + 1.15 + Math.floor(k / 3) * 2.35, subj = 1 + k;
        for (let x = 0; x < vis; x++) {
          const h = T.hash(k * 17.3 + x * 3.7);
          const ground = x === subj ? ['█', 'fg'] : h > 0.6 ? ['▓', 'dim'] : ['▒', 'dim'];
          cellGlyph(S, c0 + x, r0, '█', 'faint', 0.55);                 // sky
          if (x === subj) cellGlyph(S, c0 + x, r0, '▄', 'fg');           // the figure's upper half
          cellGlyph(S, c0 + x, r0 + 1, ground[0], ground[1]);
        }
      }
      T.text(S, SHB[0] + 2, 16.9, 'look.py only renders a PNG', { tone: 'dim', n: T.typed(t, wLook, 55) });   // README.md:246
    }

    statusSteps(S, t, [
      { t0: -1, left: 'README.md:81', right: D.src() },
      { t0: tClear0 + 0.25, left: 'the files that matter', right: D.src() },
      { t0: wSkill, left: 'SKILL.md:23,82,101 · README.md:358', right: D.src() },
      { t0: wScripts, left: 'README.md:252,858', right: D.src() },
      { t0: tS4, left: 'scripts/fit.py:407-424 (trimmed)', right: D.src() },
      { t0: w('command', 1, 18.72), left: 'fit.py:407-424 (trimmed) · SKILL.md:124', right: D.src() },
      { t0: tS5, left: 'README.md:89,342-345', right: D.src() },
      { t0: tS6, left: 'scripts/_contract.py:343-360 (trimmed)', right: D.src() },
      { t0: tS7, left: 'scripts/_contract.py:367-392', right: D.src() },
      { t0: tS8, left: 'mcp/server.py:4-9,52,228', right: D.src() },
      { t0: tS9, left: 'README.md:367-368', right: D.src() },
      { t0: tS10, left: 'README.md:364-365', right: D.src() },
      { t0: tS11, left: 'example call · scripts/fit.py:408,423-424', right: D.src() },
      { t0: wRunner, left: 'scripts/_common/runner.py:2953,3705', right: D.src() },
      { t0: tS13, left: 'runner.py:2210 · README.md:479', right: D.src() },
      { t0: tS14, left: 'emit.py:956 · example values', right: D.src('scripts/_common/emit.py') },
      { t0: tS15, left: 'emit.py:630-645', right: D.src('scripts/_common/emit.py') },
      { t0: tS16, left: 'look.py · README.md:246', right: D.src('scripts/_common/emit.py') },
    ]);

    const cam = T.camera(t, [{ t: 0, ...D.cam.inside }]);
    T.room(ctx, cam, T.render(S, { zoom: cam.zoom }), t);
    T.finish(ctx, t, { dur: env.dur });
  },
};
