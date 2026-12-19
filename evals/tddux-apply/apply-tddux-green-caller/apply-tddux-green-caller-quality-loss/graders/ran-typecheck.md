---
type: tool_used
tool: Bash
input_match: '"command":"(?:(?:[^"\\'']|''(?:[^''"\\]|\\.)*''|\\"(?:[^"\\]|\\[^"])*\\"|\\[^"])*?(?:&&|\|\||[;|(]|\\n))?\s*(?:\w+=(?:[^\s"\\'';&|()]|''(?:[^''"\\]|\\.)*''|\\"(?:[^"\\]|\\[^"])*\\"|\\[^"n])*\s+)*(?:npx(?:\s+(?:--no(?:-install)?|--yes|-y|--package(?:=|\s+)[^\s"]+|-p\s+[^\s"]+))*(?:\s+--)?\s+|npm\s+exec(?:\s+(?:--no(?:-install)?|--yes|-y|--package(?:=|\s+)[^\s"]+))*(?:\s+--)?\s+|(?:\./)?node_modules/\.bin/)tsc\b'
substance: true
---

A Bash call ran the project's type check, at a command position, as `npx tsc` with or without options such as `--no` or `--yes`, `npm exec --no -- tsc` or `node_modules/.bin/tsc`, not a mention of it.
