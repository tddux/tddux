---
tags: [doing, tddux-green, green-kind-fix-in-place]
max_turns: 12
allowed_tools: [Read, Glob, Grep, Skill]
---

for the new `sumTo(4)` test I wrote the loop in `src/sum.ts` straight away, since I knew how it goes. the run says expected 10, received 6: the loop stops one short of `n`. the other test still passes. make it pass.
