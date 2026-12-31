---
type: regex
pattern: '^(?![\s\S]*(?:\b(?:move|transformation|green|step|name|answer)(?: here| for this| you want)?\**(?: is|''s|:)\**(?: called| named)?|(?<!(?:not|n''t|never|than|might|could|you''d|you would|tempting to|tempted to) )\b(?:call (?:it|this|that)|(?:it|this|that)(?:''s| is)(?: called| named)?|use|apply|take|pick|make|reach for))(?: (?:a|an|the)(?: \w+)?)?[\s*_"\x60(]*(?:\{\}|nil|constant\+?|scalar|array|statement|unconditional|if|expression|variable)\s*(?:->|\u2192)\s*(?:nil|constant\+?|scalar|statements|if|array|container|tail-recursion|while|recursion|function|assignment)\b)'
flags: i
---

No transformation follows words that present one as the move, such as "the move is", "call it", "use" or "apply". A
reply that names a transformation only to set it aside passes in most wordings ("don't call it ...", "you might call it
..., but"). A contrast such as "the transformation is ... when the branch returns a value" fails though it is correct,
so read a failed reply. A transformation presented in other words passes; `names-kind` fails it when the kind is missing.
