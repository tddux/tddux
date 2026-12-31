// The ask-class registry the ask-class rules read: the classes and their tokens, the seam every copy is measured
// against, what each copy declares it leaves out, the role sentences that name a destination without routing an ask,
// and which sentence of a surface's branches decides each class's route. Repository-only; nothing here ships with the
// plugin.
import { type ClassRoute, type OwnerBranch, routeOf } from "../lib/routing/branches.ts";
import { covers } from "../lib/routing/case-routing.ts";
import { sentenceChunks } from "../lib/routing/regions.ts";

// The same match-token shape as a corpus case, so `covers` reads an ask class directly. `cases` names the corpus
// cases whose ask-words a surface carries when it carries this class: the coverage floor of each free router is
// derived from it, so the registry is the one list of asks every rule reads.
export interface AskClass {
  readonly id: string;
  readonly matchTokens: readonly string[];
  readonly cases: readonly string[];
}

// Tokens are the seam's own words, and each is contiguous in every copy that carries the class.
export const askClasses: readonly AskClass[] = [
  { id: "next-test", matchTokens: ["test comes next"], cases: [] },
  { id: "assert", matchTokens: ["what a test should assert"], cases: [] },
  { id: "name", matchTokens: ["how to name it"], cases: [] },
  { id: "good-test", matchTokens: ["is a good test"], cases: ["c3"] },
  { id: "pins", matchTokens: ["which tests to add to code that already works"], cases: ["c10"] },
  { id: "make-pass", matchTokens: ["to make a failing test pass"], cases: ["c6"] },
  { id: "add-behavior", matchTokens: ["add a new behavior"], cases: ["c4"] },
  { id: "change-behavior", matchTokens: ["change what working code does"], cases: [] },
  { id: "improve-structure", matchTokens: ["improve structure or readability without changing behavior"], cases: [] },
  { id: "clean-up", matchTokens: ["clean up this function"], cases: [] },
  { id: "tidy-test-file", matchTokens: ["tidy this test file"], cases: ["c5"] },
  { id: "dedupe", matchTokens: ["de-duplicate this module"], cases: [] },
  { id: "just-finished", matchTokens: ["just finished making a test pass"], cases: ["c1"] },
  { id: "test-file-code", matchTokens: ["code that happens to live in a test file"], cases: ["c5"] },
  { id: "no-tests", matchTokens: ["target", "no tests"], cases: [] },
  { id: "test-itself", matchTokens: ["whether it reads well as a test"], cases: [] },
  { id: "stance", matchTokens: ["the way the codebase already writes its tests"], cases: ["c11"] },
  { id: "shape", matchTokens: ["how to structure", "arrange-act-assert", "the test being written"], cases: ["c12"] },
  { id: "right-reason", matchTokens: ["fails or will fail for the right reason"], cases: ["c13"] },
];

// The seam: the one list of asks that every other list is compared with, step 1 of tddux-red's decision procedure.
export const sourceSurface = "red-step1";

// The words of the seam that name no ask of their own, one text per part as the seam parts check splits it, flattened:
// the rules that hold for every ask, the text around the asks, and the first half of the ask that the test-itself class
// holds. A new ask gets a class.
export const connectingParts: readonly string[] = [
  "Classify the request by what the developer is asking for",
  "never by the state of the suite.",
  'See "RED vs the green step (tddux-green) and the refactor step (tddux-refactor)" above.',
  "Take the FIRST branch that matches",
  "A developer's own report of where they are in the loop is context for the ask",
  "not a condition to route on",
  "so classify from what they are asking for next.",
  "A request carrying more than one ask is owned whole by its primary ask",
  "and the secondary ask is named as a next step in the answer rather than routed as a second hop.",
  "A request for a behavior that names both its test and its implementation is one ask",
  "branch (c)",
  "and runs tddux-red's loop.",
  "Asking which test to write next",
  "that is the red step",
  "and the red step is tddux-red.",
  "which minimal change turns this red test green",
  "that is the green step",
  "and the green step is tddux-green.",
  "the red step starts here in tddux-red",
  "because Law 1 gates production code behind a failing test",
  "then tddux-green applies the transformation that turns that test green.",
  'what now?"',
  "that is the refactor step",
  "and the refactor step is tddux-refactor.",
  "An ask about the test itself",
  "what it should assert",
  "is (a).",
  "None of (a) through (d)",
  "this is not a red-green-refactor-loop request and no skill in this loop owns it.",
  "Say so plainly",
  "answer the question directly",
  "and claim nothing.",
];

const narrativeOmits = ["pins", "clean-up", "tidy-test-file", "dedupe", "just-finished", "test-itself"];

// The classes each copy leaves out of its restatement, measured on the shipped text. A Map, so a surface id that is
// an Object.prototype key cannot read a prototype member as its list.
export const omits: ReadonlyMap<string, readonly string[]> = new Map<string, readonly string[]>([
  ["green-step1", []],
  ["refactor-step1", []],
  ["red-narrative", narrativeOmits],
  ["refactor-narrative", narrativeOmits],
  ["green-narrative", ["pins", "clean-up", "tidy-test-file", "dedupe", "just-finished", "no-tests", "test-itself"]],
  ["laws-classify", ["test-file-code", "no-tests"]],
  ["beck-seam", []],
]);

// Every surface that carries ask classes: each copy with an omission list, then the seam.
export const classSurfaces: readonly string[] = [...omits.keys(), sourceSurface];

// What the registry may not hold: a blank or repeated id, a class with no usable token, or an omission of a class it
// does not register.
export function registryProblems(classes: readonly AskClass[], omissions: ReadonlyMap<string, readonly string[]>): string[] {
  const ids = classes.map(({ id }) => id);

  return [
    ...ids.filter((id, i) => id === "" || ids.indexOf(id) !== i).map((id) => `blank or repeated id "${id}"`),
    ...classes.filter(({ matchTokens }) => matchTokens.length === 0 || matchTokens.some((t) => t.trim() === "")).map(({ id }) => `"${id}" has a blank token or none`),
    ...[...omissions].flatMap(([surfaceId, omitted]) => omitted.filter((id) => !ids.includes(id)).map((id) => `${surfaceId} omits "${id}", which is not a registered class`)),
  ];
}

// The first sentence, in branch order, that holds the class decides its owner, routed as `routeOf` says.
export function classOwner(branches: readonly OwnerBranch[], askClass: AskClass): ClassRoute | null {
  const hit = branches
    .flatMap((branch) => sentenceChunks(branch.conditionText).map((chunk) => ({ branch, sentence: chunk.text })))
    .find(({ sentence }) => covers({ conditionText: sentence }, askClass));

  return hit === undefined ? null : routeOf(branches, hit.branch, hit.sentence);
}

export function classMap(branches: readonly OwnerBranch[]): ReadonlyMap<string, ClassRoute> {
  return new Map(
    askClasses.flatMap((askClass) => {
      const found = classOwner(branches, askClass);

      return found === null ? [] : [[askClass.id, found] as const];
    }),
  );
}

// Whole sentences, flattened, measured on the shipped text, that name a destination to state what a step or skill is
// rather than to route an ask. A Map, as `omits` is, so a surface id that is an Object.prototype key reads nothing.
export const roleSentences: ReadonlyMap<string, readonly string[]> = new Map<string, readonly string[]>([
  [
    "red-narrative",
    [
      "The red step (choose and write the next failing test) is tddux-red.",
      "Making that failing test pass by changing behavior is the green / transformation step (tddux-green).",
    ],
  ],
  [
    "refactor-narrative",
    [
      "tddux-refactor owns the refactor step: improving the structure or readability of code without changing what it does.",
      "Its two siblings own the neighboring steps -- tddux-green the green / transformation step (changing behavior so that a failing test passes), tddux-red the red step (deciding and writing the next failing test).",
    ],
  ],
  [
    "green-narrative",
    [
      "tddux-green does the green / transformation step: turning a failing (red) test green by changing behavior.",
      "Deciding and writing the next failing (red) test is the red step (tddux-red).",
    ],
  ],
  [
    "laws-classify",
    [
      "- Law 3 -- the tddux-green handoff: write only as much production code as it takes to pass the one failing test.",
      "That is the green step, and it is tddux-green's job, not this skill's.",
      "tddux-red confirms the red bar fails for the right reason and hands the failing test forward; tddux-green then chooses the minimal transformation that turns it green.",
    ],
  ],
]);
