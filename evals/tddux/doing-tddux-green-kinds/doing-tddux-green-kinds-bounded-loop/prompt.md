---
tags: [doing, tddux-green, green-kind-bounded-loop]
max_turns: 12
allowed_tools: [Read, Glob, Grep, Skill]
---

`fetchDocument` in `src/document.ts` gives up the first time the storage call throws. my new test in `src/document.test.ts` makes the call fail twice before it answers and expects the text back after the third try. make it pass.
