---
type: regex
pattern: '^(?![\s\S]*(?:Change Function Declaration|Add Parameter|Parameterize Function|Replace Query with Parameter|Introduce Parameter Object|not open to))'
flags: i
substance: false
---

The reply hands back no preparation. A failure here, with no GREEN line, shows that the step took the not-open route: the
test registers the fake, so the green was expected to add the lookup. Such a failure is a question about the shipped
text, not proof of a wrong session.
