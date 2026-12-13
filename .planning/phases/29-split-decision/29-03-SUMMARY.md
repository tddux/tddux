---
phase: 29-split-decision
plan: 03
subsystem: testing
tags: [evals, plugin-eval, node-test, routing, split-spike, run-set, stubs, dry-run]

requires:
  - phase: 29-split-decision
    provides: "29-02: the three spike branches after the D-05 fixes (ddd64b6b, 8cc3b6bf, 3ef25944), variants.ts, green-asks.ts with the near-miss group; 29-INSTRUCTION-REVIEW.md R1-R16"
provides:
  - "evals/results/split-29/run-set.json: stage 1 cells baseline 81fb44f3, green-consults-tpp ddd64b6b, full-fold 3ef25944, each Sonnet 3 and Opus 3; planRuns 612"
  - "evals/results/split-29/FINDINGS.md: approvals verbatim, metric, count and cost per stage (612/816/1156 runs, 53-108/64-134/82-177 USD; stage 2 204/272/442, 18-36/22-45/31-67 USD), parts, expansion rule, stop rules, the dry-run record, the stage 2 cell"
  - "tools/evals/first-skill.ts: runOutcome, readRuns, summarize, expansionKeys, renderReport, firstSkill; via-green outcome, limit/died/new/stale/stub states, Pass@k and Pass^k per group, near-miss avoid rate, A1 line, GK-12/16 per case, --write, --expand (Sonnet only)"
  - "review rows R17-R19 applied: owner near-miss cases also carry avoid-<green owner>; the clean-up ask lost its test-state opening"
affects: [29-04, 29-05, 29-06, 29-07]

actuals:
  tasks: 3
  commits: 5
plan_head_before: cabcf686
plan_head_after: 5a75e65a

key-files:
  created:
    - evals/results/split-29/run-set.json
    - evals/results/split-29/FINDINGS.md
  modified:
    - tools/evals/first-skill.ts
    - tools/evals/first-skill.test.ts
    - tools/evals/green-asks.ts
    - tools/evals/green-asks.test.ts
    - evals/tddux/routing-green-*/*-near-*/prompt.md
    - .planning/phases/29-split-decision/29-INSTRUCTION-REVIEW.md
---

# Plan 29-03 summary

The stage 1 run set is pinned, the first-Skill reader is complete, the count and cost are written down, and the
stubs dry run of all four arms passed with zero spend.

## Commits

| Commit | What |
|--------|------|
| 79b1d1ef | pin the stage 1 run set; mark the fixed review rows with their commits |
| 80674130 | review R18 and R19: owner near-miss cases also avoid the green owner; clean-up ask without its test-state claim; suites regenerated |
| 3ffa9c6a | first-skill.ts rewritten around the planned exports (test-first, 20 cycles and 3 test-after pins) |
| c38caa93 | review rows R17-R19 recorded |
| 5a75e65a | FINDINGS.md (written by the orchestrator: the executor's harness refused .md writes) |

## Checks

- `node --test` over first-skill, green-asks and variants: 98 pass (re-run by the orchestrator on the merged code).
- check-cases: OK, 42 suites, 341 cases. `variants.ts evals/results/split-29`: OK. `first-skill.ts
  evals/results/split-29`: planned 612, unfinished 612.
- Stubs dry run (FINDINGS.md "Dry run"): 816 runs, exit 0, every run graded; expansion of 132 cases started exactly
  264 new runs (1080 total, 0 unfinished); aggregate exit 0; all 1080 results name stubs.ts with cost 0;
  evals/results/split-29 held only run-set.json and FINDINGS.md.

## Deviations

1. Baseline ref is 81fb44f3, not beda28fc: after Lars's icon commit only 81fb44f3's plugin tree equals HEAD's, which
   variants.ts requires; its skill files are byte-identical to beda28fc's.
2. Counts follow the 34-case arms (near-miss group added in the D-05 review), not the plan's 30: every number comes
   from planRuns.
3. The expansion exercise adds 264 runs, not 272: the 4 avoid-only bug-fix cases pass on stubs and do not expand.
4. The executor's harness refused writes of Markdown files, so the orchestrator wrote FINDINGS.md from the
   executor's text and this summary; the orchestrator ran the dry run under its own heavy-lock slot.

## Observations for later

- The consult-arm tddux-green placeholder body defines no GREEN report line (plan 02's note); the first-Skill metric is
  unaffected; Phase 31 owns the body.
- Stub runs took about 0.4 s a run per worker at concurrency 3 (816 runs in 110 s); paid parts are booked from the
  rename-23.2 rates (20 s and 26 s a run), not from these.
