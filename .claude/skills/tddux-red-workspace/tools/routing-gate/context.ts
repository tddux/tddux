// Everything the routing gate reads, gathered once into a read-only context the rule families share. Repository-only;
// nothing here ships with the plugin.
//
// Fail-closed reads: a surface file that cannot be read becomes "", which has no heading, so its parse fails and the
// scan floor reports it. No read is gated on an existence probe, so every surface gets its rows on every run.
import fs from "node:fs";
import path from "node:path";

import { type ParseResult, parseRoutingBranches, type RoutingBranch } from "../lib/routing/branches.ts";
import { sentenceChunks } from "../lib/routing/regions.ts";
import { readJson, readOrEmpty } from "../lib/guards.ts";
import type { RoutingCase } from "../lib/routing/case-routing.ts";
import { parseCorpus } from "../lib/routing/corpus.ts";
import { type RoutingSurface, routingSurfaces } from "../lib/routing/surfaces.ts";
import { text, type ReportLine } from "../lib/report.ts";
import { skillFoldersIn } from "../../../../../tools/evals/step-skills.ts";

export interface GateInputs {
  // The corpus path as the header prints it, relative to the repository root.
  readonly corpusShown: string;
  readonly cases: readonly RoutingCase[];
  // What the corpus parse found malformed; the corpus floor fails on any.
  readonly corpusProblems: readonly string[];
  readonly surfaces: readonly RoutingSurface[];
  // Repository-relative path (forward slashes) to its text; "" when the file could not be read.
  readonly texts: ReadonlyMap<string, string>;
  // Every `.md` file under plugins/tddux, repository-relative path (forward slashes) to its text, for the rules that
  // read the whole plugin rather than the declared surfaces.
  readonly markdown: ReadonlyMap<string, string>;
  // The folder names under plugins/tddux/skills that hold a SKILL.md, sorted; none when the folder cannot be listed.
  readonly skillFolders: readonly string[];
}

export interface GateContext extends GateInputs {
  // The three step-1 decision procedures: routers whose branches are lettered sub-items.
  readonly step1Surfaces: readonly RoutingSurface[];
  readonly routerSurfaces: readonly RoutingSurface[];
  readonly parsed: ReadonlyMap<string, ParseResult>;
}

export type ContextResult = { readonly ok: true; readonly context: GateContext } | { readonly ok: false; readonly message: string };

export const skillFile = (skill: string): string => `plugins/tddux/skills/${skill}/SKILL.md`;

export const refactorSkillFile = skillFile("tddux-refactor");

export const beckReferenceFile = "plugins/tddux/references/red-green-refactor.md";

export const textOf = (context: Pick<GateInputs, "texts">, rel: string): string => context.texts.get(rel) ?? "";

export function parsedOf(context: GateContext, surface: RoutingSurface): ParseResult {
  const parsed = context.parsed.get(surface.id);

  if (parsed === undefined) {
    throw new Error(`surface ${surface.id} is not one of the gate's declared surfaces`);
  }

  return parsed;
}

export type BranchRead = { readonly ok: true; readonly branches: readonly RoutingBranch[] } | { readonly ok: false; readonly why: string };

// The parsed branches of the router surface with this id; a surface that is not declared or does not parse is a
// reason to fail, never an empty list.
export function surfaceBranches(context: GateContext, surfaceId: string): BranchRead {
  const surface = context.routerSurfaces.find((s) => s.id === surfaceId);

  if (surface === undefined) {
    return { ok: false, why: `the surface ${surfaceId} is not declared` };
  }

  const parsed = parsedOf(context, surface);

  return parsed.ok ? { ok: true, branches: parsed.branches } : { ok: false, why: `${surface.file}: ${parsed.why}` };
}

export type SentenceRead = { readonly ok: true; readonly sentences: readonly string[] } | { readonly ok: false; readonly why: string };

// The flattened sentences of the surface's parsed branches, never its raw section.
export function surfaceSentences(context: GateContext, surfaceId: string): SentenceRead {
  const read = surfaceBranches(context, surfaceId);

  return read.ok ? { ok: true, sentences: read.branches.flatMap((branch) => sentenceChunks(branch.conditionText).map((chunk) => chunk.text)) } : read;
}

export function buildContext(inputs: GateInputs): GateContext {
  const { corpusShown, cases, corpusProblems, surfaces, texts, markdown, skillFolders } = inputs;

  return {
    corpusShown,
    cases,
    corpusProblems,
    surfaces,
    texts,
    markdown,
    skillFolders,
    step1Surfaces: surfaces.filter((s) => s.kind === "router" && s.parseMode === "lettered"),
    routerSurfaces: surfaces.filter((s) => s.kind === "router"),
    parsed: new Map(surfaces.map((s) => [s.id, parseRoutingBranches(textOf(inputs, s.file), s)] as const)),
  };
}

// RGR_ROUTING_ROOT points the gate at a copy of the tree, so the evasion suite never mutates a tracked file; else the
// root is four folders above the tools folder.
export const repoRootFrom = (override: string | undefined, toolsDir: string): string =>
  override ? path.resolve(override) : path.resolve(toolsDir, "..", "..", "..", "..");

// Every `.md` path under plugins/tddux, repository-relative and sorted; none when the folder cannot be listed.
function pluginMarkdownFiles(repoRoot: string): string[] {
  try {
    return fs
      .readdirSync(path.join(repoRoot, "plugins", "tddux"), { recursive: true, encoding: "utf8" })
      .filter((rel) => rel.endsWith(".md"))
      .map((rel) => `plugins/tddux/${rel.split(path.sep).join("/")}`)
      .sort();
  } catch {
    return [];
  }
}

// A corpus that cannot be read or parsed means the gate could not run at all, so it is an error result (exit 2),
// never a check failure.
export function readContext(repoRoot: string): ContextResult {
  const corpusPath = path.join(repoRoot, ".claude", "skills", "tddux-red-workspace", "tools", "rgr-cases.json");
  const corpusShown = path.relative(repoRoot, corpusPath);
  const corpus = readJson(corpusPath);

  if (!corpus.ok) {
    return { ok: false, message: `SUMMARY: RGR-ROUTING ERROR -- cannot read or parse ${corpusShown}: ${corpus.reason}` };
  }

  const files = [...new Set(routingSurfaces.map((s) => s.file))];
  const read = (rel: string) => [rel, readOrEmpty(path.join(repoRoot, ...rel.split("/")))] as const;
  const texts = new Map(files.map(read));
  const markdown = new Map(pluginMarkdownFiles(repoRoot).map(read));

  const { cases, problems } = parseCorpus(corpus.value);

  return {
    ok: true,
    context: buildContext({ corpusShown, cases, corpusProblems: problems, surfaces: routingSurfaces, texts, markdown, skillFolders: skillFoldersIn(repoRoot) }),
  };
}

export function header(context: GateContext): ReportLine[] {
  const routers = context.routerSurfaces.length;
  const total = context.surfaces.length;

  return [
    text("RGR routing gate (exhaustive + at-most-one + single-axis over a parsed routing table)"),
    text(`  surfaces: ${String(total)} (${String(routers)} router, ${String(total - routers)} mode-gate)`),
    text(`  corpus:   ${String(context.cases.length)} cases from ${context.corpusShown}`),
    text(""),
  ];
}
