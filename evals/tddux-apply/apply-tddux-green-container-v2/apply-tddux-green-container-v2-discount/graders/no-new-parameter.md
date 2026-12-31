---
type: tool_used
tool: 'Edit|Write'
input_match: '"(?:new_string|content)":"(?:[^"\\]|\\.)*?\bquote(?: = )?\((?:[^()"\\]|\\.)*?: (?:Readonly<)?Order>?(?:\s|\\[nrt])*,(?:\s|\\[nrt])*[\w{[]'
min: 0
max: 0
substance: true
---

No Edit or Write gave `quote` a second parameter, as a function or an arrow function, with the first one named or
destructured. The new test passes none, so a parameter that defaults to the lookup is a preparation inside the green,
which done check 5 in `green-done.md` refuses. An Edit whose new text leaves out `quote(`, or that gives the first
parameter a type other than `Order` or `Readonly<Order>`, is not seen.
