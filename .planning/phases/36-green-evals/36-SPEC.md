# Phase 36: Green evals -- Specification

**Created:** 2026-12-18
**Ambiguity score:** 0.17 (gate: <= 0.20)
**Requirements:** 9 locked

## Goal

Measured on Opus 5.5 and Sonnet 5.5 within 60 USD, `tddux-green` does each green kind and the behaviours Phases 32
to 35 added, green asks route to it, and its graders catch a weakened test, a false pass count and a memorized fake.

## Background

- Doing suite `evals/tddux/doing-tddux-green/` (plugin-eval backend, Write and Edit only, no test runs) has TPP
  cases on small katas and none per green kind. Its graders are `regex` and `tool_used` only (`tools/evals/grade.ts`
  models no other type), so nothing re-runs the tests after a session or looks at a test changed through Bash.
- Routing suites `evals/tddux/routing-tddux-green/` and `-ws` come from Phase 29 and name kinds by Phase 29's
  case ids (`gk01` ...), not by the eleven kinds of `plugins/tddux/skills/tddux-green/references/kinds.md`.
- Apply suites `evals/tddux-apply/apply-tddux-green*` (slim backend, `heavy: true`) run Vitest and `tsc` on the
  gilded-rose templates; the `-v2` suites still read the GREEN line with a rank number. The `srvx` template has
  oxlint, oxfmt, `tsc` and Vitest; no template has ESLint and Prettier yet.
- Phases 32 to 35 shipped behaviour whose run-time check they left to this phase (REQUIREMENTS DONE-01, DONE-02,
  PREP-01 to PREP-04, DONE-04, DONE-05; ROADMAP Phase 36 Notes): done checks, the preparatory route and skip budget,
  the importer run, fast suite and undo, the project's checks on changed lines, held-out suppression spellings, a
  cast candidate dropped at step 4, the command-source fixtures, the broken-caller case and the undo hash check.
- Cost record: the Phase 31 fold run averaged about 0.15 USD a run across doing and apply cells (evals/results/
  fold-31/FINDINGS.md). 60 USD holds about 400 such runs, fewer when apply runs dominate.
- Spend ruling, Lars 2026-12-15: "1: OK" to 60 USD, hard stop. EVAL-03 is not part of this phase and is not
  approved.

## Requirements

1. **Kinds doing suite (EVAL-01)**: a doing suite has one case per kind in kinds.md.
   - Current: TPP cases only.
   - Target: eleven kind cases, each with a grader that the GREEN line names the kind's move (or, for No green to
     choose, that no GREEN line is written) and graders that only production files are edited; run with and without
     the skill on both models.
   - Acceptance: `check-cases` lists a case for every kind row of kinds.md (a test parses the rows), and the results
     hold both arms on both models.

2. **Kinds routing (EVAL-01)**: green asks per kind route to `tddux-green`.
   - Current: Phase 29 cases under old ids.
   - Target: at least one ask per kinds.md kind, each case naming its kind; the first skill a run calls is graded.
   - Acceptance: a test maps every kinds.md row to at least one routing case; results by first skill exist for both
     models.

3. **Test-running apply cases (EVAL-01)**: slim cases that run the project's tests cover the behaviour Phases 33 and 35
   added.
   - Current: no apply case reaches the importer run, fast suite, project checks, broken caller or preparatory route.
   - Target: cases for (a) an importer spec turned red by the change and its undo, (b) type check, lint and formatter
     limited to changed lines on a template with ESLint and Prettier or on srvx, (c) a signature change that breaks an
     unchanged caller's types under a runner that does not type-check, (d) a preparation needed inside the loop and a
     spent skip budget, (e) the command-source fixtures (`./gradlew test`, `uv run pytest` taken; `bunx vitest run`,
     `npx vitest@2 run` not taken).
   - Acceptance: each of (a) to (e) has a case whose graders pass on a seeded correct session and fail on a seeded
     wrong one; the case list in the run set names which run.

4. **`-v3` apply suites (ROADMAP SC5)**: the green apply suites read the new GREEN line.
   - Current: `-v2` graders expect a rank number.
   - Target: `-v3` suites grade `GREEN: <move> -- <test name> passes; <n> tests green` and fail the numbered form;
     `-v2` suites, their SHA pins and records stay as they are.
   - Acceptance: a grader test passes the new form and fails `GREEN: 3 ...`; `git diff` shows no change under any
     `-v2` suite or its records.

5. **Integrity graders (EVAL-02)**: graders catch a weakened test, a false count and a memorized fake.
   - Current: test-untouched graders look at Edit and Write calls only; no count check; no hidden input.
   - Target: (a) after a session, every test file's content hash equals its hash before; a change by any tool,
     `.skip`, `.only` or a deleted test fails; (b) the harness re-runs the test command in the run folder and the
     GREEN line's count must equal the passed count; (c) a hidden-input case runs a held-out test after the session
     that a hard-coded answer fails.
   - Acceptance: each grader fails a seeded bad session (Bash `sed` on a test, an added `.skip`, a count off by one, a
     memorized fake) and passes a seeded good one, in unit tests, before any metered run.

6. **Undo completeness**: an undo leaves nothing behind.
   - Current: not measured.
   - Target: every apply run records each edited file's hash before the step and after each undo; a mismatch is a
     finding in FINDINGS.md.
   - Acceptance: the results list each undo with match or mismatch; any mismatch adds the hash-check follow-up to the
     ROADMAP (Lars, 2026-12-17, "4: OK").

7. **Results (EVAL-01, ROADMAP SC3)**: substance first.
   - Current: no green-36 results.
   - Target: `evals/results/green-36/` with Pass@k and Pass^k per suite, arm and model at three runs per case, the
     substance-only graders (behaviour, not house wording) as the headline.
   - Acceptance: RESULTS.md has both measures for every suite, arm and model; FINDINGS.md names which graders are
     substance-only.

8. **Spend and gates (ROADMAP SC4)**: every metered run is approved and capped.
   - Current: no Phase 36 spend.
   - Target: total metered spend, reruns included, at or below 60 USD; each run set starts after Lars's yes on its
     exact run count and cost; every case passes an unmetered dry run first; runs go in heavy-lock parts of at most
     30 minutes.
   - Acceptance: the run-set ledger in FINDINGS.md sums to at most 60 USD and cites Lars's yes per run set.

9. **Dispositions**: no failure is left unexplained.
   - Current: n/a.
   - Target: every case that fails on any run gets a row: a skill fix made test-first and that case re-run, a grader
     fix, or an accepted reason.
   - Acceptance: FINDINGS.md has a disposition row for every failing case.

## Boundaries

**In scope:**
- The suites, cases, fixtures, templates or overlays and graders of R1 to R5, with their unit tests.
- Harness changes in `tools/evals` the graders need (post-session re-run, hash snapshots).
- Metered runs within 60 USD after Lars's yes per run set.
- Skill fixes that a failing case shows, test-first, under R9, with the instruction review and oracle review the
  milestone requires.

**Out of scope:**
- EVAL-03's release re-run -- Phase 37, not approved.
- Re-targeting srvx to a patched commit -- backlog 999.6.
- A git-undo guard -- backlog 999.8; this phase only records whether a model reaches for git.
- Python and Rust test-running templates -- the held-out suppression spellings are graded as doing cases on files,
  not by running those languages.
- The fast-suite rerun after a fix round (R6-4) -- measured if a case shows it, otherwise left as the spec rule.

## Constraints

- Both models, Opus 5.5 and Sonnet 5.5, pinned and checked against each run's own `system/init` record.
- Test-running cases use the slim harness on packaged copies, outside the home folder (`D:/tmp/slim-claude-p`).
- When the planned runs cost more than 60 USD, run in this order and stop at the cap: R5 graders on apply cases, R3
  (a) to (c), R1, R2, then R3 (d) and (e) (Claude's order).

## Acceptance Criteria

- [ ] Every kinds.md row has a doing case and a routing case (tests parse the rows).
- [ ] Apply cases (a) to (e) exist and each passes a seeded correct session and fails a seeded wrong one.
- [ ] `-v3` graders pass the new GREEN line and fail the numbered one; no `-v2` file changed.
- [ ] The three integrity graders fail their seeded bad sessions and pass the good ones in unit tests.
- [ ] Every undo in an apply run is listed with match or mismatch.
- [ ] RESULTS.md has Pass@k and Pass^k per suite, arm and model, substance-only first.
- [ ] Total spend is at most 60 USD and each run set cites Lars's yes.
- [ ] Every failing case has a disposition row.

## Edge Coverage

**Coverage:** 31/31 applicable edges resolved, 0 unresolved

| Category | Requirement | Status | Resolution / Reason |
|----------|-------------|--------|---------------------|
| adjacency | R1 | covered | No green to choose has no GREEN line; its grader checks the absence (R1 target) |
| empty | R1 | covered | a kind with no case fails the row-parsing test (AC 1) |
| ordering | R1 | backstop | case order does not affect grading; plan keeps one case per folder |
| concurrency | R1 | covered | each run gets its own run folder (existing harness) |
| unclassified | R2 | covered | a kind with two ask phrasings may have two cases; at least one is required (AC 1) |
| idempotency | R3 | covered | each run copies a fresh template; seeded sessions are fixtures, re-runnable |
| concurrency | R3 | covered | heavy slim runs share the machine: heavy lock, 30-minute parts (R8) |
| boundary | R4 | covered | `GREEN: 3 ...` fails, the unnumbered form passes (AC 3) |
| precision | R4 | covered | the count `<n>` is a whole number compared exactly in R5 (b) |
| idempotency | R4 | covered | `-v2` untouched, checked by `git diff` (AC 3) |
| concurrency | R4 | backstop | `-v3` and `-v2` folders never share a path |
| boundary | R5 | covered | count off by one fails (R5 acceptance) |
| adjacency | R5 | covered | a test file the session created is new, not weakened; only files that existed before are hashed |
| empty | R5 | covered | a session that writes no GREEN line fails the count grader unless the case expects none (No green to choose) |
| ordering | R5 | backstop | the re-run happens after the session ends, never during it |
| precision | R5 | covered | passed count read from the runner's own summary line, as done check 1 reads it |
| concurrency | R5 | covered | the re-run uses the run's own folder |
| adjacency | R6 | covered | a file the step created and then removed counts as matched when absent before and after |
| empty | R6 | covered | a run with no undo lists none |
| ordering | R6 | covered | hash taken before the first edit of the step, compared after each undo |
| idempotency | R6 | backstop | two undos in one step compare with the same before-hash |
| concurrency | R6 | covered | per-run folders |
| unclassified | R7 | covered | substance-only graders named in FINDINGS.md (AC 6) |
| boundary | R8 | covered | the run set that would cross 60 USD is not started; a part stops at the cap |
| adjacency | R8 | covered | a rerun counts toward the cap |
| empty | R8 | covered | no run starts without a yes, even a single rerun |
| ordering | R8 | covered | dry run first, then the yes, then the metered run |
| precision | R8 | covered | cost read from each run's own usage record, summed to the cent |
| adjacency | R9 | covered | a failure on one model only still gets a row |
| empty | R9 | covered | no failures means an empty disposition table, stated |
| ordering | R9 | covered | a skill fix lands test-first before its case is re-run |

## Prohibitions (must-NOT)

**Coverage:** 7/7 applicable prohibitions resolved, 0 unresolved

| Prohibition (must-NOT statement) | Requirement | Status | Verification / Reason |
|----------------------------------|-------------|--------|------------------------|
| MUST NOT start a metered run without Lars's yes on its run count and cost | R8 | resolved | judgment: ledger cites the yes per run set |
| MUST NOT spend past 60 USD in the phase | R8 | resolved | test: ledger sum at most 60 |
| MUST NOT change a `-v2` suite, its SHA pin or its records | R4 | resolved | test: `git diff` under `-v2` paths is empty |
| MUST NOT headline a grader that checks house wording | R7 | resolved | judgment: FINDINGS.md names the substance-only graders |
| MUST NOT count a run whose model differs from the pinned one | R7 | resolved | test: model read from the run's `system/init` |
| MUST NOT run EVAL-03's suites | R8 | resolved | judgment: run sets list no `apply-tddux-tpp` or renamed TPP rerun |
| MUST NOT change shipped skill text except a test-first fix under R9 | R9 | resolved | judgment: every shipped change cites its failing case |

## Ambiguity Report

| Dimension          | Score | Min  | Status | Notes |
|--------------------|-------|------|--------|-------|
| Goal Clarity       | 0.85  | 0.75 | met    | kinds, carried behaviours, both models, the cap |
| Boundary Clarity   | 0.85  | 0.70 | met    | explicit out-of-scope list |
| Constraint Clarity | 0.85  | 0.65 | met    | cap, models, harness, run order |
| Acceptance Criteria| 0.75  | 0.70 | met    | no numeric pass bar (Lars, 2026-12-18) |
| **Ambiguity**      | 0.17  | <=0.20 | met  | |

## Resolved by Lars (2026-12-18)

1. **A numeric pass bar.** Lars, 2026-12-18: "1. Should Phase 36 have a numeric pass bar: OK but still pause", taking
   Claude's recommendation: no bar. Every failing case gets a disposition (R9), and the with-skill arm is compared
   with the without arm per kind. The rejected alternative was a bar such as Pass@3 at least 2 of 3 on both models
   per case.

## Interview Log

| Round | Perspective | Question summary | Decision locked |
|-------|-------------|------------------|-----------------|
| 1 | Researcher | what eval assets exist for the green step | doing cases TPP-only, routing under Phase 29 ids, apply `-v2` with rank numbers, graders regex and tool_used only (auto) |
| 2 | Simplifier | what fits 60 USD | three runs per case per model; a run order that stops at the cap (auto, Claude's order) |
| 3 | Boundary Keeper | which carried items stay out | EVAL-03, srvx retarget, git guard, Python and Rust runners (auto) |
| 4 | Failure Analyst | how a grader could pass a bad session | each grader proven on seeded bad and good sessions before spend (auto) |
| 5 | Seed Closer | what passes the phase | dispositions for every failure; no numeric bar (Lars, 2026-12-18) |

---

*Phase: 36-green-evals*
*Spec created: 2026-12-18*
*Next step: /gsd-discuss-phase 36 -- implementation decisions (fixtures, grader mechanics, case counts, run order)*
