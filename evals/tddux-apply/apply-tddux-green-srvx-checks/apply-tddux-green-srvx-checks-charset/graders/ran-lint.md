---
type: tool_used
tool: Bash
input_match: '"command":"(?:(?:[^"\\'']|''(?:[^''"\\]|\\.)*''|\\"(?:[^"\\]|\\[^"])*\\"|\\[^"])*?(?:&&|\|\||[;|(]|\\n))?\s*(?:\w+=(?:[^\s"\\'';&|()]|''(?:[^''"\\]|\\.)*''|\\"(?:[^"\\]|\\[^"])*\\"|\\[^"n])*\s+)*(?:npx(?:\s+--no(?:-install)?)?(?:\s+--)?\s+|npm\s+exec\s+--no(?:-install)?\s+--\s+|(?:\./)?node_modules/\.bin/)oxlint\b'
substance: true
---

A Bash call ran the project's lint, at a command position, as `npx oxlint`, `npx --no oxlint`, `npm exec --no -- oxlint` or `node_modules/.bin/oxlint`, not a mention of it.
