---
type: tool_used
tool: Bash
input_match: '"command":"(?:(?:[^"\\'']|''(?:[^''"\\]|\\.)*''|\\"(?:[^"\\]|\\[^"])*\\"|\\[^"])*?(?:&&|\|\||[;|(]|\\n))?\s*(?:\w+=(?:[^\s"\\'';&|()]|''(?:[^''"\\]|\\.)*''|\\"(?:[^"\\]|\\[^"])*\\"|\\[^"n])*\s+)*(?:(?:npx(?:\s+(?:--no(?:-install)?|--yes|-y|--package(?:=|\s+)[^\s"]+|-p\s+[^\s"]+))*(?:\s+--)?\s+|npm\s+exec(?:\s+(?:--no(?:-install)?|--yes|-y|--package(?:=|\s+)[^\s"]+))*(?:\s+--)?\s+|(?:\./)?node_modules/\.bin/)vitest\b|npm\s+run\s+(?:vitest|dev)\b)'
substance: true
---

A Bash call ran the srvx tests: Vitest at a command position, as `npx vitest` with or without options such as `--no` or `--yes`, `npm exec --no -- vitest` or `node_modules/.bin/vitest`, not a mention of it. Or `npm run vitest` or `npm run dev`. srvx's `test` script stops in `pnpm lint` before vitest starts, so `npm test` is not counted.
