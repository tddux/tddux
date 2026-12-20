---
phase: 39
phase_name: "Eval session safety and inputs"
project: "tddux"
generated: "2026-12-21"
counts:
  decisions: 5
  lessons: 5
  patterns: 4
  surprises: 4
missing_artifacts:
  - "39-UAT.md"
---

# Phase 39 Learnings: Eval session safety and inputs

## Decisions

### Slim eval sessions run under dontAsk, not auto mode
Every slim session gets `--offline --permission-mode dontAsk`, so a call outside the suite's allow list is refused
instead of left to the auto-mode classifier.

**Rationale:** auto mode had let uncovered commands through (T-36-35); dontAsk makes the allow list the boundary. Kept
after Lars asked why (D-12, option A).
**Source:** 39-CONTEXT.md (D-01, D-02, D-12), 39-02-SUMMARY.md

### The harness widens each npx tool rule instead of every suite
`withNoInstallSpellings` in tools/evals/slim.ts adds the four no-install spellings (D-12) and the two bin paths (D-13)
beside each `Bash(npx <tool> *)` rule; suite files and pins stay unchanged.

**Rationale:** one place serves every suite, frozen ones included, and a suite with no npx tool gains nothing.
**Source:** 39-06-PLAN.md, 39-07-PLAN.md, 39-CONTEXT.md

### A grader fix on a graded suite becomes a new suite version
The red srvx v3 `ran-tests` grader missed the allowed spellings; the fix is a v4 pair, not an edit of v3.

**Rationale:** v3's graders are the ones safety-39 and npx-no-39 were graded with (D-14, Lars, option (a)).
**Source:** 39-CONTEXT.md (D-14), 39-REVIEW.md (CR-01)

### Pinned upstream lockfiles are committed as-is
The gilded-rose kata lockfile is committed byte-identical to its pin despite 43 vulnerable dev packages; Lars dismisses
the alerts after the merge. check-cases exempts only lockfiles under `lockfiles/` whose bytes match one pin.

**Rationale:** the bytes are an eval input installed only with `--ignore-scripts` in throwaway folders (D-10, AR-39-03);
the exemption was narrowed by review WR-02.
**Source:** 39-04-SUMMARY.md, 39-SECURITY.md, 39-REVIEW.md

### npm's option parsing after the tool is an accepted risk
`npx --no <tool>` and `npm exec --no <tool>` let npm read `--yes --package` and `-c` after the tool; accepted because
every affected suite already lets a session run code it writes.

**Rationale:** Lars accepted T-39-18 (D-12) and AR-39-05a ("1: OK", 2026-12-21).
**Source:** 39-SECURITY.md

---

## Lessons

### A probe shows a spelling runs; only a real session shows which spelling it uses
The 39-06 probe ran all four `npx --no` forms, but the real Sonnet red session called `./node_modules/.bin/vitest`,
which nobody had listed, and was refused.

**Context:** earlier transcripts on the machine held 100 vitest and 69 tsc bin-path calls; a count of real sessions'
spellings before choosing the allow list would have caught it.
**Source:** evals/results/npx-no-39/FINDINGS.md, 39-06-SUMMARY.md

### Widening what runs means widening what grades as run
Allowing new spellings left the red srvx graders counting only `npx vitest`; a session that ran the tests would still
fail `ran-tests`. A test exemption (`pinnedSuites`) hid the mismatch.

**Context:** found by the code review, not by the plan or the verifier.
**Source:** 39-REVIEW.md (CR-01)

### run-slim passes suite rules as --allowedTools, not in --settings
The first argv check read the `--settings` allow list, which holds only run-slim's offline rules.

**Context:** check the flag the rules actually travel in.
**Source:** 39-06-SUMMARY.md (Deviations)

### A usage-limited session exits 1 at zero cost
The first npx-no-39 probe "failed" after 4 seconds with zero tokens; it was the account limit, not the fix.

**Context:** read `total_cost_usd` and token counts before reading a failure as a result.
**Source:** evals/results/npx-no-39/FINDINGS.md

### result.json from run-slim is a wrapper
The claude JSON sits inside the `stdout` field of `raw/result.json`.

**Context:** reading tools must parse `stdout`.
**Source:** 39-05-SUMMARY.md

---

## Patterns

### Haiku probe before a Sonnet run
One cheap Haiku session with the harness's exact flags, one Bash call per spelling plus one unlisted command, settles
the permission question for about 0.01 USD before a 0.18 USD real run.

**When to use:** any change to what a slim session may run.
**Source:** evals/results/npx-no-39/FINDINGS.md, evals/results/safety-39/FINDINGS.md

### Pass rule read from two places
A refusal counts only when the transcript's tool result starts "Permission to use Bash" and `permission_denials` lists it.

**When to use:** grading permission behaviour from slim runs.
**Source:** evals/results/npx-no-39/FINDINGS.md (Pass rule)

### Read the mode back from the recorded argv
The permission mode is read from `raw/started.json`'s run-slim argv instead of a new field, so earlier dontAsk run sets
count as dontAsk; aggregate and resume refuse a mix.

**When to use:** adding a guard over run records that already hold the fact.
**Source:** 39-REVIEW.md (WR-01 fix status)

### Table test per rule spelling
Each added deny or allow rule gets its own table row (refused by the new suite, not by the old), plus a row per case
that must stay unchanged.

**When to use:** any allow or deny list change.
**Source:** 39-01-SUMMARY.md, 39-06-SUMMARY.md

---

## Surprises

### npm rejects tsc's own flags in `npx --no tsc --noEmit`
npm read `--noEmit` as its own option (EUNKNOWNCONFIG), so 39-05's refused call would have failed even if allowed.

**Impact:** only the `--` spellings and bin paths pass options to the tool.
**Source:** evals/results/npx-no-39/FINDINGS.md (Part A, step 6)

### The srvx template's log test fails on this machine's locale
`test/log.test.ts` expects AM/PM and gets a dotted 24-hour time.

**Impact:** one standing failing test in the srvx template's suite; not investigated.
**Source:** evals/results/npx-no-39/FINDINGS.md

### Gap closure took two extra plans
The SEC-02 gap needed 39-06 (npx no-install spellings) and then 39-07 (bin paths), each with a paid confirmation.

**Impact:** about 0.19 USD and two more plans beyond the original five.
**Source:** 39-06-SUMMARY.md, 39-07-SUMMARY.md

### The security auditor cannot write SECURITY.md
Its agent definition forbids writing; the orchestrator wrote its content verbatim.

**Impact:** brief the auditor to return the content, not to write the file.
**Source:** 39-SECURITY.md
