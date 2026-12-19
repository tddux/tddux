# 36 A4 Word Wrap cycle log (spent-budget case rebuilt on a Word Wrap template)

BASE: cd865994

Format: `<n> | <test> | red: <summary> / <failure line> | green: <change> | refactor: <name or none>`. Each run is
`node --test --test-reporter=tap [--test-name-pattern=<pattern>] <file>` from `tools/evals`. Local and unmetered.

## Cycles

R0 | refactor on a green bar before the cycles: Rename the case folder `apply-loop-spent-budget-conjured-brie` to `apply-loop-spent-budget-word-wrap` (`git mv`), and the four paths that name it (grade.test.ts no-git-undo and no-second-skip tables, the three seeded expect.json files) | after: integrity.test.ts `# pass 31`, `# fail 0`; grade.test.ts (the two tests that read the case's graders) `# pass 2`, `# fail 0`; `node check-cases.ts`: `check-cases: OK - 49 suites, 278 cases, 200 grader definitions, 201 fixtures`
