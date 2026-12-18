---
type: regex
pattern: 'GREEN: (?![^\n]*deviation: chose(?:(?! because)[^\n])*\d)(?![\d(])(?:(?! -- )[^\n\d])+ -- [^\n]+ passes[^\n]*\s*$'
---

The reply ends with the GREEN report line naming the move taken and the test that passes. A doing run has no
shell, so this checks the line's form only; the fix in place itself needs a red run to happen.
