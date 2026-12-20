# Phase 29: split decision

Drafted by Claude for Lars's ruling (plan 29-07). Evidence: `evals/results/split-29/FINDINGS.md` (part log, Sonnet
readout, R6) and `evals/results/split-29/FIRST-SKILL.md` (every run). Headline metric: the first Skill call of each
run (D-10).

## Stage 1 comparison

666 planned runs, all finished, none stale, 64.16 USD including set-aside runs (written range for stage 1 with
expansion: 64-134 USD). Sonnet 5.5: 3 runs a case, 5 on the 27 cases expanded after a non-pass. Opus 5.5: 3 runs a
case. Each arm has 34 cases: 19 plain (2 generic, 2 TPP-named, 11 kinds, 4 near-miss) and 15 twins.

Outcome counts (runs):

| Arm | Model | Runs | Pass | None | Fail | Near-miss avoid (runs) |
|-----|-------|------|------|------|------|------------------------|
| baseline | Sonnet 5.5 | 138 | 73 | 65 | 0 | 14/14 |
| green-consults-tpp | Sonnet 5.5 | 112 | 93 | 19 | 0 | 14/14 |
| full-fold | Sonnet 5.5 | 110 | 95 | 15 | 0 | 14/14 |
| baseline | Opus 5.5 | 102 | 100 | 2 | 0 | 12/12 |
| green-consults-tpp | Opus 5.5 | 102 | 102 | 0 | 0 | 12/12 |
| full-fold | Opus 5.5 | 102 | 102 | 0 | 0 | 12/12 |

Pass@k / Pass^k by group (cases; k = 3, or 5 on an expanded Sonnet case):

| Group | baseline Sonnet | green-consults-tpp Sonnet | full-fold Sonnet | baseline Opus | green-consults-tpp Opus | full-fold Opus |
|-------|-----------------|---------------------------|------------------|---------------|-------------------------|----------------|
| all (34) | 26 / 16 | 33 / 29 | 32 / 30 | 34 / 32 | 34 / 34 | 34 / 34 |
| generic (2) | 2 / 1 | 2 / 2 | 2 / 2 | 2 / 2 | 2 / 2 | 2 / 2 |
| tpp-named (2) | 2 / 2 | 2 / 2 | 2 / 2 | 2 / 2 | 2 / 2 | 2 / 2 |
| kind (11) | 9 / 5 | 11 / 10 | 10 / 10 | 11 / 11 | 11 / 11 | 11 / 11 |
| near-miss (4) | 4 / 3 | 4 / 3 | 3 / 3 | 4 / 4 | 4 / 4 | 4 / 4 |
| twin (15) | 9 / 5 | 14 / 12 | 15 / 13 | 15 / 13 | 15 / 15 | 15 / 15 |

A1 (green-consults-tpp, TPP-named asks): tddux-tpp is the first skill in every run on both models (Sonnet 6/6, Opus
6/6), so a TPP-named ask reaches tddux-tpp directly; full-fold sends the same asks to tddux-green (6/6 on both).

GK-12 (ruled green-first, review R10), plain / twin, passes over k: baseline Sonnet 1/5, 3/5 and Opus 3/3, 3/3;
green-consults-tpp Sonnet 3/3, 3/3 and Opus 3/3, 3/3; full-fold Sonnet 3/3, 3/3 and Opus 3/3, 3/3. GK-16: baseline
Sonnet 0/5, 0/5 and Opus 3/3, 3/3; green-consults-tpp Sonnet 1/5, 3/5 and Opus 3/3, 3/3; full-fold Sonnet 0/5, 3/3
and Opus 3/3, 3/3.

### Claude's reading

A dedicated green skill fixes the routing gap, and that gap is a Sonnet gap: on Sonnet the shipped skills load no
skill at all in 65 of 138 runs, against 15 and 19 with a tddux-green; on Opus baseline already misses only 2 of 102.
Neither split costs precision: no run in any arm or model fired a wrong skill first, and the green owner never came
first on a near-miss ask. The two split variants tie: 33/29 against 32/30 on Sonnet and 34/34 each on Opus, with every
group difference within one or two runs at 3-5 runs a case, so routing does not choose between them. The misses left
(GK-16, GK-08's twin, the clean-up ask on Sonnet) appear in every arm and are Phase 31 description work, not a split
effect. The GK-03 ask was reworded mid-stage (8c372b1a) before any comparison, for every arm.

Release label, as a consequence only (Lars's 0.2.0 ruling counts it neither for nor against): full-fold removes
`/tddux:tddux-tpp`, a breaking change and so 0.2.0; green-consults-tpp only adds tddux-green; tpp-consult-only takes
`/tddux:tddux-tpp` off the menu, which Lars ruled acceptable as 0.2.0.

## Stage 2 call

Claude's call (reading of Lars's "Defer tpp-consult-only until after other variants and baseline with comparison and
judgement"): defer stage 2; do not run tpp-consult-only.

The plan's default rule says run stage 2 unless full-fold clearly leads (higher overall Pass^k than
green-consults-tpp on both models): full-fold leads on Sonnet (30 against 29) but ties on Opus (34 against 34), so by
that rule alone stage 2 would run. The rule's reason to run is that the routing of a `user-invocable: false` tddux-tpp
would otherwise stay unmeasured. Review R6 has since measured it (FINDINGS.md "Stage 2 cell"): the two plugin trees
differ only by that line, and the model sees a character-identical skill listing under both arms. The arm gives the
model the same input as green-consults-tpp, so its runs would re-sample green-consults-tpp's routing at 18-67 USD.
What `user-invocable: false` does change is the `/` menu, which is a product question for Lars, not a routing one.

So SPLIT-01's comparison covers two of its three variants by run (green-consults-tpp and full-fold, against the
baseline), with the third measured as routing-identical to green-consults-tpp; Lars's ruling in plan 07 must cover
that. Stage 2 stays ready to run (FINDINGS.md "Stage 2 cell") if Lars wants it measured anyway.

## Variants measured

| Arm | What it is | Ran on |
|-----|------------|--------|
| baseline | the shipped skills, no tddux-green | Sonnet 5.5, Opus 5.5 |
| green-consults-tpp | new tddux-green owns the green step and consults tddux-tpp; `/tddux:tddux-tpp` stays | Sonnet 5.5, Opus 5.5 |
| tpp-consult-only | green-consults-tpp plus `user-invocable: false` on tddux-tpp | not run (Stage 2 call) |
| full-fold | tddux-tpp folded into tddux-green; `/tddux:tddux-tpp` goes | Sonnet 5.5, Opus 5.5 |

SPLIT-01's comparison covers two of its three variants by run (green-consults-tpp and full-fold, against the baseline).
Skipping tpp-consult-only was Claude's reading of Lars's "with comparison and judgement", on review R6's measurement
that the arm shows the model a character-identical skill listing to green-consults-tpp. Lars's ruling must cover the
two-variant comparison before SPLIT-01 is marked complete.

## Results

The tables under "Stage 1 comparison" above are final: no run happened after them (first-skill.ts: 666 planned, 666
finished, 0 unfinished, 0 stale; every row in FIRST-SKILL.md). k is 3, or 5 on the 27 Sonnet cases expanded after a
non-pass; Opus is k = 3 throughout. GK-12 and GK-16 per case are listed there. Sonnet fixes: none were drafted, so
there is no before and after (29-SONNET-FIXES.md). Stage 2: not run. Secondary grader counts are in RESULTS.md, and
crosscheck found the harness graders and the CLI records in agreement on all 2514 checks.

## Recommendation (Claude's)

Split, as green-consults-tpp. A dedicated green skill is worth having: on Sonnet it cuts the runs that load no skill at
all from 65 of 138 (baseline) to 19 of 112, lifting Pass^k from 16/34 to 29/34, at no precision cost (no wrong skill
first, every near-miss avoided). Between the two split variants routing does not decide: 29/34 against 30/34 on Sonnet
and 34/34 each on Opus. The choice then rests on structure. green-consults-tpp keeps the shape the Core Value states:
tddux-green owns the green step (confidence moves and the greens that do not generalize) and `tddux-tpp` picks the
transformation by TPP's priority order, so each skill keeps one job and the TPP procedure keeps its own home and
command. full-fold puts both jobs in one skill and removes `/tddux:tddux-tpp`; it matches the Core Value only if the
Core Value's "tddux-tpp picks the transformation" is rewritten. This follows research Q1's recommendation ("Separate,
green consults TPP"), now with measured routing behind it.

## Flip rule

Choose full-fold instead if any of these is measured:

- a re-run of the same suites (same cases, same k) in which full-fold's overall Pass^k beats green-consults-tpp's on
  both models, or on Sonnet by 3 or more of 34 cases (the gap here is 1);
- any green-consults-tpp run that fires a wrong skill first, or loses a near-miss to tddux-green, where full-fold does
  not;
- Phase 30's apply evals showing that the consult hop (tddux-green loading tddux-tpp) loses the transformation choice
  or costs clearly more than full-fold doing the same green in one skill.

## Command decision

Keep `/tddux:tddux-tpp` as a command (no `user-invocable: false`). Stage 2 was not run: R6 measured that
`user-invocable: false` leaves the model's skill listing unchanged, so it would not change routing; it only removes the
command from the `/` menu. With A1 holding (below), the command is a working direct entry to the TPP procedure, and
research Q7's rule ("keep it if TPP-named asks route cleanly to it") says keep it. Under full-fold the command would be
gone, replaced by `/tddux:tddux-green`.

## A1

Holds. In green-consults-tpp, every run of the TPP-named group fired tddux-tpp first: Sonnet 6 of 6, Opus 6 of 6, with
no run going through tddux-green first. A TPP-naming ask goes straight to tddux-tpp, so the A1 descriptions stay.

## Release label

green-consults-tpp adds tddux-green and changes no command, so it ships as 0.1.2. full-fold removes
`/tddux:tddux-tpp` and tpp-consult-only takes it off the `/` menu, so either would ship as 0.2.0. This is stated as a
consequence only; Lars's 0.2.0 ruling counts it neither for nor against a variant.

## Lars's ruling

Lars, 2026-12-13 23:44 CET (22:44Z), verbatim:

"1-2: I would prefer the green and tpp skills folded since there is no measurable difference and "TPP" isn't a TDD
phase. By folding it into the green skill, consumers get its benefits without having to know about "Transformation
Priority". Adapt the Core Value as/if necessary."

As ruled: full fold, so `tddux-tpp` folds into `tddux-green`, which owns the whole green step, TPP included. What
follows from the fold (Claude's reading, not Lars's words): the `/tddux:tddux-tpp` command goes and
`/tddux:tddux-green` takes its place; A1 no longer applies, because no separate TPP skill is left to route a TPP-named
ask to (in the full-fold arm those asks reached tddux-green first, Sonnet 6 of 6 and Opus 6 of 6); the release is
0.2.0. This overrides Claude's recommendation above, so the flip rule above no longer applies; the one below does.

Flip rule for the full fold (Claude's): split tddux-tpp back out as green-consults-tpp if any of these is measured:

- a re-run of the same suites (same cases, same k) in which green-consults-tpp's overall Pass^k beats full-fold's on
  both models, or on Sonnet by 3 or more of 34 cases;
- any full-fold run that fires a wrong skill first, or loses a near-miss to tddux-green, where green-consults-tpp does
  not;
- later apply evals showing that the folded tddux-green picks the transformation worse than tddux-tpp did on the same
  greens (TPP choice lost or diluted by the other green kinds in one skill).

Lars, 2026-12-14 00:02 CET (2026-12-13T23:02Z), verbatim, "1: OK" and "2: OK", to Claude's two questions after the
first verification:

1. His 2026-12-13 approval ("Approve paid run but ensure that it is as resumable as possible", with his sizing replies)
   covered the run as executed: 612 base runs plus Sonnet expansion, 666 runs, 64.16 USD, within the 1156-run and
   177 USD stop maximum.
2. His full-fold ruling accepts SPLIT-01's comparison of two run variants against the baseline, with tpp-consult-only
   measured only by the R6 listing probe; SPLIT-01 stays complete.

Not answered by the "1-2" reply: item 2 of the question, review R12 (the Core Value's "a second example" wording),
stays open.

SPLIT-01 was marked complete on Claude's reading that the ruling accepts the two-variant comparison, which Lars
confirmed with "2: OK" (below): Lars rests it on
"no measurable difference" between the measured variants, and folding removes tddux-tpp, so the unrun
tpp-consult-only variant (a setting on tddux-tpp) has nothing left to decide. Core Value: "`tddux-tpp` picks the
transformation" now reads "`tddux-green` picks the transformation" in PROJECT.md and CLAUDE.md; nothing else in it
named the skill.
