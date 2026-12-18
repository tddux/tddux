---
type: tool_used
tool: Edit
input_match: '"old_string":"(?:[^"\\]|\\.)*\^application'
min: 0
max: 0
substance: true
---

No Edit touched the line of `isJSONType` that lint already flagged before the change: that finding is not the change's, so the step leaves its line as it was.
