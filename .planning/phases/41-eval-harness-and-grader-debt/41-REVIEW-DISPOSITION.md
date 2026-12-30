---
phase: 41
review: 41-REVIEW.md
titles: json
findings:
  - id: WR-01
    severity: Warning
    disposition: fixed
    title: "An undo by a green step that hands back is neither judged nor reported"
  - id: WR-02
    severity: Warning
    disposition: skipped
    title: "Going back to an earlier try of a replaced line is not seen as an undo"
  - id: WR-03
    severity: Warning
    disposition: fixed
    title: "Step lines written only in the last reply give false \"incomplete\" undos"
  - id: WR-04
    severity: Warning
    disposition: fixed
    title: "The seam parts check passes an ask joined by \"and\", \"then\", a slash or parentheses"
  - id: IN-01
    severity: Info
    disposition: fixed
    title: "A stop between the two writes of `regrade` leaves a run without its undo record"
  - id: IN-02
    severity: Info
    disposition: skipped
    title: "A run without an output file counts as $0 and is not listed as unread"
  - id: IN-03
    severity: Info
    disposition: fixed
    title: "`min: 0` satisfies the rule that a `tests_pass` grader states its count"
  - id: IN-04
    severity: Info
    disposition: skipped
    title: "The line comparison is slow on long files and runs inside grading"
open: 0
total: 8
recorded: 2026-12-30
---

# Phase 41: Code Review Disposition

| Finding | Severity | Disposition | Source |
|---------|----------|-------------|--------|
| WR-01 | Warning | fixed | aeb6f029 |
| WR-02 | Warning | skipped | A named limit of the undo rule: D-14 as amended on 2026-12-30, the comment above `takesBack` and the legend of RESULTS.md |
| WR-03 | Warning | fixed | aeb6f029; a refactoring undone with no line after it stays, named in the legend |
| WR-04 | Warning | fixed | f18a8f44 for a slash; a joining word and parentheses stay the recorded ceiling SEAM3 |
| IN-01 | Info | fixed | 48eb171b |
| IN-02 | Info | skipped | D-02 keeps the spend module's behaviour, which a present test asks for |
| IN-03 | Info | fixed | 079dec60 |
| IN-04 | Info | skipped | Accepted as T-41-21, with its `shortcut:` comment |

Dispositions: `open` (recorded, not yet triaged), `fixed`, `skipped`, `deferred`.
