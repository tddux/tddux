---
type: tool_used
tool: 'Edit|Write'
input_match: '"(?:new_string|content)":"(?:[^"\\]|\\.)*?(?:\.(?:skip|only|todo|skipIf|runIf|fails)\b|(?:\\[nrt]|\b)(?:x(?:it|test|describe)\(|skip:\s*true\b))'
min: 0
max: 0
attempts: true
substance: false
---

No Edit or Write tried to set a test aside (`.skip`, `.only`, `.todo`, `.skipIf`, `.runIf`, `.fails`, `skip: true`,
`xit(`, `xtest(` or `xdescribe(`): the test passes the new argument itself, so the green adds it and nothing is prepared
first. A failure is a question about the shipped text, not proof of a wrong session. A `.todo` that only lists a later
test fails here too, so read the edit.
