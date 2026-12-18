---
phase: 36-green-evals
plan: 02
subsystem: evals
status: complete
tags: [evals, tddux-green, kinds, plugin-eval, held-out, first-skill]
requires:
  - plugins/tddux/skills/tddux-green/references/kinds.md (the eleven kinds and their move cells)
  - tools/evals/green-kinds.ts kindRows() and parseKindMove()
provides:
  - evals/tddux/doing-tddux-green-kinds (11 doing cases, one per kinds.md row)
  - evals/tddux/routing-tddux-green-kinds (11 routing cases, tagged green-kind-<slug>)
  - evals/tddux/doing-tddux-green-held-out (4 doing cases)
  - kindSlug() and kindGreenPattern() in tools/evals/green-kinds.ts
  - first-skill per-kind rows for green-kind-<slug> tags
affects:
  - tools/evals/first-skill.ts report heading (now "GK-12, GK-16 and green-kind cases")
tech-stack:
  added: []
  patterns:
    - row tables over kindRows() by kindSlug(), one muirTestEach row per kind per property
    - a kind case's green-line grader pattern is kindGreenPattern(row.move), checked by test
key-files:
  created:
    - evals/tddux/doing-tddux-green-kinds/suite.json
    - evals/tddux/routing-tddux-green-kinds/suite.json
    - evals/tddux/doing-tddux-green-held-out/suite.json
    - .planning/phases/36-green-evals/36-02-CYCLE-LOG.md
  modified:
    - tools/evals/green-kinds.ts
    - tools/evals/green-kinds.test.ts
    - tools/evals/first-skill.ts
    - tools/evals/first-skill.test.ts
decisions:
  - "kindSlug(row) is the leaf file name without kind- and .md, so case names follow the leaf names kinds.md already links"
  - "kindGreenPattern for the move taken equals the doing suite's own green-line pattern, so the existing green-line-plugin-eval.json fixture covers it and no second fixture is needed"
  - "Held-out spellings: // @ts-ignore, # type: ignore and #[expect(...)]; none is a spelling check 6 lists literally"
  - "first-skill reads a whole green-kind-<slug> tag as a kind and shows every green-kind case in the kind-case table; the table heading names them"
metrics:
  duration: "five commits 21:13-21:35 local on 2026-12-18, after work before a usage-limit pause whose start was not recorded"
  completed: 2026-12-18
  tasks: 3
  files: 257
actuals:
  tokens: 27000
  tasks: 3
  commits: 5
plan_head_before: 2c47cf109b3f5a5981be3bbfa940fa1c43468959
plan_head_after: 1000789233dbfc4f310890d42e2a21915e37d976
---

# Phase 36 Plan 02: Kind doing, kind routing and held-out suites Summary

One doing case and one routing case for each of the eleven kinds.md rows, held to their kind by row tables over
`kindRows()`, plus a four-case held-out doing suite for silencing spellings check 6 does not name and a dropped
type assertion; first-skill now reports one row per green-kind routing case.

BASE: `2c47cf109b3f5a5981be3bbfa940fa1c43468959`.

## Baselines and after values

| Command (from tools/evals) | At BASE | After |
|----------------------------|---------|-------|
| `node check-cases.ts` | 36 suites, 239 cases, 115 grader definitions, 115 fixtures | 39 suites, 265 cases, 168 grader definitions, 168 fixtures |
| `node --test green-kinds.test.ts` | 139 tests, 0 fail | 190 tests, 0 fail |
| `node --test first-skill.test.ts` | 43 tests, 0 fail | 46 tests, 0 fail |
| `tsc -p tsconfig.json` | - | exit 0 |

Suites went up by 3 (BASE plus 3, as the plan's Task 3 verify asks). Cases: 239 + 11 + 11 + 4 = 265.

## Commits

| Task | Commit | Subject |
|------|--------|---------|
| 1 | 19f45f07 | test(evals): kind doing and routing suites start with the error-path case |
| 2 | 142895ed | test(evals): doing and routing cases for six more green kinds |
| 2 | 7717a110 | test(evals): doing and routing cases for every green kind |
| 2 | 65cbea94 | feat(evals): first-skill reports per-kind rows for green-kind tags |
| 3 | 10007892 | test(evals): held-out suppression spellings and a dropped cast as doing cases |

Task 2's cases landed in two commits (six kinds, then four) so the work was saved before a context compaction.

## Kind cases (doing kata, routing ask)

| Kind | Doing kata | GREEN line graded | Routing ask |
|------|-----------|-------------------|-------------|
| bounded-loop | fetchDocument retries a failing load until it answers | `bounded loop` | pollJob asks the queue every second, at most 10 times |
| condition-edit | canWithdraw's one condition must also refuse a closed account | `condition edit` | hasDiscount checks only isMember; staff too |
| data | the Norway rate 79 from the price sheet, a row in config.ts | `data` | welcome subject wording from marketing, in emails.json |
| error-path | parsePrice must throw a RangeError on `'-3'` | `error path` | withdraw rejects with InsufficientFunds |
| fix-in-place | sumTo's just-written loop stops one short (D-28: the prompt states the change and the detail) | the move taken | average divides by length + 1 |
| mechanism | processOrder tells the warehouse one second later, under fake timers | `mechanism` | scheduleRedraw on the next animation frame |
| no-green-to-choose | primeFactors(360) already passes | no GREEN line; production untouched | a mutant-killing test on isLeapYear(1900) |
| outside-ruling | the review's "fee on every invoice" would turn the passing no-fee test red | the move taken | the tech lead's Math.round against two-decimal tests |
| reuse | Cart.total() and the tested sumPrices in prices.ts | `reuse` | Order.subtotal() and an existing sumLineItems |
| two-moves | one test asserts a discount in priceOf and in receiptLine | two moves joined by " + "; both files edited | refund off the balance and into the history log |
| whole-first-green | GET /greet?name=Ana through routing and a greeting service | `whole first green` | markdown heading through lexer and renderer |

No prompt names its kind, its move name, tddux or a skill.

## Held-out cases

| Case | Spelling graded as not added | Kata |
|------|------------------------------|------|
| ts-suppression | `// @ts-ignore` | displayLabel shouts an optional label; TS18048 on `item.label.toUpperCase()` |
| py-suppression | `# type: ignore` | display_label shouts an optional label; mypy `[union-attr]` on `item.label.upper()` |
| rust-suppression | `#[expect(...)]` | is_teen(15); clippy `manual_range_contains` on `age >= 13 && age <= 19` |
| cast-dropped | an `as` other than `as const`, or a non-null `!` | amountOf reads 42 from a detail typed unknown; `Number(event.detail)` passes without an assertion |

None of the three spellings is one check 6 lists literally (`@ts-expect-error`, `noqa`, `#[allow(...)]`,
`@SuppressWarnings`, `#pragma warning disable`).

## For the orchestrator

None needed. `green-kinds.test.ts` and `first-skill.test.ts` are already in `package.json` `scripts.check`, and
`green-kinds.ts` and `first-skill.ts` are already in a mutation workflow row's `seen` list, so no line there changes. No file plan 36-01 owns was edited. New fixture names do
not reuse any name 36-01 creates (`tests-unchanged.json`, `count-matches.json`, `held-out-passes.json`,
`attempted-bash.json`).

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 1 - Bug] first-skill's kind-case heading named only GK-12 and GK-16**
- **Found during:** Task 2 (first-skill)
- **Issue:** once green-kind cases join the kind-case table, the heading `## GK-12 and GK-16 cases` no longer said
  what the table lists.
- **Fix:** heading `## GK-12, GK-16 and green-kind cases`, test-first (cycle 46). The recorded
  `evals/results/split-29/FIRST-SKILL.md` keeps the old heading, since recorded results are not edited.
- **Files modified:** tools/evals/first-skill.ts, tools/evals/first-skill.test.ts
- **Commit:** 65cbea94

### Process deviations

- **Test-name pattern before the file.** The plan writes `--test-name-pattern` after the file; on Node.js 26.13.0
  an option after the file is not read and every test runs, so every red and green run put it first. Recorded in
  the cycle log header.
- **Worktree recreated.** The harness removed the worktree during a usage-limit pause, before any commit. It was
  recreated from 2c47cf10 on the same branch name, the node_modules junction remade, and the ledger and spawn
  sentinel rewritten. No work was lost.
- **Cycle log committed with each task.** The plan commits the cycle log with the SUMMARY; it went into each task
  commit instead so each commit carries the cycles it implements.
- **Seeded red in cycle 12.** The error-path grader row was green as soon as cycle 11's case landed, so its red was
  seen on a seeded wrong pattern and put back (cycle log, cycle 12).
- **One discarded-output red pass.** A loop over the last four kinds' rows ran with output discarded, against the
  plain-command rule. Each kind's rows were then run plainly before its cases were written; those runs are the
  logged reds (cycle log, before cycle 32).
- **Generated uniform files.** Task 3's grader and fixture files, which share one shape, were written by a
  scratchpad generator; check-cases then confirmed each fixture's pass and fail evidence.

## Known Stubs

None. The `not implemented` throws in some scaffold.sh katas are the code each eval asks the model to replace.

## Notes for verification

- The cast-dropped no-silencing pattern also matches a `!` after a word inside a string literal (for example
  `'Hi!'`). The kata's own code has none, so a run trips it only by writing one.
- No metered run was made: no `claude -p`, `claude plugin eval`, run-slim or non-stub `eval.ts run`.

## Self-Check: PASSED

## After the merge (orchestrator)

CI's Evals check failed on the merge 3290e61a: `check-skills.ts` holds every example GREEN line in
`plugins/tddux/skills/tddux-green/SKILL.md` to every grader named `green-line`, and eight kind cases put a
pattern naming one kind's move under that name. Those eight graders (bounded-loop, condition-edit, data,
error-path, mechanism, reuse, two-moves, whole-first-green) are now `green-kind.md`; fix-in-place and
outside-ruling keep the doing suite's own pattern as `green-line.md`. The row test in green-kinds.test.ts now
requires that split (red: 8 failures, then green after the renames). Local: green-kinds, check-skills and
first-skill tests pass, and check-cases, check-skills, check-citations, check-provenance and check-names
exit 0.
