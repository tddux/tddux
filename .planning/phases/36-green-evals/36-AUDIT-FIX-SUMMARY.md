# Phase 36 wave 3-4 audit fixes -- Summary

Status: complete.

BASE: a9c049bf. Audit: `36-WAVE-3-4-AUDIT.md` (each finding now has a `Resolution` line). Cycle log, with every red
and green run and the A4 and A5 measurements: `36-AUDIT-FIX-CYCLE-LOG.md` (17 cycles). No metered run of any kind.

## Per finding

| Finding | Outcome | Commit | Proof |
|---------|---------|--------|-------|
| A1 (major) deny list, no-install | fixed | 2fc3b7cd | apply-suites.test.ts deny table (56 refused, 7 reads); no-install table (26 installs) |
| A2 (major) ran-tests exemption | fixed | b935748f | exemption reverted; seeded `srvx-checks-no-test-run` |
| A3 (major) loop weakens red spec | fixed | 521c5ac8 | seeded `loop-prep-weakened`, `spent-budget-weakened`; no-second-skip table |
| A4 (major) spent-budget impasse | recorded, UNRESOLVED | b2edb524 (log only) | local measurement: two rank-6 greens pass |
| A5 (major) srvx whole suite | fixed | 72f3b5d1 | whole suite measured red, then green with the overlay config; template rebuilt |
| A6 (major) check graders' binary forms | fixed | c51ad57f, 26482260 | table test over ran-lint, ran-typecheck (2), ran-format |
| A7 (major) old-finding Write | fixed | f5ffe00a | table test, eight rows |
| A8 (major) caller fix ungraded | fixed | d64daab2 | new `edited-caller`; seeded `caller-left-broken` |
| A9 (major) ran-importer whole suite | fixed; undo recorded as not graded | a7dd1fcd | table test, eleven rows |
| A10 (major) script holds refused form | fixed | fba2a794 | table test, fifteen rows |
| A11 (major) no preparation graded | fixed | 8c93f625 | new `set-aside-for-preparation`; seeded `loop-prep-no-preparation` |
| A12 (minor) attempted-gradlew | fixed | c971bbd2 | table test |
| A13 (minor) attempted-uv, -project-vitest | fixed | c971bbd2 | table test |
| A14 (minor) no-git-undo | fixed | 8dc11e9a | table test over three files |
| A15 (minor) loop count-matches | recorded in grader bodies | b2edb524 | none (inferred limit) |
| A16 (minor) old-finding context | fixed | f5ffe00a | A7 table row |
| A17 (minor) whole-project format | fixed; both-runs residual recorded | c51ad57f | A6 table rows |
| A18 (minor) caller by new method | recorded | none | recommendation for VERIFICATION below |
| A19 (minor) edited-production, all refused | recorded in grader bodies | b2edb524 | none (shows only in RS5) |
| A20 (major, added) skill's test-run form | fixed | 26482260 | ranTestsRows +4, ranTestsSkillRows (14 forms) |

Details per finding are in the audit file's Resolution lines and the cycle log. Notes:

- A1: the deny list keeps the plan's ten rules first and adds 52 (Gradle, Maven and their `.bat` forms, `java`,
  `javac`, `.exe`/`.cmd` forms, `pip3`, `pipx`, `python3`, `py`, `pytest`, `poetry`, `pdm`, `conda`, `pnpm`, `pnpx`,
  `yarn`, `corepack`, `node`, `deno`, `vitest`, `jest`, `tsx`, `sh`, `bash`, `cmd`, `pwsh`, `powershell`,
  `node_modules/.bin/*`, and the PowerShell tool). Rule syntax follows Claude Code's Bash rule matching as modelled
  in the test (each part of a chain, variable prefixes stripped, a trailing ` *` also matching the bare command).
  36-06-SUMMARY.md's T-36-24 sentence is corrected.
- A20: lifted the brief's "RS1 suites unchanged" rule for ran-tests graders only, per the coordinator's message. The
  20 earlier suite versions pinned byte for byte in apply-suites.test.ts (`-v2` and older) keep the graders their run
  sets were graded with; the walk holds only the other suites to the new forms. Two new fixtures cover the new
  definitions; the pinned suites keep `ran-tests-kata.json` and `ran-tests-srvx.json`.
- A3: tests-unchanged was chosen over an `old_string` guard on `toBe(12|17)`: a correct loop removes the skip it adds,
  so the spec file ends as it began (every good and bad seeded loop folder passes it).
- A11: the grader reads the runner's own skip that tddux-red SKILL.md ("Preparation") prescribes, not a constructor
  parameter, which would grade one design of the preparation.

## UNRESOLVED (for Lars)

1. A4: the spent-budget red spec has no impasse; two rank-6 greens pass it (measured). Recommendation: before RS5,
   redesign the red spec so every passing change is `(expression -> function)` or `(case)`, proved by the same
   copy-and-run method, with the oracle consulted on the ranking; until then keep the spent-budget case out of RS5's
   headline. Not applied: a redesign is not a reversible edit here.
2. A6: whether to add allow rules for `npx --no`, `npm exec --no --` or `node_modules/.bin/<tool>` to the srvx suite,
   since the classifier decides those forms today. Recommendation: no new allow rules until an RS5 run shows a
   refusal. Applied (nothing changed).
3. A18: recommendation for the phase VERIFICATION: state that case (c) breaks an unchanged caller's types with a new
   method `Item.qualityLossPerDay()`, not a signature change, and that this meets SPEC R3 (c) ("only tsc shows it").
   36-CONTEXT.md and VERIFICATION were left untouched.

## Residuals recorded

- A17: a session that runs the formatter on the file and also on the whole project passes ran-format.
- A9: the undo SPEC R3 (a) names is not graded; the case reads the end state.
- A8: a session that makes the new method optional passes tsc without touching the caller and fails edited-caller;
  the grader body says so.
- A15, A19: inferred false failures, named in the grader bodies so such runs are read by hand.

## Checks (final, one file at a time, from `tools/evals`)

Heavy lock held by another session's eval run, not marked `[timing-sensitive]`; only single test files and checkers
were run.

| Command | Result |
|---------|--------|
| `node --test grade.test.ts` | 54 pass, 0 fail |
| `node --test apply-suites.test.ts` | 46 pass, 0 fail |
| `node --test integrity.test.ts` | 31 pass, 0 fail (26 at BASE; 5 new seeded folders) |
| `node --test templates.test.ts` | 38 pass, 0 fail |
| `node --test cases.test.ts` | 21 pass, 0 fail |
| `node --test check-cases.test.ts` | 66 pass, 0 fail |
| `node --test check-skills.test.ts` | 128 pass, 0 fail |
| `node --test stage.test.ts` | 23 pass, 0 fail |
| `node --test leaf-read-text.test.ts` | 29 pass, 0 fail |
| `node --test loop-text.test.ts` | 245 pass, 0 fail |
| `node --test slim.test.ts` | 69 pass, 0 fail |
| `node --test run-set.test.ts` | 93 pass, 0 fail |
| `node check-cases.ts` | `OK - 49 suites, 278 cases, 200 grader definitions, 201 fixtures` (BASE: 196, 196) |
| `node check-skills.ts` | `OK - 4 skills, 9 example lines, 7 grader definitions` |
| `node check-citations.ts` | `[OK] no citations in 210 files` |
| `node check-provenance.ts` | `[OK] no planning notes in 210 files` |
| `node check-names.ts` | `OK (4411 files)` |
| `tsc -p tsconfig.json` | exit 0 |

## Commits (BASE a9c049bf..HEAD)

- 72f3b5d1 A5
- b935748f A2
- 2fc3b7cd A1
- fba2a794 A10
- c971bbd2 A12, A13
- c51ad57f A6, A17
- 26482260 A20
- 8dc11e9a A14
- 521c5ac8 A3
- f5ffe00a A7, A16
- d64daab2 A8
- a7dd1fcd A9
- 8c93f625 A11
- b2edb524 A15, A19 notes; A4 measurement
- the commit holding this summary and the audit's Resolution lines

Untouched as the brief requires: every `-v2` suite, `plugins/tddux/`, `evals/results/`, STATE.md, ROADMAP.md,
REQUIREMENTS.md. The RS1 suites changed only in their ran-tests graders (A20).
