---
phase: 29-split-decision
plan: 02
subsystem: testing
tags: [evals, plugin-eval, node-test, routing, tddux-green, split-spike, variants]

requires:
  - phase: 29-split-decision
    provides: "29-01: green-asks.ts, first-skill.ts, the eight routing-green suites; 29-SPEC.md and 29-CONTEXT.md (D-02, D-05, D-08, D-10); 29-INSTRUCTION-REVIEW.md (R1-R16)"
provides:
  - "three local spike branches on beda28fc, one commit each: spike/v0.1.2-green-consults-tpp ddd64b6b, spike/v0.1.2-tpp-consult-only 8cc3b6bf, spike/v0.1.2-full-fold 3ef25944"
  - "tools/evals/variants.ts: the variant check (per-arm skill folders, description cap, ASCII, sibling names, frontmatter fields, the tpp-consult-only pairing, distinct plugin trees) and the run-set cell check (baseline = HEAD's plugin tree, each variant ref = its branch tip)"
  - "green-asks.ts review fixes: no consult grader (R3, R4) and a near-miss group of four plain asks (R5); suites regenerated, 19 base and 15 twin cases per arm"
  - "first-skill.ts: a pass/fail column read from the case's owner- or avoid- tag"
affects: [29-03, 29-04, 29-05, 29-06, 29-07]

actuals:
  tokens: 53198    # chars/4 over the realized diff: agent branch 4b9f1797..HEAD (107365 chars) plus the three spike diffs against beda28fc (30607 + 30690 + 44128)
  tasks: 2         # tasks 1 and 2; task 3 (the D-05 review) was the orchestrator's, and its fixes are recorded below
  commits: 2
plan_head_before: 4b9f179742b5a6134e3f0e87846952b5989abff7
plan_head_after: b97a897227e55373aff6660dd39c481cc2c774b8

tech-stack:
  added: []
  patterns:
    - "Spike variants as single-commit local branches on a fixed base, checked by a script that reads them through git (rev-parse, show, diff --relative, pluginTree) instead of a checkout"
    - "Case tags carry the headline verdict: owner-<skill> passes when that skill is first, avoid-<skill> passes when anything else is first"

key-files:
  created:
    - tools/evals/variants.ts
    - tools/evals/variants.test.ts
    - evals/tddux/routing-green-{baseline,green-consults-tpp,tpp-consult-only,full-fold}/routing-green-<arm>-near-{next-test,clean-up,explain,bug-fix}/
  modified:
    - tools/evals/check-skills.ts
    - tools/evals/green-asks.ts
    - tools/evals/green-asks.test.ts
    - tools/evals/first-skill.ts
    - tools/evals/first-skill.test.ts
    - tools/evals/package.json
    - .github/workflows/evals-mutation.yml
    - evals/tddux/routing-green-*/ (56 consult graders removed, 16 near-miss cases added)

key-decisions:
  - "The baseline cell is checked against HEAD's plugin tree, not against beda28fc, so the icon commit 81fb44f3 on HEAD needed no change in variants.ts"
  - "R3/R4: a skill the run may load beside the owner by design gets no quiet grader (D-10): tddux-tpp under a tddux-green case in both consult arms, and tddux-green under a TPP-named case in tpp-consult-only"
  - "R5: the near-miss bug-fix ask has no expected skill; it is tagged avoid-<green owner> (tddux-tpp in baseline, tddux-green elsewhere) and graded only by that owner staying quiet; first-skill.ts grades it pass on any other first skill, none included"
  - "R7 in tddux-tpp's consult-arm body: branch (b) says tddux-green owns the green step and loads this skill, so go on to step 2 here, which keeps a loaded tddux-tpp from handing the step back to tddux-green"
  - "The first-skill.ts line gains a seventh column (pass, fail or -); a run not done prints - for the last three"

patterns-established:
  - "A spike branch is amended in place (one commit on its base); tpp-consult-only is rebuilt as green-consults-tpp's tree plus one frontmatter line, which variants.ts checks"

requirements-completed: [SPLIT-01]

coverage:
  - id: D1
    description: "variants.ts passes on the three new spike tips and the baseline, and fails on each problem it names (folders, cap, ASCII, siblings, fields, pairing, equal trees, run-set cells)"
    requirement: SPLIT-01
    verification:
      - kind: unit
        ref: "tools/evals/variants.test.ts (37 tests)"
        status: pass
      - kind: other
        ref: "node tools/evals/variants.ts -> variants: 3 variant refs and the baseline OK"
        status: pass
    human_judgment: false
  - id: D2
    description: "Each spike tip stages and passes claude plugin validate --strict with no warning (icon present), and its SKILL.md frontmatter lints clean"
    requirement: SPLIT-01
    verification:
      - kind: other
        ref: "node tools/evals/eval.ts stage spike/v0.1.2-<arm>; claude plugin validate --strict dist/eval/<sha12>/tddux-d6704e41771f; lint-frontmatter.ts over 14 files: 0 errors, 0 warnings"
        status: pass
    human_judgment: false
  - id: D3
    description: "Review fixes R3, R4, R5 in the generator and the first-skill outcome, with the regenerated suites equal to the generator output"
    requirement: SPLIT-01
    verification:
      - kind: unit
        ref: "tools/evals/green-asks.test.ts (35 tests), tools/evals/first-skill.test.ts (10 tests)"
        status: pass
      - kind: other
        ref: "node tools/evals/check-cases.ts -> OK - 42 suites, 341 cases"
        status: pass
    human_judgment: false
  - id: D4
    description: "R1, R2: full-fold's tddux-green, tddux-red and tddux-refactor descriptions match green-consults-tpp's sentence for sentence except the TPP clause"
    requirement: SPLIT-01
    verification:
      - kind: other
        ref: "scratch desc-diff.ts over ddd64b6b and 3ef25944: only the TPP sentence of tddux-green and the tddux-tpp clause of the red and refactor green-step exclusions differ"
        status: pass
    human_judgment: false
  - id: D5
    description: "The near-miss prompts read as short human asks that do not lead the router"
    verification: []
    human_judgment: true
    rationale: "Wording quality is a judgment; the four prompts were written after the D-05 review and have not been reviewed"

duration: about 52min (start not recorded; first task commit 14:47Z, end 15:17Z, plus the review wait)
completed: 2026-12-13
status: complete
---

# Phase 29 Plan 02: Variant refs and the D-05 review fixes Summary

**Three single-commit spike branches on beda28fc (ddd64b6b, 8cc3b6bf, 3ef25944) hold the green-consults-tpp, tpp-consult-only and full-fold arms; variants.ts checks them and the run-set cells; the D-05 review's before-stage-1 fixes are in the spike text, the generator and first-skill.ts.**

## Performance

- **Duration:** about 52 min of work (start not recorded), across the D-05 review checkpoint
- **Completed:** 2026-12-13T15:17Z
- **Tasks:** 2 (task 3, the D-05 review, was the orchestrator's: 4b9f1797)
- **Files modified:** 9 hand-written files on the agent branch, 92 generated suite files touched; 7, 7 and 14 files on the three spike branches

## Spike branches (local, never pushed or merged)

| Arm | Branch | Commit | Descriptions (chars, cap 1536) |
|-----|--------|--------|--------------------------------|
| green-consults-tpp | `spike/v0.1.2-green-consults-tpp` | `ddd64b6bb658d13e1f2f6c66a9e21d9efaad7fa1` | coach 1366, green 1254, red 1476, refactor 1519, tpp 1151 |
| tpp-consult-only | `spike/v0.1.2-tpp-consult-only` | `8cc3b6bf754ab896fefb296a26449ab93f30b27a` | same as green-consults-tpp; tddux-tpp adds `user-invocable: false` |
| full-fold | `spike/v0.1.2-full-fold` | `3ef259448674792a86c6fb6f9d91157402d3042e` | coach 1368, green 1268, red 1426, refactor 1466 |

The checkpoint's SHAs (ea669c3d, 6ee3eb1f, 39989826) are replaced: each branch was amended in place and still has
one commit on beda28fc. Staged copies: `dist/eval/{ddd64b6bb658,8cc3b6bf754a,3ef259448674}/tddux-d6704e41771f`
(git-ignored).

## Accomplishments

- Task 1 (`7aa193c1`, rebased from `acdced39`): `tools/evals/variants.ts` and 37 tests; `descriptionCap` exported from
  check-skills.ts; the test file added to `check`; variants.ts excluded in mutation row i.
- Task 2: the three spike branches (see the table).
- Review fixes (`b97a8972` on the agent branch, amends on the spike branches):
  - **R1, R2** (full-fold): tddux-green's description now uses green-consults-tpp's generic claim ("make a failing
    test pass, get a red test green, fix the code so a test passes, or find the minimal change that turns the bar
    green, even when they never say TDD or green") and its red, refactor and coach exclusions; the carried-over "not
    about choosing the next transformation during TDD" exclusion is gone. Only the TPP sentence differs. tddux-red's
    and tddux-refactor's green-step exclusions match the consult arm's except the tddux-tpp clause.
  - **R3**: in both consult arms a tddux-green case has no `sibling-quiet-tddux-tpp` grader.
  - **R4** (generator part): under tpp-consult-only a TPP-named case has no `sibling-quiet-tddux-green` grader. The
    separate reporting outcome waits for stage 2, as the review says.
  - **R5**: four plain near-miss asks, no -ws twins: `near-next-test` (tddux-red), `near-clean-up`
    (tddux-refactor), `near-explain` (tddux-coach), `near-bug-fix` (no tddux skill expected; `avoid-<green
    owner>`). Each grades the expected sibling fired, where there is one, and the arm's green owner quiet.
    `setProblems` requires at least four. first-skill.ts grades the headline from the tags.
  - **R7** (consult arms): the routing lines in the tddux-red, tddux-refactor and tddux-tpp bodies name tddux-green
    as the green-step owner; plugin.json names tddux-green in all three variants.
  - **R8**: the consult-arm tddux-tpp description says "tddux-green consults it for the transformation; a plain ask
    to make a failing test pass that names no transformation goes to tddux-green".
  - **Icon**: `plugins/tddux/.claude-plugin/icon.png` from 81fb44f3 on every spike branch, so the arms differ from
    the baseline in skill text and the manifest description only; ICON_MISSING is gone from `validate --strict`.

## Cost of the near-miss group (from 29-INSTRUCTION-REVIEW.md)

4 cases x 3 stage-1 arms x 2 models x 3 runs = 72 runs, about 6-13 USD at the per-run means in 29-RESEARCH.md.
Stage 1 goes from 540 to 612 runs (maximum with Sonnet at 5: 720 to 816); stage 2 adds 24 (180 to 204). Plan 03
writes the new counts and the worst case before any paid part.

## Task Commits

1. **Task 1: the variant check** - `7aa193c1` (feat; was `acdced39` before the rebase onto gsd/v0.1.2)
2. **Task 2: the three spike branches** - on the spike branches only: `ddd64b6b`, `8cc3b6bf`, `3ef25944`
3. **Review fixes R3, R4, R5** - `b97a8972` (feat)

**Plan metadata:** the SUMMARY commit that follows these.

## Verification

- `node --test` over variants, green-asks, first-skill, check-names, check-cases and check-skills tests: 317 pass, 0 fail.
- `tsc --noEmit -p tools/evals`: exit 0.
- `node tools/evals/variants.ts`: `variants: 3 variant refs and the baseline OK`.
- `node tools/evals/check-cases.ts`: `OK - 42 suites, 341 cases, 117 grader definitions, 117 fixtures`;
  check-names, check-skills, check-provenance and check-citations OK.
- `claude plugin validate --strict` on each staged tip: passed, no warning.
- lint-frontmatter over the 14 staged SKILL.md files: 0 errors, 0 warnings.
- Hygiene: the only email-shaped token in the agent-branch and spike diffs is the approved gmail; author and
  committer of every new commit is that gmail; no non-ASCII byte and no banned word in added lines (positive control:
  the same pipeline counts 72 `tddux-green` hits on the full-fold diff).
- Full `npm --prefix tools/evals run check`: NOT run (shared-machine heavy lock; the brief forbids it).

## Test-first record

33 cycles and 4 test-after pins, logged at
`C:\Users\LARSGY~1\AppData\Local\Temp\claude\2ab0ddc7f3bc9bac\eb5dc786-46cb-4f54-ba2f-01195618b0f1\scratchpad\exec-29-02\cycle-log.txt`.
Cycles 24, 29 and 31-32 batched two to five tests in one edit, as the log notes. The tddux plugin is disabled in this
repository, so the cycle followed the working-copy SKILL.md files.

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 3 - Blocking] Variant worktrees under D:/tmp were refused**
- **Found during:** Task 2
- **Issue:** the worktree path guard blocks writes outside this agent's worktree, so `D:/tmp/split-29/wt-<variant>` could not be edited.
- **Fix:** removed the empty D:/tmp worktree; each spike branch was created at beda28fc and edited by `git switch` inside this worktree, then the agent branch was switched back. Only `plugins/tddux/**` changed on the spike branches.

**2. [Rule 1 - Bug] full-fold's plugin.json still named tddux-tpp**
- **Found during:** R7
- **Issue:** the full-fold rename covered the skills, references and README but not the manifest description.
- **Fix:** plugin.json names tddux-green in all three variants (folded into each spike branch's amend).

**3. [Rule 3 - Blocking] The agent branch could not fast-forward to gsd/v0.1.2**
- **Fix:** `git rebase gsd/v0.1.2` as the coordinator allowed; Task 1's commit became `7aa193c1`. The plan ledger was reset to `4b9f1797` so `commits:` counts only this plan's commits.

**4. [Rule 1 - Bug] Two descriptions over the cap while drafting (Task 2)**
- **Fix:** trimmed before commit (refactor 1539 -> 1519 in green-consults-tpp; full-fold red rebalanced to add the tddux-coach sentence). variants.ts would have caught both.

### Other notes

- The generator printed the base count for the -ws suites too; it now prints each suite's own count (19 and 15).

---

**Total deviations:** 4 auto-fixed (2 blocking, 2 bugs)
**Impact on plan:** none on scope.

## Observations for later (not fixed here)

- tddux-green's short body (consult arms) defines no report line. tddux-red's loop waits for "its GREEN line"
  before the refactor step, and tddux-refactor's undo check reads "the green step's GREEN line". When tddux-green
  takes the obvious implementation without loading tddux-tpp, no GREEN line form exists. Stage 1 grades routing
  (first Skill call) only, so this does not touch stage 1; it matters for any loop or apply run of the consult arms.
- R6 (does `user-invocable: false` change the model-facing listing?) is to be settled before stage 2, outside this plan.

## Known Stubs

None.

## User Setup Required

None.

## Next Phase Readiness

- Plan 03 can write the run set: cells name `spike/v0.1.2-<arm>` tips (`ddd64b6b`, `8cc3b6bf`, `3ef25944`) and a
  baseline ref whose plugin tree equals HEAD's; `node tools/evals/variants.ts <run set dir>` checks the cells.
- first-skill.ts lines now end with a pass/fail/- column; plan 03's counts must use 19 base and 15 twin cases per arm.

## Self-Check: PASSED

- FOUND: tools/evals/variants.ts, tools/evals/variants.test.ts, the 16 near-miss case folders
- FOUND: 7aa193c1, b97a8972 in HEAD; spike tips ddd64b6b, 8cc3b6bf, 3ef25944 each one commit on beda28fc
