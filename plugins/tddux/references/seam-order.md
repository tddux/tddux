# Seam order

Scope: the order of preference among seams, places where a test can replace or watch a dependency without editing
the code it tests. tddux-green opens it when a failing test needs a seam before it can pass, and
tddux-refactor when it makes that seam as a preparation.

## The order of preference

Take the first level the code and its test conventions support. A level counts as supported when the codebase
already uses it for this kind of dependency, in production code or its tests; a preparation may add it to the code
under test. Only levels 3 and 6 change production code, so a preparatory refactoring makes them; the other levels
need no production change.

1. **The real thing.** No seam: the test uses the real dependency when it is fast and gives the same result on
   every run.
2. **The framework's injection point.** When a framework hands the code its dependencies, the test hands in its
   replacement the same way.
3. **A parameter or factory with default dependencies.** The dependency comes in as an argument, or from a
   factory, with the production dependency as the default, so existing callers do not change.
4. **Interception at a protocol boundary.** The test answers a request where it leaves the process, such as an
   HTTP call, and the code that sends it does not change.
5. **Runner globals.** The test controls what the test runner already owns: its clock, its environment variables,
   its spies on a global function.
6. **Refactor to a seam.** When no level above reaches the dependency, restructure the code so that one does, such
   as moving the call behind a function or an object the test can replace.
7. **A module mock, last.** The test replaces a whole imported module, only when no earlier level fits.
