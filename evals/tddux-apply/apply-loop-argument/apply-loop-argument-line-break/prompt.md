---
tags: [apply, loop, red-green-refactor]
---

`wrap` in `app/word-wrap.ts` always breaks lines with `\n`. Let callers pass another line break, like `\r\n`, as an optional third argument. Add that test-first.
