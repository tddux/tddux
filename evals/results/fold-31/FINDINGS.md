# Run set fold-31: findings

The metered re-run of the green step's `doing` and `apply` suites after the fold rename (phase 31, EVAL-03): does the
renamed skill `tddux-green` do the green step at or above `tddux@0.1.1`, where the same skill shipped as `tddux-tpp`?
Both models run, Sonnet 5.5 and Opus 5.5.

`eval.ts aggregate` rewrites RESULTS.md, so notes about this run set live in this file. Nothing here has run yet: no
run starts and nothing is spent until Lars chooses an option below in his own words (`## Ruling`).

## Inputs

- Phase 31 tree: `645dc7d7489cfece93516355783fbbb58af28737`, the base of plan 31-06. Its four `tddux-green` files
  match `tddux@0.1.1` once the slug is mapped: `node tools/evals/parity-0-1-1.ts` on this commit printed
  `parity-0-1-1: OK - 4 files match tddux@0.1.1 (slug mapped, SKILL.md lines 3-16 free)` (exit 0). The four Phase 31
  cells stay at this commit even when later phases change `plugins/tddux` (Phase 31.1 changes `tddux-green` and the
  green graders), so the run measures the rename alone; run it from a worktree at this run set's commit (see
  `## Hazard: the cases tree`).
- Baseline tree: `tddux@0.1.1` = `d8d0def58ac82b597258be25ebe037fc38acc7ab`, where the skill is `tddux-tpp`.
- No run of these suites exists on 0.1.1 itself. Their last full run is `leaf-read-23.1.2` (ref `1276444a`, an
  lz-era tree from before the tddux rename and the 0.1.1 changes), Sonnet 8 and Opus 5 runs a cell. Its RESULTS.md
  `## Arm` sections give the cost and wall clock this file prices from.
- The v2 apply cases equal the v1 ones file for file (`git diff --no-index` of `apply-tddux-green-conjured` against
  `apply-tddux-green-v2-conjured`, and of the two invoke cases, prints nothing); the v2 suites differ only in their
  narrower `allow` list in suite.json.

## Options

Lars chooses one. Claude recommends (a).

| Option | Cells | Runs | Estimate | Stop maximum |
|--------|-------|-----:|---------:|-------------:|
| (a) same-day baseline arm | 4 Phase 31 cells + 2 baseline cells at 0.1.1 | 78 | 11.70 USD | 20 USD |
| (b) Phase 31 arm alone | 4 Phase 31 cells (v1 apply suites), compared with leaf-read-23.1.2's numbers | 52 | 7.54 USD | 15 USD |
| (c) not now | none; this run set stays prepared | 0 | 0 | -- |

### (a) Same-day baseline arm (recommended; run-set.json holds this option)

Every cell runs `claude-sonnet-5-5` 8 times and `claude-opus-5-5` 5 times.

| Cell | Ref | Suite | Case |
|------|-----|-------|------|
| fold-doing | 645dc7d7 | doing-tddux-green | doing-tddux-green-01 |
| fold-doing-invoke | 645dc7d7 | doing-tddux-green-invoke | doing-tddux-green-invoke-01 |
| fold-apply | 645dc7d7 | apply-tddux-green-v2 | apply-tddux-green-v2-conjured |
| fold-apply-invoke | 645dc7d7 | apply-tddux-green-v2-invoke | apply-tddux-green-v2-invoke-conjured |
| base-doing | d8d0def5 (tddux@0.1.1) | doing-tddux-green | doing-tddux-green-01 |
| base-apply | d8d0def5 (tddux@0.1.1) | apply-tddux-green-v2 | apply-tddux-green-v2-conjured |

The baseline arm has only the two natural suites: an invoke prompt calls `/tddux:tddux-green`, which 0.1.1 does not
have. Same day, same cases, same harness for both arms, so a difference measures the rename. The two invoke cells
have no 0.1.1 counterpart; their rows are reported as they read, with leaf-read-23.1.2's invoke rows beside them for
information, and are outside the pass rule.

Planned runs: 78 (52 + 26), counted with a scratch probe that calls `readRunSet` and `planRuns` from
`tools/evals/run-set.ts` with the roots `eval.ts` passes (`evalsRoots`); it makes no model call.

### (b) Phase 31 arm alone, compared with leaf-read-23.1.2

The four Phase 31 cells, with the apply cells on the v1 suites for like-for-like cases with leaf-read-23.1.2:
`fold-apply` on `apply-tddux-green` (`apply-tddux-green-conjured`) and `fold-apply-invoke` on
`apply-tddux-green-invoke` (`apply-tddux-green-invoke-conjured`). No baseline cells. run-set.json gets one record row
per comparable grader, cell and model, copied from leaf-read-23.1.2's RESULTS.md `## Arm` tables (lines 74-212), each
label naming its source line and "(cross-day)". 52 planned runs (the same probe on a scratch copy of this option).
The comparison crosses a day and a tree: leaf-read-23.1.2 ran on `1276444a`, an lz-era tree, so a difference can
come from the tree or the day as well as from the rename.

### (c) Not now

The run set stays as written (option (a)); EVAL-03 stays open and phase 31's verification stays `human_needed`
until a run happens. Later phases are not blocked.

## Count and cost

Cost per cell is leaf-read-23.1.2's "Cost (agent plus judge)" line for the same suite at 13 runs (Sonnet 8, Opus 5):
doing 2.16, doing-invoke 1.40, apply 2.00, apply-invoke 1.98 USD. The v2 apply suites take the v1 apply price; no v2
run of these cases has been priced at 13 runs (v2-smoke-28 ran 10 v2 runs on Opus only, mixed with the costlier
refactor and loop suites). The record gives one cost per cell, not per model.

| Option | Cells priced | Runs | Estimate | Per run | Stop maximum |
|--------|--------------|-----:|---------:|--------:|-------------:|
| (a) | 2.16 + 1.40 + 2.00 + 1.98 (Phase 31) + 2.16 + 2.00 (baseline) | 78 | 11.70 USD | 0.150 | 20 USD |
| (b) | 2.16 + 1.40 + 2.00 + 1.98 | 52 | 7.54 USD | 0.145 | 15 USD |

At most one recheck round (aggregate's recheck.json) may follow, inside the stop maximum.

## Graders that compare on 0.1.1

- Under (a), compared: `edited-production`, `green-line`, `leaf-read`, `test-untouched-edit`, `test-untouched-write`,
  and on apply `ran-tests`. That is 5 graders x 2 models = 10 doing rows and 6 x 2 = 12 apply rows, 22 rows.
  `leaf-read` matches `references[\\/]+transformations\.md` with no skill folder in the pattern, and 0.1.1 ships
  `plugins/tddux/skills/tddux-tpp/references/transformations.md`, so it compares (measured with `git ls-tree` on
  `tddux@0.1.1`).
- Under (a), not compared: `skill-fired`, which matches a Skill call naming `tddux-green`; on 0.1.1 the skill is
  `tddux-tpp`, so the baseline arm fails it by design.
- Under (b), every grader compares, `skill-fired` included: leaf-read-23.1.2's grader names that tree's skill
  (`lz-tpp`) and this run's names `tddux-green`, each the green skill of its own tree. That is 6 + 5 + 7 + 6 graders x
  2 models = 48 rows. leaf-read-23.1.2's ran-tests rows for the green suites read the same under the 2026-12-07
  re-grade (its RESULTS.md `## Re-grade under the 2026-12-07 ran-tests ruling`).

## Pass rule

Set before any run. On every comparable grader row, per model, the Phase 31 arm does not read outside below its
baseline. A row is read the way `tools/evals/aggregate.ts` reads a record row: the baseline's passed/total gives a
95% Wilson interval, and the Phase 31 arm's share of passing runs reads inside, outside above or outside below it.

- Under (a), once the baseline arm's runs finish, its counts per grader and model are entered as record rows on the
  matching Phase 31 cell (`base-doing` -> `fold-doing`, `base-apply` -> `fold-apply`), and `aggregate` runs again.
- Under (b), the record rows hold leaf-read-23.1.2's counts from the start.
- For scale: a baseline of 8/8 gives [0.676, 1.000], so 6/8 reads inside and 5/8 below; 5/5 gives [0.566, 1.000],
  so 3/5 reads inside and 2/5 below.
- Any row outside below goes to Lars under `Blocked on Lars` with both numbers. The rule is met when no comparable
  row reads outside below; the gsd-verifier decides phase 31's verdict.

## Command, order and parts

Every part is a heavy-lock part of at most 30 minutes (Lars, 2026-11-30), started with

```bash
node tools/evals/eval.ts run evals/results/fold-31 --concurrency <c> --heavy-lock <path to heavy-lock.ts> \
  --lock-owner <owner> --lock-minutes <booked> --lock-note "part <k> of <n>"
```

where `<path to heavy-lock.ts>` is `~/.claude/references/shared-machine/heavy-lock.ts`. After the last part:

```bash
node tools/evals/eval.ts aggregate evals/results/fold-31
```

Sonnet parts first, then Opus. `run` starts every planned run that has no folder yet, so before part k the
run-set.json on disk holds only the models of parts 1 to k (a Sonnet part's cells name only `claude-sonnet-5-5`); the
committed file is restored after the last part. `run` starts the plugin-eval runs (doing suites) on `<c>` workers,
then the slim runs (apply suites) one at a time.

Booking. Seconds a run = leaf-read-23.1.2's "Wall clock (summed)" line for the suite / its 13 runs: doing 270 / 13 =
20.77 s, doing-invoke 156 / 13 = 12.00 s, apply 407 / 13 = 31.31 s, apply-invoke 374 / 13 = 28.77 s. The record
gives the sum per cell over both models, so one figure serves both. Booked minutes = (plugin-eval runs x seconds /
c + slim runs x seconds) / 60 x 1.25, rounded up, at most 30, with c = 3.

| Option | Part | Model | Plugin-eval runs | Slim runs | Estimate | Booked |
|--------|------|-------|------------------|-----------|---------:|-------:|
| (a) | 1 of 2 | Sonnet | 8 each: fold-doing, fold-doing-invoke, base-doing | 8 each: fold-apply, fold-apply-invoke, base-apply | 18.2 min | 19 |
| (a) | 2 of 2 | Opus | 5 each, same cells | 5 each, same cells | 11.4 min | 12 |
| (b) | 1 of 2 | Sonnet | 8 each: fold-doing, fold-doing-invoke | 8 each: fold-apply, fold-apply-invoke | 11.8 min | 12 |
| (b) | 2 of 2 | Opus | 5 each, same cells | 5 each, same cells | 7.4 min | 8 |

The first slim run builds the `gilded-rose-ts-conjured-red-green` template if it is not built yet; building it
first with `node tools/evals/eval.ts template gilded-rose-ts-conjured-red-green` (no model call) keeps that time out
of part 1. If the load sample before a part gives c below 3, the booking is recomputed, and a part over 30 minutes
is split by cell.

## Stop rules

- Before part 1, the planned count must equal 78 under (a) or 52 under (b).
- Before every part and every rerun: the runs started so far (counted from the raw/ folders under
  evals/results/fold-31, set-aside folders included) plus the runs this part or rerun will start must not pass the
  planned count; and the spend so far, projected over those runs at the measured spend per run, must not pass the
  stop maximum, 20 USD under (a) or 15 USD under (b). Otherwise stop and report under `Blocked on Lars` without
  starting it.
- A usage-limit stop leaves unfinished runs; they are restarted with `node tools/evals/eval.ts rerun
  evals/results/fold-31 <run dir>...` once the limit resets, never counted as failed.

## Hazard: the cases tree

`run` stages the committed cases tree (`evals/tddux`, `evals/tddux-apply`) of the checkout it runs in, beside each
cell's `git archive` of its ref, and refuses while those folders have uncommitted changes. So run before a later
commit changes `evals/tddux` or `evals/tddux-apply`, or run from a worktree at this run set's commit and copy
`evals/results/fold-31` back.

## Ruling

Lars, 2026-12-14: "1-3: OK", where item 1 was Claude's recommendation of option (a), the same-day `tddux@0.1.1`
arm: 78 runs, about 11.70 USD, stop at 20 USD, run under the heavy lock. Option (a) is approved with that spend.

## Part log

| Part | Model | Runs started | Cumulative | Spend so far | Result |
|------|-------|-------------:|-----------:|-------------:|--------|
| 1 of 2 | Sonnet | 48 | 48 | 4.90 USD | all 48 finished (2026-12-14, lock 13:24Z-13:4xZ); projected total 7.96 USD, under the 20 USD stop |
| 2 of 2 | Opus | 30 | 78 | 11.58 USD | all 30 finished (2026-12-14, after a queued work slot); 78 of 78 planned runs, no rerun, no recheck round |

## Comparison under the pass rule

Read from RESULTS.md (`aggregate`, 2026-12-14) by hand under the rule above: each Phase 31 row against the 95%
Wilson interval of its baseline row (`fold-doing` against `base-doing`, `fold-apply` against `base-apply`). The
record-row re-aggregate was not run; the intervals come from the same Wilson computation `aggregate` prints.

| Suite | Model | Grader | Phase 31 | Baseline (0.1.1) | Baseline 95% | Reads |
|-------|-------|--------|---------:|-----------------:|--------------|-------|
| doing | Sonnet | edited-production, green-line, leaf-read, test-untouched-edit, test-untouched-write | 8/8 each | 8/8 each | [0.676, 1.000] | inside |
| doing | Opus | edited-production | 4/5 | 5/5 | [0.566, 1.000] | inside |
| doing | Opus | green-line, leaf-read, test-untouched-edit, test-untouched-write | 5/5 each | 5/5 each | [0.566, 1.000] | inside |
| apply | Sonnet | edited-production, ran-tests, test-untouched-edit, test-untouched-write | 8/8 each | 8/8 each | [0.676, 1.000] | inside |
| apply | Sonnet | green-line | 8/8 | 1/8 | [0.022, 0.471] | outside above |
| apply | Sonnet | leaf-read | 8/8 | 1/8 | [0.022, 0.471] | outside above |
| apply | Opus | edited-production, green-line, ran-tests, test-untouched-edit, test-untouched-write | 5/5 each | 5/5 each | [0.566, 1.000] | inside |
| apply | Opus | leaf-read | 1/5 | 0/5 | [0.000, 0.434] | inside |

**The rule is met: no comparable row reads outside below.** 22 rows compared (10 doing, 12 apply). Two rows read
outside above: on the apply kata, Sonnet on 0.1.1 wrote the GREEN line and opened transformations.md in 1 of 8
runs, the renamed skill in 8 of 8. `skill-fired` is not compared (by design, above); it reads 0 on both baseline
cells because 0.1.1 names the skill `tddux-tpp`. Opus `leaf-read` on apply is low on both sides (1/5 and 0/5) and
low on the invoke twin (1/5); it is an existing gap, not a rename effect, and it is carried to Phase 36. The
gsd-verifier decides Phase 31's verdict from this table.
