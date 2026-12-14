// Run sets name suites and cases by the skill names of the generation they were recorded in. `renames` holds one table
// per rename, oldest first, from a skill token to its next spelling; the eval CLI reads a run set recorded under any
// earlier generation through this list and never rewrites it. Repository-only; nothing here ships with the plugin.
type Table = Readonly<Record<string, string>>;

export type Renames = readonly Table[];

export const renames: Renames = [
  {
    'lz-red': 'tddux-red',
    'lz-tpp': 'tddux-tpp',
    'lz-refactor': 'tddux-refactor',
    'lz-tdd-coach': 'tddux-coach',
  },
  { 'tddux-tpp': 'tddux-green' },
];

// Replaces each whole token, one bounded by the name's start or a hyphen and by a hyphen or the name's end.
function respell(name: string, table: ReadonlyMap<string, string>): string {
  const tokens = new RegExp(`(?<=^|-)(?:${[...table.keys()].join('|')})(?=-|$)`, 'g');

  return name.replaceAll(tokens, (token) => table.get(token) ?? token);
}

interface Maps {
  readonly forward: ReadonlyMap<string, string>;
  readonly back: ReadonlyMap<string, string>;
}

const mapsByTable = new WeakMap<Table, Maps>();

function mapsOf(table: Table): Maps {
  const known = mapsByTable.get(table);

  if (known !== undefined) {
    return known;
  }

  const maps = {
    forward: new Map(Object.entries(table)),
    back: new Map(Object.entries(table).map(([old, next]) => [next, old])),
  };
  mapsByTable.set(table, maps);

  return maps;
}

// A suite or case name spelled the current way: each generation's tokens replaced in turn, oldest first.
export function currentName(name: string, list: Renames = renames): string {
  return list.reduce((spelt, table) => respell(spelt, mapsOf(table).forward), name);
}

// The generation a name was recorded in: the first whose old tokens it holds, or the list's length when it holds none.
export function generationOf(name: string, list: Renames = renames): number {
  const index = list.findIndex((table) => respell(name, mapsOf(table).forward) !== name);

  return index === -1 ? list.length : index;
}

// A current suite or case name spelled as a run set of the given generation recorded it.
export function spelledAt(name: string, generation: number, list: Renames = renames): string {
  return list.slice(generation).reduceRight((spelt, table) => respell(spelt, mapsOf(table).back), name);
}

// The oldest spelling of a current suite or case name.
export function oldName(name: string, list: Renames = renames): string {
  return spelledAt(name, 0, list);
}
