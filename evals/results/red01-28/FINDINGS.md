# RED-01 eval: findings

Run set `red01-28`, ref `2ee9fafd` (the final shipped skill text of tddux@0.1.1), read by the rule fixed before the
run in `.planning/phases/28-one-source-for-the-step-ownership-paragraph/28-EVAL-PROPOSAL.md`, section 5. Counts come
from `RESULTS.md`; the Wilson 95% intervals are computed from them.

## Verdict: branch (a) working

| Arm B cell (owner-fired) | Passed | Wilson 95% | Floor 0.60 |
|---|---|---|---|
| Sonnet 5.5 | 30/30 | [0.886, 1.000] | lower bound above |
| Opus 5.5 | 18/18 | [0.824, 1.000] | lower bound above |

Every forced case (`routing-forced-tpp-c11` to `c13`, `routing-forced-refactor-c11` to `c13`) fired `tddux-red` on
every run of both models. Asked through `/tddux:tddux-tpp` or `/tddux:tddux-refactor` how to structure a test, how
to fit a test to the codebase's style, or whether a test fails for the right reason, the sibling skill handed the
ask to `tddux-red` each time.

## Arm A: trigger check, no finding

| Model | owner-fired | Wilson 95% | quiet graders |
|---|---|---|---|
| Sonnet 5.5 | 17/20 | [0.640, 0.948] | all n/n |
| Opus 5.5 | 12/12 | [0.758, 1.000] | all n/n |

No owner-fired upper bound falls below 0.681 and no quiet grader misses, so the rule reports no finding. The three
Sonnet misses are all `routing-c5` ("This test file is duplicated and messy, tidy it up.", owner `tddux-refactor`),
2/5, where `tddux-red` and `tddux-tpp` stayed quiet. The same case scored 2/5 on Sonnet in `baseline-22.1`, so the
miss predates RED-01 and is not a regression. The c11 and c12 coach-routing note of section 5 did not come into
play: c11 and c12 passed on every run.

## Runs

88 runs, 40 natural and 48 forced-sibling; every run's model, read from the CLI output, matched its cell. The usage
limit stopped two forced-sibling Opus runs (`routing-forced-tpp-c12` run-1 and run-2) in part 1; they were rerun,
and the stopped attempts are kept in `set-aside-1/`. Every other run kept its first result. Cost $10.07 (agent plus
judge), wall clock 849 s summed, inside the proposal's estimate of $11 to $19.
