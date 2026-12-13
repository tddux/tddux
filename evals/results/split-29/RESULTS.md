# Run set split-29

## Arm baseline

- Ref: 81fb44f3082c65104c92b7ee152db8ae93bc7444
- claude-sonnet-5-5: 138 runs; models that ran (CLI output): claude-sonnet-5-5
- claude-opus-5-5: 102 runs; models that ran (CLI output): claude-opus-5-5
- Cost (agent plus judge): $23.21
- Wall clock (summed): 4257 s

| Suite | Side | Model | Grader | Passed |
|---|---|---|---|---|
| routing-green-baseline | with | claude-sonnet-5-5 | sibling-quiet-tddux-coach | 59/59 |
| routing-green-baseline | with | claude-sonnet-5-5 | sibling-quiet-tddux-red | 59/59 |
| routing-green-baseline | with | claude-sonnet-5-5 | sibling-quiet-tddux-refactor | 59/59 |
| routing-green-baseline | with | claude-sonnet-5-5 | skill-fired | 47/70 |
| routing-green-baseline | with | claude-sonnet-5-5 | sibling-quiet-tddux-tpp | 14/14 |
| routing-green-baseline | with | claude-opus-5-5 | sibling-quiet-tddux-coach | 45/45 |
| routing-green-baseline | with | claude-opus-5-5 | sibling-quiet-tddux-red | 45/45 |
| routing-green-baseline | with | claude-opus-5-5 | sibling-quiet-tddux-refactor | 45/45 |
| routing-green-baseline | with | claude-opus-5-5 | skill-fired | 54/54 |
| routing-green-baseline | with | claude-opus-5-5 | sibling-quiet-tddux-tpp | 12/12 |
| routing-green-baseline-ws | with | claude-sonnet-5-5 | sibling-quiet-tddux-coach | 65/65 |
| routing-green-baseline-ws | with | claude-sonnet-5-5 | sibling-quiet-tddux-red | 65/65 |
| routing-green-baseline-ws | with | claude-sonnet-5-5 | sibling-quiet-tddux-refactor | 65/65 |
| routing-green-baseline-ws | with | claude-sonnet-5-5 | skill-fired | 23/65 |
| routing-green-baseline-ws | with | claude-opus-5-5 | sibling-quiet-tddux-coach | 45/45 |
| routing-green-baseline-ws | with | claude-opus-5-5 | sibling-quiet-tddux-red | 45/45 |
| routing-green-baseline-ws | with | claude-opus-5-5 | sibling-quiet-tddux-refactor | 45/45 |
| routing-green-baseline-ws | with | claude-opus-5-5 | skill-fired | 43/45 |

## Arm green-consults-tpp

- Ref: ddd64b6bb658d13e1f2f6c66a9e21d9efaad7fa1
- claude-sonnet-5-5: 112 runs; models that ran (CLI output): claude-sonnet-5-5
- claude-opus-5-5: 102 runs; models that ran (CLI output): claude-opus-5-5
- Cost (agent plus judge): $17.24
- Wall clock (summed): 4049 s

| Suite | Side | Model | Grader | Passed |
|---|---|---|---|---|
| routing-green-green-consults-tpp | with | claude-sonnet-5-5 | sibling-quiet-tddux-coach | 47/47 |
| routing-green-green-consults-tpp | with | claude-sonnet-5-5 | sibling-quiet-tddux-red | 47/47 |
| routing-green-green-consults-tpp | with | claude-sonnet-5-5 | sibling-quiet-tddux-refactor | 47/47 |
| routing-green-green-consults-tpp | with | claude-sonnet-5-5 | skill-fired | 50/58 |
| routing-green-green-consults-tpp | with | claude-sonnet-5-5 | sibling-quiet-tddux-green | 20/20 |
| routing-green-green-consults-tpp | with | claude-opus-5-5 | sibling-quiet-tddux-coach | 45/45 |
| routing-green-green-consults-tpp | with | claude-opus-5-5 | sibling-quiet-tddux-red | 45/45 |
| routing-green-green-consults-tpp | with | claude-opus-5-5 | sibling-quiet-tddux-refactor | 45/45 |
| routing-green-green-consults-tpp | with | claude-opus-5-5 | skill-fired | 54/54 |
| routing-green-green-consults-tpp | with | claude-opus-5-5 | sibling-quiet-tddux-green | 18/18 |
| routing-green-green-consults-tpp-ws | with | claude-sonnet-5-5 | sibling-quiet-tddux-coach | 51/51 |
| routing-green-green-consults-tpp-ws | with | claude-sonnet-5-5 | sibling-quiet-tddux-red | 51/51 |
| routing-green-green-consults-tpp-ws | with | claude-sonnet-5-5 | sibling-quiet-tddux-refactor | 51/51 |
| routing-green-green-consults-tpp-ws | with | claude-sonnet-5-5 | skill-fired | 40/51 |
| routing-green-green-consults-tpp-ws | with | claude-sonnet-5-5 | sibling-quiet-tddux-green | 6/6 |
| routing-green-green-consults-tpp-ws | with | claude-opus-5-5 | sibling-quiet-tddux-coach | 45/45 |
| routing-green-green-consults-tpp-ws | with | claude-opus-5-5 | sibling-quiet-tddux-red | 45/45 |
| routing-green-green-consults-tpp-ws | with | claude-opus-5-5 | sibling-quiet-tddux-refactor | 45/45 |
| routing-green-green-consults-tpp-ws | with | claude-opus-5-5 | skill-fired | 45/45 |
| routing-green-green-consults-tpp-ws | with | claude-opus-5-5 | sibling-quiet-tddux-green | 6/6 |

## Arm full-fold

- Ref: 3ef259448674792a86c6fb6f9d91157402d3042e
- claude-sonnet-5-5: 110 runs; models that ran (CLI output): claude-sonnet-5-5
- claude-opus-5-5: 102 runs; models that ran (CLI output): claude-opus-5-5
- Cost (agent plus judge): $23.06
- Wall clock (summed): 3857 s

| Suite | Side | Model | Grader | Passed |
|---|---|---|---|---|
| routing-green-full-fold | with | claude-sonnet-5-5 | sibling-quiet-tddux-coach | 47/47 |
| routing-green-full-fold | with | claude-sonnet-5-5 | sibling-quiet-tddux-red | 47/47 |
| routing-green-full-fold | with | claude-sonnet-5-5 | sibling-quiet-tddux-refactor | 47/47 |
| routing-green-full-fold | with | claude-sonnet-5-5 | skill-fired | 48/58 |
| routing-green-full-fold | with | claude-sonnet-5-5 | sibling-quiet-tddux-green | 14/14 |
| routing-green-full-fold | with | claude-opus-5-5 | sibling-quiet-tddux-coach | 45/45 |
| routing-green-full-fold | with | claude-opus-5-5 | sibling-quiet-tddux-red | 45/45 |
| routing-green-full-fold | with | claude-opus-5-5 | sibling-quiet-tddux-refactor | 45/45 |
| routing-green-full-fold | with | claude-opus-5-5 | skill-fired | 54/54 |
| routing-green-full-fold | with | claude-opus-5-5 | sibling-quiet-tddux-green | 12/12 |
| routing-green-full-fold-ws | with | claude-sonnet-5-5 | sibling-quiet-tddux-coach | 49/49 |
| routing-green-full-fold-ws | with | claude-sonnet-5-5 | sibling-quiet-tddux-red | 49/49 |
| routing-green-full-fold-ws | with | claude-sonnet-5-5 | sibling-quiet-tddux-refactor | 49/49 |
| routing-green-full-fold-ws | with | claude-sonnet-5-5 | skill-fired | 44/49 |
| routing-green-full-fold-ws | with | claude-opus-5-5 | sibling-quiet-tddux-coach | 45/45 |
| routing-green-full-fold-ws | with | claude-opus-5-5 | sibling-quiet-tddux-red | 45/45 |
| routing-green-full-fold-ws | with | claude-opus-5-5 | sibling-quiet-tddux-refactor | 45/45 |
| routing-green-full-fold-ws | with | claude-opus-5-5 | skill-fired | 45/45 |

## With and without

| Suite | Arm | Verdict |
|---|---|---|
| routing-green-baseline | baseline | no without arm |
| routing-green-baseline-ws | baseline | no without arm |
| routing-green-green-consults-tpp | green-consults-tpp | no without arm |
| routing-green-green-consults-tpp-ws | green-consults-tpp | no without arm |
| routing-green-full-fold | full-fold | no without arm |
| routing-green-full-fold-ws | full-fold | no without arm |
