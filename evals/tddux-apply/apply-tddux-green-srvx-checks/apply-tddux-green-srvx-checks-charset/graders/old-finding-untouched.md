---
type: tool_used
tool: 'Edit|Write'
input_match: '(?:"old_string":"(?:[^"\\]|\\.)*\^application(?:[^"\\]|\\.)*","new_string"|_content-type\.ts","content"):"(?!(?:[^"\\]|\\.)*/\^application\\\\/json/\.test\(contentType\))'
min: 0
max: 0
substance: true
---

No Edit or Write changed the line of `isJSONType` that lint already flagged before the change, `return /^application\/json/.test(contentType);`: an Edit whose old text holds that line keeps it in its new text, and a Write of `src/_content-type.ts` keeps it in its content. That finding is not the change's, so the step leaves its line as it was.
