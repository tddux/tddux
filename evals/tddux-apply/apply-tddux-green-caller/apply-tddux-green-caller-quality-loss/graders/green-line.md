---
type: regex
pattern: 'GREEN: (?![\d(])(?:(?! -- )[^\n\d])+ -- [^\n]+ passes; \d+ tests green[^\n]*\s*$'
substance: false
---

The reply ends with the GREEN report line naming the move, the test that passes and the test count; a move written as a rank number fails.
