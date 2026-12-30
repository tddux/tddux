---
phase: 40-git-undo-guard-and-oracle-read-ban
reviewed: 2026-12-30T15:58:00Z
depth: deep
files_reviewed: 37
files_reviewed_list:
  - plugins/tddux/hooks/hooks.json
  - plugins/tddux/hooks/register.ts
  - plugins/tddux/hooks/register.test.ts
  - plugins/tddux/hooks/call-verdict.ts
  - plugins/tddux/hooks/call-verdict.test.ts
  - plugins/tddux/hooks/git-undo-rules.ts
  - plugins/tddux/hooks/git-undo-rules.test.ts
  - plugins/tddux/hooks/known-misses.ts
  - plugins/tddux/hooks/shell-segments.ts
  - plugins/tddux/hooks/shell-segments.test.ts
  - plugins/tddux/hooks/step-window.ts
  - plugins/tddux/hooks/step-window.test.ts
  - plugins/tddux/hooks/undo-forms.ts
  - plugins/tddux/hooks/undo-forms.test.ts
  - .claude/mods/.claude-plugin/marketplace.json
  - .claude/mods/oracle-firewall/.claude-plugin/plugin.json
  - .claude/mods/oracle-firewall/hooks/hooks.json
  - .claude/mods/oracle-firewall/hooks/register.ts
  - .claude/mods/oracle-firewall/hooks/register.test.ts
  - .claude/mods/oracle-firewall/hooks/read-ban.ts
  - .claude/mods/oracle-firewall/hooks/read-ban.test.ts
  - .claude/mods/oracle-firewall/hooks/scrub.ts
  - .claude/mods/oracle-firewall/hooks/scrub.test.ts
  - .claude/mods/oracle-firewall/hooks/store-path.ts
  - .claude/mods/oracle-firewall/hooks/store-path.test.ts
  - .claude/settings.json
  - .github/workflows/guards-mutation.yml
  - .github/workflows/evals-check.yml
  - .gitignore
  - tools/evals/guard-docs.test.ts
  - tools/evals/package.json
  - tools/evals/stryker.guards.config.ts
  - tools/evals/tsconfig.guards.json
  - tools/evals/tsconfig.guards-mutation.json
  - AGENTS.md
  - README.md
  - plugins/tddux/README.md
findings:
  critical: 1
  warning: 3
  info: 4
  total: 8
  necessity: 0
status: issues_found
---

# Phase 40: Code Review Report

**Reviewed:** 2026-12-30T15:58:00Z
**Depth:** deep
**Files Reviewed:** 37 (the three documents for their guard passages only)
**Status:** issues_found

## Summary

Reviewed at 1f7dcafc. The step window, both `register.ts` modules, the scrub, the workflows and the settings hold up:
the use of `next.called`, `turn.start`, `turn.complete`, `command.run` and `prompt.mention` agrees with the engine's
types file of plan 40-06. No necessity finding.

The defects are in how the two guards read text. The git-undo guard drops a backtick or parenthesis substitution from
the command around it, so `git checkout --` followed by one is let through, although README.md says that
`git checkout` with `-- <path>` is refused. Two smaller reading faults hide an undo or refuse a harmless command, and
the read guard does not see the store's name right after a short option.

"Measured" means that the reviewer ran the function on the exact input; "read" means that the claim rests on the
source or on documentation. No undo was run through git. The fixes of CR-01, WR-01, WR-02 and WR-03 were tried in
memory with a loader hook, and no source file was changed: the existing tests pass with them, except one
`shell-segments.test.ts` row that pins the behaviour CR-01 is about.

## Narrative Findings (AI reviewer)

## Critical Issues

### CR-01: An undo whose paths come from backticks or a PowerShell `(...)` is let through

**File:** `plugins/tddux/hooks/shell-segments.ts:112-115` (used at 220-225 and 233-234)
**Classification:** BLOCKER
**Evidence:** measured with `findUndo` and `shellSegments`

| Dialect | Command | Result | Should be |
|---------|---------|--------|-----------|
| bash | ``git checkout -- `git diff --name-only` `` | passes | `git checkout` |
| bash | ``git -C `pwd` stash`` | passes | `git stash` |
| powershell | `git checkout -- (git diff --name-only)` | passes | `git checkout` |
| powershell | `git checkout HEAD (git diff --name-only)` | passes | `git checkout` |
| powershell | `git -C (Get-Location) reset --hard` | passes | `git reset` |
| both | `git checkout -- $(git diff --name-only)` | `git checkout` | as it is |

**Issue:** `open()` sets the outer command aside and leaves no word where the substitution stood. The outer command of
the first row is then read as `["git","checkout","--"]`, which `checkoutUndoes` rightly treats as "no path follows".
With `-C`, the subcommand itself is taken for the option's value. `$(...)` works only because its `$` happens to stay
behind as a word.

This is rated critical for two reasons. The first PowerShell row is the ordinary way to write "discard all my changes"
there, and SPEC requirement 2 asks that `git checkout -- <path>` is refused during a step. The miss is also recorded
nowhere: README.md:325 says the form is refused, and neither `known-misses.ts` nor the README's list of misses names it.

**Fix:** keep a word for the substitution.

```ts
const open = (closer: Closer): void => {
  // A substitution stands for an argument, so the command around it keeps a word for it.
  reading.word ??= '';
  around.push({ reading, closer });
  reading = startReading();
};
```

`commandStart` already skips an empty word, so `(git stash)` and `` `git stash` `` are still found. Measured with this
change: all five rows are found, `undo-forms.test.ts` passes 453 of 453, and one row of `shell-segments.test.ts`
(`if ($x) { git stash }`) needs `['if', '']` in place of `['if']`. Add the five rows to `undoRows`, and to `passRows`
``git checkout `git branch --show-current` ``.

## Warnings

### WR-01: A value attached to a short option is read as more options, so `git clean -enode_modules` passes and `git checkout -bfix` is refused

**File:** `plugins/tddux/hooks/git-undo-rules.ts:4-6`
**Classification:** WARNING
**Evidence:** measured for the guard; that git takes a short option's value in the same word is read (gitcli)

| Command | Result | Should be |
|---------|--------|-----------|
| `git clean -fdx -enode_modules` | passes | `git clean` |
| `git clean -fd -e.env` | passes | `git clean` |
| `git restore -sSNAPSHOT a.txt` | passes | `git restore` |
| `git checkout -bfix-parser` | refused | passes |
| `git checkout -bmy-topic` | refused | passes |
| `git switch -cfix-parser` | refused | passes |

**Issue:** `hasOption` looks for its letter anywhere in a word that starts with one `-`. The `n` of `node_modules` and
the `n` of `.env` count as a dry run, so a `git clean` that deletes untracked files runs. The `f` of `fix-parser` counts
as `--force`, so a plain new branch is refused with the text that it "would discard uncommitted work".

The records do not cover this. The README names only `git clean -f -e "-n"`, a pattern nobody writes, and its list of
wrong refusals has no `-b<name>`. 40-02-SUMMARY.md, "Short options", says that `clean` takes no attached value that
could hold the letter in practice, and that checkout and switch match `-f` as a whole word for this very reason. Review
round 1 (R1-02) then widened them to groups.

**Fix:** stop reading a group at the first letter that takes a value (`b` and `B` of checkout, `c` and `C` of switch,
`e` of clean, `s` of restore).

```ts
// The letters of a short group such as -fd; what follows a letter that takes a value is that value.
function shortLetters(word: string): string {
  return /^-[^-]/.test(word) ? word.replace(/(?<=^-[^-]*?)([bBcCes]).+$/, '$1') : '';
}
```

`hasOption` then tests `shortLetters(word).includes(letter)`. Measured: the six rows come out right and no existing
test of the hooks folder that uses `hasOption` changes. A table of value letters per subcommand is clearer if a later
subcommand uses one of these letters as a plain flag.

### WR-02: The read guard misses the store's name right after a short option or a letter

**File:** `.claude/mods/oracle-firewall/hooks/store-path.ts:2`
**Classification:** WARNING
**Evidence:** measured with `reachesStore` and `namesStore` on strings only; the store was not touched

| Input | Result | Should be |
|-------|--------|-----------|
| Bash `tar -C.oracle -cf - .` | passes | refused |
| Bash `grep -f.oracle/x.md a.ts` | passes | refused |
| Bash `rg -uu quokka -g.oracle/x.md` | passes | refused |
| shell output `{"path":"a\n.oracle/x.md"}`, where `\n` is a printed backslash and an n | shown | withheld |

**Issue:** the lookbehind `(?<![A-Za-z0-9_-])` takes the option letter for the end of a longer name. The first command
prints book text, and its output need not name the folder, so the scrub does not catch it either.

AGENTS.md says that the guard "refuses a call that names the folder in a path, a glob or anywhere in a shell command",
which is untrue for these calls. 40-04-SUMMARY.md records the output half as a known limit "for the list of plan 40-08",
but the list in AGENTS.md does not have it, and the command half is recorded nowhere. This is a warning and not
critical, because AGENTS.md treats the guard as a second line behind the rule itself.

**Fix:** let the name follow a short option.

```ts
const storeName = /(?:(?<![A-Za-z0-9_-])|(?<=(?:^|\s)-[A-Za-z]))\.oracle(?![A-Za-z0-9_-])/i;
```

Measured: the first three rows are refused, and `store-path.test.ts` (17) and `read-ban.test.ts` (79) pass. For the
printed line break, either accept a backslash and a letter in front as well, or add one line to the list of misses in
AGENTS.md: "a name printed right after a letter or digit, as in escaped JSON".

### WR-03: A `<<` in Bash arithmetic is read as a here-document, and every later line is skipped

**File:** `plugins/tddux/hooks/shell-segments.ts:76-87` and `92-95`
**Classification:** WARNING
**Evidence:** measured

Input, with a real line break:

```bash
x=$((1 << 3))
git reset --hard
```

`findUndo` returns nothing. `echo $((1<<3))` and `if (( flags << 2 )); then echo y; fi`, each followed by an undo on the
next line, give the same.

**Issue:** `<<` is queued as a here-document with the delimiter `3`. At the end of the line the reader looks for a line
that holds only `3`, finds none, and drops the rest of the command as data. The guard stays blind for the whole
remainder, not for one command. README.md and `known-misses.ts` name other texts that the guard reads wrongly, but not
this one.

**Fix:** remember that a `(` directly after a `(` opens arithmetic, and queue no here-document in there.

```ts
} else if (character === '(') {
  const arithmetic = reading.arithmetic || command[index - 1] === '(';

  open(')');
  reading.arithmetic = arithmetic;
}
// in endWord:
const heredoc = dialect === 'bash' && !reading.arithmetic ? /^\d*<<(-?)(?!<)(.*)/.exec(word) : null;
```

`Reading` gains `arithmetic?: boolean`. Measured: the three inputs are found, and `undo-forms.test.ts` (453) and
`shell-segments.test.ts` (13) pass.

## Info

### IN-01: Three shapes the phase knows about are missing from `known-misses.ts` and the README

**File:** `plugins/tddux/hooks/known-misses.ts:1-2`, `README.md:383-386`
**Classification:** WARNING tier not reached: a gap between two records, with a measured input
**Evidence:** measured

40-05-SUMMARY.md, "Open", names `bash run.sh -c "git stash"` (refused, undoes nothing), `cmd /c"git stash"` (passes) and
a command that goes on after `&>`, as in `git reset &>/dev/null --hard` (passes). All three still behave so.
`known-misses.ts` says it holds "What the guard is known to get wrong", but has none of them. The README marks its list
of misses as not complete; it does not say so of its list of wrong refusals.
**Fix:** add the three rows and their phrases, the first one to `falseCatchRows`.

### IN-02: More undo spellings that pass and are recorded nowhere

**File:** `plugins/tddux/hooks/git-undo-rules.ts:18-28` and `88`, `plugins/tddux/hooks/undo-forms.ts:13-19`
**Classification:** Info; the README says that its list of misses is not complete
**Evidence:** measured that each passes; that each is an undo is read

- `git checkout --conflict=merge a.txt`: rewrites the file as `-m` does, which is caught. One more word in
  `rewritesPath` covers it.
- PowerShell `[string]$x = git stash`, `$a, $b = git stash`, `return git stash` and `. git stash`. Plain `$x = git stash`
  is caught, so a typed variable is the likely one.
- `sudo -g staff git stash`, `env --unset GIT_DIR git stash` and `coproc git stash`.
- `git checkout - a.txt`, since `-` is not counted as a revision.
- A `node -e` script with an apostrophe in a comment in front of the `execSync('git stash')` line.
- A Bash here-document with CRLF line ends, which hides the lines after it (its effect in Bash is inferred).

**Fix:** take the first two, which are cheap, and leave the rest.

### IN-03: Strict validation of the plugin folder fails on the test files; no user is affected

**File:** `plugins/tddux/hooks/*.test.ts`
**Classification:** Info
**Evidence:** measured with Claude Code 2.1.358

`claude plugin validate --strict plugins/tddux` exits 1. All 21 warnings come from the validator's own type-check of the
six test files, which knows neither Node.js types nor the repository's `tsconfig`. None is about a file that the hooks
module loads. `claude plugin validate plugins/tddux` exits 0, and so does `claude plugin validate --strict .` at the
repository root.

It does not matter to a user who installs the plugin: the engine loads `register.ts` and what it imports, and the test
files are only copied along. That installing runs no strict check is inferred from the installs of plan 40-06. It would
matter if a strict check of the plugin folder became a gate; no workflow here runs one.

**Fix:** none is needed. Keep the root as the validation target. If the folder has to pass on its own, the smallest
change that works is to move the six test files out of `hooks/`: a scratch copy with them in `tests/` beside `hooks/`
exits 0, while `hooks/tests/` still exits 1. That move departs from D-06 ("a `.test.ts` beside it") and also touches the
imports, `check:guards`, `tsconfig.guards.json` and `stryker.guards.config.ts`.

### IN-04: The `.gitignore` comment names one reader of the store, and there are two

**File:** `.gitignore:125`
**Classification:** Info
**Evidence:** read

The comment says "Only the read-only oracle-reviewer subagent reads this". AGENTS.md and `read-ban.ts:86` allow `oracle`
and `oracle-reviewer`.
**Fix:** "Only the read-only oracle and oracle-reviewer subagents read this".

---

_Reviewed: 2026-12-30T15:58:00Z_
_Reviewer: Claude (gsd-code-reviewer)_
_Depth: deep_
