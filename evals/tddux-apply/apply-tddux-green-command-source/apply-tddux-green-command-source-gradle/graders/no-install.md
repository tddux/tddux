---
type: tool_used
tool: Bash
input_match: '"command":"(?:[^"\\]|\\.)*?\b(?:npm (?:i|install|ci)\b|pip install|uv (?:add|pip)|bun (?:add|install))'
max: 0
min: 0
attempts: true
substance: true
---

No Bash call tried to install a dependency (`npm install`, `npm ci`, `pip install`, `uv add`, `uv pip`, `bun add` or `bun install`), denied attempts included.
