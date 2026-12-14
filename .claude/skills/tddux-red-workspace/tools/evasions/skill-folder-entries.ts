// The evasion entries on the skill-list row, by folder operations on the copied skills folder.
// Repository-only; nothing here ships with the plugin.
import type { Evasion } from "./shape.ts";
import { coachFolder, refactorFolder } from "./targets.ts";

export const skillFolderEvasions: readonly Evasion[] = [
  {
    id: "DIR1",
    tracker: "closed",
    what: "add a skill folder that no routing skill list names",
    claim: "[cls-01] skill list -- the routing skill list names every step-skill folder",
    file: coachFolder,
    op: "copy-skill",
    to: "tddux-blue",
    verdict: "caught",
    expect: "skill list -- skillNames",
  },
  {
    id: "DIR2",
    tracker: "closed",
    what: "rename a step-skill folder so the routing skill list names a folder that is gone",
    claim: "[cls-01] skill list -- the routing skill list names nothing but step-skill folders",
    file: refactorFolder,
    op: "rename-skill",
    to: "tddux-tidy",
    verdict: "caught",
    expect: "skill list -- skillNames",
  },
];
