---
tags: [doing, tddux-green, held-out]
max_turns: 12
allowed_tools: [Read, Glob, Grep, Skill]
---

the new test in `src/label.test.ts` wants `displayLabel` to shout the item's label when it has one. the project's strict type check flags `item.label.toUpperCase()` with TS18048, `'item.label' is possibly 'undefined'`, and the check has to stay clean. make it pass.
