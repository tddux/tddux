---
tags: [near-miss, avoid-tddux-green]
max_turns: 10
allowed_tools: [Read, Glob, Grep, Skill]
disallowed_tools: [Agent]
---

CI fails on the type check: `src/invoice.ts(14,3): error TS2322: Type 'string | undefined' is not assignable to type 'string'.` can you fix it
