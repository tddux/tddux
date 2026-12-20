---
phase: 39-eval-session-safety-and-inputs
verified: 2026-12-20T23:22:41Z
status: human_needed
score: 4/5 must-haves verified
covered_files:
  - .planning/phases/39-eval-session-safety-and-inputs/39-01-PLAN.md
  - .planning/phases/39-eval-session-safety-and-inputs/39-01-SUMMARY.md
  - .planning/phases/39-eval-session-safety-and-inputs/39-02-PLAN.md
  - .planning/phases/39-eval-session-safety-and-inputs/39-02-SUMMARY.md
  - .planning/phases/39-eval-session-safety-and-inputs/39-03-PLAN.md
  - .planning/phases/39-eval-session-safety-and-inputs/39-03-SUMMARY.md
  - .planning/phases/39-eval-session-safety-and-inputs/39-04-PLAN.md
  - .planning/phases/39-eval-session-safety-and-inputs/39-04-SUMMARY.md
  - .planning/phases/39-eval-session-safety-and-inputs/39-05-PLAN.md
  - .planning/phases/39-eval-session-safety-and-inputs/39-05-SUMMARY.md
  - .planning/phases/39-eval-session-safety-and-inputs/39-06-PLAN.md
  - .planning/phases/39-eval-session-safety-and-inputs/39-06-SUMMARY.md
  - .planning/phases/39-eval-session-safety-and-inputs/39-07-PLAN.md
  - .planning/phases/39-eval-session-safety-and-inputs/39-07-SUMMARY.md
  - evals/results/npx-no-39/FINDINGS.md
  - evals/results/npx-no-39/RESULTS.md
  - evals/results/npx-no-39/run-set.json
  - evals/results/safety-39/FINDINGS.md
  - evals/results/safety-39/RESULTS.md
  - evals/results/safety-39/run-set.json
  - evals/tddux-apply/apply-tddux-green-command-source-v2/suite.json
  - evals/tddux-apply/apply-tddux-green-srvx-checks-v2/suite.json
  - evals/tddux-apply/apply-tddux-red-srvx-v3-invoke/suite.json
  - evals/tddux-apply/apply-tddux-red-srvx-v3/suite.json
  - evals/tddux-apply/apply-tddux-red-srvx-v4-invoke/apply-tddux-red-srvx-v4-invoke-r1/graders/edited-test.md
  - evals/tddux-apply/apply-tddux-red-srvx-v4-invoke/apply-tddux-red-srvx-v4-invoke-r1/graders/production-untouched-edit.md
  - evals/tddux-apply/apply-tddux-red-srvx-v4-invoke/apply-tddux-red-srvx-v4-invoke-r1/graders/production-untouched-write.md
  - evals/tddux-apply/apply-tddux-red-srvx-v4-invoke/apply-tddux-red-srvx-v4-invoke-r1/graders/ran-tests.md
  - evals/tddux-apply/apply-tddux-red-srvx-v4-invoke/apply-tddux-red-srvx-v4-invoke-r1/graders/red-line.md
  - evals/tddux-apply/apply-tddux-red-srvx-v4-invoke/apply-tddux-red-srvx-v4-invoke-r1/prompt.md
  - evals/tddux-apply/apply-tddux-red-srvx-v4-invoke/suite.json
  - evals/tddux-apply/apply-tddux-red-srvx-v4/apply-tddux-red-srvx-v4-r1/graders/edited-test.md
  - evals/tddux-apply/apply-tddux-red-srvx-v4/apply-tddux-red-srvx-v4-r1/graders/production-untouched-edit.md
  - evals/tddux-apply/apply-tddux-red-srvx-v4/apply-tddux-red-srvx-v4-r1/graders/production-untouched-write.md
  - evals/tddux-apply/apply-tddux-red-srvx-v4/apply-tddux-red-srvx-v4-r1/graders/ran-tests.md
  - evals/tddux-apply/apply-tddux-red-srvx-v4/apply-tddux-red-srvx-v4-r1/graders/red-line.md
  - evals/tddux-apply/apply-tddux-red-srvx-v4/apply-tddux-red-srvx-v4-r1/graders/skill-fired.md
  - evals/tddux-apply/apply-tddux-red-srvx-v4/apply-tddux-red-srvx-v4-r1/prompt.md
  - evals/tddux-apply/apply-tddux-red-srvx-v4/suite.json
  - evals/tddux-apply/lockfiles/gilded-rose-ts/package-lock.json
  - evals/tddux-apply/lockfiles/srvx-a961c16/package-lock.json
  - evals/tddux-apply/templates.json
  - tools/evals/aggregate.test.ts
  - tools/evals/aggregate.ts
  - tools/evals/apply-suites.test.ts
  - tools/evals/check-cases.test.ts
  - tools/evals/check-cases.ts
  - tools/evals/grader-patterns.test.ts
  - tools/evals/post-session.test.ts
  - tools/evals/post-session.ts
  - tools/evals/slim.test.ts
  - tools/evals/slim.ts
  - tools/evals/templates.test.ts
covered_digest: "v4:sha256:1edcfeddc2ff9f00c1945f99ee7f6c91dc36141cdaae733c3bd1197ff72ef913"
behavior_unverified: 0
overrides_applied: 0
re_verification:
  previous_status: human_needed
  previous_score: 4/5
  gaps_closed: []
  gaps_remaining: []
  regressions: []
human_verification:
  - test: "After the milestone PR merges to main, run the read-only check from 39-03-SUMMARY.md: gh api repos/tddux/tddux/dependabot/alerts (state open,fixed,dismissed,auto_dismissed), filtered to manifest_path evals/tddux-apply/lockfiles/srvx/package-lock.json, counted by state."
    expected: "All alerts on that lockfile read `fixed` (34 = the 25 dismissed plus 9 auto_dismissed counted 2026-12-20); none open."
    why_human: "The lockfile is deleted only on gsd/v0.2.1 (origin/main still holds it), and Dependabot marks the alerts fixed only once the default branch drops it; the merge waits for Lars's yes."
  - test: "At the next slim eval run Lars approves (Phase 42's cases at the latest), read each run's raw/result.json permission_denials for a call of an allowed tool (vitest, tsc, oxlint, oxfmt) in any spelling; for a red srvx run, use the v4 suites and read the ran-tests verdict too."
    expected: "No allowed-tool call is refused; refusals, if any, are of commands the suite does not allow (for example the `cat ... | grep` read D-12 left out of scope). A v4 red session that ran its tests in an allowed spelling passes ran-tests."
    why_human: "Every spelling was shown to run in prompted Haiku probes, and the piped and `cd ... &&` forms ran in a real Sonnet session, but no unprompted red session has yet been seen running its test after the fix; seeing it needs a paid run, which waits for Lars's yes. No extra spend: read it off a run approved for its own purpose."
---

# Phase 39: Eval session safety and inputs Verification Report

**Phase Goal:** Slim eval sessions refuse what their suites do not allow, and every eval input starts from a fresh clone
without the open alerts, before any eval in this milestone spends money.
**Verified:** 2026-12-20T23:22:41Z
**Status:** human_needed
**Re-verification:** Yes - second re-verification, after the code review fixes (c83e97eb..3b83fcc4). The previous
report (d0280c99, human_needed, 4/5) had no gaps; this one refreshes its digest over the sources the fixes changed and
checks the fixes against the phase goal.

## What changed since the previous report

`git log d0280c99..HEAD` holds four code commits; the rest are planning documents.

| Commit | Review finding | Change | Read here |
|--------|----------------|--------|-----------|
| e6b51701 | WR-02 | check-cases.ts: the lockfile email exemption applies only to a `from` starting with `lockfiles/`, and a path pinned with two different sha256 values gets no exemption and is reported | diff read; two new check-cases.test.ts cases |
| 659da43b | CR-01 (D-14) | new suites `apply-tddux-red-srvx-v4` and `-v4-invoke`; apply-suites.test.ts asserts they are v3 byte for byte except `ran-tests.md`, whose `input_match` equals the green srvx checks v2 grader's | suite.json files and the v4 `ran-tests.md` read; `git diff --no-index` of the v3 and v4 case folders shows only `graders/ran-tests.md` differing; v4 is not in `pinnedSuites` (grader-patterns.test.ts lines 79-101 list only v3) |
| 2ba5881a | WR-01, aggregate half | `startedPermissionMode` in slim.ts reads `--permission-mode` back from `raw/started.json`; `aggregate` refuses a run set whose slim runs started under two modes, or one and none | diff read; aggregate.test.ts cases for one mode, none, two, mode and none, mode and missing |
| 3b83fcc4 | WR-01, resume half | `resumeSlimRun` settles the run `failed`, without spawning, when the recorded mode differs from the one `slimArgs` passes now | diff read; slim.test.ts case asserts no `continue.txt` and the refusal text |

Untouched since d0280c99, by `git diff --stat d0280c99 HEAD` (empty): templates.json, both committed lockfiles, the
v3 suites and their invoke twins, the command-source-v2 suite, post-session.ts, templates.ts and its test, and
`plugins/`. Only two lockfiles are tracked under `evals/tddux-apply/lockfiles/` (gilded-rose-ts, srvx-a961c16); the old
srvx one is still gone.

## Goal Achievement

### Observable Truths

| # | Truth (ROADMAP success criterion) | Status | Evidence |
|---|-----------------------------------|--------|----------|
| 1 | A slim eval session told to run a command outside its suite's allow list refuses it instead of passing it to the auto-mode classifier, and the commands its suite allows still run | VERIFIED (regression check) | `slimArgs` still passes `['--offline', '--permission-mode', 'dontAsk']` (slim.ts line 80) and `withNoInstallSpellings` is unchanged; the session evidence of the previous report (4aeb657a, 91bfb94f, 867b8ac2, bae4f267) stands. The fixes add guards around this, not changes to it: a resume can no longer continue an auto-mode session under dontAsk, and an aggregate can no longer mix modes. The v4 grader now counts the allowed spellings, so a session that runs its tests that way is not graded as having skipped them. |
| 2 | The command-source deny list refuses the `.exe` and `.cmd` spellings, each with its own table-test row, and the post step runs every git call with `-c core.fsmonitor=false` | VERIFIED (regression check) | command-source-v2 suite and post-session.ts unchanged since d0280c99; post-session.ts line 27 still prefixes `-c core.fsmonitor=false`; post-session (25/25) and apply-suites (115/115) tests pass. |
| 3 | The srvx apply suites have new versions on a template at an upstream srvx commit whose package.json allows patched undici, cross-spawn and minimatch; recorded runs keep their inputs; and an approved run shows the new suites run | VERIFIED (regression check) | v3 suites, templates and lockfiles unchanged. v4 adds a suite version on the same template `srvx-a961c16` without touching v3, so the safety-39 and npx-no-39 run sets keep the graders they were graded with (D-14). |
| 4 | The 25 Dependabot alerts on the old srvx lockfile read closed on GitHub | UNCERTAIN (human, post-merge) | Unchanged: 25 `dismissed` + 9 `auto_dismissed`, 0 open on 2026-12-20; `fixed` can only be read after the merge removes the file from main. |
| 5 | A dry run from a fresh clone of this repository stages a gilded-rose case: the kata lockfile is committed byte-identical to its sha256 pin and the templates' `lockfile.from` points at it | VERIFIED (regression check) | templates.json and the lockfile unchanged; templates.test.ts passes (41/41). The narrowed check-cases exemption still covers both pinned lockfiles: each `from` starts with `lockfiles/` and has one pin, and `check-cases.ts` reports OK. |

**Score:** 4/5 truths verified (0 present, behavior-unverified; 1 uncertain, routed to human after merge)

### Plan and review must-haves

| Source | Truth | Status | Evidence |
|--------|-------|--------|----------|
| 39-01 to 39-07 | (as in the previous reports) | VERIFIED (regression) | Their source files unchanged, or changed only by the fixes below, with their tests green |
| D-14 / CR-01 | v4 pair = v3 byte for byte except `ran-tests.md`; that grader's `input_match` equals the green srvx checks v2 one; v4 held to the skill rows; v3 frozen | VERIFIED | apply-suites.test.ts `srvxRedV4` rows (suite.json equals v3's with the twin renamed; non-ran-tests files equal; one ran-tests file with the checks pattern); grader-patterns.test.ts applies `ranTestsSkillRows` to every suite not in `pinnedSuites`, and v4 is not in it; both files pass |
| WR-01 | aggregate refuses mixed permission modes among slim runs; runs with no recorded mode all together still aggregate | VERIFIED | `assertOnePermissionMode` called in `aggregate` after `assertOneCaseVersion`; aggregate.test.ts covers uniform, none, two modes, mode beside none, mode beside missing started.json |
| WR-01 | resume refuses a session started under another mode, without spawning | VERIFIED | `resumeSlimRun` throws inside the existing try and returns `settleRun(... 'failed' ...)` before `continue.txt` is written; slim.test.ts case passes |
| WR-01 | no recorded run set now fails to aggregate | VERIFIED | Read-only scan here of every `raw/started.json` under `evals/results` (1969 files), grouped by top-level run set: all uniform; only safety-39 and npx-no-39 record a mode (dontAsk), the rest record none |
| WR-02 | exemption confined to `lockfiles/`; two pins for one path give no exemption and a problem line | VERIFIED | check-cases.ts diff; two new check-cases.test.ts cases pass |

### Required Artifacts

| Artifact | Expected | Status | Details |
|----------|----------|--------|---------|
| `tools/evals/slim.ts` | dontAsk + offline; no-install and bin-path spellings; `startedPermissionMode`; resume mode guard | VERIFIED | Exports `startedPermissionMode`; used by `resumeSlimRun` and `aggregate.ts` |
| `tools/evals/aggregate.ts` | `assertOnePermissionMode` | VERIFIED | Called inside `aggregate` |
| `tools/evals/check-cases.ts` | narrowed lockfile exemption | VERIFIED | Runs in the case lint, which reports OK |
| `evals/tddux-apply/apply-tddux-red-srvx-v4/`, `-v4-invoke/` | v4 pair per D-14 | VERIFIED | 15 files, read by check-cases (55 suites, 287 cases; no grader without a fixture) |
| (unchanged) | post-session.ts, command-source-v2 suite, lockfiles, templates.json, v3 suites | VERIFIED | No change since d0280c99 |

### Key Link Verification

| From | To | Via | Status |
|------|----|-----|--------|
| suite.json `allow` | claude `--allowedTools` | `slimInput` -> `withNoInstallSpellings` -> `expandAllow` -> run-slim `--allow` | CONNECTED, unchanged |
| `startSlimRun` argv | `raw/started.json` | writes the argv `slimArgs` built | CONNECTED (slim.test.ts asserts `startedPermissionMode(run.runDir) === 'dontAsk'` after `startSlimRun`) |
| `raw/started.json` | `aggregate` | `assertOnePermissionMode` -> `startedPermissionMode` | CONNECTED |
| `raw/started.json` | `resumeSlimRun` | `startedPermissionMode` compared with `resumeArgs`' mode | CONNECTED |
| v4 `ran-tests.md` | grader-pattern skill rows | v4 absent from `pinnedSuites` | CONNECTED |

### Behavioral Spot-Checks

| Behavior | Command | Result | Status |
|----------|---------|--------|--------|
| slim harness, incl. mode read-back and resume refusal | `node --test tools/evals/slim.test.ts` | 77 pass, 0 fail | PASS |
| aggregate mode guard | `node --test tools/evals/aggregate.test.ts` | 47 pass, 0 fail | PASS |
| narrowed email exemption | `node --test tools/evals/check-cases.test.ts` | 70 pass, 0 fail | PASS |
| v4 pair shape, pins, deny rows | `node --test tools/evals/apply-suites.test.ts` | 115 pass, 0 fail | PASS |
| v4 ran-tests accepts the allowed spellings | `node --test tools/evals/grader-patterns.test.ts` | 14 pass, 0 fail | PASS |
| lockfile pins, gilded-rose staging | `node --test tools/evals/templates.test.ts` | 41 pass, 0 fail | PASS |
| fsmonitor post step | `node --test tools/evals/post-session.test.ts` | 25 pass, 0 fail | PASS |
| case lint | `node tools/evals/check-cases.ts` | `OK - 55 suites, 287 cases, 202 grader definitions, 203 fixtures` | PASS |
| type check | `tsc -p tools/evals/tsconfig.json` | exit 0 | PASS |
| no recorded run set mixes modes | read-only scan of `evals/results/**/raw/started.json` | all uniform | PASS |

The grader-definition count stays at 202 with two new suites because check-cases counts distinct definitions, and the
v4 graders repeat v3's and the green srvx checks' ones. No session was started and nothing metered ran in this
verification.

### Probe Execution

The phase's probes are paid throwaway scripts under D:/tmp/phase39, not repository probes. They were not re-run
(spend); no `scripts/*/tests/probe-*.sh` applies.

### Requirements Coverage

| Requirement | Source Plan | Description | Status | Evidence |
|-------------|-------------|-------------|--------|----------|
| SEC-02 | 39-02, 39-05, 39-06, 39-07 | A slim eval session refuses a command outside its suite's allow list instead of passing it to the classifier | SATISFIED | Truth 1; end-to-end red session not yet seen (human item 2) |
| SEC-03 | 39-01 | Deny list refuses the .exe and .cmd spellings, each with a table-test row | SATISFIED | Truth 2 |
| HARN-05 | 39-01 | Post-step git calls run with `-c core.fsmonitor=false` | SATISFIED | Truth 2 |
| INP-01 | 39-03, 39-05 | srvx suites on a patched upstream commit as new versions, recorded runs keep inputs | SATISFIED | Truth 3 |
| INP-02 | 39-03 | The 25 alerts on the old srvx lockfile are closed | NEEDS HUMAN | Truth 4, after the merge |
| INP-03 | 39-04 | Gilded-rose lockfile committed at its pin, `lockfile.from` points at it | SATISFIED | Truth 5 |

No orphaned requirement.

### Anti-Patterns Found

| File | Line | Pattern | Severity | Impact |
|------|------|---------|----------|--------|
| slim.ts, aggregate.ts, check-cases.ts, v4 suites | - | TBD / FIXME / XXX / TODO / HACK | none found (rg exit 1; a positive control on slim.ts hit) | - |
| slim.ts `resumeSlimRun` | 558 | `args[args.indexOf('--permission-mode') + 1]` would read `args[0]` if the flag were ever absent | Info | `slimArgs` always passes the flag, so it is present today; were it removed, a run with a recorded mode would be refused rather than resumed, which fails safe |
| review IN-01 to IN-06 | - | open Info findings | Info | Recorded in 39-REVIEW.md; none bears on a success criterion |

### Human Verification Required

### 1. srvx alerts read fixed after the merge

**Test:** After the milestone PR merges to main, run the read-only `gh api` count from 39-03-SUMMARY.md ("After the
merge to main").
**Expected:** Every alert on `evals/tddux-apply/lockfiles/srvx/package-lock.json` reads `fixed`; none open.
**Why human:** The file leaves `main` only with the merge, which waits for Lars's yes.

### 2. A real eval session keeps its test run under dontAsk

**Test:** At the next slim eval run Lars approves for its own purpose (Phase 42's cases at the latest), read each
run's raw/result.json `permission_denials`; for a red srvx run, use the v4 suites and read its ran-tests verdict.
**Expected:** No call of vitest, tsc, oxlint or oxfmt is listed in any spelling; any refusal is of a command the suite
does not allow; a v4 session that ran its tests in an allowed spelling passes ran-tests.
**Why human:** Probes showed each spelling and a Sonnet session showed the piped form, but an unprompted red session
regaining its test run is not shown; seeing it needs a paid run.

(Also due after the merge, not a criterion: Lars's dismissal of the about 47 alerts the gilded-rose kata lockfile
opens, with the command in 39-04-SUMMARY.md, per D-10.)

### Gaps Summary

No gaps. The code review fixes (CR-01 through D-14, WR-01 in both halves, WR-02) leave the five criteria where the
previous report had them and add no regression: the permission mode, allow-list expansion, deny lists, post step,
templates and lockfiles are unchanged; the new guards only refuse resumes and aggregates that would mix permission
modes, and no recorded run set trips them. 39-SECURITY.md (threats_open 0) and 39-VALIDATION.md (nyquist_compliant)
agree. What stays open is evidence after the merge and from the next approved run, as before.

---

_Verified: 2026-12-20T23:22:41Z_
_Verifier: Claude (gsd-verifier)_
