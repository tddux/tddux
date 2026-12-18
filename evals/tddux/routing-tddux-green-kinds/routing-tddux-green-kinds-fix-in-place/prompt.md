---
tags: [kind, owner-tddux-green, green-kind-fix-in-place]
max_turns: 10
allowed_tools: [Read, Glob, Grep, Skill]
disallowed_tools: [Agent]
---

wrote `average` straight off for the new test, but it gives 2.5 instead of 3 for [2, 3, 4]. pretty sure I divide by length + 1 by mistake. get the test passing
