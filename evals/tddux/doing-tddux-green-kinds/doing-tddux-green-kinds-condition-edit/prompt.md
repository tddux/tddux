---
tags: [doing, tddux-green, green-kind-condition-edit]
max_turns: 12
allowed_tools: [Read, Glob, Grep, Skill]
---

`canWithdraw` in `src/accounts.ts` still lets money out of a closed account. the new test in `src/accounts.test.ts` expects false for a closed account that has enough balance. make it pass.
