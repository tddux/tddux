---
phase: 30-routing-gate-for-the-green-owner
plan: 04
subsystem: routing-gate
status: complete
tags: [routing-gate, ask-classes, coverage, collisions, evasions]
requires:
  - 30-03 (handoffs, gate row pin 219)
  - wave 2 review fixes (94e4e62b..ba7d087f; evasion suite at 48 entries, 41 caught, 7 ceiling)
provides:
  - the reverse coverage check (8 rows) and the role-sentence ledger
  - the two token collision checks (2 rows)
affects:
  - 30-05 (counts evasions from 48 entries, 42 caught, 0 open, 6 ceiling; adds the coverage and collision evasion entries)
  - 31 (a new ask in the seam, a step-1 procedure, a narrative or laws-classify must be registered; a role sentence it rewords must be re-measured in the ledger)
tech-stack:
  added: []
  patterns:
    - per-surface ledger as a ReadonlyMap, failing as stale both ways (as drift.ts omits)
    - fail-closed read (SentenceRead union) shared between rule modules
key-files:
  created:
    - .claude/skills/tddux-red-workspace/tools/routing-gate/coverage.ts
    - .claude/skills/tddux-red-workspace/tools/routing-gate/coverage.test.ts
    - .claude/skills/tddux-red-workspace/tools/routing-gate/collisions.ts
    - .claude/skills/tddux-red-workspace/tools/routing-gate/collisions.test.ts
    - .planning/phases/30-routing-gate-for-the-green-owner/30-04-CYCLE-LOG.md
  modified:
    - .claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts
    - .claude/skills/tddux-red-workspace/tools/check-rgr-routing.test.ts
    - .claude/skills/tddux-red-workspace/package.json
    - .claude/skills/tddux-red-workspace/tools/evasions/attack-entries.ts
    - .claude/skills/tddux-red-workspace/tools/evasions/attack-entries.test.ts
    - .claude/skills/tddux-red-workspace/tools/check-rgr-routing.evasions.test.ts
    - tools/evals/guard-controls.test.ts
decisions:
  - "The role-sentence ledger (D-13) exempts the 9 measured whole role sentences from the reverse coverage check; it narrows SPEC R1 and is Claude's AFK choice, not Lars's ruling, for the orchestrator to report at the review gate"
  - "Evasion M16 (OPEN-5 ceiling) is now caught by the refactor-step1 coverage row and recorded as caught and closed; the evasion suite stands at 48 entries, 42 caught, 0 open, 6 ceiling"
  - "Collision findings name the class pair with ids sorted and the shorter token inside the longer; a blank token is a registry error and is never compared"
metrics:
  duration: 22m
  completed: 2026-12-14
  tasks: 3
  cycles: 21
  test_after: 9
estimate:
  tokens: 150000
  tasks: 3
actuals:
  tokens: 10000
  tasks: 3
  commits: 3
plan_head_before: 84ea7d28074174b5cf644db75071f97c57b5484e
plan_head_after: f5f3ca7a
---

# Phase 30 Plan 04: Reverse coverage and token collision checks Summary

The routing gate now fails on a sentence in routing text that names a destination but that no registered ask class
covers (unless it is one of 9 measured role sentences), and on a class token that sits inside another class's token
or inside a seam sentence only other classes cover; the shipped tree passes with 229 rows.

## Commits

| Task | Commit | Subject |
|------|--------|---------|
| 1 | 28681b4b | feat(routing-gate): fail on a destination sentence no ask class covers |
| 2 | bdfd557a | test(routing-gate): pin the reverse coverage check's edge cases |
| 3 | f5f3ca7a | feat(routing-gate): fail on ask-class token collisions |

The SUMMARY and the cycle log go in the plan's docs commit after these. Commits measured from the base 84ea7d28
to f5f3ca7a: 3.

## What was built

- `coverage.ts`: `askCoverage(context, ledger = roleSentences)` reads the parsed branches of each surface in
  `[...omits.keys(), sourceSurface]` (never the raw section; the file holds no `sectionBody`), splits them with
  `sentenceChunks`, keeps the sentences `destinationsIn` finds a destination in, and fails a sentence no class in
  `askClasses` covers unless it equals a ledger entry for its own surface. A listed sentence that matches no uncovered
  destination sentence on its surface fails as `STALE`. A ledger key outside the checked surfaces, a surface that is
  not declared and a surface that does not parse are FAIL rows with their reason. Findings quote `firstWords` (the
  first eight words, then ` ...`). `branchSentences` (the fail-closed parsed-branch sentence read) is exported and
  shared with the collision check.
- `collisions.ts`: `tokenCollisions(classes)` compares every token pair of every unordered class pair, flattened and
  lowercased, by substring, and names the pair once with ids sorted; a class with no token or a blank token is
  `"<id>" has a blank token or none` and its blank token is never compared. `sentenceCollisions(sentences, classes)`
  reports each class whose token sits in a sentence that other classes cover but it does not; a sentence no class
  covers is left to the coverage check. Its comment records that only a class with more than one token can fire
  there (the limit plan 30-05 records as a ceiling entry). `askClassCollisions(context, classes = askClasses)` prints
  the `registry tokens` and `beck-seam sentences` rows, failing closed on an unread seam.
- `runGate` joins `askCoverage(context)` after `askClassDrift(context)` and `askClassCollisions(context)` after it;
  the header comment names both rule families. Both test files are in the W `check` script.
- `askClasses` in drift.ts is unchanged: both collision checks measure 0 on the shipped registry and seam (D-07).

## Role-sentence ledger (for the review gate)

The ledger narrows SPEC R1 under D-13. R1 asks that every destination sentence on the checked surfaces be covered
by a registered ask class; the ledger exempts these 9 whole sentences, measured on the shipped text with a scratchpad
probe (the same counts as 30-RESEARCH.md Finding 1). D-13 is Claude's choice in the AFK discuss run after research,
not a ruling of Lars's; the alternative research weighed was to scope R1 to the seam and the three step-1
procedures, leaving the narratives and laws-classify unchecked. The orchestrator reports this to Lars.

red-narrative (2):
1. "The red step (choose and write the next failing test) is tddux-red."
2. "Making that failing test pass by changing behavior is the green / transformation step (tddux-tpp)."

refactor-narrative (2):
3. "tddux-refactor owns the refactor step: improving the structure or readability of code without changing what it does."
4. "Its two siblings own the neighboring steps -- tddux-tpp the green / transformation step (changing behavior so that a failing test passes), tddux-red the red step (deciding and writing the next failing test)."

tpp-narrative (2):
5. "tddux-tpp does the green / transformation step: turning a failing (red) test green by changing behavior."
6. "Deciding and writing the next failing (red) test is the red step (tddux-red)."

laws-classify (3):
7. "- Law 3 -- the tddux-tpp handoff: write only as much production code as it takes to pass the one failing test."
8. "That is the green step, and it is tddux-tpp's job, not this skill's."
9. "tddux-red confirms the red bar fails for the right reason and hands the failing test forward; tddux-tpp then chooses the minimal transformation that turns it green."

## Measured results on the final tree

- `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts`: exit 0, 229 rows, 0 FAIL rows, 8
  `[PASS] [cls-05] ask-class coverage -- ` rows, 2 `[PASS] [cls-05] token collision -- ` rows, last line
  `SUMMARY: RGR-ROUTING GREEN -- ...`.
- `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.evasions.ts`: exit 0,
  `[CAUGHT  ] M16 (closed) -- ask-class coverage -- refactor-step1`,
  `SUMMARY: EVASIONS GREEN -- 42 CAUGHT, 0 OPEN, 6 unclosable CEILING, 0 unexplained`.
- `node --test` over tools/routing-gate/*.test.ts, tools/evasions/*.test.ts, tools/lib/routing/*.test.ts and
  tools/check-rgr-routing.test.ts: 457 tests, 0 failing. coverage, collisions, gate, workspace-layout, evasions,
  attack-entries, drift, context-edits and tools/evals/guard-controls.test.ts together: 113 tests, 0 failing.
- `tsc -p .claude/skills/tddux-red-workspace/tsconfig.tools.json`: exit 0.
- `git diff --stat 06a5f9b6 -- plugins/tddux .claude/skills/tddux-red-workspace/tools/routing-gate/drift.ts`: empty.
- Not run, per the plan's light-checks rule: the workspace or tools/evals `npm run check`, Stryker, `claude`.

## TDD record

21 cycles and 9 test-after pins in 30-04-CYCLE-LOG.md, each red run with `node --test --test-reporter=tap` showing
`# fail 1`. Cycles beyond the plan's behavior lists, each driving code the plan's action text asks for: "an uncovered
finding quotes the first words of its sentence" (the D-05 detail), "a checked surface the gate does not declare
fails its row" (fail closed), "tokens compare with each run of whitespace read as one space" (D-14 flattening), "a
blank token is a registry error and sits inside no other token", and the registry, seam and unparsed-seam FAIL rows
of `askClassCollisions`. One slip: two collision tests landed in one edit; the second was taken out before the run
and added back on its own, so each red run had one new test.

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 3 - Blocking] Evasion M16 closed as caught**
- **Found during:** Task 1
- **Issue:** the suite printed `[VERDICT ] M16 (OPEN-5) -- recorded ceiling, measured caught`: M16's catch-all
  sentence on refactor-step1 names tddux-refactor and no class covers it, so the coverage row catches it.
- **Fix:** as the plan directs: verdict caught, expect `ask-class coverage -- refactor-step1`, tracker closed,
  ceiling text and its Stryker comment dropped, claim reworded; pins updated in attack-entries.test.ts and
  check-rgr-routing.evasions.test.ts (expected entry, header, `--list` totals, never-failing-gate failures 42,
  real-suite summary).
- **Also:** tools/evals/guard-controls.test.ts used M16 as its ceiling fixture for two verdict-swap controls; they now
  use the E5 ceiling entry (same mechanics, same assertions). This file was outside the plan's list.
- **Commit:** 28681b4b

**2. [Rule 1 - Test expectation] The structure-ask removal test gained one FAIL line**
- **Found during:** Task 3
- **Issue:** "replacing the structure ask with another ask on every surface that carries it" lists the exact FAIL
  lines; with the collision check, the seam row now also fails, because "arrange-act-assert" (a shape token) stays in
  a seam sentence other classes cover. That is the new rule doing its job.
- **Fix:** appended that FAIL line to the expected list.
- **Commit:** f5f3ca7a

**3. Commit subject for Task 2:** kept the plan's `test(...)` subject although the task also added production code
(the fail-closed rows), each change driven by a failing test; the body lists them.

## Known Stubs

None.

## Threat Flags

None: tooling only, no new network, auth, file-access or schema surface. T-30-13 to T-30-16 are mitigated as the plan
states; T-30-17 by the allowlist and non-ASCII scans of each staged diff (no address other than the approved one, no
non-ASCII byte).

## Environment

- Junction created (not committed, ignored by git):
  `.claude/skills/tddux-red-workspace/node_modules` -> the main checkout's
  `.claude/skills/tddux-red-workspace/node_modules`, for the `tsc` type gate.
- The plan-commit ledger file under the worktree's git dir could not be written (the worktree guard refuses that
  path); the base 84ea7d28 is recorded here instead.

## Self-Check: PASSED

- FOUND: coverage.ts, coverage.test.ts, collisions.ts, collisions.test.ts, 30-04-CYCLE-LOG.md
- FOUND: 28681b4b, bdfd557a, f5f3ca7a (ancestors of HEAD)
