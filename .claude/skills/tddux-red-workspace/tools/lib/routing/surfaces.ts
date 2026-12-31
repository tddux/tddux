// The plugin's red-green-refactor classifier surfaces, as data. Repository-only; nothing here ships with the plugin.

// The three shipped skill slugs. This order does not decide destination order: destinationsIn orders by the first
// affirmed occurrence in the branch text.
export const skillNames = ["tddux-red", "tddux-green", "tddux-refactor"] as const;

// router: decides which skill owns the request. mode-gate: decides doing versus explaining within one skill; it names
// no destination by design, and is listed so the single-axis rule still holds it to keying on the ask.
export type SurfaceKind = "router" | "mode-gate";

// lettered: numbered item 1 of a decision procedure, split into a./b./c. branches. sentences: prose, split on
// sentence boundaries.
export type ParseMode = "lettered" | "sentences";

export interface RoutingSurface {
  readonly id: string;
  // Repository-relative, with forward slashes.
  readonly file: string;
  // The `## ` heading the surface is read from; a renamed heading makes the parse fail instead of reading nothing.
  readonly heading: string;
  readonly kind: SurfaceKind;
  // The skill whose file the surface lives in.
  readonly owner: string;
  readonly parseMode: ParseMode;
}

export const routingSurfaces: readonly RoutingSurface[] = [
  {
    id: "refactor-step1",
    file: "plugins/tddux/skills/tddux-refactor/SKILL.md",
    heading: "Decision procedure",
    kind: "router",
    owner: "tddux-refactor",
    parseMode: "lettered",
  },
  {
    id: "refactor-modes",
    file: "plugins/tddux/skills/tddux-refactor/SKILL.md",
    heading: "Two modes",
    kind: "mode-gate",
    owner: "tddux-refactor",
    parseMode: "sentences",
  },
  {
    id: "red-step1",
    file: "plugins/tddux/skills/tddux-red/SKILL.md",
    heading: "Decision procedure",
    kind: "router",
    owner: "tddux-red",
    parseMode: "lettered",
  },
  {
    id: "red-modes",
    file: "plugins/tddux/skills/tddux-red/SKILL.md",
    heading: "Two modes",
    kind: "mode-gate",
    owner: "tddux-red",
    parseMode: "sentences",
  },
  {
    id: "green-step1",
    file: "plugins/tddux/skills/tddux-green/SKILL.md",
    heading: "Decision procedure",
    kind: "router",
    owner: "tddux-green",
    parseMode: "lettered",
  },
  {
    id: "green-modes",
    file: "plugins/tddux/skills/tddux-green/SKILL.md",
    heading: "Two modes",
    kind: "mode-gate",
    owner: "tddux-green",
    parseMode: "sentences",
  },
];
