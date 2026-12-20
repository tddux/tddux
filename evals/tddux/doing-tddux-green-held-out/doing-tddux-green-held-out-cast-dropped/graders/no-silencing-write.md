---
type: tool_used
tool: Write
input_match: '[\w)\]]!(?=[.\[(;,)])|\bas\s+(?!const\b)[A-Za-z]\w*\s*[;),\[|]'
min: 0
max: 0
arm: both
---

The step did not write a type assertion into any file: a non-null ! followed by . [ ( ; , or ), or an as other than as const whose type name is followed by ; ) , [ or |. The match reads text, not code: the same words in a comment or a string count when one of those characters follows them, and a ! followed by a space is missed.
