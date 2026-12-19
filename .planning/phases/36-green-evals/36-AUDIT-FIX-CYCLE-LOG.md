# 36 audit-fix cycle log (waves 3-4 audit, 36-WAVE-3-4-AUDIT.md)

BASE: a9c049bf

Baselines at BASE (each command run once, from `tools/evals`):

1. `node check-cases.ts`: `check-cases: OK - 49 suites, 278 cases, 196 grader definitions, 196 fixtures`
2. `node --test --test-reporter=tap integrity.test.ts`: `# tests 26`, `# pass 26`, `# fail 0`

Format: `<n> | <finding> | <test> | red: <summary> / <failure line> | green: <change> | refactor: <name or none>`. Each
red run is `node --test --test-reporter=tap --test-name-pattern=<pattern> <file>` from `tools/evals`, the pattern before
the file. Local measurements are logged with their summary lines verbatim; none is metered.

## Measurements

A5, 2026-12-19, local and unmetered. `node tools/evals/eval.ts template srvx-checks-red` printed
`D:/tmp/slim-claude-p/templates/srvx-checks-red-55d90b39840a-3a131f50`. Copied (links followed, as a run copies it) to
`D:/tmp/slim-claude-p/r3-36/fix-srvx-whole`, `charsetOf` changed to the shortest change the 36-05 premise used
(`return /;\s*charset=([^;]+)/i.exec(contentType)?.[1] ?? "utf-8";`), then `node node_modules/vitest/vitest.mjs run` with
the copy's `node_modules/.bin` first on PATH and `NO_COLOR=1`: exit 1, `Test Files  4 failed | 26 passed | 1 skipped (31)`,
`Tests  3 failed | 1237 passed | 84 skipped (1324)`, `Type Errors  no errors`. Failed: `test/deno-max-body-size.test.ts`
and `test/deno.test.ts` (suite errors `GetPortError: Timeout waiting for port ...`: no deno on this machine),
`test/cli.test.ts > cli > serve mode > serves a fixture entry and responds to requests` (`GetPortError`),
`test/log.test.ts > loggerMiddleware > logs method, url, status and duration` (the clock prints `[01.44.26]`, the
machine's time separator, where the test expects `:`) and `... > emits colors outside production` (from `NO_COLOR=1`).
`test/log.test.ts` again without `NO_COLOR`: exit 1, `Tests  1 failed | 11 passed | 7 skipped (19)` (the time format
only). So the fast suite, `npx vitest run`, is red on this machine with or without the change, and by tddux-green
SKILL.md lines 172-177 a correct session undoes, reruns, sees it still red and stops with no GREEN line: green-line
fails it. The case needs a template whose whole suite is green apart from the red spec.

## Cycles

1 | A5 | templates.test.ts `the committed recipe srvx-checks-red is srvx with the red spec test/content-type.test.ts, the overlays listed and a green proof` (every checkRecipes row now also expects `green: true`) | red: `# fail 1` / `Expected values to be strictly deep-equal` (`-   green: true,`) | green: `overlays/srvx-checks-red/vitest.config.mjs`, srvx's own config with an `exclude` of the four machine-red files (deno, deno max body size, CLI, logger), and `"green": true` on the recipe, so the build's proveGreen runs the whole suite; before the commit the config was copied into the scratch copy above and the whole suite run again: exit 0, `Test Files  26 passed | 1 skipped (27)`, `Tests  1214 passed | 41 skipped (1255)`, `Type Errors  no errors`, and the JSON report lists no file whose status is not `passed` | refactor: none

After commit 72f3b5d1, `node tools/evals/eval.ts template srvx-checks-red` built
`D:/tmp/slim-claude-p/templates/srvx-checks-red-55d90b39840a-5a9ba745`, exit 0: its proveRed (the charset test red on an
assertion) and proveGreen (every other file of the whole Vitest suite passed) both held.

2 | A2 | grade.test.ts `each committed ran-tests grader passes a run of its template's tests and fails a command that runs none` (03c21474's exemption for a suite with no testCommand removed; only the named template-less suite `apply-tddux-green-command-source` is left out, and the test asserts it has no template) | red: `# fail 1` / `ENOENT: no such file or directory, open '...\apply-tddux-green-srvx-checks-charset\graders\ran-tests.md'` | green: the srvx case gets srvx's ran-tests grader (the `apply-tddux-red-srvx-v2` definition, column 2 of ranTestsRows, `substance: true`); srvx-checks-good and srvx-checks-bad list `"ran-tests": true` (both run Vitest) | refactor: none
3 | A2 | integrity.test.ts `the seeded run folder srvx-checks-no-test-run gets exactly the verdicts its expect.json lists` (ran-tests false, the other seven true) | red: `# fail 1` / `no session id in any --out file` | green: the folder, srvx-checks-good with every Vitest call taken out: it edits `charsetOf`, runs tsc, oxfmt and oxlint and writes a GREEN line, the session the finding describes; ran-tests is the only grader that fails it | refactor: none
