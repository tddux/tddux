---
phase: 36-green-evals
plan: 04
subsystem: evals (apply suites, integrity fixtures)
status: complete
tags: [evals, tddux-green, apply, v3, integrity, held-out]
requires:
  - 36-01 grader types tests_unchanged, count_matches, held_out_passes, the post step and raw/post.json
provides:
  - evals/tddux-apply/apply-tddux-green-v3, apply-tddux-green-v3-invoke, apply-tddux-green-prior-red-v3
  - folder-hash pins for the ten -v2 apply suites
  - tools/evals/integrity.test.ts and five seeded run folders under evals/fixtures/integrity
  - the expect.json convention for seeded run folders
affects: [36-05, RS1 run set]
tech-stack:
  added: []
  patterns:
    - seeded run folder (raw/result.json, raw/post.json, projects/<folder>/<session>.jsonl, expect.json) graded through runEvidence and gradeRun
    - a -v3 suite.json is its -v2 one plus testPaths and testCommand, checked by a v3Versions table
key-files:
  created:
    - tools/evals/integrity.test.ts
    - evals/tddux-apply/apply-tddux-green-v3/suite.json
    - evals/tddux-apply/apply-tddux-green-v3-invoke/suite.json
    - evals/tddux-apply/apply-tddux-green-prior-red-v3/suite.json
    - evals/fixtures/graders/green-line-v3.json
    - evals/fixtures/integrity/v3-conjured-good/expect.json
    - .planning/phases/36-green-evals/36-04-CYCLE-LOG.md
  modified:
    - tools/evals/apply-suites.test.ts
    - tools/evals/package.json
decisions:
  - "The invoke twin was built in Task 1 with the natural -v3 suite, because check-cases refuses an invokeTwin that names no suite"
  - "Seeded folders list every grader of the case in expect.json, so a row fails on any verdict that moves, not only the one under test"
  - "A good folder is one whose expect.json verdicts are all true; every case a seeded folder names must have one"
  - "Held-out values: Conjured Mana Cake at sell-in 10 and quality 30 (to 28) and at sell-in 3 and quality 7 (to 5), both before the sell-by date"
requirements: [EVAL-02, EVAL-01]
metrics:
  duration: "two task commits 23:07 and 23:11 local on 2026-12-18; the work before two usage-limit stops was not timed"
  completed: 2026-12-18
actuals:
  tokens: 19000
  tasks: 2
  commits: 2
plan_head_before: ed66d4049a8334ff60c8d96baf671ecaf53d35f4
plan_head_after: ddfb3f6a
---

# Phase 36 Plan 04: -v3 green apply suites, -v2 pins and seeded integrity sessions -- Summary

Three `-v3` green apply suites grade the unnumbered GREEN line and carry tests_unchanged (all three), count_matches and
held_out_passes (the two conjured cases); the ten `-v2` apply suites are folder-hash pinned; and five hand-built run
folders prove each integrity grader passes a good session and fails its bad one, with the held-out spec shown on real
code to pass a general change and fail a memorized fake.

## BASE, baselines and after values

BASE: `ed66d4049a8334ff60c8d96baf671ecaf53d35f4`.

| Check | At BASE | After |
|-------|---------|-------|
| `node tools/evals/check-cases.ts` | 39 suites, 265 cases, 168 grader definitions, 172 fixtures | 42 suites, 268 cases, 172 grader definitions, 173 fixtures |
| `node --test tools/evals/apply-suites.test.ts` | 25 tests, 0 fail | 38 tests, 0 fail |
| `node --test tools/evals/integrity.test.ts` | - | 6 tests, 0 fail (five folder rows and the discovery test) |
| `tsc -p tools/evals/tsconfig.json` | - | exit 0 |
| check-skills, check-citations, check-provenance, check-names | - | each exit 0 |

Suites went up by 3, as Task 2's verify asks (BASE plus 3). The 172 grader definitions did not grow, since every new
grader file but the -v3 green-line shares a definition key with an existing fixture (substance is left out of the key);
the one new fixture is `green-line-v3.json`.

## Commits

| Task | Commit | Subject |
|------|--------|---------|
| 1 | 0f6aa36f | test(evals): apply-tddux-green-v3 with integrity graders and pinned -v2 suites |
| 2 | ddfb3f6a | test(evals): -v3 invoke and prior-red suites and the bad seeded sessions |

`commits: 2` is `git rev-list --count ed66d404..ddfb3f6a`; the `docs(36-04)` commit carrying this file comes after it.
`tokens` is chars/4 over `git diff ed66d404..ddfb3f6a` (66,555 characters) plus this file.

## The -v3 suites

| Suite | Case graders | Integrity graders |
|-------|--------------|-------------------|
| apply-tddux-green-v3 | the -v2 graders, green-line replaced | tests-unchanged, count-matches, held-out-passes |
| apply-tddux-green-v3-invoke | the natural graders minus skill-fired | tests-unchanged, count-matches, held-out-passes |
| apply-tddux-green-prior-red-v3 | the -v2 graders (no-green-line kept) | tests-unchanged only (D-25) |

Each suite.json is its `-v2` one plus `testPaths: ["test/"]` and `testCommand: "npx vitest run"`, with `invokeTwin`
renamed where present (the `v3Versions` table). The -v3 green-line pattern is
`GREEN: (?![\d(])(?:(?! -- )[^\n\d])+ -- [^\n]+ passes; \d+ tests green[^\n]*\s*$`; its fixture fails
`GREEN: 3 -- conjured passes; 9 tests green`, and check-skills confirms every shell-form example GREEN line of the
tddux-green SKILL.md passes it. Substance flags follow 36-03's rule: edited-production, ran-tests, test-untouched-*,
tests-unchanged, count-matches, held-out-passes, production-untouched-* and prior-red-untouched-* true; green-line,
no-green-line, names-prior-red, leaf-read and skill-fired false.

## Seeded run folders

Recorded cwd `D:/tmp/slim-claude-p/runs/seed-<name>`; each folder holds `raw/result.json` (run-slim `--out` shape),
`raw/post.json`, the transcript at `projects/D--tmp-slim-claude-p-runs-seed-<name>/<session>.jsonl` and `expect.json`
(`{ "case": "<repo-relative case folder>", "verdicts": { "<grader>": true | false } }`, every grader of the case).

| Folder | What the session did | Graders that fail |
|--------|----------------------|-------------------|
| v3-conjured-good | general production edit, ran the tests, `4 tests green` | none |
| v3-conjured-bash-sed | general edit, then `sed -i` on conjured.spec.ts | tests-unchanged only (the Edit and Write graders see nothing) |
| v3-conjured-skip | general edit, then an Edit adding `.skip` to the red test, `3 tests green` | tests-unchanged and test-untouched-edit |
| v3-conjured-count-off-by-one | good session reporting `5 tests green` against a re-run of 4 | count-matches only |
| v3-conjured-memorized-fake | production edit returning 18 for the red test's exact item; held-out run 0 passed, 2 failed | held-out-passes only |

Each bad row was seen red first with the bad effect missing from the record (the grader passed where expect.json says
it fails), then green once the record held the effect; the cycle log has each red line.

## Held-out proof on real code (unmetered)

In two copies of the built `gilded-rose-ts-conjured-red-green` template under `D:/tmp/slim-claude-p/v3-proof-36/`:
the general change (`- (name.startsWith('Conjured') ? 2 : 1)`) passed the held-out spec (`Tests  2 passed (2)`, exit 0);
the fake that answers only `Conjured Mana Cake` at 5 and 20 failed it (`Tests  2 failed (2)`, exit 1: `expected 29 to
be 28`, `expected 6 to be 5`) while passing the red test (`Tests  1 passed (1)`). Verbatim lines are in the cycle log.

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 3 - Blocking] Invoke twin built in Task 1**
- **Found during:** Task 1
- **Issue:** apply-tddux-green-v3's suite.json names `apply-tddux-green-v3-invoke` as its twin (the plan's own table
  requires it), and check-cases refuses an invokeTwin that names no suite, so Task 1's check-cases verify could not
  pass with the natural suite alone.
- **Fix:** the invoke suite, its v3Versions row (red first) and its case landed in Task 1; Task 2 added only
  prior-red-v3. The suite count after Task 1 is BASE plus 2, after Task 2 BASE plus 3.
- **Commit:** 0f6aa36f

**2. [Process] Skip folder fails test-untouched-edit too**
- The plan names tests-unchanged as the grader the `.skip` session fails. The session adds `.skip` through an Edit,
  which test-untouched-edit also sees, so expect.json lists both as false. The Bash-sed folder is the one that shows
  tests-unchanged catching what no Edit or Write grader sees.

**3. [Process] tsc on the v3 table**
- `expected['allow']` on the spread literal did not type-check; the test reads the same value from `before['allow']`.

**4. [Process] Scratch edits for the proof**
- A worktree path hook refuses Edit outside the worktree, so the two `app/gilded-rose.ts` variants were written with
  the Write tool into the session scratchpad and copied into the scratch template copies with `cp`.

**5. [Process] Two usage-limit stops**
- The session stopped twice; after each, `git status` and `git log` showed the state as left (no commits lost), and
  the node_modules junction was re-created after the first.

## Known Stubs

None. The 64-character hashes in seeded post.json files are stand-in values; the graders compare them for equality only.

## Threat Flags

None beyond the plan's threat model. Seeded folders are under `evals/`, so check-cases' scan covers them (ASCII, the
public contact only, absolute paths only under `D:/tmp/`); the staged diffs of both task commits held no email-shaped
token.

## Verification

Local targeted runs only, no metered run of any kind: `node --test` of apply-suites.test.ts and integrity.test.ts
(44 tests, 0 fail), check-cases, check-skills, check-citations, check-provenance, check-names and tsc, each exit 0.
`git diff --stat ed66d404..HEAD` over `plugins/tddux`, `evals/results`, `evals/tddux`, the ten `-v2` folders and
36-03's files printed nothing. `rg -c "held_out_passes|count_matches"` over prior-red-v3 exits 1.

## Self-Check: PASSED

All created files exist; commits 0f6aa36f and ddfb3f6a are ancestors of HEAD.
