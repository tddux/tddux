---
phase: 41-eval-harness-and-grader-debt
plan: 05
subsystem: evals
tags: [routing-gate, ask-classes, evasion-suite, node-test, typescript]

requires:
  - phase: 41-eval-harness-and-grader-debt
    provides: the one entry form of plan 41-04, with every edit in `edits`
provides:
  - holdsToken, the whole-word token match that covers and the seam-sentence collision check share
  - seamParts, a gate row over every part of the seam
  - five evasion entries for the two rules, one of them a recorded ceiling
affects: [43]

actuals:
  tokens: 70000
  basis: touched
  tasks: 3
  commits: 3
plan_head_before: ce40d16cab89b9049d4dc716580e286f265f5d1a
plan_head_after: dcd7f74c9af82f67ec5f3cbc781fac069c9bd3ce

tech-stack:
  added: []
  patterns:
    - "A gate rule that lists exempt text reports both the unlisted part and the stale list entry"

key-files:
  created:
    - .claude/skills/tddux-red-workspace/tools/routing-gate/seam-parts.ts
    - .claude/skills/tddux-red-workspace/tools/routing-gate/seam-parts.test.ts
  modified:
    - .claude/skills/tddux-red-workspace/tools/lib/routing/case-routing.ts
    - .claude/skills/tddux-red-workspace/tools/routing-gate/ask-classes.ts
    - .claude/skills/tddux-red-workspace/tools/routing-gate/collisions.ts
    - .claude/skills/tddux-red-workspace/tools/routing-gate/coverage.ts (one comment)
    - .claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts
    - .claude/skills/tddux-red-workspace/tools/evasions/ask-class-entries.ts
    - .claude/skills/tddux-red-workspace/package.json
    - the tests beside them

key-decisions:
  - "A listed connecting text that holds a registered class is stale, as in the role-sentence list"
  - "CLS6b's tracker field becomes closed, as every other caught entry of its kind has it"
  - "The mode gates keep their own token match, because it decides affirmation and not only presence"

patterns-established:
  - "A new ask in the seam needs an entry in askClasses; new words around the asks need one in connectingParts"

requirements-completed: [REG-01]

coverage:
  - id: D1
    description: "A class token matches whole words only, and seven classes have tokens that only their ask holds"
    requirement: "REG-01"
    verification:
      - kind: unit
        ref: ".claude/skills/tddux-red-workspace/tools/lib/routing/case-routing.test.ts"
        status: pass
      - kind: unit
        ref: ".claude/skills/tddux-red-workspace/tools/routing-gate/ask-classes.test.ts"
        status: pass
      - kind: unit
        ref: ".claude/skills/tddux-red-workspace/tools/routing-gate/coverage.test.ts"
        status: pass
    human_judgment: false
  - id: D2
    description: "Each part of the seam holds a registered class or is one of 20 listed texts; anything else fails the gate"
    requirement: "REG-01"
    verification:
      - kind: unit
        ref: ".claude/skills/tddux-red-workspace/tools/routing-gate/seam-parts.test.ts"
        status: pass
      - kind: integration
        ref: ".claude/skills/tddux-red-workspace/tools/check-rgr-routing.test.ts"
        status: pass
    human_judgment: false
  - id: D3
    description: "The evasion suite proves both rules and records the plain-or form they cannot see: 73 entries, 62 caught, 0 open, 11 ceilings"
    requirement: "REG-01"
    verification:
      - kind: integration
        ref: ".claude/skills/tddux-red-workspace/tools/check-rgr-routing.evasions.test.ts"
        status: pass
    human_judgment: false

duration: 25min
completed: 2026-12-30
status: complete
---

# Phase 41 Plan 05: Ask-class tokens and the seam parts rule Summary

**Ask-class tokens match whole words of their own ask, and a new gate row fails on any part of the shared seam that is
neither a registered ask nor one of 20 listed texts.**

RED below is `.claude/skills/tddux-red-workspace/tools`.

## Performance

- **Duration:** about 25 min
- **Started:** 2026-12-30T11:58Z
- **Tasks:** 3
- **Files modified:** 16 (2 new)

## Accomplishments

- `holdsToken` matches a token as text, at word boundaries, in any letter case; a hyphen joins words. `covers` and the
  seam-sentence collision check use it. "a good testing library" and "a good test run" no longer count as the good-test
  ask.
- `seamParts` splits the raw seam section at commas, semicolons, colons and spaced double hyphens. It reports an
  unregistered part, a stale listed text, and a seam that cannot be found.
- The gate prints 230 rows, all passing: `[PASS] [cls-05] seam parts -- beck-seam -- 40 parts, 20 connecting`.
- The evasion suite: `SUMMARY: EVASIONS GREEN -- 62 CAUGHT, 0 OPEN, 11 unclosable CEILING, 0 unexplained`.

## Red lines

Task 1:

- "a token inside a longer or hyphenated word is not held": got `true` four times, wanted `false` (substring match)
- "a token with a pattern character is read as text": got `true` for "v112" against "v1.2", wanted `false` (no escape)
- "a class token inside a longer word of a sentence other classes cover is no collision": got
  `shape "arrange" in "Clean up this function and rearrange it." (covered by clean-up)`, wanted no finding
- "a seam ask that uses the words of a class in another sense is uncovered": got
  `[PASS] ... beck-seam -- 7 destination sentences, 0 role sentences`, wanted
  `[FAIL] ... UNCOVERED "An ask to report a good test run ..."`
- Entries, before `ask-class-entries.ts` changed: `CLS6b (untracked) -- recorded ceiling, measured caught`, 6 tests red

Task 2, one test at a time against `seam-parts.ts`:

- a registered part: got `undefined`, wanted `[PASS] ... 1 parts, 0 connecting`
- an unregistered part: got `[PASS] ... 1 parts, 0 connecting`, wanted
  `UNREGISTERED "Rename a variable that has no callers in ..."`
- the four separators: got `[PASS] ... 2 parts, 0 connecting`, wanted three UNREGISTERED findings
- a listed part: got four UNREGISTERED findings, wanted `[PASS] ... 5 parts, 2 connecting`
- a stale text: got `[PASS] ... 2 parts, 4 connecting`, wanted three STALE findings
- a seam that is gone: got `[PASS] ... 0 parts, 0 connecting` three times, wanted a failing row
- the real tree, with an empty list: got 21 UNREGISTERED findings, wanted `[PASS] ... 40 parts, 20 connecting`
- the gate: got 229 rows, wanted 230, and the FAIL line for the replaced structure ask was missing

Task 3, before the entries were added: 6 tests red, among them `entries: 68 (58 caught, 0 OPEN work, 10 unclosable
ceilings)` where 73, 62 and 11 were wanted.

Test-after, each seen red on a seeded change that was put back with Edit:

| Test | Seed |
|------|------|
| a token is held at the start, in the middle and at the end ... | the token must follow a space |
| a seam ask that holds the start of a class token inside a longer word ... | the substring match, with the old tokens |
| a sentence that uses the words of an ask in another sense holds no class | the seven old tokens: all seven sentences reported |
| a class counts for a part only when the part holds all its tokens | any one token is enough |
| a mark with no space after it ... does not end a part | the space made optional |
| an ask added inside a list ..., an ask that a negation hides ..., a listed text the seam words differently ... | no split at all |

## Task Commits

1. **Task 1: whole-word tokens** - `b243019c` (fix)
2. **Task 2: the seam parts rule** - `db79c571` (feat)
3. **Task 3: the evasion entries** - `dcd7f74c` (test)

## Verification

- Tests of the evasions, `lib/routing`, the gate, `check-rgr-routing` and `workspace-layout`: 562 pass, 0 fail. The
  suite's own test: 7 pass, 275 lines.
- The type check reports only the known errors about packages that are not installed (`@stryker-mutator`, `@muirjs`).
- Nothing under `plugins/` changed. `workspace-layout.test.ts` shows that the new module is in exactly one mutation row.

## Deviations from Plan

**1. [Rule 1 - Stale text] One comment in `routing-gate/coverage.ts`, which the plan does not list**
- **Found during:** Task 1
- **Issue:** its header said that a catch-all holding "a class token" passes. `CLS6b` shows that one token of two no
  longer does.
- **Fix:** "every token of a class".
- **Commit:** b243019c

**2. [Rule 1 - Hollow test] The coverage test on a class with another owner uses another sentence**
- **Found during:** Task 1
- **Issue:** its sentence held "tests or no tests", which no longer holds a whole class, the same as `CLS6`.
- **Fix:** it holds "clean up this function" now, as `CLS6` does.
- **Commit:** b243019c

Smaller differences:

- `ask-classes.test.ts` gained a test with one chance sentence for each of the seven classes, beyond the two the plan
  names.
- The comment above `connectingParts` also names the first half of the test-itself ask ("An ask about the test itself",
  "what it should assert"), which names an ask but not one of its own.
- `npm ci --ignore-scripts --prefix tools/evals` ran once in the worktree, as the brief ordered.

## Issues Encountered

None.

## User Setup Required

None.

## Open

- The mode gates (`mode-gates.ts`) match a case's tokens through `affirmedPhrasesIn`, which has a boundary on the left
  only. So `holdsToken` is the one match for `covers`, every rule that calls it and the collision rule, but not for
  mode-gate admission: the plan's criterion that it is the only place holds for the rest of the gate. That rule also judges negation; it was left as it is because the plan does not name it.
- `TOK1` is caught through the longer token as well as the word boundary. The unit test of `holdsToken` is what proves
  the boundary alone.
- A catch-all that holds every token of a class and names its owner still passes the coverage rule. In the seam the new
  rule reports it when a comma sets the class apart; on the step-1 copies nothing does. `CLS6b` recorded this limit as
  a ceiling and now records what is caught, so the comment in `coverage.ts` is the record of it.
- The mutation score of 100 is not measured. It runs in CI after the orchestrator pushes.

## Next Phase Readiness

An edit of the seam now needs its new ask in `askClasses`, or its new connecting words in `connectingParts`.

## Self-Check: PASSED

The three commits are on the branch, the two new files exist, and the coverage block parses with three deliverables.
