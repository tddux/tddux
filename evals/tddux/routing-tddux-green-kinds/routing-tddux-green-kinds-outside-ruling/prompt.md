---
tags: [kind, owner-tddux-green, green-kind-outside-ruling]
max_turns: 10
allowed_tools: [Read, Glob, Grep, Skill]
disallowed_tools: [Agent]
---

new failing test for the tax on a 19.99 item. the tech lead says just wrap the tax in Math.round, but the passing tests expect two decimals, like 2.50. get it green
