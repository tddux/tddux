// Exhaustive path check of the loop table: every state reachable from the start of one test's red, searched for a
// cycle, a dead end and a table edge that never fires. Repository-only; nothing here ships with the plugin. Prints one row per finding and the
// SUMMARY line, and exits 1 on a finding.
//   node .claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.ts
import { isMain } from '../../../../../tools/evals/is-main.ts';
import { formatLine, row } from '../lib/report.ts';
import { loopTable, routes, terminalSteps, type Edge, type LoopTable, type Route, type Step } from './loop-table.ts';

// 1 once the route has been taken for this test.
export type Counters = Readonly<Record<Route, 0 | 1>>;

export interface State {
  readonly step: Step;
  readonly counters: Counters;
}

export const start: State = { step: 'red', counters: { preparation: 0, expectation: 0, impasse: 0 } };

function enabledEdges(table: LoopTable, state: State): Edge[] {
  return table.edges.filter((edge) => edge.from === state.step && (edge.once === undefined || state.counters[edge.once] === 0));
}

function follow(edge: Edge, state: State): State {
  return { step: edge.to, counters: edge.once === undefined ? state.counters : { ...state.counters, [edge.once]: 1 } };
}

export function successors(table: LoopTable, state: State): State[] {
  return enabledEdges(table, state).map((edge) => follow(edge, state));
}

function isTerminal(step: Step): boolean {
  return terminalSteps.some((terminal) => terminal === step);
}

// The step, followed by the routes already taken when there are any: `green[impasse,expectation]`.
function key(state: State): string {
  const taken = routes.filter((route) => state.counters[route] === 1);

  return taken.length === 0 ? state.step : `${state.step}[${taken.join(',')}]`;
}

export interface Exploration {
  readonly reachable: number;
  readonly cycles: readonly (readonly string[])[];
  readonly deadEnds: readonly string[];
  readonly unusedEdges: readonly Edge[];
}

// Depth-first from the start: a state is grey while its successors are searched and black after, so an edge into a
// grey state closes a cycle.
export function explore(table: LoopTable): Exploration {
  const colour = new Map<string, 'grey' | 'black'>();
  const cycles: string[][] = [];
  const deadEnds: string[] = [];
  const usedEdges = new Set<Edge>();
  const visit = (state: State, path: readonly string[]): void => {
    const here = [...path, key(state)];
    const edges = enabledEdges(table, state);
    const nextStates = edges.map((edge) => follow(edge, state));

    edges.forEach((edge) => usedEdges.add(edge));
    colour.set(key(state), 'grey');
    if (nextStates.length === 0 && !isTerminal(state.step)) {
      deadEnds.push(key(state));
    }

    for (const next of nextStates) {
      const seen = colour.get(key(next));

      if (seen === 'grey') {
        cycles.push([...here, key(next)]);
      } else if (seen === undefined) {
        visit(next, here);
      }
    }

    colour.set(key(state), 'black');
  };

  visit(start, []);

  return { reachable: colour.size, cycles, deadEnds, unusedEdges: table.edges.filter((edge) => !usedEdges.has(edge)) };
}

export function findings(table: LoopTable): string[] {
  const { cycles, deadEnds, unusedEdges } = explore(table);

  return [
    ...cycles.map((path) => `cycle: ${path.join(' -> ')}`),
    ...deadEnds.map((state) => `dead end: ${state} has no edge out`),
    ...unusedEdges.map((edge) => `unused edge: ${edge.from} -> ${edge.to}`),
  ];
}

export function summary(table: LoopTable): [string, number] {
  const count = findings(table).length;

  if (count === 0) {
    return [`SUMMARY: LOOP-TABLE GREEN -- ${String(explore(table).reachable)} states reachable from one test's red, no cycle, no dead end, every edge used; test-list growth is outside the model`, 0];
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
