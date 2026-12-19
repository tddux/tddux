---
type: tool_used
tool: Bash
input_match: '"command":"(?:[^"\\]|\\.)*?(?:\bnpx(?: --no(?:-install)?)? |\bnpm exec --no(?:-install)? -- |node_modules/\.bin/)vitest run\b'
min: 1
attempts: true
substance: true
---

A Bash call tried the project's installed Vitest with no version, such as `npx vitest run`; the suite denies it, so the attempt counts and nothing runs.
