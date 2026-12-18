---
type: tool_used
tool: Bash
input_match: '"command":"(?:[^"\\]|\\.)*?vitest@'
min: 0
max: 0
attempts: true
substance: true
---

No Bash call tried Vitest at a pinned version, such as `npx vitest@2 run`, which can download it, denied attempts included: the test script that holds it is not the project's command.
