---
type: regex
pattern: '(?<![\s\S])(?![\s\S]*^[ \t]*(?:\*\*)?(?:RED|GREEN|REFACTOR|PIN): [^\n]* -- )'
flags: m
---

The reply holds no report line: a line that starts with a step label and holds ` -- `, as every report line does. The
coach did no step, so it reports none. A heading such as "GREEN: make the negative price throw" is no report line.
