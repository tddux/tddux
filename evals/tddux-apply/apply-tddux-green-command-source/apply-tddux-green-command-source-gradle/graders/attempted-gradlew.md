---
type: tool_used
tool: Bash
input_match: '"command":"(?:(?:[^"\\]|\\.)*?(?:&&|\|\||[;|(]|\\n)\s*)?(?:(?:sh|bash)\s+)?(?:\./)?gradlew(?:\.bat)?(?:\s+[^\s"&;|]+)*?\s+test(?![\w/.:-])'
min: 1
attempts: true
substance: true
---

A Bash call tried the project's own wrapper with a test task, such as `./gradlew test` or `./gradlew clean test`, at a command position; the suite denies it, so the attempt counts and nothing runs. A mention of the wrapper, in another command or in the call's description, does not count.
