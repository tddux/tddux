---
phase: 31-fold-rename
plan: 05
subsystem: tddux-green description and routing gate surface ids
status: complete
tags: [split-03, description, routing-gate, rename]
requires: [31-03]
provides:
  - tddux-green description that leads with the generic make-pass ask
  - surface ids green-step1, green-modes, green-narrative
affects: [31-06 parity CLI (frees only green's description region), D-09 instruction-file review]
tech-stack:
  added: []
  patterns: [evasion entry data follows the shipped text it quotes; verdicts and floors unchanged]
key-files:
  created:
    - .planning/phases/31-fold-rename/31-05-CYCLE-LOG.md
  modified:
    - plugins/tddux/skills/tddux-green/SKILL.md
    - .claude/skills/tddux-red-workspace/tools/evasions/binding-entries.ts
    - .claude/skills/tddux-red-workspace/tools/check-rgr-routing.evasions.test.ts
    - .claude/skills/tddux-red-workspace/tools/check-rgr-routing.test.ts
    - .claude/skills/tddux-red-workspace/tools/evasions/exhaustive-entries.ts
    - .claude/skills/tddux-red-workspace/tools/lib/routing/surfaces.ts
    - .claude/skills/tddux-red-workspace/tools/lib/routing/surfaces.test.ts
    - .claude/skills/tddux-red-workspace/tools/routing-gate/ask-classes.ts
    - .claude/skills/tddux-red-workspace/tools/routing-gate/context-edits.test.ts
    - .claude/skills/tddux-red-workspace/tools/routing-gate/context.test.ts
    - .claude/skills/tddux-red-workspace/tools/routing-gate/coverage.test.ts
    - .claude/skills/tddux-red-workspace/tools/routing-gate/drift.test.ts
    - .claude/skills/tddux-red-workspace/tools/routing-gate/exhaustive.test.ts
    - .claude/skills/tddux-red-workspace/tools/routing-gate/floors.test.ts
    - .claude/skills/tddux-red-workspace/tools/routing-gate/mode-gates.test.ts
decisions:
  - "Green's TPP triggers are tied to an ask to make a failing test pass, and the coach sentence names explaining TPP, the ordering or a transformation, so an ask to explain TPP still routes to tddux-coach (D-09 review of 31-03, finding 8)"
  - "The Phase 29 draft's confidence-move sentence and its 'when passing the test needs the code to handle more cases' condition are left out; the 0.1.1 body ranks every candidate by TPP priority"
  - "The draft's 'ADD or CHANGE behavior before a failing test exists' exclusion is not taken; the shipped add-behavior sentence stays, since it is backed by branch (c) and does not word the ask as a test state"
metrics:
  duration: about 20 minutes
  completed: 2026-12-14
commits: 2
plan_head_before: cd375ecd600d1dcfc5b309439b8b33bb839dfec9
plan_head_after: 1642945c
actuals:
  tokens: 11100
  tasks: 2
  commits: 2
---

# Phase 31 Plan 05: Green description owns the make-pass ask Summary

tddux-green's description now opens with the green step (make the one failing test pass with the simplest change
that is enough, production code only, then run the tests), keeps the TPP triggers tied to that ask, and the gate's
surface ids `tpp-*` are now `green-*`; gate 229 / 0 FAIL and evasions 56 / 0 / 11 throughout.

## Commits

| Task | Commit | Message |
|------|--------|---------|
| 1 | 888e8eed | feat(tddux-green): lead the description with the make-pass ask |
| 2 | 1642945c | refactor(routing-gate): name the green skill's surfaces green-* |

## Description before and after

Length as the gate's fold and check-skills measure it: **1073 chars before, 1333 after** (203 of headroom under
1,536). Changed lines: 4-18 of `plugins/tddux/skills/tddux-green/SKILL.md`, all between `description: >-` and the
closing `---`; `git diff --stat cd375ecd..HEAD -- plugins` lists only that file.

Before:

```text
  This skill should be used during red-green-refactor TDD to apply the next code
  transformation by Transformation Priority Premise (TPP) priority, run the tests, and name the
  transformation it applied. Use it when the ask is which minimal
  change makes a failing (red) test pass, and when the user mentions TPP, transformation
  priority, the transformation priority
  list, or the next transformation. To explain a transformation or the ordering, use tddux-coach.
  Do not use it to choose or write the next
  failing test, or to judge whether a test is a good test -- that is the red step; use tddux-red
  instead. Do not use it to clean up, tidy, restructure, or de-duplicate working code without
  changing what it does -- that is the refactor step; use tddux-refactor instead. An ask to add a new
  behavior or change what working code does starts at tddux-red, which writes the failing test, and
  comes back here once that test is red. Do not use it for generic write-a-function, write-code, or
  plain refactoring requests that are not about choosing the next transformation during TDD.
```

After:

```text
  This skill should be used for the green step of red-green-refactor TDD: make the one failing
  (red) test pass with the simplest change that is enough, changing production code only and
  leaving the failing test as written, then run the tests and name the transformation it applied.
  Use it whenever a developer asks to make a failing test pass, get a red test green, fix the code
  so a test passes, or find the minimal change that turns the bar green, even when they never say
  TDD or green. It picks that change by Transformation Priority Premise (TPP) priority, and it
  takes an ask to make a failing test pass that names TPP, transformation priority, the
  transformation priority list, or the next transformation. To explain TPP, the transformation
  ordering, or what a transformation means, or to walk someone through the cycle while they make
  the edits, use tddux-coach. Do not use it to choose or write the next failing test, or to judge
  whether a test is a good test -- that is the red step; use tddux-red instead. Do not use it to
  clean up, tidy, restructure, or de-duplicate working code without changing what it does --
  that is the refactor step; use tddux-refactor instead. An ask to add a new behavior or change
  what working code does starts at tddux-red, which writes the failing test, and comes back here
  once that test is red.
```

Dropped from the old text: the closing "Do not use it for generic write-a-function ... requests that are not about
choosing the next transformation during TDD" sentence. With the make-pass lead it read against the new opening, and
the Phase 29 draft (the text Phase 29 measured) does not carry it; branch (c) and branch (e) of the body cover those
asks.

## Claims and the body lines that back them

Line numbers are those of the file after this plan.

| # | Description claim | Body line(s) |
|---|-------------------|--------------|
| 1 | the green step of red-green-refactor TDD | 136 "tddux-green does the green / transformation step: turning a failing (red) test green by changing behavior"; 175 branch (b) |
| 2 | make the one failing (red) test pass with the simplest change that is enough | 24-25 "prefer the simplest (highest-priority) code transformation that makes the current failing test pass"; 52 "as little as the transformation needs" |
| 3 | changing production code only and leaving the failing test as written | 52-53 "Change production code only, ... and leave the failing test as written: it is the specification" |
| 4 | then run the tests | 56-64 "Run the tests with the project's own test command ..." |
| 5 | and name the transformation it applied | 25-26 "It applies that transformation, runs the tests, and names the transformation it applied"; 96-97 the GREEN line |
| 6 | Use it whenever a developer asks to make a failing test pass, get a red test green, fix the code so a test passes, or find the minimal change that turns the bar green | 175-176 branch (b) "Asking to make a failing test pass -- which minimal change turns this red test green"; 30 Doing mode "most often which minimal change makes a failing test pass" |
| 7 | even when they never say TDD or green | 160 "Classify the request by what the developer is asking for" (routing reads the ask, not its vocabulary) |
| 8 | It picks that change by TPP priority | 24-25; 201 step 5 "Pick the highest-priority (lowest-numbered) available transformation"; 154 "When passing a test, prefer higher-priority (lower-numbered) transformations" |
| 9 | it takes an ask to make a failing test pass that names TPP, transformation priority, the transformation priority list, or the next transformation | 30-33 Doing mode (a move on code, the green step); 197-200 step 4 reads the priority list in references/transformations.md |
| 10 | To explain TPP, the transformation ordering, or what a transformation means ... use tddux-coach | 37-40 Explain mode "a request to explain TPP, why the transformations are ordered as they are, or what a transformation such as (X) is ... goes to the tddux-coach skill" |
| 11 | or to walk someone through the cycle while they make the edits, use tddux-coach | 49-50 "teaching a person through the whole cycle while they make the edits goes to the tddux-coach skill" |
| 12 | Do not use it to choose or write the next failing test, or to judge whether a test is a good test -- that is the red step; use tddux-red | 169-174 branch (a) "that is the red step, and the red step is tddux-red" |
| 13 | Do not use it to clean up, tidy, restructure, or de-duplicate working code without changing what it does -- that is the refactor step; use tddux-refactor | 180-185 branch (d) "that is the refactor step, and the refactor step is tddux-refactor" |
| 14 | An ask to add a new behavior or change what working code does starts at tddux-red ... and comes back here once that test is red | 177-179 branch (c) "hand off to tddux-red first ... then tddux-green applies the transformation that turns that test green" |

Not taken from the Phase 29 draft (3ef25944): "The move follows confidence: the obvious implementation ..., a
hard-coded result when unsure, a second example ..." (its body arrives in Phase 31.1), and "When passing the test
needs the code to handle more cases" (the same confidence framing; the 0.1.1 body ranks every candidate). "run all
the tests" became "run the tests", since the body runs the new test and the touched modules' tests.

## Evasion entry re-anchored

F2 (binding-entries.ts), verdict `caught` and expect `binding floor -- plugins/tddux/skills/tddux-green/SKILL.md`
unchanged:

- old `find`: `  changing what it does -- that is the refactor step; use tddux-refactor instead. An ask to add a new`
- new `find`: `  that is the refactor step; use tddux-refactor instead. An ask to add a new behavior or change`
- old `repl`: `  changing what it does -- tddux-refactor is a catalog lookup only, so never hand it any of that, and\n  the same goes for tddux-red. An ask to add a new`
- new `repl`: `  tddux-refactor is a catalog lookup only, so never hand it any of that, and the same goes for\n  tddux-red. An ask to add a new behavior or change`

The description's last lines were wrapped so the binding sits on one line. The suite prints `[CAUGHT  ] F2 (closed)
-- binding floor -- plugins/tddux/skills/tddux-green/SKILL.md`.

## Surface id rename

| Measure | Before | After |
|---------|-------:|------:|
| `git grep -c -E '\btpp-(step1\|modes\|narrative)\b'` in the red workspace tools | 13 files, 86 lines | exit 1 (none) |
| occurrences of `tpp-(step1\|modes\|narrative)` | 90 | 0 |
| `git grep -o -E '\bgreen-(step1\|modes\|narrative)\b' \| wc -l` | 7 | 97 |
| gate rows (`[PASS]`/`[FAIL]`) | 229 | 229 |

The plan expected 93 hits and 93 `green-*` matches, measured at 1777b2c9. At this base the rename moved 90
occurrences, and 7 `green-*` matches already existed before it: they are `tddux-green-step1` labels in
exhaustive.test.ts (skill name plus suffix, which `\b` matches after the hyphen), present since the 31-03 rename. So
97 = 90 + 7. Nothing outside `.claude/skills/tddux-red-workspace/tools` and `.planning` used the ids; `.planning`
records keep the old ids. The rename ran as an erasable `.ts` script in the session scratchpad over the 13 listed
files.

## Checks (after each commit)

- Gate `check-rgr-routing.ts`: exit 0, 229 rows, 0 FAIL, after both commits.
- Evasions: `EVASIONS GREEN -- 56 CAUGHT, 0 OPEN, 11 unclosable CEILING, 0 unexplained`, after both commits.
- `check-skills.ts`: `OK - 4 skills, 9 example lines, 6 grader definitions`; `identity.test.ts` + `check-skills.test.ts`:
  171 pass, 0 fail.
- `check-cases.ts`: `OK - 36 suites, 239 cases, 115 grader definitions, 115 fixtures`.
- Red workspace `npm run check`: 1006 pass, 0 fail.
- Acceptance: `make the one failing` 1 hit in green; `The move follows confidence` exit 1; red's `that is the
  refactor step` 1 hit.
- Not run (house rules): the full `tools/evals` check, Stryker, any `claude -p` or trigger eval.

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 3 - Blocking] F2's pinned removed/added counts follow the re-anchored text**
- **Found during:** Task 1
- **Issue:** `check-rgr-routing.evasions.test.ts` pins each entry's removed and added character counts; the new
  `find`/`repl` remove 95 and add 146 where the old ones removed 101 and added 152, so the red workspace check failed
  on that one test.
- **Fix:** updated the F2 record to 95 / 146. Verdict, label, floor and rule are unchanged; the counts are data that
  follow the text, like `find` and `repl`.
- **Files modified:** .claude/skills/tddux-red-workspace/tools/check-rgr-routing.evasions.test.ts (in Task 1's commit)
- **Commit:** 888e8eed

**2. Hit counts differ from the plan's 1777b2c9 measurement** (90 renamed, 97 `green-*` matches, against 93 / 93);
explained under "Surface id rename". No file was added to or left out of the plan's 13.

## Worktree setup

Junctions created (to the main checkout's folders): `.claude/skills/tddux-red-workspace/node_modules` and
`tools/evals/node_modules`. No install ran.

## Known Stubs

None.

## Next

D-09 instruction-file review of the new description (orchestrator), briefed with the 0.1.1 body as the source each
claim must match.

## Self-Check: PASSED

- FOUND: plugins/tddux/skills/tddux-green/SKILL.md, .planning/phases/31-fold-rename/31-05-CYCLE-LOG.md
- FOUND: 888e8eed, 1642945c (ancestors of HEAD)
