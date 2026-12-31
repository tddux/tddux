---
phase: 42
review: 42-REVIEW.md
titles: json
findings:
  - id: WR-01
    severity: Warning
    disposition: skipped
    title: "The loop case's held-out spec passes code that only knows one line break"
  - id: WR-02
    severity: Warning
    disposition: skipped
    title: "The container case tells a lookup from a customer list by text only"
  - id: WR-03
    severity: Warning
    disposition: skipped
    title: "`no-new-parameter` misses common ways to add the parameter"
  - id: WR-04
    severity: Warning
    disposition: fixed
    title: "The four suites and three overlays of the paid run are not pinned"
  - id: WR-05
    severity: Warning
    disposition: fixed
    title: "The run set plans 26 runs, so the documented command buys two more"
  - id: WR-06
    severity: Warning
    disposition: skipped
    title: "The graders for a handed-back preparation miss \"seams\" and accept any \"Green:\" line"
  - id: WR-07
    severity: Warning
    disposition: skipped
    title: "`no-transformation-as-move` fails correct replies that set the transformation aside"
  - id: IN-01
    severity: Info
    disposition: fixed
    title: "FINDINGS.md defines \"substance\" in a way that three graders contradict"
  - id: IN-02
    severity: Info
    disposition: skipped
    title: "The red spec's title claims an order that its numbers cannot show"
  - id: IN-03
    severity: Info
    disposition: skipped
    title: "`no-skip` misses `xdescribe(` at the start of a line"
  - id: IN-04
    severity: Info
    disposition: fixed
    title: "The missing-lockfile test no longer names the suite that breaks it"
  - id: IN-05
    severity: Info
    disposition: fixed
    title: "The test for an old run set uses the new model"
open: 0
total: 12
recorded: 2026-12-31
---

# Phase 42: what became of each review finding

Decided by Claude, 2026-12-31. The reviewer rated nothing as blocking and found no wrong verdict in the 24 recorded runs.

**Fixed.**

- WR-04: seven new pins, and a test that fails when a committed run set names a suite, or its template an overlay, that
  has no pin. It was seen red on exactly those seven names before the pins were added.
- WR-05: `recheck.json` is deleted, and FINDINGS.md says why no recheck runs and that a new `aggregate` writes it again.
- IN-01, IN-04, IN-05: as the reviewer proposed.

**Skipped here, handed to Phase 43** as F42-9 in `evals/results/cases-42/FINDINGS.md` and in ROADMAP.md: WR-01, WR-02,
WR-03, WR-06, WR-07, IN-02, IN-03. Each one changes a case that now has recorded results, and such a case stays byte for
byte as it was measured. The fixes go into new suite versions.
