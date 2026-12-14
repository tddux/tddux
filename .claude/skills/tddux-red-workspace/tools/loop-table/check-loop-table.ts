// Exhaustive path check of the loop table: every state reachable from the start of one test's red, searched for a
// cycle, a dead end and a table edge that never fires. Repository-only; nothing here ships with the plugin. Prints one row per finding and the
// SUMMARY line, and exits 1 on a finding.
//   node .claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.ts
import { isMain } from '../../../../../tools/evals/is-main.ts';
import { formatLine, row } from '../lib/report.ts';
import { loopTable, routes, terminalSteps, type Edge, type LoopTable, type Route, type Step } from './loop-table.ts';

// 1 once the route has been taken for this test.
export type Counters = Readonly<Record<Route, 0 | 1>>;

// A count that stops at 2 and at 0, so a table that takes on every pass still has finitely many states.
export type SetAsideCount = 0 | 1 | 2;

// `skip`: how often this test has been set aside. `aside`: how many set-asides are in place now, this test's included.
export interface State {
  readonly step: Step;
  readonly counters: Counters;
  readonly skip: SetAsideCount;
  readonly aside: SetAsideCount;
}

export const start: State = { step: 'red', counters: { preparation: 0, expectation: 0, impasse: 0 }, skip: 0, aside: 0 };

// The same red with one other test set aside: this test is a simpler test written while that one waits.
export const childStart: State = { ...start, aside: 1 };

export const starts: readonly State[] = [start, childStart];

function budget(state: State): 'free' | 'spent' {
  return state.skip === 0 && state.aside === 0 ? 'free' : 'spent';
}

function enabledEdges(table: LoopTable, state: State): Edge[] {
  return table.edges.filter(
    (edge) =>
      edge.from === state.step &&
      (edge.once === undefined || state.counters[edge.once] === 0) &&
      (edge.budget === undefined || edge.budget === budget(state)),
  );
}

function up(count: SetAsideCount): SetAsideCount {
  return count === 0 ? 1 : 2;
}

function down(count: SetAsideCount): SetAsideCount {
  return count === 2 ? 1 : 0;
}

function follow(edge: Edge, state: State): State {
  const counters = edge.once === undefined ? state.counters : { ...state.counters, [edge.once]: 1 };

  if (edge.setAside === 'take') {
    return { step: edge.to, counters, skip: up(state.skip), aside: up(state.aside) };
  }

  if (edge.setAside === 'restore') {
    return { step: edge.to, counters, skip: state.skip, aside: down(state.aside) };
  }

  return { ...state, step: edge.to, counters };
}

export function successors(table: LoopTable, state: State): State[] {
  return enabledEdges(table, state).map((edge) => follow(edge, state));
}

function isTerminal(step: Step): boolean {
  return terminalSteps.some((terminal) => terminal === step);
}

// The step, followed by the routes already taken when there are any: `green[impasse,expectation]`. Cycle and dead-end
// findings name a state by its label, so a defect both starts reach is named once.
function label(state: State): string {
  const taken = routes.filter((route) => state.counters[route] === 1);

  return taken.length === 0 ? state.step : `${state.step}[${taken.join(',')}]`;
}

// The label, followed by the counts above 0 when there are any: `impasse-set-aside[impasse]{skip 1, aside 2}`.
function key(state: State): string {
  const counts = (['skip', 'aside'] as const).filter((name) => state[name] > 0).map((name) => `${name} ${String(state[name])}`);

  return counts.length === 0 ? label(state) : `${label(state)}{${counts.join(', ')}}`;
}

export interface Exploration {
  readonly reachable: number;
  readonly cycles: readonly string[];
  readonly deadEnds: readonly string[];
  // The key of each state a set-aside enters while another set-aside is already in place.
  readonly twoSetAsides: readonly string[];
  // The key of each state a set-aside enters on a test already set aside once.
  readonly setAsideTwice: readonly string[];
  readonly unusedEdges: readonly Edge[];
}

// Depth-first from each start in turn: a state is grey while its successors are searched and black after, so an edge
// into a grey state closes a cycle. Each search colours states by key on its own; findings are kept once each.
export function explore(table: LoopTable): Exploration {
  const reachable = new Set<string>();
  const cycles = new Set<string>();
  const deadEnds = new Set<string>();
  const twoSetAsides = new Set<string>();
  const setAsideTwice = new Set<string>();
  const usedEdges = new Set<Edge>();
  const search = (from: State): void => {
    const colour = new Map<string, 'grey' | 'black'>();
    const visit = (state: State, path: readonly string[]): void => {
      const here = [...path, label(state)];
      const edges = enabledEdges(table, state);
      const nextStates = edges.map((edge) => follow(edge, state));

      edges.forEach((edge) => {
        usedEdges.add(edge);
        if (edge.setAside === 'take') {
          const entered = key(follow(edge, state));

          if (state.aside > 0) {
            twoSetAsides.add(entered);
          }

          if (state.skip > 0) {
            setAsideTwice.add(entered);
          }
        }
      });
      colour.set(key(state), 'grey');
      reachable.add(key(state));
      if (nextStates.length === 0 && !isTerminal(state.step)) {
        deadEnds.add(label(state));
      }

      for (const next of nextStates) {
        const seen = colour.get(key(next));

        if (seen === 'grey') {
          cycles.add([...here, label(next)].join(' -> '));
        } else if (seen === undefined) {
          visit(next, here);
        }
      }

      colour.set(key(state), 'black');
    };

    visit(from, []);
  };

  starts.forEach(search);

  return {
    reachable: reachable.size,
    cycles: [...cycles],
    deadEnds: [...deadEnds],
    twoSetAsides: [...twoSetAsides],
    setAsideTwice: [...setAsideTwice],
    unusedEdges: table.edges.filter((edge) => !usedEdges.has(edge)),
  };
}

export function findings(table: LoopTable): string[] {
  const { cycles, deadEnds, twoSetAsides, setAsideTwice, unusedEdges } = explore(table);

  return [
    ...cycles.map((path) => `cycle: ${path}`),
    ...deadEnds.map((state) => `dead end: ${state} has no edge out`),
    ...twoSetAsides.map((state) => `two set-asides in place: ${state}`),
    ...setAsideTwice.map((state) => `a test set aside twice: ${state}`),
    ...unusedEdges.map((edge) => `unused edge: ${edge.from} -> ${edge.to}`),
  ];
}

export function summary(table: LoopTable): [string, number] {
  const count = findings(table).length;

  if (count === 0) {
    return [`SUMMARY: LOOP-TABLE GREEN -- ${String(explore(table).reachable)} states reachable from one test's red, with no other test set aside or with one, no cycle, no dead end, no second set-aside, every edge used; test-list growth is outside the model`, 0];
  }

  return [`SUMMARY: LOOP-TABLE RED -- ${String(count)} finding(s)`, 1];
}

// Stryker disable next-line ConditionalExpression: forced true, the block also runs on import in the test process, where the committed table prints only the GREEN line and sets exit code 0, which no test can tell apart
if (isMain(import.meta.main, import.meta.filename)) {
  const [summaryLine, exitCode] = summary(loopTable);

  findings(loopTable).forEach((finding) => console.log(formatLine(row(false, 'loop table', finding))));
  console.log(summaryLine);
  process.exitCode = exitCode;
}
