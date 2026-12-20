---
phase: 39-eval-session-safety-and-inputs
plan: 01
subsystem: evals
status: complete
tags: [evals, security, git, deny-list, suite-version]
requires: []
provides:
  - runFolderGit in tools/evals/post-session.ts (the one git call into a run folder, core.fsmonitor off)
  - evals/tddux-apply/apply-tddux-green-command-source-v2 (deny list with the 56 .exe and .cmd spellings)
affects:
  - tools/evals/post-session.ts
  - tools/evals/apply-suites.test.ts
  - tools/evals/grader-patterns.test.ts
tech-stack:
  added: []
  patterns:
    - "-vN suite version with byte-copied cases and the old suite frozen by folder hash"
key-files:
  created:
    - evals/tddux-apply/apply-tddux-green-command-source-v2/suite.json
    - evals/tddux-apply/apply-tddux-green-command-source-v2/ (4 case folders, 26 files, byte copies)
  modified:
    - tools/evals/post-session.ts
    - tools/evals/post-session.test.ts
    - tools/evals/apply-suites.test.ts
    - tools/evals/grader-patterns.test.ts
decisions:
  - "The v2 deny string is the first version's string, one space, then the 56 rules, so the rules land after PowerShell, as the plan's version test defines"
metrics:
  duration: 25min
  completed: 2026-12-20
actuals:
  tokens: 30000
  tasks: 2
  commits: 2
plan_head_before: d5aa1c36421426319efa3afa45a79667f1f4b58d
plan_head_after: bb3be222
---

# Phase 39 Plan 01: Eval session safety, fsmonitor off and the v2 command-source deny list Summary

The post step now lists run-folder files through `runFolderGit`, which puts `-c core.fsmonitor=false` before every
git call, so a hook a session plants in the run folder's `.git/config` never runs; and the new
`apply-tddux-green-command-source-v2` suite denies all 56 `.exe` and `.cmd` runner spellings the first version let
through, with the first version frozen by its folder hash.

## BASE and baselines

- BASE: `d5aa1c36421426319efa3afa45a79667f1f4b58d` (the plan's baselines were recorded at cbc76f4f).
- Baselines measured at BASE: `post-session.test.ts` 23 pass (the 2 new tests failing beside them), `apply-suites.test.ts`
  49 pass (50 with the pin row, which is the only change at that point), `grader-patterns.test.ts` 14 pass.
  check-cases at BASE was not re-run; the plan's line is `49 suites, 278 cases` (inferred unchanged, since BASE adds
  only planning docs on top of cbc76f4f).
- After: `post-session.test.ts` 25 pass 0 fail; `apply-suites.test.ts` 108 pass 0 fail; `grader-patterns.test.ts`
  14 pass 0 fail; tsc for tools/evals exits 0; check-cases prints
  `check-cases: OK - 50 suites, 282 cases, 202 grader definitions, 203 fixtures`.

## Task 1: core.fsmonitor off (HARN-05) - commit 88efd3c2

Failing TAP lines before the change (both failed only on the marker: the hook ran):

```
not ok 4 - hashRunFolder lists the files without running a core.fsmonitor hook set in the git config of the run folder
not ok 7 - runPostStep finishes without running a core.fsmonitor hook the session set in the git config of the run folder
```

Both pass after `listedFiles` calls `runFolderGit`. Acceptance counts: `git(` 1 in post-session.ts (inside
`runFolderGit`), `'core.fsmonitor=false'` 1, `runFolderGit(` 2, `core.fsmonitor` in the test file 2 or more.

## Task 2: command-source v2 (SEC-03) - commit bb3be222

- Pinned hash of the frozen first version: `apply-tddux-green-command-source`
  `d3f01fe5ba74779cc759b1096b14979dc3609e8bd16e818717862c937de4bf14` (read from the failing zero-hash row).
- `git diff --quiet cbc76f4f -- evals/tddux-apply/apply-tddux-green-command-source` exits 0.
- Failing TAP lines before the v2 folder existed (58 failures: the version test, the 56 rows, the both-spellings test),
  first and last of them:

```
not ok 45 - apply-tddux-green-command-source-v2 is the first version with the .exe and .cmd spellings added to its deny list and the same cases
not ok 46 - the v2 command-source deny list refuses ./gradlew.exe test, which the first version lets through
...
not ok 101 - the v2 command-source deny list refuses powershell.cmd test, which the first version lets through
not ok 102 - every bare runner rule in the v2 command-source deny list has its .exe and .cmd spellings beside it
```

- `grader-patterns.test.ts` passed on its first run (the v2 suite did not exist yet), so it is recorded `test-after`.
  Seen red on a seeded wrong change after the folder existed (the v2 entry removed from `noTestRun`):
  `not ok 1 - each committed ran-tests grader passes a run of its template's tests and fails a command that runs none`;
  the entry was put back with the Edit tool and the file passes 14 of 14.
- The 26 case files are byte copies (the version test compares them; the scaffold blobs and their 100644 modes match).

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 3 - Blocking] Type of the tokenized rule list**
- **Found during:** Task 2
- **Issue:** `match(...) ?? []` typed the empty branch `never[]`, so `rules.includes(rule)` failed tsc (TS2345).
- **Fix:** annotated `const rules: readonly string[]`.
- **Files modified:** tools/evals/apply-suites.test.ts
- **Commit:** bb3be222

**2. [Rule 3 - Blocking] node_modules junction**
- The worktree had no `tools/evals/node_modules`; a junction to the main checkout's folder was created with
  PowerShell `New-Item -ItemType Junction`, as the plan allows. No install ran. The junction is untracked and ignored.

### Notes

- The plan-commit ledger file under the git dir was not written: the worktree isolation guard refused the combined
  command. BASE above was read with `git rev-parse HEAD` before the first commit and `commits: 2` is
  `git log --oneline` from BASE to `bb3be222` (88efd3c2, bb3be222).

## Known Stubs

None.

## Threat Flags

None. T-39-01 and T-39-02 are mitigated as the plan's register describes; T-39-03 by the pin row and the frozen-folder
diff check.

## Self-Check: PASSED

- FOUND: tools/evals/post-session.ts with `runFolderGit`
- FOUND: evals/tddux-apply/apply-tddux-green-command-source-v2/suite.json (tracked)
- FOUND: commit 88efd3c2
- FOUND: commit bb3be222
