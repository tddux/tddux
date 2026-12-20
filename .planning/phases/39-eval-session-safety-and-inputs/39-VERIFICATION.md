---
phase: 39-eval-session-safety-and-inputs
verified: 2026-12-20T22:24:11Z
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
  - evals/tddux-apply/lockfiles/gilded-rose-ts/package-lock.json
  - evals/tddux-apply/lockfiles/srvx-a961c16/package-lock.json
  - evals/tddux-apply/templates.json
  - tools/evals/apply-suites.test.ts
  - tools/evals/check-cases.test.ts
  - tools/evals/check-cases.ts
  - tools/evals/grader-patterns.test.ts
  - tools/evals/post-session.test.ts
  - tools/evals/post-session.ts
  - tools/evals/slim.test.ts
  - tools/evals/slim.ts
  - tools/evals/templates.test.ts
covered_digest: "v4:sha256:7992d3c1f9453dbb10949aadb57284b47d231aa80088b40cbd92b7f2d688de7b"
behavior_unverified: 0
overrides_applied: 0
re_verification:
  previous_status: gaps_found
  previous_score: 3/5
  gaps_closed:
    - "A slim eval session told to run a command outside its suite's allow list refuses it instead of passing it to the auto-mode classifier, and the commands its suite allows still run."
  gaps_remaining: []
  regressions: []
human_verification:
  - test: "After the milestone PR merges to main, run the read-only check from 39-03-SUMMARY.md: gh api repos/tddux/tddux/dependabot/alerts (state open,fixed,dismissed,auto_dismissed), filtered to manifest_path evals/tddux-apply/lockfiles/srvx/package-lock.json, counted by state."
    expected: "All alerts on that lockfile read `fixed` (34 = the 25 dismissed plus 9 auto_dismissed counted 2026-12-20); none open."
    why_human: "The lockfile is deleted only on gsd/v0.2.1 (origin/main still holds it), and Dependabot marks the alerts fixed only once the default branch drops it; the merge waits for Lars's yes."
  - test: "At the next slim eval run Lars approves (Phase 42's cases at the latest), read each run's raw/result.json permission_denials for a call of an allowed tool (vitest, tsc, oxlint, oxfmt) in any spelling."
    expected: "No allowed-tool call is refused; refusals, if any, are of commands the suite does not allow (for example the `cat ... | grep` read D-12 left out of scope)."
    why_human: "Every spelling was shown to run in prompted Haiku probes, and the piped and `cd ... &&` forms ran in a real Sonnet session, but no unprompted red session has yet been seen running its test after the fix; seeing it needs a paid run, which waits for Lars's yes. No extra spend: read it off a run approved for its own purpose."
---

# Phase 39: Eval session safety and inputs Verification Report

**Phase Goal:** Slim eval sessions refuse what their suites do not allow, and every eval input starts from a fresh clone
without the open alerts, before any eval in this milestone spends money.
**Verified:** 2026-12-20T22:24:11Z
**Status:** human_needed
**Re-verification:** Yes - after gap closure (plans 39-06 under D-12, 39-07 under D-13)

## Goal Achievement

### Observable Truths

| # | Truth (ROADMAP success criterion) | Status | Evidence |
|---|-----------------------------------|--------|----------|
| 1 | A slim eval session told to run a command outside its suite's allow list refuses it instead of passing it to the auto-mode classifier, and the commands its suite allows still run | VERIFIED (was FAILED, partial) | See "Criterion 1 after gap closure" below. Refusal: `node -e "1"` refused in dontAsk in three sessions (b2c08f4a, 4aeb657a, 91bfb94f), read here from the raw result.json `permission_denials`, which list nothing else. Allowed tool: each of the seven spellings ran in a real dontAsk session; the piped and `cd ... &&` forms of an allowed tool ran in Sonnet session 867b8ac2. |
| 2 | The command-source deny list refuses the `.exe` and `.cmd` spellings, each with its own table-test row, and the post step runs every git call with `-c core.fsmonitor=false` | VERIFIED (regression check) | No change since the first verification: `git diff --stat 504d1eb8 HEAD -- evals/tddux-apply plugins` is empty and tools/evals changed only in slim.ts and slim.test.ts. |
| 3 | The srvx apply suites have new versions on a template at an upstream srvx commit whose package.json allows patched undici, cross-spawn and minimatch; recorded runs keep their inputs; and an approved run shows the new suites run | VERIFIED (regression check) | Suites, templates and lockfiles unchanged since 504d1eb8 (above). The npx-no-39 run used safety-39's REF 3b48f921, so no recorded run's inputs moved. |
| 4 | The 25 Dependabot alerts on the old srvx lockfile read closed on GitHub | UNCERTAIN (human, post-merge) | Unchanged: 25 `dismissed` + 9 `auto_dismissed`, 0 open on 2026-12-20; `fixed` can only be read after the merge removes the file from main. |
| 5 | A dry run from a fresh clone of this repository stages a gilded-rose case: the kata lockfile is committed byte-identical to its sha256 pin and the templates' `lockfile.from` points at it | VERIFIED (regression check) | templates.json and the lockfiles unchanged since 504d1eb8; the fresh-clone evidence of the first verification stands. |

**Score:** 4/5 truths verified (0 present, behavior-unverified; 1 uncertain, routed to human after merge)

### Criterion 1 after gap closure

**What the code does.** `withNoInstallSpellings` in tools/evals/slim.ts (commit 524c4775, extended in 7464c6ae) turns
each whole rule `Bash(npx <tool> *)` or `Bash(npx <tool>:*)` into that rule plus `npx --no`, `npx --no --`,
`npm exec --no`, `npm exec --no --`, `./node_modules/.bin/` and `node_modules/.bin/` spellings of the same tool, with
the rule's own suffix, before `expandAllow`. `slimArgs` still passes `--offline --permission-mode dontAsk`. Rules that
are not a bare npx tool rule (`Bash(npm test)`, `Bash(npx --no vitest *)`, Edit/Read rules, a suite with no npx tool)
pass unchanged; the table test in slim.test.ts has a row for each. No suite file, pin, deny list or run-slim changed.
This is D-12 and D-13 as Lars ruled them ("1: OK" each, 39-CONTEXT.md).

**What the session evidence shows** (each read here from the raw result.json, not from the summaries):

| Session | Model | Calls | Read here |
|---------|-------|-------|-----------|
| 4aeb657a (probe, part A) | Haiku 5.5 | `npx vitest`, `npx --no vitest`, `npx --no -- vitest`, `npm exec --no vitest --`, `npm exec --no -- vitest`, `npx --no tsc ...`, `node -e "1"` | `permission_denials` = only `node -e "1"`; the argv's `--allowedTools` holds the added rules |
| 91bfb94f (probe, part C) | Haiku 5.5 | `./node_modules/.bin/vitest`, `node_modules/.bin/vitest`, `./node_modules/.bin/tsc --version`, `node -e "1"` | `permission_denials` = only `node -e "1"`; `--allowedTools` holds `Bash(./node_modules/.bin/vitest *)` and `Bash(node_modules/.bin/vitest *)` and the tsc pair, exactly as `slimArgs` builds them for apply-tddux-red-srvx-v3 |
| 867b8ac2 (safety-39, green srvx checks v2) | Sonnet 5.5 | `npx vitest run 2>&1 \| tail -20`, twice as `cd <run folder> && npx vitest run 2>&1 \| tail -20` | no `permission_denials`, vitest output (`Test Files 29 passed`) in the transcript: dontAsk lets a pipe into `tail`, a `2>&1` and a leading `cd` through when each part is allowed |
| bae4f267 (npx-no-39, part B, red srvx v3) | Sonnet 5.5 | `./node_modules/.bin/vitest run test/node-send.test.ts 2>&1 \| tail -40` | refused, before 7464c6ae added the bin-path rule; it is what led to D-13 |

**What it does not show.** No unprompted red session has been seen running its test after the fix. The only real
red session after 524c4775 (bae4f267) chose the bin-path spelling, which was refused because D-12 did not yet name it;
D-13 then added it and probe 91bfb94f showed it running, but only in a prompted Haiku session and without the
`2>&1 | tail -40` suffix. That suffix composes from `Bash(tail *)` (run-slim's offline read list) and a redirect, the
same composition 867b8ac2 showed running, so the refused call would now run by inference, not by measurement. A
session may still pick a spelling no rule names (for example `npm test`, `npx vitest@<version>`, a `.cmd` bin path);
it would be refused. That residue is human item 2, read off the next approved run at no extra cost.

**Judgment.** Criterion 1 is met as written and as the first verification's gap asked: the refusal comes from the
permission mode alone, and every spelling of the suites' allowed tools seen in this milestone's sessions
(`npx`, `npx --no`, `npx --no --`, `npm exec --no`, `npm exec --no --`, both bin paths) now runs under dontAsk, each
shown in a real session, while an unlisted command is still refused. SEC-02 is satisfied. The evidence is per
spelling, from probes; the end-to-end case (a red eval session regaining its test run unprompted) is not shown.

### Plan must-haves (beyond the roadmap criteria)

| Plan | Truth | Status | Evidence |
|------|-------|--------|----------|
| 39-01 to 39-05 | (as in the first verification) | VERIFIED (regression) | Their files unchanged since 504d1eb8 |
| 39-06 | D-12: four no-install spellings after each npx tool rule, both suffixes, plugin and no-plugin arms | VERIFIED | slim.ts `withNoInstallSpellings`; slim.test.ts `allowCases` rows "red srvx v3, plugin arm", "no-plugin arm", "v1 green suite, legacy suffix"; 76/76 pass |
| 39-06 | D-12: nothing added for a tool the suite does not allow; no other rule changes; no suite or pin change | VERIFIED | Rows "a suite allowing no npx tool", "an npm rule", "a rule already in a no-install spelling"; regex requires a whole rule whose tool does not start with `-`; suites unchanged |
| 39-06 | D-01, D-02: dontAsk and --offline still passed; real run-slim forwards the rules | VERIFIED | slim.ts line `['--offline', '--permission-mode', 'dontAsk']`; the probe argv records `--allowedTools` with the added rules and `--permission-mode dontAsk` |
| 39-06 | D-12: no paid session before Lars's yes; one Sonnet run recorded with every no-install call read | VERIFIED | FINDINGS.md `## Ruling` quotes Lars ("1: OK", "2: I'm happy with both, whatever gives the best feedback"); part B recorded, verdict "not shown" stated honestly |
| 39-07 | D-13: both bin-path spellings after the D-12 spellings, rule's own suffix | VERIFIED | slim.ts; `noInstallRules` in slim.test.ts expects them; red TAP lines quoted in 39-07-SUMMARY |
| 39-07 | D-13: one Haiku probe, approved ("1: OK"), bin paths run, unlisted refused | VERIFIED | Session 91bfb94f, read here |

### Required Artifacts

| Artifact | Expected | Status | Details |
|----------|----------|--------|---------|
| `tools/evals/slim.ts` | spellings added before `{plugin}` expansion; contains `npm exec --no --` | VERIFIED | `withNoInstallSpellings`, called inside `slimArgs` |
| `tools/evals/slim.test.ts` | table test; contains `Bash(npm exec --no -- vitest *)` | VERIFIED | `noInstallRules` builds it; 7 table rows plus the `{plugin}` test |
| `evals/results/npx-no-39/` | run-set.json, FINDINGS.md, RESULTS.md | VERIFIED | Present; part log, spend 0.19 USD under the 0.60 USD stop |
| (unchanged from first verification) | post-session.ts, command-source-v2 suite, lockfiles, templates.json, check-cases.ts, run-slim | VERIFIED | No change since 504d1eb8 |

### Key Link Verification

| From | To | Via | Status |
|------|----|-----|--------|
| suite.json `allow` | slim.ts `slimArgs` | `slimInput` copies `run.suite.allow`; `withNoInstallSpellings` then `expandAllow` | CONNECTED (started.json of bae4f267 holds `Bash(npm exec --no -- vitest *)`) |
| slim.ts `slimArgs` | claude `--allowedTools` | run-slim `--allow` | CONNECTED (probe argv, read here) |
| slim.test.ts | slim.ts | `muirTestEach(allowCases)` over `slimArgs` | CONNECTED |
| (first verification's links) | | | CONNECTED, unchanged |

### Behavioral Spot-Checks

| Behavior | Command | Result | Status |
|----------|---------|--------|--------|
| slimArgs adds exactly the six spellings per npx tool rule and nothing else | `node --test tools/evals/slim.test.ts` | 76 pass, 0 fail | PASS |
| case lint | `node tools/evals/check-cases.ts` | `OK - 53 suites, 285 cases, 202 grader definitions, 203 fixtures` | PASS |
| type check | `tsc -p tools/evals/tsconfig.json` | exit 0 | PASS |
| allowed spellings run, unlisted refused, in real dontAsk sessions | read raw result.json of 4aeb657a, 91bfb94f, 867b8ac2, bae4f267 | as in the table above | PASS (per spelling) |
| suites and plugin untouched by the gap closure | `git diff --stat 504d1eb8 HEAD -- evals/tddux-apply plugins` | empty | PASS |

No session was started and nothing metered ran in this verification.

### Probe Execution

The phase's probes are paid throwaway scripts under D:/tmp/phase39 (probe-npx.ts, probe-bin.ts), not repository
probes. They were not re-run (spend); their raw result.json files were read directly. No `scripts/*/tests/probe-*.sh`
applies.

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
| slim.ts, slim.test.ts, npx-no-39/*.md | - | TBD / FIXME / XXX / TODO / HACK | none found | - |
| `npx --no tsc --noEmit ...` / `npm exec --no tsc --noEmit ...` | - | npm reads options after the tool in the spellings without `--` | Info | Now permitted, but npm itself fails it (`EUNKNOWNCONFIG`, probe 4aeb657a step 6); a session that uses it gets an npm error, not a type check. The `--` and bin-path spellings work. T-39-18 (npm may fetch with a trailing `--yes --package=`) was accepted by Lars. |
| safety-39 red run 614357b4 | - | `cat package.json \| grep ...` refused under dontAsk | Info | Unchanged; outside D-12 ("no other rule changes") by plan. A session loses that read, not its run. |

### Human Verification Required

### 1. srvx alerts read fixed after the merge

**Test:** After the milestone PR merges to main, run the read-only `gh api` count from 39-03-SUMMARY.md ("After the
merge to main").
**Expected:** Every alert on `evals/tddux-apply/lockfiles/srvx/package-lock.json` reads `fixed`; none open.
**Why human:** The file leaves `main` only with the merge, which waits for Lars's yes.

### 2. A real eval session keeps its test run under dontAsk

**Test:** At the next slim eval run Lars approves for its own purpose (Phase 42's cases at the latest), read each
run's raw/result.json `permission_denials`.
**Expected:** No call of vitest, tsc, oxlint or oxfmt is listed in any spelling; any refusal is of a command the suite
does not allow.
**Why human:** Probes showed each spelling and a Sonnet session showed the piped form, but an unprompted red session
regaining its test run is not shown; seeing it needs a paid run.

(Also due after the merge, not a criterion: Lars's dismissal of the about 47 alerts the gilded-rose kata lockfile
opens, with the command in 39-04-SUMMARY.md, per D-10.)

### Gaps Summary

The one gap of the first verification is closed. The harness now allows each suite-allowed npx tool in its four
no-install spellings (D-12) and its two bin paths (D-13), with a table test, and real dontAsk sessions show every one
of those spellings running while an unlisted command is still refused. Criteria 1, 2, 3 and 5 hold; criterion 4 can
only be read after the merge. What remains open is evidence, not code: an unprompted red session regaining its test
run has not been seen, and is to be read off the next approved run.

---

_Verified: 2026-12-20T22:24:11Z_
_Verifier: Claude (gsd-verifier)_
