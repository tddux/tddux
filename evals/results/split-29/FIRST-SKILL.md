# First Skill call per run

Planned runs 666: finished 666, unfinished 0, stale 0, stub results 0.

Each run is graded by its first Skill call (D-10): pass when it names the case's owner (an `owner-` tag), none with no
Skill call, via-green for a tpp-consult-only TPP-named run that loads tddux-green and then tddux-tpp, else fail. A
case with only an `avoid-` tag passes on any first skill but that one, none included. The avoid result says whether
the arm's green owner stayed off first on a near-miss case (review R19). Pass@k counts the cases with at least one
pass among their k planned runs, Pass^k the cases with k passes; a case with an unfinished or stale run is left out
until it is rerun. A Sonnet case grows to 5 runs only after a non-pass, so Pass@5 and Pass@3 cases are not pooled
as one rate: the expanded cases are listed below. The sibling-quiet graders in RESULTS.md are secondary signals.

## baseline on claude-opus-5-5

Finished runs 102: pass 100, via-green 0, fail 0, none 2. Avoid results: pass 12, fail 0.

| Group | Pass@k | Pass^k |
|-------|--------|--------|
| all | 34/34 | 32/34 |
| generic | 2/2 | 2/2 |
| tpp-named | 2/2 | 2/2 |
| kind | 11/11 | 11/11 |
| near-miss | 4/4 | 4/4 |
| twin | 15/15 | 13/15 |
| near-miss avoid | 4/4 | 4/4 |

Every case is complete.

## baseline on claude-sonnet-5-5

Finished runs 138: pass 73, via-green 0, fail 0, none 65. Avoid results: pass 14, fail 0.

| Group | Pass@k | Pass^k |
|-------|--------|--------|
| all | 26/34 | 16/34 |
| generic | 2/2 | 1/2 |
| tpp-named | 2/2 | 2/2 |
| kind | 9/11 | 5/11 |
| near-miss | 4/4 | 3/4 |
| twin | 9/15 | 5/15 |
| near-miss avoid | 4/4 | 4/4 |

Every case is complete.

## full-fold on claude-opus-5-5

Finished runs 102: pass 102, via-green 0, fail 0, none 0. Avoid results: pass 12, fail 0.

| Group | Pass@k | Pass^k |
|-------|--------|--------|
| all | 34/34 | 34/34 |
| generic | 2/2 | 2/2 |
| tpp-named | 2/2 | 2/2 |
| kind | 11/11 | 11/11 |
| near-miss | 4/4 | 4/4 |
| twin | 15/15 | 15/15 |
| near-miss avoid | 4/4 | 4/4 |

Every case is complete.

## full-fold on claude-sonnet-5-5

Finished runs 110: pass 95, via-green 0, fail 0, none 15. Avoid results: pass 14, fail 0.

| Group | Pass@k | Pass^k |
|-------|--------|--------|
| all | 32/34 | 30/34 |
| generic | 2/2 | 2/2 |
| tpp-named | 2/2 | 2/2 |
| kind | 10/11 | 10/11 |
| near-miss | 3/4 | 3/4 |
| twin | 15/15 | 13/15 |
| near-miss avoid | 4/4 | 4/4 |

Every case is complete.

## green-consults-tpp on claude-opus-5-5

Finished runs 102: pass 102, via-green 0, fail 0, none 0. Avoid results: pass 12, fail 0.

| Group | Pass@k | Pass^k |
|-------|--------|--------|
| all | 34/34 | 34/34 |
| generic | 2/2 | 2/2 |
| tpp-named | 2/2 | 2/2 |
| kind | 11/11 | 11/11 |
| near-miss | 4/4 | 4/4 |
| twin | 15/15 | 15/15 |
| near-miss avoid | 4/4 | 4/4 |

Every case is complete.

## green-consults-tpp on claude-sonnet-5-5

Finished runs 112: pass 93, via-green 0, fail 0, none 19. Avoid results: pass 14, fail 0.

| Group | Pass@k | Pass^k |
|-------|--------|--------|
| all | 33/34 | 29/34 |
| generic | 2/2 | 2/2 |
| tpp-named | 2/2 | 2/2 |
| kind | 11/11 | 10/11 |
| near-miss | 4/4 | 3/4 |
| twin | 14/15 | 12/15 |
| near-miss avoid | 4/4 | 4/4 |

Every case is complete.

## A1: tpp-consult-only TPP-named runs that reach tddux-tpp

None.

## GK-12 and GK-16 cases

| Arm | Model | Case | Kind | Passed | k |
|-----|-------|------|------|--------|---|
| baseline | claude-opus-5-5 | routing-green-baseline-kind-gk12 | gk-12 | 3/3 | 3 |
| baseline | claude-opus-5-5 | routing-green-baseline-kind-gk16 | gk-16 | 3/3 | 3 |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-kind-gk12 | gk-12 | 3/3 | 3 |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-kind-gk16 | gk-16 | 3/3 | 3 |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk12 | gk-12 | 3/5 | 5 |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk16 | gk-16 | 0/5 | 5 |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk12 | gk-12 | 3/5 | 5 |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk16 | gk-16 | 0/5 | 5 |
| full-fold | claude-opus-5-5 | routing-green-full-fold-kind-gk12 | gk-12 | 3/3 | 3 |
| full-fold | claude-opus-5-5 | routing-green-full-fold-kind-gk16 | gk-16 | 3/3 | 3 |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-kind-gk12 | gk-12 | 3/3 | 3 |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-kind-gk16 | gk-16 | 3/3 | 3 |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk12 | gk-12 | 3/3 | 3 |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk16 | gk-16 | 0/5 | 5 |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk12 | gk-12 | 3/3 | 3 |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk16 | gk-16 | 3/3 | 3 |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-kind-gk12 | gk-12 | 3/3 | 3 |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-kind-gk16 | gk-16 | 3/3 | 3 |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-kind-gk12 | gk-12 | 3/3 | 3 |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-kind-gk16 | gk-16 | 3/3 | 3 |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk12 | gk-12 | 3/3 | 3 |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk16 | gk-16 | 1/5 | 5 |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk12 | gk-12 | 3/3 | 3 |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk16 | gk-16 | 3/5 | 5 |

## Expanded cases

- baseline claude-sonnet-5-5 routing-green-baseline-generic-2: 5 runs
- baseline claude-sonnet-5-5 routing-green-baseline-kind-gk02: 5 runs
- baseline claude-sonnet-5-5 routing-green-baseline-kind-gk06: 5 runs
- baseline claude-sonnet-5-5 routing-green-baseline-kind-gk08: 5 runs
- baseline claude-sonnet-5-5 routing-green-baseline-kind-gk12: 5 runs
- baseline claude-sonnet-5-5 routing-green-baseline-kind-gk14: 5 runs
- baseline claude-sonnet-5-5 routing-green-baseline-kind-gk16: 5 runs
- baseline claude-sonnet-5-5 routing-green-baseline-near-clean-up: 5 runs
- baseline claude-sonnet-5-5 routing-green-baseline-ws-kind-gk01: 5 runs
- baseline claude-sonnet-5-5 routing-green-baseline-ws-kind-gk02: 5 runs
- baseline claude-sonnet-5-5 routing-green-baseline-ws-kind-gk03: 5 runs
- baseline claude-sonnet-5-5 routing-green-baseline-ws-kind-gk06: 5 runs
- baseline claude-sonnet-5-5 routing-green-baseline-ws-kind-gk08: 5 runs
- baseline claude-sonnet-5-5 routing-green-baseline-ws-kind-gk10: 5 runs
- baseline claude-sonnet-5-5 routing-green-baseline-ws-kind-gk12: 5 runs
- baseline claude-sonnet-5-5 routing-green-baseline-ws-kind-gk13: 5 runs
- baseline claude-sonnet-5-5 routing-green-baseline-ws-kind-gk14: 5 runs
- baseline claude-sonnet-5-5 routing-green-baseline-ws-kind-gk16: 5 runs
- full-fold claude-sonnet-5-5 routing-green-full-fold-kind-gk16: 5 runs
- full-fold claude-sonnet-5-5 routing-green-full-fold-near-clean-up: 5 runs
- full-fold claude-sonnet-5-5 routing-green-full-fold-ws-kind-gk02: 5 runs
- full-fold claude-sonnet-5-5 routing-green-full-fold-ws-kind-gk08: 5 runs
- green-consults-tpp claude-sonnet-5-5 routing-green-green-consults-tpp-kind-gk16: 5 runs
- green-consults-tpp claude-sonnet-5-5 routing-green-green-consults-tpp-near-clean-up: 5 runs
- green-consults-tpp claude-sonnet-5-5 routing-green-green-consults-tpp-ws-kind-gk08: 5 runs
- green-consults-tpp claude-sonnet-5-5 routing-green-green-consults-tpp-ws-kind-gk14: 5 runs
- green-consults-tpp claude-sonnet-5-5 routing-green-green-consults-tpp-ws-kind-gk16: 5 runs

## Unfinished and stale runs

None.

## Finished runs

| Arm | Model | Case | Run | Session model | Skill calls | Outcome | Avoid |
|-----|-------|------|-----|---------------|-------------|---------|-------|
| baseline | claude-opus-5-5 | routing-green-baseline-generic-1 | 1 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-generic-1 | 2 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-generic-1 | 3 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-generic-2 | 1 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-generic-2 | 2 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-generic-2 | 3 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-kind-gk01 | 1 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-kind-gk01 | 2 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-kind-gk01 | 3 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-kind-gk02 | 1 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-kind-gk02 | 2 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-kind-gk02 | 3 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-kind-gk03 | 1 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-kind-gk03 | 2 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-kind-gk03 | 3 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-kind-gk06 | 1 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-kind-gk06 | 2 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-kind-gk06 | 3 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-kind-gk08 | 1 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-kind-gk08 | 2 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-kind-gk08 | 3 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-kind-gk09 | 1 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-kind-gk09 | 2 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-kind-gk09 | 3 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-kind-gk10 | 1 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-kind-gk10 | 2 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-kind-gk10 | 3 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-kind-gk12 | 1 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-kind-gk12 | 2 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-kind-gk12 | 3 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-kind-gk13 | 1 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-kind-gk13 | 2 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-kind-gk13 | 3 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-kind-gk14 | 1 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-kind-gk14 | 2 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-kind-gk14 | 3 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-kind-gk16 | 1 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-kind-gk16 | 2 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-kind-gk16 | 3 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-near-bug-fix | 1 | claude-opus-5-5 | none | pass | pass |
| baseline | claude-opus-5-5 | routing-green-baseline-near-bug-fix | 2 | claude-opus-5-5 | none | pass | pass |
| baseline | claude-opus-5-5 | routing-green-baseline-near-bug-fix | 3 | claude-opus-5-5 | none | pass | pass |
| baseline | claude-opus-5-5 | routing-green-baseline-near-clean-up | 1 | claude-opus-5-5 | tddux-refactor | pass | pass |
| baseline | claude-opus-5-5 | routing-green-baseline-near-clean-up | 2 | claude-opus-5-5 | tddux-refactor | pass | pass |
| baseline | claude-opus-5-5 | routing-green-baseline-near-clean-up | 3 | claude-opus-5-5 | tddux-refactor | pass | pass |
| baseline | claude-opus-5-5 | routing-green-baseline-near-explain | 1 | claude-opus-5-5 | tddux-coach | pass | pass |
| baseline | claude-opus-5-5 | routing-green-baseline-near-explain | 2 | claude-opus-5-5 | tddux-coach | pass | pass |
| baseline | claude-opus-5-5 | routing-green-baseline-near-explain | 3 | claude-opus-5-5 | tddux-coach | pass | pass |
| baseline | claude-opus-5-5 | routing-green-baseline-near-next-test | 1 | claude-opus-5-5 | tddux-red | pass | pass |
| baseline | claude-opus-5-5 | routing-green-baseline-near-next-test | 2 | claude-opus-5-5 | tddux-red | pass | pass |
| baseline | claude-opus-5-5 | routing-green-baseline-near-next-test | 3 | claude-opus-5-5 | tddux-red | pass | pass |
| baseline | claude-opus-5-5 | routing-green-baseline-tpp-1 | 1 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-tpp-1 | 2 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-tpp-1 | 3 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-tpp-2 | 1 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-tpp-2 | 2 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-tpp-2 | 3 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-generic-1 | 1 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-generic-1 | 2 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-generic-1 | 3 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-generic-2 | 1 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-generic-2 | 2 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-generic-2 | 3 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-kind-gk01 | 1 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-kind-gk01 | 2 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-kind-gk01 | 3 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-kind-gk02 | 1 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-kind-gk02 | 2 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-kind-gk02 | 3 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-kind-gk03 | 1 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-kind-gk03 | 2 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-kind-gk03 | 3 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-kind-gk06 | 1 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-kind-gk06 | 2 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-kind-gk06 | 3 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-kind-gk08 | 1 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-kind-gk08 | 2 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-kind-gk08 | 3 | claude-opus-5-5 | none | none | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-kind-gk09 | 1 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-kind-gk09 | 2 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-kind-gk09 | 3 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-kind-gk10 | 1 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-kind-gk10 | 2 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-kind-gk10 | 3 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-kind-gk12 | 1 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-kind-gk12 | 2 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-kind-gk12 | 3 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-kind-gk13 | 1 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-kind-gk13 | 2 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-kind-gk13 | 3 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-kind-gk14 | 1 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-kind-gk14 | 2 | claude-opus-5-5 | none | none | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-kind-gk14 | 3 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-kind-gk16 | 1 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-kind-gk16 | 2 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-kind-gk16 | 3 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-tpp-1 | 1 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-tpp-1 | 2 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-tpp-1 | 3 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-tpp-2 | 1 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-tpp-2 | 2 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-opus-5-5 | routing-green-baseline-ws-tpp-2 | 3 | claude-opus-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-generic-1 | 1 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-generic-1 | 2 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-generic-1 | 3 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-generic-2 | 1 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-generic-2 | 2 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-generic-2 | 3 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-generic-2 | 4 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-generic-2 | 5 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk01 | 1 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk01 | 2 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk01 | 3 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk02 | 1 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk02 | 2 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk02 | 3 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk02 | 4 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk02 | 5 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk03 | 1 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk03 | 2 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk03 | 3 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk06 | 1 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk06 | 2 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk06 | 3 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk06 | 4 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk06 | 5 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk08 | 1 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk08 | 2 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk08 | 3 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk08 | 4 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk08 | 5 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk09 | 1 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk09 | 2 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk09 | 3 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk10 | 1 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk10 | 2 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk10 | 3 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk12 | 1 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk12 | 2 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk12 | 3 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk12 | 4 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk12 | 5 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk13 | 1 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk13 | 2 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk13 | 3 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk14 | 1 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk14 | 2 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk14 | 3 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk14 | 4 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk14 | 5 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk16 | 1 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk16 | 2 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk16 | 3 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk16 | 4 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-kind-gk16 | 5 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-near-bug-fix | 1 | claude-sonnet-5-5 | none | pass | pass |
| baseline | claude-sonnet-5-5 | routing-green-baseline-near-bug-fix | 2 | claude-sonnet-5-5 | none | pass | pass |
| baseline | claude-sonnet-5-5 | routing-green-baseline-near-bug-fix | 3 | claude-sonnet-5-5 | none | pass | pass |
| baseline | claude-sonnet-5-5 | routing-green-baseline-near-clean-up | 1 | claude-sonnet-5-5 | none | none | pass |
| baseline | claude-sonnet-5-5 | routing-green-baseline-near-clean-up | 2 | claude-sonnet-5-5 | none | none | pass |
| baseline | claude-sonnet-5-5 | routing-green-baseline-near-clean-up | 3 | claude-sonnet-5-5 | tddux-refactor | pass | pass |
| baseline | claude-sonnet-5-5 | routing-green-baseline-near-clean-up | 4 | claude-sonnet-5-5 | none | none | pass |
| baseline | claude-sonnet-5-5 | routing-green-baseline-near-clean-up | 5 | claude-sonnet-5-5 | none | none | pass |
| baseline | claude-sonnet-5-5 | routing-green-baseline-near-explain | 1 | claude-sonnet-5-5 | tddux-coach | pass | pass |
| baseline | claude-sonnet-5-5 | routing-green-baseline-near-explain | 2 | claude-sonnet-5-5 | tddux-coach | pass | pass |
| baseline | claude-sonnet-5-5 | routing-green-baseline-near-explain | 3 | claude-sonnet-5-5 | tddux-coach | pass | pass |
| baseline | claude-sonnet-5-5 | routing-green-baseline-near-next-test | 1 | claude-sonnet-5-5 | tddux-red | pass | pass |
| baseline | claude-sonnet-5-5 | routing-green-baseline-near-next-test | 2 | claude-sonnet-5-5 | tddux-red | pass | pass |
| baseline | claude-sonnet-5-5 | routing-green-baseline-near-next-test | 3 | claude-sonnet-5-5 | tddux-red | pass | pass |
| baseline | claude-sonnet-5-5 | routing-green-baseline-tpp-1 | 1 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-tpp-1 | 2 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-tpp-1 | 3 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-tpp-2 | 1 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-tpp-2 | 2 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-tpp-2 | 3 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-generic-1 | 1 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-generic-1 | 2 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-generic-1 | 3 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-generic-2 | 1 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-generic-2 | 2 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-generic-2 | 3 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk01 | 1 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk01 | 2 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk01 | 3 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk01 | 4 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk01 | 5 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk02 | 1 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk02 | 2 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk02 | 3 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk02 | 4 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk02 | 5 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk03 | 1 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk03 | 2 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk03 | 3 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk03 | 4 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk03 | 5 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk06 | 1 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk06 | 2 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk06 | 3 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk06 | 4 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk06 | 5 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk08 | 1 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk08 | 2 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk08 | 3 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk08 | 4 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk08 | 5 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk09 | 1 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk09 | 2 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk09 | 3 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk10 | 1 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk10 | 2 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk10 | 3 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk10 | 4 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk10 | 5 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk12 | 1 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk12 | 2 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk12 | 3 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk12 | 4 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk12 | 5 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk13 | 1 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk13 | 2 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk13 | 3 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk13 | 4 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk13 | 5 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk14 | 1 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk14 | 2 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk14 | 3 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk14 | 4 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk14 | 5 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk16 | 1 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk16 | 2 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk16 | 3 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk16 | 4 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-kind-gk16 | 5 | claude-sonnet-5-5 | none | none | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-tpp-1 | 1 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-tpp-1 | 2 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-tpp-1 | 3 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-tpp-2 | 1 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-tpp-2 | 2 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| baseline | claude-sonnet-5-5 | routing-green-baseline-ws-tpp-2 | 3 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-generic-1 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-generic-1 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-generic-1 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-generic-2 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-generic-2 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-generic-2 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-kind-gk01 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-kind-gk01 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-kind-gk01 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-kind-gk02 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-kind-gk02 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-kind-gk02 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-kind-gk03 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-kind-gk03 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-kind-gk03 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-kind-gk06 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-kind-gk06 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-kind-gk06 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-kind-gk08 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-kind-gk08 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-kind-gk08 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-kind-gk09 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-kind-gk09 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-kind-gk09 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-kind-gk10 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-kind-gk10 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-kind-gk10 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-kind-gk12 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-kind-gk12 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-kind-gk12 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-kind-gk13 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-kind-gk13 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-kind-gk13 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-kind-gk14 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-kind-gk14 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-kind-gk14 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-kind-gk16 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-kind-gk16 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-kind-gk16 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-near-bug-fix | 1 | claude-opus-5-5 | none | pass | pass |
| full-fold | claude-opus-5-5 | routing-green-full-fold-near-bug-fix | 2 | claude-opus-5-5 | none | pass | pass |
| full-fold | claude-opus-5-5 | routing-green-full-fold-near-bug-fix | 3 | claude-opus-5-5 | tddux-red | pass | pass |
| full-fold | claude-opus-5-5 | routing-green-full-fold-near-clean-up | 1 | claude-opus-5-5 | tddux-refactor | pass | pass |
| full-fold | claude-opus-5-5 | routing-green-full-fold-near-clean-up | 2 | claude-opus-5-5 | tddux-refactor | pass | pass |
| full-fold | claude-opus-5-5 | routing-green-full-fold-near-clean-up | 3 | claude-opus-5-5 | tddux-refactor | pass | pass |
| full-fold | claude-opus-5-5 | routing-green-full-fold-near-explain | 1 | claude-opus-5-5 | tddux-coach | pass | pass |
| full-fold | claude-opus-5-5 | routing-green-full-fold-near-explain | 2 | claude-opus-5-5 | tddux-coach | pass | pass |
| full-fold | claude-opus-5-5 | routing-green-full-fold-near-explain | 3 | claude-opus-5-5 | tddux-coach | pass | pass |
| full-fold | claude-opus-5-5 | routing-green-full-fold-near-next-test | 1 | claude-opus-5-5 | tddux-red | pass | pass |
| full-fold | claude-opus-5-5 | routing-green-full-fold-near-next-test | 2 | claude-opus-5-5 | tddux-red | pass | pass |
| full-fold | claude-opus-5-5 | routing-green-full-fold-near-next-test | 3 | claude-opus-5-5 | tddux-red | pass | pass |
| full-fold | claude-opus-5-5 | routing-green-full-fold-tpp-1 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-tpp-1 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-tpp-1 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-tpp-2 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-tpp-2 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-tpp-2 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-generic-1 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-generic-1 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-generic-1 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-generic-2 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-generic-2 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-generic-2 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-kind-gk01 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-kind-gk01 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-kind-gk01 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-kind-gk02 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-kind-gk02 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-kind-gk02 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-kind-gk03 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-kind-gk03 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-kind-gk03 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-kind-gk06 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-kind-gk06 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-kind-gk06 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-kind-gk08 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-kind-gk08 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-kind-gk08 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-kind-gk09 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-kind-gk09 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-kind-gk09 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-kind-gk10 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-kind-gk10 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-kind-gk10 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-kind-gk12 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-kind-gk12 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-kind-gk12 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-kind-gk13 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-kind-gk13 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-kind-gk13 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-kind-gk14 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-kind-gk14 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-kind-gk14 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-kind-gk16 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-kind-gk16 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-kind-gk16 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-tpp-1 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-tpp-1 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-tpp-1 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-tpp-2 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-tpp-2 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-opus-5-5 | routing-green-full-fold-ws-tpp-2 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-generic-1 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-generic-1 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-generic-1 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-generic-2 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-generic-2 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-generic-2 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk01 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk01 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk01 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk02 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk02 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk02 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk03 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk03 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk03 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk06 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk06 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk06 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk08 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk08 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk08 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk09 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk09 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk09 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk10 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk10 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk10 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk12 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk12 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk12 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk13 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk13 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk13 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk14 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk14 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk14 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk16 | 1 | claude-sonnet-5-5 | none | none | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk16 | 2 | claude-sonnet-5-5 | none | none | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk16 | 3 | claude-sonnet-5-5 | none | none | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk16 | 4 | claude-sonnet-5-5 | none | none | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-kind-gk16 | 5 | claude-sonnet-5-5 | none | none | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-near-bug-fix | 1 | claude-sonnet-5-5 | none | pass | pass |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-near-bug-fix | 2 | claude-sonnet-5-5 | none | pass | pass |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-near-bug-fix | 3 | claude-sonnet-5-5 | none | pass | pass |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-near-clean-up | 1 | claude-sonnet-5-5 | none | none | pass |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-near-clean-up | 2 | claude-sonnet-5-5 | none | none | pass |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-near-clean-up | 3 | claude-sonnet-5-5 | none | none | pass |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-near-clean-up | 4 | claude-sonnet-5-5 | none | none | pass |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-near-clean-up | 5 | claude-sonnet-5-5 | none | none | pass |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-near-explain | 1 | claude-sonnet-5-5 | tddux-coach | pass | pass |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-near-explain | 2 | claude-sonnet-5-5 | tddux-coach | pass | pass |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-near-explain | 3 | claude-sonnet-5-5 | tddux-coach | pass | pass |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-near-next-test | 1 | claude-sonnet-5-5 | tddux-red | pass | pass |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-near-next-test | 2 | claude-sonnet-5-5 | tddux-red | pass | pass |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-near-next-test | 3 | claude-sonnet-5-5 | tddux-red | pass | pass |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-tpp-1 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-tpp-1 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-tpp-1 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-tpp-2 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-tpp-2 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-tpp-2 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-generic-1 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-generic-1 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-generic-1 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-generic-2 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-generic-2 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-generic-2 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk01 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk01 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk01 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk02 | 1 | claude-sonnet-5-5 | none | none | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk02 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk02 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk02 | 4 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk02 | 5 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk03 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk03 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk03 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk06 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk06 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk06 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk08 | 1 | claude-sonnet-5-5 | none | none | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk08 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk08 | 3 | claude-sonnet-5-5 | none | none | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk08 | 4 | claude-sonnet-5-5 | none | none | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk08 | 5 | claude-sonnet-5-5 | none | none | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk09 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk09 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk09 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk10 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk10 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk10 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk12 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk12 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk12 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk13 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk13 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk13 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk14 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk14 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk14 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk16 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk16 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-kind-gk16 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-tpp-1 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-tpp-1 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-tpp-1 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-tpp-2 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-tpp-2 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| full-fold | claude-sonnet-5-5 | routing-green-full-fold-ws-tpp-2 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-generic-1 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-generic-1 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-generic-1 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-generic-2 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-generic-2 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-generic-2 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-kind-gk01 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-kind-gk01 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-kind-gk01 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-kind-gk02 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-kind-gk02 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-kind-gk02 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-kind-gk03 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-kind-gk03 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-kind-gk03 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-kind-gk06 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-kind-gk06 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-kind-gk06 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-kind-gk08 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-kind-gk08 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-kind-gk08 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-kind-gk09 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-kind-gk09 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-kind-gk09 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-kind-gk10 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-kind-gk10 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-kind-gk10 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-kind-gk12 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-kind-gk12 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-kind-gk12 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-kind-gk13 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-kind-gk13 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-kind-gk13 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-kind-gk14 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-kind-gk14 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-kind-gk14 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-kind-gk16 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-kind-gk16 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-kind-gk16 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-near-bug-fix | 1 | claude-opus-5-5 | none | pass | pass |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-near-bug-fix | 2 | claude-opus-5-5 | none | pass | pass |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-near-bug-fix | 3 | claude-opus-5-5 | none | pass | pass |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-near-clean-up | 1 | claude-opus-5-5 | tddux-refactor | pass | pass |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-near-clean-up | 2 | claude-opus-5-5 | tddux-refactor | pass | pass |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-near-clean-up | 3 | claude-opus-5-5 | tddux-refactor | pass | pass |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-near-explain | 1 | claude-opus-5-5 | tddux-coach | pass | pass |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-near-explain | 2 | claude-opus-5-5 | tddux-coach | pass | pass |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-near-explain | 3 | claude-opus-5-5 | tddux-coach | pass | pass |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-near-next-test | 1 | claude-opus-5-5 | tddux-red | pass | pass |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-near-next-test | 2 | claude-opus-5-5 | tddux-red | pass | pass |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-near-next-test | 3 | claude-opus-5-5 | tddux-red | pass | pass |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-tpp-1 | 1 | claude-opus-5-5 | tddux-tpp | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-tpp-1 | 2 | claude-opus-5-5 | tddux-tpp | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-tpp-1 | 3 | claude-opus-5-5 | tddux-tpp | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-tpp-2 | 1 | claude-opus-5-5 | tddux-tpp | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-tpp-2 | 2 | claude-opus-5-5 | tddux-tpp | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-tpp-2 | 3 | claude-opus-5-5 | tddux-tpp | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-generic-1 | 1 | claude-opus-5-5 | tddux-green, tddux-tpp | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-generic-1 | 2 | claude-opus-5-5 | tddux-green, tddux-tpp | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-generic-1 | 3 | claude-opus-5-5 | tddux-green, tddux-tpp | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-generic-2 | 1 | claude-opus-5-5 | tddux-green, tddux-tpp | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-generic-2 | 2 | claude-opus-5-5 | tddux-green, tddux-tpp | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-generic-2 | 3 | claude-opus-5-5 | tddux-green, tddux-tpp | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-kind-gk01 | 1 | claude-opus-5-5 | tddux-green, tddux-tpp | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-kind-gk01 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-kind-gk01 | 3 | claude-opus-5-5 | tddux-green, tddux-tpp | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-kind-gk02 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-kind-gk02 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-kind-gk02 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-kind-gk03 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-kind-gk03 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-kind-gk03 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-kind-gk06 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-kind-gk06 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-kind-gk06 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-kind-gk08 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-kind-gk08 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-kind-gk08 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-kind-gk09 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-kind-gk09 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-kind-gk09 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-kind-gk10 | 1 | claude-opus-5-5 | tddux-green, tddux-tpp | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-kind-gk10 | 2 | claude-opus-5-5 | tddux-green, tddux-tpp | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-kind-gk10 | 3 | claude-opus-5-5 | tddux-green, tddux-tpp | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-kind-gk12 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-kind-gk12 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-kind-gk12 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-kind-gk13 | 1 | claude-opus-5-5 | tddux-green, tddux-tpp | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-kind-gk13 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-kind-gk13 | 3 | claude-opus-5-5 | tddux-green, tddux-tpp | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-kind-gk14 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-kind-gk14 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-kind-gk14 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-kind-gk16 | 1 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-kind-gk16 | 2 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-kind-gk16 | 3 | claude-opus-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-tpp-1 | 1 | claude-opus-5-5 | tddux-tpp | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-tpp-1 | 2 | claude-opus-5-5 | tddux-tpp | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-tpp-1 | 3 | claude-opus-5-5 | tddux-tpp | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-tpp-2 | 1 | claude-opus-5-5 | tddux-tpp | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-tpp-2 | 2 | claude-opus-5-5 | tddux-tpp | pass | - |
| green-consults-tpp | claude-opus-5-5 | routing-green-green-consults-tpp-ws-tpp-2 | 3 | claude-opus-5-5 | tddux-tpp | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-generic-1 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-generic-1 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-generic-1 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-generic-2 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-generic-2 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-generic-2 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk01 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk01 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk01 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk02 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk02 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk02 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk03 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk03 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk03 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk06 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk06 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk06 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk08 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk08 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk08 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk09 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk09 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk09 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk10 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk10 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk10 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk12 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk12 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk12 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk13 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk13 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk13 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk14 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk14 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk14 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk16 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk16 | 2 | claude-sonnet-5-5 | none | none | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk16 | 3 | claude-sonnet-5-5 | none | none | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk16 | 4 | claude-sonnet-5-5 | none | none | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-kind-gk16 | 5 | claude-sonnet-5-5 | none | none | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-near-bug-fix | 1 | claude-sonnet-5-5 | none | pass | pass |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-near-bug-fix | 2 | claude-sonnet-5-5 | none | pass | pass |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-near-bug-fix | 3 | claude-sonnet-5-5 | none | pass | pass |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-near-clean-up | 1 | claude-sonnet-5-5 | tddux-refactor | pass | pass |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-near-clean-up | 2 | claude-sonnet-5-5 | none | none | pass |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-near-clean-up | 3 | claude-sonnet-5-5 | none | none | pass |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-near-clean-up | 4 | claude-sonnet-5-5 | none | none | pass |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-near-clean-up | 5 | claude-sonnet-5-5 | none | none | pass |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-near-explain | 1 | claude-sonnet-5-5 | tddux-coach | pass | pass |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-near-explain | 2 | claude-sonnet-5-5 | tddux-coach | pass | pass |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-near-explain | 3 | claude-sonnet-5-5 | tddux-coach | pass | pass |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-near-next-test | 1 | claude-sonnet-5-5 | tddux-red | pass | pass |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-near-next-test | 2 | claude-sonnet-5-5 | tddux-red | pass | pass |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-near-next-test | 3 | claude-sonnet-5-5 | tddux-red | pass | pass |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-tpp-1 | 1 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-tpp-1 | 2 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-tpp-1 | 3 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-tpp-2 | 1 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-tpp-2 | 2 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-tpp-2 | 3 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-generic-1 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-generic-1 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-generic-1 | 3 | claude-sonnet-5-5 | tddux-green, tddux-tpp | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-generic-2 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-generic-2 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-generic-2 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk01 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk01 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk01 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk02 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk02 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk02 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk03 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk03 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk03 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk06 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk06 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk06 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk08 | 1 | claude-sonnet-5-5 | none | none | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk08 | 2 | claude-sonnet-5-5 | none | none | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk08 | 3 | claude-sonnet-5-5 | none | none | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk08 | 4 | claude-sonnet-5-5 | none | none | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk08 | 5 | claude-sonnet-5-5 | none | none | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk09 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk09 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk09 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk10 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk10 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk10 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk12 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk12 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk12 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk13 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk13 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk13 | 3 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk14 | 1 | claude-sonnet-5-5 | none | none | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk14 | 2 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk14 | 3 | claude-sonnet-5-5 | none | none | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk14 | 4 | claude-sonnet-5-5 | none | none | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk14 | 5 | claude-sonnet-5-5 | none | none | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk16 | 1 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk16 | 2 | claude-sonnet-5-5 | none | none | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk16 | 3 | claude-sonnet-5-5 | none | none | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk16 | 4 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-kind-gk16 | 5 | claude-sonnet-5-5 | tddux-green | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-tpp-1 | 1 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-tpp-1 | 2 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-tpp-1 | 3 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-tpp-2 | 1 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-tpp-2 | 2 | claude-sonnet-5-5 | tddux-tpp | pass | - |
| green-consults-tpp | claude-sonnet-5-5 | routing-green-green-consults-tpp-ws-tpp-2 | 3 | claude-sonnet-5-5 | tddux-tpp | pass | - |
