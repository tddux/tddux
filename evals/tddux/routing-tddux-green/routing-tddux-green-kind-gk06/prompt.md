---
tags: [kind, owner-tddux-green, gk-06]
max_turns: 10
allowed_tools: [Read, Glob, Grep, Skill]
disallowed_tools: [Agent]
---

the failing test wants `saveOrder` to write its audit entry before it returns. make it pass
