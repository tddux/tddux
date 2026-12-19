import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";

import { sectionBody } from "../section-body.ts";
import { routingSurfaces, skillNames } from "./surfaces.ts";

const repoRoot = path.resolve(import.meta.dirname, "..", "..", "..", "..", "..", "..");

test("the three skill slugs, in their fixed order", () => {
  assert.deepEqual(skillNames, ["tddux-red", "tddux-green", "tddux-refactor"]);
});

test("routingSurfaces declares the eleven classifier surfaces", () => {
  assert.equal(routingSurfaces.length, 11);
});

test("each surface keeps its id, kind, owner, parse mode and variant scope", () => {
  assert.deepEqual(
    routingSurfaces.map((s) => [s.id, s.kind, s.owner, s.parseMode, s.variantScope].join(" ")),
    [
      "refactor-step1 router tddux-refactor lettered all",
      "refactor-modes mode-gate tddux-refactor sentences all",
      "refactor-narrative router tddux-refactor sentences variant-a",
      "red-step1 router tddux-red lettered all",
      "red-modes mode-gate tddux-red sentences all",
      "red-narrative router tddux-red sentences variant-a",
      "green-step1 router tddux-green lettered all",
      "green-modes mode-gate tddux-green sentences all",
      "green-narrative router tddux-green sentences variant-a",
      "laws-classify router tddux-red sentences all",
      "beck-seam router plugin sentences all",
    ],
  );
});

test("each surface names its file and heading", () => {
  assert.deepEqual(
    routingSurfaces.map((s) => `${s.file} ## ${s.heading}`),
    [
      "plugins/tddux/skills/tddux-refactor/SKILL.md ## Decision procedure",
      "plugins/tddux/skills/tddux-refactor/SKILL.md ## Two modes",
      "plugins/tddux/skills/tddux-refactor/SKILL.md ## Refactoring vs the red step (tddux-red) and the green step (tddux-green)",
      "plugins/tddux/skills/tddux-red/SKILL.md ## Decision procedure",
      "plugins/tddux/skills/tddux-red/SKILL.md ## Two modes",
      "plugins/tddux/skills/tddux-red/SKILL.md ## RED vs the green step (tddux-green) and the refactor step (tddux-refactor)",
      "plugins/tddux/skills/tddux-green/SKILL.md ## Decision procedure",
      "plugins/tddux/skills/tddux-green/SKILL.md ## Two modes",
      "plugins/tddux/skills/tddux-green/SKILL.md ## The green step vs the red step (tddux-red) and the refactor step (tddux-refactor)",
      "plugins/tddux/skills/tddux-red/references/three-laws-and-test-selection.md ## The Three Laws spine and classify-first",
      "plugins/tddux/references/red-green-refactor.md ## The seam across the three steps",
    ],
  );
});

test("every declared heading exists in the tracked file it names", () => {
  const missing = routingSurfaces.filter(
    (s) => sectionBody(readFileSync(path.join(repoRoot, ...s.file.split("/")), "utf8"), s.heading) === null,
  );

  assert.deepEqual(missing.map((s) => s.id), []);
});
