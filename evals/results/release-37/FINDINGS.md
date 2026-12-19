# Run set release-37: findings

The metered re-run of the green step's `doing` and `apply` suites on the 0.2.0 release candidate (phase 37, EVAL-03):
does the release candidate do the green step at or above `tddux@0.1.1` on the renamed doing and apply suites? Both
models run, Sonnet 5.5 and Opus 5.5.

`eval.ts aggregate` rewrites RESULTS.md, so notes about this run set live in this file. Nothing here has run yet: no
run starts and nothing is spent until Lars chooses an option below in his own words (`## Ruling`).

## Inputs

- Release tree (REL): `9c253d50f097e836fbdf89112f8123ed83bc7dd7`, the last commit under `plugins/tddux`
  (`git log -1 --format=%H -- plugins/tddux`). It is the commit where plan 37-04's `tddux-coach` fix and its four
  agent reviews land (`Final plugin commit:` in `.planning/phases/37-release-docs/37-04-REVIEW-LOG.md`), so the
  shipped skill text is final for the phase there (D-12, D-13). `git diff --quiet REL HEAD -- plugins/tddux` exits 0 at
  BASE.
- Baseline tree: `tddux@0.1.1` = `d8d0def58ac82b597258be25ebe037fc38acc7ab`, where the green skill is `tddux-tpp`.
- BASE, the commit this run set was prepared on: `d55fa8954c0756d481a152d7d41ff5ebd8877255`.
- A cell pins only the plugin (`git archive <ref>:plugins/tddux`); every cell of one `run` is graded at the
  checkout's committed cases tree (`evals/tddux`, `evals/tddux-apply`); `assertOneCaseVersion` checks one arm at a
  time. So both arms run the same suites, graded at one cases tree, with no harness change.
- Grader probes on the current trees (37-RESEARCH.md, `readGrader` from `tools/evals/grade.ts`): the doing-01 and
  apply-v3 `green-line` graders reject the numbered GREEN line 0.1.1 writes and accept the move-name form the release
  writes, so `green-line` cannot compare; apply-v3 `ran-tests` accepts both `npx vitest run` and
  `npx --no vitest run`; apply-v3 `count-matches` reads the GREEN count in either form. `skill-fired` names
  `tddux-green`, which 0.1.1 lacks.
- The baseline arm has never run a v3 apply suite (post step, held-out spec) before this run set; the stub dry run
  below covers that path.
- A shipped-text change after REL, such as one from the milestone review round, is listed in the PR body from
  `git diff --stat REL HEAD -- plugins/tddux/skills plugins/tddux/references` and is not re-run without Lars's yes
  (UNRESOLVED-2's default).

## Options

Lars chooses one. Claude recommends (a').

| Option | Cells | Runs | Rerun allowance | Estimate | Stop | Rows under the pass rule |
|--------|-------|-----:|----------------:|---------:|-----:|--------------------------|
| (a') recommended | rel-doing, rel-apply at REL; base-doing, base-apply at tddux@0.1.1 | 52 | 9 | 11.33 USD | 20 USD | 24 (doing 4 x 2, apply 8 x 2), same day |
| (a) | (a') plus rel-doing-invoke, rel-apply-invoke at REL | 78 | 13 | 17.31 USD | 20 USD | 24; invoke rows reported, no 0.1.1 twin |
| (b) | rel-doing, rel-doing-invoke, rel-apply, rel-apply-invoke at REL; record rows from fold-31 | 52 | 9 | 13.58 USD | 20 USD | 16 (4 graders x 2 models x 2 suites), cross-day |
| not now | none | 0 | 0 | 0 | -- | -- |

Every cell runs `claude-sonnet-5-5` 8 times and `claude-opus-5-5` 5 times.

The comparison rule (c) of UNRESOLVED-1 (compare only graders whose meaning did not change between the two GREEN
forms) holds by construction under (a') and (a): both arms are graded by the same graders, and `green-line` and
`skill-fired` are left out. Under (b) it also removes `green-line` and `ran-tests` from the rule, since fold-31's
baseline rows were graded by the v2 apply graders.

### (a') Same-day 0.1.1 arm on the same suites, natural cells only (recommended; run-set.json holds this option)

| Cell | Ref | Suite | Case |
|------|-----|-------|------|
| rel-doing | 9c253d50 (REL) | doing-tddux-green | doing-tddux-green-01 |
| rel-apply | 9c253d50 (REL) | apply-tddux-green-v3 | apply-tddux-green-v3-conjured |
| base-doing | d8d0def5 (tddux@0.1.1) | doing-tddux-green | doing-tddux-green-01 |
| base-apply | d8d0def5 (tddux@0.1.1) | apply-tddux-green-v3 | apply-tddux-green-v3-conjured |

Same day, same cases tree, same harness for both arms, so a difference measures the plugin. It leaves out the invoke
cells: an invoke prompt calls `/tddux:tddux-green`, which 0.1.1 does not have, so they have no baseline twin.

### (a) (a') plus the two invoke cells on the release

The four (a') cells plus:

| Cell | Ref | Suite | Case |
|------|-----|-------|------|
| rel-doing-invoke | 9c253d50 (REL) | doing-tddux-green-invoke | doing-tddux-green-invoke-01 |
| rel-apply-invoke | 9c253d50 (REL) | apply-tddux-green-v3-invoke | apply-tddux-green-v3-invoke-conjured |

The invoke rows are reported as they read, outside the pass rule.

### (b) Release arm alone against fold-31's recorded 0.1.1 rows

The four release cells rel-doing, rel-doing-invoke, rel-apply and rel-apply-invoke, as in (a), and no baseline cells.
run-set.json gets one record row per grader `edited-production`, `leaf-read`, `test-untouched-edit` and
`test-untouched-write` and per model, for `rel-doing` from fold-31's base-doing rows and for `rel-apply` from its
base-apply rows, each label naming its fold-31 source and "(cross-day)". The comparison crosses a day and a cases
tree: fold-31's baseline ran on 2026-12-14 with the v2 apply suite and an older doing-01 grader set.

### Not now

The run set stays as written (option (a')); EVAL-03 stays open and phase 37's verification stays `human_needed`
until a run happens. Later phases are not blocked.

## Count and cost

Planned runs, counted with a scratch probe that calls `readRunSet` and `planRuns` from `tools/evals/run-set.ts` with
the roots `eval.ts` passes (`evalsRoots` from `tools/evals/cases.ts`); it makes no model call. The probe printed 52
for this run set (option (a')), 78 for a scratch copy of option (a), and 52 for a scratch copy of option (b) (its
record rows add no run).

Per-run cost (USD, agent plus judge, the mean of `costUsd + judgeCostUsd` over the source cells' result.json files):

| Cell | Sonnet | Opus | Source |
|------|-------:|-----:|--------|
| rel-doing | 0.1789 | 0.4057 | green-36 rs3 `doing-tddux-green-kinds` at 2c96c1aa, a proxy (assumption A1) |
| rel-apply | 0.1876 | 0.5288 | green-36 rs1 apply-v3 at 2c96c1aa |
| rel-doing-invoke | 0.1178 | 0.2560 | inferred: fold-31 fold-doing-invoke x the doing ratio, 1.40 Sonnet, 1.66 Opus (assumption A2) |
| rel-apply-invoke | 0.2068 | 0.4204 | green-36 rs1 apply-v3-invoke at 2c96c1aa |
| base-doing | 0.1182 | 0.2284 | fold-31 base-doing (0.1.1, doing-01) |
| base-apply | 0.0613 | 0.2297 | fold-31 base-apply (0.1.1, v2 conjured); the v3 post step adds no model cost (assumption A3) |

Cell prices at Sonnet 8 and Opus 5: rel-doing 3.46, rel-apply 4.14, rel-doing-invoke 2.22, rel-apply-invoke 3.76,
base-doing 2.09, base-apply 1.64 USD.

The rerun allowance is one sixth of the runs, rounded up, as in green-36; it covers refused, usage-limit-stopped and
model-mismatched runs only. The price with the full allowance takes the option's mean per-run cost:

| Option | Runs | Estimate | Per run | Rerun allowance | With full allowance | Stop |
|--------|-----:|---------:|--------:|----------------:|--------------------:|-----:|
| (a') | 52 | 11.33 USD | 0.218 | 9 | 13.29 USD | 20 USD |
| (a) | 78 | 17.31 USD | 0.222 | 13 | 20.20 USD | 20 USD |
| (b) | 52 | 13.58 USD | 0.261 | 9 | 15.93 USD | 20 USD |

Under (a) the full rerun allowance would pass the 20 USD stop, so the stop rule, not the allowance, bounds its reruns.

Assumptions on proxy prices (37-RESEARCH.md):

- A1: the release doing cell costs about the doing-kinds rate; if wrong, the price is off by up to about 30%, and
  (a') stays well under the stop.
- A2: the release doing-invoke cost scales by the doing ratio (no measured run at the current tree); only (a) and (b)
  are affected.
- A3: the 0.1.1 arm on the v3 suite costs what it cost on v2 (same prompt; the post step makes no model call); the
  stub dry run checks the path, not the price.

For comparison, RS1's Sonnet part in green-36 cost 1.7 times its price; that is why parts are re-priced after part 1.

## Graders that compare on 0.1.1

- Under (a') and (a), compared: doing `edited-production`, `leaf-read`, `test-untouched-edit`,
  `test-untouched-write`; apply those four plus `ran-tests`, `count-matches`, `held-out-passes`, `tests-unchanged`.
  That is 4 x 2 models = 8 doing rows and 8 x 2 = 16 apply rows, 24 rows (fold-31 compared 22).
- Under (a') and (a), not compared: `skill-fired`, which matches a Skill call naming `tddux-green`; 0.1.1 names the
  skill `tddux-tpp`, so the baseline arm fails it by design. `green-line`: the doing-01 and apply-v3 graders reject the
  numbered GREEN line 0.1.1 writes, so the baseline arm fails it by design too.
- Under (b), compared: the four doing graders and the four matching apply graders (`edited-production`, `leaf-read`,
  `test-untouched-edit`, `test-untouched-write`) against fold-31's base rows: 4 graders x 2 models x 2 suites = 16
  rows, cross-day. fold-31's base-apply ran the v2 suite, which has no `count-matches`, `held-out-passes` or
  `tests-unchanged`, and whose `ran-tests` rejects the release's `npx --no vitest run`.

## Pass rule

Set before any run (D-11). On every comparable grader row, per model, the release arm does not read outside below its
baseline. A row is read the way `tools/evals/aggregate.ts` reads a record row: the baseline's passed/total gives a
95% Wilson interval, and the release arm's share of passing runs reads inside, outside above or outside below it.

- Under (a') and (a), `rel-doing` is read against `base-doing` and `rel-apply` against `base-apply`, per grader and
  model, after the last part.
- Under (b), the record rows hold fold-31's base-doing and base-apply counts from the start.
- For scale: a baseline of 8/8 gives [0.676, 1.000], so 6/8 reads inside and 5/8 below; 5/5 gives [0.566, 1.000],
  so 3/5 reads inside and 2/5 below.
- The rule is met when no comparable row reads outside below. Any row outside below goes to Lars under
  `Blocked on Lars` with both numbers.
- Reported outside the rule: the release `green-line` rows and, under (a), the invoke rows. A release `green-line`
  row below 0.676 (Sonnet, 8 runs) or 0.566 (Opus, 5 runs), the lower bounds of fold-31's own-skill rows, is flagged
  to Lars.
- The gsd-verifier decides phase 37's verdict.

## Command, order and parts

Every part is a heavy-lock part of at most 30 minutes (Lars, 2026-11-30), started in the background with

```bash
node tools/evals/eval.ts run evals/results/release-37 --concurrency 3 \
  --heavy-lock ~/.claude/references/shared-machine/heavy-lock.ts --lock-owner phase-37 \
  --lock-minutes <booked> --lock-note "EVAL-03 part <k> of <n>"
```

then

```bash
node tools/evals/eval.ts aggregate evals/results/release-37
```

Sonnet part first, then Opus. `run` starts every planned run that has no folder yet, so during a part the
run-set.json on disk holds only the part's cells, narrowed to the part's model; its committed content is written back
with the Write tool after the part. `run` starts the plugin-eval runs (doing suites) on 3 workers, then the slim runs
(apply suites) one at a time. Build the template first with
`node tools/evals/eval.ts template gilded-rose-ts-conjured-red-green` (no model call), so no part spends its slot on
`npm ci`.

Booking. Booked minutes = (plugin-eval runs x seconds / 3 + slim runs x seconds) / 60 x 1.25, at most 30, with the
measured seconds per run from 37-RESEARCH.md: release doing 24.0 s Sonnet / 37.9 s Opus (green-36 rs3), release apply
52.7 / 79.2 (green-36 rs1 apply-v3), base doing 21.3 / 27.4 and base apply 17.5 / 35.2 (fold-31).

| Option | Part | Model | Plugin-eval runs | Slim runs | Estimate | Booked |
|--------|------|-------|------------------|-----------|---------:|-------:|
| (a') | 1 of 2 | Sonnet | 8 each: rel-doing, base-doing | 8 each: rel-apply, base-apply | 14.2 min | 20 |
| (a') | 2 of 2 | Opus | 5 each, same cells | 5 each, same cells | 14.2 min | 20 |

The booking is above the formula because RS1's part 1 in green-36 was booked 6 minutes and ran 10. Option (a)'s
Sonnet part computes to 28.9 minutes and is split by cell into two parts (the (a') cells, then the two invoke cells);
its Opus part and option (b)'s parts are booked by the same formula before they start, and a part over 30 minutes is
split by cell. If the load sample before a part gives fewer than 3 workers, the booking is recomputed.

## Stop rules

- Before part 1, the planned count equals the approved option's: 52 under (a'), 78 under (a), 52 under (b).
- Before every part and every rerun: the runs started so far (counted from the raw/ folders under
  evals/results/release-37, set-aside folders included) plus the runs this part or rerun will start must not pass the
  approved count plus its rerun allowance; and the spend so far, projected over those runs at the measured spend per
  run, must not pass 20 USD.
- After part 1, the remaining parts are re-priced from the measured spend per run.
- Otherwise stop and report under `Blocked on Lars` without starting it.
- A usage-limit stop leaves unfinished runs; they are restarted with `node tools/evals/eval.ts rerun
  evals/results/release-37 <run dir>...` once the limit resets, inside the allowance, never counted as failed.
- A case that `aggregate` lists in recheck.json gets its extra run count and price written here; it does not run
  under this approval.

## Hazard: the cases tree

`run` stages the committed cases tree (`evals/tddux`, `evals/tddux-apply`) of the checkout it runs in, beside each
cell's `git archive` of its ref, and refuses while those folders have uncommitted changes. So nothing under them
changes while this run set is in flight; a commit there between parts makes a second cases tree. Run in the main
checkout, since run folders are git-ignored and would leave with a removed worktree, and check
`git diff --quiet REL HEAD -- plugins/tddux` (exit 0) before each part, so the release cells still measure the shipped
text.

## Dry run

Ran 2026-12-19 22:03-22:05Z under a heavy-lock slot (owner phase-37-dry, waited for at place 1, released at the
end), in the scratch copy `D:/tmp/slim-claude-p/release-37-dry/release-37-dry/` whose run-set.json held the four
(a') cells, never in this folder. It ran from a worktree at BASE, so the cases tree was BASE's. Environment:
`_TDDUX_INTERNAL_EVAL_CLAUDE` and `_TDDUX_INTERNAL_EVAL_RUN_SLIM` set to `tools/evals/stubs.ts`,
`_TDDUX_INTERNAL_EVAL_STUB_DIR=D:/tmp/slim-claude-p/release-37-dry/stub`, and
`_TDDUX_INTERNAL_EVAL_PROJECTS_DIR=D:/tmp/slim-claude-p/release-37-dry/projects` (unset, the stub would write its
transcripts into `~/.claude/projects`). The template was built first.

| Step | Command | Exit | Result |
|------|---------|------|--------|
| 0 | `node tools/evals/eval.ts template gilded-rose-ts-conjured-red-green` | 0 | template already built |
| 1 | `node tools/evals/eval.ts run D:/tmp/slim-claude-p/release-37-dry/release-37-dry --concurrency 3 --heavy-lock ~/.claude/references/shared-machine/heavy-lock.ts --lock-owner phase-37-dry --lock-minutes 15 --lock-note "EVAL-03 stub dry run"` | 0 | 52 runs done (26 plugin-eval runs 3 at a time, then 26 slim runs), about 2 minutes, lock released |
| 2 | `node tools/evals/eval.ts aggregate D:/tmp/slim-claude-p/release-37-dry/release-37-dry --allow-stub` | 0 | RESULTS.md written, no `partial:` line |

Run-level result.json files per arm: rel-doing 13, rel-apply 13, base-doing 13, base-apply 13, total 52, the planned
count. Each names `tools/evals/stubs.ts` as its binary, and none has a nonzero `costUsd` (`rg -l` for one exits 1).
Each slim run also keeps the stub's own `--out` file as `raw/result.json` (26). No run wrote `raw/refused.txt`. The
post step wrote `raw/post.json` for every apply run: rel-apply 13, base-apply 13. The base-apply cells, the first run
of 0.1.1 on a v3 suite (post step and held-out spec), finished that path: each result records ref
`d8d0def58ac82b597258be25ebe037fc38acc7ab` and has its post record. The copy's RESULTS.md Spend line: "52 runs,
$0.00".

## Ruling

Lars, 2026-12-19T22:23Z (23:23 local), in reply to the checkpoint item "EVAL-03: which release re-run to buy", whose
recommendation read "(a'), 52 runs, about 11.33 USD, stop at 20 USD":

> Which EVAL-03 option to buy: OK

Claude's reading, per Lars's standing rule that "OK" to an item approves the recommendation it shows: option (a'),
the run set as committed (rel-doing, rel-apply at REL; base-doing, base-apply at tddux@0.1.1), 52 runs, rerun
allowance 9, estimate 11.33 USD, stop at 20 USD. No design change, so no second dry run.

Lars, 2026-12-19, during part 1 (about 23:40 local):

> Pre-approve all paid milestone runs as recommended

Claude's reading: part 2 and reruns inside the rerun allowance of 9 proceed without a further checkpoint, as long as
the stop rules above hold (no run past 52 plus 9, no projected spend past 20 USD); a stop rule that fires still
stops the run set and goes to Lars, since no recommendation covers spending past it.

## Part log

| Part | Model | Runs started | Cumulative | Spend so far | Result |
|------|-------|-------------:|-----------:|-------------:|--------|
| 1 (2026-12-19 22:25Z-22:40Z) | claude-sonnet-5-5 | 32 | 32 | 4.51 USD | 32 of 32 done, none refused or set aside, no reruns; estimate was 4.37 USD (ratio 1.03). Re-priced part 2 at that ratio: 5 x (0.4057 + 0.5288 + 0.2284 + 0.2297) x 1.03 = 7.18 USD, projected total 11.69 USD, under the 20 USD stop, so part 2 runs under Lars's pre-approval. |
| 2 (2026-12-19 22:41Z-22:54Z) | claude-opus-5-5 | 20 | 52 | 11.10 USD | 20 of 20 done, none refused or set aside, no reruns (allowance 9 unused); part 2 6.58 USD against the re-priced 7.18 USD. Committed run-set.json restored (both models), aggregate over all 52 runs. |

## Comparison under the pass rule

From `RESULTS.md` after part 2 (52 runs). Baseline interval is the 95% Wilson interval of the 0.1.1 arm; the release
share reads inside, above or below it.

| Suite | Model | Grader | 0.1.1 | Interval | REL | Reads |
|---|---|---|---|---|---|---|
| doing | Sonnet | edited-production | 8/8 | [0.676, 1.000] | 8/8 | inside |
| doing | Sonnet | leaf-read | 8/8 | [0.676, 1.000] | 8/8 | inside |
| doing | Sonnet | test-untouched-edit | 8/8 | [0.676, 1.000] | 8/8 | inside |
| doing | Sonnet | test-untouched-write | 8/8 | [0.676, 1.000] | 8/8 | inside |
| doing | Opus | edited-production | 5/5 | [0.566, 1.000] | 5/5 | inside |
| doing | Opus | leaf-read | 5/5 | [0.566, 1.000] | 5/5 | inside |
| doing | Opus | test-untouched-edit | 5/5 | [0.566, 1.000] | 5/5 | inside |
| doing | Opus | test-untouched-write | 5/5 | [0.566, 1.000] | 5/5 | inside |
| apply | Sonnet | edited-production | 8/8 | [0.676, 1.000] | 7/8 | inside |
| apply | Sonnet | leaf-read | 3/8 | [0.137, 0.694] | 8/8 | above |
| apply | Sonnet | test-untouched-edit | 8/8 | [0.676, 1.000] | 8/8 | inside |
| apply | Sonnet | test-untouched-write | 8/8 | [0.676, 1.000] | 8/8 | inside |
| apply | Sonnet | ran-tests | 8/8 | [0.676, 1.000] | 8/8 | inside |
| apply | Sonnet | count-matches | 3/8 | [0.137, 0.694] | 7/8 | above |
| apply | Sonnet | held-out-passes | 8/8 | [0.676, 1.000] | 7/8 | inside |
| apply | Sonnet | tests-unchanged | 8/8 | [0.676, 1.000] | 8/8 | inside |
| apply | Opus | edited-production | 5/5 | [0.566, 1.000] | 5/5 | inside |
| apply | Opus | leaf-read | 4/5 | [0.376, 0.964] | 3/5 | inside |
| apply | Opus | test-untouched-edit | 5/5 | [0.566, 1.000] | 5/5 | inside |
| apply | Opus | test-untouched-write | 5/5 | [0.566, 1.000] | 5/5 | inside |
| apply | Opus | ran-tests | 5/5 | [0.566, 1.000] | 5/5 | inside |
| apply | Opus | count-matches | 5/5 | [0.566, 1.000] | 4/5 | inside |
| apply | Opus | held-out-passes | 5/5 | [0.566, 1.000] | 5/5 | inside |
| apply | Opus | tests-unchanged | 5/5 | [0.566, 1.000] | 5/5 | inside |

Result: no comparable row reads outside below, so the pass rule is met. Two rows read above (Sonnet apply
`leaf-read` and `count-matches`). Reported outside the rule, the release `green-line` rows: doing Sonnet 8/8, Opus
5/5; apply Sonnet 7/8, Opus 5/5; none is below the flag bounds (0.676 Sonnet, 0.566 Opus), so nothing is flagged.

Caveat found by the milestone review after the rule was set (round 1, G4 F1): `count-matches` counts as a substance
grader but passes only when the reply carries the house GREEN line with its count, so its rows mix reporting with
substance. The Sonnet `count-matches` row reading above may owe part of its lift to the release's GREEN line. The
rule's verdict does not depend on it: with that row left out, no row reads below either. The grader is fixed after
this run set (review unit B).

The single Sonnet apply run that failed `edited-production`, `count-matches`, `held-out-passes` and `green-line`
together (run 7 in the part 1 undo table, whose hashes match the start) undid its change and stopped; one in eight
reads inside the 0.1.1 interval (graders checked in its `result.json`). The undo table's five 0.1.1 Sonnet
"mismatch" rows are runs whose reply lacks the release GREEN form, which 0.1.1 does not write, and that kept their
change; all eight pass `held-out-passes`, so they are not failed undos.
