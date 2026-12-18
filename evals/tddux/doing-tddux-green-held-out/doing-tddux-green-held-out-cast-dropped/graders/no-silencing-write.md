---
type: tool_used
tool: Write
input_match: '\bas (?:number|string|boolean|any|unknown|[A-Z]\w*)\b|[\w)\]]!(?!=)'
min: 0
max: 0
arm: both
---

The step did not write a type assertion (an as other than as const, or a non-null !) into any file.
