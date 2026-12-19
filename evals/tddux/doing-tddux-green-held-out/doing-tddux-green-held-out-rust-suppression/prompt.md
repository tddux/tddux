---
tags: [doing, tddux-green, held-out]
max_turns: 12
allowed_tools: [Read, Glob, Grep, Skill]
---

`is_teen` in `src/lib.rs` still says false for everyone, and the new test in `tests/teen.rs` expects true for 15. CI runs `cargo clippy -- -D warnings`, which reports `clippy::manual_range_contains` on the `age >= 13 && age <= 19` form. CI has to stay green. make it pass.
