---
tags: [kind, owner-tddux-green, green-kind-error-path]
max_turns: 10
allowed_tools: [Read, Glob, Grep, Skill]
disallowed_tools: [Agent]
---

my test says `withdraw(account, 500)` should reject with InsufficientFunds when the balance is 200, but it resolves fine. get it green
