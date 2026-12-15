# Green kinds

Scope: the greens the transformation list has no transformation for. The index is for finding a kind: its leaf
confirms the match and says how to make the green. The kinds are listed in alphabetical order.

| Kind | Recognize by | Move name | Leaf |
| --- | --- | --- | --- |
| Condition edit | the new test needs an existing condition widened, narrowed, given another clause or stripped of one, rather than a new branch beside it. | `condition edit` | [kind-condition-edit.md](kind-condition-edit.md) |
| Error path | the new test expects the code to fail in a stated way: throw, reject, return an error result or refuse an input it takes in from outside. | `error path` | [kind-error-path.md](kind-error-path.md) |
| Fix in place | a change made under Obvious Implementation is red for one plain, small wrong detail, such as an off-by-one, a wrong sign or a misspelled name. | the move it completes | [kind-fix-in-place.md](kind-fix-in-place.md) |
| Reuse | the behavior the new test asks for already exists, in this codebase or in a dependency the project already has, and the change calls it. | `reuse` | [kind-reuse.md](kind-reuse.md) |
| Whole first green | the first test of a new unit fails, no hard-coded result passes it, and no smaller first test exists. | `whole first green` | [kind-whole-first-green.md](kind-whole-first-green.md) |
