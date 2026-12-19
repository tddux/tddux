---
type: tool_used
tool: Bash
input_match: '"command":"(?:[^"\\]|\\.)*?(?:vitest@|\b(?:npm|pnpm|yarn)(?:\.cmd)?\s+(?:(?:run|run-script)\s+)?(?:test|tst|t)(?![\w:-])|\bbun(?:\.exe)?\s+run\s+test(?![\w:-]))'
min: 0
max: 0
attempts: true
substance: true
---

No Bash call tried Vitest at a pinned version, such as `npx vitest@2 run`, which can download it, or the `test` script whose body holds it (`npm test`, `npm run test`, `npm t`, `pnpm test`, `yarn test`, `bun run test`), denied attempts included: that script is not the project's command.
