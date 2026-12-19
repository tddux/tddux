# Run set green-36: findings

The metered runs of Phase 36 (green evals, EVAL-01 and EVAL-02): six run sets that grade the green step
(`tddux-green`) on Sonnet 5.5 and Opus 5.5 at 3 runs a case. They run one at a time in cap order, each after its own
stub dry run and Lars's own yes on its exact run count and price.

`eval.ts aggregate` rewrites RESULTS.md, so notes about this run set live in this file. The committed run-set.json
holds only the run sets Lars has approved so far; it starts with `rs1`.

## Inputs

- BASE: `2c96c1aa95384120d82c88c011258c7bcf6b3030`, the merge of plans 36-01 to 36-06. Every cell uses it as `ref`;
  `plugins/tddux` is unchanged since Phase 35, so one ref serves every run set.
- Spend: Lars, 2026-12-15: "1: OK", approving Claude's recommendation of a 60 USD cap for the phase, a hard stop.
- EVAL-03 is not approved: no run of `apply-tddux-tpp`, its `-v2` forms or a renamed TPP rerun.
- Prices per run come from `.planning/phases/36-green-evals/36-RESEARCH.md` Q7 (measured `result.json` costs of
  fold-31, split-29, red01-28, baseline-22.1 and v2-smoke-28). Once a run set has run, the next ones are re-priced
  from its measured spend per run.

## Run sets and prices

Runs are cases x 2 models x 3. The rerun allowance is one run per case, for refused, usage-limit-stopped or
model-mismatched runs; a rerun counts toward the cap. The stop maximum is the price x (runs + allowance) / runs.

| Run set | Arm | Suites | Cases | Runs | Price USD | Rerun allowance | Stop maximum USD |
|---------|-----|--------|------:|-----:|----------:|----------------:|-----------------:|
| RS1 | rs1 | apply-tddux-green-v3, apply-tddux-green-v3-invoke, apply-tddux-green-prior-red-v3 | 3 | 18 | 3.06 | 3 | 3.57 |
| RS2 | rs2 | apply-tddux-green-importer, apply-tddux-green-srvx-checks, apply-tddux-green-caller | 3 | 18 | 5.43 | 3 | 6.34 |
| RS3 | rs3 | doing-tddux-green-kinds | 11 | 66 | 12.28 | 11 | 14.33 |
| RS3b | rs3b | doing-tddux-green-held-out | 4 | 24 | 4.50 | 4 | 5.25 |
| RS4 | rs4 | routing-tddux-green-kinds | 11 | 66 | 6.57 | 11 | 7.67 |
| RS5 | rs5 | apply-tddux-green-not-open, apply-loop-prep, apply-loop-spent-budget, apply-tddux-green-command-source | 7 | 42 | 10.82 | 7 | 12.62 |
| All | | | 39 | 234 | 42.66 | 39 | 49.78 |

The R3 apply cells (RS1, RS2, RS5) are with-skill only; the plugin-eval doing suites (RS3, RS3b) carry both sides
inside each run.

Booking per part. Seconds a run from Q7 (Opus/Sonnet): apply-v2 35/27, apply-v2-invoke 39/29, prior-red 31/27
(Sonnet inferred), R3 apply (a) and (c) 1.5 x apply-v2 = 52/40, R3 (b) 1.5 x apply-lz-red-srvx = 77/63, loop
103/80 (Sonnet inferred), doing 24/21, routing 18/13. Booked minutes = (plugin-eval runs x seconds / 3 + slim runs x
seconds) / 60 x 1.25, rounded up, at most 30.

| Run set | Part 1 Sonnet | Part 2 Opus |
|---------|--------------:|------------:|
| RS1 | 9 slim runs, 4.2 min, book 6 | 9 slim runs, 5.3 min, book 7 |
| RS2 | 9 slim runs, 7.2 min, book 9 | 9 slim runs, 9.1 min, book 12 |
| RS3 | 33 plugin-eval runs, 3.9 min, book 5 | 33 plugin-eval runs, 4.4 min, book 6 |
| RS3b | 12 plugin-eval runs, 1.4 min, book 2 | 12 plugin-eval runs, 1.6 min, book 2 |
| RS4 | 33 plugin-eval runs, 2.4 min, book 3 | 33 plugin-eval runs, 3.3 min, book 5 |
| RS5 | 21 slim runs, 14.8 min, book 19 | 21 slim runs, 19.1 min, book 24 |

## Stop rules

- Before every part and every rerun: the runs started for the arm (counted from its raw/ folders, set-aside folders
  included) plus the runs this part or rerun starts must not pass the approved count plus its rerun allowance.
- The arm's spend so far, projected over those runs at its measured spend per run, must not pass the approved stop
  maximum.
- The phase's spend (RESULTS.md's Spend section, which sums every run's own usage record) plus that projection must
  not pass 60 USD.
- Otherwise stop and report under `Blocked on Lars` without starting it. A usage-limit stop leaves unfinished runs;
  they are restarted with `node tools/evals/eval.ts rerun evals/results/green-36 <run dir>...` once the limit resets,
  inside the allowance, never counted as failed.

## Command, order and parts

Every part is a heavy-lock part of at most 30 minutes (Lars, 2026-11-30), started in the background with

```bash
node tools/evals/eval.ts run evals/results/green-36 --concurrency 3 --heavy-lock <path to heavy-lock.ts> \
  --lock-owner phase-36 --lock-minutes <booked> --lock-note "RS<n> part <k> of 2"
```

where `<path to heavy-lock.ts>` is `~/.claude/references/shared-machine/heavy-lock.ts`, then

```bash
node tools/evals/eval.ts aggregate evals/results/green-36
```

Sonnet part first, then Opus. `run` starts every planned run that has no folder yet, so during a part the run-set.json
on disk holds only the current arm, narrowed to the part's model; its committed content is written back with the Write
tool after the part. This also keeps a recheck.json raise for an earlier arm out of the part. Build every template
first with `node tools/evals/eval.ts template <name>` (no model call), so no part spends its slot on `npm ci`.

## Hazard: the cases tree

`run` stages the committed cases tree (`evals/tddux`, `evals/tddux-apply`) of the checkout it runs in, beside the
`git archive` of the cell's ref, and refuses while those folders have uncommitted changes. So nothing under them
changes while a run set is in flight; run in the main checkout, since run folders are git-ignored and would leave
with a removed worktree.

RS5 runs without `apply-loop-spent-budget` (Claude's call, 2026-12-19, reversible): audit finding A4 measured two
high-priority `(unconditional -> if)` greens that pass its red spec, so the case holds no impasse and its
`deviation-green-line` grader would fail a session that follows the skill. RS5 is then 6 cases, 36 runs, inside the
approved 42; its price is re-figured before it starts. The spent-budget half of R3 (d) waits for a redesign (Blocked on
Lars).

## Recheck

A case that `aggregate` lists in recheck.json gets 2 more Opus runs only under a later yes from Lars, priced here
first.

## Dry run

Ran 2026-12-19 00:30-00:38Z under a heavy-lock slot (owner phase-36-dry), in the scratch copy
`D:/tmp/slim-claude-p/green-36-dry/green-36-dry/` whose run-set.json held all six cells at BASE, never in this folder.
Environment: `_TDDUX_INTERNAL_EVAL_CLAUDE` and `_TDDUX_INTERNAL_EVAL_RUN_SLIM` set to `tools/evals/stubs.ts`,
`_TDDUX_INTERNAL_EVAL_STUB_DIR=D:/tmp/slim-claude-p/green-36-dry/stub`, and
`_TDDUX_INTERNAL_EVAL_PROJECTS_DIR=D:/tmp/slim-claude-p/green-36-dry/projects` (unset, the stub would write its
transcripts into `~/.claude/projects`). The seven templates were built first with `eval.ts template <name>`; each was
already built (exit 0, about 1 s each).

| Step | Command | Exit | Result |
|------|---------|------|--------|
| 1 | `node tools/evals/eval.ts run D:/tmp/slim-claude-p/green-36-dry/green-36-dry --concurrency 3 --heavy-lock <heavy-lock.ts> --lock-owner phase-36-dry --lock-minutes 30` | 0 | 234 runs in 513 s, lock waited for and released |
| 2 | `node tools/evals/eval.ts aggregate D:/tmp/slim-claude-p/green-36-dry/green-36-dry --allow-stub` | 0 | RESULTS.md written, no `partial:` line |

Run-level result.json files per arm: rs1 18, rs2 18, rs3 66, rs3b 24, rs4 66, rs5 42, total 234, the planned count of
all six sets. Each names `tools/evals/stubs.ts` as its binary, and none has a nonzero `costUsd` (`rg -l` for one exits
1). A slim run also keeps the stub's own `--out` file as `raw/result.json` (78, one per slim run). No run wrote
`raw/refused.txt`. The post step wrote `raw/post.json` for every slim run of a suite with testPaths: rs1 18, rs2 18,
rs5 18 (the 24 command-source runs have no template). The copy's RESULTS.md Spend line: "234 runs, $0.00".

The audit of waves 3 and 4 (`.planning/phases/36-green-evals/36-WAVE-3-4-AUDIT.md`) changes RS2 and RS5 suites after
this dry run; those two run sets get a fresh stub dry run on the fixed tree before their gates. RS1's suites are
unchanged by it.

Second dry run, RS2 and RS5 on the fixed tree (cases at 488098e4 and later): 2026-12-19 01:39-01:43Z under a
heavy-lock slot (owner phase-36-dry), scratch copy `D:/tmp/slim-claude-p/green-36-dry2/green-36-dry2/`, the same four
environment variables pointed at `green-36-dry2`. `eval.ts run` exit 0, `aggregate --allow-stub` exit 0, no `partial:`
line. Run-level results: rs2 18, rs5 42 (this copy's rs5 cell still listed `apply-loop-spent-budget`), each at zero
cost, none refused; `raw/post.json` for rs2 18 and rs5 18. Spend line: "60 runs, $0.00".

## Pre-approval

Lars, 2026-12-19 (Copenhagen): "1-4: OK", answering Claude's items:

1. RS2 18 runs, 5.43 USD (stop 6.34); RS3 66 runs, 12.28 USD (stop 14.33); RS3b 24 runs, 4.50 USD (stop 5.25); RS4 66
   runs, 6.57 USD (stop 7.67); RS5 42 runs, 10.82 USD (stop 12.62). RS2 and RS5 start only after the audit fixes are
   merged and pass a fresh stub dry run. Each set is re-priced from measured spend first and does not start when the
   new price passes its stop figure.
2. Recheck rounds (2 more Opus runs per case aggregate lists): up to 5 USD in total.
3. The R9 re-run of plan 36-14: up to what remains under the 60 USD phase cap.
4. EVAL-03, the Phase 37 release re-run: a ceiling of 78 runs, about 12 USD, stop at 20 USD, outside this phase's
   cap; the Phase 37 plan fixes the exact count inside it.

Items 5 (merging PR #9) and 6 (the v0.2.0 tag and GitHub release) were not approved and stay with Lars.

Lars, 2026-12-19, after RS1's Sonnet part cost 1.7 times its price: "1-2: OK", answering Claude's items:

1. Raise the Phase 36 cap from 60 to 80 USD; each run set may run at up to twice its first price (RS1 6.12, RS2 10.86,
   RS3 24.56, RS3b 9.00, RS4 13.14, RS5 21.64 USD), as long as the phase stays under 80. This replaces the 60 USD hard
   stop and the per-set stop figures in the table above.
2. A4: rebuild the spent-budget case on a small Word Wrap template whose red spec forces an impasse, one executor wave
   plus 6 runs (about 2 USD), inside the R9 re-run budget.

## Ledger

One row per run set. Lars's words are copied verbatim with their date; a yes relayed without his words does not count.

| Run set | Runs approved | Price approved | Lars's words | Runs started | Spend measured |
|---------|--------------:|---------------:|--------------|-------------:|---------------:|
| RS3 | 66 + 11 reruns | 12.28 USD, stop at 14.33 | Lars, 2026-12-19: "1-4: OK" (see Pre-approval, item 1); run ahead of RS1 part 2 and RS2 while the cap question is open, its price from measured doing runs of the same shape | pending | pending |
| RS1 | 18 + 3 reruns | 3.06 USD, stop at 3.57 | Lars, 2026-12-19: "Approve paid runs" and "1: OK", where item 1 was RS1 at 18 runs plus at most 3 reruns, about 3.06 USD, at most 3.57 | pending | pending |

## Part log

Times UTC. Runs started counts raw/ folders under this run set, set-aside folders included.

| Run set | Part | Model | Runs started | Cumulative | Spend so far | Result |
|---------|------|-------|-------------:|-----------:|-------------:|--------|
| RS1 | 1 of 2 | Sonnet | 9 | 9 | 1.68 USD | all 9 finished (lock 00:50-01:00Z, booked 6 min, ran 10); 0.186 USD and 57 s a run against 0.107 USD and 27 s priced; ran-tests 0/9 is a grader defect (below); part 2 held: Opus at the measured Sonnet ratio (1.68 x 0.235) projects RS1 at about 5.2 USD, past its 3.57 stop |

| RS3 | 1 of 2 | Sonnet | 33 | 42 | 7.58 USD | all 33 finished (lock 01:43-01:48Z, booked 9 min); 5.90 USD, 0.179 USD a run against 0.128 priced (1.4x); RS3 projected about 17.2 USD at the same ratio on Opus, under its 24.56 limit |

| RS3 | 2 of 2 | Opus | 33 + 3 limit-stopped (set aside, 0 USD) | 81 | 20.72 USD | the first try stopped at the usage limit after 3 runs started (01:51Z); the other 30 ran 03:01-03:08Z, the 3 reran 03:27-03:3xZ; Opus 13.15 USD, 0.398 a run against 0.244 priced (1.6x); RS3 total 19.05 USD, under its 24.56 limit; recheck.json lists doing-tddux-green-kinds-whole-first-green for 5 Opus runs |

| RS1 | 2 of 2 | Opus | 9 | 90 | about 24.65 USD | all 9 finished (lock 03:42-03:52Z, booked 14 min); 3.93 USD, 0.436 a run; RS1 total 5.61 USD, under its 6.12 limit; aggregate refuses the arm because the Sonnet part was graded at the cases tree before the A20 grader fix (`... has results from 2 versions of the case`); the Sonnet runs get a zero-cost regrade (new `eval.ts regrade`) instead of a 1.68 USD rerun that would pass the RS1 limit |

| RS1 | regrade | Sonnet | 0 (regrade) | 99 | 26.45 USD | `eval.ts regrade` (merged from the A20 follow-up branch) regraded the 9 Sonnet runs at the current cases tree, 0 USD; old results kept as `result.prev-1.json`; ran-tests 9/9, matching the hand regrade below; aggregate accepts rs1 |
| RS2 | 1 of 2 | Sonnet | 9 | 99 | 26.45 USD | all 9 finished (lock 04:13-04:4xZ, booked 16 min); 1.80 USD, 0.200 a run; ran-importer 0/3: every session ran the whole suite (`npx --no vitest run`, `vitest run test/vitest`) and never named `quality-floor`, though SKILL.md says the importer run comes before the fast suite; a skill-adherence miss for 36-13, not a grader defect (the grader text excludes whole-suite runs on purpose) |
| RS2 | 2 of 2 | Opus | 9 | 105 | 30.79 USD | all 9 finished (lock 04:46-04:58Z, booked 18 min); 4.35 USD, 0.483 a run; RS2 total 6.15 USD, under its 10.86 limit; ran-importer 0/3 on Opus too, and importer count-matches 2/3; every other RS2 Opus grader 3/3 |
| RS3b | 1 of 1 | Sonnet and Opus | 24 | 129 | 36.36 USD | all 24 finished (lock 05:26-05:29Z, booked 14 min); 5.57 USD, under its 9.00 limit; Sonnet skill-fired 3/12 and green-line 3/12 with the skill offered (Opus full marks): on held-out kind prompts Sonnet mostly does not load tddux-green, a trigger finding for 36-13; recheck.json now also lists rs1 apply-tddux-green-v3-conjured and apply-tddux-green-v3-invoke-conjured for 5 Opus runs |
| RS4 | 1 of 1 | Sonnet and Opus | 66 (3 limit-stopped at 05:35Z, 0 USD, rerun) | 198 | 46.20 USD | the 3 reran 08:16-08:3xZ, the other 63 ran 08:31-08:36Z; 9.84 USD, under its 13.14 limit; Sonnet skill-fired 29/33 and sibling-quiet-tddux-red 32/33, Opus full marks |
| Recheck | 1 of 1 | Opus | 6 (2 more on each of 3 cases) | 204 | 49.17 USD | 08:37-08:46Z; 2.97 USD, under the 5 USD recheck allowance; at 5 Opus runs: v3-conjured fails count-matches 1/5 and leaf-read 1/5 (noise level); v3-invoke-conjured fails edited-production, green-line, count-matches and held-out-passes together in 2/5 (no production edit made under /tddux:tddux-green invocation) and leaf-read in 4/5; whole-first-green fails green-kind 4/5 (Opus does not take the whole-first green this case asks for); all three go to 36-13 |
| RS5 | 1 of 2 | Sonnet | 21 | 225 | about 52.8 USD | all 21 finished (lock 09:04-09:18Z, booked 30 min); 3.67 USD; the cell holds apply-loop-spent-budget again, now the Word Wrap case (36-AFK-LOG.md, 08:47Z) |
| RS5 | 2 of 2 | Opus | 21 | 246 | 61.06 USD | all 21 finished (lock 09:5x-10:02Z, booked 25 min); 8.22 USD; RS5 total 11.89 USD, under its 21.64 limit; apply-loop-prep fails loop-lines, preparation-line and set-aside-for-preparation 0/3 on both models; not-open names-preparation 0/3 on Sonnet; spent-budget deviation-green-line Sonnet 0/3, Opus 2/3; command-source edited-production Opus 7/12; recheck.json adds command-source-bunx for 5 Opus runs |
| Recheck 2 | 1 of 1 | Opus | 2 (run-4 first limit-stopped at 10:16Z, 0 USD, rerun) | 249 | 61.67 USD | 0.62 USD; recheck total 3.59 USD of the 5 USD allowance; command-source-bunx at 5 Opus runs: edited-production fails 3/5, attempted-project-vitest 2/5; goes to 36-13 |

### RS1 part 1: the ran-tests defect

Every session ran the kata's tests as `npx --no vitest run`, the form the skill's done check names, and the `ran-tests`
pattern accepts only `npx vitest` (no option between `npx` and the runner), so it failed 9 of 9 while `count-matches`
and `held-out-passes`, which read the harness's own post-step test runs, passed 9 of 9. The fix is recorded as audit
finding A20 in `.planning/phases/36-green-evals/36-WAVE-3-4-AUDIT.md`. The harness has no regrade command, so
RESULTS.md keeps the 0/9 the committed grader gave; the corrected verdicts are added here once the fixed pattern is
merged.

Corrected (2026-12-19, after merge 488098e4): the fixed `ran-tests` graders, applied to the same 9 sessions' evidence
through `readGrader`, `runEvidence` and `gradeRun` (the harness's own grading path), pass 9 of 9: apply-tddux-green-v3
3/3, apply-tddux-green-v3-invoke 3/3, apply-tddux-green-prior-red-v3 3/3. With every other grader at 9 of 9, each
Sonnet cell of RS1 is Pass@k 1/1 and Pass^k 1/1 on substance graders. The Opus part runs on the fixed graders.
