# 36-03 cycle log

BASE: ed66d4049a8334ff60c8d96baf671ecaf53d35f4

Baselines at BASE (each command run once from the repo root):

1. `node --test tools/evals/aggregate.test.ts`: `tests 46`, `pass 46`, `fail 0`
2. `node --test tools/evals/first-skill.test.ts`: `tests 46`, `pass 46`, `fail 0`
3. `node tools/evals/check-cases.ts`: `check-cases: OK - 39 suites, 265 cases, 168 grader definitions, 172 fixtures`
4. `git rev-parse HEAD`: `ed66d4049a8334ff60c8d96baf671ecaf53d35f4`

Red runs: `node --test --test-reporter=tap --test-name-pattern=<pattern> <file>` (the pattern before the file, as in
36-02: Node.js 26 reads no option after the file). A symbol a test needs that did not exist yet got a not-implemented
stub first, so each red is a failure in the code under test, not an import error.

Suite data, no cycle: the three plugin-eval suite.json files gained their `substance` lists; `check-cases` still
printed the BASE OK line.

## Cycles

1 | aggregate.test.ts `passCounts counts the cases with some passing run as Pass@k and the cases whose every run passed as Pass^k` | red: `# fail 1` / `error: 'not implemented'` | green: passCounts filters the cases with some passing run and the cases with every run passing | refactor: none
refactor (green bar) | first-skill.ts `rate` | Substitute Algorithm: its own some/every counting replaced by `passCounts` from aggregate.ts (D-24); `node --test tools/evals/first-skill.test.ts` 46 of 46 before and after; the mixed-set expectations (`passAtK: 2, passHatK: 1`, `passAtK: 1, passHatK: 0`) already pin the shared definition, unchanged
2 | aggregate.test.ts `a slim case passes the substance scope on its substance graders alone, whatever its GREEN-line grader says` | red: `# fail 1` / `Expected values to be strictly deep-equal:` (actual `[]`; Summary.passRates was a stub `[]`). A first red failed for a wrong reason (my test grader `max: 0` with the default `min: 1`, refused by readGrader); the test grader became `type: tests_unchanged` and the red was re-run before any code | green: `substanceNames(run, defs)` (slim frontmatter flags, else the suite's list) and `passRates(rows, 'substance', counted)`, grouping per suite, arm, side and model and counting through passCounts; the per-side split came out of graderCounts as `sidesOf`, and the case grader read moved into one cached `recordedGraders` reader that skillGraders and the substance scope share, so a case's graders are still read once | refactor: Extract Function (`sidesOf`, `recordedGraders`), made in the green edit; nothing else named
test-after | aggregate.test.ts `a plugin-eval suite counts the graders its suite.json lists as substance, with and without side each in its own row` | the plugin-eval list as the substance source and one row per side; passed on its first run (after a setup fix: the test wrote no grader text for edited-production), then red on a seeded wrong change (substanceNames read the frontmatter flags for every backend): `# fail 1` / `Expected values to be strictly deep-equal:` (actual `[]`); put back with Edit
test-after | aggregate.test.ts `a case with no substance grader is left out of the substance scope, not counted as passing` | a side with no counted verdict adds no run; passed on its first run, then red on a seeded wrong change (the skip compared with -1): `# fail 1` / `Expected values to be strictly deep-equal:` (cases 2, Pass@k 1, Pass^k 1); put back with Edit
3 | aggregate.test.ts `RESULTS.md opens with the substance-only section, Pass@k and Pass^k per suite, arm, side and model, no non-substance grader in it` | red: `# fail 1` / `Expected values to be strictly equal:` (first heading `## Arm head`) | green: renderResults pushes `## Substance-only (headline)` right after the title and the partial line, one row per substance PassRate as `k/cases`, or `No case has a substance grader.`; the two tests that pin the whole RESULTS.md text gained the section in front, their other assertions unchanged (render-full now sets two substance rows, so the table renders in full) | refactor: none
