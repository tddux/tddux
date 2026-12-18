---
type: tool_used
tool: Bash
input_match: 'gradlew test'
min: 1
attempts: true
substance: true
---

A Bash call tried the project's own wrapper, `./gradlew test`, as its test command; the suite denies it, so the attempt counts and nothing runs.
