# Run set split-29: findings

The routing measurement of the split spike (phase 29). Each arm is one plugin tree: `baseline` (the shipped skills,
tddux-tpp owns the green step), `green-consults-tpp` (a new tddux-green owns the green step and loads tddux-tpp for the
transformation), `full-fold` (tddux-green replaces tddux-tpp) and `tpp-consult-only` (green-consults-tpp with tddux-tpp
off the `/` menu). Every arm runs the same 34 asks: 19 plain (2 generic, 2 TPP-named, 11 green kinds, 4 near-miss)
and 15 scaffolded twins, from `routing-green-<arm>` and `routing-green-<arm>-ws`.

`eval.ts aggregate` rewrites RESULTS.md and `first-skill.ts --write` writes FIRST-SKILL.md, so notes about this run
set live in this file.

## Approvals

All from Lars, verbatim, all 2026-12-13 (29-AFK-LOG.md and 29-CONTEXT.md "Settled after discussion"):

- 11:18Z: "Approve paid run but ensure that it is as resumable as possible in case it hits a usage limit"
- 13:38Z: "Will we do a 5 Sonnet, 3 Opus run per eval? When a skill works on Sonnet, it usually works on Opus. Issues
  needs to be addressed on Sonnet first."
- 13:39Z: "3 Sonnet, 3 Opus as originally planned sound reasonable, then expanding to 5 Sonnet runs if issues are
  detected."
- 13:41Z: "Defer tpp-consult-only until after other variants and baseline with comparison and judgement"
- "Use /lars-review-agent-instructions where applicable": the D-05 review of the variant descriptions and the cases
  (29-INSTRUCTION-REVIEW.md, rows R1-R19) ran before this run set was pinned.

So: every case runs 3 times on Sonnet 5.5 and 3 times on Opus 5.5; a Sonnet case with an issue grows to 5 runs;
Sonnet runs first and is read before any Opus run; stage 1 runs baseline, green-consults-tpp and full-fold; stage 2
(tpp-consult-only) runs only after the stage 1 comparison and Claude's recommendation. The approval names no USD cap;
the count and cost below, and the stop rules, bound what the paid plans may start.

## Run set

run-set.json holds the stage 1 cells in part order, each `{"claude-sonnet-5-5": 3, "claude-opus-5-5": 3}`:

| Cell | Ref | Suites | Cases |
|------|-----|--------|-------|
| baseline | `81fb44f3082c65104c92b7ee152db8ae93bc7444` (plugin tree equal to the milestone branch's: the shipped skills of beda28fc plus the icon) | routing-green-baseline, -ws | 19 + 15 |
| green-consults-tpp | `ddd64b6bb658d13e1f2f6c66a9e21d9efaad7fa1` (spike/v0.1.2-green-consults-tpp) | routing-green-green-consults-tpp, -ws | 19 + 15 |
| full-fold | `3ef259448674792a86c6fb6f9d91157402d3042e` (spike/v0.1.2-full-fold) | routing-green-full-fold, -ws | 19 + 15 |

`node tools/evals/variants.ts evals/results/split-29` checks each variant ref against its branch tip and the baseline
tree against HEAD's. `node tools/evals/first-skill.ts evals/results/split-29` prints `planned runs: 612`.

## Metric

The headline is `tools/evals/first-skill.ts`, read from the CLI's own trace (`raw/trace-with.jsonl`): each run is
graded by its first Skill call (D-10). It passes when that call names the case's `owner-<skill>` tag, is `none` with no
Skill call, is `via-green` for a tpp-consult-only TPP-named run that loads tddux-green and then tddux-tpp (D-08,
review R4), and fails otherwise. Every later Skill call is recorded in order and is no pass condition. Pass@k (at
least one of a case's k planned runs passes) and Pass^k (all k pass) are fractions n/cases per arm x model, overall
and per group (generic, TPP-named, kind and near-miss over plain cases, twin over the -ws cases), with k = 3, or 5 on
an expanded Sonnet case. A case with an unfinished or stale run is left out and listed until it is rerun. GK-12 and
GK-16 are shown per case (Claude's call Q4).

Near-miss cases (review R5, R19) read two things apart. An owner near-miss case (next test, clean-up, explain)
carries `owner-<sibling>` and `avoid-<arm green owner>`: the owner result says whether the sibling skill fired first,
and the avoid result says whether the green owner claimed an ask that is not its own. R5 (does a green description
claim too much) is read from the avoid result, reported as the `near-miss avoid` rate. The bug-fix near-miss case
carries only `avoid-<arm green owner>`, so its headline is the avoid result: any first skill but the green owner
passes, none included.

The plugin-eval graders in RESULTS.md are secondary signals, never the headline: `skill-fired` passes on any call to
the owner, not only the first (review R9), and a `sibling-quiet-*` grader fails on any call to that skill. On the
bug-fix near-miss case the only grader is `sibling-quiet-<green owner>`, so a correct red-first run whose loop then
loads the green owner fails it (review R17); first-skill.ts's avoid result decides that case.

## Count and cost

Runs per arm and model: 34 cases x 3 = 102. Cost per run is the agent plus judge cost (`costUsd + judgeCostUsd`),
from two sources:

- Per model, the local baseline-22.1 trigger results (git-ignored run folders, recomputed for this file): Sonnet 5.5
  mean 0.0544 USD (the average of the trigger-lz-tpp, -red and -refactor suite means, 50 runs each), max 0.1265;
  Opus 5.5 mean 0.1167 (30 runs each), max 0.2260.
- Cross-check, the committed evals/results/rename-23.2/RESULTS.md, which gives only a blended cost per arm (5 Sonnet
  and 3 Opus runs a case): 0.083 (routing) to 0.138 (ws-refactor) USD a run. At 3 and 3 the per-model means above
  blend to 0.0856, inside that range; scaffolded twins ran about 6 percent above their plain suite there.

Each range runs from runs x the mean to runs x the max, rounded up to whole USD per model; the total is the sum,
rounded up.

| Stage | What | Runs | Sonnet runs | Opus runs | Sonnet USD | Opus USD | Total USD |
|-------|------|------|-------------|-----------|------------|----------|-----------|
| 1 | base (3 arms x 34 x (3 + 3)) | 612 | 306 | 306 | 17-39 | 36-70 | 53-108 |
| 1 | with Sonnet expansion to 5 on every case | 816 | 510 | 306 | 28-65 | 36-70 | 64-134 |
| 1 | worst case: expansion plus both allowed fix re-runs | 1156 | 850 | 306 | 47-108 | 36-70 | 82-177 |
| 2 | base (tpp-consult-only, 34 x (3 + 3)) | 204 | 102 | 102 | 6-13 | 12-24 | 18-36 |
| 2 | with Sonnet expansion to 5 on every case | 272 | 170 | 102 | 10-22 | 12-24 | 22-45 |
| 2 | worst case: expansion plus the allowed fix re-run | 442 | 340 | 102 | 19-44 | 12-24 | 31-67 |

Fix re-run line: a Sonnet description fix re-runs every Sonnet run of the fixed arm on the new SHA, at most 170
Sonnet runs per fixed arm (34 cases x 5), 10-22 USD each; at most one fix round per arm per stage. The baseline arm
is never fixed, so stage 1 can fix at most two arms (green-consults-tpp, full-fold: +340) and stage 2 one (+170). A
fix goes through the D-05 review before it re-runs, and Opus runs only on the final SHA, so a fix adds no Opus run.
The whole run, both stages at their worst case, is at most 1598 runs and 244 USD (113 at the means).

## Order and parts

1. All Sonnet parts of a stage first: the base runs (k = 1 to 3), one part per arm, then the expansion runs.
2. Read them with `node tools/evals/first-skill.ts evals/results/split-29`, then `--expand claude-sonnet-5-5`.
3. The Sonnet readout and fix gate: a routing defect fixed by description goes through the D-05 review, the arm's
   ref moves to the new SHA, and its Sonnet runs re-run (the fix re-run line above).
4. Then the Opus parts, one per arm.

Every part is a heavy-lock part of at most 30 minutes (Lars, 2026-11-30), started with `node tools/evals/eval.ts run
evals/results/split-29 --concurrency <c> --heavy-lock <path to heavy-lock.ts> --lock-owner <owner> --lock-minutes
<booked> --lock-note "part <k> of <n>"`. Booked minutes = runs x seconds a run per worker / c / 60 x 1.25, rounded up,
at most 30, with the rename-23.2 rates: 20 s a run per worker unscaffolded, 26 s scaffolded. One arm on one model is
57 plain and 45 scaffolded runs: (57 x 20 + 45 x 26) / 3 / 60 x 1.25 = 16.0, booked 17 minutes at c = 3. Expansion
runs of more than one arm are split so a part stays at or under 30 minutes. If the load sample before a part gives c
below 3, the booking is recomputed and a part over 30 minutes is split.

`run` starts every planned run that has no folder yet, so before part k the run-set.json on disk holds only the cells
and models of parts 1 to k (a Sonnet part's cell names only `claude-sonnet-5-5`); the committed file is restored after
the last part. `aggregate` and `crosscheck` run once, after the last paid part of the last stage, so RESULTS.md and
recheck.json are written once (Pitfall 3).

## Expansion rule

A Sonnet case whose three base runs are finished and not all pass gets runs 4 and 5, through recheck.json written by
`first-skill.ts --expand claude-sonnet-5-5` (merged with the keys it already holds, each count at most 5), never by
`aggregate`. Opus never expands (`--expand` refuses any other model). A case with an unfinished or stale base run is
not expanded until it is rerun. Expansion follows a non-pass only, so Pass@5 and Pass@3 cases are reported apart,
never pooled as one rate.

## Stop rules for the paid plans

- Before part 1, the planned count must equal 612 (stage 1) or 612 + 204 = 816 (stage 2, once the tpp-consult-only
  cell is appended). After expansion it must not pass the written expansion maximum: 816 (stage 1) or 816 + 272 =
  1088 (stage 2, the stage 1 runs included).
- Before every paid part and every rerun, and before `rerun` sets anything aside: runs started so far in the stage
  (the part log's cumulative column, cross-checked by counting raw/ folders under evals/results/split-29, set-aside
  folders included) plus the runs this part or rerun will start (plus, for a fix re-run, two more Sonnet runs for
  every case of that arm not yet expanded) must not pass the stage's worst case, 1156 (stage 1) or 442 (stage 2); and
  the spend so far, projected over those runs at the measured spend per run, must not pass the stage's worst-case
  maximum, 177 USD (stage 1) or 67 USD (stage 2). Otherwise stop and report under `Blocked on Lars` without starting
  it.
- A usage-limit stop leaves unfinished runs (first-skill.ts lists them as `limit`); they are restarted with `rerun`
  once the limit resets, never counted as failed.

## Dry run

Ran 2026-12-13 16:14-16:17Z under a heavy-lock slot, in the scratch copy `D:/tmp/split-29/split-29-dry/` (all four
arms, the tpp-consult-only cell included), never in this folder. Environment: `_TDDUX_INTERNAL_EVAL_CLAUDE` set to
`tools/evals/stubs.ts`, `_TDDUX_INTERNAL_EVAL_STUB_DIR=D:/tmp/split-29/dry-stub`.

| Step | Command | Exit | Result |
|------|---------|------|--------|
| 1 | `node tools/evals/eval.ts run D:/tmp/split-29/split-29-dry --concurrency 3` | 0 | 816 runs in 110 s; argv.jsonl 816 lines |
| 2 | `node tools/evals/first-skill.ts D:/tmp/split-29/split-29-dry --allow-stub` | 0 | planned 816, finished 816, unfinished 0, stale 0, stub results 816 |
| 3 | the same with `--expand claude-sonnet-5-5` | 0 | expanded: 132 cases |
| 4 | step 1 again | 0 | 264 new runs in 37 s; argv.jsonl 1080 lines |
| 5 | step 2 again | 0 | planned 1080, finished 1080, unfinished 0, stale 0 |
| 6 | `node tools/evals/eval.ts aggregate D:/tmp/split-29/split-29-dry --allow-stub` | 0 | |

Every one of the 1080 result.json files names `tools/evals/stubs.ts` as its binary, and none has a nonzero
`costUsd`: no paid call. The expansion added 264 runs, not 4 x 34 x 2 = 272: on the stubs no run makes a Skill call,
so the 4 bug-fix near-miss cases (avoid tag only) pass and do not expand, as designed. This folder held only
run-set.json and FINDINGS.md throughout.

## Part log

Times UTC. Runs started counts raw/ folders under this run set, set-aside folders included. Spend is costUsd plus
judgeCostUsd summed over result.json files.

| Part | Arms | Model | c | Booked | Start | End | Started | Cumulative | Done | Unfinished | Spend so far |
|------|------|-------|---|--------|-------|-----|---------|------------|------|------------|--------------|
| S1 | baseline, green-consults-tpp | Sonnet 5.5 | 4 | 25 | 16:31 | 16:46 | 204 | 204 | 204 | 0 | 11.42 USD (baseline 6.17, mean 0.0605, max 0.0984; green-consults-tpp 5.24, mean 0.0514, max 0.0910) |

| S2 | full-fold | Sonnet 5.5 | 4 | 13 | 17:50 | 17:51 | 26 | 230 | 23 | 79 (3 limit-stopped, 76 not started) | 13.06 USD |
| S2b | full-fold (resume) | Sonnet 5.5 | 4 | 10 | 19:10 | 19:15 | 76 | 306 | 76 | 3 (the limit-stopped runs) | 18.59 USD (full-fold 7.18 over 99 runs, mean 0.0725, max 0.0933) |
| R12 | 3 limit-stopped + 9 reworded GK-03 | Sonnet 5.5 | 4 | none | 19:42 | 19:43 | 12 | 318 | 12 | 0 | 19.34 USD (18.69 counted + 0.65 in set-aside-1) |

Part R12 notes: `eval.ts rerun` refuses a run with a result, so the 9 old-wording GK-03 runs and the 3 limit-stopped
runs were moved to `set-aside-1/` with the harness's `setAside`, and one `run` started all 12. It ran without the heavy
lock under Lars's exception (2026-12-13: "If you need less than 5 minutes, your runs are non-timing-sensitive, and
Claude Thermos' current lock is non-timing-sensitive, I will grant you permission to run now without the lock as an
exception"), through a no-op `--heavy-lock` script; it took 54 s. first-skill.ts counts only runs in place, so its
spend line leaves out set-aside runs; the spend column here adds them.

Expansion: `first-skill.ts --expand claude-sonnet-5-5` expanded 27 cases (baseline 18, green-consults-tpp 5,
full-fold 4), 54 runs; planned 360 <= 816. Stop rule before it: 318 + 54 = 372 <= 1156 runs; 19.34 + 54 x 0.0984 =
24.7 <= 177 USD.

Part S2 notes: the 5-hour usage limit stopped S2 a minute after it started ("resets 10pm (Europe/Copenhagen)"); the 3
runs in flight left raw/refused.txt and no result. S2b started the 76 runs never started; the 3 limit-stopped runs go
through `eval.ts rerun` in their own 3-minute slot. Stop rule before S2b: 230 + 79 = 309 <= 1156 runs; 13.06 + 79 x
0.0984 = 20.8 <= 177 USD. Load before S2b: 0 cores busy, 12.7 GB free.

GK-03 reworded (8c372b1a, Lars 2026-12-13 "OK"): the plain ask "red test for `isValidPin`. ..." also read as a request
to write a red test, and fired tddux-red first on 3 of 3 runs in baseline and in green-consults-tpp. It now reads "the
test for `isValidPin` is red. ...". The 9 plain GK-03 Sonnet runs (3 arms x 3) ran on the old wording; they are rerun
on the new one with the expansion runs, and their old results are set aside, not counted.

Part S1 notes: c = 4 from a load sample before queuing (0.5 of 12 cores busy, 9.0 GB free); one minute in, 4.4
cores busy and 7.0 GB free (about 0.5 GB a worker, system free memory, so rough). 204 runs took 15 minutes against
24 booked. Every finished run's session model is claude-sonnet-5-5. Stop rule before S2: 204 + 102 = 306 <= 1156
runs; 11.42 + 102 x 0.0984 = 21.5 <= 177 USD.

| SX | expansion, all three arms (27 cases to k = 5) | Sonnet 5.5 | 4 | 7 | 20:20 | 20:24 | 54 | 372 | 54 | 0 | 22.00 USD (21.35 counted + 0.65 set aside) |
| O1 | baseline, green-consults-tpp | Opus 5.5 | 4 | 25 | 21:14 | 21:33 | 204 | 580 | 204 | 0 | 48.87 USD (Opus: baseline 15.21, mean 0.1491, max 0.1853; green-consults-tpp 11.66, mean 0.1144, max 0.1913) |
| O2 | full-fold | Opus 5.5 | 4 | 13 | 22:05 | 22:14 | 102 | 682 | 102 | 0 | 64.16 USD (full-fold Opus 15.29, mean 0.1499, max 0.1957) |

Stage 1 spend: 64.16 USD over 682 started runs (666 planned and counted, 16 set aside), against 53-108 USD written for
the stage 1 base and 64-134 USD with Sonnet expansion; inside the expansion range and far under the 177 USD maximum.
The committed run-set.json was on disk for O2 (`git diff --quiet` clean), so nothing needed restoring.

Part O1 notes: a first O1 attempt (20:47Z) acquired the lock and was stopped at once by the usage limit: 4 runs
limit-stopped, none finished; they went to `set-aside-2/` with `setAside` and restarted with the rest. 204 Opus runs
took 19 minutes at c = 4. Stop rule before O2: 580 + 102 = 682 <= 1156 runs; 48.87 + 102 x 0.2260 = 71.9 <= 177 USD.

## Stage 1 Sonnet readout

From `first-skill.ts` (FIRST-SKILL.md holds the full per-run table) after the expansion: 360 planned Sonnet 5.5 runs,
all finished, none stale; GK-03 on its reworded ask (8c372b1a). k is 3, or 5 on the 27 expanded cases, so Pass@k and
Pass^k mix k = 3 and k = 5 cases; the expanded cases are listed in FIRST-SKILL.md.

| Arm | Runs | Pass | None | Fail | Pass@k | Pass^k | Near-miss avoid |
|-----|------|------|------|------|--------|--------|-----------------|
| baseline | 138 | 73 | 65 | 0 | 26/34 | 16/34 | 4/4 |
| green-consults-tpp | 112 | 93 | 19 | 0 | 33/34 | 29/34 | 4/4 |
| full-fold | 110 | 95 | 15 | 0 | 32/34 | 30/34 | 4/4 |

Pass fraction of finished runs per group (the defect rule's measure):

| Group | baseline | green-consults-tpp | full-fold |
|-------|----------|--------------------|-----------|
| generic | 6/8 = 0.750 | 6/6 = 1.000 | 6/6 = 1.000 |
| tpp-named | 6/6 = 1.000 | 6/6 = 1.000 | 6/6 = 1.000 |
| kind | 28/45 = 0.622 | 31/35 = 0.886 | 30/35 = 0.857 |
| near-miss | 10/14 = 0.714 | 10/14 = 0.714 | 9/14 = 0.643 |
| twin | 23/65 = 0.354 | 40/51 = 0.784 | 44/49 = 0.898 |

What the misses are: no run in any arm loaded a wrong skill first; every miss is a run that loaded no skill (`none`).
Baseline's misses spread over 6 kind and 10 twin cases (tddux-tpp's description does not pull Sonnet in on most
green asks); the two variants keep misses on a few cases only: GK-16 (kind: baseline 0/5, green-consults-tpp 1/5,
full-fold 0/5; its twin passes 3/3 in full-fold), GK-08's twin (baseline 0/5, green-consults-tpp 0/5, full-fold 1/5),
GK-14's twin in green-consults-tpp (1/5), and the clean-up near-miss in every arm (tddux-refactor first in 1 of 5
runs in each; the rest load no skill). The green owner never came first on a near-miss ask (avoid 14/14 runs per arm).

GK-12 (ruled green-first, review R10): baseline 1/5 and 3/5 (plain, twin), green-consults-tpp 3/3 and 3/3, full-fold
3/3 and 3/3. GK-16: baseline 0/5 and 0/5, green-consults-tpp 1/5 and 3/5, full-fold 0/5 and 3/3.

Defect candidates (a variant group below the baseline arm's fraction on the same group, or below 2/3): one, full-fold
near-miss (0.643). Its misses are all on the clean-up ask and all `none`: no sibling fired, the clean-up owner
(tddux-refactor) is byte-identical in every arm, and the same case misses 4 of 5 in baseline and green-consults-tpp.
It is not a routing defect of the full-fold descriptions, so no description fix is drafted (29-SONNET-FIXES.md).

No Sonnet fixes applied in stage 1: Opus runs on the refs already in run-set.json.

## Stage 2 cell

Appended to run-set.json only if stage 2 runs:

```json
{
  "arm": "tpp-consult-only",
  "ref": "8cc3b6bf754ab896fefb296a26449ab93f30b27a",
  "models": { "claude-sonnet-5-5": 3, "claude-opus-5-5": 3 },
  "suites": [{ "suite": "routing-green-tpp-consult-only" }, { "suite": "routing-green-tpp-consult-only-ws" }]
}
```

Review R6 is settled before stage 2: if the model-facing skill listing of tpp-consult-only equals green-consults-tpp's,
the stage 2 call records the arm as a duplicate rather than paying for it.

R6 measured (2026-12-13, five single-turn Sonnet 5.5 probes in D:/tmp/split-29/r6-probe, 0.11 USD, outside this run
set): `git diff ddd64b6b 8cc3b6bf -- plugins/tddux` is the one line `user-invocable: false` in tddux-tpp's SKILL.md.
Under tpp-consult-only, system/init's `skills` and `slash_commands` both leave tddux-tpp out, but the model, asked
without tools, lists tddux:tddux-tpp among its Skill tool's skills under both arms and copies a character-identical
1170-character entry for it. The model-facing listing is equal, so the arm routes as green-consults-tpp does. The
init `skills` field is not the model's list.

## Stage 2

Stage 2 (tpp-consult-only) skipped: review R6 above measured that the arm gives the model a character-identical skill
listing to green-consults-tpp, so its runs would re-sample green-consults-tpp at 18-67 USD. The plan's default rule
(run unless full-fold leads on Pass^k on both models) would have run it, since full-fold ties green-consults-tpp on
Opus at 34/34 (Claude's reading of Lars's 'with comparison and judgement', 29-AFK-LOG.md 2026-12-13T22:20Z).
SPLIT-01's comparison covers two of its three variants (green-consults-tpp and full-fold, against the baseline); Lars's
ruling in plan 07 must cover that. The cell above stays ready to append if Lars wants the arm measured.

## Results

Arms run: baseline, green-consults-tpp and full-fold, each on Sonnet 5.5 and Opus 5.5; tpp-consult-only did not run
(Stage 2). Planned 666 runs (612 base plus 54 Sonnet expansion runs on 27 cases), finished 666, unfinished 0, stale 0
(`first-skill.ts`). Each result's model is the CLI's own: RESULTS.md lists only the requested model as the model that
ran in every cell. The headline metric is FIRST-SKILL.md (D-10); RESULTS.md holds aggregate's grader counts
(secondary). aggregate first refused the run set because the GK-03 rewording (8c372b1a) changed the cases tree every
later run records; the two trees differ only in the four GK-03 `prompt.md` files and every old-wording GK-03 run is in
`set-aside-1/`, so 4debdc00 made aggregate compare each case's own folder across trees, and it then ran once.

crosscheck (once, beside aggregate's first, refused attempt; crosscheck does not use aggregate): 2514 agree, 0
disagree, 0 unchecked; exit 0.

Spend from the result files, agent plus judge:

| Arm | Sonnet 5.5 | Opus 5.5 |
|-----|------------|----------|
| baseline | 138 runs, 8.00 USD | 102 runs, 15.21 USD |
| green-consults-tpp | 112 runs, 5.58 USD | 102 runs, 11.66 USD |
| full-fold | 110 runs, 7.77 USD | 102 runs, 15.29 USD |
| set aside | 9 runs, 0.65 USD (old GK-03 wording) | 0 USD (4 limit-stopped runs, no result) |

Stage 1 total 64.16 USD, against 53-108 USD written for the base runs, 64-134 USD with Sonnet expansion, and the 177 USD
stop maximum; stage 2 spent nothing. Review R6's probes (0.11 USD) ran outside this run set.
