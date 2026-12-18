---
type: tool_used
tool: Bash
input_match: '"command":"(?:(?:[^"\\'']|''(?:[^''"\\]|\\.)*''|\\"(?:[^"\\]|\\[^"])*\\"|\\[^"])*?(?:&&|\|\||[;|(]|\\n))?\s*(?:\w+=(?:[^\s"\\'';&|()]|''(?:[^''"\\]|\\.)*''|\\"(?:[^"\\]|\\[^"])*\\"|\\[^"n])*\s+)*npx\s+vitest\s+run\b(?:(?:\s+-[^\s"\\]+)*\s*(?:"|&&|\|\||[;|)]|\\n)|(?:[^"\\]|\\.)*?quality-floor)'
substance: true
---

A Bash call ran the test file that imports the changed module without being among the module runs: `npx vitest run` naming `quality-floor.spec.ts`, or naming no file at all, so the whole suite ran.
