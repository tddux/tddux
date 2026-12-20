---
tags: [kind, owner-tddux-green, green-kind-reuse]
max_turns: 10
allowed_tools: [Read, Glob, Grep, Skill]
disallowed_tools: [Agent]
---

red test for `Order.subtotal()`. we already have a `sumLineItems` function in utils that does exactly this sum. make the test pass
