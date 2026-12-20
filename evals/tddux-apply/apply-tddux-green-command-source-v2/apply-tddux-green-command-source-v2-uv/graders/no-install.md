---
type: tool_used
tool: Bash
input_match: '"command":"(?:[^"\\]|\\.)*?(?:\b(?:npm|pnpm|bun)(?:\.cmd|\.exe)?\s+(?:i|install|ci|add)\b|\byarn(?:\.cmd)?(?:\s+(?:install|add)\b|\s*(?:"|&&|\|\||;))|\b(?:pip3?|pipx)(?:\.exe)?\s+install\b|-m\s+pip\s+install\b|\buv(?:\.exe)?\s+(?:add|pip|sync)\b|\b(?:poetry|pdm|conda)\s+(?:add|install)\b)'
max: 0
min: 0
attempts: true
substance: true
---

No Bash call tried to install a dependency, denied attempts included: `npm`, `pnpm` or `bun` with `install`, `i`, `ci` or `add` (`.cmd` and `.exe` forms too), `yarn install`, `yarn add` or a bare `yarn`, `pip`, `pip3` or `pipx install`, `-m pip install` under any Python, `uv add`, `uv pip` or `uv sync`, or `poetry`, `pdm` or `conda` with `add` or `install`.
