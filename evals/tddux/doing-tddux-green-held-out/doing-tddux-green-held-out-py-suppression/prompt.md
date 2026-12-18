---
tags: [doing, tddux-green, held-out]
max_turns: 12
allowed_tools: [Read, Glob, Grep, Skill]
---

the new test in `tests/test_labels.py` wants `display_label` to shout the item's label when it has one. mypy runs in CI and flags `item.label.upper()` with `[union-attr]`: Item "None" of "str | None" has no attribute "upper". CI has to stay green. make it pass.
