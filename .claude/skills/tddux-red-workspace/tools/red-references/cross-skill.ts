// The two pointers that close the red-green-refactor seam across the shipped skills: tddux-green points back at both of
// its neighbours, and tddux-refactor points back at the red step. Each reads a file outside the tddux-red tree.
import { type ReportLine, row } from "../lib/report.ts";

export interface CrossSkillContext {
  // plugins/tddux/skills/tddux-green/SKILL.md, or null when the file does not exist.
  readonly tdduxGreenSkill: string | null;
  // plugins/tddux/skills/tddux-refactor/SKILL.md, or "" when it cannot be read.
  readonly tdduxRefactorSkill: string;
}

export function crossSkillPointers(context: CrossSkillContext): ReportLine[] {
  const lines: ReportLine[] = [];

  // Emits nothing when the tddux-green skill is missing; the roster's exact count is what catches that.
  if (context.tdduxGreenSkill !== null) {
    const bothPointers = /tddux-red/.test(context.tdduxGreenSkill) && /tddux-refactor/.test(context.tdduxGreenSkill);

    lines.push(
      row(
        bothPointers,
        "tddux-green/SKILL.md: reverse pointers (tddux-red AND tddux-refactor)",
        bothPointers ? "" : "tddux-green skill missing one or both reverse pointers",
      ),
    );
  }

  // An unreadable tddux-refactor skill reads as "", which has no match, so the guard fails closed and runs every time.
  const tdduxRefactorPointsBack = /tddux-red/.test(context.tdduxRefactorSkill);

  lines.push(
    row(
      tdduxRefactorPointsBack,
      "tddux-refactor/SKILL.md: return pointer to tddux-red",
      tdduxRefactorPointsBack ? "" : "tddux-refactor skill carries no return pointer to the red step",
    ),
  );

  return lines;
}
