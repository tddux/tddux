---
phase: 30-routing-gate-for-the-green-owner
fixed_at: 2026-12-14T05:10:54Z
review_path: .planning/phases/30-routing-gate-for-the-green-owner/30-REVIEW.md
iteration: 1
findings_in_scope: 3
fixed: 3
skipped: 0
status: all_fixed
---

# Phase 30: Code Review Fix Report

**Fixed at:** 2026-12-14T05:10:54Z
**Source review:** .planning/phases/30-routing-gate-for-the-green-owner/30-REVIEW.md
**Iteration:** 1

**Summary:**
- Findings in scope: 3 (WR-01, WR-02, WR-03; IN-01 to IN-03 are out of scope and stay open in 30-REVIEW.md)
- Fixed: 3
- Skipped: 0

Work ran on the main checkout, branch gsd/v0.1.2, from 2748ce4e; no worktree was created. Each fix started with one
failing test; the cycles are logged in 30-REVIEW-FIX-CYCLE-LOG.md. Nothing under plugins/tddux/ changed, no rule was
loosened, and no ceiling or ledger entry was added: every new evasion entry is caught. No shipped sentence or phrase
failed under a fix, so nothing had to stop.

## Fixed Issues

### WR-01: Ask-class coverage skips every branch sentence that routes without naming a slug

**Files modified:** `.claude/skills/tddux-red-workspace/tools/routing-gate/ask-classes.ts`,
`.claude/skills/tddux-red-workspace/tools/routing-gate/coverage.ts`, `.../routing-gate/coverage.test.ts`,
`.../evasions/attack-entries.ts`, `.../evasions/attack-entries.test.ts`, `.../evasions/surface-entries.ts`,
`.../evasions/surface-entries.test.ts`, `.../check-rgr-routing.evasions.test.ts`
**Commit:** d89d66bf fix(routing-gate): read branch sentences that route without naming a slug
**Applied fix:** The routing `classOwner` did (named slugs, then "is (x)", then the branch's own destinations) is now
`routeOf(branches, branch, sentence)` in ask-classes.ts, and `classOwner` calls it. The coverage rows walk each
surface's parsed branches and read every sentence whose route resolves to a destination, compared against that
route. One addition beyond the review's sketch: a sentence whose "is (x)" names a branch the surface does not have
is kept and fails as UNCOVERED instead of being dropped (fail closed). The printed rule line now reads "every branch
sentence that routes to a destination is covered by a registered ask class or is a listed role sentence".
- Measured on the shipped tree: the step-1 coverage rows read 6 sentences each (were 4) and pass; every other row
  keeps its count. All six slug-less branch (d) sentences resolve and are covered.
- Evasion records: the suite reported M16 as "[VERDICT ] M16 (OPEN-5) -- recorded ceiling, measured caught" on
  `UNCOVERED "In all remaining cases the refactor step takes ..."`; M16 is re-recorded as caught, expect
  "ask-class coverage -- refactor-step1", tracker OPEN-5 kept. No other entry flipped. New caught entry COV3: "An
  ask to rename a variable belongs here too." after "is (a)." in tddux-refactor branch (d).
- Dependence on the fix: with coverage.ts from 2748ce4e in a probe copy, `--only M16` and `--only COV3` each printed
  "[EVADED  ] ... gate exit 0, expected a FAIL line containing \"ask-class coverage -- refactor-step1\"".
- Status: fixed: requires human verification (the review classes this as a logic gap in what the rule reads).

### WR-02: Hand-off and hand-back edges are read from SKILL.md only, so an edge in a reference file is never checked

**Files modified:** `.claude/skills/tddux-red-workspace/tools/routing-gate/handoffs.ts`,
`.../routing-gate/handoffs.test.ts`, `.../evasions/targets.ts`, `.../evasions/targets.test.ts`,
`.../evasions/surface-entries.ts`, `.../evasions/surface-entries.test.ts`, `.../check-rgr-routing.evasions.test.ts`
**Commit:** 2a582efb fix(routing-gate): read hand-offs from every Markdown file of a skill
**Applied fix:** Both hand-off kinds read every file of `context.markdown` under `plugins/tddux/skills/<skill>/`
(SKILL.md and references), joined in path order. A skill whose SKILL.md is missing or empty in that map gets a FAIL
row, "plugins/tddux/skills/<skill>/SKILL.md cannot be read", instead of passing at floor 0.
- Measured on the shipped tree: the floors stay {1,0,0} forward and {0,1,0} hand-back; no shipped reference holds a
  read phrase (the three-laws reference's "hand forward to the green step" names no slug).
- New caught entry EDG3: "At an impasse, hand back to tddux-coach." appended in
  tddux-tpp/references/transformations.md (new target `tppTransformations`), caught on "hand-back -- tddux-tpp".
  Per the brief, one entry for the hand-back kind; no forward-kind reference entry was added.
- Dependence on the fix: with handoffs.ts from 2748ce4e in a probe copy, `--only EDG3` printed "[EVADED  ] EDG3
  (closed) -- gate exit 0".
- Side effect: DIR2 (tddux-refactor renamed) now also fails tddux-refactor's two hand-off rows; it stays caught on
  its expected label, "skill list -- skillNames".
- Reading references was feasible, so no ceiling entry was recorded.
- Status: fixed: requires human verification.

### WR-03: The markup skip before a slug covers backticks and asterisks only

**Files modified:** `.claude/skills/tddux-red-workspace/tools/routing-gate/handoffs.ts`,
`.../routing-gate/handoffs.test.ts`, `.../evasions/attack-entries.ts`, `.../evasions/attack-entries.test.ts`,
`.../check-rgr-routing.evasions.test.ts`
**Commit:** 336a35d7 fix(routing-gate): skip underscore and link markup before a hand-off slug
**Applied fix:** Both phrase patterns skip `` [`*_[]* `` before the slug (backticks, asterisks, underscores, an
opening bracket), so "_tddux-coach_", "__tddux-red__" and "[tddux-coach](../tddux-coach/SKILL.md)" are read. The
test pins the underscore and link forms for both kinds.
- New caught entry M11e, beside M11d: "When stuck, hand back to [tddux-refactor](../tddux-refactor/SKILL.md)." after
  "6. Hand off forward to tddux-tpp." in tddux-red SKILL.md, caught on "hand-back -- tddux-red".
- Dependence on the fix: with handoffs.ts from 2a582efb (the WR-02 commit, old character class) in a probe copy,
  `--only M11e` printed "[EVADED  ] M11e (closed) -- gate exit 0".
- Status: fixed.

## Verification (measured on the main checkout at 336a35d7)

- `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts`: exit 0, 229 rows, 0 FAIL rows, "SUMMARY:
  RGR-ROUTING GREEN -- 13 corpus cases exhaustive and at-most-one over 3 step-1 procedures, ...". Same row count as
  at 2748ce4e.
- `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.evasions.ts`: exit 0,
  "entries: 64 (54 caught, 0 OPEN work, 10 unclosable ceilings)",
  "SUMMARY: EVASIONS GREEN -- 54 CAUGHT, 0 OPEN, 10 unclosable CEILING, 0 unexplained" (at 2748ce4e: 61 entries,
  50 caught, 11 ceilings).
- `node --test` over routing-gate/*.test.ts, lib/routing/*.test.ts, evasions/*.test.ts, check-rgr-routing*.test.ts,
  workspace-layout.test.ts (all in .claude/skills/tddux-red-workspace/tools), tools/evals/guard-controls.test.ts,
  tools/evals/step-skills.test.ts, tools/evals/check-skills.test.ts and
  .claude/skills/tddux-refactor-workspace/tools/check-hygiene.test.ts: tests 664, pass 664, fail 0.
- `tsc -p .claude/skills/tddux-red-workspace/tsconfig.tools.json`: exit 0. `tsc -p tools/evals/tsconfig.json`: exit 0.
- `git diff --quiet 2748ce4e -- plugins/tddux`: exit 0.
- Not run (heavy-lock work, per the brief): Stryker, `claude`, and any full `npm run check`.
- Probe copies and commit message files live in the session scratchpad folder fix-30; nothing there is committed.

---

_Fixed: 2026-12-14T05:10:54Z_
_Fixer: Claude (gsd-code-fixer)_
_Iteration: 1_
