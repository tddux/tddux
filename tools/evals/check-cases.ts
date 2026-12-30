// Case lint, the last step of `npm run check`: every suite and case under evals/tddux and
// evals/tddux-apply reads the way the harness and the `claude plugin eval` loader read it, every grader definition
// has a fixture showing it can pass and can fail, every invoke twin matches its natural case, and every file under
// evals/ that git would commit is ASCII, names no email address but the public contact (a lockfile below
// evals/tddux-apply/lockfiles/ whose bytes the templates pin by one sha256 is upstream text and exempt from that one
// check), and no absolute path outside D:/tmp/.
// Repository-only; nothing here ships with the plugin.
//
//   node tools/evals/check-cases.ts      prints one line per problem and exits 1, or the OK line and exits 0
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { evalRepo, listSuites, readCaseYaml, readFrontmatter, readSuite, type Suite } from './cases.ts';
import { gradeRun, graderFieldsSchema, lacksMin, readGraders, readsOf, slimOnlyGrader, type Evidence, type GraderDef } from './grade.ts';
import { z } from 'zod';
import { errorMessage, exactObject, parseJson, readJson } from './guards.ts';
import { isMain } from './is-main.ts';
import { postRecordSchema } from './post-session.ts';
import { git } from './stage.ts';
import { templatesSchema } from './templates.ts';

// The prompt.md frontmatter keys the `claude plugin eval` loader accepts (measured 2026-11-25; an unknown key fails at
// load time), but for model and runs: the harness passes those per run, so a case may not set them.
const caseKeys = new Set([
  'schema_version',
  'name',
  'description',
  'tags',
  'plugins',
  'expected_outcome',
  'max_turns',
  'timeout_seconds',
  'allowed_tools',
  'disallowed_tools',
  'artifact_publish',
  'growthbook_overrides',
  'append_system_prompt',
  'env',
]);

export const publicContact = 'larsbrinknielsen@gmail.com';
export const emailShaped = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+[.][A-Za-z]{2,}/g;
const drivePath = /(?<![A-Za-z0-9])[A-Za-z]:[\\/][^\s"'`)]*/g;
const rootedPath = /(?<![\w.~:\\-])\/(?:home|Users|root|mnt|tmp|[A-Za-z])\//;

// The stable form of a grader definition: every field but the name and substance, which changes no verdict, keys
// sorted. An entry sorts by its "key,value" text, which orders the entries by key, since no field name is the start of
// another.
export function graderKey(def: GraderDef): string {
  const fields = Object.entries(def)
    .filter(([key]) => key !== 'name' && key !== 'substance')
    .sort();

  return JSON.stringify(Object.fromEntries(fields));
}

export interface LintReport {
  readonly problems: readonly string[];
  readonly suites: number;
  readonly cases: number;
  readonly graders: number;
  readonly fixtures: number;
}

interface LintCase {
  readonly suite: Suite;
  readonly name: string;
  readonly path: string;
  readonly body: string;
  readonly graders: readonly GraderDef[];
}

// A path relative to the repository, for problem lines; text that does not start with the repository stays as it is.
// Every path here is built from the repository path, which evalRepo gives with forward slashes.
function shown(repo: string, path: string): string {
  return path.startsWith(`${repo}/`) ? path.slice(repo.length + 1) : path;
}

// What a slim grader that reads raw/post.json needs: testPaths for the record at all, a testCommand for the re-run,
// and a held-out/ folder for the held-out run; without them the run would fail when it is graded.
function postStepProblems(repo: string, lintCase: LintCase, def: GraderDef): string[] {
  const where = shown(repo, lintCase.path);
  const { suite } = lintCase;
  const problems: string[] = [];
  const reads = readsOf(def);

  if (reads === 'test files' && suite.testPaths.length === 0) {
    problems.push(`${where}: grader ${def.name} reads test files, and suite ${suite.name} lists none in testPaths`);
  }

  if ((reads === 'test run' || reads === 'held-out run') && suite.testPaths.length === 0) {
    problems.push(`${where}: grader ${def.name} reads raw/post.json, and suite ${suite.name} lists no testPaths, so it writes none`);
  }

  if (reads === 'test run' && suite.testCommand === null) {
    problems.push(`${where}: grader ${def.name} reads the test re-run, and suite ${suite.name} sets no testCommand`);
  }

  if (reads === 'held-out run' && !existsSync(`${lintCase.path}/held-out`)) {
    problems.push(`${where}: grader ${def.name} runs the case's held-out files, and the case has no held-out/ folder`);
  }

  return problems;
}

function subfolders(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

const pinnedLockSchema = z.object({ lockfile: z.object({ sha256: z.string(), from: z.string() }) });

// The committed lockfiles below evals/tddux-apply/lockfiles/ whose bytes a template pins by sha256, each with every pin
// the templates give it: upstream text, so an email-shaped token in them is a package author's, not the maintainer's.
// The key is compared with git's normalized paths, so a `from` that climbs out with ../ never matches a file.
function pinnedLockfiles(repo: string): Map<string, ReadonlySet<string>> {
  const file = `${repo}/evals/tddux-apply/templates.json`;

  if (!existsSync(file)) {
    return new Map();
  }

  const pins = Object.values(readJson(file, templatesSchema.catch({}))).flatMap((recipe) => {
    const parsed = pinnedLockSchema.safeParse(recipe);

    return parsed.success && parsed.data.lockfile.from.startsWith('lockfiles/')
      ? [{ path: `evals/tddux-apply/${parsed.data.lockfile.from}`, sha256: parsed.data.lockfile.sha256 }]
      : [];
  });

  return new Map(
    pins.map(({ path }) => [path, new Set(pins.filter((pin) => pin.path === path).map((pin) => pin.sha256))] as const),
  );
}

function checkFiles(repo: string, problems: string[]): void {
  const listed = git(repo, ['ls-files', '-z', '--cached', '--others', '--exclude-standard', '--', 'evals'])
    .split('\0')
    .filter((file) => file !== '' && existsSync(`${repo}/${file}`));
  const pinned = pinnedLockfiles(repo);

  [...pinned]
    .filter(([, pins]) => pins.size > 1)
    .forEach(([path]) => {
      problems.push(`evals/tddux-apply/templates.json: templates pin ${path} with different sha256 values`);
    });

  for (const file of listed.sort()) {
    const bytes = readFileSync(`${repo}/${file}`);
    const pins = pinned.get(file);
    // A lockfile pinned two ways has no single upstream text, so it gets no exemption.
    const upstream = pins?.size === 1 && pins.has(createHash('sha256').update(bytes).digest('hex'));

    // latin1 maps each byte to one character, so a byte above 0x7f shows as one.
    bytes
      .toString('latin1')
      .split('\n')
      .forEach((line, index) => {
        const where = `${file}:${String(index + 1)}`;

        if (/[^\x00-\x7f]/.test(line)) {
          problems.push(`${where}: non-ASCII byte`);
        }

        if (!upstream && [...line.matchAll(emailShaped)].some(([token]) => token !== publicContact)) {
          problems.push(`${where}: an email-shaped token other than the public contact`);
        }

        const outside = [...line.matchAll(drivePath)].some(
          ([path]) => !/^d:\/tmp\//i.test(path.replace(/[\\/]+/g, '/')),
        );

        if (outside || rootedPath.test(line)) {
          problems.push(`${where}: absolute path outside D:/tmp/`);
        }
      });
  }
}

function readCase(repo: string, suite: Suite, name: string, problems: string[]): LintCase | null {
  const path = `${suite.dir}/${name}`;
  const where = shown(repo, path);

  if (!name.startsWith(`${suite.name}-`) || !/^[a-z0-9][a-z0-9-]*$/.test(name)) {
    problems.push(`${where}: case ${name} must start with ${suite.name}- and use only a-z, 0-9 and -`);
  }

  if (!existsSync(`${path}/prompt.md`)) {
    problems.push(`${where}: case folder has no prompt.md`);

    return null;
  }

  let body = '';

  try {
    const { data, body: text } = readFrontmatter(readFileSync(`${path}/prompt.md`, 'utf8'));
    body = text;

    for (const key of Object.keys(data).filter((key) => !caseKeys.has(key))) {
      problems.push(`${where}/prompt.md: frontmatter key ${key} is not one the harness lets a case set`);
    }

    const { tags } = data;

    if (tags !== undefined && !Array.isArray(tags)) {
      problems.push(`${where}/prompt.md: tags must be a list`);
    }
  } catch (error) {
    problems.push(`${where}/prompt.md: ${errorMessage(error)}`);
  }

  let script: string | null = null;

  if (existsSync(`${path}/case.yaml`)) {
    try {
      script = readCaseYaml(readFileSync(`${path}/case.yaml`, 'utf8')).scaffoldScript;

      if (script !== null && (!/^[A-Za-z0-9._-]+$/.test(script) || !existsSync(`${path}/${script}`))) {
        problems.push(`${where}: scaffold_script ${script} is missing from the case folder`);
      }
    } catch (error) {
      problems.push(`${where}/case.yaml: ${errorMessage(error)}`);
    }
  }

  if (suite.backend === 'slim' && suite.target === null && script === null) {
    problems.push(`${where}: suite ${suite.name} has no target, so the case needs a scaffold_script to build its folder`);
  }

  let graders: GraderDef[] = [];

  try {
    graders = readGraders(path);
  } catch (error) {
    problems.push(shown(repo, errorMessage(error)));
  }

  return { suite, name, path, body, graders };
}

function templateNames(repo: string): Set<string> {
  const file = `${repo}/evals/tddux-apply/templates.json`;
  return new Set(Object.keys(existsSync(file) ? readJson(file, templatesSchema.catch({})) : {}));
}

function readSuites(repo: string, problems: string[]): Suite[] {
  const templates = templateNames(repo);

  return listSuites(repo).flatMap((dir) => {
    try {
      const suite = readSuite(dir);

      // A slim suite with no target builds each run folder from its case's scaffold script alone (checked per case);
      // readSuite refuses a target on any other backend.
      if (suite.target !== null && !templates.has(suite.target)) {
        problems.push(`${shown(repo, suite.dir)}: target ${String(suite.target)} is not in templates.json`);
      }

      return [suite];
    } catch (error) {
      problems.push(shown(repo, errorMessage(error)));

      return [];
    }
  });
}

// Whether a tool_used Skill grader's input_match accepts a call of the skill, plain or plugin-qualified; fired and
// quiet graders both count, since an explicit invoke decides them. A Skill grader with no input_match counts every
// skill, so it names none: (?!) matches nothing. Only a tool_used grader has a tool.
function namesSkill(def: GraderDef, skill: string): boolean {
  if (def.tool !== 'Skill') {
    return false;
  }

  const match = new RegExp(def.inputMatch ?? '(?!)');

  return match.test(JSON.stringify({ skill })) || match.test(JSON.stringify({ skill: `tddux:${skill}` }));
}

// Both sides come from readGraders in name order, and filtering keeps that order.
function graderSet(defs: readonly GraderDef[]): string {
  return JSON.stringify(defs.map((def) => [def.name, graderKey(def)]));
}

// A plugin-eval suite names its substance graders, since the CLI's graders carry no substance key; each name must be a
// grader some case of the suite has, or the substance score would leave it out unnoticed.
function checkSubstance(repo: string, suites: readonly Suite[], cases: readonly LintCase[], problems: string[]): void {
  for (const suite of suites) {
    const names = new Set(cases.filter((lintCase) => lintCase.suite === suite).flatMap(({ graders }) => graders.map(({ name }) => name)));

    for (const name of suite.substance.filter((listed) => !names.has(listed))) {
      problems.push(`${shown(repo, suite.dir)}: substance names grader ${name}, which no case of suite ${suite.name} has`);
    }
  }
}

function checkTwins(repo: string, suites: readonly Suite[], cases: readonly LintCase[], problems: string[]): void {
  for (const suite of suites.filter((candidate) => candidate.invokeTwin !== null)) {
    const twin = suites.find((candidate) => candidate.name === suite.invokeTwin);
    const where = shown(repo, suite.dir);

    if (twin === undefined || suite.skill === null || twin.skill !== suite.skill) {
      problems.push(`${where}: invokeTwin ${String(suite.invokeTwin)} must be a suite with the same skill, and skill must be set`);
      continue;
    }

    const skill = suite.skill;
    const naturals = cases.filter((lintCase) => lintCase.suite === suite);
    const twins = cases.filter((lintCase) => lintCase.suite === twin);
    const twinNameOf = (natural: LintCase): string => `${twin.name}-${natural.name.slice(suite.name.length + 1)}`;

    for (const natural of naturals) {
      const twinName = twinNameOf(natural);
      const match = twins.find((lintCase) => lintCase.name === twinName);

      if (match === undefined) {
        problems.push(`${shown(repo, natural.path)}: ${natural.name} has no twin ${twinName} in ${twin.name}`);
        continue;
      }

      if (match.body !== `/tddux:${skill} ${natural.body}`) {
        problems.push(`${shown(repo, match.path)}: prompt must be "/tddux:${skill} " followed by the ${natural.name} prompt`);
      }

      if (graderSet(match.graders) !== graderSet(natural.graders.filter((def) => !namesSkill(def, skill)))) {
        problems.push(
          `${shown(repo, match.path)}: graders must be the ${natural.name} graders minus its ${skill} Skill graders`,
        );
      }
    }

    const twinNames = new Set(naturals.map(twinNameOf));

    for (const extra of twins.filter((lintCase) => !twinNames.has(lintCase.name))) {
      problems.push(`${shown(repo, extra.path)}: twin case has no natural case in ${suite.name}`);
    }
  }
}

// A fixture's grader is a GraderDef without its name, read by readGrader's own schema.
const fixtureGraderSchema = graderFieldsSchema.transform((grader): GraderDef => ({
  // Stryker disable next-line StringLiteral: graderKey leaves the name out, and checkFixtures reads only passed from the verdict that carries it
  name: 'fixture',
  ...grader,
}));

const fixtureEvidenceSchema = z
  .object({
    // A denied call is an attempt that took no effect, as a permission refusal in a slim transcript.
    toolCalls: z.array(z.object({ name: z.string(), input: z.unknown().optional(), denied: z.boolean().default(false) })),
    lastMessage: z.string(),
    trace: z.string().default(''),
    post: postRecordSchema.optional(),
  })
  .transform(({ toolCalls, lastMessage, trace, post }): Evidence => {
    const attempts = toolCalls.map(({ name, input, denied }, index) => ({
      id: String(index),
      name,
      input: input ?? null,
      // Stryker disable next-line BooleanLiteral: gradeRun counts a call by its name and input only, so isError changes no verdict
      isError: false,
      denied,
      exitCode: null,
    }));

    return {
      ...(post === undefined ? {} : { post }),
      calls: attempts.filter(({ denied }) => !denied),
      attempts,
      lastMessage,
      trace,
    };
  });

// A grader fixture under evals/fixtures/graders.
const fixtureSchema = exactObject({ grader: fixtureGraderSchema, pass: fixtureEvidenceSchema, fail: fixtureEvidenceSchema });

// The fixture, or null with its problem pushed; the problem starts with where, so it names the file once.
function readFixture(file: string, where: string, problems: string[]): z.infer<typeof fixtureSchema> | null {
  try {
    return parseJson(readFileSync(file, 'utf8'), fixtureSchema, where);
  } catch (error) {
    problems.push(errorMessage(error));

    return null;
  }
}

// Grades each fixture's pass and fail evidence and gives back the grader keys the fixtures cover and the fixture count.
function checkFixtures(repo: string, problems: string[]): { readonly covered: Set<string>; readonly count: number } {
  const dir = `${repo}/evals/fixtures/graders`;
  const covered = new Set<string>();
  const files = existsSync(dir) ? readdirSync(dir).filter((name) => name.endsWith('.json')).sort() : [];

  for (const name of files) {
    const where = `evals/fixtures/graders/${name}`;
    const fixture = readFixture(`${dir}/${name}`, where, problems);

    if (fixture === null) {
      continue;
    }

    try {
      const def = fixture.grader;
      const key = graderKey(def);

      if (covered.has(key)) {
        problems.push(`${where}: a second fixture for one grader definition`);
      }

      covered.add(key);
      const [pass] = gradeRun([def], fixture.pass);
      const [fail] = gradeRun([def], fixture.fail);

      if (pass?.passed !== true) {
        problems.push(`${where}: the pass evidence fails the grader`);
      }

      if (fail?.passed !== false) {
        problems.push(`${where}: the fail evidence passes the grader`);
      }
    } catch (error) {
      problems.push(`${where}: ${errorMessage(error)}`);
    }
  }

  return { covered, count: files.length };
}

export function lintCases(repo: string): LintReport {
  const problems: string[] = [];
  const suites = readSuites(repo, problems);
  const cases: LintCase[] = [];
  const owners = new Map<string, string>();

  for (const suite of suites) {
    for (const name of subfolders(suite.dir)) {
      const lintCase = readCase(repo, suite, name, problems);

      if (lintCase === null) {
        continue;
      }

      const owner = owners.get(name);

      if (owner !== undefined) {
        problems.push(`${shown(repo, lintCase.path)}: case ${name} is in two suites (${owner}, ${suite.name})`);
      }

      owners.set(name, suite.name);
      cases.push(lintCase);
    }
  }

  checkTwins(repo, suites, cases, problems);
  checkSubstance(repo, suites, cases, problems);
  const { covered, count: fixtures } = checkFixtures(repo, problems);
  const used = new Map<string, string>();

  for (const lintCase of cases) {
    for (const def of lintCase.graders) {
      const key = graderKey(def);

      if (lintCase.suite.backend !== 'slim' && def.tool?.includes('|') === true) {
        problems.push(
          `${shown(repo, lintCase.path)}: grader ${def.name} names tools ${def.tool}, which only a slim suite can grade`,
        );
      }

      if (lintCase.suite.backend !== 'plugin-eval' && def.target === 'trace') {
        problems.push(
          `${shown(repo, lintCase.path)}: grader ${def.name} targets the trace, which only a plugin-eval suite can grade`,
        );
      }

      if (lacksMin(def)) {
        problems.push(`${shown(repo, lintCase.path)}: grader ${def.name} states no min above 0, the count of tests that must pass`);
      }

      // A plugin-eval run has no post-session step, so the CLI could never grade these.
      if (lintCase.suite.backend !== 'slim' && slimOnlyGrader(def)) {
        const what = def.attempts ? 'counts denied attempts' : `is ${def.type}`;
        problems.push(`${shown(repo, lintCase.path)}: grader ${def.name} ${what}, which only a slim suite can grade`);
      }

      if (lintCase.suite.backend === 'slim') {
        problems.push(...postStepProblems(repo, lintCase, def));
      }

      if (!used.has(key)) {
        used.set(key, `${shown(repo, lintCase.path)}/graders/${def.name}.md`);
      }
    }
  }

  for (const [key, where] of used) {
    if (!covered.has(key)) {
      problems.push(`${where}: grader ${where.slice(where.lastIndexOf('/') + 1, -3)} has no fixture in evals/fixtures/graders: ${key}`);
    }
  }

  checkFiles(repo, problems);

  return { problems, suites: suites.length, cases: cases.length, graders: used.size, fixtures };
}

if (isMain(import.meta.main, import.meta.filename)) {
  const report = lintCases(evalRepo(process.env));

  if (report.problems.length > 0) {
    for (const problem of report.problems) {
      console.log(problem);
    }

    process.exitCode = 1;
  } else {
    console.log(
      `check-cases: OK - ${String(report.suites)} suites, ${String(report.cases)} cases, ${String(report.graders)} grader definitions, ${String(report.fixtures)} fixtures`,
    );
  }
}
