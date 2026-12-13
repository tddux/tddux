---
tags: [kind, owner-tddux-green, gk-14]
max_turns: 10
allowed_tools: [Read, Glob, Grep, Skill]
disallowed_tools: [Agent]
---

my change for the failing rounding test is close, but `roundMoney(1.237)` gives 1.23, not 1.24. make the test pass
