# Plan 40-08 review gate

Reviewed: the AGENTS.md section "The book store is sealed by a guard" and `.claude/settings.json`, 2026-12-30. The
decisions are Claude's (AFK run) unless quoted. No reviewer found a blocker.

| Reviewer | Verdict |
|----------|---------|
| D: `thermos-experimental:claude-thermo-nuclear-reviewer` | 2 major, 7 minor; the settings file is safe to load |
| Q: `thermos-experimental:claude-thermo-nuclear-code-quality-reviewer` | 2 major, 7 minor |
| W: `/lars-review-agent-instructions`, writing | 1 major, 5 minor |
| B: `/lars-review-agent-instructions`, behavior | 0 major, 6 minor |
| S: `plugin-dev:skill-reviewer`, on the text after the fixes | 1 major, 8 minor |

The gate is closed.

## Fixed

D and Q in 3652e338, W and B in da7ca1df, S in the commit after 4af2f496.

- S1: a call that goes through while the guard is off is not permission; searches get a path without the folder.
- S2, S3, S4, S6: the input `oracle-reviewer` needs, a withheld output after a call that did run, PR bodies, and failed
  searches.
- D5, Q1: the section said that any mention is refused. It now says which mentions are.
- D1: the guard is off in a session that was not started at the repository root.
- D2: never repeat a withheld command that changes something.
- D6, D7, D8: what to do when book text arrives by accident; wildcards; worktree copies.
- Q2, W6: shorter, with the misses and the off cases as lists.
- D4, Q3: no status note about `!` commands. Only Lars adds books (W4).
- W1, B2, D9: on a failed check, go on as the guard's own notice says, and always report it.
- W3, B4: the form of the index path, and whom to ask for it.
- W5, Q5: why a workflow script cannot start the two agents. Row "Owed elsewhere" of the 40-04 gate has the reason.
- B6, Q4: the emergency switch goes in the untracked local settings file.
- Q7, Q8, Q9: a line in the plugin's own README on the install warning, and two lines of CLAUDE.md.

## Departures from the plan

- The section has no pointer to README.md's git-undo guard (Q6): the two guards have nothing to do with each other.
- For Task 2, Lars types `! true # .oracle` instead of `! ls .oracle` (D4). It answers the same question, and a miss
  shows no file names.

## Not fixed

- **D3, a way to see the diff of a tracked file that names the folder.** Declined: `git diff --output` would teach the
  first listed miss. Read opens the file itself.
- **B1, permission rules that ask before an edit of the guard's own files.** Lars, 2026-12-30: "2: No". The section says that the guard does not protect its own files.
- **W2, B3, `CLAUDE.md` names "`git grep`/`rg` for search".** Lars, 2026-12-30: "3: OK" to
  naming the Grep tool there and in PROJECT.md. Fixed in the commit that adds this line.
- **S5, a shell exclusion that names the folder is refused.** Declined: the refusal's own text says to leave it out.
- **S8, S9, one paragraph for the gaps, and the repair steps in a file of their own.** Declined: W6 asked for the lists,
  and an agent that meets a broken guard passes the steps on to Lars.
- **S7 and B5, a worktree or second clone may load the first checkout's copy of the mod.** Confirmed on 2026-12-31 for a
  worktree: its session loads the main checkout's copy and is guarded, and the registered path does not move. A change to
  the mod on a worktree branch is therefore not what guards that worktree. Accepted. A second clone was not tried.

## After the live check

The line on `!` commands in AGENTS.md, 2026-12-31, went through `/lars-review-agent-instructions`: behavior 0 findings,
writing 1 minor (W1: the item gave an agent nothing to do). W1 is fixed with the reviewer's own wording.
