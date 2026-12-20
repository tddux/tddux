# Phase 29: Split decision - Research

**Researched:** 2026-12-13
**Domain:** routing measurement of packaged skill variants with the repository's `tools/evals` harness
(`claude plugin eval` backend, stubs dry run, heavy-lock parts)
**Confidence:** HIGH for the harness facts (read from source this session); MEDIUM for the cost and wall-clock
estimates (measured from local, uncommitted run folders); LOW only where marked `[ASSUMED]`

## Summary

Almost everything this phase needs already exists in `tools/evals`. A run set (`run-set.json`) names cells of
`{arm, ref, models, suites}`; `eval.ts run` stages each cell's ref with `git archive` (`stage.ts`), copies every
committed plugin-eval case beside it, starts one `claude plugin eval` per arm x model x case x run, copies the
CLI's trace into the run folder and writes `result.json` only after checking the model from the CLI's own
`system/init` and `modelUsage` lines. Pointing `_TDDUX_INTERNAL_EVAL_CLAUDE` at `tools/evals/stubs.ts` turns the
same command into a free dry run. The existing suites already grade "did skill X fire" with `tool_used` graders on
`Skill`, and `tools/evals/port-cases.ts` plus its byte-for-byte test is the drift-check pattern for generated suites.

Three gaps need new code. (1) The D-10 primary metric, "the first Skill call names the expected owner", cannot be
graded by `claude plugin eval`: a `tool_used` grader only counts matching calls between `min` and `max`. The first
call must be read from the copied trace (`raw/trace-with.jsonl`) with the existing `traceEvidence()` /
`toolCalls()` readers, which keep call order. (2) `check-skills.ts` measures only the hard-coded shipped skills, so a
variant check that measures every `skills/*/SKILL.md` description of a staged variant (reusing `skillDescription()`)
and checks sibling names is needed. (3) A run-set `ref` must be a full 40-hex commit, not a branch name, so the run
set pins each variant branch's tip SHA.

The biggest planning risks are not code: the shipped `tddux-red` and `tddux-refactor` descriptions are 1,507 and
1,510 characters against the 1,536 cap and the variants must add `tddux-green` (and, for `tddux-red`, the
`tddux-coach` name it lacks today); the dry run must never write into the real run-set folder (stub `result.json`
files would mark paid runs as done); running `aggregate` between paid parts writes `recheck.json`, which makes the
next `run` start extra Opus runs beyond the count Lars approved; and the paid run is large (720 runs with the
baseline arm, indicatively 62 to 127 USD and about 110 booked minutes, so four or more heavy-lock parts).

**Primary recommendation:** build three small `tools/evals` modules (case generator with drift test, variant check,
first-Skill results reader), commit four suite pairs (`routing-green-<arm>` plus `routing-green-<arm>-ws`), cut the
three variant branches in throwaway worktrees, pin all four SHAs in `evals/results/split-29/run-set.json`, dry-run a
copy of that run set in a scratch folder with the stubs, and stop at a `Blocked on Lars` gate with the exact count
and a cost range before any metered command.

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions

(Copied verbatim from `29-CONTEXT.md` `<decisions>`.)

All decisions below were auto-selected (`--auto --analyze`); the trade-offs are in `29-DISCUSSION-LOG.md`. No question
here sits in the trap quadrant that the books could settle: packaging and measurement are not what the `.oracle/`
sources cover (SUMMARY Q1, "books settle one green authority, not packaging").

#### Variant refs
- **D-01:** Each variant is a local branch `spike/v0.1.2-<variant>` cut from `gsd/v0.1.2`, holding one commit that
  edits `plugins/tddux/` for that variant; the run set names the branch tip as the cell's `ref`, so `stage.ts` stages
  it by `git archive` like any other ref. Variant branches are not pushed and not merged. -- **Reversibility:**
  reversible
- **D-02:** Variant slugs: `green-consults-tpp` (A1 descriptions, `tddux-green` added), `tpp-consult-only`
  (`tddux-green` added, `tddux-tpp` gets `user-invocable: false`), `full-fold` (`tddux-tpp` folder renamed
  `tddux-green`, TPP procedure inside it). The baseline arm is the `gsd/v0.1.2` tip (shipped 0.1.1 skill text). A
  fourth variant `extend-tpp` was considered and dropped (see "Settled after discussion").
- **D-03:** Variant bodies are the minimum that lets a fired skill behave plausibly: the new `tddux-green` body is a
  short placeholder that names the green step, the Core Value and, under the separate variants, "load `tddux-tpp` for
  the transformation"; the fold variant reuses `tddux-tpp`'s body. Bodies do not affect which skill fires; the
  measurement is the description and the `user-invocable` field.

#### Descriptions
- **D-04:** Descriptions are drafted against the blended Core Value and KIND-01 (2026-12-13: the move follows
  confidence; TPP ranks the moves that make the code handle more cases). The generic "make a failing test pass" claim sits with the green owner in every
  variant except the baseline (SPLIT-03 preview). Each description names its sibling skills in its exclusions and fits
  1,536 characters by `tools/evals/check-skills.ts`.
- **D-05:** Description drafts go through `/lars-review-agent-instructions` (behaviour and writing reviewers) before the
  dry run, per the agent/skill-instruction review rule. Review findings that would change triggering are fixed before
  the paid run; wording polish can wait for Phase 31.

#### Case set
- **D-06:** Cases live in `evals/tddux/` as one plugin-eval suite per variant, `routing-green-<variant>/`, generated
  from one source list (case id, prompt, expected owner per variant) so the prompts are byte-identical across suites
  and only the `skill-fired` / `sibling-quiet` graders differ. The generator and a drift check live in `tools/evals`
  with tests; the committed suites are its output. -- **Reversibility:** reversible
- **D-07:** Case groups: generic make-pass (at least 2), TPP-named (at least 2), one per KIND-02 green kind (11), and a
  scaffolded twin of each (the same ask phrased against a named file in a small template repo). Prompts are short human
  requests (house rule for evals: short prompts, no state claims that lead the router).
- **D-08:** Expected owner per case per variant: generic and kind cases expect the green owner (`tddux-green`, or
  `tddux-tpp` in the baseline); TPP-named cases expect `tddux-tpp` under the two separate variants (A1), `tddux-green`
  under `full-fold`. Under `tpp-consult-only`, a TPP-named case passing through `tddux-green` first is recorded as such,
  not failed outright -- it is the measurement A1 depends on.

#### Run set and grading
- **D-09:** k = 3 runs per case per model; models Opus 5.5 and Sonnet 5.5, each run's model confirmed from the CLI's
  own `system/init` and `modelUsage`. Pass@3 and Pass^3 per variant x model, overall and per case group (generic,
  TPP-named, kinds, twins).
- **D-10:** Primary metric: the first Skill tool call names the expected owner. Secondary: any sibling also fired
  (recorded, shown, not a pass condition). A run with no Skill call is recorded as `none`.
- **D-11:** The cost estimate uses the measured mean `total_cost_usd` per run of the most recent committed
  trigger-suite results on each model, times the run count, shown as a range (mean to max) per model.
- **D-12:** Paid runs go in heavy-lock parts of at most 30 minutes (`/lars-shared-machine`); the run set is resumable
  (`run-set.ts` set-aside and resume), so a stopped part restarts only its unfinished runs.

#### Decision record
- **D-13:** The record is `29-DECISION.md` in the phase folder: results table, chosen variant, evidence, flip rule,
  command decision, A1 outcome, release label, and Lars's ruling verbatim and dated. PROJECT.md Key Decisions gets one
  row pointing at it. Claude recommends; Lars decides.

### Claude's Discretion
- Exact prompt wording per case, the twin template repo, generator internals, and table layout of the results.

### Settled after discussion
- No fourth variant: Claude withdrew the `extend-tpp` recommendation once the Core Value was blended across the oracle
  authorities (green is wider than TPP), and Lars declined it (2026-12-13, "1: OK"). The spike keeps three variants.
- Descriptions follow the blended Core Value (PROJECT.md, 2026-12-13), not the earlier Martin-only text; D-04's
  reference to KIND-01 means its blended wording.

### Deferred Ideas (OUT OF SCOPE)
- Transformations with all tests green, and choosing the next test by priority -- later milestones (Lars 2026-12-13).
- Reusing the prose-graded `routing` suite for the green owner -- Phase 31/36 once the owner exists.

### Out of scope (from SPEC.md)
- Writing the green owner's body, done checks, kinds or preparatory route -- Phases 31-34
- Changing `plugins/tddux/` on the milestone branch -- the variants live on their own refs (Phase 31 applies the winner)
- Routing gate changes (GATE-*) -- Phase 30
- The release label as a criterion for or against a variant -- Lars's 0.2.0 ruling
- Doing or apply suites (does the green work) -- EVAL-01, Phase 36
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| SPLIT-01 | Trigger-split spike: at least three packaged variants on a green-ask case set (generic, TPP-named, each kind, scaffolded twins), skill-fired on Opus 5.5 and Sonnet 5.5; metered run waits for Lars | Harness facts (run set, stage, stubs, plugin-eval, trace), variant staging and validation probe, case generator pattern, first-Skill reader design, cost and parts estimate |
| SPLIT-02 | Decision recorded with evidence, flip rule, command decision, release label | Decision-record fields (D-13), results-table metrics, gate structure (Claude recommends, Lars rules) |
| R1 | Variant refs stage by `git archive`; `claude plugin validate --strict` passes; `plugins/tddux` unchanged on `gsd/v0.1.2` | `stage.ts` facts; validator probe of both variant shapes (exit 0); phase-start SHA `beda28fc769eed681f76ec7d76b863ce94151be3`, plugin tree `2116d0d74ec3e4bbe1c7b90d0a68211db59dcd56` |
| R2 | Every variant description <= 1,536 chars and names its siblings | Measured lengths; `skillDescription()` reuse; sibling-name word-boundary rule; headroom pitfall |
| R3 | Case set: >= 2 generic, >= 2 TPP-named, 11 kinds, twins, expected owner per variant; ASCII and email scans | `cases.ts` naming rules, `check-cases.ts` hygiene and fixture rules, scaffold pattern |
| R4 | Stubs dry run end to end; exact count and cost under `Blocked on Lars` | Stub selection env, dry-run isolation pitfall, count formula, cost table |
| R5 | Metered skill-fired run after Lars's yes; fired skill per run from CLI records; Pass@3/Pass^3 | Parts procedure, recheck pitfall, first-Skill reader, `crosscheck` |
| R6 | Decision record with five fields and Lars's verbatim dated ruling | D-13, PROJECT.md Key Decisions table location (line 267) |
</phase_requirements>

## Project Constraints (from CLAUDE.md and AGENTS.md)

- ASCII only in every committed file; the banned-words table in `~/.claude/CLAUDE.md` applies to all prose and code
  comments. Name new modules for what they do; no catch-all utility file.
- The only email anywhere is `larsbrinknielsen@gmail.com`; `git config user.email` is that address (verified this
  session). Variant commits on local branches are commits too.
- Stage files by name; commit with `git commit -F <file>` for multi-line messages; check `git log --oneline -1`.
- Multi-line content goes through the Write tool, never heredoc, `sed -i` or inline-node file writes (a session hook
  enforces this; it fired twice during this research).
- `npm` is the package manager; TypeScript scripts in erasable syntax run directly by Node.js; blank lines around
  control flow; braces always; lowerCamelCase constants.
- Search with `rg`/Grep, never `grep`; never read `node_modules` or `.oracle/`.
- Metered runs (`claude plugin eval` against a real model, `claude -p`) need Lars's explicit yes to the exact count
  and cost; preparation is pre-approved ("1-5: OK").
- Heavy runs take the shared-machine heavy lock in parts of at most 30 minutes (`/lars-shared-machine`,
  `node C:/Users/LarsGyrupBrinkNielse/.claude/references/shared-machine/heavy-lock.ts`).
- Agent cap: 3 agents at once (Lars, 2026-12-13, "Raise the agent cap to 3", per `29-AFK-LOG.md`).
- `gsd-executor` cannot spawn subagents (project memory): the D-05 review and any reviewer gate are the
  orchestrator's steps between plans.
- Every executed GSD phase gets `/gsd-code-review` (AGENTS.md); mutation 100 is a milestone-end bar, not a phase bar.
- No GitHub issue or PR filings; variant branches are local and unpushed (D-01).

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Variant skill text (descriptions, `user-invocable`, folder rename) | Git refs (`spike/v0.1.2-*` branches) | -- | D-01: variants never touch `plugins/tddux/` on `gsd/v0.1.2` |
| Packaging a variant | `tools/evals/stage.ts` (`git archive` into `dist/eval/<sha12>/plugin`) | `claude plugin validate --strict` | Existing staging; validator is the structural gate |
| Case source list and suite generation | New `tools/evals` generator module | `evals/tddux/routing-green-*` (committed output) | D-06; drift test proves committed = generated |
| Description length and sibling names | New variant check in `tools/evals` | `check-skills.ts` (`skillDescription`) | Reuse the shipped counting rule |
| Running cases | `tools/evals/eval.ts run` -> `plugin-eval.ts` -> `claude plugin eval` | `stubs.ts` for the dry run | Existing backend |
| Model and cost per run | `trace.ts` (`traceModels`, `modelRefusal`, `traceResult`) | `result.json` | Read from the CLI's own lines |
| First Skill call, Pass@3 / Pass^3 | New results reader in `tools/evals` | `grade.ts` `traceEvidence`, `trace.ts` `toolCalls` | `claude plugin eval` graders cannot see call order |
| Decision | Lars | `29-DECISION.md`, PROJECT.md Key Decisions | D-13 |

## Standard Stack

No new packages. Everything runs on what `tools/evals/package.json` already pins.

| Tool | Version (verified) | Purpose |
|------|--------------------|---------|
| Node.js | v26.13.0 [VERIFIED: `node -v`] | Runs the `.ts` harness directly (engines `^22.18.0 \|\| ^24.11.0 \|\| ^26.13.0`) |
| Claude Code CLI | 2.1.327 [VERIFIED: `claude.exe --version`] | `claude plugin eval`, `claude plugin validate --strict` |
| zod | 4.6.7 [VERIFIED: tools/evals/package.json] | Schemas in the harness; use it in new modules too |
| TypeScript | 6.0.3 [VERIFIED: tools/evals/package.json] | `tsc -p tsconfig.json` in `npm run check` |
| `@muirjs/madrox-node-test` | 0.0.2 [VERIFIED: tools/evals/package.json] | `muirTestEach` table tests, used by existing tests |
| Stryker + `@muirjs/siryn-node-test` | 10.1.1 / 0.0.2 [VERIFIED: tools/evals/package.json] | Mutation (milestone-end 100, CI workflow) |
| git | 2.54.0.windows.1 [VERIFIED: `git --version`] | `archive`, `worktree`, `rev-parse` |

**Installation:** none.

## Package Legitimacy Audit

Not applicable: the phase installs no external package. All dependencies above are already pinned in
`tools/evals/package-lock.json`.

## Harness Facts (what the planner builds on)

### Run set format -- `tools/evals/run-set.ts`

[VERIFIED: tools/evals/run-set.ts:23-33]
```ts
const refError = { error: 'must be a full 40-hex commit or null' };
...
const cellSchema = exactObject({
  arm: nameSchema('arm'),
  ref: z.string(refError).regex(/^[0-9a-f]{40}$/, refError).nullable(),
  models: z.record(nameSchema('model'), z.int(runsError).min(1, runsError), modelsError).refine(...),
  suites: z.array(suiteSelectSchema, suitesError).min(1, suitesError),
});
```
- `ref` must be the **full 40-hex SHA**, never a branch name. D-01's "names the branch tip" means writing
  `git rev-parse spike/v0.1.2-<variant>` into `run-set.json`. Amending a variant branch changes its SHA, so the run
  set must be rewritten after any D-05 fix. `eval.ts stage <ref>` does accept a branch name (it calls
  `resolveCommit`, `git rev-parse --verify --quiet <ref>^{commit}`) [VERIFIED: stage.ts:37-45].
- Top level: `{cells, record?, timing?}`; `timing` defaults false (plain heavy slot) [VERIFIED: run-set.ts:56-60].
- Two cells may not share an arm name: `two cells share an arm name` [VERIFIED: run-set.ts:150-152]. Two cells
  MAY share a ref (rename-23.2 used one ref for six arms), so the SPEC edge "two variants with byte-identical
  trees are not distinct arms" needs its own check in the new variant module, not a change to `run-set.ts`.
- The run-set folder's basename must match `/^[a-z0-9][a-z0-9.-]*$/` [VERIFIED: run-set.ts:157].
- Plan = every cell x model x selected case x k = 1..runs; run folder `<arm>/<model>/<case>/run-<k>/`
  [VERIFIED: run-set.ts:217-266, 327-329]. A case listed in `recheck.json` gets `max(runs, recheck)` runs.
- Run states: `done` = `result.json` exists; `died` = `raw/` without result; `new` otherwise
  [VERIFIED: run-set.ts:335-341]. `run` starts only `new` runs and names died ones; `rerun` sets runs aside into
  `set-aside-<n>/` and starts them fresh; plugin eval has no `resume`.
- One harness process per run set: `<run set>/.lock` [VERIFIED: run-set.ts:293-320].
- `evals/results/*/*/` and `evals/results/*/recheck.json` are git-ignored; files at the run-set root
  (`run-set.json`, `RESULTS.md`, `FINDINGS.md`) are tracked [VERIFIED: .gitignore:111-112].

### Commands -- `tools/evals/eval.ts`

[VERIFIED: tools/evals/eval.ts:3-14, 84-85]
```text
node tools/evals/eval.ts run <run set dir> [--concurrency 3]
node tools/evals/eval.ts rerun <run set dir> <run dir>... [--concurrency 3]
node tools/evals/eval.ts aggregate <run set dir> [--allow-stub]     write RESULTS.md and recheck.json
node tools/evals/eval.ts stage <ref>                                package <ref> and the committed cases
node tools/evals/eval.ts crosscheck <run set dir>                   grade plugin-eval traces with the model
run and rerun also take [--heavy-lock <path>] [--lock-owner <name>] [--lock-minutes <1-1440>] [--lock-note <text>]
```
- `run`, `rerun`, `resume` refuse while `evals/tddux` or `evals/tddux-apply` has uncommitted changes
  (`commit the cases first`) [VERIFIED: eval.ts:168-175, 345-347]. So suites must be committed before the dry run.
- A paid run (binary not `stubs.ts`) takes the heavy lock and requires `--heavy-lock` and `--lock-owner`
  [VERIFIED: eval.ts:253-266, slim.ts:324-336]. A stub plugin-eval run takes no lock (`lockMode` returns `none`).
- `stage <ref>` prints the case target `dist/eval/<sha12>/tddux-<hash12>`; the plain plugin copy is beside it at
  `dist/eval/<sha12>/plugin` [VERIFIED: stage.ts:227-245, run-set.ts:401-403].

### Staging -- `tools/evals/stage.ts`

- `pluginDir` requires exactly one folder under `<sha>:plugins` [VERIFIED: stage.ts:49-59]: fine for all variants.
- Cases come from **HEAD's** committed `evals/tddux` (not the variant ref): `casesTree(repo)` reads
  `HEAD:evals/tddux` and `HEAD:evals/tddux-apply`; `buildCaseTarget` archives every committed plugin-eval suite from
  `HEAD` into `<target>/evals/<case>` [VERIFIED: stage.ts:65-75, 110-124, 179-209]. Consequence: suites are committed
  only on `gsd/v0.1.2`; variant branches carry only `plugins/tddux` edits; run from the `gsd/v0.1.2` checkout.
- Case names must be unique across **all** committed plugin-eval suites: `two committed cases are named ...`
  [VERIFIED: stage.ts:194-196]. Byte-identical prompts are fine; folder names differ by suite prefix.
- Stage does not check skill folders: a variant missing a skill still stages. The SPEC edge "a variant ref missing a
  skill folder fails staging" must be enforced by the new variant check (expected folder set per variant).

### The plugin-eval call -- `tools/evals/plugin-eval.ts`

[VERIFIED: tools/evals/plugin-eval.ts:36-45]
```ts
...['plugin', 'eval', input.target, '--case', input.caseName, '--runs', '1', '--model', input.model],
...['--ablation', input.ablation, '--threshold', '0', '--trust-plugin', '--no-publish', '--keep-temp'],
...['--judge-model', 'claude-sonnet-5-5', '--output-dir', input.rawDir, '--json', `${input.rawDir}/plugin-eval.json`],
...(input.scaffold ? ['--scaffold'] : []),
```
- Binary: `_TDDUX_INTERNAL_EVAL_CLAUDE`, else `~/.local/bin/node_modules/@anthropic-ai/claude-code/bin/claude.exe`; a
  `.ts` path runs under the current Node.js [VERIFIED: plugin-eval.ts:19-23, spawn.ts:12-14].
- After the run: traces copied to `raw/trace-with.jsonl` (and `-without`), sandbox removed; `normalizePluginEval`
  fails the run on a usage limit, a partial run, any error other than max turns, a missing trace, or a model
  mismatch; verdicts come from `graders[]`, never from `score` [VERIFIED: plugin-eval.ts:117-225, 240-273].
- Timeout per invocation: `suite.timeoutMinutes * 2` (default 15 -> 30 min) [VERIFIED: plugin-eval.ts:312-314,
  cases.ts:187].

### Model and cost from the CLI's records -- `tools/evals/trace.ts`

- `traceModels(entries)`: `init` = the `system/init` line's `model`; `used` = keys of the last result line's
  `modelUsage` [VERIFIED: trace.ts:43-52].
- `modelRefusal(requested, init, used)` refuses a run unless init names the requested model (alias or `-YYYYMMDD`
  dated id), `used` includes init, and any other used model is `claude-haiku-*` [VERIFIED: trace.ts:270-293].
- `traceResult(entries).costUsd` = the last result line's `total_cost_usd` [VERIFIED: trace.ts:85-101]; the run's
  `result.json` stores `costUsd` (sum over arms) and `judgeCostUsd` [VERIFIED: plugin-eval.ts:211-212].
- `toolCalls(entries)` returns every `tool_use` part **in trace order** with `name` and `input`
  [VERIFIED: trace.ts:240-268]; `traceEvidence(text)` wraps it for a plugin-eval trace and de-duplicates by id
  [VERIFIED: grade.ts:252-256].
- The Skill tool's input in a real plugin-eval trace is `{"skill":"<plugin>:<skill>","args":"..."}`
  [VERIFIED: evals/results/red01-28 run trace, printed this session:
  `tool_use Skill {"skill":"tddux:tddux-red","args":"How do I match how this codebase already writes its tests?"}`].

### Stubs dry run -- `tools/evals/stubs.ts`

- Selected only through env: `_TDDUX_INTERNAL_EVAL_CLAUDE=<repo>/tools/evals/stubs.ts`; optional
  `_TDDUX_INTERNAL_EVAL_STUB_DIR` logs each invocation's argv to `argv.jsonl` and counts invocations
  [VERIFIED: stubs.ts:1-11, 35-41].
- The stub writes a canned trace with a `system/init` line naming `--model`, a result line with `total_cost_usd: 0`,
  **no tool calls**, and one grader verdict named `stub` [VERIFIED: stubs.ts:69-109].
- `aggregate` refuses stub results unless `--allow-stub`; a result's `binary` ends in `stubs.ts`
  (`isStubBinary`) [VERIFIED: aggregate.ts:208-211, eval.ts:9]. A prior dry run (23.1.1 plan 07) recorded
  `aggregate --allow-stub` exit 0 and `crosscheck` exit 1 with every run "unchecked" (no modelled grader named
  `stub`) -- expected, not a failure [VERIFIED: .planning/milestones/tddux@0.1.0-phases/23.1.1-.../23.1.1-07-SUMMARY.md:110-117].
- The dry-run test scenario is the template for the env block [VERIFIED: tools/evals/dry-run.test.ts:61-80]:
  `_TDDUX_INTERNAL_EVAL_CLAUDE`, `_TDDUX_INTERNAL_EVAL_STAGE_ROOT`, `_TDDUX_INTERNAL_EVAL_STUB_DIR`, and every other
  inherited `_TDDUX_INTERNAL_EVAL_*` variable removed.

### Description measurement -- `tools/evals/check-skills.ts`

- `skillDescription(text)` (exported) folds a `>-` block's lines trimmed and joined with single spaces; the cap is
  the module-private `const descriptionCap = 1536` [VERIFIED: check-skills.ts:36-37, 142-168]. The problem text is
  `description is <n> chars (cap 1536)` [VERIFIED: check-skills.ts:188-190].
- It checks only the hard-coded `doingSkills` (`tddux-red`, `tddux-tpp`, `tddux-refactor`) and `tddux-coach`, under
  `<repo>/plugins/tddux/skills/` [VERIFIED: check-skills.ts:35, 72-76, 437-452]. It cannot see `tddux-green`, and on
  `full-fold` it reports `tddux-tpp/SKILL.md: missing`. Boundary tests at 1,536 / 1,537 already exist for it
  [VERIFIED: check-skills.test.ts:436-461].
- Measured shipped lengths with `skillDescription` this session: `tddux-coach 1364`, `tddux-red 1507`,
  `tddux-refactor 1510`, `tddux-tpp 1073`.
- Shipped sibling names in descriptions (measured): red names `tddux-refactor tddux-tpp` (no `tddux-coach`); refactor
  names `tddux-coach tddux-red tddux-tpp`; coach names `tddux-red tddux-refactor tddux-tpp`; tpp names
  `tddux-coach tddux-red tddux-refactor`.

### Existing trigger suites and graders

`evals/tddux/trigger-tddux-tpp/suite.json` [VERIFIED: read this session]:
```json
{ "backend": "plugin-eval", "ablation": "none", "skill": "tddux-tpp" }
```
Grader `skill-fired.md` [VERIFIED: evals/tddux/trigger-tddux-tpp/trigger-tddux-tpp-01/graders/skill-fired.md]:
```text
---
type: tool_used
tool: Skill
input_match: '"skill"\s*:\s*"(?:[\w-]+:)?tddux-tpp"'
---

The tddux-tpp skill fired.
```
`sibling-quiet-tddux-red.md` adds `min: 0`, `max: 0`, `arm: both`. Prompt frontmatter
[VERIFIED: trigger-tddux-tpp-01/prompt.md]: `tags: [...]`, `max_turns: 10`, `allowed_tools: [Read, Glob, Grep, Skill]`,
`disallowed_tools: [Agent]`.

- The closing `"` in `input_match` means `tddux-green-done` does not match `tddux-green`.
- **A `tool_used` grader counts matching calls against `min`/`max` and has no notion of order**
  [VERIFIED: grade.ts:170-182, keys `type, tool, input_match, min, max, arm` at grade.ts:28-31]. It cannot express
  "first Skill call". Read the first call from `raw/trace-with.jsonl` instead (Pattern 3 below).
- `evals/tddux/routing/` uses tag `owner-<skill>` and graders `owner-fired`, `quiet-<skill>`, `max_turns: 3`
  [VERIFIED: evals/tddux/routing/routing-c11/prompt.md]. Reuse the `owner-<skill>` tag convention for expected owners.
- Scaffolded suites set `"scaffold": true` in `suite.json`; each case has `case.yaml` (`schema_version: "1.1"`,
  `name`, `tags`, `context:` / `  scaffold_script: scaffold.sh`) and a bash `scaffold.sh` in the case folder
  [VERIFIED: evals/tddux/trigger-tddux-refactor-ws/]. `scaffold` is per suite, so twins need their own suite.
- Every distinct grader definition needs a fixture in `evals/fixtures/graders/` with a pass and a fail evidence, or
  `check-cases.ts` fails: `grader ... has no fixture in evals/fixtures/graders` [VERIFIED: check-cases.ts:280-330,
  387-389]. Fixtures exist for `skill-fired-tddux-{red,tpp,refactor,coach}` and `quiet-tddux-{red,tpp,refactor,coach}`;
  **`tddux-green` needs two new fixtures** (fired and quiet). Fixture shape
  [VERIFIED: evals/fixtures/graders/skill-fired-tddux-tpp.json]:
  `{"grader": {"type": "tool_used", "tool": "Skill", "inputMatch": "..."}, "pass": {"toolCalls": [...], "lastMessage": ""}, "fail": {...}}`.
- `check-cases.ts` also scans every committable file under `evals/` for non-ASCII bytes and email-shaped tokens other
  than the public contact, and limits prompt frontmatter keys [VERIFIED: check-cases.ts:1-5, 17-37, 86-97]. R3's
  "ASCII scan and email-allowlist scan" is therefore `node tools/evals/check-cases.ts`.
- Case folder names must start with `<suite name>-` [VERIFIED: cases.ts:262-264].

### Generator and drift-check pattern -- `tools/evals/port-cases.ts`

- Exports `writeSuite(dir, suite, cases, settings)`, `PortedCase`, `GraderSpec` (`{name, skill, quiet}`) and
  `triggerSettings = ['max_turns: 10', 'allowed_tools: [Read, Glob, Grep, Skill]', 'disallowed_tools: [Agent]']`
  [VERIFIED: port-cases.ts:17-30, 312-360]. `writeSuite` writes `suite.json`, `prompt.md` and `graders/*.md`, and
  removes stale case folders; it writes no `case.yaml`/`scaffold.sh` (the twin suites add those after it).
- Drift test: generate into a temp folder and compare byte for byte with the committed suite, naming the first
  differing file and line (`firstDifference`) [VERIFIED: port-cases.test.ts:496-543].

### Checks the new code must keep green

- New `*.test.ts` files must be appended to `tools/evals/package.json` `scripts.check`; Stryker reads its test list
  from that script [VERIFIED: stryker.base.ts:7-10].
- A new root `tools/evals/*.ts` lands in mutation row `i` and must join that row's `seen` list in
  `.github/workflows/evals-mutation.yml` [VERIFIED: mutation-rows.test.ts:278 test name "a new root file lands in the
  catch-all row and must join its seen list"; evals-mutation.yml row i].
- `suite.json` `skill`: use `null` for the new suites (several owners); `skill` is validated only for `invokeTwin`
  pairs [VERIFIED: check-cases.ts:212-221, cases.ts:189].

## Variant Staging and Validation (probed this session)

Probe: the shipped plugin archived into a scratch folder, then (a) `user-invocable: false` added to `tddux-tpp` and a
stub `skills/tddux-green/SKILL.md` added; (b) `skills/tddux-tpp` renamed `skills/tddux-green` (frontmatter `name`
left as `tddux-tpp`). `claude plugin validate --strict <folder>` on each:

- (a) lists `tddux:tddux-coach, tddux-green, tddux-red, tddux-refactor, tddux-tpp`; one plugin-directory warning
  (`ICON_MISSING`, which does "not change the result"); `Validation passed`, exit 0 [VERIFIED: CLI 2.1.327 run].
- (b) lists `tddux:tddux-green` (folder name drives the skill id even with a stale frontmatter `name`); exit 0
  [VERIFIED: CLI 2.1.327 run]. Set `name: tddux-green` anyway.
- The shipped tree passes `--strict` too (same icon warning only) [VERIFIED: CLI run on `plugins/tddux`].
- No `plugin.json` or `marketplace.json` change is needed for a new or renamed skill folder: skills are
  auto-discovered (shown by the probe listing).
- `user-invocable: false`: "Only Claude can invoke the skill ... Description in context, full skill loads when
  invoked"; with it "you can't invoke the skill, but Claude still can" [CITED: code.claude.com/docs/en/skills,
  fetched via markdown.new this session]. So under `tpp-consult-only` the `tddux-tpp` description stays in the
  listing and still competes on TPP vocabulary; `disable-model-invocation` must stay unset or the consult breaks.
- The listing truncates `description` (+ `when_to_use`) at 1,536 characters [CITED: code.claude.com/docs/en/skills].

Validate the **staged** copy: `node tools/evals/eval.ts stage <sha>` then
`claude plugin validate --strict dist/eval/<sha12>/plugin` (validate the `plugin/` folder, not the case target that
also holds `evals/`).

## Architecture Patterns

### System flow

```text
case source list (TS, one entry per case: id, group, prompt, expected owner per arm, twin scaffold)
        |  generator (node tools/evals/<generator>.ts)
        v
evals/tddux/routing-green-<arm>/      (15 unscaffolded cases)  -- committed on gsd/v0.1.2
evals/tddux/routing-green-<arm>-ws/   (15 scaffolded twins)    -- committed on gsd/v0.1.2
        |                                    drift test: regenerate to temp == committed
        v
spike/v0.1.2-<variant> branches (plugins/tddux edits only) --rev-parse--> 40-hex SHAs
        |
        v
evals/results/split-29/run-set.json  (4 cells: baseline + 3 variants; models opus:3, sonnet:3; both suites)
        |
        +--> copy to scratch dir --eval.ts run with _TDDUX_INTERNAL_EVAL_CLAUDE=stubs.ts--> dry-run results
        |        (count check, every run graded, binary = stubs.ts, cost 0)  --> Blocked on Lars (count, cost)
        |
        +--> (after Lars's yes) eval.ts run --heavy-lock ... per part --> run folders with result.json + raw/trace-with.jsonl
                 |
                 v
           results reader: first Skill call per run (traceEvidence), model per run (result.json initModel),
           Pass@3 / Pass^3 per arm x model x group, died/refused runs listed  --> evals/results/split-29/<results>.md
                 |
                 v
           29-DECISION.md (Claude recommends) --> Lars's verbatim ruling --> PROJECT.md Key Decisions row
```

### Recommended file layout

```text
tools/evals/
|-- green-asks.ts            # case source list + generator (CLI: regenerate the eight suites)  [name: Claude's discretion]
|-- green-asks.test.ts       # list shape (11 kinds, >=2 generic/TPP, twins, owners), byte-for-byte drift per suite
|-- variants.ts              # variant check: folders, description length (skillDescription + cap), sibling names, distinct trees
|-- variants.test.ts
|-- first-skill.ts           # results reader: first Skill call, outcome, Pass@3/Pass^3, died runs; refuses stub results by default
'-- first-skill.test.ts
evals/tddux/routing-green-{baseline,green-consults-tpp,tpp-consult-only,full-fold}{,-ws}/
evals/fixtures/graders/{skill-fired,quiet}-tddux-green.json
evals/results/split-29/{run-set.json, RESULTS.md, <results file>.md, FINDINGS.md}
.planning/phases/29-split-decision/29-DECISION.md
```

### Pattern 1: Variant branch in a throwaway worktree

**What:** cut each variant without switching the shared checkout.
```bash
git worktree add -b spike/v0.1.2-green-consults-tpp "D:/tmp/split-29/green-consults-tpp" beda28fc769eed681f76ec7d76b863ce94151be3
# edit plugins/tddux/** in that worktree with Edit/Write; full-fold uses:
#   git -C <worktree> mv plugins/tddux/skills/tddux-tpp plugins/tddux/skills/tddux-green
git -C "D:/tmp/split-29/green-consults-tpp" add plugins/tddux/skills/...   # by name
git -C "D:/tmp/split-29/green-consults-tpp" commit -F <message file>
git rev-parse spike/v0.1.2-green-consults-tpp          # into run-set.json
git worktree remove "D:/tmp/split-29/green-consults-tpp"   # branch stays
```
No install happens in these worktrees (Markdown only), so the node_modules-link rule does not apply. Cut all three
from the same base commit so the only differences are the variant edits. [ASSUMED: worktree path; any D: path works]

### Pattern 2: Suite pair per arm, one source list

Each arm gets `routing-green-<arm>` (unscaffolded, `triggerSettings`) and `routing-green-<arm>-ws` (`"scaffold":
true`, `case.yaml` + `scaffold.sh`). Case ids are shared stems (`generic-1`, `tpp-1`, `kind-gk01`, ...), so case
folders are `routing-green-<arm>-<stem>` and `routing-green-<arm>-ws-<stem>`. Tags carry the measurement keys the
reader needs without importing the generator: `owner-<expected skill>` (the `routing` convention), a group tag
(`generic`, `tpp-named`, `kind`), the kind id for kind cases, and `twin` on `-ws` cases. Graders per case:
`skill-fired` for the expected owner and `sibling-quiet-<skill>` for every other skill of that arm (secondary
metric; recorded, not a pass condition). Under `tpp-consult-only`, TPP-named cases expect `tddux-tpp` (A1).

### Pattern 3: First Skill call from the copied trace

```ts
// Source: tools/evals/grade.ts traceEvidence + tools/evals/trace.ts toolCalls (both keep trace order)
import { readFileSync } from 'node:fs';
import { traceEvidence } from './grade.ts';

const skills = traceEvidence(readFileSync(`${runDir}/raw/trace-with.jsonl`, 'utf8'))
  .calls.filter((call) => call.name === 'Skill')
  .map((call) => skillName(call.input)); // "tddux:tddux-red" -> "tddux-red"; parse input with zod, not a cast
const first = skills[0] ?? 'none';
```
Outcome per run: `pass` when `first` is the expected owner; for `tpp-consult-only` TPP-named cases only, `via-green`
when `first` is `tddux-green` and `tddux-tpp` appears later (D-08: recorded, not failed outright); otherwise `fail`.
Per case: Pass@3 = at least one of its 3 runs passed; Pass^3 = all 3 passed. Report as fractions (`n/cases`, and
`n/3` per case), per arm x model, overall and per group (generic, TPP-named, kinds, twins). Model per run comes from
`result.json` `initModel` / `modelsUsed` (the harness already refused any mismatch). List every planned run without
a `result.json` (`runState` died or new, plus `raw/refused.txt` reason) instead of dropping it. Refuse results whose
`binary` is the stub (`isStubBinary` from aggregate.ts) unless an explicit flag is passed, so the dry run can
exercise the reader (every run `none`).

### Anti-patterns to avoid

- **Grading the first call with graders:** no `tool_used` setting expresses order; `skill-fired` passes on any call.
- **Running the dry run in `evals/results/split-29/`:** stub `result.json` files mark runs done and the paid `run`
  then skips them. Dry-run a copy in a scratch folder whose basename matches the name rule (e.g. `split-29-dry`).
- **Branch names in `run-set.json`:** the schema rejects them; pin SHAs.
- **Committing suites to the variant branches:** cases are read from `HEAD` of the `gsd/v0.1.2` checkout.
- **Editing `run-set.ts` to reject shared refs:** other run sets rely on shared refs; put the distinct-tree check in
  the variant module.
- **Re-labelling existing `trigger-tddux-tpp` cases:** PITFALLS 4 forbids it; the new suites are new cases.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Packaging a ref | Own archive/copy code | `stageRef` / `eval.ts stage` | Handles publish-by-rename, case target, cache by SHA |
| Reading tool calls in order | Own JSONL parser | `traceEvidence` / `toolCalls` / `jsonLines` | Handles tool_result pairing, dedupe, lenient parse |
| Model check | Own model comparison | `modelRefusal` (already applied before `result.json` is written) | Dated ids, Haiku side calls |
| Description length | Own folding | `skillDescription` + the 1,536 cap | Same count as `check-skills.ts` (R2 wording) |
| Suite writing | Own writer | `writeSuite`, `triggerSettings`, `GraderSpec` from port-cases.ts | Same grader text and prompt layout as every trigger suite |
| Drift check | New comparison | The `firstDifference` pattern in port-cases.test.ts | Proven byte-for-byte check |
| Planned run count | Hand arithmetic only | `planRuns(readRunSet(dir), evalsRoots(repo)).length` | Includes recheck counts and selection |
| Stub-result refusal | Own detection | `isStubBinary` | Same rule `aggregate` uses |
| Heavy lock | Own lock calls | `eval.ts run --heavy-lock ... --lock-owner ... --lock-minutes ... --lock-note "part k of n"` | `withHeavyLock` books, waits and releases |

## Common Pitfalls

### Pitfall 1: Description headroom in red and refactor
**What goes wrong:** variant descriptions exceed 1,536 characters. **Why:** `tddux-red` is at 1,507 and
`tddux-refactor` at 1,510; every variant must add `tddux-green`, and `tddux-red` must also add `tddux-coach`, which it
does not name today. **How to avoid:** draft all changed descriptions in one pass (PITFALLS 4), cut red and refactor
first (their exclusion sentences change owner anyway), measure with the variant check before the D-05 review.
**Warning sign:** a draft that "just appends" a sibling.

### Pitfall 2: Stub results in the real run set
**What goes wrong:** the paid run skips runs or `aggregate` refuses the set. **Why:** `run` never restarts a run with
`result.json`; `aggregate` refuses stub results. **How to avoid:** dry-run a scratch copy; verify the real folder holds
only `run-set.json` before the first paid part.

### Pitfall 3: `aggregate` between parts adds unapproved runs
**What goes wrong:** the next part starts extra Opus runs. **Why:** `aggregate` writes `recheck.json` listing an Opus
case at 5 runs when it fails on Opus and passes on Sonnet, and `planRuns` then plans `max(3, 5)`; the file only grows
[VERIFIED: aggregate.ts:156-179, run-set.ts:236-238]. Its pass rule is "every with-side verdict passed", which counts
the sibling-quiet graders D-10 excludes. **How to avoid:** between parts use the new reader only (read-only); run
`aggregate` (and `crosscheck`) once after the last part; never `run` again after `aggregate` without a new yes from
Lars. If Lars wants rechecks, price them separately.

### Pitfall 4: Variant SHA drift after review fixes
**What goes wrong:** the run set stages the pre-fix text. **How to avoid:** write `run-set.json` only after D-05 fixes
land; the variant check compares each cell's `ref` with `git rev-parse spike/v0.1.2-<variant>`.

### Pitfall 5: Cases edited after commit
`run` refuses uncommitted cases, and the stage keys the case target by the committed cases tree. Commit generator
output, then dry-run, then present the count. Any later case edit means a new stage and a new dry run.

### Pitfall 6: Fold variant body links
The `tddux-tpp` body and references name `skills/tddux-tpp/` paths (`rg` found 4 `skills/tddux-tpp` hits under
`plugins/tddux`). After the rename a fired `tddux-green` would read missing files. Routing is unaffected (the first
Skill call happens before), but D-03 asks for plausible behaviour: update those paths on the `full-fold` branch.

### Pitfall 7: Identical arms
`green-consults-tpp` and `tpp-consult-only` may differ only in `user-invocable: false`. Their plugin trees still
differ, so they are distinct arms under the SPEC rule; if the measured routing is identical, that is itself the Q7
evidence (the command adds no routing cost), not a harness fault.

### Pitfall 8: GK-12 and GK-16 cases may route elsewhere for good reason
GK-12 ("no green to choose -> PIN") is owned by `tddux-red` in FEATURES; GK-16 involves pinned tests. D-08 says kind
cases expect the green owner. Phrase both as green asks, keep D-08's expected owner, and show these two per case in
the results so a red-first route is visible rather than hidden inside the kind group.

### Pitfall 9: Scaffold twins cost more and run longer
Scaffolded trigger runs measured 8.7 s a run at c=3 against 5.2 to 6.6 s unscaffolded
[VERIFIED: evals/results/rename-23.2/FINDINGS.md:80-86, 125-127]. Book parts with the two rates separately.

## Run Count, Cost and Parts (for the `Blocked on Lars` presentation)

**Count:** arms x 2 models x cases x 3. With 15 base cases (2 generic + 2 TPP-named + 11 kinds) and 15 twins = 30
cases per arm: **4 arms (baseline + 3 variants) -> 720 runs; 3 variants only -> 540 runs.** SPEC R4 says "variants
x 2 x cases x 3"; whether the baseline arm counts as a variant there is an open question (below). The presented
number must equal `planRuns(...).length` of the committed run set and the dry run's `done` line count / `argv.jsonl`
line count.

**Per-run cost data (D-11).** Committed results hold only per-arm blended cost (both models together), e.g.
rename-23.2 (2026-12-08, the most recent committed trigger results on the tddux skill names): base-tpp `$3.97` for
25 Sonnet + 15 Opus runs, base-red `$4.34` for 42, base-refactor `$5.18` for 40, ws-refactor (scaffolded) `$2.21` for
16 [VERIFIED: evals/results/rename-23.2/RESULTS.md:55-115]. Per-model per-run figures exist only in local,
git-ignored run folders; measured this session from their `result.json` (`costUsd + judgeCostUsd`):

| Source (local, uncommitted) | Model | n | mean USD | max USD |
|---|---|---|---|---|
| baseline-22.1 trigger-lz-tpp (2026-11-28) | Opus 5.5 | 30 | 0.1045 | 0.1377 |
| baseline-22.1 trigger-lz-red | Opus 5.5 | 30 | 0.1130 | 0.1353 |
| baseline-22.1 trigger-lz-refactor | Opus 5.5 | 30 | 0.1327 | 0.2260 |
| baseline-22.1 trigger-lz-tpp | Sonnet 5.5 | 50 | 0.0444 | 0.0827 |
| baseline-22.1 trigger-lz-red | Sonnet 5.5 | 50 | 0.0536 | 0.0878 |
| baseline-22.1 trigger-lz-refactor | Sonnet 5.5 | 50 | 0.0653 | 0.1265 |
| rename-23.2-isolate trigger-tddux-red (2026-12-08) | Sonnet 5.5 | 25 | 0.0709 | 0.0904 |
| red01-28 routing, max_turns 3 (2026-12-13) | Opus 5.5 | 15 | 0.1253 | 0.1550 |
| red01-28 routing, max_turns 3 | Sonnet 5.5 | 25 | 0.0608 | 0.0922 |

**Indicative estimate** (trigger-suite means averaged per model: Opus 0.1167, Sonnet 0.0544; max = the highest single
run: Opus 0.2260, Sonnet 0.1265), 360 runs per model at 720 total:
Opus 42.0 to 81.4 USD, Sonnet 19.6 to 45.5 USD, **total about 62 to 127 USD** (540 runs: about 47 to 96 USD).
Scaffolded twins ran about 6 percent above their unscaffolded twin suite in rename-23.2 (0.138 vs 0.130 blended), so
the mean side may run slightly high. The planner recomputes with the chosen source and rounds up to whole USD (SPEC
R4 edge). These are MEDIUM: measured numbers, but on older skill text and other prompts.

**Wall clock and parts (D-12).** At c=3: 360 unscaffolded runs x 5.2-6.6 s = 31-40 min, 360 scaffolded x 8.7 s =
52 min; about 83-92 min of runs, about 104-115 min booked at the house formula (`runs x s/run per worker / c / 60 x
1.25`, rounded up, at most 30 per part) [VERIFIED: formula and rates in evals/results/rename-23.2/FINDINGS.md:80-86].
Recommended parts: **one arm per part** (180 runs: 90 x 20 s + 90 x 26 s per worker / 3 / 60 x 1.25 = about 29 min
booked). If the load sample gives c < 3, split each arm into its two suites (8 parts). Parts work the established way:
before part k the on-disk `run-set.json` holds only the cells (or suites) of parts 1..k in committed order; the
committed file lists cells in part order [VERIFIED: rename-23.2/FINDINGS.md:70-78]. Command per part:
`node tools/evals/eval.ts run evals/results/split-29 --concurrency <c> --heavy-lock C:/Users/LarsGyrupBrinkNielse/.claude/references/shared-machine/heavy-lock.ts --lock-owner <owner> --lock-minutes <booked> --lock-note "part <k> of <n>"`.
A usage-limit stop leaves `limit` runs; restart them with `rerun` (the CLI prints the exact command).

## Recommended Plan Shape (for the planner)

1. **Tooling + suites** (gsd/v0.1.2): case source list and generator, fixtures for `tddux-green`, eight committed
   suites, drift test, `package.json` check list and mutation row `i` `seen` update; `check-cases.ts` OK.
2. **Variants** (local branches via worktrees) + **variant check** module with tests: stage each SHA, validate
   `--strict` on `dist/eval/<sha12>/plugin`, length and sibling-name check, distinct trees, expected folders.
   Plans 1 and 2 both edit `package.json` and `evals-mutation.yml`: serialize them or give one plan both edits.
3. **Orchestrator checkpoint:** D-05 `/lars-review-agent-instructions` on the variant descriptions (the executor
   cannot spawn reviewers); fix triggering findings on the branches; re-pin SHAs.
4. **Run set + reader + dry run:** `evals/results/split-29/run-set.json`, results reader with tests, stubs dry run on
   a scratch copy, count and cost written; ends in a `checkpoint:human-verify` "Blocked on Lars" with the exact count
   and range. No metered command in this plan.
5. **Paid run (after Lars's verbatim yes):** parts under the heavy lock, reader between parts, `aggregate` and
   `crosscheck` after the last part, commit `RESULTS.md`, the reader's results file and `FINDINGS.md`.
6. **Decision:** `29-DECISION.md` with Claude's recommendation and flip rule, then a Lars checkpoint for his ruling;
   PROJECT.md Key Decisions row (table at PROJECT.md line 267) and REQUIREMENTS SPLIT-01/02 marked only after it.

## State of the Art

| Old approach | Current approach | Impact |
|---|---|---|
| Prose-graded routing A/B (`.claude/skills/tddux-red-workspace/e2e-rgr-routing`) | `claude plugin eval` with `tool_used` Skill graders plus trace reading | Fired skill comes from the CLI's records (SPEC prohibition on grading house vocabulary) |
| Skill-creator style harnesses | `tools/evals` run sets on packaged copies (Lars ruling 2026-11-24) | Variants are git refs, never the working tree |

## Assumptions Log

| # | Claim | Section | Risk if wrong |
|---|-------|---------|---------------|
| A1 | Worktree path `D:/tmp/split-29/<variant>` for cutting branches | Pattern 1 | None; any path outside the checkout works |
| A2 | Module names `green-asks.ts`, `variants.ts`, `first-skill.ts` | Layout | None; Claude's discretion |
| A3 | Cost range computed from older trigger suites transfers to the new prompts | Cost | The approved amount may be off by tens of percent; present it as a range and recompute after part 1 |
| A4 | One arm per part fits 30 minutes at c=3 | Parts | A part may need splitting by suite; the formula decides before each part |

## Open Questions

1. **Does the baseline arm count in R4's "variants x 2 x cases x 3"?**
   - Known: D-02 defines a baseline arm; R4's formula says "variants". 720 runs with it, 540 without.
   - Recommendation: include the baseline (it is the comparator for every variant, and the shipped 0.1.1 numbers on
     these new prompts do not exist yet); present both counts and costs to Lars.
2. **Which data source satisfies D-11 ("most recent committed trigger-suite results on each model")?**
   - Known: committed RESULTS.md files carry only per-arm blended cost; per-model per-run costs live in git-ignored
     run folders (baseline-22.1 is the most recent both-model trigger set on disk).
   - Recommendation: show the per-model range from the local baseline-22.1 trigger results, cross-checked against the
     committed rename-23.2 blended cost per run (0.099-0.13), and name both sources in the presentation.
3. **Literal R2 wording "check-skills.ts run on each staged variant".**
   - Known: `check-skills.ts` cannot see `tddux-green` and reports `tddux-tpp` missing on `full-fold`.
   - Recommendation: the new variant check is the gate (it uses `check-skills.ts`'s `skillDescription` and the same
     cap; export `descriptionCap` from check-skills.ts rather than repeating 1536), with its own 1,536 / 1,537 test.
4. **Review rule for variant SKILL.md edits.** ROADMAP says every *shipped* SKILL.md change passes the thermos
   reviewers and the plugin-dev skill-reviewer; D-05 picks `/lars-review-agent-instructions` for these unshipped
   drafts. Recommendation: follow D-05; the shipped-text review happens in Phase 31.

## Environment Availability

| Dependency | Required by | Available | Version | Fallback |
|---|---|---|---|---|
| Node.js | harness | yes | v26.13.0 | -- |
| Claude Code CLI | plugin eval, validate | yes | 2.1.327 | -- |
| git | archive, worktree | yes | 2.54.0.windows.1 | -- |
| Windows tar | `extractTar` | yes (used by every prior stage) | System32 tar.exe | -- |
| heavy-lock script | paid parts | yes (path in `/lars-shared-machine`) | -- | -- |
| Git Bash | `scaffold.sh` in twins (run by plugin eval) | yes | -- | -- |

No missing dependency.

## Validation Architecture

### Test framework
| Property | Value |
|---|---|
| Framework | `node:test` (Node.js built-in) with `@muirjs/madrox-node-test` table tests; `tsc -p tsconfig.json` |
| Config | `tools/evals/package.json` `scripts.check`; `tools/evals/tsconfig.json` |
| Quick run (from `tools/evals/`) | `node --test <file>.test.ts` (e.g. `node --test stubs.test.ts` ran in 0.5 s this session) |
| Full suite | `npm run check` in `tools/evals` -- heavy-lock work on this machine (project memory), so the executor runs it under the lock or leaves it to CI |
| Case lint | `node tools/evals/check-cases.ts` (ASCII, email allowlist, frontmatter keys, grader fixtures) |

### Requirement -> check map
| Req | Behaviour | Type | Command | Exists? |
|---|---|---|---|---|
| R1 | `plugins/tddux` unchanged on gsd/v0.1.2 | git | `git diff beda28fc769eed681f76ec7d76b863ce94151be3..HEAD -- plugins/tddux` is empty | n/a |
| R1 | each variant stages and validates | smoke | `node tools/evals/eval.ts stage <sha>` then `claude plugin validate --strict dist/eval/<sha12>/plugin` (exit 0) | n/a |
| R1 | expected folders per variant; distinct trees across arms | unit | `node --test variants.test.ts` | Wave 0 |
| R2 | length <= 1536 (1536 passes, 1537 fails), empty/missing description fails | unit | `node --test variants.test.ts` | Wave 0 |
| R2 | every sibling named, word-bounded (`tddux-green-done` does not count), order free | unit | `node --test variants.test.ts` | Wave 0 |
| R2 | real variants pass | smoke | `node tools/evals/variants.ts <sha>...` (exit 0) | Wave 0 |
| R3 | list shape: 11 KIND-02 kinds, >= 2 generic, >= 2 TPP-named, a twin per case, owner per arm | unit | `node --test green-asks.test.ts` | Wave 0 |
| R3 | committed suites equal generator output byte for byte | unit | `node --test green-asks.test.ts` | Wave 0 |
| R3 | loader accepts, ASCII and email scans, fixtures | lint | `node tools/evals/check-cases.ts` | yes |
| R4 | stubs dry run: exit 0, every planned run has `result.json`, binary `stubs.ts`, cost 0, `argv.jsonl` lines = plan count | smoke | `_TDDUX_INTERNAL_EVAL_CLAUDE=<repo>/tools/evals/stubs.ts _TDDUX_INTERNAL_EVAL_STUB_DIR=<scratch>/stub node tools/evals/eval.ts run <scratch>/split-29-dry`, then `aggregate --allow-stub` | n/a |
| R4 | count = arms x 2 x cases x 3 | unit + smoke | reader/variant test on `planRuns`, and the dry-run line count | Wave 0 |
| R5 | first Skill call, `none`, two skills in order (first counts), `via-green`, Pass@3/Pass^3 as fractions, order-free over runs and cells, died runs listed, stub results refused by default | unit | `node --test first-skill.test.ts` | Wave 0 |
| R5 | harness grader model agrees with the CLI on every paid run | smoke | `node tools/evals/eval.ts crosscheck evals/results/split-29` (exit 0) after the last part | yes |
| R5 | no metered command before Lars's yes | judgment | run-log timestamps after the dated, verbatim yes in FINDINGS.md | n/a |
| R6 | five fields + verbatim dated ruling | judgment | review of `29-DECISION.md` | n/a |

### Sampling rate
- Per task commit: the touched module's `node --test <file>.test.ts`, plus `node tools/evals/check-cases.ts` when
  suites or fixtures change.
- Per wave merge: `npm run check` in `tools/evals` under the heavy lock (or CI `evals-check.yml` after push).
- Phase gate: full check green, dry run recorded, then the human gates.

### Wave 0 gaps
- [ ] `tools/evals/green-asks.test.ts` -- R3 shape and drift
- [ ] `tools/evals/variants.test.ts` -- R1 folders/trees, R2 length and siblings
- [ ] `tools/evals/first-skill.test.ts` -- R5 metric
- [ ] `evals/fixtures/graders/skill-fired-tddux-green.json`, `quiet-tddux-green.json`
- [ ] `package.json` check list and `evals-mutation.yml` row `i` `seen` entries for the three new modules

## Security Domain

Repository-only tooling; no service, no auth, no network surface beyond the Claude CLI the harness already calls.

| ASVS category | Applies | Control |
|---|---|---|
| V2 / V3 / V4 | no | -- |
| V5 Input validation | yes | zod schemas (as in `trace.ts`, `run-set.ts`) for trace lines, `result.json` and the Skill input; never cast |
| V6 Cryptography | no | -- |

| Threat | STRIDE | Mitigation |
|---|---|---|
| Maintainer work email or domain in committed cases, scaffold scripts or results | Information disclosure | `check-cases.ts` email allowlist; allowlist-inversion scan before each commit (AGENTS.md) |
| Unapproved metered spend (paid run, rechecks) | Elevation of privilege (process) | Human gate with exact count; stubs env only for the dry run; no `run` after `aggregate` |
| A scaffold script writing outside its sandbox | Tampering | Scripts write relative paths only, as in trigger-tddux-refactor-ws; plugin eval runs them in its temp sandbox |
| Malformed trace or result breaking the reader | Denial of service | Lenient zod parse; a run that cannot be read is listed, not dropped |

## Sources

### Primary (HIGH)
- `tools/evals/{eval,run-set,stage,stubs,plugin-eval,trace,grade,cases,check-skills,check-cases,port-cases,aggregate,stryker.base}.ts`, `port-cases.test.ts`, `dry-run.test.ts`, `mutation-rows.test.ts` -- read this session
- `evals/tddux/trigger-tddux-tpp/`, `trigger-tddux-refactor-ws/`, `routing/`, `evals/fixtures/graders/` -- read this session
- `claude plugin validate --help` and `--strict` probes, CLI 2.1.327 -- run this session
- Local run folders under `evals/results/` (result.json, trace) -- read this session

### Secondary (MEDIUM)
- code.claude.com/docs/en/skills (frontmatter table, `user-invocable`, 1,536 cap) -- fetched via markdown.new
- `evals/results/rename-23.2/{RESULTS,FINDINGS}.md`, `23.1.1-07-SUMMARY.md` -- rates, prices, parts procedure

## Metadata

**Confidence:** harness and staging HIGH (source and probes); cost and parts MEDIUM (measured on older suites);
case-content guidance MEDIUM (design, Claude's discretion).
**Research date:** 2026-12-13. **Valid until:** the next Claude Code CLI upgrade or harness change (plugin-eval flags
were measured on 2.1.327).
