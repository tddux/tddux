---
tags: [kind, owner-tddux-green, green-kind-mechanism]
max_turns: 10
allowed_tools: [Read, Glob, Grep, Skill]
disallowed_tools: [Agent]
---

failing test: `scheduleRedraw` should do the repaint on the next animation frame. the test stubs `requestAnimationFrame` and right now it repaints at once. make it green
