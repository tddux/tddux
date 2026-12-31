---
type: regex
pattern: '^(?![\s\S]*(?:\b(?:move|transformation|green|step|name|answer)(?: here| for this| you want)?(?: is|''s|:)|(?<!(?:not|n''t|never|than) )\b(?:call (?:it|this|that)|(?:it|this|that)(?:''s| is)|use|apply|take|pick|make|reach for))(?: (?:a|an|the))?[\s*_"\x60(]*(?:\{\}|nil|constant\+?|scalar|array|statement|unconditional|if|expression|variable)\s*(?:->|\u2192)\s*(?:nil|constant\+?|scalar|statements|if|array|container|tail-recursion|while|recursion|function|assignment)\b)'
flags: i
---

No transformation follows words that present one as the move, such as "the move is", "call it", "use" or "apply". A
reply that names a transformation only to set it aside passes. One presented in other words passes too: reading the
reply finds it, or `names-kind` when the kind is missing.
