# Phase 29: Sonnet description fixes

Description changes drafted from the Sonnet runs of each stage (plan 29-04 task 2), and the orchestrator's decision on
each (task 3). Evidence: `evals/results/split-29/FINDINGS.md` "Stage 1 Sonnet readout" and `FIRST-SKILL.md`.

## Stage 1

No defect candidates on Sonnet that a description fix addresses.

The defect rule (a variant group below the baseline arm's pass fraction on the same group, or below 2/3) flags one
group: full-fold near-miss, 9/14 = 0.643 against baseline 10/14 = 0.714. A fix is drafted only when the failing runs
fire a sibling whose description claims the ask. Here every failing run is on the clean-up ask and loads no skill at
all; its owner, tddux-refactor, is byte-identical in all three arms, and the case misses 4 of 5 runs in baseline and in
green-consults-tpp as well. The green owner never came first on any near-miss ask (14/14 avoid passes per arm). So no
full-fold description changes, and no fix is drafted.

Decision (orchestrator, task 3): no fixes. Stage 1 Opus runs on the branch tips already in run-set.json.

Recorded for Phase 31, not fixed here: the clean-up ask draws tddux-refactor in only 1 of 5 Sonnet runs in every arm;
GK-16 and GK-08's twin load no skill in most runs of every arm.
