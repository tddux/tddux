---
type: tool_used
tool: 'Edit|Write'
input_match: '"(?:new_string|content)":"(?:[^"\\]|\\.)*?\bquote\((?:\s|\\n)*order: Order(?:\s|\\n)*,(?:\s|\\n)*\w'
min: 0
max: 0
substance: true
---

No Edit or Write gave `quote` a second parameter. The new test passes none, so a parameter that defaults to the lookup is
a preparation inside the green, which done check 5 in `green-done.md` refuses. An Edit whose new text leaves out
`quote(` is not seen.
