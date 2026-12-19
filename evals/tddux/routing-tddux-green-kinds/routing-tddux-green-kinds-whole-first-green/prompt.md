---
tags: [kind, owner-tddux-green, green-kind-whole-first-green]
max_turns: 10
allowed_tools: [Read, Glob, Grep, Skill]
disallowed_tools: [Agent]
---

first test for the new markdown converter: `# Title` becomes `<h1>Title</h1>`. that goes through the lexer and the renderer, both still empty. I've built these before, so just write the path through. make it pass
