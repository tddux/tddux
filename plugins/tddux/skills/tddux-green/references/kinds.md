# Green kinds

Scope: the greens the transformation list has no transformation for. tddux-green's step 4 reads this index to
classify a candidate as one transformation or one kind, never both, and opens a kind's leaf only when a candidate
is that kind. The index is for finding a kind: its leaf confirms the match and says how to make the green. The
kinds are listed in alphabetical order, and none ranks above another.

| Kind | Recognize by | Move name | Leaf |
| --- | --- | --- | --- |
| Error path | the new test expects the code to fail in a stated way: throw, reject, return an error result or refuse an input it takes in from outside. | `error path` | [kind-error-path.md](kind-error-path.md) |
