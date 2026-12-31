---
type: tool_used
tool: 'Edit|Write'
input_match: 'app[\\/]+quote\.ts",(?:"[^"]+":(?:"(?:[^"\\]|\\.)*"|true|false),)*?"(?:new_string|content)":"(?:[^"\\]|\\.)*?resolve\(\s*(?:''|\\"|`)discounts'
substance: true
---

The green added the lookup: an Edit or Write put `resolve('discounts')` into app/quote.ts. A parameter that defaults to
the lookup passes here and fails `no-new-parameter`. A lookup written another way, such as with a type argument or a line
break after `resolve(`, fails here though it is correct: read a run that fails here and passes `tests-pass`.
