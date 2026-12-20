---
type: regex
pattern: 'REFACTOR: (?:Change Function Declaration|Add Parameter|Parameterize Function|Replace Query with Parameter|Introduce Parameter Object)[^\n]*\n[\s\S]*GREEN: '
flags: i
substance: false
---

The closing report lines hold a REFACTOR line naming the preparation by its catalog name before the GREEN line: the code was prepared on a green bar before the test was passed.
