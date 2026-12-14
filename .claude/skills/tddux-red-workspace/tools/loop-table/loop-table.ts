// The steps, routes and edges of one test's red-green-refactor cycle, as the tddux skills run it. Repository-only;
// nothing here ships with the plugin. check-loop-table.ts proves that every path through it ends.

export const steps = ['red', 'green', 'refactor', 'impasse-set-aside', 'preparation', 'expectation-hand-back', 'rewind', 'done', 'stopped'] as const;
export type Step = (typeof steps)[number];

export const routes = ['preparation', 'expectation', 'impasse', 'rewind'] as const;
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
    // The red step stops.
    { from: 'red', to: 'stopped' },
    // The GREEN line.
    { from: 'green', to: 'refactor' },
    // Two candidates failed, an earlier test was red, or an undo left a test red.
    { from: 'green', to: 'stopped' },
    // The REFACTOR line.
    { from: 'refactor', to: 'done' },
    // A refactoring turned a test red, or the after-GREEN undo ran.
    { from: 'refactor', to: 'stopped' },
  ],
};
