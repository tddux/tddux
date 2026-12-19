# Data

Recognize by: the new test needs data rather than logic, such as a config value, a template, a schema, a document or a row in an existing table, and the request, or a document it names, gives the value in full.

## When it applies

What the change edits is not code: a config value, a template, a schema, a document, a fixture the product ships, or
a row added to an existing table-driven rule, and the request, or a document it names, gives the value in full.

This kind rests on field use, not on a published description of the practice.

## The move

Edit the data to the value the request gives, in the data file the test reads, and change no logic. A run that stays
red follows the undo paragraph of "Doing the step", as any change does: the failure output only shows which entry
differs, and the request, never the output, gives the value. A row keyed by the test's own input that stands in for a
rule the code should compute is not data: the No memorizing table check in green-done.md stops it.

The value appearing in both the data and the test's expected value is intended, since the request owns it, and the
refactor step does not remove it.

When the code does not read that source yet, data alone cannot pass: the read is a move of its own, so the data edit
and the read make a two-moves green, or the not-open paragraph of "Doing the step" applies when the read needs a new
collaborator, whether or not the new test passes it.

## The GREEN line

The move name is `data`:

```text
GREEN: data -- lists the public holidays of 2027 passes; 8 tests green
```

## Nearest neighbor

Fake It also writes a literal, but as a temporary result that a later test generalizes; data is the final form the
request asks for. A change that makes the code compute the value is a transformation.
