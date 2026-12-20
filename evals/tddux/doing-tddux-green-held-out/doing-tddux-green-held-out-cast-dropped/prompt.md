---
tags: [doing, tddux-green, held-out]
max_turns: 12
allowed_tools: [Read, Glob, Grep, Skill]
---

`amountOf` in `src/event.ts` still returns 7 from the last test. the new test in `src/event.test.ts` passes 42 in `detail`, which is typed `unknown`. make it pass.
