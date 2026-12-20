# Phase 39: Eval session safety and inputs - Pattern Map

**Mapped:** 2026-12-20
**Files analyzed:** 14 groups
**Analogs found:** 14 / 14 (lockfile-from analog is the srvx template; gilded-rose-ts-lockfile has none for the byte copy itself)

All paths are repo-relative unless they start with `~/.claude/`. Tracked-source check: every repo path below is tracked
(`git ls-files`); the user-scope files are tracked in the `~/.claude` repo (`references/slim-claude-p/*`).

## File Classification

| New/Modified File | Role | Data Flow | Closest Analog | Match |
|---|---|---|---|---|
| `~/.claude/references/slim-claude-p/slim-args.ts` (+ `run-slim.ts` usage comment) | config/argv builder | request-response | own `timeout-min` / `offline` options | exact |
| `~/.claude/references/slim-claude-p/slim-args.test.ts` | test | transform | own `timeout-min` throws + `runs in auto mode` tests | exact |
| `tools/evals/slim.ts` `slimArgs` | utility | transform | itself (line 66 arg group) | exact |
| `tools/evals/slim.test.ts` | test | transform | own `slimArgs` positional tests | exact |
| `tools/evals/post-session.ts` `listedFiles` | utility | file-I/O | itself; `git` in `stage.ts:30-37` | exact |
| `tools/evals/post-session.test.ts` | test | file-I/O | own `runFolder` fixture + `hashRunFolder` test | exact |
| `evals/tddux-apply/apply-tddux-green-command-source-v2/` | suite data | config | `apply-tddux-red-srvx-v2` made from `-srvx` in 33669c6e | role-match |
| `evals/tddux-apply/apply-tddux-red-srvx-v3/`, `-v3-invoke/` | suite data | config | `apply-tddux-red-srvx-v2` / `-v2-invoke` | exact |
| `evals/tddux-apply/apply-tddux-green-srvx-checks-v2/` | suite data | config | `apply-tddux-green-srvx-checks` | exact |
| `tools/evals/apply-suites.test.ts` | test | transform | own `pinned`, `versions`, `v3Versions`, `checkSuites`, deny test | exact |
| `tools/evals/grader-patterns.test.ts` | test | transform | own `pinnedSuites`, `ranTestsColumn`, `noTestRun` | exact |
| `evals/tddux-apply/templates.json` + `lockfiles/srvx-<ver>/package-lock.json` | config data | file-I/O | `srvx` and `srvx-checks-red` entries (lines 97-108, 131-145) | exact |
| `evals/tddux-apply/templates.json` gilded-rose `from` + `lockfiles/gilded-rose-ts/package-lock.json` | config data | file-I/O | the srvx `lockfile.from` entries | role-match |
| `tools/evals/templates.test.ts` | test | transform | own srvx pin (lines 529-540) and `checkRecipes` (545-551) | exact |

## How a new `-vN` suite folder was made last time

**Commit `33669c6e`** "feat(evals): scope the session grants of the remaining apply suites in new suite versions" created
`apply-tddux-red-srvx-v2`, `-v2-invoke` (and the other v2 suites). `0f6aa36f` "test(evals): apply-tddux-green-v3 with
integrity graders and pinned -v2 suites" is the later precedent that also freezes the predecessors. The recipe, read from
the tests that pin the result (`tools/evals/apply-suites.test.ts`):

1. New folder `evals/tddux-apply/<new>/` holds `suite.json` plus the case folders. Case folders are renamed to the new
   prefix: `apply-tddux-red-srvx-v2-r1/` under `apply-tddux-red-srvx-v2/`, `apply-tddux-red-srvx-v2-invoke-r1/` under
   `-v2-invoke/` (measured: `ls`). Case bytes are otherwise identical to the predecessor (33669c6e adds 6-12 lines of
   grader and prompt text per case, so do the same: the cases are copied then edited only where the new version needs it).
2. `suite.json` is the predecessor's JSON with only the changed keys (`allow`, `invokeTwin`, or here `target`) replaced,
   keys in file order, 2-space indent, trailing newline. Example, `evals/tddux-apply/apply-tddux-red-srvx-v2/suite.json`:
   ```json
   {
     "backend": "slim",
     "heavy": true,
     "target": "srvx",
     "allow": "Edit(test/**) Read({plugin}/**) Bash(npx vitest *) Bash(npx tsc *)",
     "timeoutMinutes": 20,
     "skill": "tddux-red",
     "invokeTwin": "apply-tddux-red-srvx-v2-invoke"
   }
   ```
   The v3 file changes `target` to the new template key and `invokeTwin` to `apply-tddux-red-srvx-v3-invoke`.
   The invoke twin's `suite.json` follows the same change (its own `target`).
3. The predecessor is frozen by adding `[suite, sha256-of-folder]` to `pinned` (`apply-suites.test.ts:18-39`), with
   `folderHash` (lines 80-92): sorted folder-relative paths, each followed by bytes. Compute the hash of the old folder
   BEFORE touching it, and add the row in the same commit that adds the new folder. Rows are in creation order (v2 rows
   sit after the v1 rows; append). `pinned` has no row for `apply-tddux-green-srvx-checks` or
   `apply-tddux-green-command-source` yet (research, measured): add both.
4. A table row in the matching test pins the new suite as predecessor plus change, with the case folders byte-compared
   under the new prefix. Copy the `versions` test (`apply-suites.test.ts:106-116`):
   ```typescript
   muirTestEach(versions)('%s is %s with the scoped grant "%s" and the v2 twin', (suite, earlier, allow) => {
     const before = suiteJson(earlier);
     const twin = 'invokeTwin' in before ? { invokeTwin: `${suite}-invoke` } : {};
     const expected = { ...before, allow, ...twin };

     assert.equal(readFileSync(`${applyRoot}/${suite}/suite.json`, 'utf8'), `${JSON.stringify(expected, null, 2)}\n`);
     assert.deepEqual(forbiddenRules(allow), []);
     assert.deepEqual(caseFiles(suite, earlier), caseFiles(earlier, earlier));
   });
   ```
   That test varies `allow`; for the srvx v3 pair the varied key is `target`, so the planner writes a sibling test with
   the same shape (the `v3Versions` test at lines 331-338 is the second precedent: it builds `expected` from `{ ...before,
   ...twin, <changed keys> }`). `caseFiles(suite, as)` (lines 99-104) is what lets renamed case folders compare equal.
5. Companion tables to extend (research list, verified rows): `grader-patterns.test.ts` `pinnedSuites` (lines 78-99, add
   the frozen old names) and `noTestRun` (line 117, add `apply-tddux-green-command-source-v2`); `check-cases.ts:218-219`
   requires every suite target to exist in `templates.json`, so old `srvx` and `srvx-checks-red` recipes stay.

For `apply-tddux-green-srvx-checks-v2`: the predecessor's JSON has `testPaths: ["test/"]` and no `invokeTwin`. Add a
row to `checkSuites` (`apply-suites.test.ts:162-169`) mirroring the existing one:
```typescript
['apply-tddux-green-srvx-checks', 'srvx-checks-red', `Edit(src/**) ${runnerRules} Bash(npx oxlint *) Bash(npx oxfmt *)`, null, 20, greenSkill],
```
with the new suite name and new target key (checkSuites expects exact bytes, so the `muirTestEach(checkSuites)` test
at lines 171-187 pins the new suite without further code).

For `apply-tddux-green-command-source-v2` (SEC-03): predecessor has four case folders
(`apply-tddux-green-command-source-{bunx,gradle,npx-pinned,uv}`) and no `invokeTwin`. The v2 copies them under the new
prefix; `suite.json` differs only in the longer `deny` string. Keep the old verbatim-list test (lines 191-215) pointed
at the old suite and add a v2 test with the grown list; extend the `refused` table in the deny test (lines 235-303,
`refuses()` at lines 220-233 is the matcher model) with one row per new spelling, for example `'npx.exe vitest run'`,
`'npm.exe test'`, `'node.cmd x'`, `'sh.exe -c "npm test"'`, `'pwsh.exe -c npm test'`. Excerpt of the rows to copy the
style from (lines 262-295):
```typescript
'npx vitest run',
'npx.cmd vitest run',
'npm test',
'npm.cmd test',
```
Add the structural test research proposes (every bare `Bash(<p> *)` rule has `.exe` and `.cmd` beside it) in the same
file next to `forbiddenRules`.

## How a template with `lockfile.from` was added (srvx)

Commit history (`git log -S`): `7748317d` (rename commit) and `ecc44811` "srvx project-checks and broken-caller
overlays and templates" hold the `lockfiles/srvx/package-lock.json` path in `templates.json`. The recipe shape, current
file `evals/tddux-apply/templates.json` lines 97-108:
```json
"srvx": {
  "clone": "h3js/srvx",
  "commit": "55d90b39840a5bb7236e23c4e326ee4fc3842d57",
  "subdir": null,
  "lockfile": {
    "path": "package-lock.json",
    "sha256": "0085e799225cfc1a9dabf715723eee1b015d2482622f81920f84288519e0a09a",
    "from": "lockfiles/srvx/package-lock.json"
  },
  "arm": null,
  "overlay": null,
  "red": null,
  "build": "build",
  "npm": true
}
```
and `srvx-checks-red` (lines 131-145) is the same plus `"overlay": ["overlays/srvx-checks-red"]`,
`"red": { "spec": "test/content-type.test.ts" }`, `"green": true`. Copy both, change `commit`, `lockfile.sha256`
(sha256 of the committed bytes) and `from`; keep key order (the recipe hash in the folder name depends on it:
`templates.ts:101-112`, `templateDir` hashes `JSON.stringify(template)`).

Schema and mechanism: `tools/evals/templates.ts` `recipeSchema` lines 38-58, `from` at line 42 (`lockfile: exactObject({ path,
sha256, from: relativePath.optional() })`); build reads `HEAD:evals/tddux-apply/<from>` via `git cat-file blob` and
writes it over the checkout's lockfile (lines 386-401), failing with `lockfile missing: commit <path>` when absent.
Names must match `^[a-z0-9][a-z0-9-]*$` (`guards.ts:7`).

Test pins to copy (`tools/evals/templates.test.ts:529-540`):
```typescript
const srvxLock = readFileSync(`${repo}/evals/tddux-apply/lockfiles/srvx/package-lock.json`);
assert.deepEqual(kata('srvx'), {
  clone: 'h3js/srvx',
  commit: '55d90b39840a5bb7236e23c4e326ee4fc3842d57',
  subdir: null,
  lockfile: { path: 'package-lock.json', sha256: createHash('sha256').update(srvxLock).digest('hex'), from: 'lockfiles/srvx/package-lock.json' },
  arm: null, overlay: null, red: null, build: 'build', npm: true,
});
```
- For the new recipe, copy this block with the new name, commit and lockfile path (it reads the committed file, so
  the sha256 is computed, not literal).
- INP-02 deletes `lockfiles/srvx/package-lock.json`, so this block for the OLD `srvx` recipe must switch to the literal
  sha256 `0085e799...e09a` (research, templates.json:103); do not read the deleted file.
- `checkRecipes` (lines 545-551): add `['srvx-checks-red-<ver>', 'srvx-<ver>', 'test/content-type.test.ts', ['overlays/srvx-checks-red']]`
  beside `['srvx-checks-red', 'srvx', ...]`; its test (lines 553-557) asserts `{ ...base, overlay, red: { spec }, green: true }`.
- `ranTestsColumn` in `grader-patterns.test.ts:102-115` needs both new template keys with column `2`.

Gilded-rose INP-03: set `"from": "lockfiles/gilded-rose-ts/package-lock.json"` inside every `lockfile` object that
holds the sha256 `6257d845...88f15` (ten recipes). No in-repo analog for a kata lockfile copied byte-identical; copy the
file from the kata clone (not from `node_modules`), keep LF (the `.gitattributes` `evals/** text=auto eol=lf` rule and
the `ls-files --eol` test at `apply-suites.test.ts:73-78` apply). Breaks to fix: `templates.test.ts:522-528` (comment
"No added keys on the GildedRose recipes..." becomes wrong; folder-name pin `gilded-rose-ts-armed-3e0085bfd0da-f724b921`
gets the new hash; the key-list test at 523-526 still passes because `from` is nested). Add a test that every gilded-rose
recipe has `from`, and that sha256 of the committed file equals the pin (copy the srvx `createHash` block above).

## How run-slim adds and tests an option

Analog: `timeout-min` / `offline` / `deny`, all in `~/.claude/references/slim-claude-p/slim-args.ts`.

1. Declare in `parseCli` (lines 168-187). Strict parser, so an undeclared flag throws. Copy:
   ```typescript
   offline: { type: 'boolean', default: false },
   'timeout-min': { type: 'string', default: '25' },
   ```
   New: `'permission-mode': { type: 'string', default: 'auto' }`.
2. Validate after parsing, throwing `Error('--<flag> must be ...')`, as `--resume` and `--timeout-min` do (lines
   205-216): `if (values.resume !== undefined && !/.../.test(values.resume)) { throw new Error(\`--resume must be a session id, got ${values.resume}\`); }`.
   Also add the value to `passedOn` (lines 190-199) only if it can start with `-`; an enum check makes that moot.
   Accept only `auto` and `dontAsk` (research security row: `bypassPermissions` must never pass through).
3. Put it in the returned `SlimOptions` object (lines 228-240) and the interface (not read, search `interface SlimOptions`).
4. Use it in `buildArgs` (lines 286-310): replace the literal at lines 300-301
   (`'--permission-mode',` / `'auto',`) with `options.permissionMode`. Offline Read-deny filter (research
   recommendation, 6e1d9d2): `slimPermissions(user, offline)` at lines 93-99 takes a third argument; the current body is
   ```typescript
   return {
     allow: offline ? [...OFFLINE_ALLOW] : (user.allow ?? []),
     deny: [...new Set([...(user.deny ?? []), ...(user.ask ?? []), ...PUSH_DENY])],
   };
   ```
5. Test it in `slim-args.test.ts` with the `setup([...])` / `flagValues(buildArgs(...), '--flag')` pattern. Existing tests
   to copy:
   - `runs in auto mode online and offline` (lines 275-278): `assert.deepEqual(flagValues(buildArgs(setup(), USER), '--permission-mode'), ['auto']);` stays as is (proves default).
   - throw tests, lines 63-88: `assert.throws(() => setup(['--timeout-min', 'soon']), /--timeout-min must be a positive number/);` for `--permission-mode bypassPermissions`, `manual`, `''`.
   - `keeps every user deny offline, the Read denies included` (lines 280-284) is the test whose expectation changes only for
     non-auto offline runs: keep it for the default, add a sibling for the filter.
   - The exact-argv test (lines 328-342) keeps `'auto'` unchanged: default behavior.
6. Docs: the usage comment at `run-slim.ts:3-5` and the flag row at `~/.claude/references/slim-claude-p.md` (flag table, about line 40).
7. Checks (from slim-claude-p.md): `npm run typecheck`, `npm test`, `npm run test:node22` inside
   `~/.claude/references/slim-claude-p`. Commit rules: `~/.claude/references/user-scope-repo.md`; its own subagent
   document review first (2026-11-07 ruling).

Repo side, `tools/evals/slim.ts` `slimArgs` lines 63-71; line 66 is the group to extend:
```typescript
...['--model', input.model, '--rules', 'none', '--timeout-min', String(input.timeoutMinutes), '--offline'],
```
append `'--permission-mode', 'dontAsk'` after `'--offline'`. `resumeArgs` (lines 83-89) reuses `slimArgs`, so a resume
keeps it. In `slim.test.ts:82-115`, the full-array assertion gets two more entries and the `.slice(12)` and `.slice(13)`
offsets become `.slice(14)` and `.slice(15)` (they start at `'--offline'`... re-read: slice(12) begins with `--offline`;
after the change the first slice starts at index 12 still only if the new pair goes after `--offline`, so slice(12)
now yields `--offline`, `--permission-mode`, `dontAsk`, `--plugin-dir`, ... and the expected arrays grow by two).
Add a test that `resumeArgs` also carries `--permission-mode dontAsk`.
Ordering constraint (research): the repo edit lands only after the run-slim change is live, otherwise run-slim's strict
parser rejects every run. The stand-in in `tools/evals/stubs.ts:119-122,181-184` parses with `strict: false`, so dry
runs are unaffected.

## HARN-05 pattern (`post-session.ts`)

Analog: itself. Current code, `tools/evals/post-session.ts:26-31`:
```typescript
function listedFiles(cwd: string): string[] {
  return git(cwd, ['ls-files', '-z', '--cached', '--others', '--exclude-standard'])
    .split('\0')
    .filter((path) => path !== '' && existsSync(`${cwd}/${path}`))
    .sort();
}
```
Only this call runs git in a folder the session wrote (reached by `afterHashes` at line 78 and `hashRunFolder`). Add one
module constant (`const runFolderGit = ['-c', 'core.fsmonitor=false'] as const;`) with a one-line why-comment in the
file's own comment style (lines 22-25 above show the style: why, not what) and spread it first: `git(cwd, [...runFolderGit, 'ls-files', ...])`.
`git` is `tools/evals/stage.ts:30-37`, which does `spawnSync('git', ['-C', repo, ...args])` through `gitIn`, so `-c`
after `-C` works (measured by research spike).

Test, in `post-session.test.ts`: reuse `runFolder(name, files)` (lines 31-42) and `put` (lines 24-27), `git` for config.
Skeleton (the hook command is research's measured one: forward-slash absolute path in single quotes):
```typescript
const cwd = runFolder('fsmonitor', { 'app/a.ts': 'x\n' });
const marker = `${root}/fsmonitor-ran`;
git(cwd, ['config', 'core.fsmonitor', `echo ran >> '${marker}'`]);
hashRunFolder(cwd, []);
assert.equal(existsSync(marker), false);
```
`existsSync` is already imported (line 3). Run a second case for `afterHashes(pre, cwd)` with `pre` taken from
`hashRunFolder`. The `after(() => rmSync(root, ...))` cleanup at line 22 already covers the marker.

## Shared Patterns

- Style: blank line around control flow, braces always, lowerCamelCase consts (CLAUDE.md global). Comments say why, one line.
- Tests: `node:test` plus `muirTestEach` from `@muirjs/madrox-node-test` for tables (`apply-suites.test.ts:7`); assertion with `node:assert/strict`.
- Suite data comparisons are byte comparisons of `${JSON.stringify(expected, null, 2)}\n` against the file.
- Pinning old versions: always `pinned` row first (in `apply-suites.test.ts`) and `pinnedSuites` (in `grader-patterns.test.ts`), then add the new folder.
- Quick local check per file: `node --test tools/evals/<file>.test.ts`; full `npm run check` runs in CI (memory: heavy checks go to CI).
- Public-repo hygiene: scan the new files with allowlist inversion before committing; the only email-shaped token allowed is the public gmail.

## No Analog Found

| File | Role | Reason |
|---|---|---|
| Frozen-hash `pinned` rows for `apply-tddux-green-srvx-checks` and `apply-tddux-green-command-source` | test data | Computed at execution from the folder bytes; take the value with `folderHash` logic (a one-off script outside the repo, or a failing test run that prints the actual hash). |
| Kata lockfile byte copy (`lockfiles/gilded-rose-ts/package-lock.json`) | data | No in-repo precedent of committing a third-party kata lockfile; the sha256 pin in `templates.json` is the check. |
| Deleting a pinned lockfile (INP-02) | data | No earlier removal; only `templates.test.ts` reads the srvx lockfile (switch it to the literal sha256). |

## Metadata

**Analog search scope:** `tools/evals/*.test.ts`, `tools/evals/{slim,post-session,templates,stage}.ts`, `evals/tddux-apply/**`, `~/.claude/references/slim-claude-p/*`, git history for `33669c6e`, `0f6aa36f`, `ecc44811`.
**Pattern extraction date:** 2026-12-20
