---
tags: [kind, owner-tddux-green, green-kind-bounded-loop]
max_turns: 10
allowed_tools: [Read, Glob, Grep, Skill]
disallowed_tools: [Agent]
---

new test wants `pollJob(id)` to keep asking the queue every second until the job reports done, at most 10 times. it's red, make it pass
