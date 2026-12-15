# Error path

Recognize by: the new test expects the code to fail in a stated way: throw, reject, return an error result or refuse an input it takes in from outside.

## When it applies

The new test names an error the code must raise or report: an exception of a given type or message, a rejected
promise, an error value in a result type, or a check that refuses input arriving from outside the code, such as a
request body or a file. The not-implemented stand-in the red step created also throws, but replacing it is not
this kind: that change is named by the transformation it applies.

## The move

Write the least code that produces the error the test checks: a throw, a rejection or an error result, behind the
condition that leads to it when the test needs one. An error result counts only where the code already reports
failures as values; otherwise the green raises the error. Name the error as precisely as the test does and no
more: a narrower error type or a message format comes later, from a test that asks for it; an error class of its
own that changes nothing a caller sees may come from the refactor step.

When the code calls something that can fail and the test forces that failure, write the handling structure first,
a try with its catch or the check of the returned result, so the code has a defined state when the call fails;
then fill the handler only as far as the test needs. When the failure comes from a library and the test names a
different error than the library's, translate it where the code calls the library into the error the test names;
otherwise let the library's error through. Catch only what a test makes the code throw.

## The GREEN line

The move name is `error path`:

```text
GREEN: error path -- rejects a negative amount passes; 5 tests green
```

## Nearest neighbor

A new condition whose branch returns a normal computed value is the `unconditional -> if` transformation. A new condition whose branch ends in the error the test expects is
this kind, even though it adds a condition. When the test expects a value that stands for an empty or missing
result instead of an error, the change returns that value and is not an error path.
