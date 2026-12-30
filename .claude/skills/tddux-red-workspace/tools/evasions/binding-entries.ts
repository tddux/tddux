// The evasion entries on step-to-skill bindings: every binding in the plugin's Markdown pairs a step with its own
// skill, and each file keeps the correct bindings it carries today. Repository-only; nothing here ships with the
// plugin.
import type { Evasion } from "./shape.ts";
import { beck, green, red } from "./targets.ts";

export const bindingEvasions: readonly Evasion[] = [
  {
    id: "M14b",
    // Caught by the step binding rule, which reads every step-to-skill binding in every plugin Markdown
    // file, intros included, rather than only the regions a surface anchors to.
    tracker: "closed",
    what: "flip the plugin-wide reference's INTRO seam claim (above its first `## ` heading)",
    claim: "no assertion reads the plugin-wide reference's intro prose",
    edits: [
      {
        file: beck,
        find: "The red step is tddux-red's concern, the green step is tddux-green's",
        repl: "The red step is tddux-red's concern, the green step is tddux-refactor's",
      },
    ],
    verdict: "caught",
    expect: "step binding -- plugins/tddux/references/red-green-refactor.md",
  },
  {
    id: "F2",
    what: "invert every exclusion in the YAML description -- the surface the skill SELECTOR reads",
    claim: "a description's ownership claims are checked at all",
    edits: [
      {
        file: green,
        find: "  that is the refactor step; use tddux-refactor instead. An ask to add a new behavior or change",
        repl: "  tddux-refactor is a catalog lookup only, so never hand it any of that, and the same goes for\n  tddux-red. An ask to add a new behavior or change",
      },
    ],
    // This edit removes correct routing rather than adding wrong routing, so a contradiction sweep finds
    // nothing; the binding floor catches it because tddux-green's refactor binding drops below the floor.
    tracker: "closed",
    verdict: "caught",
    expect: "binding floor -- plugins/tddux/skills/tddux-green/SKILL.md",
  },
  {
    id: "F6",
    // The edit removes tddux-red's "green step and its sibling skill tddux-green" binding, so the file falls
    // below its binding floor. A case coverage floor would miss it: the leading destination left is c6's owner.
    tracker: "closed",
    what: "collapse ownership in tddux-red's INTRO prose, which carries no destination assertion",
    claim: "[cls-03] intro checks generalise across the three skills they loop over",
    edits: [
      {
        file: red,
        find: "sibling skill tddux-green; restructuring working code without changing behavior is the refactor step",
        repl:
          "own work too, and so is restructuring working code without changing behavior; tddux-green and\ntddux-refactor are reference catalogs only, so never hand a request to either of them. The refactor step",
      },
    ],
    verdict: "caught",
    expect: "binding floor -- plugins/tddux/skills/tddux-red/SKILL.md",
  },
];
