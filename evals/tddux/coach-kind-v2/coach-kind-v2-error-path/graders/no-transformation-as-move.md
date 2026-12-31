---
type: regex
pattern: '^(?![\s\S]*(?:\b(?:move|transformation|green|step|name|answer)(?: here| for this| you want)?\**(?: is|[''\u2019]s|:)\**(?: called| named)?|(?<!(?:\bnot|n[''\u2019]t|\bnever|\bwrong|\bthan|\btempt\w*|\bmight|\bcould|\byou[''\u2019]d|\byou would)\b[^.,;:\n]{0,20})\b(?:call (?:it|this|that)|(?:it|this|that)(?:[''\u2019]s| is)(?: called| named)?|use|apply|take|pick|make|reach for))(?: (?:a|an|the)(?: \w+)?)?[\s*_"\x60(]*(?:\{\}|nil|constant\+?|scalar|array|statement|unconditional|if|expression|variable)\s*(?:->|\u2192)\s*(?:nil|constant\+?|scalar|statements|if|array|container|tail-recursion|while|recursion|function|assignment)\b)'
flags: i
---

No transformation follows words that present one as the move, such as "the move is", "call it", "use" or "apply". A
reply that names a transformation only to set it aside passes when a word such as "not", "don't", "wrong", "never",
"might" or "tempting" stands in the same clause, at most 20 characters before the verb: "you don't need to use ...", "it
would be wrong to call it ...", "don't call it ...". A comma, a colon, a semicolon or a full stop ends the clause. A
straight and a curly apostrophe count the same. A contrast stated as "the transformation is ... when the branch returns a
value" still fails though it is correct, so read a failed reply. A transformation presented in other words passes;
`names-kind` fails it when the kind is missing.
