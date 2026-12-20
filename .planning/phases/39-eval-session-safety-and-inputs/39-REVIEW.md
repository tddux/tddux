---
phase: 39-eval-session-safety-and-inputs
reviewed: 2026-12-20T22:41:01Z
depth: deep
files_reviewed: 22
files_reviewed_list:
  - tools/evals/slim.ts
  - tools/evals/slim.test.ts
  - tools/evals/post-session.ts
  - tools/evals/post-session.test.ts
  - tools/evals/check-cases.ts
  - tools/evals/check-cases.test.ts
  - tools/evals/apply-suites.test.ts
  - tools/evals/grader-patterns.test.ts
  - tools/evals/templates.test.ts
  - evals/tddux-apply/templates.json
  - evals/tddux-apply/apply-tddux-green-command-source-v2/suite.json
  - evals/tddux-apply/apply-tddux-green-command-source-v2/ (4 cases: case.yaml, prompt.md, scaffold.sh, graders/*.md; byte copies of v1, checked by test)
  - evals/tddux-apply/apply-tddux-green-srvx-checks-v2/suite.json
  - evals/tddux-apply/apply-tddux-green-srvx-checks-v2/apply-tddux-green-srvx-checks-v2-charset/ (prompt.md, graders/*.md)
  - evals/tddux-apply/apply-tddux-red-srvx-v3/suite.json
  - evals/tddux-apply/apply-tddux-red-srvx-v3/apply-tddux-red-srvx-v3-r1/ (prompt.md, graders/*.md)
  - evals/tddux-apply/apply-tddux-red-srvx-v3-invoke/suite.json
  - evals/tddux-apply/apply-tddux-red-srvx-v3-invoke/apply-tddux-red-srvx-v3-invoke-r1/ (prompt.md, graders/*.md)
  - C:/Users/LarsGyrupBrinkNielse/.claude/references/slim-claude-p/slim-args.ts (commit 6d56b6e, outside the repo)
  - C:/Users/LarsGyrupBrinkNielse/.claude/references/slim-claude-p/slim-args.test.ts (commit 6d56b6e, outside the repo)
  - C:/Users/LarsGyrupBrinkNielse/.claude/references/slim-claude-p/run-slim.ts (commit 6d56b6e, outside the repo)
  - C:/Users/LarsGyrupBrinkNielse/.claude/references/slim-claude-p.md (commit 6d56b6e, outside the repo)
findings:
  critical: 1
  warning: 2
  info: 6
  total: 9
  necessity: 1
status: resolved
---

# Phase 39: Code Review Report

**Reviewed:** 2026-12-20T22:41:01Z
**Depth:** deep
**Files Reviewed:** 22
**Status:** issues_found

## Summary

Scope: `git diff 40bfe4b1~1 d0280c99 -- tools/evals evals/tddux-apply ':(exclude)evals/tddux-apply/lockfiles'` plus
the run-slim commit 6d56b6e in the user-scope repository. The two committed `package-lock.json` files were not read
(pinned upstream bytes); only their line-ending attributes were checked (`evals/** text=auto eol=lf`, `i/lf w/lf`).

Checks run, all green: `tsc -p tools/evals/tsconfig.json` exit 0; `check-cases.ts` OK (53 suites, 285 cases);
`node --test` on slim (76/76), post-session (25/25), apply-suites (113/113), check-cases (68/68), grader-patterns
(14/14), templates (41/41); run-slim `slim-args.test.ts` 58/58. The fsmonitor tests were shown red before the fix
(39-01-SUMMARY). Grading excludes refused calls (`grade.ts` line 322), so a refused call never passes a grader.

The harness changes do what the phase set out to do: `slimArgs` always passes `--offline --permission-mode dontAsk`,
`withNoInstallSpellings` expands only whole `Bash(npx <tool> *)` / `Bash(npx <tool>:*)` allow rules (deny lists are
never touched; the two `Bash(npx *)` rules in the repo are deny rules), the post step's single git call goes
through `runFolderGit`, and the run-slim mode flag is validated without a cast. No `as`, `!` or `any`, no non-ASCII
byte, no planning id and no email address other than the public contact in the added lines.

The main problem is in the eval inputs, not the harness: the new red srvx v3 suites keep a `ran-tests` grader that
cannot see the very spellings this phase now allows, and a test was loosened to let that stand (CR-01). The harness
also changed the permission mode of every slim suite, old ones included, without recording it anywhere a later
resume or aggregate can check (WR-01). The check-cases email exemption is wider than the decision it implements
(WR-02).

## Narrative Findings (AI reviewer)

## Critical Issues

### CR-01: The red srvx v3 suites grade the newly allowed test-run spellings as "did not run the tests"

**File:** `evals/tddux-apply/apply-tddux-red-srvx-v3/apply-tddux-red-srvx-v3-r1/graders/ran-tests.md:4`,
`evals/tddux-apply/apply-tddux-red-srvx-v3-invoke/apply-tddux-red-srvx-v3-invoke-r1/graders/ran-tests.md:4`,
`tools/evals/grader-patterns.test.ts:59-61,100-101`
**Issue:** Both v3 cases are byte copies of the v2 cases, so their `ran-tests` grader matches only
`npx\s+vitest\b` or `npm run (vitest|dev)` at a command position. The harness now allows, and sessions actually use,
`npx --no vitest`, `npx --no -- vitest`, `npm exec --no [--] vitest`, `./node_modules/.bin/vitest` and
`node_modules/.bin/vitest` (`tools/evals/slim.ts:62-70`). The evidence is in this phase's own runs: both safety-39
v3 sessions wrote `npx --no vitest run ...` (evals/results/safety-39/FINDINGS.md lines 121-122) and the 39-06
Sonnet v3 session wrote `./node_modules/.bin/vitest run ...` (39-06-SUMMARY, session bae4f267). Under the new rules
those calls run the tests, and the v3 `ran-tests` grader still fails them. Every v3 run that follows the skill's own
spelling therefore reports a false "no test run", which the next paid run set will record as a skill failure.
`grader-patterns.test.ts` hides this: it adds the two v3 suites to `pinnedSuites`, which exempts them from the
`ranTestsSkillRows` table (`npx --no vitest run`, `node_modules/.bin/vitest run`, ...). The stated reason, "versions
that copy their cases byte for byte onto a new template keep the graders their run sets were graded with", does not
hold for v3: they had no graded run sets when they were created. The sibling `apply-tddux-green-srvx-checks-v2` copied
a grader that already accepts these forms and needed no exemption, so v3 is the only suite exempted, and only
because its grader fails the rows. That is a gate loosened to get to green.
**Fix:** Give the red srvx suites a grader that accepts the allowed spellings. v3 now has recorded probe run sets
(safety-39, npx-no-39), so the clean route under the suite-version rule is a v4 pair whose `ran-tests.md` uses the
same `input_match` as `apply-tddux-green-srvx-checks-v2-charset/graders/ran-tests.md` (it already covers
`npx --no`, `npx --no --`, `npm exec --no --` and both bin paths). Then remove `apply-tddux-red-srvx-v3` and
`-v3-invoke` from `pinnedSuites` in favour of the v4 names being held to `ranTestsSkillRows`, and pin v3 by hash in
`apply-suites.test.ts` as an earlier version. If Lars prefers to edit v3 in place (its only runs are probes), change
`ran-tests.md` in both v3 cases and drop the `caseFiles(...)` byte-equality assertion for v3 in the `srvxVersions`
test; either way the exemption at `grader-patterns.test.ts:100-101` goes.
**Fix status:** fixed in 659da43b by a v4 pair (D-14, Lars, 2026-12-20, "1: OK" to option (a)):
`apply-tddux-red-srvx-v4` and `-v4-invoke` copy v3 byte for byte except a `ran-tests` grader with the pattern of
`apply-tddux-green-srvx-checks-v2`, and are not in `pinnedSuites`, so the grader-pattern skill rows hold them. v3 keeps
its exemption, since its graders are now the ones safety-39 and npx-no-39 were graded with. The two new
`apply-suites.test.ts` rows failed before the suites existed.

## Warnings

### WR-01: Every slim suite now runs under dontAsk with an expanded allow list, and no run record says so

**File:** `tools/evals/slim.ts:80-82`, `tools/evals/slim.ts:97-103`
**Issue:** `slimArgs` passes `--permission-mode dontAsk` and the expanded allow list for every slim suite, including
the frozen ones pinned in `apply-suites.test.ts` (`apply-tddux-refactor-v2`, `apply-loop-v2`, `apply-tddux-green-v2`,
...) whose recorded run sets ran in auto mode. The offline dontAsk run also drops the `node_modules` Read denies
(run-slim `slim-args.ts:103-104`), so the session can read dependency sources it could not read before. Neither the
mode nor the expanded allow list reaches `result.json` (`normalizeSlim`, lines 201-233), `run-set.json` or any guard:
`aggregate.ts` reads `started.json` argv only to detect `plugin eval` (line 594-606), and the only mixing guard is
`assertOneCaseVersion` on the cases tree. Two concrete paths mix modes silently: `resume` of a session started before
d0280c99 continues it under dontAsk (`resumeArgs` recomputes from current code, ignoring the recorded argv), and
`rerun` of cells in an older run set puts dontAsk parts next to auto parts in one aggregate. The run-slim document
itself says "Compare dontAsk runs only with dontAsk runs" (slim-claude-p.md line 41), and FINDINGS.md of npx-no-39 has
a Comparability section written by hand, but the harness does not enforce it.
**Fix:** Record the permission mode (or a hash of the full run-slim argv minus paths) in each result record, for
example `permissionMode: 'dontAsk'` in the `normalizeSlim` result, and refuse in `aggregate` when one table mixes
values, as `assertOneCaseVersion` does for cases trees. In `resumeSlimRun`, read `--permission-mode` from the
recorded `started.json` argv and refuse to resume when it differs from what `slimArgs` would pass now.
**Fix status:** fixed in 2ba5881a, aggregate half only. Each slim run already recorded its mode: `startSlimRun`
writes the run-slim argv `slimArgs` built, `--permission-mode dontAsk` included, to `raw/started.json` (pinned by the
`startSlimRun` and `slimArgs` tests). The fix reads it back (`startedPermissionMode` in `slim.ts`, pinned against
`startSlimRun` in `slim.test.ts`) instead of adding a second field, so the two recorded dontAsk run sets (safety-39,
npx-no-39) keep their mode. `aggregate` now refuses a run set whose slim runs started under two modes, or under one and
none; a run set whose slim runs all predate the flag records no mode and still aggregates. Plugin-eval runs are not
counted. The new `aggregate.test.ts` case for two modes, and for a mode beside none, failed before the fix ("Missing
expected exception"). A read-only scan of the local `evals/results` run sets found each one uniform (all slim runs
with a mode, or none), so none of them now refuses. The resume half followed in the commit after 23424ea9:
`resumeSlimRun` reads the recorded mode and fails the run without spawning a session when it differs from the mode
`slimArgs` passes now ("the session started under permission mode auto and would resume under dontAsk; rerun the
run"); the new `slim.test.ts` case returned `done` before the fix. A run whose `started.json` records no mode resumes
as before.

### WR-02: The check-cases email exemption covers any file a template's `lockfile.from` names, not only lockfiles

**File:** `tools/evals/check-cases.ts:112-125`, `tools/evals/check-cases.ts:137`, `tools/evals/check-cases.ts:150`
**Issue:** The accepted decision exempts "lockfiles whose bytes a template pins by sha256". The code exempts any
committed file under `evals/` whose path some recipe names in `lockfile.from` and whose bytes hash to that recipe's
`sha256`. Nothing ties the path to a lockfile: `pinnedLockSchema` takes `from` as any string, and a recipe that names
`apply-x/case/prompt.md` (or any other file) with its hash switches the email check off for that file. The email
check is the repo's only automated guard on maintainer identity in `evals/`, so its exemption should be as narrow as
the decision. A second, smaller gap: when two recipes name the same `from` with different pins, the `Map` keeps
whichever recipe comes last in `templates.json`, so the exemption depends on key order.
**Fix:** Exempt only paths below `evals/tddux-apply/lockfiles/` whose basename equals the basename of the recipe's
`lockfile.path` (for npm, `package-lock.json`), and only when every recipe naming that path agrees on the pin:

```ts
const pinnedLockSchema = z.object({
  lockfile: z.object({ path: z.string(), sha256: z.string(), from: z.string().regex(/^lockfiles\/[^.][^\0]*$/) }),
});
// ...
return parsed.success && basename(parsed.data.lockfile.from) === basename(parsed.data.lockfile.path)
  ? [[`evals/tddux-apply/${parsed.data.lockfile.from}`, parsed.data.lockfile.sha256] as const]
  : [];
```

and build the map so a path named with two different pins maps to no pin. Add a check-cases test row with a
non-lockfile `from` that must still report the email token.
**Fix status:** fixed in e6b51701. `pinnedLockfiles` keeps only recipes whose `from` starts with `lockfiles/`, and
collects every pin per path. A path pinned with two different sha256 values gets no exemption and is reported as a
problem naming `templates.json`, in either key order. Two new `check-cases.test.ts` cases (a pinned non-lockfile that
must still report its email token, and one lockfile pinned two ways in both orders) failed before the fix. The
basename check against `lockfile.path` was not added: the `lockfiles/` prefix already confines the exemption, and a
`from` that climbs out with `../` never equals a path git lists.

## Info

### IN-01: The added deny rules and their table rows are the same 56 entries written twice

**File:** `tools/evals/apply-suites.test.ts:343-400`, `tools/evals/apply-suites.test.ts:413-470`
**Issue:** `spellingRows` repeats `addedDeny` with `Bash(` / ` *)` stripped and ` test` added; a rule added to one
list and not the other is caught only indirectly. The counts `5` (line 171) and `38` (line 488) are bare numbers with
no note of what they count.
**Fix:** Derive the rows: `const spellingRows = addedDeny.map((rule) => [`${rule.slice(5, -3)} test`] as const);`
and name the counts (`const frozenSrvxSuites = 5`) or assert the lists themselves.

### IN-02: Phantom requirement - `.cmd` deny rules for programs that ship no `.cmd` file

**File:** `tools/evals/apply-suites.test.ts:478-489`, `evals/tddux-apply/apply-tddux-green-command-source-v2/suite.json:9`
**Category:** necessity
**Issue:** The test demands an `.exe` and a `.cmd` rule beside every bare runner rule, so the deny list gains
`Bash(cmd.cmd *)`, `Bash(sh.cmd *)`, `Bash(bash.cmd *)`, `Bash(node.cmd *)`, `Bash(java.cmd *)`,
`Bash(pwsh.cmd *)`, `Bash(powershell.cmd *)` and similar for programs that are distributed as `.exe` only. Under
dontAsk with an allow list holding no Bash rule (`Edit(src/**) Read({plugin}/**)`) these rules refuse nothing the
mode does not already refuse. Judgment, not proven: a renamed copy could exist on some machine.
**Fix:** Keep as is if mechanical completeness is the point; otherwise limit the test to the suffixes each program
really ships with, and say so in the test name.

### IN-03: T-39-18 names only `--yes --package`; npm's `-c` / `--call` after the tool runs a shell string

**File:** `tools/evals/slim.ts:66`
**Issue:** T-39-18 measured that npm parses options after the tool in `npx --no <tool>` and `npm exec --no <tool>`.
By the same parsing (inferred, not run here), `npx --no vitest -c '<any command>'` would run the string in a shell,
outside Claude Code's Bash rule matching, so NETWORK_DENY (`curl`, `gh`, ...) does not see it. The acceptance
rationale (a session that can run tests can already run code it writes) still covers it, so this is no new finding
against the accepted threat; the threat record is just narrower than the exposure.
**Fix:** Add `-c` / `--call` to the T-39-18 text and to the Task 3-style transcript scan that looks for options
after the tool.

### IN-04: The offline dontAsk Read-deny drop matches any Read rule that mentions `node_modules`

**File:** `C:/Users/LarsGyrupBrinkNielse/.claude/references/slim-claude-p/slim-args.ts:103-104`
**Issue:** `rule.startsWith('Read(') && rule.includes('node_modules')` also drops a narrower user deny such as
`Read(**/node_modules/**/.env)`, wider than "the node_modules Read-deny rules". The document (slim-claude-p.md line
41) also records that dontAsk refusing `cd` chains with a Read deny loaded is inferred, not run, so the reason for
the drop is unmeasured in the mode that uses it. `ask` rules converted to deny are not filtered, an inconsistency if
an `ask` rule ever names `node_modules`.
**Fix:** Match the exact rules being dropped (`Read(**/node_modules/**)`, `Read(//**/node_modules/**)`), or measure
the dontAsk `cd` refusal once and record the result in the document.

### IN-05: The slimArgs tests locate flags by fixed index, which this phase had to renumber

**File:** `tools/evals/slim.test.ts:100`, `tools/evals/slim.test.ts:112`
**Issue:** `.slice(12)` and `.slice(15)` changed from 12/13 because two arguments were added before them; the next
added flag moves them again.
**Fix:** Slice from `args.indexOf('--offline')` / `args.indexOf('--allow')`, as the `allowOf` utility in the same file
already does.

### IN-06: A frozen srvx suite run at HEAD tells the operator to commit the deleted vulnerable lockfile

**File:** `tools/evals/templates.ts:390`
**Issue:** The five suites whose template names `lockfiles/srvx/package-lock.json` stay listed at HEAD; running one
fails with `lockfile missing: commit evals/tddux-apply/lockfiles/srvx/package-lock.json`. Following that message
would put back the file whose 25 alerts this phase removed. The decision (old suites rerun only from a checkout of
their commit) is not in the message.
**Fix:** When `git cat-file` fails and the path exists in history, say "deleted from the tree; rerun this suite from
a checkout of a commit that has it", or have `run` refuse a suite whose template's `from` is absent before any
template build.

---

_Reviewed: 2026-12-20T22:41:01Z_
_Reviewer: Claude (gsd-code-reviewer)_
_Depth: deep_
