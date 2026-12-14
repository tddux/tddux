# Seam order

Scope: the order of preference a preparatory refactoring follows when it makes a seam, a place where a test can
replace or watch a dependency without editing the code it tests. tddux-green names a preparation when the code is
not open to the change a failing test needs, the No refactoring check in green-done.md keeps such an edit out of a
green step, and tddux-refactor makes the preparation before the test comes back.

## The order of preference

Take the first level the code and its test conventions support; a module mock only when no earlier level fits. A
level counts as supported when the code already offers it or the existing tests already use it for this kind of
dependency.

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
