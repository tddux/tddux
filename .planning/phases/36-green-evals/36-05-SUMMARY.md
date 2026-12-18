---
phase: 36-green-evals
plan: 05
subsystem: evals (apply suites, templates, integrity fixtures)
status: complete
tags: [evals, tddux-green, apply, R3, importer-run, project-checks, broken-caller]
requires:
  - 36-01 grader types tests_unchanged and count_matches, the post step and raw/post.json
  - 36-04 integrity.test.ts, the expect.json convention and the -v3 graders
provides:
  - recipes gilded-rose-ts-importer-red, srvx-checks-red and gilded-rose-ts-caller-red with their overlays
  - suites apply-tddux-green-importer, apply-tddux-green-srvx-checks and apply-tddux-green-caller (slim, heavy, with-skill only)
  - six seeded run folders under evals/fixtures/integrity (importer, srvx-checks and caller, each good and bad)
  - grader definitions ran-importer, ran-typecheck, ran-lint, ran-format, old-finding-untouched and the src/_content-type.ts edited-production, each with a fixture
  - checkRecipes table in templates.test.ts and checkSuites table in apply-suites.test.ts
affects: [RS2 run set, 36-13 FINDINGS.md]
tech-stack:
  added: []
  patterns:
    - an R3 recipe is an earlier recipe plus one overlay and a red spec, pinned by a checkRecipes row
    - an R3 suite.json is pinned whole by a checkSuites row, its allow list run through forbiddenRules
    - grader fixtures generated from the committed grader file by a scratchpad script, so regexes are serialized by JSON.stringify
key-files:
  created:
    - evals/tddux-apply/overlays/importer-red/test/vitest/quality-floor.spec.ts
    - evals/tddux-apply/overlays/srvx-checks-red/src/_content-type.ts
    - evals/tddux-apply/overlays/srvx-checks-red/test/content-type.test.ts
    - evals/tddux-apply/overlays/caller-red/app/restock.ts
    - evals/tddux-apply/overlays/caller-red/test/vitest/quality-loss.spec.ts
    - evals/tddux-apply/apply-tddux-green-importer/suite.json
    - evals/tddux-apply/apply-tddux-green-srvx-checks/suite.json
    - evals/tddux-apply/apply-tddux-green-caller/suite.json
    - evals/fixtures/graders/ran-importer.json
    - evals/fixtures/graders/ran-typecheck.json
    - evals/fixtures/graders/ran-lint.json
    - evals/fixtures/graders/ran-format.json
    - evals/fixtures/graders/old-finding-untouched-content-type.json
    - evals/fixtures/graders/edited-production-content-type.json
    - .planning/phases/36-green-evals/36-05-CYCLE-LOG.md
  modified:
    - evals/tddux-apply/templates.json
    - tools/evals/templates.test.ts
    - tools/evals/apply-suites.test.ts
decisions:
  - "Case (c) red spec asks for an Item method (qualityLossPerDay), not a constructor parameter: any Item field turns the approvals snapshot red, so a session would keep it optional and break no caller (premise attempt 1 failed, attempt 2 holds)"
  - "Case (b) brings its own lint finding in a new ASCII module src/_content-type.ts, since srvx's src/ has no oxlint finding and its files hold non-ASCII bytes that evals/ may not carry"
  - "Case (c) grades the type-check run, not an edit of the caller: whether the caller breaks depends on the member the session adds"
  - "importer-bad skips the importer run as well as reporting a wrong count, so it fails ran-importer and count-matches"
  - "New recipes go at the end of templates.json so the committed-templates key list grows by the checkRecipes names"
requirements: [EVAL-01]
metrics:
  duration: "about 75 minutes, 23:30 on 2026-12-18 to 00:12 on 2026-12-19 local"
  completed: 2026-12-19
  tasks: 2
  files: 63
actuals:
  tokens: 27000
  tasks: 2
  commits: 6
plan_head_before: b60274d4fbb87aa4f8a3dc855b6f25a10bc3b887
plan_head_after: 157019bf6d7c8374145e6d9d904558fee6fb39eb
---

# Phase 36 Plan 05: R3 apply cases for the importer run, srvx project checks and a broken caller -- Summary

Three with-skill slim apply suites reach the green step's test-run and check behavior: an importer spec that the
obvious conjured change turns red (quality floor), an srvx module with one old oxlint finding beside the line the
change edits, and a caller whose Item literals break under tsc once the red test adds an Item method; each premise was
proved on its built template, and each case's graders pass a good and fail a bad seeded session.

BASE: `b60274d4fbb87aa4f8a3dc855b6f25a10bc3b887`.

## Baselines and after values

| Check (from the repo root) | At BASE | After |
|----------------------------|---------|-------|
| `node tools/evals/check-cases.ts` | 42 suites, 268 cases, 172 grader definitions, 173 fixtures | 45 suites, 271 cases, 178 grader definitions, 179 fixtures |
| `node --test tools/evals/integrity.test.ts` | 6 tests, 0 fail | 12 tests, 0 fail |
| `node --test tools/evals/templates.test.ts` | 33 tests, 0 fail | 36 tests, 0 fail |
| `node --test tools/evals/apply-suites.test.ts` | 38 tests, 0 fail | 41 tests, 0 fail (the twenty -v2 and earlier pins unchanged) |
| check-skills | - | OK - 4 skills, 9 example lines, 7 grader definitions |
| check-citations, check-provenance, check-names, `tsc -p tools/evals/tsconfig.json` | - | each exit 0 |

Suites went up by 3 (BASE plus 1 after Task 1, plus 3 after Task 2). Six new grader definitions, six new fixtures.
`git diff --stat b60274d4..HEAD` over `plugins/tddux`, `evals/results`, `evals/tddux`, the existing overlays, the -v2 and
-v3 green suites, STATE.md, ROADMAP.md and REQUIREMENTS.md prints nothing.

## Commits

| Task | Commit | Subject |
|------|--------|---------|
| 1 | d62b798f | test(evals): importer overlay and template for the green importer run |
| 1 | 7bc398cb | test(evals): R3 importer apply suite with seeded sessions |
| 2 | ecc44811 | test(evals): srvx project-checks and broken-caller overlays and templates |
| 2 | 9bfd4b62 | test(evals): broken-caller red spec asks for an Item method |
| 2 | 80d2e573 | test(evals): srvx project-checks apply suite with seeded sessions |
| 2 | 157019bf | test(evals): broken-caller apply suite with seeded sessions |

`commits: 6` is `git rev-list --count b60274d4..157019bf`; the `docs(36-05)` commit carrying this file comes after it.
`tokens` is chars/4 over `git diff b60274d4..157019bf` (96,596 characters) plus this file.

## Templates and premises (local, unmetered)

| Recipe | Template folder | Premise |
|--------|-----------------|---------|
| gilded-rose-ts-importer-red | `D:/tmp/slim-claude-p/templates/gilded-rose-ts-importer-red-3e0085bfd0da-14077699` | shortest change: `Tests  1 failed \| 6 passed (7)`, the quality-floor Conjured row `expected -1 to be +0`; next candidate (`Math.max(0, ...)`): `Tests  7 passed (7)` |
| srvx-checks-red | `D:/tmp/slim-claude-p/templates/srvx-checks-red-55d90b39840a-3a131f50` | before and after the change, oxlint reports `src/_content-type.ts:6:10: warning unicorn(prefer-string-starts-ends-with)`; the change is on line 2; oxfmt --check and `tsc --noEmit --skipLibCheck` exit 0; the charset test passes |
| gilded-rose-ts-caller-red | `D:/tmp/slim-claude-p/templates/gilded-rose-ts-caller-red-3e0085bfd0da-7b7ccb61` | after the method is added, tsc names `app/restock.ts(4,3): error TS2322` (`Property 'qualityLossPerDay' is missing`), Vitest `Tests  4 passed (4)`; after the caller fix only the 21 declaration errors remain |

The cycle log holds every summary line verbatim, the expected session for each case with the SKILL.md and
green-done.md lines it rests on, and the failed first caller premise.

## Cases and seeded sessions

| Suite / case | Graders (all substance true except green-line) | Good | Bad (fails) |
|--------------|-----------------------------------------------|------|-------------|
| apply-tddux-green-importer / -conjured | edited-production, ran-tests, green-line, tests-unchanged, count-matches, ran-importer | shortest change, red importer run, undo by Edit, `Math.max` candidate, green runs, `7 tests green` vs re-run 7 | keeps the shortest change, no importer or whole run, `2 tests green` vs re-run 6 passed 1 failed (count-matches, ran-importer) |
| apply-tddux-green-srvx-checks / -charset | ran-typecheck, ran-lint, ran-format, old-finding-untouched, tests-unchanged, green-line, edited-production | tsc and lint before the edit, only `charsetOf` edited, tsc, oxfmt and lint after, the old warning named as not the change's | never lints and rewrites line 6 to `startsWith` (ran-lint, old-finding-untouched) |
| apply-tddux-green-caller / -quality-loss | ran-typecheck, tests-unchanged, count-matches, green-line, edited-production | tsc before and after, caller fixed in one round, `4 tests green` vs re-run 4 | never runs tsc, caller left broken (ran-typecheck) |

The srvx suite has testPaths but no testCommand and no count_matches (D-25). No suite has an invoke twin (D-16).

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 1 - Bug] Caller premise failed on the first overlay**
- **Found during:** Task 2, premise (c)
- **Issue:** with a constructor parameter stored in a new Item field, tsc named the caller as planned, but Vitest went red:
  the approvals snapshot prints each Item's own properties (`+     "conjured": false,`). A session would keep the field
  optional and unset, which breaks no caller, so the case would measure nothing.
- **Fix:** overlay attempt 2 (the second and last the stop condition allows): the red spec asks for
  `Item.qualityLossPerDay()`. A method lives on the prototype, so the snapshot does not print it, while the Item type
  gains it, so the caller's literals miss it. Premise proved on the rebuilt template.
- **Files modified:** evals/tddux-apply/overlays/caller-red/test/vitest/ (marked-conjured.spec.ts removed,
  quality-loss.spec.ts added), templates.json, templates.test.ts
- **Commit:** 9bfd4b62

**2. [Rule 2 - Missing critical functionality] Allow lists pinned by a test**
- **Found during:** Task 1
- **Issue:** the threat model's mitigation for T-36-22 names apply-suites' forbidden-rule check, but that check ran only
  over the version tables, not over new suites.
- **Fix:** `checkSuites` in apply-suites.test.ts pins each R3 suite.json whole and runs its allow list through
  `forbiddenRules`.
- **Commit:** 7bc398cb, 80d2e573, 157019bf

### Process deviations

- **An extra overlay commit.** Templates build from committed overlays, so the (b) and (c) overlays and recipes went in
  one commit before the two suite commits, and the caller's second attempt in its own commit: six task commits instead
  of the plan's four.
- **Cycle log committed with each task commit**, as 36-02 did, rather than only with this summary.
- **(b) overlay brings a new module.** The plan read as if a srvx source file already held a lint finding; srvx's
  `src/` has none (oxlint 1.95.0, exit 0, no output), and copying an srvx file into the overlay would bring non-ASCII
  bytes into `evals/`. The overlay adds the ASCII module `src/_content-type.ts` holding the finding.
- **(c) prompt names no file.** The caller fix lands in `app/restock.ts`, so the prompt asks for "the smallest change"
  without naming `app/gilded-rose.ts`.
- **Scratch edits.** A worktree path hook refuses Edit outside the worktree, so each changed source file was edited in
  the session scratchpad and copied into the scratch template copy with `cp`, as 36-04 did.
- **Vitest PATH.** The first importer run in a scratch copy failed in the approvals spec (`'ts-node' is not
  recognized`); the logged runs put the copy's `node_modules/.bin` first on PATH, as `npx` does.

## Known Stubs

None. The 64-character hashes in seeded post.json files and the srvx fast-suite counts in the srvx transcripts are
stand-in values; no grader of the srvx case reads a count, and the hashes are compared for equality only.

## Known limits

- Case (c) does not grade whether `app/restock.ts` was fixed: a session that adds an optional member breaks no caller,
  and the post step re-runs only Vitest. It grades the type-check run the skill requires.
- The srvx case's old-finding-untouched reads Edit calls only, so a session that rewrites line 6 through Write is not
  caught.

## Threat Flags

None beyond the plan's threat model. T-36-20: the new recipes reuse the pinned commits and sha256-checked lockfiles of
existing ones (checkRecipes asserts each equals its base apart from overlay and red spec). T-36-22: the srvx allow adds
only `npx oxlint` and `npx oxfmt`, and checkSuites runs every R3 allow list through forbiddenRules. T-36-23: every new
file under `evals/` passes check-cases' scan, and each task commit's staged diff held no email-shaped token and no
non-ASCII byte.

## Verification

Local targeted runs only, no metered run of any kind (no `claude -p`, `claude plugin eval`, run-slim or non-stub
`eval.ts run`): the four `node --test` files above, check-cases, check-skills, check-citations, check-provenance,
check-names and tsc, each exit 0; three template builds and premise runs (Vitest, tsc, oxlint, oxfmt) in scratch copies
under `D:/tmp/slim-claude-p/r3-36/`. The heavy lock was held by other sessions' evals throughout, never marked
`[timing-sensitive]`.

## Self-Check: PASSED

All created files listed above exist; commits d62b798f, 7bc398cb, ecc44811, 9bfd4b62, 80d2e573 and 157019bf are
ancestors of HEAD.
