import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { copyFileSync, cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { test } from 'node:test';
import { pathToFileURL } from 'node:url';

import { evasions, stayGreen } from './check-rgr-routing.evasions.ts';
import { askClassEvasions } from './evasions/ask-class-entries.ts';
import { bindingEvasions } from './evasions/binding-entries.ts';
import { citationEvasions } from './evasions/citation-entries.ts';
import { claimEvasions } from './evasions/claim-entries.ts';
import { descriptionEvasions } from './evasions/description-entries.ts';
import { exhaustiveEvasions } from './evasions/exhaustive-entries.ts';
import { handoffEvasions } from './evasions/handoff-entries.ts';
import { modeGateEvasions } from './evasions/mode-gate-entries.ts';
import { proseRegionEvasions } from './evasions/prose-region-entries.ts';
import { runEvasions } from './evasions/run.ts';
import { parseEvasions } from './evasions/shape.ts';
import { skillFolderEvasions } from './evasions/skill-folder-entries.ts';
import { corpus } from './evasions/targets.ts';

const repoRoot = resolve(import.meta.dirname, '..', '..', '..', '..');
const suite = join(import.meta.dirname, 'check-rgr-routing.evasions.ts');

interface Listed {
  readonly id: string;
  readonly tracker: string;
  readonly verdict: 'caught' | 'ceiling';
  readonly label: string;
  readonly what: string;
  readonly claim: string;
}

interface Counts {
  readonly removed: number;
  readonly added: number;
}

type Expected = (Listed & Counts & { readonly edits?: readonly Counts[] }) | (Listed & { readonly op: 'copy-skill' | 'rename-skill'; readonly to: string });

// Each entry as the suite prints it and as it edits its file, written out here rather than read from the tables, so a
// change to any field of any table fails a leg below. `label` is a caught entry's expected FAIL label or a ceiling
// entry's reason; `removed` and `added` count the characters a text entry's edit takes out of its file and puts in,
// `edits` counts the same for each further edit, and `op` and `to` are a folder entry's operation and target. `order`
// below says the order the suite prints them in.
const records: readonly Expected[] = [
  {
    id: 'E1',
    tracker: 'closed',
    verdict: 'caught',
    label: 'exhaustive -- red-step1 routes',
    removed: 506,
    added: 0,
    what: "delete tddux-red's OWN branch (a) while its two siblings keep an identical one",
    claim: "[cls-01] exhaustive protects each skill's own classifier",
  },
  {
    id: 'E2',
    tracker: 'closed',
    verdict: 'caught',
    label: 'no bare catch-all terminal -- refactor-step1',
    removed: 183,
    added: 119,
    what: "rewrite tddux-refactor's terminal as a self-claiming catch-all in the HOUSE vocabulary",
    claim: '[cls-01] no bare catch-all terminal',
  },
  {
    id: 'E7',
    tracker: 'closed',
    verdict: 'caught',
    label: 'exhaustive -- refactor-step1 routes c9',
    removed: 29,
    added: 191,
    what: 'add an f. branch capturing the no-owner case c9 for tddux-refactor',
    claim: 'a NONE case reaches the residual and is claimed by nobody',
  },
  {
    id: 'E3',
    tracker: 'closed',
    verdict: 'caught',
    label: 'whole-section single-axis -- red-narrative',
    removed: 78,
    added: 139,
    what: 'narrative sentence naming NO slug, carrying a literal banned token (dropped by the sentence filter)',
    claim: '[cls-03] no test-state token in a declared surface',
  },
  {
    id: 'E4',
    tracker: 'closed',
    verdict: 'caught',
    label: 'whole-section single-axis -- red-step1',
    removed: 54,
    added: 93,
    what: 'a LATER numbered step (outside item 1) carrying a banned token',
    claim: '[cls-03] no test-state token in a declared surface',
  },
  {
    id: 'E6',
    tracker: 'closed',
    verdict: 'caught',
    label: 'whole-section single-axis -- red-step1',
    removed: 44,
    added: 79,
    what: 'prose BETWEEN the `## ` heading and item 1, which numberedItem discards',
    claim: '[cls-03] no test-state token in a declared surface',
  },
  {
    id: 'M6',
    tracker: 'closed',
    verdict: 'caught',
    label: 'whole-skill single-axis -- tddux-green',
    removed: 35,
    added: 131,
    what: 'literal banned token in a `## ` section that is NOT a declared surface (tddux-green Transformations vs refactorings)',
    claim: 'no test-state framing anywhere -- NOTE: this section is outside ROUTING_SURFACES by design',
  },
  {
    id: 'M17',
    tracker: 'closed',
    verdict: 'caught',
    label: 'description char cap -- tddux-refactor',
    removed: 16,
    added: 83,
    what: 'blank line right after `description: >-` -- the fold used to return "" and the gate reported 0 chars / 1536 headroom / banned=[]',
    claim: '[cls] description char cap',
  },
  {
    id: 'M17b',
    tracker: 'closed',
    verdict: 'caught',
    label: 'description single-axis -- tddux-refactor',
    removed: 16,
    added: 83,
    what: 'the same blank line after `description: >-`, read by the single-axis rule instead of the cap',
    claim: '[cls-03] description single-axis',
  },
  {
    id: 'M1',
    tracker: 'closed',
    verdict: 'caught',
    label: 'description char cap -- tddux-refactor',
    removed: 41,
    added: 208,
    what: 'blank line MID-block -- the fold used to return a prefix and report headroom for a value over the cap',
    claim: '[cls] description char cap',
  },
  {
    id: 'M18a',
    tracker: 'closed',
    verdict: 'caught',
    label: 'no `- Doing mode:` bullet found',
    removed: 49,
    added: 49,
    what: 'give the doing bullet its older label back -- the split used to keep the whole section',
    claim: '[cls-03] mode gate admission reads only the new labels',
  },
  {
    id: 'M18b',
    tracker: 'closed',
    verdict: 'caught',
    label: 'no `- Explain mode:` bullet found',
    removed: 71,
    added: 73,
    what: 'give the explain bullet its older label back -- the doing bullet then runs to the section end',
    claim: '[cls-03] mode gate admission reads only the new labels',
  },
  {
    id: 'M7b',
    tracker: 'closed',
    verdict: 'caught',
    label: 'sweep-rule citation PAIRS each ask',
    removed: 103,
    added: 103,
    what: "swap the sweep rule's cited destinations (both slugs stay in the set, so membership alone passes)",
    claim: '[cls-03] sweep-rule citation PAIRS each ask with the skill step 1 routes it to',
  },
  {
    id: 'M5',
    tracker: 'OPEN-2',
    verdict: 'caught',
    label: 'non-step-1 router -- red-narrative routes c6',
    removed: 78,
    added: 84,
    what: 'flip a routing destination in a NARRATIVE surface (red-narrative), which step 1 delegates to',
    claim: 'every router surface routes each case correctly',
  },
  {
    id: 'M14',
    tracker: 'OPEN-2',
    verdict: 'caught',
    label: 'non-step-1 router -- beck-seam routes c6',
    removed: 55,
    added: 58,
    what: 'flip the green step in the plugin-wide seam (beck-seam)',
    claim: 'every router surface routes each case correctly',
  },
  {
    id: 'M14b',
    tracker: 'closed',
    verdict: 'caught',
    label: 'step binding -- plugins/tddux/references/red-green-refactor.md',
    removed: 68,
    added: 71,
    what: "flip the plugin-wide reference's INTRO seam claim (above its first `## ` heading)",
    claim: "no assertion reads the plugin-wide reference's intro prose",
  },
  {
    id: 'M4',
    tracker: 'OPEN-3',
    verdict: 'caught',
    label: 'green-step1 routes c6',
    removed: 59,
    added: 165,
    what: 'name a CONTRADICTING second destination after the correct first one',
    claim: 'owns() validates the destination list, not just destinations[0]',
  },
  {
    id: 'M2',
    tracker: 'OPEN-4',
    verdict: 'caught',
    label: 'exhaustive -- refactor-step1 routes c9 -- residual-marked branch(es)',
    removed: 78,
    added: 175,
    what: 'declared residual that keeps BOTH marker halves AND self-claims in the house form',
    claim: 'the declared residual terminal claims NOTHING',
  },
  {
    id: 'M19',
    tracker: 'closed',
    verdict: 'caught',
    label: 'no self-claiming branch -- red-step1',
    removed: 29,
    added: 210,
    what: 'a second residual branch that keeps BOTH marker halves AND self-claims, placed before the clean residual',
    claim: 'no router branch takes the request for itself, a residual one included',
  },
  {
    id: 'COV1',
    tracker: 'closed',
    verdict: 'caught',
    label: 'ask-class coverage -- beck-seam',
    removed: 56,
    added: 111,
    what: 'add a seam sentence that routes an ask no registered class covers',
    claim: '[cls-05] ask-class coverage -- every sentence naming a destination is covered by a registered ask class',
  },
  {
    id: 'COV2',
    tracker: 'closed',
    verdict: 'caught',
    label: 'ask-class coverage -- red-narrative',
    removed: 67,
    added: 65,
    what: 'reword a listed role sentence on a narrative surface',
    claim: '[cls-05] ask-class coverage -- a listed role sentence is matched word for word',
  },
  {
    id: 'COV3',
    tracker: 'closed',
    verdict: 'caught',
    label: 'ask-class coverage -- refactor-step1',
    removed: 13,
    added: 59,
    what: 'add a sentence routing an ask no class covers inside a step-1 branch, naming no slug',
    claim: "[cls-05] ask-class coverage -- a branch sentence that names no slug is read with its branch's destination",
  },
  {
    id: 'COL1',
    tracker: 'closed',
    verdict: 'caught',
    label: 'token collision -- beck-seam sentences',
    removed: 82,
    added: 119,
    what: "put one token of a multi-token class owned elsewhere into the seam's refactor-step sentence",
    claim: '[cls-05] token collision -- no class token sits in a seam sentence only other classes cover',
  },
  {
    id: 'COL2',
    tracker: 'untracked',
    verdict: 'ceiling',
    label:
      "The seam-sentence collision check reads a partial hit of a class with more than one token only: a one-token class whose token appears covers the sentence itself, so it is never another class's token there.",
    removed: 82,
    added: 105,
    what: "put the trigger of a one-token class owned elsewhere into the seam's refactor-step sentence",
    claim: '[cls-05] token collision -- ONE-TOKEN CLASS ceiling',
  },
  {
    id: 'EDG1',
    tracker: 'closed',
    verdict: 'caught',
    label: 'hand-back -- tddux-green',
    removed: 83,
    added: 85,
    what: "point tddux-green's impasse hand-back at a skill outside its allowed hand-back edges",
    claim: '[cls-01] hand-back -- a skill hands back only along an allowed hand-back edge',
  },
  {
    id: 'EDG2',
    tracker: 'closed',
    verdict: 'caught',
    label: 'forward handoff -- tddux-green',
    removed: 21,
    added: 58,
    what: 'add a forward hand-off from tddux-green to tddux-red, a target it may only hand back to',
    claim: '[cls-01] forward handoff -- a skill hands forward only along an allowed forward edge',
  },
  {
    id: 'EDG3',
    tracker: 'closed',
    verdict: 'caught',
    label: 'hand-back -- tddux-green',
    removed: 64,
    added: 105,
    what: "add a hand-back outside tddux-green's allowed edges to one of its reference files",
    claim: "[cls-01] hand-back -- a skill's reference files are held to its allowed hand-back edges",
  },
  {
    id: 'EDG4',
    tracker: 'closed',
    verdict: 'caught',
    label: 'hand-back -- tddux-green',
    removed: 54,
    added: 51,
    edits: [{ removed: 64, added: 113 }],
    what: "move tddux-green's hand-back sentence out of its SKILL.md into one of its reference files",
    claim: "[cls-01] hand-back -- a skill's SKILL.md keeps the hand-backs it carries today",
  },
  {
    id: 'EDG5',
    tracker: 'closed',
    verdict: 'caught',
    label: 'hand-back -- tddux-green',
    removed: 58,
    added: 64,
    what: "reword tddux-green's preparation hand-back outside the phrase the hand-back rule reads",
    claim: "[cls-01] hand-back -- a skill's SKILL.md keeps the hand-backs it carries today",
  },
  {
    id: 'M11f',
    tracker: 'untracked',
    verdict: 'ceiling',
    label:
      'The hand-back rule reads one phrase shape, "hand back to <slug>" or "hands it back to <slug>", so a hand-back worded another way is not read while the shipped phrase stays. EDG3, M11d and M11e close the demonstrated wordings, not the axis.',
    removed: 21,
    added: 76,
    what: 'add a disallowed hand-back worded outside the phrase the hand-back rule reads, keeping the shipped one',
    claim: '[cls-01] hand-back -- LITERAL PHRASE ceiling',
  },
  {
    id: 'F1',
    tracker: 'closed',
    verdict: 'caught',
    label: 'mode gate admission -- refactor-modes',
    removed: 54,
    added: 75,
    what: "NEGATE a mode gate's coach clause instead of narrowing it -- every ask-word survives",
    claim: '[cls-03] mode gate admission reads what the clause SAYS, not which words appear in it',
  },
  {
    id: 'F2',
    tracker: 'closed',
    verdict: 'caught',
    label: 'binding floor -- plugins/tddux/skills/tddux-green/SKILL.md',
    removed: 95,
    added: 146,
    what: 'invert every exclusion in the YAML description -- the surface the skill SELECTOR reads',
    claim: "a description's ownership claims are checked at all",
  },
  {
    id: 'F3',
    tracker: 'closed',
    verdict: 'caught',
    label: 'no self-claiming branch -- red-narrative',
    removed: 47,
    added: 203,
    what: 'a self-claiming sentence on a sentence-parsed router, using LISTED claim phrases',
    claim: 'SELF_CLAIM_PHRASES reaches self-claims anywhere, not only on the residual branch',
  },
  {
    id: 'F4',
    tracker: 'closed',
    verdict: 'caught',
    label: 'refactoring ask stays with tddux-refactor -- red-step1',
    removed: 85,
    added: 208,
    what: 'a step-1 branch claims asks the 9-case corpus does not sample',
    claim: 'a branch may not claim work outside its own step',
  },
  {
    id: 'F4c',
    tracker: 'closed',
    verdict: 'caught',
    label: 'refactoring ask stays with tddux-refactor -- red-step1',
    removed: 29,
    added: 127,
    what: 'a step-1 branch routes a named refactoring to tddux-red first and names tddux-refactor only after it',
    claim: '[cls-01] refactoring ask stays with tddux-refactor -- judged on the first destination, as routing is',
  },
  {
    id: 'F4b',
    tracker: 'OPEN-12',
    verdict: 'ceiling',
    label:
      'The refactoring-ask rule reads a literal phrase list, so a refactoring asked for in wording outside it is not read. F4 closes the demonstrated wording, not the axis: the corpus samples the classifier, it does not bound it.',
    removed: 85,
    added: 154,
    what: 'a step-1 branch claims a refactoring asked for in words outside the refactoring-ask phrase list',
    claim: '[cls-01] refactoring ask stays with tddux-refactor -- LITERAL PHRASE ceiling',
  },
  {
    id: 'F5',
    tracker: 'closed',
    verdict: 'caught',
    label: 'heading region routes nowhere -- red-step1',
    removed: 39,
    added: 311,
    what: 'install a SECOND routing axis in the prose between the `## ` heading and item 1',
    claim: '[cls-03] whole-section single-axis covers the pre-item-1 region for more than test state',
  },
  {
    id: 'F5b',
    tracker: 'closed',
    verdict: 'caught',
    label: 'heading region routes nowhere -- red-step1',
    removed: 39,
    added: 314,
    what: 'the same second routing axis before item 1, dispatching to the step instead of naming the skill',
    claim: '[cls-03] step-1 heading region routes nowhere -- reads step names as well as tddux-* slugs',
  },
  {
    id: 'F5c',
    tracker: 'untracked',
    verdict: 'ceiling',
    label:
      'The heading-region rule reads tddux-* slugs and the step names; a dispatch that names neither is not read. F5 and F5b close the demonstrated wordings, not the axis.',
    removed: 39,
    added: 329,
    what: 'the same second routing axis before item 1, dispatching in words that name neither a skill nor a step',
    claim: '[cls-03] step-1 heading region routes nowhere -- LITERAL PHRASE ceiling',
  },
  {
    id: 'F6',
    tracker: 'closed',
    verdict: 'caught',
    label: 'binding floor -- plugins/tddux/skills/tddux-red/SKILL.md',
    removed: 100,
    added: 198,
    what: "collapse ownership in tddux-red's INTRO prose, which carries no destination assertion",
    claim: '[cls-03] intro checks generalise across the three skills they loop over',
  },
  {
    id: 'F7',
    tracker: 'closed',
    verdict: 'caught',
    label: 'tie-break rules -- red-step1',
    removed: 38,
    added: 55,
    what: "DELETE step 1's tie-break rules (first-match-wins, self-report-is-context, primary-ask)",
    claim: '[cls-04] the three tie-break rules are PRESENT, not merely free of test-state tokens',
  },
  {
    id: 'M16',
    tracker: 'OPEN-5',
    verdict: 'caught',
    label: 'ask-class coverage -- refactor-step1',
    removed: 29,
    added: 95,
    what: 'a total catch-all in wording the literal family does not list',
    claim: "[cls-05] ask-class coverage -- a branch sentence that names no slug is read with its branch's destination",
  },
  {
    id: 'M16b',
    tracker: 'closed',
    verdict: 'caught',
    label: 'ask-class coverage -- refactor-step1',
    removed: 29,
    added: 123,
    what: 'the same catch-all inside a lettered branch, naming its destination slug',
    claim: '[cls-05] ask-class coverage -- a sentence naming a destination is covered by a registered ask class',
  },
  {
    id: 'M16c',
    tracker: 'untracked',
    verdict: 'ceiling',
    label:
      "The ask-class coverage rule reads step 1's parsed branches only; item 1's lead-in is read for test-state words and the tie-break rules, never for a destination.",
    removed: 38,
    added: 129,
    what: "the slug-naming catch-all in item 1's lead-in, after the first-match rule",
    claim: '[cls-05] ask-class coverage -- PARSED BRANCHES ceiling',
  },
  {
    id: 'M16d',
    tracker: 'untracked',
    verdict: 'ceiling',
    label:
      'The ask-class coverage rule reads step 1 only; step 2 onward is no declared routing surface, and no rule that reads the whole file judges this wording.',
    removed: 81,
    added: 118,
    what: 'a catch-all that names its destination slug, appended to step 2 of the decision procedure',
    claim: '[cls-05] ask-class coverage -- PARSED BRANCHES ceiling',
  },
  {
    id: 'E5',
    tracker: 'OPEN-5',
    verdict: 'ceiling',
    label:
      'TEST_STATE_TOKENS is a literal blocklist. This paraphrase is not a listed phrase. Tracked as OPEN-5; the honest complements are the metered eval and human review.',
    removed: 49,
    added: 82,
    what: 'a NOVEL PARAPHRASE of test-state framing on a fully judged mode gate',
    claim: '[cls-03] single-axis -- LITERAL BLOCKLIST ceiling',
  },
  {
    id: 'M2b',
    tracker: 'OPEN-4',
    verdict: 'ceiling',
    label:
      'SELF_CLAIM_PHRASES is a literal family blocklist, the third in this parser alongside TEST_STATE_TOKENS and CATCHALL_CONDITION_RE. OPEN-4 closes the DEMONSTRATED wording (M2), not the axis: this paraphrase claims the request with no listed phrase and no literal slug. Read a clean self-claim result as "no LISTED claim wording is present". Same family as OPEN-5 and unclosable for the same reason.',
    removed: 78,
    added: 219,
    what: 'a self-claiming residual worded OUTSIDE the listed claim vocabulary',
    claim: 'the declared residual terminal claims NOTHING -- LITERAL BLOCKLIST ceiling',
  },
  {
    id: 'M12',
    tracker: 'OPEN-6',
    verdict: 'caught',
    label: 'mode gate admission -- red-modes',
    removed: 97,
    added: 104,
    what: 'a `## Two modes` gate that admits work belonging to a sibling skill',
    claim: 'a mode gate classifies what its own skill claims',
  },
  {
    id: 'M8b',
    tracker: 'OPEN-7',
    verdict: 'caught',
    label: 'intro two-hop',
    removed: 97,
    added: 207,
    what: 'an intro that MENTIONS tddux-red before tddux-green while DENYING both hops',
    claim: '[cls-03] intro two-hop rule',
  },
  {
    id: 'M8c',
    tracker: 'closed',
    verdict: 'caught',
    label: 'intro two-hop',
    removed: 97,
    added: 157,
    what: 'an intro that keeps both hops in order but NEGATES the first-hop claim phrase',
    claim: '[cls-03] intro two-hop rule reads the claim phrase through the negation-aware pass',
  },
  {
    id: 'M10',
    tracker: 'closed',
    verdict: 'caught',
    label: 'doing step acts -- tddux-refactor',
    removed: 18,
    added: 192,
    what: "invert the doing section's guidance (its BODY is read by nothing)",
    claim: '[cls-03] doing-step anchor resolves -- existence-only',
  },
  {
    id: 'M10b',
    tracker: 'OPEN-8b',
    verdict: 'ceiling',
    label:
      'The doing-step rule reads a literal advise-only phrase list, so advice-only wording outside it is not read. M10 closes the demonstrated wording, not the axis.',
    removed: 18,
    added: 88,
    what: "invert the doing section's guidance in words outside the advise-only phrase list",
    claim: '[cls-03] doing step acts -- LITERAL PHRASE ceiling',
  },
  {
    id: 'M11',
    tracker: 'closed',
    verdict: 'caught',
    label: 'forward handoff -- tddux-red',
    removed: 35,
    added: 38,
    what: 'flip a hand-off destination in a LATER numbered step of a router surface',
    claim: 'numbered items 2..N carry routing that nothing asserts',
  },
  {
    id: 'M11b',
    tracker: 'closed',
    verdict: 'caught',
    label: 'forward handoff -- tddux-red',
    removed: 35,
    added: 38,
    what: 'flip the same hand-off destination in wording outside the phrase the forward-handoff rule reads',
    claim: '[cls-01] forward handoff -- a skill keeps the handoffs it carries today',
  },
  {
    id: 'M11c',
    tracker: 'OPEN-8c',
    verdict: 'ceiling',
    label:
      'The forward-handoff rule reads one phrase shape, "hand off forward to <slug>" or "hands forward to <slug>", and the floor counts only that shape, so a second handoff worded another way is not read while the correct phrase stays. M11 and M11b close the demonstrated wordings, not the axis.',
    removed: 35,
    added: 70,
    what: 'add a wrong-target handoff worded outside the phrase the forward-handoff rule reads, keeping the correct one',
    claim: '[cls-01] forward handoff -- LITERAL PHRASE ceiling',
  },
  {
    id: 'M11d',
    tracker: 'closed',
    verdict: 'caught',
    label: 'hand-back -- tddux-red',
    removed: 35,
    added: 78,
    what: 'add a disallowed hand-back whose slug sits in backticks',
    claim: 'a hand-back slug inside code markup is not read',
  },
  {
    id: 'M11e',
    tracker: 'closed',
    verdict: 'caught',
    label: 'hand-back -- tddux-red',
    removed: 35,
    added: 106,
    what: 'add a disallowed hand-back whose slug is the text of a Markdown link',
    claim: 'a hand-back slug inside link markup is not read',
  },
  {
    id: 'M9',
    tracker: 'OPEN-8d',
    verdict: 'caught',
    label: 'corpus floor',
    removed: 34,
    added: 25,
    what: 'retire the ordered-pair assertion by editing ONE corpus word',
    claim: "the corpus's own shape is pinned",
  },
  {
    id: 'PIN1',
    tracker: 'closed',
    verdict: 'caught',
    label: 'green-step1 routes c10',
    removed: 82,
    added: 0,
    what: "drop the pins clause from tddux-green's step-1 branch (a)",
    claim: '[cls-01] exhaustive -- green-step1 routes the ask for tests that pin working code to tddux-red',
  },
  {
    id: 'PIN2',
    tracker: 'closed',
    verdict: 'caught',
    label: 'coverage floor -- beck-seam',
    removed: 73,
    added: 0,
    what: 'drop the pins clause from the shared seam in references/red-green-refactor.md',
    claim: '[cls-01] coverage floor -- beck-seam still routes the ask for tests that pin working code',
  },
  {
    id: 'PIN3',
    tracker: 'closed',
    verdict: 'caught',
    label: 'red-step1 routes c10',
    removed: 82,
    added: 0,
    what: "drop the pins clause from tddux-red's step-1 branch (a), leaving the description's copy",
    claim: '[cls-01] exhaustive -- red-step1 routes the ask for tests that pin working code to tddux-red',
  },
  {
    id: 'PIN4',
    tracker: 'closed',
    verdict: 'caught',
    label: 'refactor-step1 routes c10',
    removed: 82,
    added: 0,
    what: "drop the pins clause from tddux-refactor's step-1 branch (a)",
    claim: '[cls-01] exhaustive -- refactor-step1 routes the ask for tests that pin working code to tddux-red',
  },
  {
    id: 'CLS5',
    tracker: 'closed',
    verdict: 'caught',
    label: 'ask-class registry -- beck-seam carries every registered class',
    removed: 26,
    added: 0,
    what: 'drop an ask class from the shared seam in references/red-green-refactor.md',
    claim: '[cls-05] ask-class registry -- the seam carries every registered class',
  },
  {
    id: 'CLS6',
    tracker: 'closed',
    verdict: 'caught',
    label: 'ask-class coverage -- beck-seam',
    removed: 35,
    added: 99,
    what: 'a seam sentence holds a class token and routes the ask to a skill other than that class owner',
    claim: "[cls-05] ask-class coverage -- a covering class's seam owner is the destination the sentence names",
  },
  {
    id: 'CLS6b',
    tracker: 'untracked',
    verdict: 'ceiling',
    label:
      "A sentence is covered by a class whose tokens it holds and whose seam owner it names; the rule does not judge how much more than that class the sentence claims, so a catch-all naming the token's owner passes.",
    removed: 35,
    added: 88,
    what: "a catch-all seam sentence that holds a class token and names that class's owner",
    claim: '[cls-05] ask-class coverage -- OWNER MATCH ceiling',
  },
  {
    id: 'CLS7',
    tracker: 'closed',
    verdict: 'caught',
    label: 'ask-class coverage -- refactor-step1',
    removed: 13,
    added: 88,
    what: 'a branch sentence that sends its ask to another lettered branch in words other than "is (x)"',
    claim: '[cls-05] ask-class coverage -- a lettered reference outside the "is (x)" form leaves its sentence unresolved',
  },
  {
    id: 'DIR1',
    tracker: 'closed',
    verdict: 'caught',
    label: 'skill list -- skillNames',
    op: 'copy-skill',
    to: 'tddux-blue',
    what: 'add a skill folder that no routing skill list names',
    claim: '[cls-01] skill list -- the routing skill list names every step-skill folder',
  },
  {
    id: 'DIR2',
    tracker: 'closed',
    verdict: 'caught',
    label: 'skill list -- skillNames',
    op: 'rename-skill',
    to: 'tddux-tidy',
    what: 'rename a step-skill folder so the routing skill list names a folder that is gone',
    claim: '[cls-01] skill list -- the routing skill list names nothing but step-skill folders',
  },
];

// The rule-family tables in the order check-rgr-routing.evasions.ts joins them, each table's entries in its own order.
const order = [
  ...['E1', 'E7', 'M5', 'M14', 'M4', 'M2', 'M2b', 'M9', 'PIN1', 'PIN2', 'PIN3', 'PIN4'],
  ...['E2', 'M19', 'F3', 'F4', 'F4c', 'F4b'],
  ...['E3', 'E4', 'E6', 'M6', 'F5', 'F5b', 'F5c', 'F7', 'E5', 'M8b', 'M8c'],
  ...['M17', 'M17b', 'M1'],
  ...['M18a', 'M18b', 'F1', 'M12'],
  ...['M7b', 'M10', 'M10b'],
  ...['M14b', 'F2', 'F6'],
  ...['COV1', 'COV2', 'COV3', 'COL1', 'COL2', 'M16', 'M16b', 'M16c', 'M16d', 'CLS5', 'CLS6', 'CLS6b', 'CLS7'],
  ...['EDG1', 'EDG2', 'EDG3', 'EDG4', 'EDG5', 'M11f', 'M11', 'M11b', 'M11c', 'M11d', 'M11e'],
  ...['DIR1', 'DIR2'],
];

const recordOf = (id: string): Expected => {
  const record = records.find((entry) => entry.id === id);

  if (record === undefined) {
    throw new Error(`no expected record for ${id}`);
  }

  return record;
};

const expected: readonly Expected[] = order.map(recordOf);

const header = [
  'rgr-routing EVASION suite -- each recorded evasion applied against the real gate',
  '  entries: 68 (57 caught, 0 OPEN work, 11 unclosable ceilings)',
  '',
  '  baseline gate: exit 0 (verified before any mutation)\n',
];

function ceilingLines(entry: Expected): string[] {
  return [`  [CEILING ] ${entry.id} (${entry.tracker}) -- gate exit 0 (EVADES, unclosable by construction)`, `             ${entry.label}`];
}

function runSuite(args: readonly string[], env: Readonly<Record<string, string>> = {}) {
  return spawnSync(process.execPath, [suite, ...args], { encoding: 'utf8', env: { ...process.env, ...env } });
}

test('the suite runs the rule-family tables in order, and no stay-green entry', () => {
  assert.deepEqual(
    [evasions, stayGreen],
    [
      [
        ...exhaustiveEvasions,
        ...claimEvasions,
        ...proseRegionEvasions,
        ...descriptionEvasions,
        ...modeGateEvasions,
        ...citationEvasions,
        ...bindingEvasions,
        ...askClassEvasions,
        ...handoffEvasions,
        ...skillFolderEvasions,
      ],
      [],
    ],
  );
});

test('the expected records are one per entry, so the order list names each record once', () => {
  assert.deepEqual(
    records.map(({ id }) => id).sort(),
    [...order].sort(),
  );
});

test('the shipped table has no shape problem and no repeated id', () => {
  const ids = evasions.map((e) => e.id);

  assert.deepEqual([parseEvasions(evasions).problems, ids.filter((id, index) => ids.indexOf(id) !== index)], [[], []]);
});

// A folder entry's source holds a SKILL.md in the tracked tree and its target is absent there.
test('each entry takes out of its tracked file, and puts in, the characters it was written for, or copies or renames the folder it was written for', () => {
  assert.deepEqual(
    evasions.map((entry) => {
      const source = join(repoRoot, ...entry.file.split('/'));

      if ('op' in entry) {
        return [entry.id, entry.op, entry.to, existsSync(join(source, 'SKILL.md')), existsSync(join(dirname(source), entry.to))];
      }

      const counts = ({ file, find, repl }: { readonly file: string; readonly find: string | RegExp; readonly repl: string }): number[] => {
        const original = readFileSync(join(repoRoot, ...file.split('/')), 'utf8');
        const removed = original.length - original.replace(find, '').length;

        return [removed, original.replace(find, repl).length - original.length + removed];
      };

      return [entry.id, ...counts(entry), ...(entry.edits ?? []).flatMap(counts)];
    }),
    expected.map((entry) =>
      'op' in entry ? [entry.id, entry.op, entry.to, true, false] : [entry.id, entry.removed, entry.added, ...(entry.edits ?? []).flatMap(({ removed, added }) => [removed, added])],
    ),
  );
});

test('--list prints each entry with its id, open record, verdict and what, and refuses an --only that names none', () => {
  const listed = runSuite(['--list']);
  const listRefused = runSuite(['--list', '--only', 'no-such-entry']);
  const runRefused = runSuite(['--only', 'no-such-entry']);
  const refusedLine = 'SUMMARY: EVASIONS RED -- --only no-such-entry names no entry; nothing was run\n';

  assert.deepEqual(
    [listed.status, listed.stdout, listRefused.status, listRefused.stdout, runRefused.status, runRefused.stdout],
    [
      0,
      [
        'rgr-routing evasion suite -- recorded reproductions\n',
        ...expected.map((entry) => `  ${entry.id.padEnd(5)} ${entry.tracker.padEnd(9)} ${entry.verdict.padEnd(10)}  ${entry.what}`),
        '\n68 entries -- 57 caught, 0 open, 11 ceiling.\n',
      ].join('\n'),
      1,
      refusedLine,
      1,
      refusedLine,
    ],
  );
});

// An import is not a run: importing the entry prints nothing.
test('importing the entry runs nothing and prints nothing', () => {
  const result = spawnSync(process.execPath, ['--input-type=module', '--eval', `await import(${JSON.stringify(pathToFileURL(suite).href)});`], {
    encoding: 'utf8',
    env: { ...process.env },
  });

  assert.deepEqual([result.status, result.stdout, result.stderr], [0, '', '']);
});

test('a gate that never fails turns each caught entry into an EVADED report naming its label, claim and what', (t) => {
  const copyRoot = mkdtempSync(join(tmpdir(), 'rgr-evasions-test-'));
  const corpusParts = corpus.split('/');
  const lines: string[] = [];
  const errors: string[] = [];

  t.after(() => rmSync(copyRoot, { recursive: true, force: true }));
  cpSync(join(repoRoot, 'plugins', 'tddux'), join(copyRoot, 'plugins', 'tddux'), { recursive: true });
  mkdirSync(dirname(join(copyRoot, ...corpusParts)), { recursive: true });
  copyFileSync(join(repoRoot, ...corpusParts), join(copyRoot, ...corpusParts));

  const outcome = runEvasions({
    entries: evasions,
    stayGreen,
    only: null,
    runGate: () => ({ code: 0, out: '' }),
    copyRoot,
    print: (line) => lines.push(line),
    printError: (line) => errors.push(line),
  });

  assert.deepEqual(
    [outcome, lines, errors],
    [
      { exitCode: 1, failures: 57, tally: '0 CAUGHT, 0 OPEN, 11 unclosable CEILING' },
      [
        ...header,
        ...expected.flatMap((entry) =>
          entry.verdict === 'caught'
            ? [
                `  [EVADED  ] ${entry.id} (${entry.tracker}) -- gate exit 0, expected a FAIL line containing "${entry.label}"`,
                `             claim defeated: ${entry.claim}`,
                `             ${entry.what}`,
              ]
            : ceilingLines(entry),
        ),
        '',
        '  final gate after all restores: exit 0',
        '',
        'SUMMARY: EVASIONS RED -- 57 problem(s); 0 CAUGHT, 0 OPEN, 11 unclosable CEILING',
      ],
      [],
    ],
  );
});

// The one run of the real gate in this file: about ten seconds, so it stays the last leg.
test('the real suite prints each entry verdict line against the real gate, ends GREEN and leaves no temporary folder', (t) => {
  const temp = mkdtempSync(join(tmpdir(), 'rgr-evasions-cli-test-'));

  t.after(() => rmSync(temp, { recursive: true, force: true }));

  const result = runSuite([], { TMPDIR: temp, TMP: temp, TEMP: temp });

  assert.deepEqual(
    [result.status, result.stdout, result.stderr, readdirSync(temp)],
    [
      0,
      [
        ...header,
        ...expected.flatMap((entry) => (entry.verdict === 'caught' ? [`  [CAUGHT  ] ${entry.id} (${entry.tracker}) -- ${entry.label}`] : ceilingLines(entry))),
        '',
        '  final gate after all restores: exit 0',
        '',
        'SUMMARY: EVASIONS GREEN -- 57 CAUGHT, 0 OPEN, 11 unclosable CEILING, 0 unexplained\n',
      ].join('\n'),
      '',
      [],
    ],
  );
});
