---
phase: 32
plan: 32-02
reviewed_range: eb410ac2..067b8574 (merged fast-forward)
reviewers:
  - thermos-experimental:claude-thermo-nuclear-reviewer (opus, medium)
  - thermos-experimental:claude-thermo-nuclear-code-quality-reviewer (opus, medium)
  - plugin-dev:skill-reviewer
status: fixed
fix_round_merged: a3a15873 (fast-forward); tools/evals full check under the heavy lock 19:49Z-19:53Z: 1352 tests, 1351 pass, 0 fail, 1 skipped (execute bit on Windows)
date: 2026-12-14
---

# 32-02 instruction-file review

Scope: the expectation hand-back in tddux-green and tddux-red SKILL.md, tddux-red's loop goal sentence,
green-done.md check 3's pointer, the routing gate's hand-back floor and the pins in tools/evals. Merged tree: tools/evals
full check under the heavy lock 19:07Z-19:11Z, 1334 tests, 1333 pass, 0 fail, 1 skipped (execute bit on Windows).

No critical or blocker finding. Ids: B = behaviour reviewer, Q = code-quality reviewer, S = skill reviewer. Where two
reviewers found the same thing independently, both ids are listed. Triage and the two rulings below are Claude's.

## Claude's rulings

- **R1, which test the once-only limit counts against.** The cycle's new test, as the loop table already counts it
  (`once: 'expectation'` per cycle). The rule is stated once, in tddux-green; tddux-red carries the flag in every
  hand-over of that test, the impasse return included. (B1 and S-M3 agree the subjects differ; B1 names green as owner,
  Q3 names red. Green is where the hand-back fires.)
- **R2, "stops at the first contradiction" (DONE-02) with several contradicted tests.** The step stops on the first
  run that shows a contradiction and names every earlier test that run contradicts; one hand-back per cycle still.
- **Floor kept at 2.** Q1 proposes reverting the hand-back floor to 1. Lowering a gate floor is not done; Q1's
  smaller remedies are taken instead (F11).

## Accepted: fix in this round

| Fix | Findings | Change |
|-----|----------|--------|
| F1 | S-M1, B2 | The hard-coded result that blocks the loop's goal is one a further example of the requested behaviour would get wrong. A constant the request itself gives (a base case, a behaviour that is constant) is not one. Inline this short definition in tddux-red's goal sentence, keep the pointer to green-done.md's No memorizing table check, and align green-done.md's definition. |
| F2 | B5 | The further-example rule applies before the loop reports its goal met, not after every Fake It green; the test list's order stands. |
| F3 | S-M2, B3 | tddux-green names the new test and every earlier test that run turned red with a conflicting expected value; tddux-red applies step 5 to each. |
| F4 | S-M3, B1, Q3 (counter) | Per R1: one statement of the once-only rule in tddux-green, keyed to the cycle's new test; tddux-red says only that it passes the flag on, including in the impasse return ("saying that it already hit an impasse once, and, when its expectation was handed back, that too"). |
| F5 | B4 | After an expectation hand-back, an impasse sets aside every test handed over together (the new test and the changed earlier tests), and they come back together. |
| F6 | S-minor 3, B3 (stop) | tddux-red's no-sentence stop names both tests and their expected values and asks the developer which expectation holds; its stop names any earlier test whose expected value it changed. |
| F7 | Q2 | tddux-red states the quote-a-sentence rule once, in step 5; the loop paragraph says only what is loop-specific. Fix step 5's now-false "the green step never meets an old test asserting the replaced behavior" and the broken wrap near it. |
| F8 | Q3, S-minor 1 | tddux-green: the contradiction case moves to its own paragraph after the two-candidate rule and opens as the exception; the git and dependency bans stay last. |
| F9 | S-minor 2, 4, 6 | "against the request" -> "only the red step may change the earlier test's expected value, and only when a sentence of the request backs the change"; red's pointer names step 5's expected-value rule; after a hand-back, green runs each handed-over test alone before the change and confirms it is red. |
| F10 | S-minor 5 | tddux-red Reference material and green-done.md Scope mention the hard-coded result definition. |
| F11 | Q1 | Keep floor 2; dedupe the slugs in the gate's report detail; the floor comment says it counts phrase occurrences, so merging the two hand-back sentences turns the gate red. |
| F12 | Q4 | The expectation pins move to their own table with a one-line comment; bare fragments become anchors that include their condition; pin the no-sentence ask. |
| F13 | Q5 | shipped-contract: separate `missing` and `forbidden` assertions. |

## Not fixed here

None.

## Fix round

One gsd-executor in a worktree applies F1-F13 test-first, updates any pin the wording moves (never weaker), and runs
the red and refactor workspace checks and the changed evals tests; the orchestrator merges and runs the full evals
check under the heavy lock.

## Fix round result

Applied in a worktree from `7ee5579c`; cycles under "Review fix round" in 32-02-CYCLE-LOG.md.

| Fix | Commit | What changed |
|-----|--------|--------------|
| F1 | c2df7772, ae292786 | tddux-red's goal sentence defines the hard-coded result inline (a constant a further example of the requested behavior would get wrong; a constant the request gives is not one) and keeps the pointer; green-done.md check 3 says the same; README and CHANGELOG follow |
| F2 | c2df7772, ae292786 | a hard-coded result may stand while the loop goes on and the test list keeps its order; the further example comes before the goal is reported met |
| F3 | 9080c11d, c2df7772, ae292786 | tddux-green names the new test and every earlier test that run contradicts; tddux-red applies step 5's rule to each and hands them on together |
| F4 | 9080c11d, c2df7772 | the once-only rule is stated once, in tddux-green, keyed to the cycle's new test; tddux-red drops its own rule and passes the flag on, the impasse return included |
| F5 | c2df7772, ae292786 | an impasse after an expectation hand-back sets aside every test handed over together, and they come back together |
| F6 | c2df7772, ae292786 | the no-sentence stop names the tests and their expected values and asks which expectation holds; a stop names any earlier test whose expected value it changed |
| F7 | c2df7772 | the quote rule lives in step 5 only (pinned: one `quote` in tddux-red); the false "never meets an old test" sentence is replaced and step 5 rewrapped |
| F8 | 9080c11d | the contradiction case is its own paragraph after the two-candidate rule, opening as the exception; the git and install bans come last (order pinned) |
| F9 | 9080c11d, c2df7772 | "only the red step may change an earlier test's expected value, and only when a sentence of the request backs the change"; red's pointer names step 5's expected-value rule; green runs each handed-over test alone and confirms it is red |
| F10 | c2df7772 | tddux-red's Reference material bullet and green-done.md's Scope name what a hard-coded result is |
| F11 | e33c21fe | floor stays 2; the report detail names each target once; the floor comment says merging the two hand-back sentences turns the row red (pinned) |
| F12 | f1dc50c7, 9080c11d, c2df7772 | expectation pins in their own table with a comment; anchors with their condition sit beside the bare fragments (no exactly-once count given up); the no-sentence ask is pinned |
| F13 | f1dc50c7 | the memorizing-table test asserts `missing` and `forbidden` separately |

Counts unchanged: loop table 55 states (not touched), routing gate 229 `[PASS]` 0 `[FAIL]`, evasions 56/0/11/0,
hygiene 201/198, provenance and citations 197 files. Not run here: the full tools/evals `npm run check`.
