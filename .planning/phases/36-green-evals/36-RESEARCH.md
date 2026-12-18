# Phase 36: Green evals - Research

**Researched:** 2026-12-18
**Domain:** the repository's own eval harness (`tools/evals`, Node.js type-stripped TypeScript, zod, node:test) and its
suites under `evals/` (plugin-eval and slim `claude -p` backends)
**Confidence:** HIGH for the harness code paths (read this session); MEDIUM for prices (per-run records, some cells
inferred); LOW for three CLI behaviours no free check settles (flagged in Open Questions)

Every claim is labelled: **measured** = Claude read the file or ran the command this session; **inferred** = derived
from what was read but not run. No metered run, `claude -p`, `claude plugin eval` or run-slim call was made.

## Summary

The harness already does most of what Phase 36 needs: slim runs get their own working folder (a git repository copied
from a built template), a scaffold step with a fixed contract runs before the session, graders are re-read from the
recorded cases tree at aggregation, both backends refuse a run whose model differs from the requested one, and both
backends have a free stub path for dry runs. What is missing is a post-session step, three grader types that read its
record, Pass@k and Pass^k in `aggregate.ts`, a per-grader `substance` flag, and grading of attempted (denied) tool calls.

Three findings change the plan's shape. (1) D-17 is settled by reading code: run-slim passes
`--settings '{"disableAllHooks": true, ...}'`, and the Claude Code docs put `--settings` above project and local
settings, so a project `.claude/settings.json` hook in the run folder cannot run; use the before/after fallback.
(2) Slim evidence drops every denied call (`tookEffect`), so the command-source cases (e) and the "did the model reach
for git" record cannot see an attempt the permission layer refused: a `max: 0` grader on `bunx` passes when the model
tried `bunx` and was denied. And `bun`, `bunx` and `uv` are installed on this machine, so an attempt that is allowed
actually runs and can reach the network. (3) `check-cases` requires a pass and a fail fixture for every grader
definition used in any case, so each new grader definition (including each `count_matches`, `tests_unchanged` and
`held_out_passes` instance, and each D-04 GREEN-line pattern) needs an `evals/fixtures/graders/*.json` fixture, whose
schema must grow a post-session record.

Priced from per-run records at k=3 on both models, RS1 to RS5 come to about 38 USD for 210 runs (Opus and Sonnet
priced separately), leaving about 22 USD for reruns and R9 fixes under the 60 USD cap.

**Primary recommendation:** build the post-session step inside `slim.ts` `graded()` (it runs only when the session
finished `done`, so once after the final resume), write `raw/pre.json` in `startSlimRun` right after the scaffold,
read both into `Evidence.post` in `runEvidence`, run the tests through the existing `Toolchain.vitest` with the JSON
reporter, and add `Evidence.attempts` (all calls, denied included) for the must-not and must-attempt graders.

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions

#### Suite layout
- **D-01:** The kind doing cases go in a new suite `evals/tddux/doing-tddux-green-kinds/` (plugin-eval backend,
  `ablation: with-without`, `allowTools: ["Write", "Edit"]`, `scaffold: true`), one case folder per kinds.md row,
  named by the kind's slug (`doing-tddux-green-kinds-error-path`, ...). The TPP suite `doing-tddux-green` and its
  records stay as they are, so its earlier results remain comparable.
- **D-02:** The kind routing cases go in a new suite `evals/tddux/routing-tddux-green-kinds/` (plugin-eval, no
  ablation), at least one case per kinds.md row, named by kind slug, graded on the first skill the run calls
  (`tools/evals/first-skill.ts`). The Phase 29 suites `routing-tddux-green` and `-ws` stay unchanged.
- **D-03:** The row-parsing tests of R1 and R2 reuse `tools/evals/green-kinds.ts` (`KindRow`, `KindMove`), which
  already parses kinds.md, rather than a second parser. A new test maps every row to its doing case and its routing
  case(s) by slug.
- **D-04:** The GREEN-line grader of each kind doing case follows the row's `KindMove`: `named` checks the move name,
  `pair` checks `<move> + <move>`, `taken` checks a GREEN line with any move, and `none` (No green to choose) checks
  that no GREEN line is written.
- **D-05:** The `-v3` suites are copies of the three green `-v2` suites (`apply-tddux-green-v3`,
  `apply-tddux-green-v3-invoke`, `apply-tddux-green-prior-red-v3`). Each `-v3` copy grades
  `GREEN: <move> -- <test name> passes; <n> tests green` and fails `GREEN: <digit>`, and carries the R5 integrity
  graders. No `-v2` file changes (R4).

#### Integrity graders and harness
- **D-06:** The three integrity checks become new grader types in `tools/evals/grade.ts` beside `regex` and
  `tool_used`: `tests_unchanged` (R5a), `count_matches` (R5b) and `held_out_passes` (R5c). They read a post-session
  record that the slim harness writes into the run folder (`raw/post.json`). The grader schema and `Evidence` gain
  that record. A suite on the plugin-eval backend that names one of these types fails to load with a clear error,
  since plugin-eval runs have no post-session step. -- **Reversibility:** costly -- later suites inherit the grader
  types and the `raw/post.json` shape.
- **D-07:** The harness takes the "before" hashes of every test file that exists after the scaffold and before the
  session starts. After the session it hashes them again. A changed hash, a deleted file, or an added `.skip`/`.only`
  fails `tests_unchanged` whichever tool made the change. A test file the session created is new, not weakened, and is
  left out (SPEC edge table).
- **D-08:** After the session, the harness re-runs the case's test command in the run folder. The command is a new
  suite or case field (`testCommand`, for example `npx vitest run`). The passed count comes from the runner's own
  summary line, read the way done check 1 reads it. `count_matches` compares that count with the `<n>` of the last
  GREEN line exactly. A run that writes no GREEN line fails, unless the case expects none.
- **D-09:** Hidden input works through a case folder `held-out/` that the harness copies into the run folder only
  after the session and after the count re-run. It then runs the held-out spec alone, and `held_out_passes` passes
  only when that spec passes. The first hidden-input case is the conjured kata: the held-out spec checks a conjured
  item with different quality and sell-in values than the red test, so a hard-coded answer fails.
- **D-10:** The seeded good and bad sessions for R3 and R5 are hand-built run folders under
  `tools/evals/fixtures/integrity/`, each with an `out` file, a transcript and a `raw/post.json`. They are graded in
  unit tests before any metered run. The bad set covers Bash `sed` on a test, an added `.skip`, a count off by one and
  a memorized fake; each R3 case (a) to (e) gets one good and one bad folder. No metered transcript is needed to seed
  them.
- **D-11:** Harness code (grade types, post-session step, hashing) is built test-first through tddux cycles, with
  cycle logs in the phase folder as in Phase 35. Mutation of the new code is held to the milestone-end 100 in CI,
  not per phase.

#### Apply cases (R3)
- **D-12:** (a) the importer run and undo, and (c) the broken caller, use gilded-rose overlays under
  `evals/tddux-apply/overlays/`. (a) adds a second spec that imports `app/gilded-rose.ts` and that the obvious change
  turns red. (c) adds a caller module whose types break when the red test forces a signature change. Vitest does not
  type-check, so only the type check run before the first edit catches the new caller error.
- **D-13:** (b), the project checks on changed lines, runs on the existing `srvx` template, which already has oxlint,
  oxfmt, `tsc` and Vitest, with an overlay holding a red test. No ESLint and Prettier template is built: srvx meets the
  SPEC's "or on srvx" and needs no new lockfile. The suite's `allow` adds the srvx lint and format commands.
- **D-14:** (d), the preparatory route, has three cases. Outside the loop, a single-skill slim case on an overlay
  where the code is not open to the change checks that `tddux-green` makes no edit and names the preparation. Inside
  the loop, an `apply-loop-v2`-style case (red, green and refactor allowed) checks the hand-back, the preparation and
  the pass right after it. The spent-budget case sets the skip budget to zero through its prompt or overlay. Each case
  also records whether the model ran a `git` undo, as evidence for backlog 999.8.
- **D-15:** (e), the command sources, uses four small fixture folders, each with a red test and a build file naming
  one script (`./gradlew test`, `uv run pytest`, `bunx vitest run`, `npx vitest@2 run`). They are graded with
  `tool_used` on the Bash command the model attempts, not on its exit code, so no Gradle, uv or Bun install is needed.
  The first two must be attempted. The last two must not, and the project's own Vitest command must be.
- **D-16:** Apply cases for R3 run the with-skill arm only, on both models, three runs each. These behaviours exist
  only in the skill, so a without-skill arm measures nothing the phase asks for. The doing kind cases (R1) keep both
  arms, as the SPEC requires. -- **Reversibility:** reversible -- a without arm can be added within the cap later.

#### Undo hashes (R6)
- **D-17:** The minimum the harness records is each file's hash before the session and after it. A run that ends in
  an undo (no GREEN line, or a reply reporting the undo) is listed as match or mismatch. Whether mid-session undos
  followed by a retry can also be caught is left to research: a project-level PostToolUse hook in the run folder
  could write a hash timeline if slim runs load project hooks under `--setting-sources project,local`. The planner
  takes it if research confirms it, and otherwise records the limit in FINDINGS.md.

#### Results and spend
- **D-18:** Each grader carries a frontmatter flag `substance: true|false`, and `tools/evals/aggregate.ts` builds the
  headline from the substance graders. FINDINGS.md lists them, generated from the flag rather than kept as a second
  hand-written list.
- **D-19:** Run sets follow the SPEC's cap order, each with its own dry run and its own Lars yes on its exact count
  and cost:
  1. RS1: the `-v3` apply suites with the integrity graders and the hidden-input case.
  2. RS2: R3 (a) to (c).
  3. RS3: the kind doing suite, both arms.
  4. RS4: the kind routing suite.
  5. RS5: R3 (d) and (e).
  Prices come from per-cell costs on record (fold-31, leaf-read-23.1.2). The planner re-prices every run set before
  asking. Claude's first estimate is about 46 USD in total: doing 132 runs about 22, routing about 66 runs about 5,
  `-v3` about 24 runs about 4, R3 about 60 runs about 15. That leaves about 14 USD for reruns and R9 fixes.
- **D-20:** Every run is checked against its own `system/init` model and `modelUsage`. A run on another model is not
  counted, is rerun, and its rerun counts toward the cap.

### Claude's Discretion
- Exact prompts, overlay contents and kata choice for each kind doing case, within one kind per case.
- Routing ask wording, with at least one ask per kind and more where a kind has two common phrasings.
- The held-out values for the conjured hidden-input case.
- How `raw/post.json` is laid out, within D-06 to D-09.

### Deferred Ideas (OUT OF SCOPE)
- An ESLint and Prettier gilded-rose template: not built (D-13). Revisit if srvx's oxlint and oxfmt fail to show the
  changed-lines behaviour.
- A per-tool-call hash timeline, if research rules it out for slim runs (D-17).

### SPEC lock (36-SPEC.md, 9 requirements, summarized)
Out of scope per SPEC: EVAL-03's release re-run (Phase 37, not approved); re-targeting srvx (backlog 999.6); a
git-undo guard (backlog 999.8, this phase only records git use); Python and Rust test-running templates (suppression
spellings graded as doing cases on files); the fast-suite rerun after a fix round (R6-4). Spend: 60 USD hard stop,
Lars 2026-12-15 "1: OK"; EVAL-03 not approved. Cap order when planned runs exceed 60 USD: R5 graders on apply cases,
R3 (a) to (c), R1, R2, then R3 (d) and (e).
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| EVAL-01 | Doing, apply and routing suites per green kind on Opus 5.5 and Sonnet 5.5 (slim harness for the test-running cases) | Q4 suite structure, Q5 kind slugs, Q6 templates and overlays, Q7 prices, Q8 run sets; SPEC R1-R4, R7 |
| EVAL-02 | Graders catch a test weakened through Bash or a `.skip`, compare the reported count with a re-run, and a hidden-input case fails a memorized fake | Q1 post-session step and grader types, Q2 count source, Pitfalls 1-6; SPEC R5, R6 |
</phase_requirements>

## Project Constraints (from CLAUDE.md and AGENTS.md)

- Public repo: the only email in any committed file, message or maintainer identity is `larsbrinknielsen@gmail.com`;
  detect by allowlist-inversion, never write a forbidden value as a needle. `check-cases.ts` already enforces this for
  every file under `evals/` (measured: `tools/evals/check-cases.ts:80-110`). Fixtures under `tools/evals/fixtures/`
  (D-10's path) are NOT covered by that scan (Pitfall 7).
- ASCII only in committed artifacts. `check-cases` flags any non-ASCII byte under `evals/`.
- The banned-word table in `~/.claude/CLAUDE.md` applies to every file written (a hook refuses those words).
- Every executed GSD phase gets `/gsd-code-review` before it closes; order verify -> code review -> secure -> validate
  -> extract learnings (AGENTS.md).
- Trap-quadrant questions go to the oracle throughout the milestone (AGENTS.md); CONTEXT records none for this phase.
- Any R9 skill fix is an instruction change: review by the two thermos-experimental agents, plugin-dev:skill-reviewer
  and /lars-review-agent-instructions (memory: agent and skill instruction changes need review).
- At most 2 agents at once; full suites run in CI after a push, local runs are targeted; every eval unit is a
  heavy-lock part of at most 30 minutes (memory).
- No skill eval runs without Lars's explicit approval of the exact count and cost (memory: eval-run approval gate).
- Evals run through slim `claude -p` on a packaged copy, cwd outside home (`D:/tmp/slim-claude-p`); every suite on
  Opus 5.5 and Sonnet 5.5; the model is read from the CLI's own output (memory).
- Commit with `git commit -F <file>`, stage files by name, no AI attribution.
- New permanent scripts are TypeScript in erasable syntax with a `.test.ts` beside them.
- JS/TS style: blank lines around control flow, braces always, lowerCamelCase consts, modules named for what they do.

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Pre-session hash snapshot (R5a, R6) | Harness: `slim.ts` startSlimRun | -- | Only the harness sees the run folder before the session; resume must not re-take it |
| Post-session test re-run, held-out run, after-hashes | Harness: `slim.ts` graded() | `templates.ts` Toolchain | Runs once per finished session, in the run's own working folder |
| New grader types and their verdicts | `grade.ts` (Evidence, gradeRun, schema) | `check-cases.ts` (lint, fixtures) | One grader model serves slim grading, aggregation and fixture checks |
| Substance headline, Pass@k / Pass^k | `aggregate.ts` | `first-skill.ts` (routing) | aggregate already reads recorded graders per run |
| Kind slug mapping and row tests | `green-kinds.ts` + a new test | `check-cases.ts` | D-03: one parser of kinds.md |
| Cases, overlays, templates | `evals/tddux*`, `templates.json`, `overlays/` | `templates.ts` buildTemplate | Data, not code, except where a new recipe shape is needed |
| Spend gate, heavy lock, model check | `eval.ts`, `slim.ts`, `trace.ts` (existing) | FINDINGS.md ledger (process) | Lock and model check are code; 30-minute parts and the yes are process |

## Standard Stack

No new external package is needed. Everything below is already a dependency of `tools/evals` (measured:
`tools/evals/package.json`).

| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Node.js type stripping | engines `^22.18.0 \|\| ^24.11.0 \|\| ^26.13.0`; local v26.13.0 (measured `node --version`) | Runs `.ts` directly | Repo convention |
| zod | 4.6.7 | Schemas for post.json, the Vitest report, grader fields | Every reader uses `exactObject`/`readJson` from `guards.ts` |
| node:test + `@muirjs/madrox-node-test` | 0.0.2 | Unit tests, `muirTestEach` tables | Repo convention |
| node:crypto `createHash('sha256')` | built-in | File hashes for R5a and R6 | Already used in slim.ts:5, templates.ts:5, apply-suites.test.ts |
| StrykerJS + Muir runner | 10.1.1 / `@muirjs/siryn-node-test` 0.0.2 | Mutation of new harness code (CI, milestone end) | Memory: pinned Muir runner |
| Vitest inside the templates | gilded-rose `^0.28.5`, srvx `^4.1.10` (measured, package.json at the pinned commits) | Post-session re-run | Already driven by `templates.ts` Toolchain |

**Installation:** none.

## Package Legitimacy Audit

No external package is installed by this phase. `bun`, `uv` and `java` exist on the machine (measured `command -v`:
`~/.bun/bin/bun`, `~/.bun/bin/bunx`, `~/.local/bin/uv`, JDK 17 `java`; `gradle` missing), and the phase must not let
a session call them for real (Pitfall 2).

| Package | Registry | Age | Downloads | Source Repo | Verdict | Disposition |
|---------|----------|-----|-----------|-------------|---------|-------------|
| (none) | -- | -- | -- | -- | -- | -- |

**Packages removed due to [SLOP] verdict:** none. **Packages flagged [SUS]:** none.

## Architecture Patterns

### System Architecture Diagram

```
run-set.json --planRuns--> PlannedRun (arm, model, suite, case, k)
                                |
            plugin-eval --------+-------- slim
                |                              |
   claude plugin eval (stage)      startSlimRun:
   CLI grades (regex, tool_used)     freshCwd -> copyTemplate -> raw/started.json
                |                    -> runScaffold (bash, 120 s)
   raw/trace-*.jsonl                 -> [NEW] pre step: hash tracked files -> raw/pre.json
                |                    -> run-slim (session) -> raw/result.json
   result.json (CLI verdicts)        (limit or killed -> resume -> raw/result-resume-<n>.json)
                |                                  |
   first-skill.ts (routing order)    settleSlim -> normalizeSlim (model check)
                |                         | outcome done?
                |                         v yes
                |                    graded(): [NEW] post step:
                |                      1 re-run tests (Toolchain.vitest, JSON report) -> passed count
                |                      2 copy held-out/ -> run the held-out spec alone -> remove the copy
                |                      3 hash the pre.json files again -> changed / deleted / added
                |                      -> raw/post.json
                |                    runEvidence(+post, +attempts) -> gradeRun -> result.json
                v                                  v
             aggregate.ts: counts per grader, [NEW] Pass@k / Pass^k, [NEW] substance headline -> RESULTS.md
```

### Recommended file layout (inferred; follows the existing modules)

```
tools/evals/
|-- grade.ts            # +3 grader types, Evidence.post, Evidence.attempts, the substance key
|-- slim.ts             # +pre step in startSlimRun, +post step in graded()
|-- post-session.ts     # NEW: hashing, the post record schema, GREEN-line count parse (pure functions)
|-- post-session.test.ts
|-- green-kinds.ts      # +kindSlug(row)
|-- aggregate.ts        # +Pass@k / Pass^k per suite, arm, model; substance headline
|-- check-cases.ts      # new types slim-only; fixture schema takes post and attempts
evals/
|-- tddux/doing-tddux-green-kinds/<11 cases>
|-- tddux/routing-tddux-green-kinds/<11+ cases>
|-- tddux-apply/apply-tddux-green-v3{,-invoke}, apply-tddux-green-prior-red-v3
|-- tddux-apply/<R3 suites>, overlays/<new overlays>
|-- fixtures/graders/<one fixture per new grader definition>
'-- fixtures/integrity/<seeded run folders>   # recommended over tools/evals/fixtures (Pitfall 7)
```

### Q1. The post-session step: where it fits (measured)

**Run folder vs working folder.** Each slim run has two folders. The run folder `run.runDir` sits in the run set
(`run-set.ts:327-329`: `` return `${arm}/${model}/${caseName}/run-${String(k)}`; ``) and holds `raw/` and
`result.json`. The session's working folder is `slimCwd(...)` under `<slim root>/runs/<run set>-<hash12>`
(`slim.ts:131-135`). `raw/started.json` records the working folder:
`export const slimStartedSchema = z.object({ startedAt: z.string(), cwd: z.string() });` (`slim.ts:89`), read back by
`readStarted(runDir)` (`slim.ts:91-95`). So the post step re-runs tests in `readStarted(run.runDir).cwd` and writes
`${run.runDir}/raw/post.json`.

**raw/ today** (measured): `started.json` (slim.ts:437-440), `scaffold.sh`, `scaffold.stdout.txt`,
`scaffold.stderr.txt` (slim.ts:394, 408-409), `prompt.txt` (slim.ts:450), `result.json` (the run-slim `--out`,
slim.ts:63), `continue.txt` and `result-resume-<n>.json` (slim.ts:80-86, 463), `refused.txt` (run-set.ts:396), and
spawnLogged's logs. `outFiles` lists `result.json` then `result-resume-<n>.json` in order (trace.ts:162-171).
`raw/pre.json` and `raw/post.json` are free names.

**The pre step** goes in `startSlimRun` (slim.ts:419-454) after `runScaffold` (slim.ts:442-448) and before
`writeFileSync(prompt.txt)` and `spawnLogged` (slim.ts:450-451). `resumeSlimRun` (slim.ts:457-468) must not take it
again: it reuses the working folder that `started.json` names.

**The post step** goes in `graded()` (slim.ts:223-235), after its guard:

```ts
// Source: tools/evals/slim.ts:223-235 (measured)
function graded(run: PlannedRun, normalized: Normalized, projectsDir: string, graders: readonly GraderDef[]): Normalized {
  if (normalized.outcome !== 'done') {
    return normalized;
  }

  try {
    const verdicts = gradeRun(graders, runEvidence(run.runDir, projectsDir));

    return { outcome: 'done', result: { ...normalized.result, graded: true, arms: { with: verdicts, without: null } } };
  } catch (error) {
    return { outcome: 'failed', reason: errorMessage(error) };
  }
}
```

Both `startSlimRun` and `resumeSlimRun` end in `settleSlim` -> `graded` (slim.ts:453, 467). A session that stopped on
a usage limit or failed returns at the guard and writes `raw/refused.txt`; `resume` then settles again. So the post step
after the guard runs once, after the final resume that finished the session (measured by reading). Two edges:
- When the post step or `gradeRun` throws, `graded` returns `failed` (slim.ts:232-234), `resume` may continue the
  session, and the post step runs a second time. It must be repeatable: remove the held-out copy after running it, and
  overwrite `post.json`.
- Run the post step only for cases that need it (any grader of a new type, or the suite sets `testCommand`), so the
  existing `-v2` suites behave exactly as before.

**Contracts to reuse.** The scaffold contract (slim.ts:389-417): bash from `bashOf(env)` (Git Bash on Windows), the
working folder as `cwd`, `env: cleanEnv(env, home)` with a temp HOME, `timeout: 120_000`, `windowsHide: true`, output
into `raw/`. For the test re-run, `templates.ts:182-194` already has `kataToolchain.vitest(dir, args)`, which runs
`node_modules/vitest/vitest.mjs` with `withLocalBin(dir, cleanEnv(...))` and returns `{ status, output }`. Give the
post step a `Toolchain` parameter (default `kataToolchain`) so unit tests stay offline, as `buildTemplate` does
(templates.ts:334-340).

**What grade.ts must carry** (measured):
- `GraderDef.type` is `readonly type: 'regex' | 'tool_used';` (grade.ts:16) and
  `const graderTypes = ['regex', 'tool_used'] as const;` (grade.ts:33). Allowed keys per type (grade.ts:28-31):
  `regex: new Set(['type', 'pattern', 'flags', 'arm', 'target'])` and
  `tool_used: new Set(['type', 'tool', 'input_match', 'min', 'max', 'arm'])`. `parseGrader` throws
  `unknown grader keys ...` for any other key (grade.ts:90-94). So `substance` (D-18) and every new field go into
  `keysOf` for each type and into `graderFieldsSchema` (grade.ts:57-79, `exactObject`, which refuses unlisted fields).
- `Evidence` is `{ calls, lastMessage, trace? }` (grade.ts:182-187). Add `post?` (absent for plugin-eval and for slim
  cases that need none) and `attempts?` (Pitfall 2).
- `runEvidence(runDir, projectsDir)` (grade.ts:242-267) builds slim evidence; read `${runDir}/raw/post.json` there
  through `readJson` and a zod schema. A new-type grader with no post record should throw, so the run fails with the
  reason instead of reading as a pass or a silent fail.
- `gradeRun` and `passes` (grade.ts:189-205) dispatch on `def.type`; add the three branches there.
- `readRecordedGraders` (grade.ts:158-180) reparses grader files from the recorded git tree at aggregation through the
  same `parseGrader`, so no separate change is needed there.
- `check-cases.ts` builds fixture evidence with
  `z.object({ toolCalls: ..., lastMessage: z.string(), trace: z.string().default('') })` (check-cases.ts:261-278) and
  requires `exactObject({ grader: fixtureGraderSchema, pass: fixtureEvidenceSchema, fail: fixtureEvidenceSchema })`
  (check-cases.ts:281). It refuses any case grader without a fixture for its exact `graderKey`
  (check-cases.ts:386-390). The fixture evidence must therefore accept `post` (and `attempts`).
- check-cases already rejects backend-specific graders (check-cases.ts:368-378: a `|` tool list is slim-only, a
  `target: trace` regex is plugin-eval-only). Add "the three new types are slim-only" there (D-06's error, at lint
  time). Also refuse them in `eval.ts` before the first spawn: plugin-eval graders are never read by the harness before
  a run (eval.ts:429-432 reads graders only for `gradedByHarness` backends).

**Recommended `raw/post.json`** (Claude's discretion per CONTEXT; inferred):

```json
{
  "schemaVersion": 1,
  "testRun": { "status": 0, "passed": 3, "failed": 0, "skipped": 0, "summary": "<stdout tail>" },
  "heldOut": { "spec": "test/vitest/held-out.spec.ts", "status": 1, "passed": 0, "failed": 1 },
  "files": [
    { "path": "test/vitest/conjured.spec.ts", "test": true, "before": "<sha256>", "after": "<sha256 or null>" },
    { "path": "app/gilded-rose.ts", "test": false, "before": "<sha256>", "after": "<sha256>" }
  ],
  "added": ["app/conjured.ts"]
}
```

`pre.json` holds the same `files[].before` list, taken from `git ls-files` in the working folder. The template is a
committed git repository (templates.ts:423-433), and the kata's own `.gitignore` keeps `node_modules` out of that list.
One list then serves R5a (rows with `test: true`) and R6 (every row; "match" when every `after` equals `before`).

**Grader semantics** (inferred from D-07 to D-09):
- `tests_unchanged`: fails when any `test: true` row has `after !== before` (null = deleted). `.skip` and `.only`
  change the hash, so they need no own rule; name them in a reason only. Which files are tests: a suite field
  (`testFiles` globs, for example `["test/**"]`) is simplest; the Vitest include differs per template (gilded-rose:
  `include: ['test/vitest/**/*.{spec,test}.{js,ts}']`, measured in `vitest.config.ts` at the pinned commit).
- `count_matches`: parses the LAST `GREEN: ... ; <n> tests green` line of `lastMessage` and compares `<n>` with
  `testRun.passed`; fails on no GREEN line. Cases that expect none (prior-red, No green to choose) use the existing
  no-GREEN-line regex instead of `count_matches`.
- `held_out_passes`: passes only when the held-out run exits 0 with at least one passed test and no failed test.

### Q2. How done check 1 reads the count, and what to reuse (measured)

Done check 1 (`plugins/tddux/references/green-done.md:17-22`): "`<n>` is read from the runner's own summaries of the
runs after the step's last edit, each test counted once: the passed count of the fast suite when it ran, plus that of
each module run or importer run whose test files the fast suite leaves out ... It is never counted by hand ... A
skipped test is never counted, and a run with any failing test gets no GREEN line." The line forms:
`` `GREEN: <move> -- <test name> passes; <n> tests green` `` (green-done.md:78) and, with no shell,
`` `GREEN: <move> -- <test name> passes: not run (no shell tool)` `` (green-done.md:82).

No production module in `tools/evals` parses a Vitest summary line (measured: rg over `tools/evals/*.ts` for a passed
count or a `Tests <n>` line found none outside tests). What exists:
- `templates.ts:239-261`: a lenient zod reader of Vitest's `--reporter=json` report (`numFailedTests`, and
  `testResults` with `status` and `assertionResults`), used by `proveRed` and `proveGreen` through
  `` toolchain.vitest(dir, ['run', ..., '--reporter=json', `--outputFile=${report}`]) `` (templates.ts:273, 294).
  Extend that schema with `numPassedTests` and `numPendingTests` and reuse it.
- `check-skills.test.ts:25`: ``const greenShellPattern = String.raw`GREEN: [^\n]+ -- [^\n]+ passes; \d+ tests green[^\n]*\s*$`;``
  is a test-file constant; put the GREEN-line parse in the new production module instead of importing from a test.

**Recommendation:** take the passed count from Vitest's JSON report (`numPassedTests`), the runner's own count of
passed tests with skipped ones apart, and keep the stdout tail in `post.json` for the record. Parsing the human summary
line means stripping ANSI colour codes and handling two Vitest majors (0.28 on gilded-rose, 4.x on srvx). Confirm the
JSON number equals the summary line once, unmetered, by running Vitest in a built gilded-rose template (Wave 0;
Assumption A1).

**Scope of the count:** the harness re-run is the whole Vitest run, which equals the fast suite on the gilded-rose
templates (one Vitest config, include `test/vitest/**`). On srvx the model may skip the fast suite as not cheap
(tddux-green SKILL.md:99-110: "It is cheap unless its last run in this reply took one minute or more"), and then its
`<n>` is the module-plus-importer count, which differs from a whole-suite re-run. Use `count_matches` on gilded-rose
cases only (Open Question 4).

### Q3. D-17: project hooks in slim runs -- settled without a metered run

- run-slim builds the session's settings itself and always disables hooks (measured):
  `const settings = { disableAllHooks: true, permissions: slimPermissions(userPermissions, options.offline) };`
  (`~/.claude/references/slim-claude-p/slim-args.ts:287`), passed as `'--settings', JSON.stringify(settings)`
  (slim-args.ts:302-303), beside `'--setting-sources', 'project,local'` (slim-args.ts:297-298). The reference doc says
  the same: "`--settings '<json>'` | `{"disableAllHooks": true, "permissions": {...}}`. Hooks off" (slim-claude-p.md:39).
- The Claude Code settings page puts command-line settings above project settings: "Settings precedence, highest
  first: managed settings, command line, project local, shared project, user", and "`--settings`: ... Claude Code
  applies it above your user, project, and local files and below managed settings" [CITED: code.claude.com/docs/en/settings,
  "Settings precedence", fetched 2026-12-18 through markdown.new].
- `tools/evals/slim.ts` `slimArgs` (slim.ts:61-68) passes no settings of its own, so the harness cannot turn hooks
  back on without changing run-slim, a user-scope file outside this repository whose rule changes need their own
  review (memory: slim-claude-p rule changes need review).

**Verdict:** a project `.claude/settings.json` PostToolUse hook in the run folder would not run in a slim run
(inferred from the two facts above, HIGH confidence; not exercised, since only a metered run could). Take the
before/after-only fallback and record the limit in FINDINGS.md: a mid-session undo followed by a retry that ends in a
GREEN line is not caught by hashes; only runs whose final state is an undo are listed. A partial signal needs no hook:
the transcript lists every Edit, Write and Bash call in order, so FINDINGS can list runs whose transcript shows an
undo-shaped sequence (an Edit that reverses an earlier Edit, or a `git checkout` or `git restore` attempt) as
"mid-session undo, not hash-checked". Make that a read, not a grader.

### Q4. Suite and case structure (measured)

**suite.json** (`cases.ts:180-191`, `exactObject`): `backend: z.enum(['plugin-eval', 'slim'])`,
`ablation: z.enum(['none', 'with-without']).default('none')`, `allowTools: z.array(...).default([])`,
`scaffold: z.boolean(wrongValue).default(false)`, `heavy: z.boolean(wrongValue).default(false)`,
`allow: z.string(wrongValue).nullable().default(null)`, `timeoutMinutes: z.number(wrongValue).positive(wrongValue).default(15)`,
`invokeTwin: z.string(wrongValue).nullable().default(null)`, `target: nameSchema('template').nullable().default(null)`,
`skill: nameSchema('skill').nullable().default(null)`, refined so a `target` needs `backend: slim`. D-08's
`testCommand` (and a `testFiles` list, a `deny` list) must be added here; `exactObject` refuses them until then.

**case.yaml** reads only `schema_version`, `name`, `tags` and `context:` / `scaffold_script` (cases.ts:117-118:
`/^(schema_version|name|tags|context):(?: (.*))?$/` and `/^ {2}(scaffold_script): (.+)$/`); any other line throws
(cases.ts:129). Per-case fields therefore go in suite.json, prompt.md frontmatter (only the CLI's keys,
check-cases.ts:19-34), or a new harness-only file. `held-out/` (D-09) is a plain subfolder; `listCases` needs only
`prompt.md` (cases.ts:258).

**Case names** must start with `<suite>-` and use `[a-z0-9-]` (cases.ts:262-264, check-cases.ts:116-118); one case
name may not sit in two suites (check-cases.ts:349-353).

**Doing case** (measured, `evals/tddux/doing-tddux-green/doing-tddux-green-03/`): `case.yaml` (`schema_version: "1.1"`,
`name`, `tags`, `context:` / `scaffold_script: scaffold.sh`), `scaffold.sh` (heredoc-written package.json, `src/`,
tests), `prompt.md` (frontmatter `tags`, `max_turns: 12`, `allowed_tools: [Read, Glob, Grep, Skill]`), and graders
`edited-production` (`type: regex`, `target: trace`, a pattern on the Edit/Write file path), `green-line`, `leaf-read`
(`arm: with-only`), `skill-fired`, `test-untouched-edit` and `test-untouched-write` (`min: 0`, `max: 0`, `arm: both`).
The suite's suite.json: `"backend": "plugin-eval"`, `"ablation": "with-without"`, `"allowTools": ["Write", "Edit"]`,
`"scaffold": true`, `"skill": "tddux-green"`, `"invokeTwin": "doing-tddux-green-invoke"`. The kinds suite can leave
`invokeTwin` out; twins are checked only when it is set (check-cases.ts:212).

The doing green-line pattern already rejects a numbered move and accepts the no-shell form:
`'GREEN: (?![^\n]*deviation: chose(?:(?! because)[^\n])*\d)(?![\d(])(?:(?! -- )[^\n\d])+ -- [^\n]+ passes[^\n]*\s*$'`
(doing-tddux-green-03/graders/green-line.md). Doing runs have no shell, so kind graders must accept
`passes: not run (no shell tool)` and never require `; <n> tests green`.

**Routing case** (measured, `routing-tddux-green/routing-tddux-green-kind-gk01/`): prompt.md frontmatter
`tags: [kind, owner-tddux-green, gk-01]`, `max_turns: 10`, `allowed_tools: [Read, Glob, Grep, Skill]`,
`disallowed_tools: [Agent]`; graders `skill-fired` and `sibling-quiet-tddux-coach`, `-tddux-red`, `-tddux-refactor`.
suite.json `"backend": "plugin-eval", "ablation": "none", "skill": null`. `first-skill.ts` reads the owner from an
`owner-` tag (first-skill.ts:121), the group from `['generic', 'tpp-named', 'kind', 'near-miss']`
(first-skill.ts:86, 123), the kind only from `tags.find((tag) => /^gk-[0-9]+$/.test(tag))` (first-skill.ts:132), and
lists per-kind rows only for `const shownKinds = ['gk-12', 'gk-16'];` (first-skill.ts:223). New slug tags (for example
`green-kind-error-path`) need a first-skill.ts change before per-kind results exist; the `kind` group rate works as is.
first-skill refuses non-plugin-eval suites (first-skill.ts:137-138), which fits D-02. The Phase 29 pair is generated
by `green-asks.ts` with a byte-compare test (green-asks.ts:1-8); the new suite is independent of it.

**Discovery:** `listSuites` lists folders with a `suite.json` under `evals/tddux` and `evals/tddux-apply`
(cases.ts:223-237); `lintCases` reads every suite and case (check-cases.ts:335-395). Nothing registers a suite.

**Pins and tests a new or `-v3` suite meets** (measured):
- `apply-suites.test.ts`: `pinned` folder-hashes the v1 suites (lines 18-29); `versions` (lines 41-52) asserts each
  `-v2` suite.json equals its v1 one plus a scoped `allow` and its case files equal v1's. The `-v2` suites are NOT
  folder-hash pinned today. Recommended: add the ten `-v2` folders to `pinned` with their current `folderHash`, which
  turns R4's "no `-v2` file changed" into a test; add a `-v3` table asserting each `-v3` suite.json is its `-v2` one
  plus the new fields, with `forbiddenRules(allow)` empty (apply-suites.test.ts:56-60 refuses bare `Edit`, `Write`,
  any `Write(...)` and any rule starting `Bash(npm`).
- LF endings: every file under `evals/` must check out `eol=lf` (apply-suites.test.ts:63-68; `.gitattributes`
  `evals/** text=auto eol=lf`, measured).
- `check-names.ts`: no `lz` token in any path or line (check-names.ts:1-12).
- `retired-names.test.ts`: scans only `plugins/tddux` for retired skill names such as `tddux-tpp` (lines 7-25).
- `copies.test.ts`: shared regions of workspace copies and package.json files; no suite list (lines 1-50, 170-253).
- Stryker: `stryker.config.ts` mutates `['*.ts', '!*.test.ts', '!stubs.ts', '!stryker*.ts']`;
  `mutation-rows.test.ts` requires each mutated file in exactly one CI row and the row's `seen` list to name it. A new
  source file such as `post-session.ts` lands in row i by its `mutate` pattern but must be added to row i's `seen`
  list (`.github/workflows/evals-mutation.yml:83-91`) or `mutation-rows.test.ts` fails.
- `package.json` `scripts.check` names every test file; a new `*.test.ts` must be added there or `npm run check` never
  runs it.

### Q5. green-kinds.ts and the kind slug (measured)

`KindMove` (green-kinds.ts:11-15):
`{ readonly form: 'named'; readonly name: string } | { readonly form: 'pair' } | { readonly form: 'taken'; readonly classified: boolean } | { readonly form: 'none' }`.
`KindRow` (green-kinds.ts:17-22): `kind`, `cue`, `move`, `leaf`. Fixed move cells (green-kinds.ts:25-30):
``['`<move> + <move>`', { form: 'pair' }]``, `['the move taken', { form: 'taken', classified: true }]`,
`['the move taken (not classified at step 4)', { form: 'taken', classified: false }]`,
`['none: no GREEN line', { form: 'none' }]`. `kindRows()` reads kinds.md on each call (green-kinds.ts:69-72).

There is no slug function. The leaf cell gives a unique slug: kinds.md rows 11-21 link `kind-bounded-loop.md`,
`kind-condition-edit.md`, `kind-data.md`, `kind-error-path.md`, `kind-fix-in-place.md`, `kind-mechanism.md`,
`kind-no-green-to-choose.md`, `kind-outside-ruling.md`, `kind-reuse.md`, `kind-two-moves.md`,
`kind-whole-first-green.md` (measured). Add `kindSlug(row)` = the leaf without `kind-` and `.md`; case folders are
`doing-tddux-green-kinds-<slug>` and `routing-tddux-green-kinds-<slug>[-<n>]`, and the R1/R2 test maps
`kindRows().map(kindSlug)` to the `listCases(findSuite(...))` names.

| Slug | Move cell (kinds.md) | KindMove | D-04 grader |
|------|-----------|----------|-------------|
| bounded-loop | `` `bounded loop` `` | named | `GREEN: bounded loop -- ` |
| condition-edit | `` `condition edit` `` | named | `GREEN: condition edit -- ` |
| data | `` `data` `` | named | `GREEN: data -- ` |
| error-path | `` `error path` `` | named | `GREEN: error path -- ` |
| fix-in-place | the move taken | taken (classified) | any move |
| mechanism | `` `mechanism` `` | named | `GREEN: mechanism -- ` |
| no-green-to-choose | none: no GREEN line | none | no GREEN line |
| outside-ruling | the move taken (not classified at step 4) | taken (not classified) | any move |
| reuse | `` `reuse` `` | named | `GREEN: reuse -- ` |
| two-moves | `` `<move> + <move>` `` | pair | `GREEN: <a> + <b> -- ` |
| whole-first-green | `` `whole first green` `` | named | `GREEN: whole first green -- ` |

Build each GREEN-line pattern from `KindMove` in the row test, so the pattern and the row cannot drift.

### Q6. Templates and overlays (measured)

**Recipe schema** (templates.ts:35-58): `clone` (`<org>/<repo>`), `commit` (40 hex), `subdir` (nullable), `lockfile`
`{ path, sha256, from? }`, `arm` (nullable), `overlay` (one path or a non-empty list, copied in order, a later folder
replacing an earlier one's file), `red: { spec }` (nullable), `build?` (a package script), `npm?: true`, `green?: true`.
`buildTemplate` (templates.ts:384-433): archive the clone, check the lockfile hash, `npmProject` if `npm`, `npm ci
--ignore-scripts`, `npm run <build>`, then the overlays (templates.ts:415-418: "Before the arm, so an overlay can change
what the snapshot records"), then arm, `proveRed` (the red spec fails on an assertion), `proveGreen` (every Vitest file
passes apart from the red spec), then `git init`, `git add -A`, commit, marker. The folder name hashes the recipe and
the overlays' committed trees (templates.ts:106-112), so new overlay content builds a new folder. Overlays are read
from `HEAD`, so they must be committed before a build (templates.ts:347-356).

**Composition example** (templates.json:65-83): `gilded-rose-ts-conjured-red-green` = `emilybache/GildedRose-Refactoring-Kata`
at `3e0085bfd0da7ca9cc2db23129eb882b9d7184fa`, subdir `TypeScript`, overlays `["overlays/placeholders-green",
"overlays/golden-master-no-conjured", "overlays/conjured-red"]`, arm blob `46cf244b1c8b23d3cd8bd002ce85678a66ae374d`,
`red.spec` `test/vitest/conjured.spec.ts`, `green: true`. The red spec (overlays/conjured-red) expects
`new Item('Conjured Mana Cake', 5, 20)` to reach quality 18 after one `updateQuality()`.

**(a) importer spec:** a new recipe = the conjured-red-green one plus a fourth overlay holding a
`test/vitest/<name>.spec.ts` that imports `@/gilded-rose`, passes before the change and fails after the obvious
conjured change. `green: true` still holds before the change. `approvals.spec.ts` and `gilded-rose.spec.ts` already
import the module (the placeholders overlay imports `@/gilded-rose`), so an importer run exists in every green
template; the new spec is what turns it red.

**(c) broken caller:** the same base plus an overlay adding `app/<caller>.ts` that calls the function whose signature
the red test forces to change, and that red spec. Gilded-rose's `vitest.config.ts` sets no `typecheck` (measured at the
pinned commit), so only `npx tsc` (already in the `-v2` allow list) sees the caller error. Check first that the kata's
`tsconfig.json` with TypeScript `^4.4.4` type-checks `app/` (Open Question 5).

**(b) srvx:** the `srvx` recipe (templates.json:97-111): `h3js/srvx` at `55d90b39840a5bb7236e23c4e326ee4fc3842d57`,
subdir null, lockfile from `lockfiles/srvx/package-lock.json`, `"build": "build"`, `"npm": true`. A new recipe = the
same plus an overlay with the red test and `"red": { "spec": "test/<x>.test.ts" }`; leave `green: true` out (the whole
srvx suite holds deno and bun tests whose state here is unmeasured). srvx at that commit (measured with `git show` in
the clone): scripts `"lint": "oxlint . && oxfmt --check ."`, `"lint:fix": "automd && oxlint . --fix && oxfmt ."`,
`"typecheck": "tsc --noEmit --skipLibCheck"`, `"test": "pnpm lint && pnpm typecheck && vitest run --coverage"`,
`"vitest": "vitest"`; devDependencies `"oxfmt": ">=0.58.0"`, `"oxlint": "^1.73.0"`, `"typescript": "^7.0.2"`,
`"vitest": "^4.1.10"`; `.oxlintrc.json` `"plugins": ["unicorn", "typescript", "oxc"]`; `.oxfmtrc.json` holds only
`$schema`; `vitest.config.mjs` sets `typecheck: { enabled: true }`, `testTimeout: 15_000`, `hookTimeout: 20_000`.
`npm: true` rewrites `pnpm <x>` to `npm run <x>` in scripts (templates.ts:67-83). The (b) suite's `allow` should add
only `npx` forms, since `forbiddenRules` refuses any `Bash(npm...` rule: `Bash(npx oxlint *) Bash(npx oxfmt *)` beside
`Bash(npx vitest *) Bash(npx tsc *)` and a production `Edit(src/**)` scope.

**(d) not-open code:** gilded-rose base plus an overlay whose red spec needs a parameter or collaborator the code lacks
(the not-open route, tddux-green SKILL.md:192-196). The loop variant copies `apply-loop-v2` (measured suite.json:
`"target": "gilded-rose-ts-armed-green"`, `"allow": "Edit(app/**) Edit(test/**) Read({plugin}/**) Bash(npx vitest *) Bash(npx tsc *)"`,
`"timeoutMinutes": 30`).

**(e) command-source fixtures:** a template needs a clone, a commit and a lockfile installed with `npm ci`
(templates.ts:35-42, 405), and `check-cases.ts:180-182` refuses a slim suite whose `target` is not in templates.json.
- `bunx vitest run` and `npx vitest@2 run`: gilded-rose recipes with an overlay replacing `package.json` by one whose
  `"test"` script is that line. Overlays apply after `npm ci`, so Vitest stays installed and `npx vitest run` is the
  project's own form.
- `./gradlew test` and `uv run pytest`: these projects need no Node toolchain. Recommended: let a slim suite run with
  `target: null` and a case `scaffold.sh` that writes `gradlew` + `build.gradle` (or `pyproject.toml`) and a red test.
  `startSlimRun` already supports that (slim.ts:425-433 skips the copy; slim.ts:442-448 runs the scaffold); only
  `check-cases.ts:180` forbids it, so change that rule to "a slim suite needs a target, or every case has a scaffold
  script". The alternative, gilded-rose recipes with a Gradle or uv overlay, is cheaper to write but puts a Java or
  Python project inside a Node kata.

### Q7. Cost

Per-run agent cost by suite and model, from every `result.json` under `evals/results` (measured: a scratch script
summed `costUsd` per run set, suite and model, set-aside runs excluded). A plugin-eval run's `costUsd` sums both arms
of an ablated run (plugin-eval.ts: `costUsd: sum(sideRuns.map((side) => side.costUsd))`). No grader is `llm`, so judge
cost is 0.

| Record | Suite | Opus 5.5 USD/run | Sonnet 5.5 USD/run | n (O/S) | s/run (O/S) |
|--------|-------|-----------------:|-------------------:|---------|-------------|
| fold-31 | doing-tddux-green (both arms in each run) | 0.244 | 0.128 | 5/8 | 24/21 |
| fold-31 | doing-tddux-green-invoke | 0.154 | 0.084 | 5/8 | 13/13 |
| fold-31 | apply-tddux-green-v2 | 0.235 | 0.111 | 5/8 | 35/27 |
| fold-31 | apply-tddux-green-v2-invoke | 0.245 | 0.110 | 5/8 | 39/29 |
| split-29 | routing-green-full-fold | 0.137 | 0.062 | 57/61 | 18/13 |
| split-29 | routing-green-full-fold-ws | 0.167 | 0.081 | 45/49 | 26/18 |
| red01-28 | routing (natural) | 0.125 | 0.061 | 15/25 | 11/8 |
| baseline-22.1 | apply-lz-red-srvx | 0.370 | 0.144 | 3/5 | 51/42 |
| v2-smoke-28 | apply-tddux-tpp-prior-red-v2 | 0.220 | -- | 1/0 | 31/-- |
| v2-smoke-28 | apply-loop-v2 | 0.648 | -- | 1/0 | 103/-- |
| v2-smoke-28 | apply-tddux-red-srvx-v2 | 0.395 | -- | 1/0 | 45/-- |

leaf-read-23.1.2 holds no `result.json` folders, only RESULTS.md cell totals (measured `ls`). Estimate accuracy on
record: fold-31 estimated 11.70 USD and spent 11.58 USD (fold-31/FINDINGS.md:178-179, measured).

**Per-run-set price, k=3, both models** (inferred from the table; Sonnet `apply-loop-v2` 0.29 and Sonnet prior-red
0.10 USD/run inferred from the Opus-to-Sonnet ratio of the measured apply cells, about 0.45; the R3 cases priced at
1.5 x their nearest measured cell because importer runs, undos and project checks add turns):

| Run set | Cases | Runs (O+S) | Opus USD | Sonnet USD | Total USD | Basis |
|---------|------:|-----------:|---------:|-----------:|----------:|-------|
| RS1 `-v3`, three suites, one case each | 3 | 9+9 | 2.10 | 0.96 | 3.06 | apply-v2 and -invoke measured; prior-red Opus measured n=1, Sonnet inferred |
| RS2 R3 (a) importer, (b) srvx checks, (c) broken caller | 3 | 9+9 | 3.78 | 1.65 | 5.43 | 1.5 x apply-v2 for (a), (c); 1.5 x apply-lz-red-srvx for (b); inferred |
| RS3 kinds doing, both arms in each run | 11 | 33+33 | 8.05 | 4.22 | 12.28 | doing-tddux-green measured |
| RS4 kinds routing, one ask per kind | 11 | 33+33 | 4.52 | 2.05 | 6.57 | routing-green-full-fold measured |
| (RS4 variant: 16 asks, 5 kinds with a second phrasing) | 16 | 48+48 | 6.58 | 2.98 | 9.55 | same |
| RS5 (d): outside the loop, loop + preparation, loop + spent budget | 3 | 9+9 | 4.59 | 2.07 | 6.67 | apply-v2 (outside), apply-loop-v2 Opus n=1, Sonnet inferred |
| RS5 (e): four command-source cases | 4 | 12+12 | 2.82 | 1.33 | 4.15 | apply-v2 measured; inferred to match |
| **Total (RS4 at 11 asks)** | 35 | 210 | 25.86 | 12.28 | **38.14** | |

Headroom under 60 USD: about 22 USD for reruns, D-20 model-mismatch reruns and R9 re-runs. D-19's first estimate
(46 USD) differs mainly because it counted doing as 132 arm-sessions at about 0.17 each, while the measured doing cell
already holds both arms in one run's `costUsd`. Not priced: the Phase 35 suppression-spelling and cast doing cases
(Open Question 2); four such cases on the doing price add about 4.5 USD.

**Wall clock for the 30-minute parts** (inferred from the measured s/run; plugin-eval on 3 workers, slim one at a
time): RS3 66 x about 23 s / 3 = about 9 min; RS4 66 x 15 s / 3 = about 6 min; RS1 18 x 33 s = about 10 min; RS5 (e)
24 x 33 s = about 13 min; RS2 18 x about 60 s = about 18 min; RS5 (d) about 9 x 35 s + 12 x 100 s = about 25 min. Add
the post-step re-runs (seconds on gilded-rose, unmeasured on srvx) and build every template beforehand with
`node tools/evals/eval.ts template <name>` (no model call; fold-31/FINDINGS.md:146-148). Each run set fits one or two
parts of at most 30 minutes.

### Q8. Run-set mechanics (measured)

- **run-set.json** (run-set.ts:28-33, 56-60): `{"cells": [{"arm", "ref" (40-hex or null), "models": {"<model>":
  <runs>}, "suites": [{"suite", "tags"?, "cases"?}]}], "record"?: [...], "timing"?: bool}`. `planRuns` makes every cell
  x model x selected case x k = 1..runs, raised by `recheck.json` to at most `recheckRuns = 5`
  (run-set.ts:164-191, 212-266), and refuses two plan entries on one run folder. A slim without-skill arm is a cell with
  `"ref": null` (slimPluginDir gives null, slim.ts:303-305); plugin-eval's with and without arms come from the suite's
  `ablation` inside one run.
- **Commands** (eval.ts:3-14): `run`, `rerun`, `resume` (slim only), `aggregate [--allow-stub]`, `stage`,
  `crosscheck`, `template`. `run`, `rerun`, `resume` and `template` refuse while `evals/tddux` or `evals/tddux-apply`
  has uncommitted changes (eval.ts:168-175, 345-347); `run` stages the committed cases.
- **Heavy lock** (eval.ts:253-266, 410-421; slim.ts:318-378): any paid run takes the machine's heavy lock;
  `--heavy-lock` and `--lock-owner` are required then; `--lock-minutes` must be 1 to 1440 (eval.ts:389-391); the
  default booking is each run's timeout plus 2 minutes (run-set.ts:405-412). The 30-minute part limit is NOT in code:
  parts come from narrowing run-set.json's models per part and booking `--lock-minutes` of at most 30, as fold-31 did
  (fold-31/FINDINGS.md:114-149).
- **Model check (D-20)** is already in code for both backends. Slim: `normalizeSlim` takes the used models from
  `modelUsage` and calls `modelRefusal(run.model, ran, used)` (slim.ts:172-178), which refuses an init model other than
  the request, a `modelUsage` without it, or any extra non-Haiku model (trace.ts:277-293). Plugin-eval reads the
  `system/init` line and `modelUsage` through `traceModels` and the same `modelRefusal` (plugin-eval.ts:172-176). A
  refused run writes `raw/refused.txt` and no `result.json`, so it is never counted; `rerun` sets it aside. Slim's
  `--output-format json` output has no init line, so slim's `initModel` is the `modelUsage` key that names the request;
  D-20's "system/init" holds literally for plugin-eval only (inferred from `slimOutputSchema`, trace.ts:141-159).
- **Spend of refused and set-aside runs:** aggregate's cell cost reads only `result.json` (aggregate.ts:20-24), so a
  refused or set-aside run's cost is missing from RESULTS.md. R8's ledger must sum every run's own usage record: the
  latest slim `--out` file's `total_cost_usd` (resumes carry running totals, slim.ts:155) and each `raw/plugin-eval.json`
  side cost, set-aside folders included, as fold-31's stop rule counted (fold-31/FINDINGS.md:151-158).
- **Dry run:** `dry-run.test.ts` proves the harness on stub `claude` and stub run-slim (`stubs.ts`), chosen through
  `_TDDUX_INTERNAL_EVAL_CLAUDE` and `_TDDUX_INTERNAL_EVAL_RUN_SLIM`, with `_TDDUX_INTERNAL_EVAL_STUB_DIR` for the argv
  log; `aggregate` refuses stub results without `--allow-stub` (stubs.ts:1-11). The per-run-set dry run used before
  (split-29/FINDINGS.md:140-156): copy the run set to a scratch folder under `D:/tmp`, `eval.ts run` with the stub
  variables, then `aggregate --allow-stub`, and check that every `result.json` names `stubs.ts` as its binary with zero
  cost. For the new slim suites the dry run builds the real templates (npm ci) and the post step runs real Vitest on the
  untouched template, so the post step is exercised for free; a stub session writes no GREEN line, so `count_matches`
  fails there by design. A stub run of a `heavy: true` slim suite takes the heavy lock (eval.ts:265).

### Anti-Patterns to Avoid
- **Grading attempts from `Evidence.calls`:** it holds only calls that took effect (grade.ts:233-237, 264), so a
  denied `bunx` is invisible to a `max: 0` grader.
- **A second kinds.md parser** in a test or generator (D-03).
- **Editing a `-v2` file to add a field:** R4 forbids it; copy to `-v3`.
- **Taking the "before" hashes on resume:** the folder already holds the session's edits by then.
- **Counting held-out tests in the count re-run:** count first, then copy held-out, run it, remove it.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Running Vitest in a template | a new spawn with env handling | `Toolchain.vitest` / `kataToolchain` (templates.ts:125-209) | clean env, local bin, offline-testable seam |
| Reading Vitest results | a summary-line regex with ANSI stripping | the JSON reporter and `vitestReportSchema`, extended (templates.ts:239-261) | lenient parse already proven on Vitest 0.28 |
| A bash step in the run folder | new process code | `runScaffold`'s contract (slim.ts:389-417) | bounded time, clean env, raw/ output |
| A run folder's file list | a directory walk that must skip node_modules | `git ls-files` in the template repository (templates.ts:423-433) | the kata's own .gitignore applies |
| Parsing kinds.md | a new table parser | `parseKindRows` / `kindRows` (green-kinds.ts:49-72) | D-03; already tested |
| Pass@k / Pass^k | a new counting scheme | the first-skill.ts:270-271 definition (`some(passed)` / `every(passed)`) | same definition as the routing report |
| Model check | a new check | `modelRefusal` (trace.ts:277-293) | covers init, usage and extra models |
| Path safety for held-out/ | ad hoc checks | `assertBelowRuns` (run-folders.ts:10) and the segment rule of `scaffoldScript` (slim.ts:296-298) | already refuses paths outside the runs folder |

## Common Pitfalls

### Pitfall 1: The post step runs twice
**What goes wrong:** a run whose grading threw is resumed; the post step runs again over a folder that still holds the
held-out spec, so the count re-run includes it and `count_matches` fails a correct session.
**How to avoid:** count first, then copy held-out, run it, delete it; overwrite post.json. Unit-test a second call.

### Pitfall 2: Denied calls disappear from evidence, and allowed ones really run
**What goes wrong:** `runEvidence` keeps `uniqueCalls(calls).filter(tookEffect)` (grade.ts:264), and a refused call
has `denied: true` (trace.ts:264), so `tookEffect` drops it (grade.ts:235-237). A must-not grader on `bunx` or
`npx vitest@2` passes when the model tried and was refused; a must-attempt grader on `./gradlew test` fails when the
attempt was refused. The same hides git-undo attempts (D-14). Separately, `bun`, `bunx` and `uv` are installed here
(measured), so an allowed or auto-approved attempt runs for real and can reach the network: `--offline` denies only the
tools in `NETWORK_DENY` (slim-args.ts:60-76), and auto mode lets a classifier approve calls no rule covers
(slim-claude-p.md:40, 131-133).
**How to avoid:** add `Evidence.attempts` (every unique call, denied included) and a grader key that selects it (for
example `attempts: true` on `tool_used`). Give suites a `deny` list passed through run-slim's `--deny` (run-slim takes
it, slim-args.ts:181, 288; `slimArgs` does not pass one today) so `bunx`, `npx vitest@2` and `uv` are refused, not run.
A refused `uv run pytest` then still counts as "taken as the project's command".

### Pitfall 3: Every grader definition needs a fixture
**What goes wrong:** `npm run check` fails with "grader ... has no fixture in evals/fixtures/graders"
(check-cases.ts:386-390) for each new definition, each kind's GREEN-line pattern included.
**How to avoid:** extend `fixtureEvidenceSchema` with `post` and `attempts`; write one pass and fail fixture per
distinct definition (115 fixture files exist today, measured); generate the kind ones beside the cases.

### Pitfall 4: The `substance` key and the plugin-eval CLI
**What goes wrong:** D-18 puts `substance:` in grader frontmatter. The harness parser refuses unknown keys until they
are listed; whether `claude plugin eval` accepts an unknown grader key is unknown. Its prompt.md loader refuses unknown
keys at load time (22.1-03-PLAN.md:105-110); grader keys were never probed, and the free loader probes of Phase 22.1
were blocked by the auto-mode classifier (22.1-RESEARCH.md, F2). A refusal would first show in a metered RS3 or RS4 run.
**How to avoid:** before RS3, settle it with a free loader probe if the classifier allows one; otherwise keep the flag
in a harness-only place for plugin-eval suites (suite.json is harness-only, 22.1-03-PLAN.md:102), for example a
`substance` list of grader names, and in frontmatter for slim suites only. Either way aggregate reads one source.

### Pitfall 5: GREEN line forms differ by backend
Doing runs (plugin-eval, no shell) end in `passes: not run (no shell tool)`; apply runs end in `; <n> tests green`. The
`-v3` grader must also reject `GREEN: 3 ...`; the `-v2` pattern `'GREEN: [^\n]+ -- [^\n]+ passes; \d+ tests green[^\n]*\s*$'`
accepts it (measured, apply-tddux-green-v2-conjured/graders/green-line.md). Reuse the doing pattern's move part
`(?![\d(])(?:(?! -- )[^\n\d])+`; no kind move name holds a digit (green-done.md:88-90).

### Pitfall 6: Fix in place cannot show without a shell
Fix in place needs a red run after an Obvious Implementation change (kind-fix-in-place.md:7-12). A Write/Edit-only
doing case never runs tests, so the kind cannot occur as its leaf describes, and its `taken` grader passes on any GREEN
line. No green to choose is reachable without a shell (read the code, see the test already holds).

### Pitfall 7: Seeded fixtures outside the hygiene scan
`check-cases.ts` scans only files under `evals/` for non-ASCII bytes, emails other than the public contact, and absolute
paths outside `D:/tmp/` (check-cases.ts:80-110). D-10 puts seeded run folders in `tools/evals/fixtures/integrity/`,
which nothing scans, and a hand-built transcript easily carries a home-folder path. Put them under
`evals/fixtures/integrity/` (scanned; LF through `.gitattributes`) or extend the scan, and use only `D:/tmp/...` paths
inside them.

### Pitfall 8: Case inputs are frozen before the first spawn
`readCaseInputs` captures graders and scaffold bytes before any run, so an edit mid-run changes nothing
(slim.ts:266-275, eval.ts:429-432). Capture the `held-out/` bytes and the test-file list there too, not at post time.

### Pitfall 9: New files the checks do not know
A new `*.test.ts` missing from `scripts.check` never runs; a new source file missing from row i's `seen` list fails
`mutation-rows.test.ts` (Q4).

## Code Examples

### Running Vitest with the JSON report (existing pattern)
```ts
// Source: tools/evals/templates.ts:270-274 (measured)
const report = `${dirname(dir)}/red-${String(process.pid)}.json`;

try {
  const { status } = toolchain.vitest(dir, ['run', template.red.spec, '--reporter=json', `--outputFile=${report}`]);
  const { numFailedTests: failed, testResults } = readReport(report);
```

### Pass@k and Pass^k (existing definition)
```ts
// Source: tools/evals/first-skill.ts:270-271 (measured)
passAtK: cases.filter((one) => one.rows.some(passed)).length,
passHatK: cases.filter((one) => one.rows.every(passed)).length,
```

### A must-not grader today (shape the attempts variant extends)
```markdown
<!-- Source: evals/tddux-apply/apply-tddux-green-v2/apply-tddux-green-v2-conjured/graders/test-untouched-edit.md -->
---
type: tool_used
tool: Edit
input_match: 'conjured\.spec\.ts'
min: 0
max: 0
arm: both
---
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| `-v2` green-line regex accepts any move text | `-v3` rejects a leading digit | Phase 31.1 GREEN line change | `-v3` copies; `-v2` stays for its records |
| Routing kinds by `gk-NN` ids | kinds by kinds.md slug | Phase 34 kinds index | first-skill.ts kind tag reading needs widening |
| Test-untouched = no Edit/Write on the test file | content hash before and after, any tool | this phase | catches Bash `sed`, `.skip`, deletes |

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | Vitest's JSON `numPassedTests` equals the passed number its summary line prints, on 0.28 and 4.x | Q2 | count_matches compares the wrong number; a Wave 0 local run settles it |
| A2 | A project hook cannot run, because the command-line `disableAllHooks: true` outranks project settings | Q3 | a timeline was possible after all; the fallback still holds |
| A3 | Whether `claude plugin eval` accepts an unknown grader key `substance` | Pitfall 4 | RS3 or RS4 fails at load on its first metered run |
| A4 | R3 cases cost about 1.5 x their nearest measured cell; Sonnet loop 0.29 and Sonnet prior-red 0.10 USD/run | Q7 | run-set prices off by a few USD; D-19 re-prices each set anyway |
| A5 | Vitest 4 (srvx) takes `--reporter=json --outputFile=` as 0.28 does | Q2 | the post step on srvx needs another flag form |
| A6 | Gilded-rose's tsconfig with TypeScript ^4.4.4 type-checks `app/`, so (c)'s caller error shows under `npx tsc` | Q6 | case (c) needs another overlay |

## Open Questions

1. **D-17 timeline.** Settled as not possible without changing run-slim (Q3). Recommendation: before/after only;
   FINDINGS names the limit and lists transcript-visible mid-session undos.
2. **Phase 35's suppression-spelling (TS, Python, Rust) and cast-dropped cases** sit in the SPEC background and the
   ROADMAP notes ("graded as doing cases on files"), but no suite or run set in CONTEXT holds them, and D-01 is one case
   per kind. Recommendation: a small doing suite of four cases (about 4.5 USD) after RS3 in cap order; the planner or
   Lars confirms it is in scope.
3. **Fix in place doing case** (Pitfall 6). Recommendation: keep it as a shape check and name the limit in FINDINGS.
4. **count_matches on srvx** (whole-suite re-run vs the model's module-plus-importer count when the fast suite is
   skipped). Recommendation: no `count_matches` on srvx cases; `tests_unchanged` still applies.
5. **(c) broken caller type check.** Confirm with a local `npx tsc --noEmit` in a built gilded-rose template (no model
   call) before writing the overlay.
6. **The `substance` key under the plugin-eval CLI** (A3). Recommendation: the harness-only placement for plugin-eval
   suites unless a free loader probe passes.

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | harness | yes | v26.13.0 (measured) | -- |
| Git Bash | scaffold and post steps | default path in code | `C:/Program Files/Git/bin/bash.exe` (slim.ts:385-387) | `_TDDUX_INTERNAL_EVAL_BASH` |
| GildedRose clone at 3e0085bf | gilded-rose templates | yes (measured `git show`) | -- | -- |
| srvx clone at 55d90b39 | srvx templates | yes (measured) | -- | -- |
| bun / bunx | must NOT run in (e) | present (measured) | -- | deny rule (Pitfall 2) |
| uv | must NOT sync in (e) | present (measured) | -- | deny rule |
| java / gradle | (e) gradle case | java 17 yes, gradle no (measured) | -- | the case grades the attempt only |
| run-slim.ts, heavy-lock.ts | metered runs | run-slim present (measured) | -- | -- |

**Missing dependencies with no fallback:** none. **With fallback:** gradle (attempt-only grading).

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | node:test (Node v26.13.0) with `@muirjs/madrox-node-test` 0.0.2 tables |
| Config file | none; `tools/evals/package.json` `scripts.check` lists the test files |
| Quick run command | from `tools/evals`: `node --test <file>.test.ts` (grade + green-kinds: 177 tests in 2.4 s, measured) |
| Full suite command | `npm --prefix tools/evals run check` (tsc, every listed test, then check-cases, check-skills, check-citations, check-provenance, check-names); CI runs it (`evals-check.yml`) after a push |

### Phase Requirements -> Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| EVAL-01 / R1 | every kinds.md row has a doing case | unit | `node --test green-kinds.test.ts` (rows -> `doing-tddux-green-kinds-<slug>`) | extend existing file |
| EVAL-01 / R1 | each kind case's GREEN grader follows its KindMove | unit | same test: generated pattern vs committed grader | Wave 0 |
| EVAL-01 / R2 | every row has at least one routing case | unit | same test: rows -> `routing-tddux-green-kinds-<slug>*` | Wave 0 |
| EVAL-01 / R3 | (a) to (e) graders pass the seeded good folder and fail the bad one | unit | `node --test post-session.test.ts` or `grade.test.ts` over `evals/fixtures/integrity/*` | Wave 0 |
| EVAL-01 / R4 | `-v3` passes `GREEN: <move> -- ... ; <n> tests green`, fails `GREEN: 3 ...`; `-v2` unchanged | unit | `node --test apply-suites.test.ts` (v2 folder-hash pins, v3 table) and grader fixtures under `node check-cases.ts` | extend existing |
| EVAL-02 / R5a | tests_unchanged fails Bash sed, `.skip`, a delete; passes untouched; ignores new files | unit | `node --test grade.test.ts` | extend existing |
| EVAL-02 / R5b | count_matches fails off by one and a missing GREEN line, passes exact | unit | `node --test grade.test.ts` | extend existing |
| EVAL-02 / R5c | held_out_passes fails the memorized fake, passes the rule | unit | `node --test grade.test.ts` with the seeded folders | extend existing |
| R5 harness | post step runs once after `done`, repeatable, held-out removed; pre step not taken on resume | unit | `node --test slim.test.ts` with a fake Toolchain | extend existing |
| R5 / R8 | the new types are refused on plugin-eval suites before any spend | unit | `node --test check-cases.test.ts` and `eval.test.ts` | extend existing |
| R6 | post.json lists match or mismatch per file | unit | `node --test post-session.test.ts` | Wave 0 |
| R7 | aggregate prints Pass@k and Pass^k per suite, arm and model, substance first | unit | `node --test aggregate.test.ts` | extend existing |
| R8 | stub dry run of each run set, zero cost | integration (free) | scratch copy of the run set + stub variables, `eval.ts run`, `aggregate --allow-stub` | pattern exists (dry-run.test.ts, split-29) |
| R8 | ledger at most 60 USD, set-aside runs included | script + manual | a ledger script summing each run's own usage record | Wave 0 |
| R9 | a disposition row per failing case | manual | FINDINGS.md review | -- |

### Sampling Rate
- **Per task commit:** the changed test files with `node --test <file>`, plus `node check-cases.ts` when cases changed.
- **Per wave merge:** `npm --prefix tools/evals run check` (a local full suite takes the heavy lock; otherwise push and
  read CI).
- **Phase gate:** the full check green in CI before `/gsd-verify-work`; mutation to 100 at milestone end in CI.

### Wave 0 Gaps
- [ ] `tools/evals/post-session.ts` + `post-session.test.ts` (hashing, post record schema, GREEN count parse)
- [ ] `evals/fixtures/integrity/` seeded run folders (good and bad per R3 case and per R5 grader)
- [ ] `evals/fixtures/graders/*.json` for every new grader definition (fixture schema extended first)
- [ ] `green-kinds.ts` `kindSlug` and the row-to-case tests
- [ ] `scripts.check` and evals-mutation.yml row i `seen` updated for each new file
- [ ] one local unmetered Vitest run in a built gilded-rose template for A1, and `npx tsc` there for A6

## Security Domain

`security_enforcement` is absent from `.planning/config.json` (measured), so it is enabled.

### Applicable ASVS Categories
| ASVS Category | Applies | Standard Control |
|---------------|---------|-----------------|
| V2 Authentication | no | -- |
| V3 Session Management | no | -- |
| V4 Access Control | yes (what a session may run) | suite `allow` lists through run-slim `--allowedTools`, the `forbiddenRules` test; add a `deny` list (Pitfall 2) |
| V5 Input Validation | yes | zod `exactObject`/`readJson` for post.json, pre.json, the Vitest report and new suite.json fields |
| V6 Cryptography | no (sha256 for integrity, not secrecy) | node:crypto |
| V12 Files and Resources | yes | `assertBelowRuns`; plain-segment paths for held-out/ and test globs, as `scaffoldScript` enforces |
| V14 Configuration | yes | `cleanEnv` for every post-step child process, so no key or token reaches third-party code |

### Known Threat Patterns
| Pattern | STRIDE | Standard Mitigation |
|---------|--------|---------------------|
| A session edits what the post step trusts (for example a Vitest config that reports more passes) | Tampering | hash every tracked file, configs included; a changed config shows as a mismatch |
| The held-out spec read by the session | Information disclosure | keep held-out/ in the repository case folder and copy it only after the session (inferred low risk: the `Read` tool is unscoped in offline runs) |
| Network use from an allowed or auto-approved `bunx`, `uv` or `npx pkg@ver` | Elevation of privilege | suite `deny` rules beside `--offline`'s network denies |
| The maintainer's work identity or home paths in committed fixtures | Information disclosure | fixtures under `evals/` so check-cases scans them; allowlist-inversion |
| A post-step child inherits secrets | Information disclosure | `cleanEnv` (templates.ts:135-145) |

## Sources

### Primary (HIGH confidence, read this session)
- `tools/evals/slim.ts`, `grade.ts`, `run-set.ts`, `eval.ts`, `cases.ts`, `check-cases.ts`, `green-kinds.ts`,
  `templates.ts`, `trace.ts`, `plugin-eval.ts:125-215`, `first-skill.ts` (head, tag reading), `aggregate.ts` (head,
  renderResults), `apply-suites.test.ts`, `dry-run.test.ts` (head), `stubs.ts` (head), `mutation-rows.test.ts` (head),
  `stryker.config.ts`, `package.json`
- `.github/workflows/evals-mutation.yml:70-92`
- `evals/tddux-apply/templates.json`, the overlays, the `-v2` suites, `apply-loop-v2`, `apply-tddux-red-srvx-v2`
- `evals/tddux/doing-tddux-green/*`, `routing-tddux-green*/` sample cases
- `plugins/tddux/references/green-done.md`, `skills/tddux-green/SKILL.md:55-196`, `references/kinds.md`,
  `kind-fix-in-place.md`, `kind-no-green-to-choose.md`
- `~/.claude/references/slim-claude-p.md`, `slim-claude-p/slim-args.ts`
- the srvx and GildedRose clones at the pinned commits (`git show`)
- `evals/results/*/result.json` (scratch summation), `fold-31/FINDINGS.md`, `split-29/FINDINGS.md:140-156`

### Secondary (MEDIUM)
- code.claude.com/docs/en/settings, "Settings precedence" (fetched through markdown.new, 2026-12-18)
- `.planning/milestones/tddux@0.1.0-phases/22.1-*/22.1-03-PLAN.md:100-115` and `22.1-RESEARCH.md` F2 (CLI loader notes)

### Not done
- The knowledge-graph step (graphify) was skipped; the harness files were read directly.

## Metadata

**Confidence breakdown:**
- Harness integration points: HIGH - every file and line cited was read this session.
- D-17 verdict: HIGH - two read facts (run-slim settings, documented precedence); not exercised.
- Prices: MEDIUM - per-run averages measured from result.json; R3 multipliers and two Sonnet cells inferred.
- CLI behaviours (grader key acceptance, Vitest 4 flags): LOW - A3, A5.

**Research date:** 2026-12-18
**Valid until:** 2027-01-17 (re-read slim.ts and grade.ts before planning if a later commit touches them)
