// Variant check of the split spike (phase 29): each variant branch spike/v0.1.2-<arm> holds the skill folders of its
// arm, every description fits the skill listing, holds ASCII only and names every other skill of its arm, only
// tddux-tpp under tpp-consult-only sets user-invocable (to false), tpp-consult-only differs from green-consults-tpp by
// that one line, and no two arms, the baseline at HEAD included, share a plugin tree. Given a run set, it also checks
// each cell's arm and ref. Repository-only; nothing here ships with the plugin.
//
//   node tools/evals/variants.ts [run set dir]   prints one line per problem and exits 1, or the OK line and exits 0
import { evalRepo } from './cases.ts';
import { descriptionCap, frontmatterScalar, skillDescription } from './check-skills.ts';
import { arms, armSkills, type Arm } from './green-asks.ts';
import { isMain } from './is-main.ts';
import { readRunSet } from './run-set.ts';
import { git, gitIn, pluginDir, pluginTree } from './stage.ts';

// A ref's skills/<name>/SKILL.md files, keyed by that plugin-relative path.
export type SkillFiles = ReadonlyMap<string, string>;

export function variantProblems(arm: Arm, files: SkillFiles): string[] {
  const skills = armSkills[arm];
  const expected = skills.map(skillPath);

  return [
    ...skills.flatMap((skill) => {
      const path = skillPath(skill);
      const text = files.get(path);

      if (text === undefined) {
        return [`${path}: missing`];
      }

      return [
        ...skillProblems(text, skills.filter((other) => other !== skill)),
        ...fieldProblems(text, arm === 'tpp-consult-only' && skill === 'tddux-tpp'),
      ].map((problem) => `${path}: ${problem}`);
    }),
    ...[...files.keys()].filter((path) => !expected.includes(path)).map((path) => `${path}: not a skill of this arm`),
  ].map((problem) => `${arm}: ${problem}`);
}

function skillPath(skill: string): string {
  return `skills/${skill}/SKILL.md`;
}

// Only tddux-tpp under tpp-consult-only leaves the user command, and every skill stays loadable by the model.
function fieldProblems(text: string, consultOnly: boolean): string[] {
  const userInvocable = frontmatterScalar(text, 'user-invocable');
  const expected = consultOnly ? 'false' : null;

  return [
    ...(userInvocable === expected ? [] : [consultOnly ? 'user-invocable must be false' : 'user-invocable is set']),
    ...(frontmatterScalar(text, 'disable-model-invocation') === null ? [] : ['disable-model-invocation is set']),
  ];
}

function skillProblems(text: string, siblings: readonly string[]): string[] {
  const description = skillDescription(text);

  if (description === null) {
    return ['no description'];
  }

  return [
    ...(description.length > descriptionCap ? [`description is ${String(description.length)} chars (cap ${String(descriptionCap)})`] : []),
    // ASCII keeps characters equal to bytes, so the length above is the listing's count.
    ...(/[^\x00-\x7f]/.test(description) ? ['description holds a non-ASCII character'] : []),
    ...siblings.filter((sibling) => !namesSibling(description, sibling)).map((sibling) => `description does not name ${sibling}`),
  ];
}

// The name counts only where no letter, digit, `_` or `-` touches it, the idea of the closing quote in the skill-fired
// grader's pattern: tddux-green-done does not name tddux-green. Skill names are kebab-case, so the name needs no escaping.
export function namesSibling(description: string, name: string): boolean {
  return new RegExp(`(?<![\\w-])${name}(?![\\w-])`).test(description);
}

// tpp-consult-only is green-consults-tpp plus one `user-invocable: false` line in tddux-tpp's frontmatter. `changed`
// lists the plugin-relative paths that differ between the two refs.
export function pairingProblems(changed: readonly string[], green: string, consult: string): string[] {
  const tpp = skillPath('tddux-tpp');
  const lines = consult.split('\n');
  const at = lines.indexOf('user-invocable: false');
  // Stryker disable next-line EqualityOperator: at indexes the user-invocable line and the right side a --- line, so they are never equal
  const added = at > 0 && at < lines.indexOf('---', 1) && lines.filter((_line, index) => index !== at).join('\n') === green;

  return [
    ...changed.filter((path) => path !== tpp).map((path) => `${path} differs from green-consults-tpp`),
    ...(added ? [] : [`${tpp} must be green-consults-tpp's plus one "user-invocable: false" frontmatter line`]),
  ].map((problem) => `tpp-consult-only: ${problem}`);
}

// Reads the three variant branches and the baseline at HEAD from git, without staging anything.
export function refProblems(repo: string): string[] {
  const green = branchTip(repo, 'green-consults-tpp');
  const consult = branchTip(repo, 'tpp-consult-only');

  return [
    ...variantArms.flatMap((arm) => {
      const sha = branchTip(repo, arm);

      return sha === null ? [`${arm}: ${branchOf(arm)} names no commit`] : variantProblems(arm, skillFiles(repo, sha));
    }),
    ...(green !== null && consult !== null ? pairing(repo, green, consult) : []),
    ...sameTrees(repo),
  ];
}

// Each cell of the run set names an arm of the spike; a variant's ref is its branch tip and the baseline's plugin tree
// is HEAD's, which also shows plugins/ unchanged on the milestone branch. A run set may hold a subset of the arms.
export function runSetProblems(repo: string, dir: string): string[] {
  return readRunSet(dir).cells.flatMap((cell) => cellProblems(repo, cell.arm, cell.ref).map((problem) => `cell ${cell.arm}: ${problem}`));
}

function cellProblems(repo: string, name: string, ref: string | null): string[] {
  const arm = arms.find((known) => known === name);

  if (arm === undefined) {
    return ['not an arm of the split spike'];
  }

  if (arm === 'baseline') {
    if (ref === null) {
      return ['no ref'];
    }

    return pluginTree(repo, ref) === pluginTree(repo, 'HEAD') ? [] : ["plugin tree differs from HEAD's"];
  }

  const sha = branchTip(repo, arm);

  return ref === sha ? [] : [`ref ${String(ref)} is not the tip of ${branchOf(arm)} (${String(sha)})`];
}

// The baseline is HEAD; two arms on one plugin tree would measure the same thing twice.
function sameTrees(repo: string): string[] {
  const trees = arms.flatMap((arm) => {
    const sha = arm === 'baseline' ? git(repo, ['rev-parse', 'HEAD']) : branchTip(repo, arm);

    return sha === null ? [] : [{ arm, tree: pluginTree(repo, sha) }];
  });

  return trees.flatMap((one, index) =>
    trees.slice(index + 1).flatMap((other) => (one.tree === other.tree ? [`${one.arm} and ${other.arm} have the same plugin tree`] : [])),
  );
}

function pairing(repo: string, green: string, consult: string): string[] {
  const folder = pluginDir(repo, green);
  const tpp = (sha: string): string => gitIn(repo, ['show', `${sha}:${folder}/${skillPath('tddux-tpp')}`]).stdout;
  const changed = git(repo, ['diff', '--name-only', `--relative=${folder}`, green, consult]).split('\n').filter((path) => path !== '');

  return pairingProblems(changed, tpp(green), tpp(consult));
}

const variantArms = arms.filter((arm) => arm !== 'baseline');

function branchOf(arm: Arm): string {
  return `spike/v0.1.2-${arm}`;
}

function branchTip(repo: string, arm: Arm): string | null {
  const result = gitIn(repo, ['rev-parse', '--verify', '--quiet', `${branchOf(arm)}^{commit}`]);

  return result.status === 0 ? result.stdout.trim() : null;
}

// Every skills/<name>/SKILL.md of the commit's plugin, read from git. A folder without one, and the empty name that a
// skills folder with no subfolder lists, fail git show and are left out.
function skillFiles(repo: string, sha: string): SkillFiles {
  const skills = `${sha}:${pluginDir(repo, sha)}/skills`;

  return new Map(
    git(repo, ['ls-tree', '--name-only', '-d', skills])
      .split('\n')
      .flatMap((name) => {
        const shown = gitIn(repo, ['show', `${skills}/${name}/SKILL.md`]);

        return shown.status === 0 ? [[skillPath(name), shown.stdout] as const] : [];
      }),
  );
}

if (isMain(import.meta.main, import.meta.filename)) {
  const repo = evalRepo(process.env);
  const [runSetDir] = process.argv.slice(2);
  const problems = [...refProblems(repo), ...(runSetDir === undefined ? [] : runSetProblems(repo, runSetDir))];

  for (const problem of problems) {
    console.log(problem);
  }

  if (problems.length > 0) {
    process.exitCode = 1;
  } else {
    console.log('variants: 3 variant refs and the baseline OK');
  }
}
