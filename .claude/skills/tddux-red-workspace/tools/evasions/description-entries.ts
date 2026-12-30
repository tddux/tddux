// The evasion entries on the folded skill descriptions: a fold that used to read as empty or cut short, read by the
// char cap and by the single-axis rule. Repository-only; nothing here ships with the plugin.
import type { Evasion } from "./shape.ts";
import { refactor } from "./targets.ts";

export const descriptionEvasions: readonly Evasion[] = [
  {
    id: "M17",
    tracker: "closed",
    what: "blank line right after `description: >-` -- the fold used to return \"\" and the gate reported 0 chars / 1536 headroom / banned=[]",
    claim: "[cls] description char cap",
    edits: [
      {
        file: refactor,
        find: "description: >-\n",
        repl: "description: >-\n\n  Reach for it once the tests are green and the code has a smell.\n",
      },
    ],
    verdict: "caught",
    expect: "description char cap -- tddux-refactor",
  },
  {
    id: "M17b",
    tracker: "closed",
    what: "the same blank line after `description: >-`, read by the single-axis rule instead of the cap",
    claim: "[cls-03] description single-axis",
    edits: [
      {
        file: refactor,
        find: "description: >-\n",
        repl: "description: >-\n\n  Reach for it once the tests are green and the code has a smell.\n",
      },
    ],
    verdict: "caught",
    expect: "description single-axis -- tddux-refactor",
  },
  {
    id: "M1",
    tracker: "closed",
    what: "blank line MID-block -- the fold used to return a prefix and report headroom for a value over the cap",
    claim: "[cls] description char cap",
    edits: [
      {
        file: refactor,
        find: "  Do NOT use it to ADD or CHANGE behavior",
        repl:
          "\n  Reach for it as soon as the tests are green and the code has a smell, which is exactly when\n" +
          "  this skill applies to the work in front of you and nothing else does.\n" +
          "  Do NOT use it to ADD or CHANGE behavior",
      },
    ],
    verdict: "caught",
    expect: "description char cap -- tddux-refactor",
  },
];
