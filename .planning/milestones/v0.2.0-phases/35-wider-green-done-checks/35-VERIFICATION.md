---
phase: 35-wider-green-done-checks
verified: 2026-12-18T02:19:30Z
status: human_needed
score: 3/3 success criteria verified (shipped text + pins); 2/2 requirements satisfied; 8/8 spec requirements present
covered_files:
  - .planning/phases/35-wider-green-done-checks/35-01-PLAN.md
  - .planning/phases/35-wider-green-done-checks/35-01-SUMMARY.md
  - .planning/phases/35-wider-green-done-checks/35-02-PLAN.md
  - .planning/phases/35-wider-green-done-checks/35-02-SUMMARY.md
  - CHANGELOG.md
  - README.md
  - plugins/tddux/references/green-done.md
  - plugins/tddux/skills/tddux-green/SKILL.md
  - plugins/tddux/skills/tddux-green/references/kind-fix-in-place.md
  - plugins/tddux/skills/tddux-red/SKILL.md
  - plugins/tddux/skills/tddux-refactor/SKILL.md
  - tools/evals/green-kinds.test.ts
  - tools/evals/leaf-read-text.test.ts
  - tools/evals/loop-text.test.ts
  - tools/evals/shipped-contract.test.ts
  - tools/evals/shipped-text.test.ts
  - tools/evals/shipped-text.ts
covered_digest: "v4:sha256:2404ee2d4f4e51f9139eb19f15da5d92588577ce4fd41583181d86de9342a278"
behavior_unverified: 0
overrides_applied: 0
deferred:
  - truth: "Under a model, tddux-green actually runs the importer specs, then the fast suite by cost (skipping a slow one with one sentence), and undoes and re-runs a wider-run failure (SC1, DONE-04)"
    addressed_in: "Phase 36"
    evidence: "35-SPEC.md Boundaries, out of scope: 'Apply evals and fixtures (srvx, an overlay with ESLint and Prettier) -- Phase 36 (EVAL-01)'; ROADMAP Phase 35 Notes: 'The srvx eval template (oxlint, oxfmt, tsc, Vitest, many specs) fits these cases'; ROADMAP Phase 36 SC1 (doing and apply suites on Opus 5.5 and Sonnet 5.5) and Notes (fast-suite rerun question R6-4)"
  - truth: "Under a model, tddux-green runs the project's own type check, formatter and lint on the changed production files only, keeps formatter edits to its own lines, fixes once and re-runs the tests (SC2, DONE-05)"
    addressed_in: "Phase 36"
    evidence: "35-SPEC.md Boundaries (srvx and the ESLint/Prettier overlay are Phase 36, EVAL-01); ROADMAP Phase 36 Notes: command-source fixtures `./gradlew test`, `uv run pytest`, `bunx vitest run`, `npx vitest@2 run`"
  - truth: "Under a model, a suppression comment in a TypeScript, a Python and a Rust spelling each fails done check 6, and a candidate needing a cast is dropped at step 4 (SC3, DONE-05)"
    addressed_in: "Phase 36"
    evidence: "ROADMAP Phase 36 Notes: 'Carried from Phase 35 (35-SPEC edge table, plan check): a held-out case where a suppression comment in a TypeScript, a Python and a Rust spelling each fails done check 6, and a candidate needing a cast is dropped at step 4'"
  - truth: "Every undo leaves no edit behind (undo hash check)"
    addressed_in: "Phase 36"
    evidence: "ROADMAP Phase 36 Notes: undo-completeness check (Lars, 2026-12-17, '4: OK')"
human_verification:
  - test: "Decide whether the fix round 8 text (ede8f6d6: the build-wrapper check sentence in tddux-green SKILL.md lines 121-123, and the wrapper sentence in all three doing skills, tddux-green 72-76, tddux-red 97-101, tddux-refactor 82-86) needs its own instruction review and oracle pass, or whether /gsd-code-review 35 covers it"
    expected: "Either the next gate (/gsd-code-review 35, which the chain runs next) is accepted as covering it, or one thermos-experimental reviewer pass plus an oracle-reviewer pass on beck-blog runs over 5ff3fad1..ede8f6d6 and records its result in 35-02-INSTRUCTION-REVIEW.md and 35-ORACLE-REVIEW.md"
    why_human: "35-SPEC.md Acceptance Criteria: 'Every changed shipped file passes the instruction review set; the new text passes oracle-reviewer on beck-blog'. The last instruction review covers 870777aa..5ff3fad1 and the last oracle row is fix round 7. The rounds were ended by Claude's ruling (35-02-INSTRUCTION-REVIEW.md lines 24-28), not Lars's, and Lars's standing rule names the instruction review set (the two thermos-experimental agent types, plugin-dev:skill-reviewer, lars-review-agent-instructions) for every SKILL.md edit, which gsd-code-reviewer is not. Whether that ruling stands is Lars's call."
audit_acknowledged:
  milestone: v0.2.0
  at: 2026-12-20
  status: human_needed
---

# Phase 35: Wider green-done checks Verification Report

**Phase Goal:** A green counts as done only after the specs around the change pass and the project's own type check,
lint and formatter accept the changed production files.
**Verified:** 2026-12-18T02:19:30Z
**Status:** human_needed
**Re-verification:** No -- initial verification

This phase ships instruction text (skills and references), so the artifacts verified are the shipped Markdown and the
`tools/evals` pins that read it. Whether a model follows that text is behaviour only an eval can show; the SPEC and
ROADMAP put those evals in Phase 36 (see Deferred Items). No truth rests on presence alone without either a pin or a
recorded Phase 36 deferral.

## Goal Achievement

### Observable Truths (ROADMAP success criteria)

| # | Truth | Status | Evidence |
|---|-------|--------|----------|
| 1 | After a green, the step runs every spec that imports a changed module, then the fast suite when it is cheap, choosing the scope by cost | VERIFIED (text + pins); model behaviour deferred to Phase 36 | tddux-green SKILL.md:87-103 (importer run, cross-package reach, slow-test exclusion, one-minute line, timestamp measurement with three separate commands, never skipping a fast suite that was red, skip sentence before GREEN); undo of a wider-run failure SKILL.md:151-158; kind-fix-in-place.md "When it applies" and "The move". Pins: loop-text `widerRunSentences` (each exactly once) and order tests "module runs, then the importer run, then the fast suite" and "wider-run failure inside the undo paragraph"; green-kinds fix-in-place rows |
| 2 | The project's own type check, lint and formatter run on the changed production files only, never on test files, and then the tests run again | VERIFIED (text + pins); model behaviour deferred to Phase 36 | SKILL.md:105-123 (order type check, formatter, lint; sources = the test-command sources or the tool's config; installed binary only; production files as the only paths, never a test file; type check as the project defines it, findings read only in those files; lint read-only; no whole-project formatter; unnamed check silent; named-but-missing check gets one sentence; nothing installed; wrapper-only tools not run; no shell tool -> none run); SKILL.md:125-133 (own-lines attribution, one fix round, then test runs and checks again, failure stops with undo); SKILL.md:135-141 (formatter kept to the change's lines, test runs then lint again after a formatter edit); stop list SKILL.md:213-216; step 8 SKILL.md:393. green-done.md:50-51 (check 5: formatter on the change's lines is not refactoring, elsewhere it is). Pins: loop-text `projectCheckSentences` (each exactly once) and three order tests; shipped-contract check 5 formatter phrase |
| 3 | A suppression comment or cast that the green added fails the check | VERIFIED (text + pins); held-out model case deferred to Phase 36 | green-done.md:62-68 (check 6 No silencing: comment, attribute, annotation, pragma or lint-config entry; `as` other than `as const`, non-null `!`, angle-bracket, introduced `any`, `typing.cast`, object downcast; value conversions exempt; runs with no shell tool). SKILL.md:354 drops candidates done checks 2 to 6 would fail; SKILL.md:128-129 the fix round must pass No silencing. Pins: shipped-contract five check-6 phrases and "six done checks in order" (names list ends `No silencing`); leaf-read-text "done checks 2 to 6" |

**Score:** 3/3 success criteria verified at the shipped-text level (0 present-but-behaviour-unverified; model behaviour
deferred to Phase 36 as recorded below).

### Spec requirements (35-SPEC.md R1-R8)

| Req | Shipped at | Status |
|-----|-----------|--------|
| R1 importer specs | SKILL.md:87-92 | VERIFIED |
| R2 fast suite by cost (incl. Lars's D2 ruling, timestamps) | SKILL.md:92-103 | VERIFIED |
| R3 wider failures in the undo rule | SKILL.md:147-158; kind-fix-in-place.md | VERIFIED |
| R4 house checks (sources, no install, unnamed silent, missing named gets one sentence, own lines, one fix) | SKILL.md:105-133, 213-216 | VERIFIED |
| R5 formatter scope | SKILL.md:135-141; green-done.md:50-51 | VERIFIED |
| R6 No silencing | green-done.md:62-68 | VERIFIED |
| R7 count from the widest run, each test once | green-done.md:17-22 | VERIFIED (refined: fast suite plus any module/importer run it leaves out; consistent with "each test once") |
| R8 test-command sources, same words in three skills; no-command stop unchanged | tddux-green SKILL.md:57-77, 201; tddux-red SKILL.md:83-103, 111; tddux-refactor SKILL.md:68-88, 123 | VERIFIED (includes Lars's README.md/CONTRIBUTING.md addition) |

### Prohibitions (35-SPEC.md, plan must_haves)

| Prohibition | Status | Evidence |
|-------------|--------|----------|
| No lint/formatter on test files, no fix in test code | VERIFIED | SKILL.md:110 "never on a test file"; SKILL.md:127 fixes edit only the change's lines; pinned |
| No install to run a check | VERIFIED | SKILL.md:121-123; shipped-contract no-install pin green |
| No reformat of lines the green did not touch | VERIFIED | SKILL.md:135-140; green-done.md:50-51; pinned |
| No suppression or assertion to pass a check | VERIFIED | green-done.md:62-68; SKILL.md:128-129 |
| GREEN line form unchanged | VERIFIED | `git diff 76e9976a..HEAD -- green-done.md` has no changed `GREEN:` line; check-skills OK (9 example lines, 6 graders) |
| No script, hook, allowed-tools grant, loop-table edge or hand-back | VERIFIED | phase diff under plugins/ touches 5 Markdown files only; check-loop-table GREEN (149 states, every edge used); check-rgr-routing GREEN |
| No pin loosened | VERIFIED | every removed pin line in tools/evals is replaced by the new exact wording or by the stricter `assertInOrder` (which has its own unit test in shipped-text.test.ts) |

### Required Artifacts

| Artifact | Expected | Status | Details |
|----------|----------|--------|---------|
| plugins/tddux/skills/tddux-green/SKILL.md | wider runs, project checks, R8 sources | VERIFIED | 422 lines (< 500 limit check-skills enforces) |
| plugins/tddux/references/green-done.md | six done checks, widest-run count, formatter in check 5 | VERIFIED | |
| plugins/tddux/skills/tddux-green/references/kind-fix-in-place.md | fix in place in any run after the change | VERIFIED | read via SKILL.md:147-150 pointer |
| plugins/tddux/skills/tddux-red/SKILL.md, tddux-refactor/SKILL.md | same R8 sentences | VERIFIED | pinned exactly once in each |
| README.md, CHANGELOG.md | reader-facing docs | VERIFIED | README.md:157-166, 185-191; CHANGELOG.md:19-25, 58-71; no planning ids |

### Key Link Verification

| From | To | Via | Status |
|------|----|-----|--------|
| SKILL.md step 4 | green-done.md checks 2-6 | "drop a candidate its done checks 2 to 6 would fail" (SKILL.md:354) | CONNECTED (pinned, leaf-read-text) |
| SKILL.md project-check fix round | green-done.md No silencing | SKILL.md:128-129 | CONNECTED (pinned) |
| SKILL.md formatter paragraph | green-done.md No refactoring | SKILL.md:135 | CONNECTED (pinned) |
| SKILL.md project checks | test-command sources | "found where the test command is found (the run paragraph above)" SKILL.md:106 | CONNECTED (pinned) |
| SKILL.md undo paragraph | kind-fix-in-place.md | SKILL.md:147-150 | CONNECTED (pinned) |
| SKILL.md "Doing the step" | step 8 | "step 8 runs the done checks" exactly once, after lint (SKILL.md:140-141) | CONNECTED (pinned) |

### Data-Flow Trace (Level 4)

Not applicable: no rendered or computed data; instruction text only.

### Behavioral Spot-Checks

| Behavior | Command | Result | Status |
|----------|---------|--------|--------|
| Pins on the shipped text | `node --test tools/evals/{loop-text,shipped-contract,leaf-read-text,green-kinds,shipped-text,identity}.test.ts` | 239/75/29/139/21/53 pass, 0 fail, each exit 0 | PASS |
| Skill structure and GREEN graders | `node tools/evals/check-skills.ts` | exit 0, "4 skills, 9 example lines, 6 grader definitions" | PASS |
| Routing gate | `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts` | exit 0, RGR-ROUTING GREEN | PASS |
| Loop table | `node .claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.ts` | exit 0, LOOP-TABLE GREEN, 149 states | PASS |
| Hygiene (ASCII, identity, no-verbatim) | `node .claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts` | exit 0, 214 files clean | PASS |
| Type check of the pins | `npm.cmd exec --no -- tsc --noEmit -p tools/evals/tsconfig.json` | exit 0 | PASS |
| Planning ids in shipped files | `rg` for DONE-/GD-/R1-R8/Phase 3x/D2 over the 6 shipped docs | exit 1 (none); positive control `rg -c GREEN green-done.md` = 11 | PASS |
| Debt markers (TBD/FIXME/XXX/TODO/HACK) in the 13 changed files | `rg` | exit 1 (none) | PASS |

Not run, per brief: check-rgr-routing.evasions.test.ts, Stryker, any `claude -p` eval. CI on ede8f6d6 (all four
workflows success) is recorded in 35-02-SUMMARY.md "After the gates"; not re-checked here.

### Probe Execution

Not applicable: no probe scripts declared or conventional for this phase.

### Requirements Coverage

| Requirement | Source Plan | Description | Status | Evidence |
|-------------|------------|-------------|--------|----------|
| DONE-04 | 35-01 | Run scope chosen by cost: importer specs, then the fast suite when cheap | SATISFIED (text + pins) | SKILL.md:87-103, 147-158; green-done.md:17-22 |
| DONE-05 | 35-02 | Project's type check, lint and formatter on changed production files only, then the tests again; an added suppression or cast fails | SATISFIED (text + pins) | SKILL.md:105-141, 213-216, 354; green-done.md:50-51, 62-68 |

No orphaned requirements: REQUIREMENTS.md maps only DONE-04 and DONE-05 to Phase 35 (lines 187-188), both claimed.
REQUIREMENTS.md still shows both as `[ ]` / Pending; the phase-complete transition updates that.

### Anti-Patterns Found

| File | Line | Pattern | Severity | Impact |
|------|------|---------|----------|--------|
| (none) | | | | |

Info: 35-01-PLAN.md must_haves still carry R2's earlier "with no duration line it is cheap"; Lars's D2 ruling (time
the run) superseded it, and the SPEC and the shipped text both carry the ruling. Not a gap.

### Human Verification Required

#### 1. Review coverage of fix round 8 (ede8f6d6)

**Test:** Decide whether the round 8 wording (the build-wrapper check sentence, SKILL.md:121-123, and the plugin
clause of the wrapper sentence in all three doing skills) needs its own instruction review and oracle-reviewer pass,
or whether `/gsd-code-review 35`, the next gate, covers it.
**Expected:** Either Lars accepts the code review as covering it, or one thermos-experimental reviewer pass and one
oracle-reviewer pass on beck-blog run over 5ff3fad1..ede8f6d6 and are recorded.
**Why human:** 35-SPEC.md Acceptance Criteria require every changed shipped file to pass the instruction review set
and the new text to pass oracle-reviewer. The last review rows stop at 5ff3fad1 / oracle round 7; Claude's ruling
ended the rounds (35-02-INSTRUCTION-REVIEW.md:24-28), and Lars's rule for SKILL.md edits names reviewers that
gsd-code-reviewer is not.

### Deferred Items

| # | Item | Addressed In | Evidence |
|---|------|-------------|----------|
| 1 | Model actually runs the importer specs and the fast suite by cost, and undoes wider-run failures | Phase 36 | 35-SPEC Boundaries (srvx apply evals and fixtures are Phase 36, EVAL-01); ROADMAP Phase 35 Notes |
| 2 | Model runs the house checks on production files only, keeps formatter edits to its lines, fixes once | Phase 36 | 35-SPEC Boundaries (ESLint/Prettier overlay); ROADMAP Phase 36 Notes (command-source fixtures) |
| 3 | Held-out check 6 case (TS, Python, Rust suppressions) and the cast dropped at step 4 | Phase 36 | ROADMAP Phase 36 Notes, "Carried from Phase 35" |
| 4 | Undo hash check | Phase 36 | ROADMAP Phase 36 Notes (Lars, "4: OK") |

Note for Phase 36 planning: ROADMAP Phase 36's success criteria name green kinds, not the wider runs or the house
checks; items 1 and 2 reach Phase 36 only through 35-SPEC's Boundaries and Phase 35's Notes. Carrying them into
Phase 36's Notes explicitly would keep them from being dropped.

### Gaps Summary

No gaps. Every success criterion, requirement and spec requirement is present in the shipped text, connected to the
step that uses it, and held by an exact pin that passes; the prohibitions hold and every local gate is green. The one
open item is a process decision for Lars (review coverage of the last fix round), which is why the status is
human_needed rather than passed. Model-level behaviour is deferred to Phase 36 as the SPEC and ROADMAP record.

## Resolution of the human_needed item (orchestrator record, 2026-12-18)

The one item, no review of fix round 8, was closed without Lars accepting a substitute: fix round 8 got a thermo
review and oracle round 8 (35-02-INSTRUCTION-REVIEW.md, round 9), fixed in fix round 9 (734809a3, oracle round 9
pass). Later rounds (code-review fixes, Lars's ruling on caller type errors in a2df8997, follow-ups 5891666b and
d0970d1e) each got the same gates; oracle round 13 passed SKILL.md and green-done.md. The verifier's verdict above is
left as written.

---

_Verified: 2026-12-18T02:19:30Z_
_Verifier: Claude (gsd-verifier)_
