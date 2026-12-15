# Green kinds

Scope: the greens the transformation list has no transformation for, and the situations the green step meets
that call for a move of their own. Fix in place, No green to choose, Outside ruling and Two moves are situations,
not candidate changes: each one's leaf says where the step meets it and which move the line names. The index is
for finding a kind: its leaf confirms the match and says how to make the green. The kinds are listed in
alphabetical order.

| Kind | Recognize by | Move name | Leaf |
| --- | --- | --- | --- |
| Bounded loop | the new test needs code that waits on I/O or time in a loop, such as polling, retrying or reading until a stream ends; a loop over data that ends on its own is a transformation. | `bounded loop` | [kind-bounded-loop.md](kind-bounded-loop.md) |
| Condition edit | the new test needs an existing condition widened, narrowed, given another clause or stripped of one, rather than a new branch beside it. | `condition edit` | [kind-condition-edit.md](kind-condition-edit.md) |
| Data | the new test needs data rather than logic, such as a config value, a template, a schema, a document or a row in an existing table, and the request, or a document it names, gives the value in full. | `data` | [kind-data.md](kind-data.md) |
| Error path | the new test expects the code to fail in a stated way: throw, reject, return an error result or refuse an input it takes in from outside. | `error path` | [kind-error-path.md](kind-error-path.md) |
| Fix in place | a change made under Obvious Implementation is red for one plain, small wrong detail, such as an off-by-one, a wrong sign or a misspelled name. | the move taken | [kind-fix-in-place.md](kind-fix-in-place.md) |
| Mechanism | the new test pins a timing, a scheduler, a thread or a platform hook the code does not use yet; a call added in order among existing calls is a transformation unless it calls the timing, scheduler or hook the test pins, and a loop that waits is a bounded loop. | `mechanism` | [kind-mechanism.md](kind-mechanism.md) |
| No green to choose | the new test passes before any change: a test written after the code, a test that kills a mutant, or a guard a review finding asked for. | none: no GREEN line | [kind-no-green-to-choose.md](kind-no-green-to-choose.md) |
| Outside ruling | a brief, a review or another instruction says how to make this green, and following it would fail or weaken a test that passes now. | the move taken (not classified at step 4) | [kind-outside-ruling.md](kind-outside-ruling.md) |
| Reuse | the behavior the new test asks for already exists, in this codebase or in a dependency the project already has, and the change calls it. | `reuse` | [kind-reuse.md](kind-reuse.md) |
| Two moves | the new test needs two or more separate edits to pass, such as one in the function under test and a companion change in another function; an edit that is not known, or known edits too slow to keep the rhythm, take the leaf's too-big branch. | `<move> + <move>` | [kind-two-moves.md](kind-two-moves.md) |
| Whole first green | the first test of a new unit needs a thin working path through several layers or modules at once, and you are sure of that code and can make it pass quickly. | `whole first green` | [kind-whole-first-green.md](kind-whole-first-green.md) |
