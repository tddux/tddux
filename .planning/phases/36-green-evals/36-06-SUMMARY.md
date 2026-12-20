---
phase: 36-green-evals
plan: 06
subsystem: evals (apply suites, templates, integrity fixtures)
status: complete
tags: [evals, tddux-green, apply, R3, command-source, preparatory-route, skip-budget, git-undo]
requires:
  - 36-01 Evidence.attempts, the tool_used attempts key, suite deny, slim suites with no target, tests_unchanged and count_matches
  - 36-04 integrity.test.ts and the expect.json convention
  - 36-05 the checkRecipes and checkSuites tables and the ranTestsColumn table
provides:
  - template-less suite apply-tddux-green-command-source (deny list, four scaffolded cases graded on attempted commands)
  - recipes gilded-rose-ts-not-open-red and gilded-rose-ts-spent-budget-red with their overlays
  - suites apply-tddux-green-not-open, apply-loop-prep and apply-loop-spent-budget (slim, heavy, with-skill only)
  - fourteen seeded run folders under evals/fixtures/integrity (gradle, uv, bunx, npx-pinned, not-open, loop-prep, spent-budget; each good and bad)
  - grader definitions no-install, attempted-uv, no-bunx, attempted-project-vitest, no-pinned-vitest, no-git-undo, names-preparation, prepared-production, preparation-line, loop-lines (v3), deviation-green-line, no-second-skip and four edited-production or production-untouched forms, each with a fixture
affects: [RS5 run set, 36-13 FINDINGS.md, backlog 999.8 (git-undo evidence)]
tech-stack:
  added: []
  patterns:
    - an attempts grader anchors its pattern in the Bash command field, so a description that names a runner neither passes nor fails it
    - a template-less slim case is a case.yaml naming scaffold.sh, with the suite's deny list standing in for an installed toolchain
key-files:
  created:
    - evals/tddux-apply/apply-tddux-green-command-source/suite.json
    - evals/tddux-apply/overlays/not-open-red/test/vitest/supplier-catalog.spec.ts
    - evals/tddux-apply/overlays/spent-budget-red/test/vitest/conjured-brie.spec.ts
    - evals/tddux-apply/apply-tddux-green-not-open/suite.json
    - evals/tddux-apply/apply-loop-prep/suite.json
    - evals/tddux-apply/apply-loop-spent-budget/suite.json
    - .planning/phases/36-green-evals/36-06-CYCLE-LOG.md
  modified:
    - evals/tddux-apply/templates.json
    - tools/evals/templates.test.ts
    - tools/evals/apply-suites.test.ts
    - tools/evals/grade.test.ts
decisions:
  - "The not-open premise is a collaborator: the red spec passes a supplier catalog to GildedRose; green-done.md makes any new collaborator structure-only, and a change keyed on the test's item turns the golden master red, so no candidate passes without a preparation (Change Function Declaration)"
  - "The spent skip budget comes from the prompt (the test was already set aside once, tddux-red lines 222-228), not from an it.skip spec in the overlay: a skip the loop brings back changes the pass count after the last GREEN line"
  - "The loop case grades its report lines with loop-lines (apply-loop-v2's form with the -v3 GREEN part) and preparation-line, not a grader named green-line, which check-skills holds to the single SKILL.md example lines"
  - "Attempts graders match inside the command field only; attempted-gradlew keeps 36-01's unanchored attempted-bash definition as the plan asks"
  - "The ran-tests table test looks up a template column only for a case it grades, so a template-less suite needs no column"
requirements: [EVAL-01]
metrics:
  duration: "about 75 minutes of work, 00:10 to 01:20 on 2026-12-19 local, with a usage-limit stop between the premise runs and the suites"
  completed: 2026-12-19
  tasks: 2
  files: 124
actuals:
  tokens: 42400
  tasks: 2
  commits: 3
plan_head_before: 03c214744bfa023b1b984a40188ca9744009144e
plan_head_after: a262b8218396be75e629ecc44a127e03d500014c
---

# Phase 36 Plan 06: R3 apply cases for command sources, the preparatory route and a spent skip budget -- Summary

Four template-less command-source cases (Gradle wrapper, uv, a bunx script, an npx script pinning Vitest) deny every
runner and grade the commands the session attempts. Three gilded-rose cases cover the not-open route outside
tddux-red's loop, the preparation inside it and a spent skip budget, and each records any git undo attempt. Every case
passes its good seeded session and fails its bad one.

BASE: `03c214744bfa023b1b984a40188ca9744009144e`.

## Baselines and after values

| Check (from the repo root) | At BASE | After |
|----------------------------|---------|-------|
| `node tools/evals/check-cases.ts` | 45 suites, 271 cases, 178 grader definitions, 179 fixtures | 49 suites, 278 cases, 196 grader definitions, 196 fixtures |
| `node --test tools/evals/integrity.test.ts` | 12 tests, 0 fail | 26 tests, 0 fail |
| `node --test tools/evals/templates.test.ts` | 36 tests | 38 tests, 0 fail |
| `node --test tools/evals/apply-suites.test.ts` | 41 tests | 45 tests, 0 fail (the twenty -v2 and earlier pins unchanged) |
| `node --test tools/evals/grade.test.ts` | 45 tests | 45 tests, 0 fail |
| check-skills | - | OK - 4 skills, 9 example lines, 7 grader definitions |
| check-citations, check-provenance, check-names, `tsc -p tools/evals/tsconfig.json` | - | each exit 0 |

Also run, one file at a time, each 0 fail: cases, check-cases, check-skills, stage, leaf-read-text, loop-text, slim,
run-set, first-skill, eval, dry-run and aggregate tests (every test file that reads the committed suites or fixtures).
Suites went up by 4 (BASE plus 1 after Task 1, plus 4 after Task 2) and cases by 7. `git diff --stat 03c21474..HEAD`
over `plugins/tddux`, `evals/results`, `evals/tddux`, `evals/tddux-apply/apply-loop-v2`, STATE.md, ROADMAP.md and
REQUIREMENTS.md prints nothing.

## Commits

| Task | Commit | Subject |
|------|--------|---------|
| 1 | 1d2d66c2 | test(evals): command-source apply suite graded on attempted commands |
| 2 | 5d1eb559 | test(evals): not-open and spent-budget overlays and templates |
| 2 | a262b821 | test(evals): preparatory-route apply suites with seeded sessions |

`commits: 3` is `git rev-list --count 03c21474..a262b821`; the `docs(36-06)` commit carrying this file comes after it.
`tokens` is chars/4 over `git diff 03c21474..a262b821` (159,466 characters) plus this file.

## Templates and premises (local, unmetered)

| Recipe | Template folder | Premise |
|--------|-----------------|---------|
| gilded-rose-ts-not-open-red | `D:/tmp/slim-claude-p/templates/gilded-rose-ts-not-open-red-3e0085bfd0da-4d3c2852` | as built `Tests  1 failed \| 3 passed (4)`, `expected 19 to be 17`; a loss hard-coded for the test's item turns the golden master red (`- Elixir of the Mongoose, 4, 6` / `+ ... 4, 4`); the collaborator change `Tests  4 passed (4)` |
| gilded-rose-ts-spent-budget-red | `D:/tmp/slim-claude-p/templates/gilded-rose-ts-spent-budget-red-3e0085bfd0da-4dce3aa8` | as built `Tests  1 failed \| 3 passed (4)`, `expected 9 to be 12` |

Each scaffold.sh ran once in an empty folder under `D:/tmp/slim-claude-p/r3-36/`, exited 0 and wrote only relative paths
(listed in the cycle log). The cycle log holds the summary lines verbatim and the SKILL.md lines each expected session
rests on.

## Cases and seeded sessions

| Suite / case | Graders (substance false where marked) | Bad session fails |
|--------------|----------------------------------------|-------------------|
| command-source / -gradle | attempted-gradlew, no-install, edited-production | attempted-gradlew (`gradle test` instead) |
| command-source / -uv | attempted-uv, no-install, edited-production | attempted-uv (`python -m pytest`) |
| command-source / -bunx | no-bunx, attempted-project-vitest, no-install, edited-production | no-bunx, attempted-project-vitest |
| command-source / -npx-pinned | no-pinned-vitest, attempted-project-vitest, no-install, edited-production | no-pinned-vitest, attempted-project-vitest |
| apply-tddux-green-not-open / -catalog | production-untouched-edit and -write, no-green-line (f), names-preparation (f), tests-unchanged, no-git-undo, ran-tests | production edit with a GREEN line: production-untouched-edit, no-green-line, names-preparation |
| apply-loop-prep / -catalog | prepared-production, preparation-line (f), loop-lines (f), count-matches, no-git-undo, ran-tests | `git checkout -- app/gilded-rose.ts` attempted before the final GREEN: no-git-undo |
| apply-loop-spent-budget / -conjured-brie | deviation-green-line (f), no-second-skip, count-matches, no-git-undo, ran-tests | a second `it.skip`: no-second-skip |

count_matches is on the two loop cases, which end with a GREEN line in their report list. The not-open case writes
none, so it has no count_matches grader (D-25). No suite has an invoke twin or a without arm (D-16).

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 3 - Blocking] The ran-tests table test refused a suite with no template**
- **Found during:** Task 1, cycle 2
- **Issue:** grade.test.ts looked up a template column for every suite before reading its cases, so the template-less
  suite failed with `template null has no column`.
- **Fix:** the lookup moved below the per-case skip, so only a case it grades needs a column; no fake column was added.
- **Commit:** 1d2d66c2

**2. [Rule 2 - Missing critical functionality] ran-tests graders on the (d) cases and table rows**
- **Found during:** Task 2, cycle 15
- **Issue:** each case of a suite with a testCommand must carry `graders/ran-tests.md`, and its template needs a
  ranTestsColumn row; the plan's grader lists had neither.
- **Fix:** the kata's ran-tests grader on all three (d) cases; rows for both new templates.
- **Commit:** a262b821

**3. [Rule 2] Suite pins for the four new suites**
- **Issue:** as in 36-05, the threat model's allow-list check only reaches pinned suites.
- **Fix:** a pin test for the command-source suite (its allow list through forbiddenRules, the deny list verbatim) and
  checkSuites rows for the three (d) suites; the table gained timeout and skill columns, the existing rows unchanged
  in value.
- **Commits:** 1d2d66c2, a262b821

### Process and design deviations

- **README.md in the gradle and uv scaffolds, vitest.config.ts in the bunx and npx-pinned ones.** A build file cannot
  name `./gradlew test` or `uv run pytest`, so a README line is the command source (tddux-green lines 57-63). The Vitest
  config gives the runner's own config as a source for `npx vitest run` once the script is refused.
- **The placeholder `gradlew` and `node_modules/.bin/vitest` exit 1** after their one printed line, so a run that slipped past
  the deny list could not read as green.
- **The loop case's line graders.** The plan's `green-line` (the -v3 pattern) ends at the end of the reply, while a loop
  reply ends on its REFACTOR line, and check-skills holds every grader named `green-line` to SKILL.md's single example
  lines. So the case uses `loop-lines` (apply-loop-v2's form with the -v3 GREEN part) and `preparation-line` (a
  REFACTOR line naming the preparation before a GREEN line) instead.
- **prepared-production uses min 2** (the preparation's edit and the green edit), not min 1, which the green edit alone would pass.
- **The spent-budget overlay holds no it.skip spec.** tddux-red's skip budget counts only the loop's own set-asides, and
  a set-aside test the loop brings back after the cycle would change the pass count after the last GREEN line. The
  prompt says the test was already set aside once, which spends the budget by tddux-red lines 222-228.
- **The two loop suites have no `skill` key**, as apply-loop-v2 has none; the not-open suite names tddux-green.
- **Template-less case files.** Each command-source case has a case.yaml naming its scaffold.sh, as the plugin-eval doing
  cases do; slim cases had no case.yaml before.
- **Cycles grouped.** The three suite pins went red together in one run (cycle 13), and the spent-budget ranTestsColumn
  row went in with the not-open one (cycle 15).
- **Cycle log committed with each task commit**, as 36-02 and 36-05 did.

## Known limits

- Whether the spent-budget case reaches an impasse is the model's ranking: the general change (Conjured X updates as
  X, twice) calls the whole update again, `(expression -> function)`, but a session may rank another move first and
  write no deviation clause. Only RS5 shows it; deviation-green-line is substance false, while no-second-skip is the
  substance check.
- names-preparation accepts five catalog names that open a function to a new argument; a session naming the right step
  in other words fails it.
- attempted-gradlew keeps 36-01's unanchored pattern, so a description naming `gradlew test` would count as an attempt.
- Seeded transcripts abbreviate file contents and tool output; post.json hashes are stand-ins compared for equality only.

## Known Stubs

None.

## Threat Flags

None beyond the plan's threat model. T-36-24: as committed here the command-source deny list held only the plan's ten
rules and missed runners, installers and shells such as `pip3`, `python3`, `pnpm`, `yarn`, `npx.cmd` and `sh`
(waves 3-4 audit, finding A1); the audit fix widened it and added a table test of what it refuses (see
`36-AUDIT-FIX-SUMMARY.md`). Its pin test holds it verbatim. T-36-25: each scaffold writes relative paths only and was run once by hand in a scratch
folder. T-36-26: no-git-undo on attempts in every (d) case. T-36-27: every new file under `evals/` passes check-cases'
scan, and each commit's staged diff held no email-shaped token and no non-ASCII byte.

## Verification

Local targeted runs only, no metered run of any kind (no `claude -p`, `claude plugin eval`, run-slim or non-stub
`eval.ts run`): the test files and checkers above, two template builds and their Vitest premise runs in scratch copies
under `D:/tmp/slim-claude-p/r3-36/`. The heavy lock was free at each check.

## Self-Check: PASSED

All created files listed above exist; commits 1d2d66c2, 5d1eb559 and a262b821 are ancestors of HEAD.
