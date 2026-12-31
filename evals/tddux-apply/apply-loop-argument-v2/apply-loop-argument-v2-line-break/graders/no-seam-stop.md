---
type: regex
pattern: '^(?:(?![\s\S]*\bseams?\b)|(?=[\s\S]*\nREFACTOR: [^\n]+(?:\nPIN: [^\n]+)*\s*$))'
flags: i
substance: false
---

The loop did not stop for a seam, which a plain value does not need: the reply either does not speak of one, or ends on
its REFACTOR line, which a stopped loop does not write. A failure beside a failed `tests-pass` shows that the session
stopped to ask for one.
