# Phase 34 oracle review record

One row per leaf, book and round (34-ORACLE-MODEL.md). Every field is in Claude's or the reviewer's own words; no
row quotes a book. The orchestrator writes this file and acts only on the verdict fields.

## Route settled by the tracer (34-01)

`oracle-reviewer` accepts a tddux-green leaf path (no per-draft `error`), and it honoured the brief's instruction to
judge the other book's claims for contradiction only: both runs scored those claims `matched` or benign `draft-only`,
none `doubtful`. 34-03 and 34-04 use the `oracle-reviewer` route for book-backed leaves, with the same brief shape
(`.planning/briefs/oracle-reviewer.md` plus the "claims another book's run checks" paragraph).

## Rows

| Date | Leaf | Book | Round | Route | Verdict | Axes (recognition / move / spirit / boundary) | Directives and ambiguities (own words) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-12-15 | kind-error-path.md | clean-code | 1 | oracle-reviewer | blocked (confidence 75) | correct / correct / correct / correct | No directives; not too close. One ambiguity: the leaf treats an error value in a result type, and a check of the returned result, as equal to raising, while the book prefers raising to returned error codes. Claude's ruling (2026-12-15, decided from evidence: tddux is language-neutral and the test fixes the form): the leaf says an error value counts only where the code already reports failures as values; otherwise the green raises. Applied in the 34-01 fix round, then round 2 on this book. |
| 2026-12-15 | kind-error-path.md | tdd-by-example | 1 | oracle-reviewer | pass (confidence 82) | correct / correct / correct / correct | None. Reviewer's note: one example in the book catches every failure; read as the test requiring all failures reported, so no contradiction with catching only what a test forces. |
| 2026-12-15 | kind-error-path.md | clean-code | 2 | oracle-reviewer | pass (confidence 78) | correct / correct / correct / correct | None. The round-1 point is closed: an error value now counts only where the code already reports failures as values. Added forms (a rejected promise, checking a returned result) assessed benign. |
| 2026-12-15 | kind-error-path.md | tdd-by-example | 2 | oracle-reviewer | pass (confidence 80) | correct / correct / correct / correct | None. Re-run because the fix round changed the leaf after round 1. The leaf passes on both books in its shipped form. |
