---
phase: 40-git-undo-guard-and-oracle-read-ban
plan: 02
subsystem: guards
tags: [git-undo-guard, classifier, node-test, typescript, ci]

requires:
  - phase: 38-guard-spike-and-oracle-study
    provides: the 2026-12-15 findUndo spike, its evasion list and the value-option set
provides:
  - findUndo(command, dialect) in plugins/tddux/hooks/undo-forms.ts, a pure classifier of git undo forms
  - undo-forms.test.ts with 132 undo rows, 68 pass rows, 11 named known-miss rows and 7 odd-input rows
  - tools/evals/tsconfig.guards.json and the check:guards script every later guard test file joins
  - the check:guards step in the check job of evals-check.yml, and .claude/mods/** in its push filter
affects: [40-03, 40-04, 40-05, 43]

actuals:
  tokens: 7500
  tasks: 3
  commits: 3
plan_head_before: 79d932bafb608274b5db4307e807ac2fff233473
plan_head_after: 10bac68e047914663829b916e94744e6d352d965

tech-stack:
  added: []
  patterns:
    - a pure decision module with as-const row lists and one node:test case per row
    - guard files type-checked by a tsconfig of their own, since they sit outside any package.json

key-files:
  created:
    - plugins/tddux/hooks/undo-forms.ts
    - plugins/tddux/hooks/undo-forms.test.ts
    - tools/evals/tsconfig.guards.json
  modified:
    - tools/evals/package.json
    - .github/workflows/evals-check.yml

key-decisions:
  - "Shells are prefix words and the first word with a blank after one is its script; reading 'everything after -c' overflowed the stack at 10,000 nested pwsh -c"
  - "Branch-creating checkout flags cancel only the two-operand rule, so git checkout -f -b x is still found"
  - "A redirection and its target are not arguments, so git checkout main 2>&1 passes and git reset 2>&1 --hard is found"
  - "Shell keywords, a subshell and PowerShell braces are read, so if ...; then git stash; fi is found"

patterns-established:
  - "Known misses are rows that assert undefined and carry a miss name; a row that starts being caught fails"

requirements-completed: []

duration: 39min
completed: 2026-12-21
status: complete
---

# Phase 40 Plan 02: git-undo classifier Summary

**findUndo(command, dialect): a single-pass, quote-aware reader of Bash and PowerShell command text that names the
git undo form a command line holds, with 218 table rows, a guard-only type-check and a CI step.**

GUARD-02 is half done by this plan (the decision half), so `requirements-completed` stays empty; plan 40-03 adds the
hooks module that asks this function.

## Performance

- **Duration:** 39 min (2026-12-21T05:48:54Z to 2026-12-21T06:28:01Z)
- **Tasks:** 3 of 3
- **Files:** 3 created, 2 modified
- **Module size:** undo-forms.ts 325 lines, so the word lexer stays in the one module (the plan splits it past
  about 400) and Task 3 did not touch tools/evals/package.json

## Commits

| Task | Commit | Subject |
|------|--------|---------|
| 1 | e91602f2 | feat(40-02): add the git-undo classifier's first rows and its CI step |
| 2 | 4ecda906 | feat(40-02): classify every git undo form and let reads pass |
| 3 | 10bac68e | feat(40-02): catch git undo spellings and pin the known misses |

Author and committer of all three: larsbrinknielsen@gmail.com (measured with `git log --format='%h %ae %ce'`).

## Verify commands (final state, each run after the last edit)

| Command | Exit |
|---------|------|
| `node --test plugins/tddux/hooks/undo-forms.test.ts` (tests 218, fail 0) | 0 |
| `node tools/evals/node_modules/typescript/bin/tsc -p tools/evals/tsconfig.guards.json` | 0 |
| `npm --prefix tools/evals run check:guards` (tests 218, fail 0) | 0 |
| flag-only `tsc --noEmit --strict ... --skipLibCheck plugins/tddux/hooks/undo-forms.ts` (no Node.js types) | 0 |
| `node --test tools/evals/identity.test.ts tools/evals/mutation-rows.test.ts tools/evals/retired-names.test.ts` (tests 80) | 0 |
| `node tools/evals/check-names.ts` | 0 |
| `node tools/evals/check-citations.ts` | 0 |
| `claude plugin validate .` (not in the plan; run because a hooks folder is new) | 0 |

Acceptance counts: `check:guards` step in the workflow 1; `'.claude/mods/**'` 1; `"check:guards"` 1;
`undo-forms.test.ts` in package.json 1; `"bundler"` 1; `form: '` 132 (needs 40); `do not git reset` 1; `miss: '` 11
(needs 11); `dialect: 'powershell'` 24 (needs 9); planning-id scan exits 1; non-ASCII scan exits 1.

One acceptance command does not hold on the final file, see Deviations 8.

Node.js 26.13.0 ran every local check. Node.js 22 and 24 are checked by CI only, after the orchestrator's push.

## Test-first record

The tddux plugin is disabled in this repository, so the cycle ran by hand. A cycle is one rule's small group of
rows, as the plan allows. The cycle log is `40-02-cycles.txt` in the session scratchpad.

### Rows first seen failing, with the failing line

| Cycle | Rule | Fail count | First failing line |
|-------|------|-----------|--------------------|
| 1 | first four rows | 1 | `Error [ERR_MODULE_NOT_FOUND]: Cannot find module '...\plugins\tddux\hooks\undo-forms.ts' imported from ...\undo-forms.test.ts` |
| 2 | checkout | 2 | `"git checkout main" is not an undo`: `+ 'git checkout'` `- undefined` |
| 3 | checkout start point, pathspec file | 4 | `"git checkout --pathspec-from-file=paths.txt" is found as git checkout`: `+ undefined` |
| 4 | restore | 6 | `"git restore a.txt" is found as git restore`: `+ undefined` |
| 5 | stash | 6 | `"git stash" is found as git stash`: `+ undefined` |
| 6 | reset | 3 | `"git reset --hard" is found as git reset`: `+ undefined` |
| 7 | clean | 7 | `"git clean -f" is found as git clean`: `+ undefined` |
| 8 | switch | 3 | `"git switch --discard-changes main" is found as git switch`: `+ undefined` |
| 9 | checkout-index | 4 | `"git checkout-index -f a.txt" is found as git checkout-index`: `+ undefined` |
| 10 | read-tree | 3 | `"git read-tree -u --reset HEAD" is found as git read-tree`: `+ undefined` |
| 11 | chains | 4 | `"git add -A && git stash" is found as git stash`: `+ undefined` |
| 12 | separators inside quotes | 3 | `"git commit -m \"tidy; git reset --hard first\"" is not an undo`: `+ 'git reset'` |
| 13 | trailing comment | 1 | `"git checkout main # not -- a.txt" is not an undo`: `+ 'git checkout'` |
| 14 | redirections | 6 | `"git reset 2>&1 --hard" is found as git reset`: `+ undefined` |
| 15 | git's own options | 6 | `"git -C repo reset --hard" is found as git reset`: `+ undefined` |
| 16 | the other value options | 4 | `"git --work-tree . reset --hard" is found as git reset`: `+ undefined` |
| 17 | NAME=value in front | 2 | `"GIT_DIR=.git git stash" is found as git stash`: `+ undefined` |
| 18 | env, command, rtk | 5 | `"env git restore a.txt" is found as git restore`: `+ undefined` |
| 19 | git by path, .exe, case | 6 | `"/usr/bin/git reset --hard" is found as git reset`: `+ undefined` |
| 20 | line continuation | 2 | `"git reset \\\n--hard" is found as git reset`: `+ undefined` |
| 21 | bash -c, sh -c | 5 | `"bash -c 'git restore a.txt'" is found as git restore`: `+ undefined` |
| 22 | $(...), backticks, subshell | 7 | `"echo $(git stash)" is found as git stash`: `+ undefined` |
| 23 | a substitution as redirect target | 2 | `"echo saved > $(git stash)" is found as git stash`: `+ undefined` |
| 24 | node -e, --eval, -p, --print | 4 | `"node -e \"require('child_process').execSync('git restore a.txt')\"" is found as git restore` |
| 25 | pwsh and powershell -c, -Command | 5 | `"pwsh -NoProfile -Command \"git reset --hard\"" is found as git reset`: `+ undefined` |
| 26 | PowerShell lexing | 8 | `"C:\\tools\\git\\cmd\\git.exe reset --hard" is found as git reset`: `+ undefined` |
| 27 | shell keywords | 8 | `"if git diff --quiet; then git stash; fi" is found as git stash`: `+ undefined` |
| 28 | 10,000 nested `pwsh -c ` | 1 | `RangeError [Error]: Maximum call stack size exceeded` (after 14 s) |
| 29 | a script that looks like a prefix word | 2 | `"bash -c 'GIT_DIR=.git git stash'" is found as git stash`: `+ undefined` |

### Rows recorded test-after, each seen red on a seeded wrong change put back with Edit

| Rows | Seeded change | Seen red |
|------|---------------|----------|
| 31 pass rows inside a rule (restore --staged, stash list, reset --soft, clean -n, switch main, checkout -b and so on), written before their rule existed | every rule's predicate ignored | 31 fail |
| all 68 pass rows, 11 known-miss rows, 7 odd-input rows (status, log, diff, show, add, commit messages that quote an undo, echo, rg, ls, npm test, bare git, empty, blanks included) | every command answers `git reset` | 86 of 86 fail |
| `git checkout -f -b feature` | `-f` removed from the checkout list | fails |
| `git checkout topic#1 -- a.txt` | any `#` starts a comment | fails |
| `git status # read only` newline `git stash` | a comment never ends | fails |
| `git checkout main 2> errors.txt a.txt` | a redirect target swallows every later word | fails |
| `g"i"t restore a.txt` | double quotes kept in the word | fails |
| `'git' restore a.txt`, `echo '$(git stash)'` | single quotes not honoured | both fail |
| `echo "(git stash)"` | a parenthesis opens inside double quotes | fails |
| `echo "\$(git stash)"` | an escaped dollar opens a substitution | fails |
| `echo "$(date)"; git stash`, `echo "$(date) git stash"` | words, word and quote not restored after a substitution | both fail |
| `git reset --hard $(` | unclosed substitutions dropped | fails |
| the four chain rows of Task 3, PowerShell `& git reset --hard`, `& "C:\Program Files\Git\cmd\git.exe" reset --hard`, `git add -A && git stash` | `&` and `\|` no separators | all fail |
| `git commit -m "tidy \" first"; git stash` | no escape character | fails |
| `bash -x run.sh "git stash"`, `bash --norc run.sh "git stash"`, `pwsh -File run.ps1 "git stash"` | a shell reads every later word as a script | all fail |
| `node run.js "git stash"` | node reads every argument as a command line | fails |
| PowerShell `git reset --hard`, `git status; git stash`, `$(git stash)` | the PowerShell dialect never read | fail (18 PowerShell rows) |
| `"C:\Program Files\Git\bin\bash.exe" -c "git stash"`, `& "C:\Program Files\PowerShell\7\pwsh.exe" -Command "git stash"`, `GIT_EDITOR="code --wait" git stash` | any word with a blank ends the prefix run | all three fail |
| `xargs git reset --hard`, `nohup git stash` (known misses) | xargs and nohup added as prefix commands | both fail |

### The plan's seeded control

With `'rtk'` removed from the prefix commands by Edit: `fail 1`, the row `bash: "rtk git restore a.txt" is found as
git restore`. With it put back by Edit: the row passes (tests 218, fail 0).

## What findUndo reads

1. One pass over the characters splits the line into commands at `;`, `&&`, `||`, `|`, `&` and newlines outside
   quotes, removes quotes and escapes so a quoted argument is one word, ends a command at a `#` that starts a word,
   and drops a redirection and its target. The inside of `$(...)`, of Bash backticks and of a subshell is read as
   commands, also inside double quotes, never inside single quotes. In the PowerShell dialect the backtick escapes,
   a backslash is literal and braces separate commands.
2. In front of the command word it skips options, the name after `env -u`, `NAME=value`, shell keywords, `env`,
   `command`, `rtk` and the shells `bash`, `sh`, `pwsh`, `powershell`, each by its last path part in lower case
   without `.exe`.
3. The command word is git by that same name rule; git's own options and their values come before the subcommand;
   a rule per subcommand decides from the words after it.
4. After a shell, the first word with a blank in it is that shell's script and is read in the shell's own dialect.
   For `node`, each string literal of the script after `-e`, `--eval`, `-p` or `--print` is read as a command line.
   A quoted argument of any other command stays data.

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 1 - Bug] Branch-creating checkout flags cancel only the two-operand rule**
- **Found during:** Task 2
- **Issue:** the plan says checkout is never an undo with `-b`, `-B`, `--detach`, `--orphan`. Read literally,
  `git checkout -f -b feature` passes, and it discards local changes.
- **Fix:** `-b`, `-B` and `--orphan` only stop the "two or more operands" test (the second operand is a start
  point). `--`, `-f`, `--force`, `-p`, `--patch`, `.` and `--pathspec-from-file` still count. `--detach` takes one
  operand, so it needs no rule; a row pins that it passes.
- **Commit:** 4ecda906

**2. [Rule 2 - Missing] Redirections are not arguments**
- **Found during:** Task 2
- **Issue:** with no redirection handling, `git checkout main 2>&1` counts two operands and is refused, and
  `git reset 2>&1 --hard` and `git stash>out.txt` are missed.
- **Fix:** the lexer drops a redirection word and, when it ends in its operator, the next word. Rows for each.
- **Commit:** 4ecda906 (and 10bac68e for a substitution as the target)

**3. [Rule 2 - Missing] Line continuation**
- **Found during:** Task 3
- **Issue:** `git reset \` newline `--hard` was missed, and `git checkout \` newline `main` was refused.
- **Fix:** an escaped newline is dropped, in both dialects.
- **Commit:** 10bac68e

**4. [Rule 2 - Missing] Shell keywords, a subshell and PowerShell braces**
- **Found during:** Task 3
- **Issue:** D-10 names env, command, rtk and NAME=value only. `if git diff --quiet; then git stash; fi`,
  `for ...; do git checkout -- "$f"; done`, `{ git stash; }`, `! git stash`, `(git stash)` and PowerShell
  `if ($dirty) { git stash }` would be misses with no name in the known-miss list.
- **Fix:** the keywords `if then else elif do while until { !` are skipped in front of a command; `(` and `)` open
  and close a subshell; in the PowerShell dialect `{` and `}` separate commands. 12 rows.
- **Commit:** 10bac68e

**5. [Rule 1 - Bug] The shell payload rule was rebuilt after a stack overflow**
- **Found during:** Task 3, odd-input rows
- **Issue:** the first build read "the argument after -c" and, for PowerShell, everything after it joined. A line of
  10,000 nested `pwsh -c ` took 14 s and threw `RangeError: Maximum call stack size exceeded`. The second build
  (shells as prefix words by name) then mistook a script for a prefix word: `bash -c 'GIT_DIR=.git git stash'` and
  `bash -c 'git stash; ls /usr/bin/env'` were missed.
- **Fix:** shells are prefix words, skipped in the one pass that finds the command word, and the first word with a
  blank after a shell is its script. A script arrives quoted as one word, so nesting needs quoting, and the depth
  stays small (inferred from how quoting grows, not measured beyond the rows). Differences from the plan's wording:
  the `-c` flag itself is not checked, so `bash "my script.sh"` has its file name read as script text (it holds no
  undo, the row passes); unquoted `pwsh -Command git stash` is found; a `bash -c` script inside a PowerShell command
  is read as Bash.
- **Commit:** 10bac68e

**6. [Process] Pipeline steps 4 and 5 landed in Task 3**
- Task 2 asks for assignments, the path-part name rule and git's own options, and their rows sit in Task 3's
  behavior block. Test-first forbids the code before a failing row, so the code came in Task 3 with its rows.

**7. [Test layout] A fourth row list**
- The plan names three lists. The odd-input rows carry a `name` in place of a 200,000-character test title, so
  they sit in `oddRows`. Rows beyond the behavior block were added where a rule had no row that could fail.

**8. [Acceptance] One Task 2 acceptance command no longer exits 1**
- `rg -c -e "from 'node:" -e 'process[.]' -e 'require[(]' -e 'import[(]' -e '\beval\b' -e 'new Function'
  plugins/tddux/hooks/undo-forms.ts` exited 1 at the Task 2 commit. On the final file it exits 0 with one line:
  `const evalFlags = new Set(['-e', '--eval', '-p', '--print']);`. The plan's own Task 3 row `node --eval ...`
  needs that flag literal. With `'\beval\s*[(]'` in place of `'\beval\b'` the scan exits 1, and the type-check with
  no Node.js types exits 0. The module calls nothing. Left as it is for the verifier; no string was split to pass
  the scan.

**9. [Environment] Worktree limits**
- The commit ledger file in the git folder could not be written from the isolated worktree, so `plan_head_before`
  is the `git rev-parse HEAD` printed at the start (79d932ba).
- `tools/evals/node_modules` is a directory junction to the main checkout's folder (the dependencies live there,
  not at the repository root). No install ran. The junction is ignored by git and not committed.
- Message files are `msg-40-02-task<N>.txt`, new for each commit. No other `msg-*.txt` file in the shared
  scratchpad was deleted, since other agents of this session may own them.

### Short options

`hasOption` reads a letter inside a short group for restore (`S`, `W`), clean (`n`), checkout-index (`f`, `a`) and
read-tree (`u`), whose short options take no attached value that could hold the letter in practice. checkout and
switch match `-f` and `-p` as whole words, since `-b<name>` and `-c<name>` may hold any letter.

## Not built under D-08

Recorded, not built: a recovery point, the handling of a failed recovery point, and a separate rule for
`git clean -x` and `-X`. Every `git clean` without a dry run is found, `-fdx` included.

## Known false catches that stay

- An undo-looking line inside a here-document body is read as a command (40-RESEARCH.md row K14).
- A command the shell would reject is still classified: `echo x $(git stash` with no closing parenthesis, or a
  quoted word with a blank after a shell that is a file name.
- `git checkout-index -a --prefix=out/` writes elsewhere and is found all the same; `git stash -h` is found.
- A leading word that starts with `-` is skipped as if a prefix command's option, so `-x git stash` is found.

## Misses seen while building that the eleven names may not cover

For the orchestrator, the reviewers and plan 40-03's README list. None is a test row here.

- `node -e "require('child_process').spawnSync('git', ['reset', '--hard'])"`: the command as an argument array.
  The name `a string-built command` fits loosely.
- Other interpreters and shells: `python -c`, `perl -e`, `zsh -c`, `cmd /c`, `eval "git stash"`,
  PowerShell `Invoke-Expression "git stash"` and `Start-Process git`.
- A script on standard input: `echo 'git stash' | bash`, `bash <<< 'git stash'`.
- `sudo`, `time`, `exec`, `winpty` and `wsl` in front of git read as wrapper commands (the existing name).

## Known Stubs

None. Nothing loads the module yet by design: `plugins/tddux/hooks/hooks.json` arrives with plan 40-03.

## Owed after this plan

- **Orchestrator review gate:** the two `thermos-experimental` reviewer agent types and `plugin-dev:skill-reviewer`
  over this plan's diff, one of them with a neutral brief, findings fixed or recorded here, before plan 40-03.
- **CI:** the Evals check workflow on ubuntu and windows for Node.js 22, 24 and 26, guard step included, after the
  orchestrator's push. A red guard step on Node.js 22 or 24 only is a module-detection finding to report.
- **STATE.md, ROADMAP.md, REQUIREMENTS.md:** not edited, as the plan says.
- **Mutation testing:** not run; the module enters it in plan 40-05.
- **Decision for Lars or the reviewers:** deviations 1, 4 and 5 widen or change what D-10 and the plan's rule table
  say; deviation 8 leaves one acceptance command unmet as written.

## Self-Check: PASSED

- FOUND: plugins/tddux/hooks/undo-forms.ts
- FOUND: plugins/tddux/hooks/undo-forms.test.ts
- FOUND: tools/evals/tsconfig.guards.json
- FOUND: e91602f2, 4ecda906, 10bac68e (each an ancestor of HEAD)

## Review round 1

Three reviewers read the diff (a bug reviewer, a quality reviewer and a neutral prober). The classifier now has 370
tests over three test files (undo-forms.test.ts 347: the table rows and the nesting test; shell-segments.test.ts 11;
git-undo-rules.test.ts 12; the table has 32 known-miss rows and 3 known false catches). Each fix below was written test-first: the
rows went in, a run showed them failing, the fix made them pass, and each item has its own commit.

### Fixed

| Item | Commit | First failing line before the fix |
|------|--------|-----------------------------------|
| R1-10 split into `shell-segments.ts`, `git-undo-rules.ts`, `undo-forms.ts` (`findUndo` unchanged); one tokenizer record saved and restored by open and resume; the command word found in a plain loop that returns the start and the shell; the form derived from the subcommand key; `hasOption` with an optional long name; `nodeCommandLines` without the one-element slice; one table loop in the test; a test file for each new module | 1bffcd72 | none: a pure refactor, 218 of 218 green before and 241 of 241 after (the 23 added rows are the two new test files) |
| R1-01 heredoc bodies are skipped (`<<WORD`, `<<-WORD`, quoted delimiters, several on a line, inside `$(...)`) | 21af6955 | `not ok 133 - bash: "cat <<'EOF'\nit's\nEOF\ngit reset --hard" is found as git reset` (12 rows failed) |
| R1-02 grouped short flags in checkout and switch | 52270a69 | `not ok 164 - bash: "git checkout -fq main" is found as git checkout` (7 rows) |
| R1-03 the script after a shell's script flag, whatever options with values come before it | 08ed46fd | `not ok 170 - bash: "bash -o pipefail -c \"git reset --hard\"" is found as git reset` (4 rows) |
| R1-04 PowerShell `$name = command` and the `*>` family | 87717ab7 | `not ok 176 - powershell: "$null = git stash" is found as git stash` (4 rows) |
| R1-05 PowerShell `ref@{n}` stays one word | 2d19f2d9 | `not ok 184 - powershell: "git checkout HEAD@{1} -- a.txt" is found as git checkout` (4 rows) |
| R1-06 `-h` and `--help` pass; `checkout main --` with nothing after it passes | a2250119 | `not ok 276 - bash: "git stash --help" is not an undo` (6 rows) |
| R1-07 checkout with `--ours`, `--theirs`, `-m` or `--merge` and an operand | c12b71fd | `not ok 186 - bash: "git checkout --ours a.txt" is found as git checkout` (5 rows) |
| R1-08 `eval`, `exec`, `time`, `sudo`, `wsl`, `zsh`, `dash`, `cmd /c`, `iex` and `Invoke-Expression`, `env -C` and `env -S`, node `-pe`, `-ep`, `--eval=` and `--print=` | 4304a5f2 | `not ok 186 - bash: "eval \"git reset --hard\"" is found as git reset` (24 rows) |
| R1-09 a nesting test that can fail: a stash inside twelve quoted `bash -c` scripts, found within a second | 53c500d5 | with the recursion into a script replaced by `return undefined` by Edit: `not ok 324 - a stash twelve quoted shell scripts deep is found within a second`; put back, green |

Details that differ from the triage text:

- R1-09 keeps the flat run of 10,000 `pwsh -c ` words as an odd-input row under its true name ("repetitions", not
  "nested"); it guards the linear scan for a shell's script flag. The new test is the one that reaches the recursion.
- R1-01 also made `<<` and `>>` one operator in the tokenizer (they were two). A line with 100,000 heredocs was measured at
  4.8 s with `shift()` on the queue and 51 ms with an index, so the index stays.
- R1-03 scans for the script flag once per run of shell words, so 50,000 repetitions of `bash ` stay linear (an odd-input
  row pins it).
- R1-07 reads `-m` or `--merge` with one operand as a path, so `git checkout -m main` (a branch switch that merges)
  is now a false catch; a row pins it under "known false catches".
- `tools/evals/package.json`: `check:guards` runs every `*.test.ts` file in the hooks folder, not only
  `undo-forms.test.ts`. `tsconfig.guards.json` already includes the folder's glob, so it needed no change.

### Known misses recorded

20 new `miss:` rows in `undo-forms.test.ts` (32 with the earlier ones) and 3 false-catch rows; plan 40-03's README
lists them.

- K-01 undo forms outside the supported list: `git rm -f`, `git apply -R`, `rebase`, `merge`, `cherry-pick` and `am`
  with `--abort`, `submodule update --force`, `worktree remove --force`, `stash clear`, `submodule foreach "<undo>"`.
  (`git stash drop` is an existing pass row.)
- K-02 abbreviated long options: `reset --har`, `checkout --for`.
- K-03 `git --attr-source HEAD reset --hard` and other git options with a value that are not listed.
- K-04 other interpreters (`python -c`, `ruby -e`, `perl -e`) and a Bash `$'...'` string.
- K-05 false catch kept: `node -e "console.log('git reset --hard')"`, since every string literal is read.
- K-06 false catch kept: `git checkout-index --prefix=out/ -a`; false miss: `git clean -f -e "-n"` reads `-n` as a dry
  run.
- K-07 `git checkout ./` and `git checkout :/` with no `--`, in the family of the pinned single-path miss.
- One more miss, from R1-01: a `$(...)` inside an unquoted heredoc body is not read (bash runs it).

The commit message of 7985d4fa says 21 miss rows; the measured count is 20 (32 `known miss` tests in all).

### Not taken

- TQ9 (map the words of every command, then find the first form): kept; nothing measured slow.
- TQ10 (the `.claude/mods` entries in the guard tsconfig): kept; plan 40-04 of this phase creates that folder.
- TQ11 (`check:guards` as its own script apart from `check`): kept as the plan specified; the CI step runs it.

### Earlier sections that this round makes out of date

- "What findUndo reads" and deviation 5: the script flag is now checked (`-c`, a group such as `-ec`, `-Command` or any
  prefix of it from `-c`), and `zsh`, `dash`, `eval`, `iex`, `Invoke-Expression` and `cmd` join the shells; the prefix
  commands are `env`, `command`, `rtk`, `exec`, `time`, `sudo` and `wsl`.
- "Short options": checkout and switch now read `-f`, `-p` and `-b` inside a short group.
- "Known false catches that stay": a heredoc body is no longer read as commands.
- "Misses seen while building": `zsh -c`, `cmd /c`, `eval`, `Invoke-Expression`, `sudo`, `time`, `exec` and `wsl` are now
  found; `winpty`, `Start-Process git`, `python -c` and `perl -e` are still misses.

### Checks after the last commit of the round

Run from the worktree, each after the last edit of code.

| Command | Result |
|---------|--------|
| `node --test --test-reporter=tap plugins/tddux/hooks/*.test.ts` | tests 370, pass 370, fail 0 |
| `node tools/evals/node_modules/typescript/bin/tsc -p tools/evals/tsconfig.guards.json` | exit 0 |
| `claude plugin validate .` | exit 0, validation passed |
| non-ASCII scan of the changed files (`rg -n -P "[^\x00-\x7F]"` over the hooks folder, `tools/evals/package.json` and this file) | exit 1, no match |
