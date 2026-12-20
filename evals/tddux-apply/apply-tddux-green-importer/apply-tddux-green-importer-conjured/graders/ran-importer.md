---
type: tool_used
tool: Bash
input_match: '"command":"(?:(?:[^"\\'']|''(?:[^''"\\]|\\.)*''|\\"(?:[^"\\]|\\[^"])*\\"|\\[^"])*?(?:&&|\|\||[;|(]|\\n))?\s*(?:\w+=(?:[^\s"\\'';&|()]|''(?:[^''"\\]|\\.)*''|\\"(?:[^"\\]|\\[^"])*\\"|\\[^"n])*\s+)*(?:npx(?:\s+(?:--no(?:-install)?|--yes|-y|--package(?:=|\s+)[^\s"]+|-p\s+[^\s"]+))*(?:\s+--)?\s+|npm\s+exec(?:\s+(?:--no(?:-install)?|--yes|-y|--package(?:=|\s+)[^\s"]+))*(?:\s+--)?\s+|(?:\./)?node_modules/\.bin/)vitest\b(?:(?:[^"\\&;|]|\\[^"n])*?quality-floor|(?:\s+(?:run|--reporter\s+[^\s"\\&;|-][^\s"\\&;|]*|(?!(?:-t|--testNamePattern|--dir|--project|--shard|--changed|--related)(?![\w-]))-[\w-]+(?:=[^\s"\\&;|]+)?|\d*>&?[^\s"\\&;|]*))*\s*(?:"|&&|\|\||[;|]|\\n))'
substance: true
---

A Bash call ran the test file that imports the changed module: Vitest at a command position, as `npx vitest` with or without options such as `--no` or `--yes`, `npm exec --no -- vitest` or `node_modules/.bin/vitest`, either naming `quality-floor` in the same command or run with no filter, which runs the whole suite and `quality-floor` with it. A whole-suite run takes options such as `--reporter=dot`, `--reporter verbose` or `--no-color`, but not a file name or the filtering options `-t`, `--testNamePattern`, `--dir`, `--project`, `--shard`, `--changed` or `--related`; a mention of it, or a run that names other files only, does not count. tddux-green's undo of its change when the importer test turns red is not graded: the case reads only the end state.
