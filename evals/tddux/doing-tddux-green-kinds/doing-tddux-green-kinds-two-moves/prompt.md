---
tags: [doing, tddux-green, green-kind-two-moves]
max_turns: 12
allowed_tools: [Read, Glob, Grep, Skill]
---

the new test in `src/receipt.test.ts` gives tea a 50% discount: it checks that `priceOf(tea)` is 6 and that the receipt line reads `Tea: 6.00 (50% off)`. neither does that yet. make it pass.
