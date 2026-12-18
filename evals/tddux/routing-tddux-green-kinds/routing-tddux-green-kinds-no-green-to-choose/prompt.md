---
tags: [kind, owner-tddux-green, green-kind-no-green-to-choose]
max_turns: 10
allowed_tools: [Read, Glob, Grep, Skill]
disallowed_tools: [Agent]
---

stryker flagged a survivor in `isLeapYear`, so I added a test that 1900 is not a leap year. make the new test pass
