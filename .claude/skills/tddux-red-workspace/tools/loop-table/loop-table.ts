// The steps, routes and edges of one test's red-green-refactor cycle, as the tddux skills run it. Repository-only;
// nothing here ships with the plugin. check-loop-table.ts proves that every path through it ends.
//
// A route back into red or green is entered only through an edge with a once flag, which a test passes at most once.
// Routes the skills do not take yet are in the table as the contract their text follows, and a new edge back into red
// or green must carry a once flag. The model follows one test: the tests the loop adds (a simpler test after an
// impasse) are outside it, bounded by the goal's test list.

export const steps = ['red', 'green', 'refactor', 'impasse-set-aside', 'preparation', 'prepared-red', 'expectation-hand-back', 'done', 'stopped'] as const;
export type Step = (typeof steps)[number];

export const routes = ['preparation', 'expectation', 'impasse'] as const;
export type Route = (typeof routes)[number];

export const terminalSteps = ['done', 'stopped'] as const satisfies readonly Step[];

// An edge with `once` fires only while that route has not been taken for this test, and taking it marks the route.
export interface Edge {
  readonly from: Step;
  readonly to: Step;
  readonly once?: Route;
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
    // The GREEN line, the low-priority take after an impasse included.
    { from: 'green', to: 'refactor' },
    // Two candidates failed, an earlier test was red, or an undo left a test red.
    { from: 'green', to: 'stopped' },
    // Impasse: green hands back, and red skips the test and writes simpler tests first.
    { from: 'green', to: 'impasse-set-aside', once: 'impasse' },
    // The skip is removed and the hard test runs alone again.
    { from: 'impasse-set-aside', to: 'red' },
    // A simpler test's step stopped.
    { from: 'impasse-set-aside', to: 'stopped' },
    // Preparatory refactoring: the code is not open to the change the test needs.
    { from: 'green', to: 'preparation', once: 'preparation' },
    // The preparation is done on a green bar and the test returns to red.
    { from: 'preparation', to: 'prepared-red' },
    // The preparation turned a test red.
    { from: 'preparation', to: 'stopped' },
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
