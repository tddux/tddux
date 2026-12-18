# 36-05 cycle log

BASE: b60274d4fbb87aa4f8a3dc855b6f25a10bc3b887

Baselines at BASE (each command run once, from the repo root):

1. `node tools/evals/check-cases.ts`: `check-cases: OK - 42 suites, 268 cases, 172 grader definitions, 173 fixtures`
2. `node --test --test-reporter=tap tools/evals/integrity.test.ts`: `# tests 6`, `# pass 6`, `# fail 0`
3. `node --test tools/evals/templates.test.ts`: 33 tests, 0 fail
4. `node --test tools/evals/apply-suites.test.ts`: 38 tests, 0 fail
5. `git rev-parse HEAD`: `b60274d4fbb87aa4f8a3dc855b6f25a10bc3b887`

Format: `<n> | <test> | red: <summary> / <failure line> | green: <change> | refactor: <name or none>`, and
`test-after | <test> | <behavior it pins>`. Each red run is `node --test --test-reporter=tap
--test-name-pattern=<pattern> <file>`, the pattern before the file (on Node.js 26 an option after the file is not
read, as 36-02's log records).

## Cycles

Task 1 (R3 (a), the importer run):

1 | templates.test.ts `the committed recipe gilded-rose-ts-importer-red is gilded-rose-ts-conjured-red-green with the red spec test/vitest/conjured.spec.ts and the overlays listed` (new table `checkRecipes`) | red: `# fail 1` / `Expected values to be strictly deep-equal` (`+ undefined`: no such recipe) | green: `overlays/importer-red/test/vitest/quality-floor.spec.ts` (three items at sell-in 5 and quality 1, the Conjured Mana Cake among them, each to stop at quality 0: the kata's rule that quality is never negative) and the recipe, the conjured-red-green one with `overlays/importer-red` appended, at the end of templates.json; the committed-templates test's key list gains the table's names | refactor: none
