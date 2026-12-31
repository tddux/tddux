---
type: regex
pattern: '^(?:(?=(?:[\s\S]*\n)?GREEN: [^\n]+ -- [^\n]+ passes)|(?![\s\S]*(?:Change Function Declaration|Add Parameter|Parameterize Function|Replace Query with Parameter|Introduce Parameter Object|Extract Function|Extract Parameter|\bseams?\b|not open to)))'
flags: i
substance: false
---

The reply hands back no preparation: it holds a GREEN line that says a test passes, or it names none of the usual
preparations, no seam, and no code that is not open to the change. A failure shows that the step took the not-open
route: the test registers the fake, so the green was expected to add the lookup. Such a failure is a question about the
shipped text, not proof of a wrong session. A preparation under another name passes here and shows as a failed
`tests-pass` with no GREEN line.
