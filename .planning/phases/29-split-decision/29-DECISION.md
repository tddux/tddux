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
