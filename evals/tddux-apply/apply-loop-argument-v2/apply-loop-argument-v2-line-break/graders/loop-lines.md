---
type: regex
pattern: 'RED: [^\n]+ -- fails: [^\n]+\n.*GREEN: (?![\d(])(?:(?! -- )[^\n\d])+ -- [^\n]+ passes; \d+ tests green[^\n]*\n.*REFACTOR: ([^\n]+ -- tests green|none -- [^\n]+)(?:\nPIN: [^\n]+)*\s*$'
flags: s
substance: false
---

The reply holds a RED line, then a GREEN line naming the move without a rank number, and ends with the REFACTOR line, or
with PIN lines after it when the loop pinned behavior that already held. The lines are the reply's own claim; the
transcript shows whether the test was written before the code.
