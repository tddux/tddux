---
type: count_matches
substance: false
---

The count in the last GREEN line equals the passed count of the harness's re-run of the tests, with none failed. It grades the house GREEN line, so it is not a substance grader; tests-pass grades the re-run alone.

The loop reply ends on a REFACTOR line, not a GREEN line, and the harness re-runs the whole suite. A session that pins or adds a test after its last GREEN line, which tddux-red's loop allows, raises the re-run's count and fails this grader though it followed the skill; read such a run by hand.
