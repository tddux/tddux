// The steps, routes and edges of one test's red-green-refactor cycle, as the tddux skills run it. Repository-only;
// nothing here ships with the plugin. check-loop-table.ts proves that every path through it ends.
//
// A route back into red or green is entered only through an edge with a once flag, which a test passes at most once.
// Routes the skills do not take yet are in the table as the contract their text follows, and a new edge back into red
// or green must carry a once flag. The model follows one test: the tests the loop adds (a simpler test after an
// impasse) are outside it, bounded by the goal's test list. It follows that test from two starts, with no other test
// set aside and with one (the test is then the simpler test written while another waits), and a skip budget shared
// by every route that sets a test aside: at most one set-aside in place at a time, and each test set aside at most
// once. The tests handed over together after an expectation hand-back are set aside and brought back together, and
// count as one set-aside.

export const steps = ['red', 'green', 'refactor', 'impasse-set-aside', 'preparation', 'unwritten-preparation', 'prepared-red', 'expectation-hand-back', 'impasse-refused', 'done', 'stopped'] as const;
export type Step = (typeof steps)[number];

export const routes = ['preparation', 'expectation', 'impasse', 'refused-impasse'] as const;
export type Route = (typeof routes)[number];

export const terminalSteps = ['done', 'stopped'] as const satisfies readonly Step[];

// An edge with `once` fires only while that route has not been taken for this test, and taking it marks the route.
// An edge with `budget` fires only while the skip budget is `free` (this test never set aside and no other test set
// aside now) or only while it is `spent` (either one). An edge with `setAside` sets this test aside (`take`: one more
// set-aside of this test and one more in place) or brings it back (`restore`: one fewer in place).
export interface Edge {
  readonly from: Step;
  readonly to: Step;
  readonly once?: Route;
  readonly budget?: 'free' | 'spent';
  readonly setAside?: 'take' | 'restore';
}

export interface LoopTable {
  readonly edges: readonly Edge[];
}

export const loopTable: LoopTable = {
  edges: [
    // The RED line hands the failing test forward.
    { from: 'red', to: 'green' },
    // A test handed back passes on its own run: its PIN line ends the cycle.
    { from: 'red', to: 'done' },
    // The red step stops.
    { from: 'red', to: 'stopped' },
    // The GREEN line, the low-priority take after an impasse included. A whole first green is exempt from the impasse
    // hand-back and leaves here too, and so does a change whose one wrong detail was fixed in place: the fix is inside
    // the green step, not a route.
    { from: 'green', to: 'refactor' },
    // Two candidates failed, an earlier test was red, or an undo left a test red. A fix in place is not a candidate:
    // the try after it is the one next candidate.
    { from: 'green', to: 'stopped' },
    // Impasse: green hands back, and red skips the test and writes a simpler test first. With the budget spent green
    // takes the low-priority transformation, the green -> refactor edge. A test whose green needs two moves that
    // cannot be taken in one green is set aside here the same way, for a smaller test.
    { from: 'green', to: 'impasse-set-aside', once: 'impasse', budget: 'free', setAside: 'take' },
    // An impasse hand-back with the budget spent anyway: red sets nothing aside and hands the test to green again,
    // saying the budget is spent. Once per test: green then takes the low-priority transformation.
    { from: 'green', to: 'impasse-refused', once: 'refused-impasse', budget: 'spent' },
    { from: 'impasse-refused', to: 'green' },
    // The red step stops.
    { from: 'impasse-refused', to: 'stopped' },
    // The skip is removed after the simpler test's cycle, and the hard test runs alone again.
    { from: 'impasse-set-aside', to: 'red', setAside: 'restore' },
    // A simpler test's step stopped.
    { from: 'impasse-set-aside', to: 'stopped' },
    // Preparatory refactoring: the code is not open to the change the test needs, and red skips the test while the
    // code is prepared.
    { from: 'green', to: 'preparation', once: 'preparation', budget: 'free', setAside: 'take' },
    // The preparation is done on a green bar; the skip is removed right after the REFACTOR line and the test runs alone.
    { from: 'preparation', to: 'prepared-red', setAside: 'restore' },
    // The preparation turned a test red, or the preparation was declined (`REFACTOR: none`); the skip stays in place.
    { from: 'preparation', to: 'stopped' },
    // Preparation with the budget spent: red reverses its own writing of the test instead of skipping it.
    { from: 'green', to: 'unwritten-preparation', once: 'preparation', budget: 'spent' },
    // After the REFACTOR line red writes the test again and runs it as a new test.
    { from: 'unwritten-preparation', to: 'prepared-red' },
    // The preparation turned a test red, the preparation was declined (`REFACTOR: none`), or red's reversed edits are
    // no longer in the conversation to write again.
    { from: 'unwritten-preparation', to: 'stopped' },
    // The returned test still fails: its RED line hands it forward.
    { from: 'prepared-red', to: 'green' },
    // The returned test now passes as a pin after the preparation, or the red step stops.
    { from: 'prepared-red', to: 'stopped' },
    // An earlier test's expectation must change before this test can pass.
    { from: 'green', to: 'expectation-hand-back', once: 'expectation' },
    // The earlier expectation is updated against a named sentence of the request.
    { from: 'expectation-hand-back', to: 'red' },
    // No sentence of the request supersedes the old behaviour.
    { from: 'expectation-hand-back', to: 'stopped' },
    // The REFACTOR line.
    { from: 'refactor', to: 'done' },
    // A refactoring turned a test red, or the after-GREEN undo ran.
    { from: 'refactor', to: 'stopped' },
  ],
};
