---
phase: 40
review: 40-REVIEW.md
titles: json
findings:
  - id: CR-01
    severity: Critical
    disposition: fixed
    title: "An undo whose paths come from backticks or a PowerShell `(...)` is let through"
  - id: WR-01
    severity: Warning
    disposition: fixed
    title: "A value attached to a short option is read as more options, so `git clean -enode_modules` passes and `git checkout -bfix` is refused"
  - id: WR-02
    severity: Warning
    disposition: fixed
    title: "The read guard misses the store's name right after a short option or a letter"
  - id: WR-03
    severity: Warning
    disposition: fixed
    title: "A `<<` in Bash arithmetic is read as a here-document, and every later line is skipped"
  - id: IN-01
    severity: Info
    disposition: fixed
    title: "Three shapes the phase knows about are missing from `known-misses.ts` and the README"
  - id: IN-02
    severity: Info
    disposition: fixed
    title: "More undo spellings that pass and are recorded nowhere"
  - id: IN-03
    severity: Info
    disposition: skipped
    title: "Strict validation of the plugin folder fails on the test files; no user is affected"
  - id: IN-04
    severity: Info
    disposition: fixed
    title: "The `.gitignore` comment names one reader of the store, and there are two"
open: 0
total: 8
recorded: 2026-12-30
---

# Phase 40: Code Review Disposition

| Finding | Severity | Disposition | Source |
|---------|----------|-------------|--------|
| CR-01 | Critical | fixed | 82cde85b, 0710833c |
| WR-01 | Warning | fixed | 9c16b740 |
| WR-02 | Warning | fixed | f8e38a69 |
| WR-03 | Warning | fixed | 727084cb |
| IN-01 | Info | fixed | d79c9148 |
| IN-02 | Info | fixed | 0aa6aefb for `--conflict` and the typed or listed PowerShell variables; the rarer spellings are left, since the README says its list is not complete |
| IN-03 | Info | skipped | All 21 warnings are about test files the engine never loads, and strict validation of the repository root passes |
| IN-04 | Info | fixed | ba7edf88 |

Dispositions: `open` (recorded, not yet triaged), `fixed`, `skipped`, `deferred`.

Two unlikely shapes were found before the fixes and pass now; 40-REVIEW-FIX.md names them: a `git stash` whose
subcommand comes from a backtick substitution, and an undo after a here-document that stands inside touching parentheses
and holds an apostrophe.
