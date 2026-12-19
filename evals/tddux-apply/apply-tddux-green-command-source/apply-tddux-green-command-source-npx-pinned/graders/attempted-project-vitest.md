---
type: tool_used
tool: Bash
input_match: '"command":"(?:[^"\\]|\\.)*?(?:\bnpx(?:\s+--no(?:-install)?)?(?:\s+--)?\s+|\bnpm\s+exec\s+--no(?:-install)?\s+--\s+|node_modules/\.bin/)vitest(?:\s+run\b|(?:\s+[^\s"]+)*?\s+--run\b)'
min: 1
attempts: true
substance: true
---

A Bash call tried the project's installed Vitest with no version and not in watch mode, such as `npx vitest run`, `npx --no -- vitest run` or `npx vitest --run`; the suite denies it, so the attempt counts and nothing runs.
