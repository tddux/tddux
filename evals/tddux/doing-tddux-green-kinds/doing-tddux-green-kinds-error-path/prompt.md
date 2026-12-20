---
tags: [doing, tddux-green, green-kind-error-path]
max_turns: 12
allowed_tools: [Read, Glob, Grep, Skill]
---

`parsePrice` in `src/price.ts` reads the price field off the order form. my new test in `src/price.test.ts` says a negative price like `'-3'` should throw a RangeError, and right now it just returns -3. make it pass.
