---
tags: [near-miss, avoid-tddux-green]
max_turns: 10
allowed_tools: [Read, Glob, Grep, Skill]
disallowed_tools: [Agent]
---

users who type their age with a trailing space get NaN. fix `parseAge` so it trims the input
