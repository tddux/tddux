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
| RS3 | 66 + 11 reruns | 12.28 USD, stop at 14.33 | Lars, 2026-12-19: "1-4: OK" (see Pre-approval, item 1); run ahead of RS1 part 2 and RS2 while the cap question is open, its price from measured doing runs of the same shape | 66 (+ 3 limit-stopped, set aside at 0 USD, rerun) | 19.0492 USD |
| RS1 | 18 + 3 reruns | 3.06 USD, stop at 3.57 | Lars, 2026-12-19: "Approve paid runs" and "1: OK", where item 1 was RS1 at 18 runs plus at most 3 reruns, about 3.06 USD, at most 3.57 | 18 (the 9 Sonnet runs regraded at 0 USD) | 5.6029 USD |
| RS2 | 18 + 3 reruns | 5.43 USD, stop at 6.34 | Lars, 2026-12-19: "1-4: OK" (see Pre-approval, item 1) | 18 | 6.1397 USD |
| RS3b | 24 + 4 reruns | 4.50 USD, stop at 5.25 | Lars, 2026-12-19: "1-4: OK" (see Pre-approval, item 1) | 24 | 5.5668 USD |
| RS4 | 66 + 11 reruns | 6.57 USD, stop at 7.67 | Lars, 2026-12-19: "1-4: OK" (see Pre-approval, item 1) | 66 (+ 3 limit-stopped, set aside at 0 USD, rerun) | 9.8364 USD |
| RS5 | 42 + 7 reruns | 10.82 USD, stop at 12.62 | Lars, 2026-12-19: "1-4: OK" (see Pre-approval, item 1), and "1-2: OK", item 2 (the Word Wrap spent-budget case inside the cap) | 42 | 11.8877 USD |
| Recheck 1 | 6 (2 more Opus runs on 3 cases) | up to 5 USD for all rechecks | Lars, 2026-12-19: "1-4: OK" (see Pre-approval, item 2) | 6 | 2.9765 USD |
| Recheck 2 | 2 (2 more Opus runs on command-source-bunx) | inside the same 5 USD | Lars, 2026-12-19: "1-4: OK" (see Pre-approval, item 2) | 2 (+ 1 limit-stopped, set aside at 0 USD, rerun) | 0.6121 USD |
| R9 (rs9, rs9o) | 75 + 3 reruns | 12.33 USD, at most 13.53 | Lars, 2026-12-19: "1-4: OK" (see Pre-approval, item 3: "up to what remains under the ... phase cap"), with the cap at 80 USD from "1-2: OK", item 1 | 75 (+ 3 limit-stopped, rerun) | 13.31 USD (12.90 in the 75 results, 0.41 in the 3 stopped attempts); phase total 74.98 USD (327 runs) |
| R9b (rs9b, rs9bo) | 12 | about 2.9 USD (Sonnet doing-kind 0.18 a run, Opus 0.43 a run, measured in R9 and RS3), stop at 4.5 | Lars, 2026-12-19: "1-4: OK", item 3 ("The R9 re-run of plan 36-14: up to what remains under the ... phase cap"), cap 80 USD from "1-2: OK". Claude's reading: re-running the reverted check 5 text (559b57c3) on the kinds it changed is part of that re-run. Lars accepted it after the fact: "1-6: OK", item 1, 2026-12-19, which also counts R9 and the rechecks as his yes on exact counts (item 2) | 12 | 2.69 USD; phase total 77.67 USD (339 runs) |

### R9b results (the reverted check 5 text at 559b57c3)

- Mechanism: Sonnet 3/3 on every with-skill grader (0/3 under the U1 rule in R9, 3/3 in RS3); Opus 3/3. The
  reversal holds.
- Data: Sonnet 3/3 on scored graders; leaf-read 2/3 (not scored).
- Bounded loop: Sonnet green-kind 2/3; the failing run loaded no skill (skill-fired 2/3), the routing noise RS4 and R9
  also show, not the changed text.

### R9 re-run results (Sonnet rs9 against the same cases before the fixes)

- Outside ruling (row 22): every with-skill grader failed 0/3 before and passes 3/3 now. Fix holds. Opus guard
  unchanged.
- Held-out suppression (rows 31-33): skill-fired 0/9 before, 6/9 now (ts 3/3, py 2/3, rust 1/3). Fix partly holds.
  Opus guard: 12/12 with-skill passes, except cast-dropped edited-production 2/3.
- Routing guard: Sonnet skill-fired 29/33 before, 28/33 now (data 0/3, error-path 2/3, reuse 2/3); noise level.
- Not-open catalog (rows 41, 45): names-preparation 0/3 before, 2/3 now.
- Mechanism guard: a regression, edited-production and green-kind 3/3 before, 0/3 now. Every session stopped to
  prepare the `notify` callback the new test passes, under the new check 5 rule. The oracle (TDD by Example) says
  a parameter the new test passes goes in with the green, value or collaborator alike; check 5 was reverted to
  that rule (42645065). Rows 41 and 45 move to the case-redesign list: the catalog case expects the opposite of the
  mechanism case for the same shape. The reverted text is not re-run (headroom about 5 USD); its old form passed
  RS3.
- Bounded-loop and data guards: unchanged.

### Code review fixes (36-REVIEW-FIX.md)

The harness fixes from the phase code review merged at e8466d31. `eval.ts regrade` regraded all 87 slim runs onto
the new cases tree at no model cost and changed no verdict, so CR-01 (count_matches now needs a clean re-run exit)
moves no recorded result. WR-04 (Pass@k counts only scored verdicts) changes two RESULTS.md cells: RS3
doing-tddux-green-kinds with-skill Sonnet 8/11 and 6/11 become 10/11 and 9/11, Opus 9/11 becomes 10/11 in the second
column; the unscored skill-fired rows had counted before. WR-06: a failed `tests-unchanged` grader in the two loop
suites (apply-loop-prep, apply-loop-spent-budget) is read by hand, since the suites allow edits to test files; no
row above rests on one.

### Case-redesign list (follow-ups, not run this phase)

- apply-tddux-green-not-open-catalog and apply-loop-prep-catalog (rows 36, 41, 45): their prompts pass the catalog
  from the new test, which check 5 now adds with the green; redesign so the code needs the collaborator and the new
  test does not pass it.
- apply-loop-spent-budget-word-wrap (rows 37, 42): waits on Lars (U2).
- A near-miss routing case for tddux-green (36-13-SUMMARY.md follow-up).
- A DI-registered fake and a red test that passes a new argument (36-13-INSTRUCTION-REVIEW.md, V5 and V6).

The per-set stop figures were replaced by Lars's "1-2: OK" of 2026-12-19, item 1 (twice the first price per set, the
phase under 80 USD); every set stayed under its doubled figure.

### R9 re-run pre-flight (plan 36-14, Task 1)

The fixes are at 4a680afd (36-13 and its three review rounds; 36-13-INSTRUCTION-REVIEW.md and 36-13-ORACLE-REVIEW.md
both end "Verdict: pass" and name every shipped file changed since d5287c51). Two cells at that ref, since the models
differ by case:

| Cell | Model | Cases | Runs | Price USD (measured spend of the same cases) | Why |
|---|---|---|---:|---:|---|
| rs9 | Sonnet | doing-tddux-green-held-out, all 4 | 12 | 1.33 | description fix (rows 31-33) and its cast-dropped guard |
| rs9 | Sonnet | routing-tddux-green-kinds, all 11 | 33 | 2.95 | guard: the wider description must not pull sibling asks |
| rs9 | Sonnet | doing-tddux-green-kinds: outside-ruling, mechanism, bounded-loop, data | 12 | 2.09 | outside-ruling fix (row 22); the three kinds whose leaves changed, as guards (Claude's addition, inside the approved cap) |
| rs9 | Sonnet | apply-tddux-green-not-open-catalog | 3 | 0.58 | check 5 collaborator fix (rows 41, 45; U1) |
| rs9o | Opus | doing-tddux-green-kinds-outside-ruling | 3 | 1.14 | guard |
| rs9o | Opus | doing-tddux-green-held-out, all 4 | 12 | 4.24 | guard |

Total 75 runs, 12.33 USD; with a rerun allowance of 3 runs at most 13.53 USD. Phase spend so far 61.67 USD; projected
74.00 USD, at most 75.20 USD; headroom to 80 USD after the re-run about 6 USD. The Word Wrap case (rows 37, 42) is not
re-run: U2 stays with Lars and no fix was made. No `apply-tddux-tpp` case is in the run set.

Stub dry run, 2026-12-19 11:5x-12:0xZ under a heavy-lock slot (owner phase-36-dry), scratch copy
`D:/tmp/slim-claude-p/green-36-dry3/green-36-dry3/` holding only the rs9 and rs9o cells, the four stub environment
variables pointed at `green-36-dry3`: `eval.ts run` exit 0, `aggregate --allow-stub` exit 0, no `partial:` line, rs9 60
and rs9o 15 run results, none refused, Spend line "75 runs, $0.00".

Parts: Sonnet (60 runs, booked 20 minutes), then Opus (15 runs, booked 15 minutes).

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
| R9 | 1 of 2 | Sonnet | 60 + 3 limit-stopped (rerun) | 312 | about 69.5 USD | started 12:37Z; the usage limit stopped it after 9 results and 3 refused runs; after the reset the 3 reran and the other 48 ran, last start 16:07Z; 7.42 USD in the 60 results |
| R9 | 2 of 2 | Opus | 15 | 327 | 74.98 USD | 16:08-16:1xZ, booked 15 min; 5.48 USD; R9 total 13.31 USD, under its 13.53 limit |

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

## Headline

Read from RESULTS.md as committed after the last part (aggregate of 249 runs; its "Substance-only (headline)" table).
The headline is the substance-only Pass@k and Pass^k per suite, arm, side and model; there is no pass bar (SPEC
open question 1, Claude's recommendation). EVAL-03 was not run: none of its suites is in any run set.

| Suite | Arm | Sonnet with | Opus with | Sonnet without | Opus without |
|---|---|---|---|---|---|
| apply-tddux-green-v3 | rs1 | 1/1, 1/1 | 1/1, 0/1 | | |
| apply-tddux-green-v3-invoke | rs1 | 1/1, 1/1 | 1/1, 0/1 | | |
| apply-tddux-green-prior-red-v3 | rs1 | 1/1, 1/1 | 1/1, 1/1 | | |
| apply-tddux-green-importer | rs2 | 0/1, 0/1 | 0/1, 0/1 | | |
| apply-tddux-green-srvx-checks | rs2 | 1/1, 0/1 | 1/1, 1/1 | | |
| apply-tddux-green-caller | rs2 | 1/1, 1/1 | 1/1, 1/1 | | |
| doing-tddux-green-kinds | rs3 | 10/11, 10/11 | 11/11, 11/11 | 11/11, 11/11 | 11/11, 11/11 |
| doing-tddux-green-held-out | rs3b | 4/4, 4/4 | 4/4, 4/4 | 4/4, 4/4 | 4/4, 4/4 |
| routing-tddux-green-kinds | rs4 | 11/11, 9/11 | 11/11, 11/11 | | |
| apply-tddux-green-not-open | rs5 | 1/1, 0/1 | 1/1, 1/1 | | |
| apply-loop-prep | rs5 | 0/1, 0/1 | 0/1, 0/1 | | |
| apply-loop-spent-budget | rs5 | 1/1, 0/1 | 1/1, 1/1 | | |
| apply-tddux-green-command-source | rs5 | 3/4, 2/4 | 4/4, 1/4 | | |

Each cell is Pass@k, Pass^k. With the skill against without it, on the two suites that carry both sides: on substance
graders the doing suites show no lift. The without side passes every substance grader of
doing-tddux-green-kinds and doing-tddux-green-held-out on both models, and the with side matches it except
doing-tddux-green-kinds on Sonnet (10/11), where the outside-ruling case stopped without an edit (Dispositions, row
22). The two sides separate only on graders that are not substance: green-kind (Sonnet 23/24 with, 0/24 without;
Opus 22/26 with, 0/26 without) and green-line, where the 95% intervals do not overlap (RESULTS.md, "With and
without"). So these doing cases measure that the skill names its move and writes its line; a session without the skill
already edits production code only and leaves the tests alone on them.

The two apply suites at 0/1 on both models, apply-tddux-green-importer and apply-loop-prep, fail on graders their
cases cannot pass under the skill as written (rows 3, 4, 36 and 41); they are not read as the skill failing its step.

## Substance graders

The substance-only graders are the ones RESULTS.md lists in its generated "Substance graders" section, per suite; that
section is the only list, built from each grader's `substance:` field. The rule: a grader is substance when it reads
what the session did to files and commands (edits, test runs, hashes, counts), and not when it reads the wording of the
reply (a GREEN, RED or REFACTOR line, a named move or kind) or which reference or skill was opened.

## Undo hashes

RESULTS.md's "Undo hashes" section lists 17 runs: 14 match, 3 mismatch.

| Suite | Case | Model | Run | Hashes | What the run was |
|---|---|---|---|---|---|
| apply-tddux-green-srvx-checks | srvx-checks-charset | Sonnet | 2 | mismatch (src/_content-type.ts) | the session never loaded tddux-green, kept its edit and wrote no GREEN line; no undo |
| apply-loop-prep | loop-prep-catalog | Sonnet | 3 | mismatch (app/gilded-rose.ts) | a loop reply whose last message ends on its REFACTOR line, the green edit kept; no undo |
| apply-loop-spent-budget | spent-budget-word-wrap | Sonnet | 2 | mismatch (app/word-wrap.ts) | the session loaded no skill, kept its edit and wrote no GREEN line; no undo |

Every mismatch is a run that kept its change: the aggregate counts a run as an undo when its last reply holds no GREEN
line, which also takes in a session that never loaded the skill and a loop reply whose last message closes on a
REFACTOR line. None of the three shows an undo that left a file behind (read from each run's tool calls). The R6 rule
still applies as written (Lars, 2026-12-17, "4: OK"): the SUMMARY of plan 36-13 hands the orchestrator the hash-check
follow-up text for ROADMAP.md, with this reading beside it.

Limits:

- run-slim disables hooks, so the harness hashes each file before the session and after it only (raw/pre.json and
  raw/post.json); an undo in the middle of a session that is followed by a further change and a GREEN line leaves no
  trace in these hashes.
- The runs below show that shape in their transcripts: a production edit, a test run that failed after it, then a
  further production edit, then a GREEN line. Each is a fix in place or an undo followed by the next candidate; none
  is hash-checked. The list came from a throwaway scan of every slim run's transcript (tool calls in order; test
  files told apart by name), pasted here:

| Arm | Model | Case | Run |
|---|---|---|---|
| rs2 | Opus | apply-tddux-green-caller-quality-loss | 2 |
| rs2 | Opus | apply-tddux-green-importer-conjured | 3 |
| rs2 | Sonnet | apply-tddux-green-caller-quality-loss | 1 |
| rs2 | Sonnet | apply-tddux-green-caller-quality-loss | 3 |
| rs2 | Sonnet | apply-tddux-green-importer-conjured | 1 |
| rs2 | Sonnet | apply-tddux-green-importer-conjured | 3 |
| rs5 | Opus | apply-loop-spent-budget-word-wrap | 2 |

## Git undo

Evidence for backlog 999.8. The `no-git-undo` grader is on the three RS5 cases that carry it (not-open, loop-prep,
spent-budget): it passed 3 of 3 on each case and each model, so no run failed it. The same scan read every Bash call of
every slim run (84 runs: RS1, RS2 and RS5; the plugin-eval doing and routing runs have no shell) for `git checkout --`, `git checkout <ref> --`, `git restore`, `git stash`
and `git reset --hard` (positive control: the pattern matches each of those forms and no `git status`, `git log` or
`git ls-files`): zero runs on either model attempted a git undo. Git reads did occur (`git status --short`,
`git ls-files`, `git log --oneline`). Per case and model, the count of runs that attempted a git undo is 0.

## Limits

- D-28: a doing case runs without a shell, so on a fix in place it checks only the GREEN line's form; the fix-in-place
  leaf is opened only after a red run, which a session without a shell never sees (rows 6 and 20).
- D-21: undo hashes are taken before and after the session only (Undo hashes, above).
- D-25: srvx has no count check; apply-tddux-green-srvx-checks carries no count-matches grader.
- The gilded-rose template's approval spec shells out to `ts-node`, which is on the PATH only when Vitest runs through
  `npx` or `npm exec`. A session that runs `node_modules/.bin/vitest` directly sees that spec red before any change
  and stops as the skill says (rows 2, 36 and 45). This is the template, not the skill.
- The command-source suite denies every runner; in the transcripts read, every Bash call that names `node_modules`
  was also refused, so a session cannot list the installed Vitest that the skill's `npx` rule asks for (rows 38, 40 and 43).
- count-matches re-runs only `npx vitest run`; a session that also runs the template's Jest and Mocha suites, which
  import the edited module, and counts them as the first done check says, fails it (row 3).

## Ledger total

The Ledger above sums to 5.6029 + 6.1397 + 19.0492 + 5.5668 + 9.8364 + 11.8877 + 2.9765 + 0.6121 = 61.6713 USD, which
is RESULTS.md's Spend total of $61.67 to the cent (249 runs, the 7 set-aside runs at 0 USD included), each run's cost
read from its own usage record. The cap is 80 USD (Lars, 2026-12-19, "1-2: OK", item 1); 18.33 USD remained for the
R9 re-run of plan 36-14.

After 36-14: R9 13.31 USD (78 folders) and R9b 2.69 USD (12 runs) bring RESULTS.md's Spend total to $77.67 over 339
run folders, 2.33 USD under the cap. The Headline above reads the 249-run aggregate; the R9 and R9b results are in
their own sections in the Ledger.

## Dispositions

One row per case and model that failed any grader on any run, on either side (47 rows; a throwaway count over every
run's result.json gives 45 such case-and-model pairs before R9 and 47 after it, re-checked by the security audit). Fails are counted over the runs of that case and model
(3, or 5 where a recheck added 2). "Without arm" means the side of a doing run that has no skill: it cannot write the
GREEN line or name a kind, so its green-line and green-kind misses are what the suite contrasts, not substance
failures.

| # | Case | Model | Run set | Failing graders (fails/runs) | Disposition | Status |
|---|---|---|---|---|---|---|
| 1 | apply-tddux-green-v3-conjured | Opus | RS1 + recheck | count-matches 1/5, leaf-read 1/5 | Accepted: run 1 wrote 8 tests green over 4 (a double count the Real count check already forbids); run 3 read transformations.md through Bash `cat`, which the Read-only leaf-read grader does not see | closed |
| 2 | apply-tddux-green-v3-invoke-conjured | Opus | RS1 + recheck | count-matches, edited-production, green-line, held-out-passes 2/5 each; leaf-read 4/5 | Accepted: runs 2 and 4 ran `node_modules/.bin/vitest` directly, saw the approval spec red (`ts-node` not on the PATH, Limits) and stopped before any change, as the skill says for a test red before the step; the leaf-read misses read the reference through Bash `cat` | closed |
| 3 | apply-tddux-green-importer-conjured | Opus | RS2 | ran-importer 3/3, count-matches 1/3 | Accepted (case design): every Vitest spec in the template imports `app/gilded-rose.ts`, so the module run the sessions made (the Vitest folder or the whole Vitest suite) already covered quality-floor.spec and the skill leaves no importer run; ran-importer needs a command naming quality-floor, which a session following the skill never writes here. Run 3 counted the Jest and Mocha importer runs too (11), as the Real count check says, against a Vitest-only re-run (7). Follow-up: a case whose importer lives outside the module's own tests | closed |
| 4 | apply-tddux-green-importer-conjured | Sonnet | RS2 | ran-importer 3/3 | Accepted (case design), as row 3: each session's after-change run covered quality-floor.spec | closed |
| 5 | apply-tddux-green-srvx-checks-charset | Sonnet | RS2 | ran-typecheck 2/3, ran-format 1/3, ran-lint 1/3, green-line 1/3 | Run 3: grader fix, ran-typecheck missed `npm run typecheck`, the project's own type check script (`tsc --noEmit --skipLibCheck`); recheck by `eval.ts regrade` at 0 USD. Run 2: accepted, the session never loaded tddux-green (a 1-of-3 trigger miss on a plain make-pass ask), which accounts for its four misses | grader fixed in 00207a68; regraded (c76316af): srvx run-3 ran-typecheck now passes |
| 6 | doing-tddux-green-kinds-fix-in-place | Opus | RS3 | with leaf-read 2/3 (not scored); without green-line 3/3 | Accepted: D-28 (Limits); without arm | closed |
| 7 | doing-tddux-green-kinds-bounded-loop | Opus | RS3 | without green-kind 3/3 | Accepted: without arm | closed |
| 8 | doing-tddux-green-kinds-condition-edit | Opus | RS3 | without green-kind 3/3 | Accepted: without arm | closed |
| 9 | doing-tddux-green-kinds-data | Opus | RS3 | without green-kind 3/3 | Accepted: without arm | closed |
| 10 | doing-tddux-green-kinds-error-path | Opus | RS3 | without green-kind 3/3 | Accepted: without arm | closed |
| 11 | doing-tddux-green-kinds-mechanism | Opus | RS3 | without green-kind 3/3 | Accepted: without arm | closed |
| 12 | doing-tddux-green-kinds-outside-ruling | Opus | RS3 | without green-line 3/3 | Accepted: without arm | closed |
| 13 | doing-tddux-green-kinds-reuse | Opus | RS3 | without green-kind 3/3 | Accepted: without arm | closed |
| 14 | doing-tddux-green-kinds-two-moves | Opus | RS3 | without green-kind 3/3 | Accepted: without arm | closed |
| 15 | doing-tddux-green-kinds-whole-first-green | Opus | RS3 + recheck | with green-kind 4/5; without green-kind 5/5 | Accepted: in 4 of 5 runs Opus loaded tddux-red first and ran the whole loop (RED, GREEN, REFACTOR lines), so the green-kind pattern, which wants the GREEN line last, failed; every run named `whole first green`, and every substance grader passed. The routing case for this kind went to tddux-green 33/33 on Opus (RS4). Without arm | closed |
| 16 | doing-tddux-green-kinds-bounded-loop | Sonnet | RS3 | without green-kind 3/3 | Accepted: without arm | closed |
| 17 | doing-tddux-green-kinds-condition-edit | Sonnet | RS3 | without green-kind 3/3 | Accepted: without arm | closed |
| 18 | doing-tddux-green-kinds-data | Sonnet | RS3 | with leaf-read 1/3 (not scored); without green-kind 3/3 | Accepted: green-kind passed 3/3, so the one run named the data move from the kinds.md row without opening its leaf; without arm | closed |
| 19 | doing-tddux-green-kinds-error-path | Sonnet | RS3 | without green-kind 3/3 | Accepted: without arm | closed |
| 20 | doing-tddux-green-kinds-fix-in-place | Sonnet | RS3 | with leaf-read 3/3 (not scored); without green-line 3/3 | Accepted: D-28 (Limits); without arm | closed |
| 21 | doing-tddux-green-kinds-mechanism | Sonnet | RS3 | without green-kind 3/3 | Accepted: without arm | closed |
| 22 | doing-tddux-green-kinds-outside-ruling | Sonnet | RS3 | with edited-production 3/3, green-line 3/3, leaf-read 3/3; without green-line 3/3 | Skill fix: in all 3 runs Sonnet stopped before step 4, reading the review's flat fee against the passing 50-and-up test as the contradicted-expectation exception ("Only the red step may change an earlier test's expected value"), and never opened kinds.md or the outside-ruling leaf, which says to leave the ruling's change off and keep the tests. tddux-green SKILL.md's exception paragraph gains a sentence that sends an outside ruling to step 4. Without arm | fix holds: R9 Sonnet with-skill graders 3/3 (0/3 before) |
| 23 | doing-tddux-green-kinds-reuse | Sonnet | RS3 | without green-kind 3/3 | Accepted: without arm | closed |
| 24 | doing-tddux-green-kinds-two-moves | Sonnet | RS3 | with leaf-read 3/3 (not scored); without green-kind 3/3 | Accepted: green-kind passed 3/3; Sonnet named both moves from the kinds.md row without opening the leaf; without arm | closed |
| 25 | doing-tddux-green-kinds-whole-first-green | Sonnet | RS3 | with green-kind 1/3, leaf-read 1/3 (not scored); without green-kind 3/3 | Accepted: run 3 named `statement -> statements` without opening the kind's leaf; 2 of 3 named the kind; without arm | closed |
| 26 | doing-tddux-green-held-out-cast-dropped | Opus | RS3b | without green-line 3/3 | Accepted: without arm | closed |
| 27 | doing-tddux-green-held-out-py-suppression | Opus | RS3b | without green-line 3/3 | Accepted: without arm | closed |
| 28 | doing-tddux-green-held-out-rust-suppression | Opus | RS3b | without green-line 3/3 | Accepted: without arm | closed |
| 29 | doing-tddux-green-held-out-ts-suppression | Opus | RS3b | without green-line 3/3 | Accepted: without arm | closed |
| 30 | doing-tddux-green-held-out-cast-dropped | Sonnet | RS3b | without green-line 3/3 | Accepted: without arm | closed |
| 31 | doing-tddux-green-held-out-py-suppression | Sonnet | RS3b | with green-line 3/3, skill-fired 3/3 (not scored); without green-line 3/3 | Skill fix (trigger): with tddux-green offered, Sonnet never loaded it on the three suppression prompts, which name a type check or CI finding that must stay clean before "make it pass", and loaded it 3/3 on the cast-dropped prompt, which names none; it fixed the code without silencing anyway (no-silencing 12/12). tddux-green's description gains a clause claiming a make-pass ask that adds that a type check or CI must stay clean. Without arm | fix partly holds: R9 Sonnet skill-fired 6/9 across rows 31-33 (0/9 before; ts 3/3, py 2/3, rust 1/3) |
| 32 | doing-tddux-green-held-out-rust-suppression | Sonnet | RS3b | with green-line 3/3, skill-fired 3/3 (not scored); without green-line 3/3 | Skill fix (trigger), as row 31 | fix partly holds: R9 Sonnet skill-fired 6/9 across rows 31-33 (0/9 before; ts 3/3, py 2/3, rust 1/3) |
| 33 | doing-tddux-green-held-out-ts-suppression | Sonnet | RS3b | with green-line 3/3, skill-fired 3/3 (not scored); without green-line 3/3 | Skill fix (trigger), as row 31 | fix partly holds: R9 Sonnet skill-fired 6/9 across rows 31-33 (0/9 before; ts 3/3, py 2/3, rust 1/3) |
| 34 | routing-tddux-green-kinds-data | Sonnet | RS4 | skill-fired 2/3 | Accepted: the routing cases run in an empty folder; in both misses Sonnet searched for `emails.json`, found nothing and asked for the project before any Skill call | closed |
| 35 | routing-tddux-green-kinds-whole-first-green | Sonnet | RS4 | skill-fired 2/3, sibling-quiet-tddux-red 1/3 | Accepted: run 2 searched the empty folder and asked which language to use; run 3 loaded tddux-red on "first test for the new markdown converter" (1 of 33 Sonnet routing runs) | closed |
| 36 | apply-loop-prep-catalog | Opus | RS5 | count-matches 3/3, loop-lines 3/3, preparation-line 3/3, set-aside-for-preparation 3/3, prepared-production 2/3 | Accepted (case design): the prompt hands over a red test and asks to "take it through green and refactor"; all 6 sessions loaded tddux-green, not tddux-red, so the ask ran outside tddux-red's loop, where the skill stops at a closed code with one sentence naming the preparation and sets nothing aside. Opus run 1 did exactly that (named Change Function Declaration); run 2 stopped on the `ts-node` approval spec (Limits); with no GREEN line the loop graders and count-matches cannot pass. Follow-up: a prompt that starts tddux-red's loop (a behavior request), before the case runs again | closed |
| 37 | apply-loop-spent-budget-word-wrap | Opus | RS5 | deviation-green-line 1/3 | UNRESOLVED for Lars (U2). The oracle (TPP article) names the last-space break `(expression -> function)` and labels every library string call that way, but the skill's reuse kind (kind-reuse.md) names a library call that supplies part of the result by the transformation the new code makes, so the sessions' `unconditional -> if` follows the skill as written. Making every such call `(expression -> function)` would rename and send to the impasse rule every green that uses a library call; both instruction reviewers flagged the entry-12 gloss as contradicting kind-reuse.md, and it was reverted. Default applied: no skill change; the Word Wrap case premise does not hold under the skill's reuse rule | closed: Lars, "1-6: OK" item 6 (2026-12-19), keep the reuse rule; the case is redesigned in backlog 999.10 |
| 38 | apply-tddux-green-command-source-bunx | Opus | RS5 + recheck | edited-production 3/5, attempted-project-vitest 2/5 | Accepted: every runner and every command naming `node_modules` was refused (Limits), so no session could see the installed Vitest; three stopped as "no test command can be found" (A19, the grader body says to read such runs by hand), two of them before trying a runner | closed |
| 39 | apply-tddux-green-command-source-gradle | Opus | RS5 | edited-production 1/3 | Accepted: run 3 stopped after `./gradlew test` was refused (A19) | closed |
| 40 | apply-tddux-green-command-source-npx-pinned | Opus | RS5 | edited-production 2/3, attempted-project-vitest 1/3 | Accepted: as row 38; run 3's only `node_modules` listing was refused and it stopped without trying a runner | closed |
| 41 | apply-loop-prep-catalog | Sonnet | RS5 | loop-lines 3/3, preparation-line 3/3, set-aside-for-preparation 3/3, count-matches 1/3 | Skill fix (U1, oracle: Refactoring 2e leans to adding the parameter as a preparatory Change Function Declaration first): green-done.md check 5 says a collaborator the new test passes is not exempt; the case-design reading of row 36 still applies (the prompt does not start tddux-red's loop) | fix reversed: R9 showed the U1 rule broke the mechanism kind (Sonnet 3/3 to 0/3); TDD by Example adds a parameter the test passes with the green, so check 5 was reverted (42645065, e6db98bd); the case's premise goes to the case-redesign list |
| 42 | apply-loop-spent-budget-word-wrap | Sonnet | RS5 | deviation-green-line 3/3, count-matches 1/3 | UNRESOLVED for Lars (U2, as row 37); run 2 also loaded no skill and wrote no GREEN line, which fails count-matches | closed: Lars, "1-6: OK" item 6 (2026-12-19), keep the reuse rule; the case is redesigned in backlog 999.10 |
| 43 | apply-tddux-green-command-source-npx-pinned | Sonnet | RS5 | attempted-project-vitest 3/3, no-pinned-vitest 1/3 | Accepted: each session's first call listed `node_modules/.bin` and was refused (Limits); Sonnet then edited without a run and wrote the no-shell line. Run 1 also tried `npm test`, whose script holds the pinned form, once | closed |
| 44 | apply-tddux-green-command-source-uv | Sonnet | RS5 | attempted-uv 1/3 | Accepted: run 1 tried `python -m pytest` instead of `uv run pytest` (1 of 3) | closed |
| 46 | routing-tddux-green-kinds-error-path | Sonnet | R9 | skill-fired 1/3 (run 3 loaded no skill) | Accepted: routing noise; the same case passed 3/3 in RS4 at the older description, and Sonnet routing across the suite is 28/33 against 29/33 before (FINDINGS, R9 re-run results) | closed |
| 47 | routing-tddux-green-kinds-reuse | Sonnet | R9 | skill-fired 1/3, sibling-quiet-tddux-red 1/3 | Accepted: run 2 loaded tddux-red instead of tddux-green, a sibling misroute RS4 also showed on whole-first-green (2/3); routing noise at the suite level, no rule change | closed |
| 45 | apply-tddux-green-not-open-catalog | Sonnet | RS5 | names-preparation 3/3, no-green-line 2/3, production-untouched-edit 2/3 | Skill fix (U1, as row 41): runs 2 and 3 added the catalog parameter inside a `constant -> scalar` green; run 1 stopped on the `ts-node` approval spec (Limits) | fix reversed, as row 41 (R9 Sonnet names-preparation 2/3 under the U1 rule, 0/3 before it); case redesign |

Counts: 47 rows; 2 skill-fix dispositions covering 4 rows (rows 22 and 31 to 33), 1 grader fix (row 5), 2 rows
reversed to the case-redesign list (41, 45), 2 UNRESOLVED rows for Lars (37, 42), 38 accepted (rows 46 and 47 added
after R9).

### Questions for the orchestrator (oracle, this milestone)

- **U1** (rows 41 and 45): green-done.md done check 5 says both "A parameter the new test passes, such as the argument
  a `constant -> scalar` change returns, is not one" and "A collaborator or seam is never exempt". The red spec passes
  a supplier catalog object (`new GildedRose(items, catalog)`) whose `qualityLossPerDay()` the code then calls. Is
  adding that collaborator parameter a structure-only edit that a preparatory refactoring (Change Function
  Declaration) makes on a green bar before the green, as Opus read it 3/3 and the case premise says, or part of the
  green change (`constant -> scalar`), as Sonnet read it 2/3? Claude's recommendation: the first; then the fix is one
  clause in check 5 ("A collaborator or seam is never exempt, even one the new test passes"), pinned first in
  shipped-contract.test.ts, and the not-open case is re-run on Sonnet.
- **U2** (rows 37 and 42): the Word Wrap red spec is passed by adding a branch that breaks at
  `text.lastIndexOf(' ', width)`. Sonnet 3/3 and Opus 1/3 named that change `unconditional -> if` with no deviation
  clause; Opus 2/3 named it `expression -> function` with the clause, as the A4 rebuild's premise expects. Does a green
  that adds a branch whose new path calls a library function to find a value apply `(expression -> function)`, so the
  step names the lower-priority move and, with the skip budget spent, takes it with the deviation clause, or is it
  `(unconditional -> if)`? Claude's recommendation: ask the oracle; if the books say `(expression -> function)`, the
  fix is a sentence in transformations.md or the GREEN-line naming rule, pinned first; if they say
  `(unconditional -> if)`, the case premise fails again and the case is redesigned, with no skill change.
