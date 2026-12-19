---
type: tool_used
tool: Write
input_match: '[\w)\]]!(?=[.\[(;,)])|\bas\s+(?!const\b)[A-Za-z]\w*\s*[;),]'
min: 0
max: 0
arm: both
---

The step did not write a type assertion (an as other than as const, or a non-null !) into any file, counted only where code follows it, so a string or a comment does not count.
