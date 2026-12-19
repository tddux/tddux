---
phase: 29-split-decision
plan: 01
subsystem: testing
tags: [evals, plugin-eval, node-test, zod, routing, tddux-green]

requires:
  - phase: 29-split-decision
    provides: "29-SPEC.md, 29-CONTEXT.md (D-06, D-07, D-08, D-10), the existing port-cases.ts writer and run-set harness"
provides:
  - "tools/evals/green-asks.ts: arm table, D-08 expected owner, D-07 set check, the 15-ask source list, the shared template repo and the eight-suite generator CLI"
  - "tools/evals/first-skill.ts: skillCalls (ordered Skill calls of a trace) and the run-set reader CLI (planned runs, state, session model, first skill; refuses stub results without --allow-stub)"
  - "eight committed suites evals/tddux/routing-green-<arm>{,-ws}/, 15 base and 15 twin cases per arm"
  - "grader fixtures for tddux-green fired and quiet"
affects: [29-02, 29-03, 29-04, 29-05, 29-06, 29-07]

actuals:
  tokens: 236160   # chars/4 over the whole realized diff (944640 chars); the generated suites dominate. Hand-written code and config: 39507 chars, about 9900
  tasks: 2
  commits: 2
plan_head_before: e54ce114c5e5b6d763e44dcb4b3997b36255aca2
plan_head_after: 35501aa96df0671c3e98b265224926561d160923

tech-stack:
  added: []
  patterns:
    - "Generated plugin-eval suite pairs (base + scaffolded -ws) from one TS source list, with a byte-for-byte drift test"
    - "First Skill call read from raw/trace-with.jsonl via traceEvidence, since tool_used graders have no notion of order"

key-files:
  created:
    - tools/evals/green-asks.ts
    - tools/evals/green-asks.test.ts
    - tools/evals/first-skill.ts
    - tools/evals/first-skill.test.ts
    - evals/fixtures/graders/skill-fired-tddux-green.json
    - evals/fixtures/graders/quiet-tddux-green.json
    - evals/tddux/routing-green-{baseline,green-consults-tpp,tpp-consult-only,full-fold}{,-ws}/
  modified:
    - tools/evals/package.json
    - .github/workflows/evals-mutation.yml

key-decisions:
  - "Kind cases carry the kind as a padded tag (gk-01 ... gk-16); GreenAsk.kind holds that tag form, and greenKinds lists the eleven KIND-02 kinds in it"
  - "writeArmSuites takes the ask list as a third argument so tests can write a one-ask list; the CLI passes greenAsks"
  - "One shared template repo (a small node:test project, plain JavaScript) is scaffolded into every twin; every named test fails on it except gk-12's, which passes on arrival (GK-12 is no green to choose)"
  - "The generator CLI refuses a source list that fails the D-07 set check"
  - "first-skill.ts prints one space-separated line per planned run: arm, model, case, run-k, state, initModel, first skill; a run not done shows - for the last two"

patterns-established:
  - "Twin suites: writeSuite first, then case.yaml and scaffold.sh per case (writeSuite removes and rewrites the case folder)"

requirements-completed: [SPLIT-01]

coverage:
  - id: D1
    description: "Tracer: generic-1 travels from the source list through the committed suites and a zero-spend stubs run to a first-skill.ts row per run naming model and first Skill call"
    requirement: SPLIT-01
    verification:
      - kind: integration
        ref: "_TDDUX_INTERNAL_EVAL_CLAUDE=<worktree>/tools/evals/stubs.ts _TDDUX_INTERNAL_EVAL_STUB_DIR=D:/tmp/split-29/tracer-stub node tools/evals/eval.ts run D:/tmp/split-29/tracer-29 && node tools/evals/first-skill.ts D:/tmp/split-29/tracer-29 --allow-stub"
        status: pass
    human_judgment: false
  - id: D2
    description: "D-06/D-07/D-08: 15 asks (2 generic, 2 TPP-named, 11 KIND-02 kinds) each with a twin, an owner tag per arm, identical prompts across arms, committed suites equal to the generator output"
    requirement: SPLIT-01
    verification:
      - kind: unit
        ref: "tools/evals/green-asks.test.ts (25 tests)"
        status: pass
      - kind: other
        ref: "node tools/evals/check-cases.ts"
        status: pass
    human_judgment: false
  - id: D3
    description: "skillCalls and the run-set reader (order, prefix strip, malformed input skipped, stub refusal)"
    requirement: SPLIT-01
    verification:
      - kind: unit
        ref: "tools/evals/first-skill.test.ts (6 tests)"
        status: pass
    human_judgment: false
  - id: D4
    description: "Prompt wording of the 15 asks and their twins reads as short human requests that do not lead the router"
    verification: []
    human_judgment: true
    rationale: "Wording quality is a judgment; D-05 and the AFK log route the suites' prompts and graders through /lars-review-agent-instructions at the end of plan 02"

duration: 17min
completed: 2026-12-13
status: complete
---

# Phase 29 Plan 01: Green-ask case set and first-Skill reader Summary

**A generator writes 15 green asks and their scaffolded twins into eight committed plugin-eval suites (one pair per arm, graders by D-08 owner), and first-skill.ts reads each run's first Skill call from the CLI's trace; a stubs tracer proved the path end to end at zero spend.**

## Performance

- **Duration:** 17 min
- **Started:** 2026-12-13T14:05:57Z
- **Completed:** 2026-12-13T14:22:40Z
- **Tasks:** 2
- **Files modified:** 6 hand-written or edited files, plus 728 generated suite files

## Accomplishments

- `tools/evals/green-asks.ts`: `arms`, `armSkills` (D-02 folder sets), `expectedOwner` (D-08), `greenKinds` and `setProblems` (D-07 set check), `greenAsks` (generic-1/2, tpp-1/2, kind-gk01 ... kind-gk16), `template` plus `scaffoldScript`, and `writeArmSuites`, which reuses port-cases' `writeSuite`, `triggerSettings` and `PortedCase` (no second grader writer). CLI prints `routing-green-<arm>: 15 cases` for all eight suites.
- `tools/evals/first-skill.ts`: `skillCalls` (Skill calls in trace order via `traceEvidence`, zod `safeParse`, prefix stripped) and `runLines` plus a CLI over `planRuns(readRunSet(dir), evalsRoots(evalRepo(env)))`; refuses a stub result (`isStubBinary`) without `--allow-stub`.
- Tracer (Task 1, before expansion): scratch run set `D:/tmp/split-29/tracer-29` (cell baseline, ref beda28fc..., sonnet x1, both baseline suites) ran on the stubs backend; the reader printed `planned runs: 2` and both runs `done claude-sonnet-5-5 none`; without `--allow-stub` it exited 1 naming `baseline/claude-sonnet-5-5/routing-green-baseline-generic-1/run-1`. The stub argv log shows `--scaffold` on the twin run only.
- The template was scaffolded into a scratch folder and run with `node --test`: 28 tests, 14 fail (one per red ask), and gk-12's zero-price test passes on arrival as intended.

## Task Commits

1. **Task 1: Tracer -- one green ask from source list to a first-Skill row on a stubs run** - `414543f0` (feat)
2. **Task 2: The full green-ask case set (D-07, D-08) with shape and drift tests** - `35501aa9` (feat)

**Plan metadata:** the SUMMARY commit that follows these.

## Files Created/Modified

- `tools/evals/green-asks.ts` - case source list, arm table, set check, template repo, suite writer and CLI
- `tools/evals/green-asks.test.ts` - owner table, writer shape, graders, scaffold text, set check, per-arm owner tags, order independence, shared stems and identical prompts, template path safety, byte-for-byte drift over all eight suites
- `tools/evals/first-skill.ts` - ordered Skill-call reader and the run-set reader CLI
- `tools/evals/first-skill.test.ts` - trace order, prefix strip, malformed input, new/done runs, stub refusal
- `evals/fixtures/graders/skill-fired-tddux-green.json`, `quiet-tddux-green.json` - one pass and one fail evidence each (the fired fixture's fail uses `tddux-green-done` to pin the closing-quote boundary)
- `evals/tddux/routing-green-*/` - eight generated suites, 120 case folders
- `tools/evals/package.json` - `green-asks.test.ts first-skill.test.ts` appended to the `node --test` list in `check`
- `.github/workflows/evals-mutation.yml` - row i `seen` gains `first-skill.ts` and `green-asks.ts` in alphabetical position

## Decisions Made

See `key-decisions` in the frontmatter. In short: padded kind tags (`gk-01`), an explicit ask-list argument on the writer, one shared template repo whose tests fail except GK-12's, and a generator that refuses a list failing the set check.

## Verification

- `node --test tools/evals/green-asks.test.ts tools/evals/first-skill.test.ts tools/evals/mutation-rows.test.ts tools/evals/port-cases.test.ts`: tests 98, pass 98, fail 0.
- `node tools/evals/check-cases.ts`: `OK - 42 suites, 325 cases, 117 grader definitions, 117 fixtures`.
- `tsc -p tools/evals/tsconfig.json --noEmit`: exit 0.
- `git diff --quiet beda28fc769eed681f76ec7d76b863ce94151be3..HEAD -- plugins/tddux`: exit 0.
- Drift guard shown to bite: a one-word hand edit to `routing-green-full-fold-ws-kind-gk16/prompt.md` failed the drift test naming that file and line 8; the edit was reverted.
- Hygiene: no email-shaped token in any new file (positive control: the scan finds the one in `dry-run.test.ts`); no non-ASCII byte; no banned word.
- Full `npm --prefix tools/evals run check`: NOT run here (the brief forbids it on the shared machine); left to CI evals-check after push or to the orchestrator under the heavy lock.

## Test-first record

21 red-green cycles and 4 test-after pins, logged at
`C:\Users\LARSGY~1\AppData\Local\Temp\claude\2ab0ddc7f3bc9bac\eb5dc786-46cb-4f54-ba2f-01195618b0f1\scratchpad\exec-29-01\cycle-log.txt`.
The tddux plugin is disabled in this repository, so the cycle followed the working-copy SKILL.md files read once.
The Task 2 pins (owner per arm, order, shared stems, template paths) and the drift table landed in one edit; only the
drift rows were red, all four for the same reason (committed suites still held the one-ask tracer set).

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 1 - Bug in plan] Acceptance count 240 is 120**
- **Found during:** Task 2 acceptance check
- **Issue:** `ls -d evals/tddux/routing-green-*/routing-green-* | wc -l` is specified as 240 "(8 suites x 15 cases)", but 8 x 15 is 120; the plan's own done line says 30 cases per arm, which is 4 x 30 = 120.
- **Fix:** none needed in code; the command prints 120, which matches 8 suites x 15 cases.
- **Committed in:** n/a

**2. [Rule 3 - Blocking] Writer signature takes the ask list**
- **Found during:** Task 1
- **Issue:** the behaviour asks for a one-ask list written into a temp root, which `writeArmSuites(root, arm)` cannot express once the module list grows.
- **Fix:** `writeArmSuites(root, arm, asks)`; the CLI passes `greenAsks`.
- **Committed in:** 414543f0

**3. [Rule 2 - Missing critical] Generator refuses a list failing the set check**
- **Found during:** Task 2
- **Fix:** the CLI throws `the green-ask list fails its set check: ...` before writing anything.
- **Committed in:** 35501aa9

### Other notes

- `scaffold.sh` is written with mode 0o755, but on this Windows checkout git records new files as 100644, the same mode the hand-written `trigger-tddux-refactor-ws` analog has; no test asserts the bit (Windows has none to read).
- The plan says to run in the main checkout; the orchestrator dispatched a worktree, so `tools/evals/node_modules` is a junction to the main checkout's (git-ignored, not committed).

---

**Total deviations:** 3 auto-fixed (1 plan arithmetic, 1 blocking, 1 missing critical)
**Impact on plan:** none on scope; the case set and reader are as specified.

## Issues Encountered

- The worktree isolation guard refused compound shell commands that mention `.github` paths or the word `eval` in a path; split into single commands.
- The generated suites are large (about 27k inserted lines), because each of the 60 twin cases carries the full template scaffold (about 430 lines). This follows the per-case `scaffold_script` layout the harness reads.

## Known Stubs

None. `src/csv.js` in the template throws `not implemented` on purpose: it is the red state the GK-9 twin asks to make pass.

## User Setup Required

None - no external service configuration required.

## Next Phase Readiness

- Plan 02 can cut the variant branches and review the suites' prompts and graders with `/lars-review-agent-instructions` (D-05); any wording change goes through `green-asks.ts` and a regenerate, and the drift test fails on a hand edit.
- Plan 03 extends `first-skill.ts` (keeps `skillCalls`); tags carry group, `owner-<skill>`, the `gk-NN` kind and `twin`.
- Scratch folders `D:/tmp/split-29/tracer-29` and `D:/tmp/split-29/tracer-stub` hold the tracer's stub results, outside the repository.

## Self-Check: PASSED

- All six created module, test and fixture files exist; both task commits (`414543f0`, `35501aa9`) are on
  `worktree-agent-ae8d4618016bd24da`; this SUMMARY holds no non-ASCII byte, no email-shaped token and no banned word.

---
*Phase: 29-split-decision*
*Completed: 2026-12-13*
