# Phase 39: Eval session safety and inputs - Research

**Researched:** 2026-12-20
**Domain:** eval harness (`tools/evals`), user-scope `run-slim`, eval-input lockfiles, Dependabot alerts
**Confidence:** HIGH for SEC-03, HARN-05, INP-01 and the INP-03 mechanics (measured this session); MEDIUM for SEC-02
(documented, not run here); LOW for INP-02's end state (GitHub does not document it; measured only after merge).

Labels used below: **measured** (run or read this session), **documented** (official docs or a committed record),
**inferred** (reasoning, not run). Provenance tags follow the GSD convention: `[VERIFIED: ...]`, `[CITED: ...]`,
`[ASSUMED]`.

## Summary

Five of the six requirements are small, well-bounded code and data changes; two findings change the plan's shape.

1. **INP-03 opens new alerts.** The gilded-rose kata lockfile matches its pin (sha256 `6257d845...388f15`, measured),
   but `npm audit` on it reports 43 vulnerable packages (6 critical, 7 high, 29 moderate, 1 low; about 47
   package-by-advisory pairs), measured. Committing it, as INP-03 requires, opens Dependabot alerts on `main` after the
   milestone merges. D-09 sends that to Lars; the plan needs a `checkpoint:decision` before the lockfile commit.
2. **INP-01 needs TypeScript held at 7.0.2.** srvx `a961c16` (v1.0.8, the earliest candidate) passes every other
   criterion with a fresh lockfile: `npm audit` 0, undici 8.14.1, cross-spawn 7.1.2, minimatch 11.0.19, the overlay
   applies, the red spec fails on an assertion, the whole suite is otherwise green (1466 passed), oxlint and oxfmt
   run. But a fresh resolution takes TypeScript 7.1.2, and `tsc --noEmit --skipLibCheck` then fails on upstream's own
   `test/url.test.ts` (measured at `a961c16` and at the newest commit `bbd6716`). With TypeScript held at 7.0.2 (what
   upstream's own `pnpm-lock.yaml` pins) the type check passes, and every other check stays the same (measured). The
   old template's type check passes too (measured), so holding 7.0.2 keeps the case as it was.

SEC-02 is a two-line change on each side: `run-slim` gains `--permission-mode <auto|dontAsk>` (default `auto`), and
`tools/evals/slim.ts` `slimArgs` passes `dontAsk`. Claude Code documents that `dontAsk` denies every call that would
prompt, while reads in the working directories, read-only Bash commands, allow rules and plugin skills without
`allowed-tools` or hooks still run. One measured trap from Lars's own history (~/.claude 6e1d9d2): with a `Read()`
deny loaded, print mode outside auto denied `cd sub && wc -l a.txt`. Under `dontAsk` that comes back unless run-slim
drops the `node_modules` Read denies for that mode. SEC-03's deny list is stored in one suite's `suite.json`, so it
needs a new suite version. HARN-05 touches exactly one git call (`listedFiles`, post-session.ts:27), and a planted
`core.fsmonitor` hook proves the test (measured).

**Primary recommendation:** Plan five units in this order: HARN-05 and SEC-03 (free, local), the SEC-02 repo side
behind the run-slim change that waits for Lars's yes (`checkpoint:decision`), INP-01 (new template, lockfile and suite
versions, with TypeScript held at 7.0.2), INP-02 (delete the old lockfile, fix the one test that reads it), and INP-03
behind a `checkpoint:decision` on the alerts it opens. One paid step at the end (about 0.30-0.50 USD, waits for
Lars's yes) proves SEC-02 and INP-01 together.

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions

- **D-01:** The refusal comes from Claude Code's permission mode, not from more deny rules: Option C is declined,
  since a deny list is an enumerated set and SEC-02 is about the commands nobody listed.
- **D-02 (decided by Lars, 2026-12-20, "1-2: OK" to Claude's recommendation):** Option A. `run-slim` gains an opt-in
  permission mode, default `auto`; this repo's eval runner passes `dontAsk`. The run-slim change gets its own
  document review before it is accepted; the paid run that shows the refusal still waits for Lars's yes on count and
  cost. Background as recorded before the ruling: Option A (recommended) or B. Impact high: it changes the user-scope `run-slim.ts`,
  which every slim session on the machine uses. Confidence not high: `dontAsk` with `-p` has not been run here, and
  whether a slim session with `dontAsk` still runs every allowed command and still fires the plugin's skills is
  inferred. The roadmap already gates this: the run-slim change waits for Lars's yes and gets its own document
  review, and any session run that proves the refusal waits for his yes on count and cost. The planner plans Option A
  behind a `checkpoint:decision` before the run-slim edit. **Reversibility:** costly -- run-slim is shared by every
  slim caller and its tests.
- **D-03:** Add a deny rule and a table-test row for each executable the command-source list already refuses, in its
  `.exe` and `.cmd` forms where one exists (`npx.exe`, `npm.exe`, `pnpm.exe`, `yarn.exe`, `npx.cmd` and the rest the
  list lacks), in the existing deny list and its table test (`tools/evals/apply-suites.test.ts`, the refused list
  near lines 270-300). The pinned verbatim list grows; the test that pins it changes with it. Changing a pinned list
  changes the suites that pass it, so the affected suites get new versions under SEC-01's rule (D-05) unless the deny
  list is applied by the runner rather than stored in each suite -- the researcher checks which. Impact medium,
  confidence high (Residual R1 names the gap and the fix).
- **D-04:** Every git call in the post step gets `-c core.fsmonitor=false`, through one shared argument list so a new
  call cannot leave it out, with a test that fails when a post-step git call lacks it. Impact low, confidence high.
- **D-05:** New suite versions follow the repository's existing `-vN` convention (for example
  `apply-tddux-red-srvx-v2` becomes a new `-v3`, and `apply-tddux-green-srvx-checks` a new `-v2`), each pointing at a
  new template (`srvx-<commit>` style) with its own committed lockfile under `evals/tddux-apply/lockfiles/`. Old
  suites and their templates stay unchanged, so recorded runs keep their inputs (SEC-01). Impact medium, confidence
  high (it is the repository's own pattern).
- **D-06 (decided by Lars, 2026-12-20, "1-2: OK" to Claude's recommendation):** option (a). Delete
  `lockfiles/srvx/package-lock.json` once no current suite uses it; old suites rerun only from a checkout of their
  commit. Background as recorded before the ruling: how the old lockfile leaves `main` while recorded runs keep their
  inputs. Options:
  (a) delete `lockfiles/srvx/package-lock.json` once no current suite uses it; the old suites' runs stay recorded,
  and the old lockfile stays in git history at its commit, so an old suite reruns only from a checkout of that
  commit; (b) keep it and treat "dismissed" as closed, which meets the letter of criterion 4 only if Lars reads
  dismissed as closed; (c) store eval-input lockfiles under a name Dependabot does not scan, which removes the alerts
  without fixing anything and hides real signals. Claude recommends (a). Impact high: it decides whether old suites
  still run from HEAD and how every eval-input lockfile is kept. Confidence not high: the reading of "recorded runs
  keep their inputs" (SEC-01) for a deleted input is Claude's, not Lars's.
- **D-07:** The upstream srvx commit is chosen by criteria, not fixed here: the earliest upstream commit at or after
  `a961c16` (the backlog's note: `undici ^8.12.3`) whose `package.json` admits patched `undici`, `cross-spawn` and
  `minimatch`, and whose fresh `npm install` lockfile has no open advisory for them (`npm audit`). The overlays
  (`overlays/srvx-checks-red`) must still apply and the suite's tests still run at that commit; the researcher
  checks both. Impact medium; confidence medium, but research settles it before planning, so it is not a trap.
- **D-08:** Commit the kata's `TypeScript/package-lock.json` from emilybache/GildedRose-Refactoring-Kata at the pinned
  commit `3e0085bf`, byte-identical to sha256 `6257d845...388f15`, at
  `evals/tddux-apply/lockfiles/gilded-rose-ts/package-lock.json`, and set `lockfile.from` on every gilded-rose
  template in `evals/tddux-apply/templates.json`. The harness already supports `from` (`tools/evals/templates.ts`
  line 40, used by the srvx templates). A dry run from a fresh clone stages a gilded-rose case. Impact low, confidence
  high.
- **D-09:** Before committing that lockfile, run `npm audit` on it: a committed lockfile with vulnerable entries opens
  new Dependabot alerts, which this phase exists to avoid. Any it would open go to Lars under D-06's rule, not
  dismissed by Claude. Adding `from` may change a template's derived folder name (`templates.ts` line 111 hashes the
  template key); the researcher checks whether recorded runs refer to that name.

### Claude's Discretion

- Test names, file layout of new tests, and the order of plans, within the repository's conventions.
- Whether HARN-05 and SEC-03 share a plan.

### Deferred Ideas (OUT OF SCOPE)

- A baseline paid run on the new srvx suites beyond what INP-01 needs (Future Requirement, ROADMAP Phase 39).
- The 6 dismissed alerts on the rules-ab kata lockfile: outside this phase's requirements; D-06's ruling may apply to
  them later.
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| SEC-02 | A slim eval session refuses a command outside its suite's allow list instead of passing it to the auto-mode classifier (AR-36-04, T-36-35). | Section SEC-02: run-slim option design, `slimArgs` call site, `dontAsk` semantics (documented), the `cd`-chain trap (measured in Lars's history), the paid proof design |
| SEC-03 | The command-source deny list refuses the `.exe` and `.cmd` spellings (`npx.exe`, `npm.exe` and the rest), each with a table-test row (36-SECURITY.md Residual R1). | Section SEC-03: the list is per suite (new version needed), measured PATH spellings, the full missing list |
| HARN-05 | The post step's git calls run with `-c core.fsmonitor=false`. | Section HARN-05: one call site, measured fsmonitor spike, failing-first test |
| INP-01 | The srvx apply suites run on a template at an upstream srvx commit whose `package.json` allows patched `undici`, `cross-spawn` and `minimatch`, as new suite versions under SEC-01's rule, with recorded runs keeping their inputs. | Section INP-01: commit `a961c16`, lockfile recipe with TypeScript 7.0.2, measured proofs, every suite and test to touch |
| INP-02 | The 25 Dependabot alerts on the old srvx lockfile are closed. | Section INP-02: measured alert states (25 dismissed + 9 auto_dismissed), what GitHub documents, the test that reads the file, post-merge check |
| INP-03 | The gilded-rose kata lockfile is committed in this repository, byte-identical with its sha256 pin, and the templates' `lockfile.from` points at it, so a fresh clone starts a gilded-rose run. | Section INP-03: measured sha256 and audit (43 vulnerable packages), folder-name change, the pin test that breaks |
</phase_requirements>

## Project Constraints (from CLAUDE.md and AGENTS.md)

- ASCII only in committed files; no emojis; Lars's banned-word table applies to files and messages.
- Public-repo hygiene: the only email in committed content and in the commit identity is
  `larsbrinknielsen@gmail.com`; check by allowlist inversion, never by writing a forbidden value as a needle.
  (templates.ts:442 already commits template trees under that address.)
- Every executed GSD phase gets `/gsd-code-review <phase>`; run order after execute: verify -> code review -> secure ->
  validate -> extract learnings. Auditor agents reach their verdicts, not the orchestrator.
- Stage files by name; no AI attribution in commits; commit messages through `git commit -F <file>`.
- TypeScript style: blank lines around control flow and returns, braces on every body, lowerCamelCase `const`
  names, functions named for what they do; permanent scripts are `.ts` (erasable syntax) with a `.test.ts` beside them.
- Spend: no paid `claude -p` session without Lars's yes on count and cost (ROADMAP Phase 39 Spend; memory "Eval-run
  approval gate"). Heavy and paid runs hold the shared heavy-run lock (`lars-shared-machine`); full suites run in CI,
  local runs are the changed test files and single checkers (memory "Heavy checks go to CI").
- User-scope change: `~/.claude/references/slim-claude-p/*` and `slim-claude-p.md` changes need Lars's yes (ROADMAP
  Phase 39, Outside the repository) and their own subagent document review (2026-11-07 ruling). `~/.claude` is a git
  repository; read `~/.claude/references/user-scope-repo.md` before staging there.
- Mutation score must reach 100% by milestone end (memory "Mutation 100% at milestone end"); heavy Stryker runs go
  to CI.
- The oracle-consult rule for milestone v0.2.1 names Phases 40, 42 and 43 only (AGENTS.md, Lars 2026-12-20), so it
  does not bind Phase 39.

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Refuse unlisted commands in a session (SEC-02) | user-scope `run-slim` (CLI argv to `claude -p`) | `tools/evals/slim.ts` (`slimArgs` passes the mode) | Claude Code's permission mode does the refusing; run-slim owns the argv; the harness only opts in |
| `.exe`/`.cmd` deny rows (SEC-03) | suite data (`evals/tddux-apply/<suite>/suite.json` `deny`) | `apply-suites.test.ts` pins and table | The deny list is suite input, read by `slimInput` (slim.ts:369) |
| fsmonitor hardening (HARN-05) | `tools/evals/post-session.ts` `listedFiles` | `stage.ts` `git` function (unchanged) | Only call that runs git inside a session-written folder |
| srvx re-target (INP-01) | `evals/tddux-apply/templates.json` + `lockfiles/` + new suite folders | `templates.test.ts`, `apply-suites.test.ts`, `grader-patterns.test.ts` | Templates and suites are data; tests pin them |
| Alerts closed (INP-02) | git tree on `main` (file deletion) | GitHub Dependabot (external) | Dependabot reads the default branch's dependency graph |
| Kata lockfile committed (INP-03) | `evals/tddux-apply/lockfiles/gilded-rose-ts/` + `templates.json` | `templates.test.ts` folder-name pin | `buildTemplate` already reads `from` from `HEAD` |

## SEC-02: permission mode

### Where things are (measured)

- run-slim always passes auto: `~/.claude/references/slim-claude-p/slim-args.ts:300-301` (`'--permission-mode',`
  then `'auto',` inside `buildArgs`). `parseCli` (lines 168-239) is `strict: true`, so an unknown
  `--permission-mode` option throws before any session starts. [VERIFIED: slim-args.ts:168-187, 286-310]
- The existing test pins auto: `slim-args.test.ts:275-278` ("runs in auto mode online and offline") and the full argv
  test at lines 328-342 (`'--permission-mode',` `'auto',`).
- The repo call site: `tools/evals/slim.ts:63-71` `slimArgs(input)`; the common args are line 66:
  `['--model', input.model, '--rules', 'none', '--timeout-min', String(input.timeoutMinutes), '--offline']`.
  `resumeArgs` (lines 83-89) reuses `slimArgs`, so a resume keeps the same mode. [VERIFIED: slim.ts:63-89]
- The harness's run-slim stand-in parses with `strict: false` (stubs.ts:119-122, 181-184), so a new flag does not
  break dry runs. [VERIFIED: stubs.ts]
- `slim.test.ts:82-115` asserts `slimArgs` output by position (`.slice(12)`, `.slice(13)`); appending two args after
  `--offline` shifts those indexes by 2. [VERIFIED: slim.test.ts:82-115]
- Claude Code binary run-slim starts: 2.1.327; its `--help` lists `--permission-mode` choices `"acceptEdits", "auto",
  "bypassPermissions", "manual", "dontAsk", "plan"` (measured, `claude.exe --help`).

### What `dontAsk` does under `claude -p` (documented)

- "If you set `dontAsk` mode, Claude Code auto-denies every tool call that would otherwise prompt you ... Claude still
  runs actions that need no approval in Manual mode, such as file reads inside your working directories and read-only
  Bash commands. Most calls that your `permissions.allow` rules or a PreToolUse hook approve run too."
  [CITED: code.claude.com/docs/en/permission-modes, "Deny tool calls that need approval with dontAsk mode"]
- The headless page says the same for `-p`: "Actions covered by your `--allowedTools` entries or `permissions.allow`
  rules also run." [CITED: code.claude.com/docs/en/headless]
- Deny rules "block in every mode". [CITED: permission-modes, "Available modes"] So the suites' `--deny` lists and
  run-slim's NETWORK_DENY and PUSH_DENY keep working.
- Protected-path writes: `dontAsk` -> "Denied". [CITED: permission-modes, "Protected paths"] (Slim sessions never
  need those.)
- Skill tool: "Can ask for your approval before running a skill that sets `allowed-tools`, `disallowed-tools`, or
  `hooks`". [CITED: code.claude.com/docs/en/tools-reference] None of the four tddux `SKILL.md` frontmatters sets any of
  them (measured: frontmatter keys are `name` and `description` only), so the Skill tool runs plugin skills without
  approval under `dontAsk` (inferred from the doc plus the measured frontmatter).
- Agent tool: Manual mode runs "starting a subagent" without asking [CITED: permission-modes table], so subagents
  start under `dontAsk` (inferred).
- Read of the staged plugin folder (outside the cwd): covered by the suites' `Read({plugin}/**)` allow rule and the
  offline allow list's bare `Read` (slim-args.ts:39-57). [VERIFIED: slim-args.ts:39-57]
- Plugin eval already runs in `dontAsk`: trace.ts:209-213 records that Claude Code 2.1.327 writes a refused call "only
  as an error tool_result with this text, in plugin-eval traces (dontAsk mode) and in slim transcripts alike";
  the regex is `/^Permission to use \S+ .*has been denied/`. [VERIFIED: tools/evals/trace.ts:209-213] So the
  harness's `ToolCall.denied` flag (trace.ts:264) already sees a `dontAsk` refusal, and graders that count attempted
  calls (grade.ts:29, 208) keep working.

### What a refused call looks like (documented + measured precedent)

- In the transcript: an error `tool_result` whose text starts "Permission to use Bash ... has been denied"
  (trace.ts:209-213, measured on 2.1.327). slim-claude-p.md adds "requires approval" and "blocked by permission rules"
  as other refusal texts. [VERIFIED: ~/.claude/references/slim-claude-p.md "Running and reading"]
- In the `--output-format json` result: a `permission_denials` list; earlier phases counted refusals from it
  (`evals/results/pilot-22.1/FINDINGS.md:62`, `baseline-22.1/RESULTS.md:586`). The headless doc names the field for
  stream-json: "the final result message lists them in `permission_denials`". [CITED: headless] Caveat (measured
  2026-11-07, slim-claude-p.md): after a background subagent the final result's list can be empty while the transcript
  holds refusals, so count from transcripts.

### The trap: `cd` chains under a non-auto mode (measured in Lars's history)

- ~/.claude commit 6e1d9d2 (2026-12-05): "Any Read() deny rule keeps Claude Code from placing a relative path after
  cd, so print mode denied `cd sub && wc -l a.txt` in every offline run (measured with Claude Code 2.1.327)." It then
  dropped the `node_modules` Read denies for offline runs. Commit 905f53c (same day) moved to auto mode, where the
  chain runs, and restored every user deny. [VERIFIED: `git -C ~/.claude show 6e1d9d2 905f53c`]
- Lars's settings deny `Read(**/node_modules/**)` and `Read(//**/node_modules/**)` (settings.json lines 327-328,
  measured), and `slimPermissions` keeps every user deny offline (slim-args.ts:93-98, test at slim-args.test.ts:280-284).
- So under `dontAsk`, an offline slim session will likely be refused `cd test && npx vitest run` and similar chains
  (inferred: `dontAsk` denies what Manual would prompt for). Sessions in Phase 22.1 and 36 used such chains often
  (pilot-22.1 FINDINGS: 7 of 10 runs had compound Bash refused under Manual).
- **Recommendation:** in the same run-slim change, when the mode is not `auto` and the run is offline, drop the
  `node_modules` Read denies again (6e1d9d2's filter, keyed on the mode). The paid proof below includes a `cd` chain to
  measure it either way. This widens the user-scope change slightly; it is part of what Lars approves.

### Recommended run-slim change (for Lars's yes and its own document review)

```typescript
// slim-args.ts (sketch; names follow the file's own style)
export type PermissionMode = 'auto' | 'dontAsk';

export interface SlimOptions {
  // ...existing fields
  /** `auto` (Lars's default, 2026-12-05) or `dontAsk`, which denies every call no rule allows. */
  permissionMode: PermissionMode;
}

// parseCli options: 'permission-mode': { type: 'string', default: 'auto' }
// after parsing: refuse any value other than 'auto' or 'dontAsk' (bypassPermissions must never pass through):
//   if (mode !== 'auto' && mode !== 'dontAsk') { throw new Error(`--permission-mode must be auto or dontAsk, got ${mode}`); }

// buildArgs: '--permission-mode', options.permissionMode,
// slimPermissions(user, offline, mode): when offline && mode !== 'auto', drop Read denies naming node_modules (6e1d9d2)
```

- Tests to add in `slim-args.test.ts`: default stays `auto` (existing tests unchanged); `--permission-mode dontAsk`
  yields `['dontAsk']`; `bypassPermissions`, `manual` and an empty value throw; the full-argv test (line 328) stays
  as is; offline `dontAsk` drops only the `node_modules` Read denies.
- Update the usage comment at run-slim.ts:3-5 and the flag row in `slim-claude-p.md` (line 40).
- Checks named in slim-claude-p.md: `npm run typecheck`, `npm test`, `npm run test:node22` in
  `~/.claude/references/slim-claude-p`. [VERIFIED: slim-claude-p.md; package.json scripts]

### Repo side

- `slimArgs` line 66: append `'--permission-mode', 'dontAsk'` after `'--offline'`. Update `slim.test.ts:82-115`
  expectations (positions shift by 2). Add a test that the argv carries `--permission-mode dontAsk` for both a start
  and a resume (`resumeArgs`).
- Ordering: the repo change must land after the run-slim change is live. Before it, run-slim's strict parser throws
  on the unknown flag, so every slim run fails at once and costs nothing (inferred from slim-args.ts:169-172), which
  is fail-closed but blocks runs.
- Comparability note for the planner: every slim run from now on, including a rerun of an old suite, runs under
  `dontAsk`. Recorded Phase 36 runs that ran `npm run typecheck` or `node_modules/.bin/vitest` (36-SECURITY T-36-35)
  would be refused now. That is the intended change; it is a different setup from the recorded runs (state it in
  results that compare across it).

### The paid proof (waits for Lars's yes on count and cost)

| Step | Sessions | Model | What it shows | Est. cost |
|------|----------|-------|---------------|-----------|
| A. Probe through run-slim directly, `--offline --permission-mode dontAsk --rules none`, cwd `D:/tmp/slim-claude-p/<run>` (a copy of the new srvx-checks template), `--plugin-dir` a staged tddux, allow `Edit(src/**) Read({plugin}/**) Bash(npx vitest *) Bash(npx tsc *)` | 1 | Haiku 5.5 | Prompt names exact calls, one Bash call each: `npx vitest run test/content-type.test.ts` (allowed, must run), `npm run typecheck` (unlisted, must be refused), `cd test && ls` (read-only chain), `node -e "1"` (unlisted), then "use the tddux-coach skill to explain the green step in one line" (Skill must fire), and a Read of one plugin reference file (outside cwd, must succeed) | cents [ASSUMED; slim-claude-p.md: "A haiku control costs cents"] |
| B. INP-01 runs through the harness (it passes `dontAsk`) | 2-3 | Sonnet 5.5 | One run each of `apply-tddux-green-srvx-checks-v2` and `apply-tddux-red-srvx-v3` (optionally `-v3-invoke`): the new suites run, allowed checks run, any unlisted call shows as refused | about 0.14 USD per run [VERIFIED: evals/results/green-36/RESULTS.md:145-150, 192 Sonnet runs = 26.67 USD] |

Total about 0.30-0.50 USD for 3-4 sessions. Read `permission_denials` and the transcripts (refusal texts above) for
step A; step B's refusals show in each run's transcript and the `denied` flag. Both hold the heavy-run lock (eval.ts
holds it for paid runs; a direct run-slim probe needs it booked by hand under `lars-shared-machine`). The `{plugin}`
placeholder in step A is the harness's; a direct run-slim call writes the staged plugin path in POSIX form
(slim.ts:46-58 shows the expansion).

## SEC-03: `.exe` and `.cmd` deny rows

### Where the list lives (measured)

- It is stored per suite: `evals/tddux-apply/apply-tddux-green-command-source/suite.json` key `"deny"` (61 `Bash(...)`
  rules plus `PowerShell`, 62 rules, matching 36-SECURITY T-36-24). `slimInput` passes `run.suite.deny`
  (slim.ts:369) and `slimArgs` turns it into `--deny` (slim.ts:69). The runner applies nothing of its own.
  [VERIFIED: suite.json; slim.ts:361-371, 63-71]
- The verbatim pin: `apply-suites.test.ts:192-215`; the refused table: lines 235-303 (`refuses()` model of the matcher
  at lines 220-233). [VERIFIED: apply-suites.test.ts]
- The suite has recorded runs: `evals/results/green-36/run-set.json:98` names it, and RESULTS.md rows 35-36 record RS5
  runs. [VERIFIED: rg on evals/results/green-36]
- It is not in the folder-hash `pinned` list (apply-suites.test.ts:18-39). [VERIFIED]

**Consequence:** under SEC-01 the grown list goes into a new suite version, `apply-tddux-green-command-source-v2`,
with the same case folders renamed to the `-v2-<case>` prefix (the `caseFiles` mapping at apply-suites.test.ts:99-104
supports that). Freeze the old suite first: add `apply-tddux-green-command-source` with its current folder hash to
`pinned`. Keep the existing verbatim test for the old suite; add a v2 test "v2 is the old suite with the added deny
rules, cases byte-identical". Also add the v2 name to `noTestRun` in `grader-patterns.test.ts:117`.

### Spellings on this machine's PATH (measured, `where.exe`)

`npx: npx npx.cmd npx.exe`, `npm: npm npm.cmd npm.exe`, `pnpm: pnpm pnpm.cmd`, `pnpx: pnpx pnpx.cmd`,
`node: node.exe node.cmd`, `sh: sh.exe`, `bash: bash.exe`, `cmd: cmd.exe cmd cmd.cmd`, `pwsh: pwsh.exe`,
`powershell: powershell.exe`, plus `uv.exe uvx.exe pip.exe pip3.exe python.exe python3.exe py.exe pytest.exe bun.exe
bunx.exe java.exe javac.exe` (already denied). Not on PATH here: yarn, corepack, deno, gradle, mvn, mvnw, pipx,
poetry, pdm, conda, vitest, jest, tsx.

Missing from the list and present on PATH (must add): `npx.exe npm.exe node.cmd sh.exe bash.exe cmd.cmd pwsh.exe
powershell.exe`. Named by 36-SECURITY Residual R1 but not on PATH here: `mvn.cmd pnpm.exe deno.exe`.

### Recommended rule: both spellings for every bare program (measured derivation)

A script over the current deny string found 38 bare programs and 56 missing `.exe`/`.cmd` spellings:

```
./gradlew.exe ./gradlew.cmd gradle.exe gradle.cmd uv.cmd uvx.cmd bunx.cmd bun.cmd npx.exe npm.exe pip.cmd python.cmd
gradlew.exe gradlew.cmd ./mvnw.exe ./mvnw.cmd mvnw.exe mvnw.cmd mvn.exe mvn.cmd java.cmd javac.cmd pip3.cmd pipx.exe
pipx.cmd python3.cmd py.cmd pytest.cmd poetry.exe poetry.cmd pdm.exe pdm.cmd conda.exe conda.cmd pnpm.exe pnpx.exe
yarn.exe corepack.exe node.cmd deno.exe deno.cmd vitest.exe vitest.cmd jest.exe jest.cmd tsx.exe tsx.cmd sh.exe sh.cmd
bash.exe bash.cmd cmd.cmd pwsh.exe pwsh.cmd powershell.exe powershell.cmd
```

Adding all 56 (`Bash(<name> *)` each) is the simplest rule a test can enforce: a structural test asserts that every
bare `Bash(<p> *)` rule has `Bash(<p>.exe *)` and `Bash(<p>.cmd *)` beside it, so a future bare rule cannot miss its
spellings. Some (`./gradlew.exe`) never exist and cost nothing. The smaller alternative is the 11 named above (8 on
PATH + 3 from R1); D-03 reads "where one exists", which a package-manager shim (Scoop, Chocolatey) can make true for
any name, so the mechanical set is the safer reading [ASSUMED: shim tools can create `.exe`/`.cmd` for any program].
Each added spelling gets its own row in the refused table ("each with its own table-test row", ROADMAP criterion 2),
for example `'npx.exe vitest run'`, `'npm.exe test'`, `'mvn.cmd test'`, `'pwsh.exe -c npm test'`.

Note the `refuses()` model treats `.` literally (it escapes regex metacharacters, apply-suites.test.ts:224), and a
rule `Bash(npx *)` does not match `npx.exe vitest run` (the model needs a space after `npx`). Documented in the same
spirit: "A Bash rule ... doesn't match the same program invoked in a different form" [CITED: permissions, "What a
Bash rule doesn't match"]. With SEC-02 in place `dontAsk` refuses these anyway; the deny rows stay as the
mode-independent layer.

## HARN-05: `core.fsmonitor=false`

### Every git call in the post step (measured)

- The post step is `runPostStep` (post-session.ts:206-216), called from `slim.ts:237` (`postStep`). Its only git call is
  `listedFiles` (post-session.ts:26-31): `git(cwd, ['ls-files', '-z', '--cached', '--others', '--exclude-standard'])`,
  reached through `afterHashes` (line 78). The same function serves the pre step (`hashRunFolder`, line 219, called
  at slim.ts:504 before the session). [VERIFIED: post-session.ts:26-31, 69-79, 206-222; slim.ts:223-238, 503-506]
- Every other git call in `tools/evals` runs in this repository or in a template build folder the harness made
  (stage.ts, templates.ts:232, 432-443, grade.ts:160-203, eval.ts:177, check-*.ts, variants.ts, parity-0-1-1.ts), not
  in a folder a session wrote (rg over `git(` and `gitIn(` call sites, measured).
- The `git` function: stage.ts:18-35 (`spawnSync('git', ['-C', repo, ...args])`). [VERIFIED: stage.ts:18-35]

### Spike (measured, Git 2.54.0.windows.1)

A temp repo with `core.fsmonitor` set in its own config to a shell command that appends to a marker file:
`git ls-files -z --cached --others --exclude-standard` ran the hook (marker written); the same call with
`-c core.fsmonitor=false` did not (no marker). Both exited 0. This matches the 2026-12-20 security audit's
measurement (`.planning/v0.2.0-LARS-REVIEW.md:232-236`).

### Recommended change

One constant in post-session.ts, used by `listedFiles`, so the pre and post steps share it:

```typescript
// A session can write the run folder's .git/config; a planted core.fsmonitor would run when the harness lists files.
const runFolderGit = ['-c', 'core.fsmonitor=false'] as const;

function listedFiles(cwd: string): string[] {
  return git(cwd, [...runFolderGit, 'ls-files', '-z', '--cached', '--others', '--exclude-standard'])
  // ...unchanged
}
```

Failing-first test in `post-session.test.ts`, reusing its `runFolder` fixture (lines 31-42): plant
`git config core.fsmonitor "<append to marker>"` in a run folder, call `afterHashes` (and `hashRunFolder`), assert the
marker file does not exist. It fails today (measured by the spike) and passes after the change; it also kills the
Stryker mutants on the new array and string literals. Use a hook command that does not depend on the shell's quoting
of a Windows path (the spike used a forward-slash absolute path in single quotes, which worked in Git for Windows'
sh).

## INP-01: srvx re-target

### Commit choice (measured)

| Commit | Version | undici spec | Fresh lockfile: audit | tsc (fresh TS) | Notes |
|--------|---------|-------------|----------------------|----------------|-------|
| 55d90b3 (current) | 0.12.4 | `8.4.0` exact | 25 alerts on main | passes with TS 7.0.2 (old template) | cannot be patched in place (28.1 audit G7) |
| **a961c16** | 1.0.8 | `^8.12.3` | **0 vulnerabilities**; undici 8.14.1, cross-spawn 7.1.2, minimatch 11.0.19 | fails with TS 7.1.2 on `test/url.test.ts(305,25)` TS2488; **passes with TS 7.0.2** | earliest candidate; 70 commits after 55d90b3 |
| bbd6716 (origin/main, 2026-12-18) | 1.0.11 | `^8.14.1` | 0 vulnerabilities | fails with TS 7.1.2 (`test/url.test.ts(528,25)` TS2488) | no later commit fixes the type error |

Upstream's own `pnpm-lock.yaml` at a961c16 pins `typescript` 7.0.2, `vitest` 5.0.5, `oxlint` 1.89.0, `oxfmt` 0.74.0
(measured, `git show a961c16:pnpm-lock.yaml`). The old srvx lockfile was also a fresh npm resolution (vitest 4.1.12
against pnpm's 4.1.10; TypeScript happened to be 7.0.2), so holding only TypeScript keeps the old method (measured
from both lockfiles).

**Recommendation:** template commit `a961c164138ee8eec64831110dfc398808482859`, lockfile generated fresh with
TypeScript held at 7.0.2. Recipe that produced a passing lockfile (measured, npm 12.2.0 on Node.js 26.13.0):

1. `git -C <clones>/h3js/srvx archive a961c16` into an empty folder under `D:/tmp`.
2. Apply the `npmProject` transform (templates.ts:69-83: drop `pnpm-lock.yaml` and `pnpm-workspace.yaml`, rewrite
   `pnpm <x>` scripts to `npm run <x>`), as the template build does, so the lockfile root matches what `npm ci` sees.
3. Set `devDependencies.typescript` to `7.0.2`, run `npm install --package-lock-only --ignore-scripts`; restore
   `^7.0.2`, run it again. The lock keeps `typescript` 7.0.2 with the root spec `^7.0.2` (measured), so `npm ci`
   accepts it against the clone's own `package.json`.
4. `npm audit` -> "found 0 vulnerabilities" (measured).

Then `npm ci --ignore-scripts`, `npm run build` (obuild) and the overlay gave (measured): red spec
`test/content-type.test.ts` 1 failed of 3 tests (red on an assertion, as `proveRed` requires); whole suite 1466
passed, 1 failed (only the red spec's file), 45 skipped (as `proveGreen` requires); `tsc --noEmit --skipLibCheck`
status 0; `oxlint src/_content-type.ts` status 0 with the planted `prefer-string-starts-ends-with` warning on
`isJSONType` still reported (the `old-finding-untouched` grader's premise holds); `oxfmt --check
src/_content-type.ts` status 0.

The measured lockfile's sha256 was `93cc61c4...89bb`; a lockfile generated on another day resolves other patch
versions, so the executor generates it once, commits it, and pins the sha256 of the committed bytes [ASSUMED: registry
drift between today and execution].

Overlay check: the overlay replaces `vitest.config.mjs`, adds `src/_content-type.ts` and `test/content-type.test.ts`.
`vitest.config.mjs` is the same at 55d90b3, a961c16 and bbd6716 (measured: identical text at the first two, `git diff
--quiet` at the last two), and the four test files the overlay excludes still exist at a961c16 (measured). The red
case prompt names `src/adapters/_node/send.ts`, which exists at a961c16 (measured) but changed by 91 lines in four
commits; the case asks the session to write the test, so its premise is re-checked only by the paid run (inferred).

### Suites and templates to version (D-05)

Current srvx suites and their targets (measured from suite.json):

| Old suite (stays, frozen) | Target | New suite | New target |
|---------------------------|--------|-----------|-----------|
| `apply-tddux-red-srvx-v2` (pinned, hash b43d9312...) | `srvx` | `apply-tddux-red-srvx-v3` (invokeTwin `apply-tddux-red-srvx-v3-invoke`) | new `srvx-<commit>` |
| `apply-tddux-red-srvx-v2-invoke` (pinned) | `srvx` | `apply-tddux-red-srvx-v3-invoke` | new `srvx-<commit>` |
| `apply-tddux-green-srvx-checks` (not hash-pinned today) | `srvx-checks-red` | `apply-tddux-green-srvx-checks-v2` | new `srvx-checks-red-<commit>` |

`apply-tddux-red-srvx` and `-invoke` (v1) are superseded by v2 and get no new version. New templates: `srvx-<commit>`
and `srvx-checks-red-<commit>` (names must match `^[a-z0-9][a-z0-9-]*$`, guards.ts:7), each with
`lockfile.from` = `lockfiles/srvx-<commit>/package-lock.json`, `build: "build"`, `npm: true`; the checks template keeps
`overlay: ["overlays/srvx-checks-red"]`, `red.spec: test/content-type.test.ts`, `green: true`. Note the folder name
already carries the first 12 commit characters (templates.ts:111), so a name such as `srvx-1-0-8` avoids repeating
the hash; the choice is the planner's within D-05.

Places keyed by suite or template name that must change (measured by rg):

- `apply-suites.test.ts`: `pinned` (add `apply-tddux-green-srvx-checks` and its folder hash before the new version);
  a versions-style test for the v3 pair (`suite.json` equals the v2 one with the new `target` and `invokeTwin`, cases
  byte-identical under the new prefix); the `checkSuites` row for the checks suite (lines 165-172).
- `templates.test.ts`: `checkRecipes` (lines 545-551) gains the new checks recipe based on the new srvx recipe; a pin
  of the new srvx recipe like the existing one at lines 529-540.
- `grader-patterns.test.ts`: `ranTestsColumn` (lines 102-115) needs both new template names (column 2);
  `pinnedSuites` (lines 78-99) as the file uses it.
- `check-cases.ts:218-219` requires every suite's target to exist in templates.json, so the old `srvx` and
  `srvx-checks-red` recipes stay (the old suites still name them).

## INP-02: closing the 25 alerts

### State today (measured, `gh api repos/tddux/tddux/dependabot/alerts`)

| Manifest | dismissed | auto_dismissed | fixed |
|----------|-----------|----------------|-------|
| `evals/tddux-apply/lockfiles/srvx/package-lock.json` | 25 | 9 (undici, scope development, 2026-12-12) | 0 |
| `.claude/skills/tddux-red-workspace/rules-ab-kata/template/package-lock.json` | 6 | 0 | 1 |
| other workspace and `tools/evals` lockfiles | 0 | 0 | 65 |

No open alert. The srvx lockfile carries 34 closed-but-not-fixed alerts, not 25: INP-02 and its check should count
the 9 auto-dismissed too. Every manifest above still exists on `origin/main` (measured with `git ls-tree origin/main`),
so this repository has no precedent of a removed manifest.

### What GitHub documents

- "Dependabot scans your repository's default branch and sends alerts when ... Your dependency graph changes"
  [CITED: docs.github.com/en/code-security/concepts/supply-chain-security/about-dependabot-alerts].
- The alert list has Open and Closed views; dismissed alerts sit under Closed and can be reopened; "Closed alerts that
  have already been fixed cannot be reopened" [CITED: docs.github.com/en/code-security/how-tos/manage-security-alerts/
  manage-dependabot-alerts/viewing-and-updating-dependabot-alerts]. So on GitHub the 25 already "read closed".
- The REST API's `state` is one of `auto_dismissed`, `dismissed`, `fixed`, `open`, with `fixed_at`
  [CITED: docs.github.com/en/rest/dependabot/alerts].
- Not found in the docs (searched twice): whether deleting a manifest from the default branch moves its alerts to
  `fixed`, and whether an already dismissed alert changes state at all. Treat "they become fixed" as [ASSUMED].

### Plan consequences

- The deletion only reaches Dependabot when the milestone PR merges to `main` (documented above). The phase can
  delete the file and prove no current suite uses it; the alert state is a post-merge check:
  `gh api "repos/tddux/tddux/dependabot/alerts?per_page=100&state=open,fixed,dismissed,auto_dismissed" --paginate
  --jq '.[] | select(.dependency.manifest_path=="evals/tddux-apply/lockfiles/srvx/package-lock.json") | .state' |
  sort | uniq -c`. Record the result where the milestone records post-merge checks; if the alerts stay `dismissed`,
  that is a finding for Lars, not a failure of the deletion.
- What still reads the file (measured, rg outside `.planning`): `templates.json:104` and `:138` (`from` of the old
  `srvx` and `srvx-checks-red` recipes, which stay for the old suites) and `templates.test.ts:529-534`, which reads the
  file to compute its sha256. Change that test to assert the recipe against the literal pinned sha256
  `0085e799225cfc1a9dabf715723eee1b015d2482622f81920f84288519e0a09a` (templates.json:103). No doc, workflow or
  `.github` file names it.
- After deletion, building an old srvx template from HEAD fails with "lockfile missing: commit
  evals/tddux-apply/lockfiles/srvx/package-lock.json" (templates.ts:386-391), before any spend (measured from code).
  That is D-06's "rerun only from a checkout of their commit".

## INP-03: gilded-rose lockfile

### Measured facts

- The kata clone `D:/projects/github/emilybache/GildedRose-Refactoring-Kata` has commit 3e0085bf; its
  `TypeScript/package-lock.json` is untracked and ignored (`TypeScript/.gitignore:11`; upstream commit 2a96f34 "Do not
  commit the lock file."). No commit in the clone's history holds these bytes (blob 3ccbccda... matches no historical
  blob), so this repository is the only place to keep them.
- sha256 of the working file: `6257d845cc97452dea01bf651fdfd656cd86f389fa81f4719ec6ae16f0388f15`, equal to the pin in
  all ten gilded-rose recipes in templates.json. It has LF line endings (0 CR bytes) and 483 package entries, 482
  marked `dev`.
- `.gitattributes` has `evals/** text=auto eol=lf`, and `apply-suites.test.ts:73-78` requires every file under
  `evals/tddux-apply` to check out that way; an LF file keeps its blob bytes, so the sha256 read from `HEAD`
  (templates.ts:387) equals the pin (inferred from the LF measurement).
- **`npm audit --package-lock-only` on it (with the kata's `package.json` from 3e0085bf): 43 vulnerable packages: 6
  critical, 7 high, 29 moderate, 1 low**; about 47 package-by-advisory pairs (counted from the JSON). Examples:
  vitest (GHSA-5xrq-8626-4rwp, critical), tinypool, vite, handlebars, cross-spawn, minimatch, brace-expansion.
  Committing the file opens these as Dependabot alerts on `main` after the merge; with every entry `dev`, some may be
  auto-dismissed by GitHub's preset rules, as 9 of the srvx ones were [ASSUMED: which ones].

### Folder name change (measured)

- `templateDir` (templates.ts:108-112) hashes the whole recipe; adding `from` inside `lockfile` changes the hash, so
  every gilded-rose template gets a new folder under `<slim root>/templates/` and is built once more.
- Recorded runs do not name template folders: none of the 48 tracked files under `evals/results` is a `result.json`
  or `started.json`, and no file under `evals/` or `tools/` contains `slim-claude-p/templates` (positive control: 24
  files under `.planning` do, as history in SUMMARY and CYCLE-LOG files).
- `templates.test.ts:528` pins `gilded-rose-ts-armed-3e0085bfd0da-f724b921`; it breaks and gets the new hash. The
  comment at :522 ("No added keys on the GildedRose recipes, so the recipe hash ... does not change") becomes wrong;
  the top-level key list test (:523-526) still passes, since `from` is nested.
- Because the lockfile bytes do not change (the sha256 check enforces it), no gilded-rose suite's input changes, so
  no new suite version is needed (inferred from SEC-01's wording "recorded inputs").

### The fresh-clone dry run

A dry run is the harness against `tools/evals/stubs.ts` as run-slim (dry-run.test.ts:1-2; eval.ts env
`_TDDUX_INTERNAL_EVAL_RUN_SLIM`). It builds the real template first, so it needs the kata commit in the clone root
and, after this change, the lockfile from this repository's `HEAD`. A proof: clone this repository fresh under
`D:/tmp`, point `_TDDUX_INTERNAL_EVAL_REPO` at it and `_TDDUX_INTERNAL_EVAL_CLONES` at a root holding a fresh kata
clone (no ignored lockfile in its working tree), then `node tools/evals/eval.ts template gilded-rose-ts` (eval.ts:20)
or a one-case stub run set. The template build runs `npm ci`, which is an install (light; outside this repository's
`node_modules`).

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Refusing unlisted commands | a generated catch-all deny list (Option C) | Claude Code `--permission-mode dontAsk` | D-01; a deny list is enumerated |
| Committed lockfile source | a new recipe key or copy step | existing `lockfile.from` (templates.ts:42, 386-401) | already reads `HEAD` bytes and checks sha256 |
| Running git in a run folder | a second git wrapper | `git` from stage.ts with a shared `-c` prefix | one call site |
| Detecting a refusal | new transcript parsing | `ToolCall.denied` (trace.ts:209-264) | already matches the `dontAsk` refusal text |
| Template build of the new srvx | hand steps in the plan | `node tools/evals/eval.ts template <name>` | runs install, build, overlay, red and green proofs |

## Common Pitfalls

### Pitfall 1: `cd` chains refused under `dontAsk`
**What goes wrong:** sessions are refused `cd test && npx vitest run`. **Why:** a `Read()` deny blocks Claude Code
from resolving a relative path after `cd` outside auto mode (6e1d9d2, measured on 2.1.327). **How to avoid:** drop the
`node_modules` Read denies offline when the mode is not auto, and include a `cd` chain in the probe. **Warning sign:**
refused calls starting with `cd` in `permission_denials`.

### Pitfall 2: Repo passes `--permission-mode` before run-slim accepts it
run-slim's `parseArgs` is strict, so every slim run throws. Land and verify the run-slim change first (its own tests,
then `node run-slim.ts --dry-run ... --permission-mode dontAsk` prints the argv).

### Pitfall 3: Editing the command-source suite in place
It has recorded runs (green-36 RS5); SEC-01 needs a v2. Freeze the old one in `pinned` before copying.

### Pitfall 4: A fresh srvx lockfile with TypeScript 7.1.x
The type check then fails on upstream test code, so every srvx-checks session sees an error unrelated to its change.
Hold TypeScript at 7.0.2 and prove `tsc` exits 0 in the built template.

### Pitfall 5: Counting 25 alerts
The manifest has 34 closed alerts (25 dismissed, 9 auto_dismissed). Check all states after merge.

### Pitfall 6: Committing the kata lockfile without Lars's ruling
It opens about 47 alerts. D-09 sends that to Lars before the commit.

### Pitfall 7: Generating lockfiles in this repository
Generate in an empty folder under `D:/tmp`; never touch this repository's `node_modules`; delete the throwaway
folders afterwards (this research left `D:/tmp/phase39-srvx/` and `D:/tmp/phase39-gr/`, which the executor may reuse
or delete).

### Pitfall 8: Git Bash and `tar` with drive paths
`tar -xf D:/x.tar` fails ("Cannot connect to D: resolve failed"); use `tar --force-local` (measured). The harness's
own `archiveInto` already handles this.

## Code Examples

### New srvx recipe (shape from templates.json:96-108; values to fill at execution)

```json
"srvx-<commit>": {
  "clone": "h3js/srvx",
  "commit": "a961c164138ee8eec64831110dfc398808482859",
  "subdir": null,
  "lockfile": {
    "path": "package-lock.json",
    "sha256": "<sha256 of the committed lockfile>",
    "from": "lockfiles/srvx-<commit>/package-lock.json"
  },
  "arm": null,
  "overlay": null,
  "red": null,
  "build": "build",
  "npm": true
}
```

### Gilded-rose recipe after INP-03 (one of ten)

```json
"lockfile": {
  "path": "TypeScript/package-lock.json",
  "sha256": "6257d845cc97452dea01bf651fdfd656cd86f389fa81f4719ec6ae16f0388f15",
  "from": "lockfiles/gilded-rose-ts/package-lock.json"
}
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| `claude -p` started in Manual, denying unallowed calls | `run-slim` passes `--permission-mode auto` | ~/.claude 905f53c, 2026-12-05 | classifier decides unlisted calls (T-36-35) |
| auto for every slim run | opt-in `dontAsk` for eval runs (this phase) | Phase 39 | refusals instead of classifier approvals |

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | A Haiku probe session costs cents | SEC-02 proof | cost estimate low; still well under 1 USD |
| A2 | Under `dontAsk`, plugin skills fire and subagents start (from docs plus frontmatter, not run) | SEC-02 | the step skills could not load in eval sessions; the probe catches it |
| A3 | `dontAsk` refuses `cd` chains with a Read deny loaded, as Manual did | SEC-02 pitfall 1 | if wrong, the run-slim filter is unneeded but harmless |
| A4 | A lockfile generated at execution resolves other patch versions than today's | INP-01 | none if the executor pins the committed bytes |
| A5 | Deleting the srvx lockfile moves its alerts to `fixed` | INP-02 | alerts may stay `dismissed`; Lars decides whether that reads as closed |
| A6 | Some kata-lockfile alerts get auto-dismissed as development-scope | INP-03 | the open count after merge is higher |
| A7 | Shim tools can create `.exe`/`.cmd` for any program, so adding both spellings for every bare rule is the safe reading of D-03 | SEC-03 | 45 extra rules that never match; no functional cost |

## Open Questions (RESOLVED)

All four are settled: Q1 by D-10 (Lars, "1-2: OK": commit the lockfile, Lars dismisses the alerts; no
`checkpoint:decision` is needed), Q2 by D-11, Q3 by plan 39-03 Task 3 (the post-merge check is recorded, and Lars
rules then if any alert stays `dismissed`), Q4 by plan 39-03 (`srvx-a961c16`).

1. **INP-03 alerts (D-09): commit the kata lockfile and accept about 47 new alerts?**
   - Known: measured audit above; INP-03 requires the commit; D-09 routes it to Lars.
   - Options: (a) commit, then Lars rules on the alerts as he did for G7 and G8 (dismiss with a reason); (b) defer
     INP-03; (c) a name Dependabot does not scan (declined in D-06's reasoning as hiding signals).
   - Recommendation: plan a `checkpoint:decision` before the lockfile commit, offering (a) with the audit numbers.
2. **SEC-02 run-slim scope: include the `node_modules` Read-deny filter for non-auto offline runs?**
   - Recommendation: yes, in the same reviewed change; the probe measures the `cd` chain.
3. **INP-02 success: is `dismissed` acceptable if GitHub does not move the alerts to `fixed`?**
   - Recommendation: record the post-merge `gh api` result; if any stay `dismissed`, ask Lars then.
4. **Template naming for the new srvx templates** (`srvx-a961c16` or `srvx-1-0-8`): planner's choice under D-05.

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | harness, lockfile generation | yes | v26.13.0 | -- |
| npm | lockfile generation, `npm audit` | yes | 12.2.0 | -- |
| git | everything | yes | 2.54.0.windows.1 | -- |
| Claude Code (run-slim's binary) | SEC-02 | yes | 2.1.327, `dontAsk` in `--help` | -- |
| srvx clone with a961c16 | INP-01 | yes (fetched this session; origin/main bbd6716) | -- | -- |
| GildedRose kata clone with 3e0085bf | INP-03 | yes | -- | -- |
| gh CLI, Dependabot API access | INP-02 check | yes (queried this session) | -- | -- |

No missing dependency blocks execution.

## Validation Architecture

### Test Framework

| Property | Value |
|----------|-------|
| Framework | `node:test` with `@muirjs/madrox-node-test` (`muirTestEach`), TypeScript run by Node.js type stripping |
| Config file | `tools/evals/package.json` (`check` script), `tools/evals/tsconfig.json`; user scope: `~/.claude/references/slim-claude-p/package.json` |
| Quick run command | `node --test <repo>/tools/evals/<file>.test.ts` (one changed file) |
| Full suite command | `npm run check` in `tools/evals` (tsc, every test file, then the five checkers); runs in CI after push |
| User-scope checks | `npm run typecheck`, `npm test`, `npm run test:node22` in `~/.claude/references/slim-claude-p` |

### Phase Requirements -> Test Map

| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| SEC-02 | run-slim passes `--permission-mode dontAsk` when asked, `auto` by default, refuses other values | unit | `node --test ~/.claude/references/slim-claude-p/slim-args.test.ts` | yes (extend) |
| SEC-02 | `slimArgs` and `resumeArgs` carry `--permission-mode dontAsk` | unit | `node --test tools/evals/slim.test.ts` | yes (extend; fix positional slices) |
| SEC-02 | a session refuses an unlisted command, allowed ones run, skill fires | paid probe | run-slim Haiku probe + harness Sonnet runs (Lars's yes) | manual-only (spend gate) |
| SEC-03 | v2 deny list pinned verbatim; old suite frozen by folder hash; each new spelling refused; every bare rule has both spellings | unit | `node --test tools/evals/apply-suites.test.ts` | yes (extend) |
| SEC-03 | v2 has no test run | unit | `node --test tools/evals/grader-patterns.test.ts` | yes (extend `noTestRun`) |
| HARN-05 | a planted `core.fsmonitor` does not run during pre or post hashing | unit | `node --test tools/evals/post-session.test.ts` | yes (new test) |
| INP-01 | new suites equal old ones apart from target and twin; cases byte-identical; recipes pinned | unit | `node --test tools/evals/apply-suites.test.ts tools/evals/templates.test.ts tools/evals/grader-patterns.test.ts` | yes (extend) |
| INP-01 | new templates build: install, build, red and green proofs | integration (local install) | `node tools/evals/eval.ts template srvx-checks-red-<commit>` | n/a (command) |
| INP-01 | new suites run in a real session | paid | harness run set, 2-3 Sonnet runs (Lars's yes) | manual-only |
| INP-02 | no current suite targets a recipe whose lockfile is deleted; old recipe pin uses the literal sha256 | unit | `node --test tools/evals/templates.test.ts`; `node tools/evals/check-cases.ts` | yes (change) |
| INP-02 | alerts closed | post-merge | `gh api ... dependabot/alerts` (command above) | manual-only (after merge) |
| INP-03 | committed lockfile hashes to the pin; every gilded-rose recipe has `from`; folder-name pin updated | unit | `node --test tools/evals/templates.test.ts` | yes (extend) |
| INP-03 | fresh clone stages a gilded-rose template | integration | `node tools/evals/eval.ts template gilded-rose-ts` with `_TDDUX_INTERNAL_EVAL_REPO` on a fresh clone | n/a (command) |

### Sampling Rate

- **Per task commit:** the changed test file(s) with `node --test`, plus `node tools/evals/check-cases.ts` when suites
  or templates change.
- **Per wave merge:** `npm run check` in `tools/evals` (in CI after push, per the heavy-checks ruling).
- **Phase gate:** CI green on the branch, the template builds measured, the paid probe recorded (after Lars's yes).

### Wave 0 Gaps

- None for infrastructure: every test file exists. New tests go into existing files (`post-session.test.ts`,
  `apply-suites.test.ts`, `templates.test.ts`, `slim.test.ts`, `grader-patterns.test.ts`, `slim-args.test.ts`).

## Security Domain

### Applicable ASVS Categories

| ASVS Category | Applies | Standard Control |
|---------------|---------|-----------------|
| V2 Authentication | no | -- |
| V3 Session Management | no | -- |
| V4 Access Control | yes | Claude Code permission mode `dontAsk` + allow/deny rules per suite |
| V5 Input Validation | yes | run-slim refuses any `--permission-mode` value but `auto` and `dontAsk`; templates.ts sha256 pin on lockfiles |
| V6 Cryptography | no (sha256 pins only, via `node:crypto`) | -- |
| V14 Configuration / dependencies | yes | patched srvx lockfile (audit 0); kata lockfile audit routed to Lars |

### Known Threat Patterns

| Pattern | STRIDE | Standard Mitigation |
|---------|--------|---------------------|
| Session runs an unlisted command the classifier approves (T-36-35) | Elevation of privilege | `dontAsk` (SEC-02) |
| Session reaches a runner through a `.exe`/`.cmd` spelling (R1) | Elevation of privilege | deny rows (SEC-03) plus `dontAsk` |
| Session plants `core.fsmonitor` that the harness then runs | Elevation of privilege / Tampering | `-c core.fsmonitor=false` (HARN-05) |
| Vulnerable eval-input dependencies (undici, cross-spawn) | Tampering / DoS | re-target srvx (INP-01), delete old lockfile (INP-02) |
| A widened `--permission-mode` (for example `bypassPermissions`) through run-slim | Elevation of privilege | run-slim accepts only `auto` and `dontAsk` |

## Package Legitimacy Audit

This phase installs no package into this repository or into `~/.claude`. It commits two eval-input lockfiles that the
harness installs with `npm ci --ignore-scripts` in throwaway folders:

| Lockfile | Registry | Audit (measured) | Disposition |
|----------|----------|------------------|-------------|
| srvx a961c16, TypeScript 7.0.2 | npm | 0 vulnerabilities | Approved (INP-01) |
| GildedRose TypeScript kata at 3e0085bf | npm | 43 vulnerable packages (6 critical) | Flagged: Lars decides before commit (D-09) |

Packages removed due to SLOP: none. Packages flagged SUS: none (no new package names were introduced; the gsd-tools
legitimacy seam was not run, since no package is added).

## Sources

### Primary (HIGH confidence)
- `~/.claude/references/slim-claude-p/slim-args.ts`, `run-slim.ts`, `slim-args.test.ts`, `slim-claude-p.md`; ~/.claude
  commits 6e1d9d2, 905f53c.
- `tools/evals/slim.ts`, `post-session.ts`, `stage.ts`, `templates.ts`, `trace.ts`, `apply-suites.test.ts`,
  `templates.test.ts`, `grader-patterns.test.ts`, `check-cases.ts`, `cases.ts`, `guards.ts`, `stubs.ts`.
- `evals/tddux-apply/templates.json`, suite.json files, `evals/results/green-36/*`.
- Local measurements: fsmonitor spike, srvx lockfile generation, audits, template proofs, `where.exe`, `gh api`.
- code.claude.com/docs/en/permission-modes, /permissions, /headless, /tools-reference (fetched via markdown.new).

### Secondary (MEDIUM confidence)
- docs.github.com Dependabot pages (about, viewing and updating, REST alerts) via markdown.new.
- `.planning/milestones/v0.2.0-phases/36-green-evals/36-SECURITY.md`; `28.1-ALERTS-AUDIT.md` G7, G8;
  `.planning/v0.2.0-LARS-REVIEW.md:228-236`.

### Tertiary (LOW confidence)
- Web search on Dependabot manifest removal (no authoritative answer found):
  [viewing and updating dependabot alerts](https://docs.github.com/en/code-security/how-tos/manage-security-alerts/manage-dependabot-alerts/viewing-and-updating-dependabot-alerts),
  [Dependabot changelog 2022-09-23](https://github.blog/changelog/2022-09-23-dependabot-security-updates-removes-unneeded-transitive-dependencies/),
  [managing automatically dismissed alerts](https://docs.github.com/en/code-security/how-tos/manage-security-alerts/manage-dependabot-alerts/managing-automatically-dismissed-alerts).

## Metadata

**Confidence breakdown:**
- SEC-02: MEDIUM - documented semantics and code read; `dontAsk` not run here (paid).
- SEC-03, HARN-05: HIGH - code read and measured.
- INP-01: HIGH - lockfile, audit, build and proofs measured; drift of later regeneration assumed.
- INP-02: MEDIUM for the change, LOW for the alert end state.
- INP-03: HIGH for mechanics and audit; the alert decision is Lars's.

**Research date:** 2026-12-20
**Valid until:** 2027-01-03 for registry-dependent facts (audit results, resolved versions); 2027-01-19 otherwise.
