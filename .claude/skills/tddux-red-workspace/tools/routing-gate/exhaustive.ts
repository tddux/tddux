// Exhaustive and at-most-one: every step-1 procedure routes every corpus case on its own, and no case is claimed for
// itself by two procedures. Repository-only; nothing here ships with the plugin.
import { type CaseVerdict, covers, type RoutingCase, routesCase } from "../lib/routing/case-routing.ts";
import { type ReportLine, row, text } from "../lib/report.ts";
import { type GateContext, parsedOf } from "./context.ts";

// A passing verdict always names at least one branch: the residuals or the owning branches it found.
const verdictDetail = (verdict: CaseVerdict, kase: RoutingCase): string =>
  verdict.ok ? `${verdict.why} via #${verdict.via.join(", #")}` : `${verdict.why}; tokens [${kase.matchTokens.join(" | ")}]`;

// One row per (step-1 surface, case) pair: a pooled list of the three near-identical procedures would let a
// sibling's branch hide a deleted one.
export function exhaustive(context: GateContext): ReportLine[] {
  return [
    text("[cls-01] exhaustive -- every step-1 procedure independently routes every corpus case"),
    ...context.step1Surfaces.flatMap((surface) =>
      context.cases.map((kase) => {
        const verdict = routesCase(parsedOf(context, surface).branches, kase);

        return row(verdict.ok, `[cls-01] exhaustive -- ${surface.id} routes ${kase.id}`, verdictDetail(verdict, kase));
      }),
    ),
    text(""),
  ];
}

// A no-owner case must be claimed by no procedure at all, so its row never reads as a pass for a capture.
export function atMostOne(context: GateContext): ReportLine[] {
  return [
    text("[cls-02] at-most-one -- no case is self-claimed by two step-1 procedures"),
    ...context.cases.map((kase) => {
      const claimants = context.step1Surfaces
        .filter((surface) => parsedOf(context, surface).branches.some((b) => covers(b, kase) && b.destinations[0] === surface.owner))
        .map((s) => s.id);
      const residualCase = kase.expectedOwner === "NONE";
      const ok = claimants.length <= (residualCase ? 0 : 1);
      const label = residualCase
        ? `[cls-02] at-most-one -- ${kase.id} (no-owner case) claimed by NO step-1 procedure`
        : `[cls-02] at-most-one -- ${kase.id} claimed by at most one step-1 procedure`;
      const failure = residualCase
        ? `a no-owner case must be claimed by nobody, but ${String(claimants.length)} procedure(s) claim it for themselves: ${claimants.join(", ")}`
        : `claimed for itself by ${String(claimants.length)} procedures: ${claimants.join(", ")}`;
      const success = claimants.length === 1 ? `claimed by ${String(claimants[0])}` : "claimed by no procedure for itself";

      return row(ok, label, ok ? success : failure);
    }),
    text(""),
  ];
}
