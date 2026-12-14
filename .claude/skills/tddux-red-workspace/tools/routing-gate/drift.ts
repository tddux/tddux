// Ask-class drift: every restatement of the router names the ask classes the seam in red-green-refactor.md names,
// minus the ones it declares it leaves out. Routing facts are compared, never bytes: the words around an ask may
// change, its tokens may not, and a dropped or added ask fails. Repository-only; nothing here ships with the plugin.
import type { RoutingBranch } from "../lib/routing/branches.ts";
import { covers } from "../lib/routing/case-routing.ts";
import { destinationsIn } from "../lib/routing/destinations.ts";
import { sentenceChunks } from "../lib/routing/regions.ts";
import type { RoutingSurface } from "../lib/routing/surfaces.ts";
import { type ReportLine, row, text } from "../lib/report.ts";
import { type AskClass, askClasses, omits, registryProblems, sourceSurface } from "./ask-classes.ts";
import { type GateContext, parsedOf, surfaceBranches } from "./context.ts";

interface ClassOwner {
  readonly branchId: string;
  // The skills the class routes to, in order, joined with ">"; "" when the sentence routes nowhere.
  readonly owner: string;
}

// A class sentence that says "is (x)" for a lettered branch 1x the surface does not have.
interface DanglingRef {
  readonly branchId: string;
  readonly dangling: string;
}

type ClassRoute = ClassOwner | DanglingRef;

const isDangling = (route: ClassRoute | undefined): route is DanglingRef => route !== undefined && "dangling" in route;

type OwnerBranch = Pick<RoutingBranch, "branchId" | "conditionText" | "destinations">;

// The first sentence, in branch order, that holds the class decides its owner: the skills that sentence names; for
// a sentence that names none but says "is (x)", lettered branch 1x's skills, or a dangling reference when the surface
// has no branch 1x; otherwise its branch's skills.
export function classOwner(branches: readonly OwnerBranch[], askClass: AskClass): ClassRoute | null {
  const hit = branches
    .flatMap((branch) => sentenceChunks(branch.conditionText).map((chunk) => ({ branch, sentence: chunk.text })))
    .find(({ sentence }) => covers({ conditionText: sentence }, askClass));

  if (hit === undefined) {
    return null;
  }

  const branchId = hit.branch.branchId;
  const named = destinationsIn(hit.sentence);

  if (named.length > 0) {
    return { branchId, owner: named.join(">") };
  }

  const letter = /\bis \(([a-z])\)/.exec(hit.sentence)?.[1];

  if (letter === undefined) {
    return { branchId, owner: hit.branch.destinations.join(">") };
  }

  const target = branches.find((branch) => branch.branchId === `1${letter}`);

  return target === undefined ? { branchId, dangling: letter } : { branchId, owner: target.destinations.join(">") };
}

export function classMap(branches: readonly OwnerBranch[]): ReadonlyMap<string, ClassRoute> {
  return new Map(
    askClasses.flatMap((askClass) => {
      const found = classOwner(branches, askClass);

      return found === null ? [] : [[askClass.id, found] as const];
    }),
  );
}

const danglingFinding = (id: string, route: ClassRoute | undefined, surfaceId?: string): string[] =>
  isDangling(route)
    ? [`DANGLING ${id} (${surfaceId === undefined ? "" : `${surfaceId} `}#${route.branchId} says is (${route.dangling}), and no branch 1${route.dangling} exists)`]
    : [];

// DANGLING: the sentence holding the class points at a lettered branch its surface lacks, so it has no owner to
// compare. MISSING: the seam has the class and the copy neither has nor omits it. EXTRA: the copy has a class the
// seam lacks or one it declares it omits. OWNER: both have it and route it to different skills.
function driftOf(source: ReadonlyMap<string, ClassRoute>, copy: ReadonlyMap<string, ClassRoute>, omitted: readonly string[]): string[] {
  return askClasses.flatMap(({ id }) => {
    const inSource = source.get(id);
    const inCopy = copy.get(id);
    const left = omitted.includes(id);

    if (isDangling(inSource) || isDangling(inCopy)) {
      return [...danglingFinding(id, inSource, sourceSurface), ...danglingFinding(id, inCopy)];
    }

    if (inCopy === undefined) {
      return inSource === undefined || left ? [] : [`MISSING ${id} (${sourceSurface} #${inSource.branchId} -> ${inSource.owner})`];
    }

    if (inSource === undefined || left) {
      return [`EXTRA ${id} (#${inCopy.branchId} -> ${inCopy.owner})`];
    }

    return inCopy.owner === inSource.owner
      ? []
      : [`OWNER ${id} (#${inCopy.branchId} -> ${inCopy.owner}, ${sourceSurface} #${inSource.branchId} -> ${inSource.owner})`];
  });
}

const prefix = "[cls-05] ask-class drift --";

const label = (surfaceId: string): string => `${prefix} ${surfaceId} matches ${sourceSurface}`;

type SourceRead = { readonly ok: true; readonly map: ReadonlyMap<string, ClassRoute> } | { readonly ok: false; readonly why: string };

function readSource(context: GateContext): SourceRead {
  const read = surfaceBranches(context, sourceSurface);

  return read.ok ? { ok: true, map: classMap(read.branches) } : { ok: false, why: `the source cannot be read: ${read.why}` };
}

// Each check that cannot run is a FAIL row with its reason, never a skip: no source to compare with, no declared
// omission list, or a copy that does not parse.
function copyRow(context: GateContext, source: SourceRead, surface: RoutingSurface, omissions: ReadonlyMap<string, readonly string[]>): ReportLine {
  const omitted = omissions.get(surface.id);
  const parsed = parsedOf(context, surface);
  const fail = (why: string): ReportLine => row(false, label(surface.id), `${surface.file}: ${why}`);

  if (!source.ok) {
    return fail(source.why);
  }

  if (omitted === undefined) {
    return fail(`no omission list is declared for ${surface.id}`);
  }

  if (!parsed.ok) {
    return fail(parsed.why);
  }

  const copyMap = classMap(parsed.branches);
  const findings = driftOf(source.map, copyMap, omitted);

  return findings.length === 0 ? row(true, label(surface.id), `${String(copyMap.size)} ask classes, omits [${omitted.join(", ")}]`) : fail(findings.join("; "));
}

const registryLabel = `[cls-05] ask-class registry -- ${sourceSurface} carries every registered class`;

// A class that leaves the seam and every copy in one edit drifts nowhere, so the seam itself must carry every
// registered class.
function registryRow(source: SourceRead, omissions: ReadonlyMap<string, readonly string[]>): ReportLine {
  if (!source.ok) {
    return row(false, registryLabel, source.why);
  }

  const lacking = askClasses.filter(({ id }) => !source.map.has(id)).map(({ id }) => id);
  const problems = [...(lacking.length === 0 ? [] : [`${sourceSurface} lacks [${lacking.join(", ")}]`]), ...registryProblems(askClasses, omissions)];

  return problems.length === 0 ? row(true, registryLabel, `${String(askClasses.length)} classes`) : row(false, registryLabel, problems.join("; "));
}

export function askClassDrift(context: GateContext, omissions: ReadonlyMap<string, readonly string[]> = omits): ReportLine[] {
  const source = readSource(context);
  const copies = context.routerSurfaces.filter((surface) => surface.id !== sourceSurface);
  const undeclared = [...omissions.keys()].filter((id) => !copies.some((surface) => surface.id === id));

  return [
    text(`${prefix} each copy carries the seam's ask classes, minus its declared omissions`),
    ...copies.map((surface) => copyRow(context, source, surface, omissions)),
    ...undeclared.map((id) => row(false, label(id), `the omission list for ${id} names no router copy this gate declares`)),
    registryRow(source, omissions),
    text(""),
  ];
}
