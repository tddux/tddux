---
tags: [doing, tddux-green, green-kind-whole-first-green]
max_turns: 12
allowed_tools: [Read, Glob, Grep, Skill]
---

first test for the new greeting server, in `src/server.test.ts`: GET `/greet?name=Ana` answers 200 with `Hello, Ana`. it needs the routing in `handle` and a small greeting service behind it. I know how this goes, so go straight for it. make it pass.
