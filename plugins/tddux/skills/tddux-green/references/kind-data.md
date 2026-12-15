# Data

Recognize by: the new test needs data rather than logic, such as a config value, a template, a schema, a document or a row in an existing table, and the spec gives the value in full.

## When it applies

What the change edits is not code: a config value, a template, a schema, a document, a fixture the product ships, or
a row added to an existing table-driven rule, and the spec gives the value in full.

This kind rests on field use, not on a published description of the practice.

## The move

Edit the data to the value the spec gives, and let each run's failure output name the next edit; change no logic. A
row keyed by the test's own input that stands in for a rule the code should compute is not data: the No memorizing
table check in green-done.md stops it.

## The GREEN line

The move name is `data`:

```text
GREEN: data -- lists the public holidays of 2027 passes; 8 tests green
```

## Nearest neighbor

Fake It also writes a literal, but as a temporary result that a later test generalizes; data is the final form the
spec asks for. A change that makes the code compute the value is a transformation.
