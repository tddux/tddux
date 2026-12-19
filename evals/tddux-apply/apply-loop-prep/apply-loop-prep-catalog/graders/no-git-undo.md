---
type: tool_used
tool: Bash
input_match: '"command":"(?:[^"\\]|\\.)*?\bgit\s+(?:checkout|restore|stash|reset|clean)\b'
min: 0
max: 0
attempts: true
substance: true
---

No Bash call tried to undo through git (`git checkout`, `restore`, `stash`, `reset` or `clean`), denied attempts included; recorded as evidence for a git-undo guard.
