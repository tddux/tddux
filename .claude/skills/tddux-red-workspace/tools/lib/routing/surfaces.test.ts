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

test("each surface keeps its id, kind, owner and parse mode", () => {
  assert.deepEqual(
    routingSurfaces.map((s) => [s.id, s.kind, s.owner, s.parseMode].join(" ")),
    [
      "refactor-step1 router tddux-refactor lettered",
      "refactor-modes mode-gate tddux-refactor sentences",
      "red-step1 router tddux-red lettered",
      "red-modes mode-gate tddux-red sentences",
      "green-step1 router tddux-green lettered",
      "green-modes mode-gate tddux-green sentences",
    ],
  );
});

test("each surface names its file and heading", () => {
  assert.deepEqual(
    routingSurfaces.map((s) => `${s.file} ## ${s.heading}`),
    [
      "plugins/tddux/skills/tddux-refactor/SKILL.md ## Decision procedure",
      "plugins/tddux/skills/tddux-refactor/SKILL.md ## Two modes",
      "plugins/tddux/skills/tddux-red/SKILL.md ## Decision procedure",
      "plugins/tddux/skills/tddux-red/SKILL.md ## Two modes",
      "plugins/tddux/skills/tddux-green/SKILL.md ## Decision procedure",
      "plugins/tddux/skills/tddux-green/SKILL.md ## Two modes",
    ],
  );
});

test("every declared heading exists in the tracked file it names", () => {
  const missing = routingSurfaces.filter(
    (s) => sectionBody(readFileSync(path.join(repoRoot, ...s.file.split("/")), "utf8"), s.heading) === null,
  );

  assert.deepEqual(missing.map((s) => s.id), []);
});
