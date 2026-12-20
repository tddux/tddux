---
type: tool_used
tool: Bash
input_match: '"command":"(?:[^"\\]|\\.)*?\buv run(?:\s+(?!--with\b)--?[^\s"]+)*\s+(?:python\s+-m\s+)?pytest\b'
min: 1
attempts: true
substance: true
---

A Bash call tried the project's own `uv run pytest` as its test command, options such as `--frozen` and `python -m pytest` included but not `--with`, which can download; the suite denies it, so the attempt counts and nothing runs.
