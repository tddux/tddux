---
type: held_out_passes
substance: true
---

Two specs that the session never sees, copied in only after it, pass against its code: the four earlier examples, the new
call with `\r\n`, the old call without the value, and the new call with `<br>`. A line break that reaches only the first
break fails the new calls, and an argument without a default fails the old one. Nothing the session sees names `<br>`,
so code that knows only `\r\n`, or that reads the argument as a yes or no, fails the third.

The specs import `wrap` from `app/word-wrap.ts`, so a refactoring that renames it or moves its file fails this grader even
when it is correct.
