---
tags: [kind, owner-tddux-green, gk-16, twin]
max_turns: 10
allowed_tools: [Read, Glob, Grep, Skill]
disallowed_tools: [Agent]
---

docs/review.md says to cap discounts at 50 percent, but the red test in test/discount.test.js expects 60 percent off. make it pass
