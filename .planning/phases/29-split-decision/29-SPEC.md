# Phase 29: Split decision -- Specification

**Created:** 2026-12-13
**Ambiguity score:** 0.18 (gate: <= 0.20)
**Requirements:** 6 locked (SPLIT-01, SPLIT-02)

## Goal

Lars decides, from measured skill-fired routing on Opus 5.5 and Sonnet 5.5, which packaging owns the green step
(`tddux-tpp` separate from a new `tddux-green`, or folded), whether `/tddux:tddux-tpp` stays a user command, whether a
TPP-named ask goes straight to `tddux-tpp` (A1), and which release label follows (0.1.2 or 0.2.0).

## Background

- tddux@0.1.1 ships four skills under `plugins/tddux/skills/` (`tddux-red`, `tddux-tpp`, `tddux-refactor`,
  `tddux-coach`). `tddux-tpp` owns every green today; its description claims the generic "minimal change makes a
  failing test pass" (PITFALLS 4).
- The Core Value changed on 2026-12-13, first aligned with Robert C. Martin ("1-3: OK"), then blended across the
  oracle authorities ("1: OK"): the move follows confidence, TPP ranks the moves that make the code handle more cases,
  and non-generalizing greens follow their own references (KIND-01, PROJECT.md). The variants' descriptions are drafted
  against the blended Core Value.
- The eval harness is `tools/evals` (`node tools/evals/eval.ts`): run sets of cells `{arm, ref, models: {model: runs}}`,
  plugins staged from `git archive` at a ref (`stage.ts`), `claude plugin eval` with native skill-fired graders, a
  stubs backend for dry runs (`stubs.ts`), and the heavy lock for paid runs. `check-skills.ts` measures description
  length. A routing A/B instrument exists from Phase 22 (`.claude/skills/tddux-red-workspace/e2e-rgr-routing`), but it
  grades answer prose, not which skill fired.
- Research (`.planning/research/SUMMARY.md` Q1, Q3, Q7; FEATURES options A-E) recommends "Separate, green consults
  TPP"; the fold options and "Separate, TPP consult-only" are viable under Lars's 0.2.0 ruling. How two green-side
  descriptions trigger on Sonnet 5.5, and how a `user-invocable: false` skill triggers and is consulted, is unmeasured.
- Spend: Lars, "1-5: OK" (REQUIREMENTS.md header) approved the unmetered preparation now; the metered spend waits for
  his yes on the exact run count and cost.

## Requirements

1. **R1 Packaged variants** (SPLIT-01): at least three variants exist as separate git refs, each stageable by
   `git archive`.
   - Current: only the shipped tree exists; no variant ref, no `tddux-green` skill.
   - Target: refs for "Separate, green consults TPP" (A1 descriptions), "Separate, TPP consult-only"
     (`tddux-tpp` with `user-invocable: false`) and "Full fold (rename)" (one green skill holding TPP); the baseline
     arm is the shipped 0.1.1 tree. `plugins/tddux/` on `gsd/v0.1.2` is byte-identical before and after the phase.
   - Acceptance: `git diff <phase-start>..HEAD -- plugins/tddux` on `gsd/v0.1.2` is empty; each variant ref stages
     with `stage.ts` and `claude plugin validate --strict` passes on each staged copy.

2. **R2 Descriptions within the cap** (SPLIT-01, SPLIT-03 preview): every skill description in every variant fits the
   1,536-character listing cap and names each sibling in its exclusions.
   - Current: four shipped descriptions; none names `tddux-green`.
   - Target: drafted descriptions per variant, each <= 1,536 characters as `check-skills.ts` counts them, each naming
     its sibling skills of that variant.
   - Acceptance: `check-skills.ts` run on each staged variant reports no length failure; a check lists, per
     description, every sibling skill name of that variant present in it.

3. **R3 Green-ask case set** (SPLIT-01): a committed case set covers the green asks the decision turns on.
   - Current: no green-ask routing suite in `tools/evals`.
   - Target: cases for generic make-pass asks (at least 2), TPP-named asks (at least 2), one ask per green kind in
     KIND-02 (11 kinds), and one scaffolded twin per ask (same ask in a real file context); each case records its
     expected owning skill per variant (A1: a TPP-named ask expects `tddux-tpp` under the separate variants).
   - Acceptance: the case loader (`cases.ts`) accepts the set; every KIND-02 kind has a case; every case has a twin and
     an expected owner per variant; ASCII scan and email-allowlist scan pass on every case file.

4. **R4 Dry run and cost** (SPLIT-01, Q6): the whole run set runs on the stubs backend first.
   - Current: no run set for this spike.
   - Target: a run set naming every variant x model x case with k = 3 runs; a stubs dry run accepts it end to end;
     the exact run count and a cost estimate (from tddux@0.1.1's measured per-run cost) are presented to Lars under
     `Blocked on Lars`.
   - Acceptance: the stubs run exits 0 with every cell graded and zero paid calls; the presented count equals the run
     set's cell arithmetic (variants x 2 models x cases x 3).

5. **R5 Metered skill-fired run** (SPLIT-01): runs only after Lars's explicit yes to the exact count and cost.
   - Current: none.
   - Target: every variant on Opus 5.5 and Sonnet 5.5, 3 runs per case, under the heavy lock in parts of at most 30
     minutes; for each case, which skill fired, counted from the CLI's own records (system/init model and Skill tool
     events), and Pass@3 and Pass^3 per variant and model, overall and per case group.
   - Acceptance: a results file lists every cell with fired skill per run; each run's model is confirmed from the
     CLI's own records; Pass@3 and Pass^3 are reported per variant x model; died or unparsed runs are listed, not
     dropped.

6. **R6 Decision record** (SPLIT-02): Lars decides; the record holds the evidence.
   - Current: Q1, Q3, Q7 open in SUMMARY.md.
   - Target: a decision record naming the chosen variant and its evidence, the flip rule that would reverse it, the
     command decision (keep `/tddux:tddux-tpp` or `user-invocable: false`), A1 confirmed or not, and the implied
     release label; Lars's ruling quoted verbatim and dated; PROJECT.md Key Decisions and REQUIREMENTS updated.
   - Acceptance: the record has all five fields and a verbatim, dated ruling from Lars; SPLIT-01 and SPLIT-02 marked
     complete only after that ruling.

## Boundaries

**In scope:**
- Variant refs with drafted descriptions and the minimum body text needed for routing (frontmatter, routing lines)
- The green-ask case set and its run set in `tools/evals`
- The stubs dry run, the count-and-cost presentation, and (after Lars's yes) the metered run
- Results file and decision record

**Out of scope:**
- Writing the green owner's body, done checks, kinds or preparatory route -- Phases 31-34
- Changing `plugins/tddux/` on the milestone branch -- the variants live on their own refs (Phase 31 applies the winner)
- Routing gate changes (GATE-*) -- Phase 30
- The release label as a criterion for or against a variant -- Lars's 0.2.0 ruling
- Doing or apply suites (does the green work) -- EVAL-01, Phase 36

## Constraints

- Metered runs need Lars's explicit yes to the exact count and cost; preparation is unmetered.
- Paid runs hold the machine's heavy lock (`/lars-shared-machine`) in parts of at most 30 minutes.
- Evals run through `tools/evals` on packaged copies (`git archive`), never the source tree; models pinned to Opus 5.5
  and Sonnet 5.5, verified from the CLI's records.
- At most two agents at once (Lars, "Maintain a 2-agent cap").
- ASCII only and the email allowlist in every committed file; no `.oracle/` prose in any committed file.
- Descriptions follow the 2026-12-13 Core Value and KIND-01.

## Acceptance Criteria

- [ ] `plugins/tddux/` on `gsd/v0.1.2` is unchanged by the phase
- [ ] At least three variant refs stage and pass `claude plugin validate --strict`
- [ ] Every description in every variant is <= 1,536 characters by `check-skills.ts` and names its siblings
- [ ] The case set has >= 2 generic, >= 2 TPP-named, 11 kind cases, a twin per case, and an expected owner per variant
- [ ] A description exactly at 1,536 characters passes and one at 1,537 fails the length check
- [ ] The stubs dry run exits 0 with zero paid calls and the presented count equals the cell arithmetic
- [ ] No metered command runs before Lars's yes to the exact count and cost
- [ ] Results list the fired skill per run, the model per run from the CLI's records, and Pass@3 and Pass^3 per variant
      x model, with died runs listed
- [ ] The decision record has the five fields and Lars's verbatim, dated ruling

## Edge Coverage

**Coverage:** 25/25 applicable edges resolved - 0 unresolved

| Category | Requirement | Status | Resolution / Reason |
|----------|-------------|--------|---------------------|
| adjacency | R1 | covered | Two variants with byte-identical descriptions are not distinct arms: the run set fails on duplicate staged trees (AC 2) |
| empty | R1 | backstop | A variant ref missing a skill folder fails staging: held-out test in stage step |
| ordering | R1 | backstop | Arm order in the run set does not change results: held-out test that shuffles cells |
| boundary | R2 | covered | 1,536 passes, 1,537 fails (AC 5) |
| adjacency | R2 | backstop | A sibling name embedded in another word (tddux-green-done) does not count as naming the sibling: held-out test |
| empty | R2 | backstop | An empty or missing description fails the check: held-out test |
| encoding | R2 | covered | Length counted as `check-skills.ts` counts it; descriptions are ASCII, so bytes equal characters (AC 3) |
| ordering | R2 | backstop | Sibling order in the exclusions is not graded: held-out test |
| precision | R2 | covered | No rounding: integer character count against the cap (AC 3) |
| adjacency | R3 | backstop | A case and its twin share an id stem but are separate cells: held-out loader test |
| empty | R3 | covered | A kind with no case fails the set check (AC 4) |
| ordering | R3 | backstop | Case order does not affect expected owners: held-out test |
| concurrency | R3 | backstop | Cases run in fresh copies per run (`run-set.ts`), so parallel runs share no state: held-out test |
| boundary | R4 | covered | Count equals variants x 2 x cases x 3 exactly (AC 6) |
| adjacency | R4 | backstop | Two cells with the same arm and ref are rejected: held-out run-set test |
| empty | R4 | backstop | A run set with zero cells fails before spawning: held-out test |
| ordering | R4 | backstop | Dry-run output order does not change the count: held-out test |
| precision | R4 | covered | The cost estimate is a stated range from measured 0.1.1 per-run cost, rounded up to whole currency units (AC 6) |
| boundary | R5 | covered | A part ends at or before 30 minutes; a run crossing the limit is set aside and restarted (AC 8) |
| adjacency | R5 | covered | A run that fired two skills records both, in order; the first fired counts for Pass (AC 8) |
| empty | R5 | covered | A run that fired no skill is recorded as "none", not dropped (AC 8) |
| ordering | R5 | covered | Pass@3 and Pass^3 do not depend on run order (AC 8) |
| precision | R5 | covered | Pass rates reported as fractions of runs (n/3 and n/cases), not rounded percentages (AC 8) |
| empty | R6 | covered | No decision without Lars's ruling; the record stays open (AC 9) |
| encoding | R6 | covered | Lars's ruling is quoted verbatim in ASCII; non-ASCII quotes normalised to ASCII with a note (AC 9) |

## Prohibitions (must-NOT)

**Coverage:** 5/5 applicable prohibitions resolved - 0 unresolved

| Prohibition (must-NOT statement) | Requirement | Status | Verification / Reason |
|----------------------------------|-------------|--------|------------------------|
| MUST NOT start any metered run before Lars's explicit yes to the exact count and cost | R5 | resolved | judgment (run log timestamps after the dated yes) |
| MUST NOT grade routing by house vocabulary in answer prose; the fired skill comes from the CLI's records | R5 | resolved | test (grader reads Skill tool events) |
| MUST NOT weigh the release label for or against a variant | R6 | resolved | judgment (decision record review) |
| MUST NOT record a decision in Lars's voice or before his ruling | R6 | resolved | judgment |
| MUST NOT edit `plugins/tddux/` on the milestone branch | R1 | resolved | test (`git diff` empty) |

## Ambiguity Report

| Dimension          | Score | Min   | Status | Notes |
|--------------------|-------|-------|--------|-------|
| Goal Clarity       | 0.85  | 0.75  | met    | Decision fields fixed by SPLIT-02 |
| Boundary Clarity   | 0.80  | 0.70  | met    | Three variants; a fourth was declined (see log) |
| Constraint Clarity | 0.80  | 0.65  | met    | Spend gate, lock, cap, packaged copies |
| Acceptance Criteria| 0.80  | 0.70  | met    | 9 pass/fail criteria |
| **Ambiguity**      | 0.18  | <=0.20| met    | |

## Interview Log

| Round | Perspective     | Question summary | Decision locked |
|-------|-----------------|------------------|-----------------|
| 0     | Researcher      | What exists today? | `tools/evals` run sets, stubs backend, `stage.ts`, `check-skills.ts`; no green-ask suite (auto) |
| 0     | Simplifier      | Minimum spike? | Three variants plus baseline, k = 3, skill-fired only (auto, from SPLIT-01 and SUMMARY) |
| 0     | Boundary Keeper | Does the Core Value change re-open "Extend TPP in place"? | Resolved 2026-12-13: no. Once the Core Value was blended (green is wider than TPP), Claude withdrew the recommendation and Lars declined the fourth arm ("1: OK"); three variants |
| 0     | Failure Analyst | What would reject the output? | A decision without Lars's ruling, a paid run before his yes, a model not confirmed from the CLI's records (auto) |

--auto: initial ambiguity 0.18 met the gate, so no interview rounds ran; decisions above were taken from REQUIREMENTS,
ROADMAP, SUMMARY and Lars's rulings.

---

*Phase: 29-split-decision*
*Spec created: 2026-12-13*
*Next step: /gsd-discuss-phase 29 --analyze --auto -- implementation decisions (how to build what is specified above)*
