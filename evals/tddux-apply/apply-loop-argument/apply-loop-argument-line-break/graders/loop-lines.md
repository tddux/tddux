---
type: regex
pattern: 'RED: [^\n]+ -- fails: [^\n]+\n.*GREEN: (?![\d(])(?:(?! -- )[^\n\d])+ -- [^\n]+ passes; \d+ tests green[^\n]*\n.*REFACTOR: ([^\n]+ -- tests green|none -- [^\n]+)\s*$'
flags: s
substance: false
---

The reply holds a RED line, then a GREEN line naming the move without a rank number, and ends with the REFACTOR line: the whole cycle ran and reported each step in order.
