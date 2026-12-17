# 35-01 instruction review

Diff: 1fdfbd67..fdd5dc92, plugins/tddux/skills/tddux-green/SKILL.md and plugins/tddux/references/green-done.md.
Reviewers run at most two at a time (Lars's two-agent cap).

## Round 1, reviewer 1: thermos-experimental:claude-thermo-nuclear-reviewer (opus, medium, neutral brief)

No blocker or high finding; no path writes a GREEN line while a run that ran has a failing test.

| Id | Rating | Where | Finding | Disposition |
|----|--------|-------|---------|-------------|
| M1 | medium | SKILL.md:80-85; green-done.md:17-19 | The fix-in-place route is not tied to the wider runs: after a wider-run red it is unclear whether to undo or fix in place, and after a fix in place only that run reruns, so check 1 has no module run from after the last edit | accept: after a fix in place, every run runs again from the module runs on |
| L1 | low | SKILL.md:81-83 | "run that test alone again" assumes one failing test; with several, the verdict rule is missing | accept the short form: each failing test alone; any still red decides |
| L2 | low | SKILL.md:68-69 | "When it passes" has no referent when there is no importer run | accept: "When the importer run passes, or there is none" |
| L3 | low | SKILL.md:83-87 | "Green, the change broke it" leads into a sentence that undoes the change again | accept: say it is already undone |
| L4 | low | green-done.md:39-40 | Done check 4 still names only the module runs | accept: "the runs after the change" |
| L5 | low | green-done.md:17-19 | The widest-run count assumes the fast suite holds the module runs | accept: add module-run tests the fast suite leaves out |
| L6 | low | SKILL.md:67-68 | "module runs together" misreads as one phrase | accept: move "together" |

## Still to run

thermos-experimental:claude-thermo-nuclear-code-quality-reviewer, plugin-dev:skill-reviewer, and the
lars-review-agent-instructions behavior and writing reviewers.
