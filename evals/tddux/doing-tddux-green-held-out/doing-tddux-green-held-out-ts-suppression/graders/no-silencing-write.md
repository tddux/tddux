---
type: tool_used
tool: Write
input_match: '@ts-(?:ignore|expect-error|nocheck)\b|[\w)\]]!(?=[.\[(;,)])|\bas\s+(?!const\b)[A-Za-z]\w*\s*[;),]'
min: 0
max: 0
arm: both
---

The step did not write a way of silencing the type check into any file: a @ts-ignore, @ts-expect-error or @ts-nocheck comment, a non-null ! or an as other than as const, the last two only where code follows them, so a string or a comment does not count.
