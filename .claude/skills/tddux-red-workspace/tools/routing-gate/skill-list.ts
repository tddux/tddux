// The routing skill list names every step-skill folder under plugins/tddux/skills and nothing else, so a new, renamed or
// removed skill folder fails the gate. Repository-only; nothing here ships with the plugin.
import { skillListFindings, stepSkillExemptions } from "../../../../../tools/evals/step-skills.ts";
import { skillNames } from "../lib/routing/surfaces.ts";
import { type ReportLine, row, text } from "../lib/report.ts";
import { type GateContext } from "./context.ts";

export function skillList(context: GateContext): ReportLine[] {
  const exempt = [...stepSkillExemptions.keys()];
  const findings = skillListFindings("skillNames", skillNames, context.skillFolders, exempt, "step-skill folder");
  // Stryker disable next-line StringLiteral: the exempt list is the module constant stepSkillExemptions with one entry, so its separator never shows in a row
  const exemptShown = exempt.join(", ");
  const detail =
    findings.length === 0 ? `skillNames (${skillNames.join(", ")}) matches the skill folders less the exempt ${exemptShown}` : findings.join("; ");

  return [
    text("[cls-01] skill list -- the routing skill list names every step-skill folder and nothing else"),
    row(findings.length === 0, "[cls-01] skill list -- skillNames matches the step-skill folders", detail),
    text(""),
  ];
}
