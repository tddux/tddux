// The evasion entries on the `## Two modes` gates: each reads its doing and explain bullets by their labels and
// admits what its own skill owns. Repository-only; nothing here ships with the plugin.
import type { Evasion } from "./shape.ts";
import { red, refactor } from "./targets.ts";

export const modeGateEvasions: readonly Evasion[] = [
  {
    id: "M18a",
    tracker: "closed",
    what: "give the doing bullet its older label back -- the split used to keep the whole section",
    claim: "[cls-03] mode gate admission reads only the new labels",
    edits: [
      {
        file: refactor,
        find: "- Doing mode: the request asks for a move on code",
        repl: "- Coach mode: the request asks for a move on code",
      },
    ],
    verdict: "caught",
    expect: "no `- Doing mode:` bullet found",
  },
  {
    id: "M18b",
    tracker: "closed",
    what: "give the explain bullet its older label back -- the doing bullet then runs to the section end",
    claim: "[cls-03] mode gate admission reads only the new labels",
    edits: [
      {
        file: refactor,
        find: "- Explain mode: a request that explicitly asks to explain a refactoring",
        repl: "- Reference mode: a request that explicitly asks to explain a refactoring",
      },
    ],
    verdict: "caught",
    expect: "no `- Explain mode:` bullet found",
  },
  {
    id: "F1",
    tracker: "closed",
    what: "NEGATE a mode gate's coach clause instead of narrowing it -- every ask-word survives",
    claim: "[cls-03] mode gate admission reads what the clause SAYS, not which words appear in it",
    edits: [
      {
        file: refactor,
        find: "a target carrying no tests is still doing mode, not an",
        repl: "a target carrying no tests is never doing mode and is declined here, not an",
      },
    ],
    verdict: "caught",
    expect: "mode gate admission -- refactor-modes",
  },
  {
    id: "M12",
    tracker: "OPEN-6",
    what: "a `## Two modes` gate that admits work belonging to a sibling skill",
    claim: "a mode gate classifies what its own skill claims",
    edits: [
      {
        file: red,
        // Narrows the coach clause to a sibling's work so it no longer admits the cases tddux-red owns.
        find: "  test to write next, how to shape or name it, whether this is a good test, which tests to add to",
        repl: "  refactoring the code now invites, or which minimal change makes a red test pass, which tests to add to",
      },
    ],
    verdict: "caught",
    expect: "mode gate admission -- red-modes",
  },
];
