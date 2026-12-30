---
phase: 40-git-undo-guard-and-oracle-read-ban
fixed_at: 2026-12-30T16:10:00Z
review_path: .planning/phases/40-git-undo-guard-and-oracle-read-ban/40-REVIEW.md
iteration: 1
findings_in_scope: 8
fixed: 7
skipped: 1
status: partial
---

# Phase 40: Code Review Fix Report

**Fixed at:** 2026-12-30T16:10:00Z
**Source review:** .planning/phases/40-git-undo-guard-and-oracle-read-ban/40-REVIEW.md
**Iteration:** 1

**Summary:**
- Findings in scope: 8
- Fixed: 7
- Skipped: 1 (IN-03, by decision of the brief)

Each code fix started with one failing test row, quoted below. Each new condition was then changed by hand with Edit,
a test failed, and the change was put back. Stryker was not run: the mutation score of 100 is for CI to confirm.

## Fixed Issues

### CR-01: An undo whose paths come from backticks or a PowerShell `(...)` is let through

**Status:** fixed: requires human verification
**Files modified:** `plugins/tddux/hooks/shell-segments.ts`, `plugins/tddux/hooks/shell-segments.test.ts`,
`plugins/tddux/hooks/undo-forms.test.ts`
**Commit:** 82cde85b, 0710833c
**First red line:** ``not ok 255 - bash: "git checkout -- `git diff --name-only`" is found as git checkout``
**Applied fix:** as proposed: `open()` keeps an empty word for the substitution. The second commit closes a side effect
found while probing: the kept word hid a comment glued to a parenthesis (`(ls)# it's`), so a `#` after an empty word
starts a comment as before.

### WR-01: A value attached to a short option is read as more options, so `git clean -enode_modules` passes and `git checkout -bfix` is refused

**Status:** fixed: requires human verification
**Files modified:** `plugins/tddux/hooks/git-undo-rules.ts`, `plugins/tddux/hooks/undo-forms.test.ts`
**Commit:** 9c16b740
**First red line:** `not ok 260 - bash: "git clean -fdx -enode_modules" is found as git clean`
**Applied fix:** the value is cut off before a subcommand's rule reads the words, with the letters given per subcommand:
`b` and `B` for checkout, `s` for restore, `e` for clean, `c` and `C` for switch. `hasOption` is unchanged. All its
callers were checked: checkout-index and read-tree have no short option with a value (`git <subcommand> -h`).

### WR-02: The read guard misses the store's name right after a short option or a letter

**Status:** fixed: requires human verification
**Files modified:** `.claude/mods/oracle-firewall/hooks/store-path.ts`,
`.claude/mods/oracle-firewall/hooks/store-path.test.ts`
**Commit:** f8e38a69
**First red line:** `not ok 9 - a store path right after a short option names the store`
**Applied fix:** a short option or a group of them (`-C`, `-rf`) may stand in front of the name, and so may a printed
JSON escape: a backslash and one of `b f n r t`. A file name that only ends in the same letters still passes, also a
one-letter one in a Windows path (`D:\x\a` and the ending). AGENTS.md is unchanged.

### WR-03: A `<<` in Bash arithmetic is read as a here-document, and every later line is skipped

**Status:** fixed: requires human verification
**Files modified:** `plugins/tddux/hooks/shell-segments.ts`, `plugins/tddux/hooks/undo-forms.test.ts`
**Commit:** 727084cb
**First red line:** `not ok 264 - bash: "x=$((1 << 3))\ngit reset --hard" is found as git reset`
**Applied fix:** as proposed. A here-document after an arithmetic line, inside `$(...)`, inside a `$(...)` in
arithmetic, and inside a subshell is still read as one; each has a row.

### IN-01: Three shapes the phase knows about are missing from `known-misses.ts` and the README

**Status:** fixed
**Files modified:** `plugins/tddux/hooks/known-misses.ts`, `README.md`
**Commit:** d79c9148
**First red line:** `not ok 1 - README.md names every known miss of the git-undo guard`
**Applied fix:** `cmd /c"git stash"` and `git reset &>/dev/null --hard` are miss rows, `bash run.sh -c "git stash"` is a
row of the wrong refusals, and the README names all three.

### IN-02: More undo spellings that pass and are recorded nowhere

**Status:** fixed: requires human verification (the first two shapes; the others stay, by decision of the brief)
**Files modified:** `plugins/tddux/hooks/git-undo-rules.ts`, `plugins/tddux/hooks/undo-forms.ts`,
`plugins/tddux/hooks/undo-forms.test.ts`, `plugins/tddux/hooks/known-misses.ts`, `README.md`
**Commit:** 0aa6aefb
**First red lines:** `not ok 270 - bash: "git checkout --conflict=merge a.txt" is found as git checkout`,
`not ok 273 - powershell: "[string]$x = git stash" is found as git stash`
**Applied fix:** `--conflict=<style>` with a path counts as `-m` does. The two-word form, which git accepts, was
already found; a row pins it. With a branch, `--conflict=<style>` is refused by mistake, as `-m` is, and is recorded
with it. In PowerShell the types in front of a variable and a list of variables are read past. The script of a shell is
now looked for before a variable is skipped, so `bash -c '$SETUP; git stash' $NAME` stays found.

### IN-04: The `.gitignore` comment names one reader of the store, and there are two

**Status:** fixed
**Files modified:** `.gitignore`
**Commit:** ba7edf88
**Applied fix:** the comment names both agents.

## Skipped Issues

### IN-03: Strict validation of the plugin folder fails on the test files; no user is affected

**File:** `plugins/tddux/hooks/*.test.ts`
**Reason:** skipped: the review says that no fix is needed, and the brief decided on no change
**Original issue:** `claude plugin validate --strict plugins/tddux` exits 1 on the validator's own type-check of the
test files.

## Wrong refusals looked for

179 harmless commands (113 Bash, 66 PowerShell) went through `findUndo` in scratch files, beside the classifier of
0e90ff09: none is refused now, and six that were refused before pass. 14 harmless texts went through the read guard's
name check: none is taken for the store. Inputs of 200,000 characters and more stay below 150 ms.

Two shapes that were found before now pass, both unlikely and neither recorded in `known-misses.ts`:

- a `git stash` whose subcommand comes from backticks or a PowerShell parenthesis, as in ``git stash `echo push` ``;
  the same with `$(...)` passed before too
- an undo after a here-document inside two parentheses that touch and are no arithmetic, `((cat <<'EOF'`, when the
  body holds an apostrophe

One wider refusal is on purpose: a value glued to a short option that ends like the store's name, as in `-hdb` and the
ending, is refused, since it cannot be told from a group of options.

## Verification

Run in the isolated worktree at 0710833c, with `tools/evals` installed there by `npm ci --ignore-scripts`.

| Check | Result |
|-------|--------|
| `npm --prefix tools/evals run check:guards` (type-check, then every test file of both hooks folders) | 790 of 790 pass |
| `node --test tools/evals/guard-docs.test.ts` | 2 of 2 pass |
| `claude plugin validate .` | exit 0 |

---

_Fixed: 2026-12-30T16:10:00Z_
_Fixer: Claude (gsd-code-fixer)_
_Iteration: 1_
