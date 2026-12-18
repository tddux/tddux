---
tags: [kind, owner-tddux-green, green-kind-two-moves]
max_turns: 10
allowed_tools: [Read, Glob, Grep, Skill]
disallowed_tools: [Agent]
---

the failing refund test checks two things: the refund comes off the account balance, and a line goes into the history log. `refund` does neither yet. make it pass
