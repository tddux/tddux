# Findings: cases-42

Four new cases for places that the recorded suites did not reach: a near miss beside `tddux-green`, a change kind that
the coach has to name, a green that adds a lookup to a container, and a loop whose request adds a plain argument.

## Inputs

- Plugin text and cases: `7e6a83fbca709900e81cdb607a8915fc1479da3d`, the `ref` of the one cell. The shipped plugin text
  is what the runs test; no case compares it with a run without the plugin.
- Models: `claude-sonnet-5-6` and `claude-opus-5-6`, three runs each. Lars, 2026-12-31: "Always use Opus 5.6 and Sonnet
  5.6, not 5.5" and "But don't remeasure evals already measured on 5.5". No recorded suite is in the set.
- The premises were read blind before any case was written:
  `.planning/phases/42-eval-case-redesign/42-PREMISES.md`.
- The prompts and graders were reviewed in two rounds before the dry run; each finding and what became of it:
  `.planning/phases/42-eval-case-redesign/42-04-SUMMARY.md`.

## Run sets and prices

One case per suite: 4 cases x 2 models x 3 runs = 24 runs. The prices come from runs of the 5.5 models, so they are an
estimate; the parts after the first are priced again from what this set has cost.

| Part | Model | Suites | Runs | Book | Price USD |
|---:|---|---|---:|---:|---:|
| 1 | Sonnet | `apply-tddux-green-container`, 1 run | 1 | 5 min | 0.20 |
| 2 | Sonnet | `apply-tddux-green-container`, the 2 left; `routing-tddux-green-ci` 3; `coach-kind` 3 | 8 | 10 min | 1.03 |
| 3 | Sonnet | `apply-loop-argument` 3 | 3 | 12 min | 1.11 |
| 4 | Opus | `apply-tddux-green-container` 3, `routing-tddux-green-ci` 3, `coach-kind` 3 | 9 | 10 min | 2.82 |
| 5 | Opus | `apply-loop-argument` 3 | 3 | 15 min | 2.61 |
| All | | | 24 | | 7.77, hard stop 11.65 |

## Stop rules

- Before each part and each rerun: the spend so far plus the rest at the measured rate must not pass 11.65 USD.
- A set that reaches the stop ends there, and the report says which runs are missing.
- A rerun is only for a run that did not finish (refused, stopped by a usage limit, wrong model). It counts toward the
  stop. No run is repeated to change its result.
- No case or grader changes between part 1 and the aggregate.

## Command

Every part is a heavy-lock part of at most 30 minutes, started from the repository root:

```bash
node tools/evals/eval.ts run evals/results/cases-42 --concurrency 3 --heavy-lock <path to heavy-lock.ts> \
  --lock-owner phase-42 --lock-minutes <booked> --lock-note "part <n> of 5"
```

`_TDDUX_INTERNAL_EVAL_SLIM_ROOT` and `_TDDUX_INTERNAL_EVAL_CLONES` name this machine's folders. `run` starts every
planned run that has no folder, so during a part `run-set.json` holds only that part's model, suites and count; the
committed content is written back afterwards. `aggregate` runs once, after part 5.

## Ledger

| Set | Lars's words | Date | Covers |
|---|---|---|---|
| cases-42 | "Pre-approve paid runs for this milestone" | 2026-12-30 | 24 runs, estimate 7.77 USD, hard stop 11.65 USD |

The count, the estimate and the stop are Claude's, logged in `.planning/AFK-LOG-v0.2.1.md` before the first run.

## Dry run

2026-12-31, 06:04 to 06:07 UTC, in a scratch copy outside the repository, with `tools/evals/stubs.ts` in place of both
programs, in one lock slot (owner phase-42-dry).

| Step | Exit | Result |
|---|---:|---|
| `eval.ts run`, `--concurrency 3` | 0 | 24 runs: 12 in the plugin eval backend, then 12 slim ones |
| `eval.ts aggregate --allow-stub` | 0 | "24 runs, $0.00", a row for each suite on each model, no refused run |

The stand-in plays no session, so what its graders say means nothing.
