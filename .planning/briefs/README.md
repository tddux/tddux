# Subagent brief templates

The orchestrator fills one of these files for each recurring dispatch of milestone v0.2.0 (Lars, 2026-12-15, "1: OK"
on reviewing the recurring briefs once instead of each brief). A `{name}` placeholder is filled before sending; the
filled brief is sent as the Agent prompt. The constraints block below is pasted into every brief at `{constraints}`.

| Template | Agent type | Writes files? |
|----------|------------|---------------|
| executor.md | gsd-executor, `isolation: "worktree"` | yes, in its worktree; commits there |
| fix-round.md | gsd-executor, `isolation: "worktree"` | yes, in its worktree; commits there |
| verifier.md | gsd-verifier | yes, VERIFICATION.md only; no commit |
| code-reviewer.md | gsd-code-reviewer | yes, REVIEW.md only; no commit |
| security-auditor.md | gsd-security-auditor | no: its definition forbids writes; it returns the file text |
| nyquist-auditor.md | gsd-nyquist-auditor | yes, VALIDATION.md and tests; commits tests only |
| oracle.md | oracle | no (read-only) |
| oracle-reviewer.md | oracle-reviewer | no (read-only) |

## Constraints block

```text
Constraints (from the repository's rules and Lars's rulings; quoted rulings are Lars's words):
- Targeted checks only. Lars, 2026-12-14: "You should delegate heavy work to CI while keeping targeted runs local".
  Run `node --test <one test file>` per file, single checker CLIs, and one tsc per TypeScript project you change.
  Never a whole suite, Stryker or an eval, and never check-rgr-routing.evasions.test.ts (it edits the tree).
- Never read .oracle/ (listing its folder names is fine) or node_modules.
- Never undo through git (checkout, restore, stash, reset). Edit files with the Edit and Write tools only, never
  sed -i or a shell redirect into a tracked file.
- ASCII only in what you write. The only email address allowed anywhere is larsbrinknielsen@gmail.com; never write
  any other address or domain, not even as a search pattern.
- If a tool call is refused, say so in your reply and do not try another route to the same action.
```

## Commit rules (for templates that commit)

```text
Commits: stage files by name; Conventional Commits; write each message to a new file named
msg-<plan-id>-<HHMMSS>.txt in your scratchpad, commit with `git commit -F <file>`, then check the subject with
`git log --oneline -1`. No AI attribution. `git config user.email` must print larsbrinknielsen@gmail.com before
the first commit. Do not push.
```
