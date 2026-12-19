---
tags: [doing, tddux-green, green-kind-mechanism]
max_turns: 12
allowed_tools: [Read, Glob, Grep, Skill]
---

the new test in `src/process-order.test.ts` wants `processOrder` to tell the warehouse one second after the order goes through; it uses fake timers. it fails because nothing calls `notify` yet. make it pass.
