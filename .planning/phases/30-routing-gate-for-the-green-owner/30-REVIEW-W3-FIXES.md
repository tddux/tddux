# Phase 30 wave 3 review fixes

Fixes for six review findings in the repository check tools (the routing gate), on branch gsd/v0.1.2 from 761b8b7f.
Reviewed change: plan 30-04 (`git diff 84ea7d28 cb9b9680 -- . ':(exclude).planning'`). Cycles are logged in
30-REVIEW-W3-CYCLE-LOG.md. Nothing under plugins/tddux/ changed; no ledger entry was added; no rule was loosened.

## Commits

| Finding | Commit | Kind |
|---------|--------|------|
| S1. Duplicate blank-token check | e0f0b0e9 refactor(routing-gate): leave the blank-token check to the registry rule | refactor on green |
| S2. Rule files importing rule files | 4f3ddf9f refactor(routing-gate): give the ask-class registry and surface reads their own homes | refactor on green |
| S3 + S4. Classes parameter, surface list | 86c59f2e refactor(routing-gate): pass the ask classes into the coverage rows | refactor on green |
| B1. Coverage ignores the destination | 9e2b686b fix(routing-gate): cover a destination sentence only by a class the seam routes there | red-green, plus evasion CLS6 |
| B2. M16 recorded as caught | 15409523 test(evasions): record the catch-alls the coverage rule does not read | evasion records, red-green on the expected list |

## What changed

- S1. `tokenCollisions` no longer reports blank or missing tokens; `registryProblems` (ask-class registry row) is the
  one place that does. `tokensOf` still drops blank tokens. The two registry-error tests in collisions.test.ts are
  gone; one test was kept in their place, "a blank token sits inside no other token" (expects no finding), so the
  kept filter stays pinned.
- S2. New `routing-gate/ask-classes.ts` holds `AskClass`, `askClasses`, `sourceSurface`, `omits`,
  `registryProblems` and `roleSentences` (and, from B1, `classOwner`, `classMap`, `ClassRoute`, `isDangling`), with
  `ask-classes.test.ts` holding the registry-problems test (moved from drift.test.ts; added to the workspace
  `check` script, which workspace-layout.test.ts requires). context.ts gained `surfaceBranches(context, surfaceId)`
  (parsed branches of a declared router surface, or the reason) and `surfaceSentences` on top of it. coverage.ts and
  collisions.ts use `surfaceSentences`; drift.ts reads the seam through `surfaceBranches` instead of its own lookup
  and parse. `firstWords` moved to lib/routing/regions.ts beside `flatten`, its test to regions.test.ts. floors.ts
  also imports the registry from ask-classes.ts. No rule file (drift, coverage, collisions, handoffs, floors)
  imports another rule file; exhaustive.ts still imports `coverageFloor` from floors.ts, outside the four files the
  finding names.
  - Assumption: `surfaceSentences` alone cannot serve drift, which needs branches (owners and lettered `is (x)`
    references), so the shared read is `surfaceBranches`, with `surfaceSentences` built on it.
  - One output change: the drift rows for an unread seam now read "the source cannot be read: the surface beck-seam
    is not declared" or "the source cannot be read: <file>: <parse reason>" (the coverage rule's wording) instead of
    "the source surface beck-seam is not declared" and "the source beck-seam does not parse: <reason>". Four pins in
    drift.test.ts updated. The real gate never prints these rows.
- S3 + S4. `askCoverage(context, ledger = roleSentences, classes = askClasses)` hands the classes to each surface
  row. Its surfaces come from `classSurfaces` in ask-classes.ts (each copy with an omission list, then the seam).
  New test: with no classes, the seam row fails with UNCOVERED findings.
- B1. A destination sentence is covered only by a class whose tokens it holds and whose owner on the seam
  (`classOwner` over the seam's parsed branches) equals the skills the sentence affirms (`destinationsIn` joined with
  ">"). The role-sentence ledger is unchanged. An unread seam routes nothing, so every destination sentence is then
  uncovered (test-after pins it on red-step1). On the shipped tree every coverage row still passes with the same
  counts, so no sentence outside the ledger failed and nothing had to stop. New caught evasion CLS6 appends "An ask
  to rename a variable, tests or no tests, is tddux-tpp." to the seam; with the owner condition disabled,
  `--only CLS6` printed "[EVADED  ] CLS6 (closed) -- gate exit 0 ..." and "EVASIONS RED -- 1 problem(s)", so the
  entry depends on the fix.
- B2. M16 is again the OPEN-5 ceiling with the claim and reason it had at 84ea7d28. Its sentence before branch (e)
  no longer names a slug ("In all remaining cases the refactor step takes the request."), which is the P2 probe, so
  M16 carries P2 rather than a separate P2 entry (an identical edit under two ids). New entries: M16b (caught, the
  old slug-naming sentence inside branch (e), expect "ask-class coverage -- refactor-step1"); M16c (ceiling, P1: the
  slug-naming sentence in item 1's lead-in after "Take the FIRST branch that matches:"); M16d (ceiling, P5: "Any
  other request is tddux-refactor." appended to step 2); CLS6b (ceiling, the B1 residue: "Any other ask, tests or
  no tests, is tddux-refactor." appended to the seam). Each ceiling carries a one-line reason. Counts updated in
  attack-entries.test.ts and check-rgr-routing.evasions.test.ts; tools/evals/guard-controls.test.ts uses E5 and
  M14, not M16, so it needed no change.
  - Coverage was not widened to item 1's lead-in or to step 2 in this round: the coverage rule is scoped to parsed
    branches by the phase's decision, and M16c and M16d record that scope as ceilings.

## Running notes

- Started from 761b8b7f; `git config user.email` is the public gmail.
- Baseline before any change (measured): 506 tests pass; gate exit 0, 229 rows, 0 FAIL; evasion suite exit 0,
  "SUMMARY: EVASIONS GREEN -- 42 CAUGHT, 0 OPEN, 6 unclosable CEILING, 0 unexplained".
- The B1 commit message says the owner-matching residue "is recorded as a ceiling"; that record (CLS6b) landed in
  the next commit, 15409523.
- Probe and message files live in the session scratchpad folder w3-fixer; nothing there is committed.

## Results on the final tree (measured, at 15409523)

- `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts`: exit 0, 229 rows, 0 FAIL rows, "SUMMARY:
  RGR-ROUTING GREEN -- 13 corpus cases exhaustive and at-most-one over 3 step-1 procedures, ...". The row count is
  unchanged: no change added or removed a row.
- `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.evasions.ts`: exit 0,
  "entries: 53 (43 caught, 0 OPEN work, 10 unclosable ceilings)",
  "SUMMARY: EVASIONS GREEN -- 43 CAUGHT, 0 OPEN, 10 unclosable CEILING, 0 unexplained". New and changed entries:
  "[CEILING ] M16 (OPEN-5) -- gate exit 0", "[CAUGHT  ] M16b (closed) -- ask-class coverage -- refactor-step1",
  "[CEILING ] M16c (untracked) -- gate exit 0", "[CEILING ] M16d (untracked) -- gate exit 0",
  "[CAUGHT  ] CLS6 (closed) -- ask-class coverage -- beck-seam", "[CEILING ] CLS6b (untracked) -- gate exit 0".
- `node --test` over routing-gate/*.test.ts, lib/routing/*.test.ts, check-rgr-routing.test.ts,
  check-rgr-routing.evasions.test.ts, workspace-layout.test.ts, evasions/*.test.ts (all in
  .claude/skills/tddux-red-workspace/tools), tools/evals/guard-controls.test.ts and tools/evals/step-skills.test.ts:
  tests 508, pass 508, fail 0.
- `tsc -p .claude/skills/tddux-red-workspace/tsconfig.tools.json`: exit 0. `tsc -p tools/evals/tsconfig.json`: exit 0.
- `git diff --quiet 761b8b7f -- plugins/tddux`: exit 0.
- Not run (heavy-lock work, per the brief): Stryker, `claude`, the full tools/evals `npm run check`, and the
  workspace's own `npm run check`.
