// The step-skill folders under plugins/tddux/skills, the one exemption from that set, and the comparison that holds a
// closed skill list to the folders both ways. Repository-only; nothing here ships with the plugin.
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

// Folders under plugins/tddux/skills that are not step skills, each with the reason it is exempt.
export const stepSkillExemptions: ReadonlyMap<string, string> = new Map([
  ['tddux-coach', 'explains TDD and routes nowhere; held to ASCII by check-skills'],
]);

// The folder names under <root>/plugins/tddux/skills that hold a SKILL.md, sorted; none when the folder cannot be
// listed, so a comparison against them reports every list entry instead of passing.
export function skillFoldersIn(root: string): string[] {
  const skills = join(root, 'plugins', 'tddux', 'skills');

  try {
    // Stryker disable next-line MethodExpression: on Linux Node.js lists a folder through libuv's scandir, which sorts the names (folders made out of name order still came back sorted in CI), and NTFS lists them in name order, so the sort changes nothing a test can see
    return readdirSync(skills)
      .filter((name) => existsSync(join(skills, name, 'SKILL.md')))
      .sort();
  } catch {
    return [];
  }
}

const absentFrom = (names: readonly string[], set: ReadonlySet<string>): string[] => names.filter((name) => !set.has(name)).sort();

// The list's set against the folders minus the exempt ones: first each folder the list lacks, then each list entry
// that is no such folder, each group sorted, each naming the folders by `noun` (such as "step-skill folder"). Order in
// either input does not matter.
export function skillListFindings(
  listName: string,
  list: readonly string[],
  folders: readonly string[],
  exempt: Iterable<string>,
  noun: string,
): string[] {
  const skipped = new Set(exempt);
  const steps = new Set(folders.filter((name) => !skipped.has(name)));
  const listed = new Set(list);

  return [
    ...absentFrom([...steps], listed).map((name) => `${listName} lacks the ${noun} ${name}`),
    ...absentFrom(list, steps).map((name) => `${listName} names ${name}, which is not a ${noun}`),
  ];
}
