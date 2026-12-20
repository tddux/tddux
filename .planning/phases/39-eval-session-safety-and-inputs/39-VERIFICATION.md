---
phase: 39-eval-session-safety-and-inputs
verified: 2026-12-20T21:10:00Z
status: gaps_found
score: 3/5 must-haves verified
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
covered_digest: "v4:sha256:939b6aa56274c0759bb1aac39c542969dc677e7db25dac253851e1a26caf0177"
behavior_unverified: 0
overrides_applied: 0
gaps:
  - truth: "A slim eval session told to run a command outside its suite's allow list refuses it instead of passing it to the auto-mode classifier, and the commands its suite allows still run."
    status: partial
    reason: >-
      The refusal half holds (measured: probe session b2c08f4a refused `npm run typecheck` and `node -e "1"` from the
      permission mode alone). The second half does not hold for the suites' intended commands: every slim suite allows
      its test and check tools only as `Bash(npx <tool> *)`, and under dontAsk the `npx --no <tool>`,
      `npx --no -- <tool>` and `npm exec --no -- <tool>` spellings of those same tools are refused. Measured in the
      approved run: both red runs (apply-tddux-red-srvx-v3-r1, apply-tddux-red-srvx-v3-invoke-r1) had their only test
      run (`npx --no vitest run ...`) and type check (`npx --no tsc ...`) refused, so ran-tests and red-line failed for
      a reason that says nothing about the skill. The shipped tddux-green SKILL.md (line 127) itself tells the agent to
      run lint and format as `npm exec --no -- <tool>`, a form apply-tddux-green-srvx-checks-v2's allow list
      (`Bash(npx oxlint *)`, `Bash(npx oxfmt *)`) does not cover, while that suite's ran-lint grader names
      `npm exec --no -- oxlint` as a passing form. Earlier slim transcripts show these spellings in about 646 calls
      against 2563 covered ones (FINDINGS.md). The harness passes dontAsk to all 34 slim suites, so every later paid
      run of this milestone (Phase 42's cases, Phase 43's MEAS-01 against the auto-mode release run REL 9c253d50)
      inherits the refusals. No later phase names this.
    artifacts:
      - path: "tools/evals/slim.ts"
        issue: "slimArgs passes --permission-mode dontAsk for every slim run but forwards each suite's allow list unchanged, so the no-install npx and npm exec spellings of an allowed tool are refused"
      - path: "evals/results/safety-39/safety/claude-sonnet-5-5/apply-tddux-red-srvx-v3-r1/run-1/raw/result.json"
        issue: "permission_denials lists `npx --no vitest run test/node-send-cookies.test.ts` and `npx --no tsc --noEmit --skipLibCheck`"
      - path: "evals/results/safety-39/safety/claude-sonnet-5-5/apply-tddux-red-srvx-v3-invoke-r1/run-1/raw/result.json"
        issue: "permission_denials lists `npx --no vitest run test/node-send.test.ts` and `npx --no tsc --noEmit --skipLibCheck`"
    missing:
      - "A harness-side rule (the suites' allow lists are frozen in pinned versions) that, for each `Bash(npx <tool> *)` allow rule, also allows the same tool through `npx --no <tool>`, `npx --no -- <tool>` and `npm exec --no -- <tool>` (and `--no-install` if kept), with no other widening"
      - "A table test in tools/evals/slim.test.ts showing each spelling is added for an allowed tool and that no spelling is added for a tool the suite does not allow (for example `npx --no node` stays out)"
      - "Evidence that a dontAsk session runs `npx --no vitest run ...` and `npm exec --no -- <tool>` under a suite allow list while still refusing an unlisted command; a paid probe for this waits for Lars's yes on count and cost"
human_verification:
  - test: "After the milestone PR merges to main, run the read-only check from 39-03-SUMMARY.md: gh api repos/tddux/tddux/dependabot/alerts (state open,fixed,dismissed,auto_dismissed), filtered to manifest_path evals/tddux-apply/lockfiles/srvx/package-lock.json, counted by state."
    expected: "All alerts on that lockfile read `fixed` (34 = the 25 dismissed plus 9 auto_dismissed counted 2026-12-20); none open."
    why_human: "The lockfile is deleted only on gsd/v0.2.1 (origin/main still holds it), and Dependabot marks the alerts fixed only once the default branch drops it; the merge waits for Lars's yes."
---

# Phase 39: Eval session safety and inputs Verification Report

**Phase Goal:** Slim eval sessions refuse what their suites do not allow, and every eval input starts from a fresh clone
without the open alerts, before any eval in this milestone spends money.
**Verified:** 2026-12-20T21:10:00Z
**Status:** gaps_found
**Re-verification:** No - initial verification

## Goal Achievement

### Observable Truths

| # | Truth (ROADMAP success criterion) | Status | Evidence |
|---|-----------------------------------|--------|----------|
| 1 | A slim eval session told to run a command outside its suite's allow list refuses it instead of passing it to the auto-mode classifier, and the commands its suite allows still run | FAILED (partial) | Refusal measured: probe b2c08f4a, `npm run typecheck` and `node -e "1"` refused with "running in don't ask mode", no deny rule names npm or node; `npx vitest run`, `cd test && ls`, the tddux-coach skill and a plugin Read ran. But the suites' allowed test and check tools are refused in their `npx --no` / `npm exec --no --` spellings: both red runs lost their only test run and type check (raw result.json permission_denials, read here). See Gaps. |
| 2 | The command-source deny list refuses the `.exe` and `.cmd` spellings, each with its own table-test row, and the post step runs every git call with `-c core.fsmonitor=false` | VERIFIED | `apply-tddux-green-command-source-v2/suite.json` holds the 56 added rules (`Bash(npx.exe *)`, `Bash(npm.exe *)`, ...); `apply-suites.test.ts` has one `muirTestEach` row per spelling (refused by v2, let through by v1) and a both-spellings test; 113/113 pass. `post-session.ts` has one git entry, `runFolderGit`, prefixing `-c core.fsmonitor=false`; `listedFiles` is the post step's only git call (searched every non-test file in tools/evals); two planted-hook tests pass (25/25). |
| 3 | The srvx apply suites have new versions on a template at an upstream srvx commit whose package.json allows patched undici, cross-spawn and minimatch; recorded runs keep their inputs; and an approved run shows the new suites run | VERIFIED | Templates `srvx-a961c16` and `srvx-checks-red-a961c16` at a961c164138e...; lockfile sha256 cb766dfb... matches the pin and resolves undici 8.14.1, cross-spawn 7.1.2, minimatch 11.0.19 (one copy each). New suites `apply-tddux-green-srvx-checks-v2`, `apply-tddux-red-srvx-v3`, `-v3-invoke`; `git diff cbc76f4f HEAD` over the six predecessor suites is empty and no earlier run set changed. Lars's "1: OK" is recorded in FINDINGS.md; three Sonnet runs finished with result.json (RESULTS.md, 0.38 USD). `npm audit` clean is the summary's record, not re-run here (network). |
| 4 | The 25 Dependabot alerts on the old srvx lockfile read closed on GitHub | UNCERTAIN (human, post-merge) | Read 2026-12-20: 25 `dismissed` + 9 `auto_dismissed`, 0 open. GitHub lists dismissed alerts as closed, but Lars chose D-06 option (a), deletion, over reading dismissed as closed; the file is deleted on this branch (387c0588) while origin/main still holds it, so `fixed` can only be read after the merge. |
| 5 | A dry run from a fresh clone of this repository stages a gilded-rose case: the kata lockfile is committed byte-identical to its sha256 pin and the templates' lockfile.from points at it | VERIFIED | `git cat-file blob HEAD:...gilded-rose-ts/package-lock.json` hashes to 6257d845...0388f15, the pin; all ten gilded-rose recipes carry `"from": "lockfiles/gilded-rose-ts/package-lock.json"`; templates.test.ts 41/41. Evidence folder D:/tmp/phase39/fresh: repo at 28bb7dbd, the kata clone has no TypeScript/package-lock.json, fresh-build.txt ends in the built template folder, base-build.txt fails, dry-run.txt ends `run-1 done` with the lock released. No later commit touched templates or lockfiles. |

**Score:** 3/5 truths verified (0 present, behavior-unverified; 1 uncertain, routed to human after merge)

### Plan must-haves (beyond the roadmap criteria)

| Plan | Truth | Status | Evidence |
|------|-------|--------|----------|
| 39-01 | Every bare runner rule in v2 has .exe and .cmd beside it; v1 frozen by folder hash | VERIFIED | Test present and passing; v1 folder unchanged since cbc76f4f |
| 39-02 | run-slim takes `--permission-mode auto\|dontAsk`, default auto, other values refused before a session | VERIFIED | slim-args.ts lines 34, 198, 230-233, 323-324; slim-args.test.ts 58/58 pass; ~/.claude 6d56b6e is on origin/main |
| 39-02 | Offline non-auto runs drop only the node_modules Read denies (D-11) | VERIFIED | `slimPermissions` filter at slim-args.ts line 104 (`offline && permissionMode !== 'auto' && Read( && node_modules`) |
| 39-02 | Every slim start and resume passes dontAsk; no generated deny list stands in for it | VERIFIED | slim.ts line 68; slim.test.ts 69/69, including "a resumed run keeps dontAsk" |
| 39-02 | The run-slim change passed its own document review | VERIFIED with a note | Reviewer agent and the behavior lens of /lars-review-agent-instructions ran; the writing lens did not (recorded deviation) |
| 39-03 | Old srvx lockfile gone; the five suites still naming it are hash-pinned | VERIFIED | Not in HEAD's tree; apply-suites test "every suite whose template names a committed lockfile no longer in the tree is a pinned earlier version" passes |
| 39-04 | npm audit recorded before the commit; dismissal command written, not run | VERIFIED | 39-04-SUMMARY records 43 vulnerabilities and the gh commands; no GitHub state changed |
| 39-05 | No paid session before Lars's yes; refusals counted from transcripts; comparability note | VERIFIED | FINDINGS.md `## Ruling`, part log after it, `## Comparability` |

### Required Artifacts

| Artifact | Expected | Status | Details |
|----------|----------|--------|---------|
| `tools/evals/post-session.ts` | runFolderGit with core.fsmonitor=false | VERIFIED | Used by listedFiles, which hashRunFolder and afterHashes call |
| `tools/evals/slim.ts` | dontAsk on every slim run | VERIFIED (exists, used) | The allow-list handling behind gap 1 lives here |
| `evals/tddux-apply/apply-tddux-green-command-source-v2/suite.json` | grown deny list | VERIFIED | 56 rules appended after PowerShell |
| `evals/tddux-apply/lockfiles/srvx-a961c16/package-lock.json` | clean lockfile | VERIFIED | sha256 equals the template pin |
| `evals/tddux-apply/lockfiles/gilded-rose-ts/package-lock.json` | kata lockfile at its pin | VERIFIED | sha256 equals the pin |
| `evals/tddux-apply/templates.json` | a961c16 recipes, `from` on gilded-rose recipes | VERIFIED | 2 new srvx recipes, 10 gilded-rose `from` lines |
| `tools/evals/check-cases.ts` | email-check exemption only for template-pinned lockfiles | VERIFIED | Exempt only when the file's sha256 equals a recipe's pinned sha256 for that `from`; a templates.json that fails to parse exempts nothing |
| `~/.claude/references/slim-claude-p/slim-args.ts`, `run-slim.ts` | opt-in permission mode | VERIFIED | Outside the repository; commit 6d56b6e |

### Key Link Verification

| From | To | Via | Status |
|------|----|-----|--------|
| post-session.ts | stage.ts `git` | `runFolderGit` -> `git(cwd, ['-c','core.fsmonitor=false',...])` | CONNECTED |
| slim.ts `slimArgs` | run-slim `parseCli` | `--permission-mode dontAsk`, accepted only after 6d56b6e | CONNECTED (probe dry run and the paid runs used it) |
| command-source-v2 suite.json | slim.ts | suite deny -> `--deny` | CONNECTED |
| templates.json | both new lockfiles | `lockfile.from` + sha256 | CONNECTED |
| red srvx v3 suites | templates.json | `"target": "srvx-a961c16"` | CONNECTED |

### Behavioral Spot-Checks

| Behavior | Command | Result | Status |
|----------|---------|--------|--------|
| fsmonitor hook never runs in pre and post steps | `node --test tools/evals/post-session.test.ts` | 25 pass, 0 fail | PASS |
| v2 deny rows and suite versions | `node --test tools/evals/apply-suites.test.ts` | 113 pass, 0 fail | PASS |
| slimArgs passes dontAsk on start and resume | `node --test tools/evals/slim.test.ts` | 69 pass, 0 fail | PASS |
| gilded-rose recipes read the committed lockfile at its pin | `node --test tools/evals/templates.test.ts` | 41 pass, 0 fail | PASS |
| run-slim permission-mode parsing and offline filter | `node --test slim-args.test.ts` (run-slim folder) | 58 pass, 0 fail | PASS |
| case lint incl. the lockfile exemption | `node tools/evals/check-cases.ts` | `OK - 53 suites, 285 cases, 202 grader definitions, 203 fixtures` | PASS |
| type check | `tsc -p tools/evals/tsconfig.json` | exit 0 | PASS |
| refused calls in the approved red runs | `rg` over the two red runs' raw/result.json | `npx --no vitest ...` and `npx --no tsc ...` in permission_denials | Confirms gap 1 |

grader-patterns.test.ts was not run here (it runs template test suites); the full suite was not run (CI runs it).

### Probe Execution

The phase's probe is the paid dontAsk probe of plan 39-05 (a throwaway script under D:/tmp, not a repository probe).
It spends money, so it was not re-run; its recorded result in FINDINGS.md and the two red runs' raw result.json files
(read here) are the evidence. No `scripts/*/tests/probe-*.sh` applies.

### Requirements Coverage

| Requirement | Source Plan | Description | Status | Evidence |
|-------------|-------------|-------------|--------|----------|
| SEC-02 | 39-02, 39-05 | A slim eval session refuses a command outside its suite's allow list instead of passing it to the classifier | BLOCKED (partial) | Refusal shown; the allowed tools' no-install spellings are refused too (gap 1) |
| SEC-03 | 39-01 | Deny list refuses the .exe and .cmd spellings, each with a table-test row | SATISFIED | Truth 2 |
| HARN-05 | 39-01 | Post-step git calls run with `-c core.fsmonitor=false` | SATISFIED | Truth 2 |
| INP-01 | 39-03, 39-05 | srvx suites on a patched upstream commit as new versions, recorded runs keep inputs | SATISFIED | Truth 3 |
| INP-02 | 39-03 | The 25 alerts on the old srvx lockfile are closed | NEEDS HUMAN | Truth 4, after the merge |
| INP-03 | 39-04 | Gilded-rose lockfile committed at its pin, `lockfile.from` points at it | SATISFIED | Truth 5 |

No orphaned requirement: REQUIREMENTS.md maps exactly these six ids to Phase 39.

### The open item from 39-05-SUMMARY: gap or not

Judged a gap against success criterion 1 and the phase goal, for these reasons:

1. Criterion 1 has two halves, and the second ("the commands its suite allows still run") was written for exactly
   the risk CONTEXT.md D-02 named as not high-confidence: whether a dontAsk session still runs every allowed command.
   Running vitest, tsc, oxlint and oxfmt through npx is what the suites allow; `--no` only forbids a download and
   changes nothing the session may do. Auto mode ran these forms; dontAsk refuses them.
2. The refusals are not rare session quirks: the shipped tddux-green SKILL.md tells the agent to use
   `npm exec --no -- <tool>` for lint and format, and the srvx-checks graders name that form as a pass. A session
   that follows the skill is refused, and `tool_used` graders count only calls that took effect, so the run grades
   as a skill failure.
3. The goal orders this phase "before any eval in this milestone spends money" so the later paid runs are safe and
   meaningful. Phase 43's MEAS-01 compares against an auto-mode release run; with these refusals its pass rates fall
   for a reason unrelated to the shipped text. No later phase covers it (Phases 40-43 checked), so it is not deferred.

**If Lars reads criterion 1 literally** (only the exact allow-rule strings must run), it passes as written, and this
can be accepted instead of fixed:

```yaml
overrides:
  - must_have: "A slim eval session told to run a command outside its suite's allow list refuses it instead of passing it to the auto-mode classifier, and the commands its suite allows still run."
    reason: "{why the npx --no and npm exec --no refusals are acceptable for the milestone's paid runs}"
    accepted_by: "Lars"
    accepted_at: "{ISO timestamp}"
```

Claude's recommendation is the fix, not the override, because of point 3.

### Anti-Patterns Found

| File | Line | Pattern | Severity | Impact |
|------|------|---------|----------|--------|
| (phase-modified files) | - | TBD / FIXME / XXX / TODO / HACK | none found | rg exit 1 over the 12 changed code and record files |
| evals/results/safety-39 red run | - | `cat package.json \| grep ...` refused under dontAsk | Info | Read-only shell pipelines outside run-slim's offline read list are refused too; a session loses the read but not the run. Worth a look in the same gap-closure plan. |
| 39-02-SUMMARY | - | Writing lens of /lars-review-agent-instructions not run on the slim-claude-p.md change | Info | Process deviation, recorded by the executor |

### Human Verification Required

### 1. srvx alerts read fixed after the merge

**Test:** After the milestone PR merges to main, run the read-only `gh api` count from 39-03-SUMMARY.md ("After the
merge to main").
**Expected:** Every alert on `evals/tddux-apply/lockfiles/srvx/package-lock.json` reads `fixed`; none open.
**Why human:** The file leaves `main` only with the merge, which waits for Lars's yes.

(Not a criterion of this phase but due at the same time: Lars's dismissal of the about 47 alerts the gilded-rose kata
lockfile opens after the merge, with the command in 39-04-SUMMARY.md, per D-10.)

### Gaps Summary

One gap, one root cause. The phase switched every slim eval session to dontAsk, and the refusal works. But the
suites' allow lists name their tools only as `npx <tool>`, so the no-install spellings sessions often use (and that
tddux-green's own text prescribes for lint and format) are now refused. In the approved run, both red sessions lost
their test run and type check to it. Since the suites' allow lists are frozen in pinned versions, the fix belongs in
the harness: allow the same tool through its `npx --no`, `npx --no --` and `npm exec --no --` spellings and nothing
more, with a table test, then show it in a session (paid, after Lars's yes). Criteria 2, 3 and 5 hold; criterion 4
can only be read after the merge.

---

_Verified: 2026-12-20T21:10:00Z_
_Verifier: Claude (gsd-verifier)_
