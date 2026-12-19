// Eval suites and cases: `evals/tddux/<suite>/` (claude plugin eval) and `evals/tddux-apply/<suite>/` (slim
// claude -p), each with a suite.json and one folder per case holding prompt.md. Repository-only; nothing here ships
// with the plugin.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import { z } from 'zod';
import { assertName, errorMessage, exactObject, nameSchema, parseJson, readJson } from './guards.ts';

export type FrontmatterValue = string | number | boolean | string[];

export interface Frontmatter {
  readonly data: Record<string, FrontmatterValue>;
  readonly body: string;
}

function unquote(raw: string, line: string): string {
  if (raw.startsWith("'")) {
    if (!/^'(?:[^']|'')*'$/.test(raw)) {
      throw new Error(`frontmatter line ${JSON.stringify(line)} has an unclosed single quote`);
    }

    return raw.slice(1, -1).replaceAll("''", "'");
  }

  if (raw.startsWith('"')) {
    try {
      return parseJson(raw, z.string(), line);
    } catch {
      // falls through to the error below
    }

    throw new Error(`frontmatter line ${JSON.stringify(line)} has a double-quoted value the harness cannot read`);
  }

  if (raw === '' || /^[[\]{}&*!|>%@`#,-]/.test(raw) || raw.includes(' #') || raw.includes(': ')) {
    throw new Error(`frontmatter line ${JSON.stringify(line)} is YAML the harness cannot read`);
  }

  return raw;
}

function scalar(raw: string, line: string): string | number | boolean {
  if (/^-?\d+$/.test(raw)) {
    return Number(raw);
  }

  if (raw === 'true' || raw === 'false') {
    return raw === 'true';
  }

  return unquote(raw, line);
}

function flowList(raw: string, line: string): string[] {
  const inner = raw.slice(1, -1).trim();

  if (inner === '') {
    return [];
  }

  return inner.split(',').map((item) => unquote(item.trim(), line));
}

// A case the harness cannot read fails loudly instead of running with a field silently dropped.
export function readFrontmatter(text: string): Frontmatter {
  const lines = text.replaceAll('\r\n', '\n').split('\n');

  if (lines[0] !== '---') {
    return { data: {}, body: text };
  }

  const end = lines.indexOf('---', 1);

  if (end === -1) {
    throw new Error('frontmatter has no closing --- line');
  }

  const data: Record<string, FrontmatterValue> = {};

  for (const line of lines.slice(1, end)) {
    if (line.trim() === '') {
      continue;
    }

    const match = /^([A-Za-z_][A-Za-z0-9_]*):(?: (.*))?$/.exec(line);

    if (match === null || match[1] === undefined) {
      throw new Error(`frontmatter line ${JSON.stringify(line)} is not a key: value line`);
    }

    const raw = (match[2] ?? '').trim();
    data[match[1]] = raw.startsWith('[') && raw.endsWith(']') ? flowList(raw, line) : scalar(raw, line);
  }

  return { data, body: lines.slice(end + 1).join('\n').replace(/^\n+/, '') };
}

export interface CaseYaml {
  readonly schemaVersion: string | null;
  readonly name: string | null;
  readonly tags: readonly string[];
  readonly scaffoldScript: string | null;
}

// The case.yaml subset the harness runs: schema_version, name, tags as a flow list, and a context block holding only
// scaffold_script. Anything else fails, naming the line, so no field is silently dropped.
export function readCaseYaml(text: string): CaseYaml {
  const lines = text.replaceAll('\r\n', '\n').split('\n');
  const values = new Map<string, string | number | boolean | string[]>();
  let inContext = false;

  lines.forEach((line, index) => {
    if (line.trim() === '') {
      return;
    }

    const top = /^(schema_version|name|tags|context):(?: (.*))?$/.exec(line);
    const nested = /^ {2}(scaffold_script): (.+)$/.exec(line);

    if (top?.[1] === 'context' && (top[2] ?? '').trim() === '') {
      inContext = true;
    } else if (top?.[1] !== undefined && top[1] !== 'context' && !values.has(top[1])) {
      inContext = false;
      const raw = (top[2] ?? '').trim();
      values.set(top[1], raw.startsWith('[') && raw.endsWith(']') ? flowList(raw, line) : scalar(raw, line));
    } else if (inContext && nested?.[2] !== undefined && !values.has('scaffold_script')) {
      values.set('scaffold_script', scalar(nested[2].trim(), line));
    } else {
      throw new Error(`case.yaml line ${String(index + 1)} ${JSON.stringify(line)} is not a field the harness reads`);
    }
  });

  const stringField = (key: string): string | null => {
    const value = values.get(key);

    if (value !== undefined && typeof value !== 'string') {
      throw new Error(`case.yaml ${key} must be a string`);
    }

    return value ?? null;
  };
  const tags = values.get('tags') ?? [];

  if (!Array.isArray(tags)) {
    throw new Error('case.yaml tags must be a flow list');
  }

  return {
    schemaVersion: stringField('schema_version'),
    name: stringField('name'),
    tags,
    scaffoldScript: stringField('scaffold_script'),
  };
}

export type Backend = 'plugin-eval' | 'slim';
export type Ablation = 'none' | 'with-without';

export interface Suite {
  readonly name: string;
  readonly dir: string;
  readonly backend: Backend;
  readonly ablation: Ablation;
  readonly allowTools: readonly string[];
  readonly scaffold: boolean;
  readonly heavy: boolean;
  readonly allow: string | null;
  readonly timeoutMinutes: number;
  readonly invokeTwin: string | null;
  // A slim suite's template name in evals/tddux-apply/templates.json; its runs start in a copy of that template.
  readonly target: string | null;
  // The tddux skill the suite measures (its invoke twin prompts `/tddux:<skill>`), or null for a suite of no one skill.
  readonly skill: string | null;
  // Repository-relative test files of a slim suite's run folder; an entry ending in / names every file below it.
  readonly testPaths: readonly string[];
  // The command the post step re-runs after a slim session: `npx vitest run` with optional arguments, never the
  // reporter or output file the post step sets itself, or null.
  readonly testCommand: string | null;
  // Slim only: the rules run-slim's --deny refuses, one space-separated string, or null.
  readonly deny: string | null;
  // Plugin-eval only: the graders that measure what the step did; a slim grader marks itself with substance: true.
  readonly substance: readonly string[];
}

// A path inside a folder: plain segments only, so no root, drive or `..` can lead out of it.
export function isPlainRelativePath(path: string): boolean {
  return path.split('/').every((part) => /^[A-Za-z0-9._-]+$/.test(part) && part !== '.' && part !== '..');
}

const wrongValue = { error: 'has the wrong type or value' };
const toolNames = { error: 'must be a list of tool names' };
const plainPath = { error: 'must be a relative path of plain segments' };
const testPathSchema = z.string(plainPath).refine((path) => isPlainRelativePath(path.endsWith('/') ? path.slice(0, -1) : path), plainPath);
const modelledCommand = {
  error: 'must be "npx vitest run" with optional arguments other than --reporter and --outputFile, which the post step sets, the only command the harness models',
};

// suite.json; a target needs the slim backend.
export const suiteSchema = exactObject({
  backend: z.enum(['plugin-eval', 'slim'], { error: 'must be plugin-eval or slim' }),
  ablation: z.enum(['none', 'with-without'], { error: 'must be none or with-without' }).default('none'),
  allowTools: z.array(z.string(toolNames), toolNames).default([]),
  scaffold: z.boolean(wrongValue).default(false),
  heavy: z.boolean(wrongValue).default(false),
  allow: z.string(wrongValue).nullable().default(null),
  timeoutMinutes: z.number(wrongValue).positive(wrongValue).default(15),
  invokeTwin: z.string(wrongValue).nullable().default(null),
  target: nameSchema('template').nullable().default(null),
  skill: nameSchema('skill').nullable().default(null),
  testPaths: z.array(testPathSchema, { error: 'must be a list of relative paths of plain segments' }).default([]),
  testCommand: z.string(modelledCommand).regex(/^npx vitest run(?: (?!--reporter|--outputFile|--output-file)\S+)*$/, modelledCommand).nullable().default(null),
  deny: z.string(wrongValue).nullable().default(null),
  substance: z.array(nameSchema('grader'), { error: 'must be a list of grader names' }).default([]),
})
  .refine(({ backend, target }) => target === null || backend === 'slim', { path: ['target'], error: 'has the wrong type or value' })
  .superRefine((suite, ctx) => {
    const slimOnly = { testPaths: suite.testPaths.length > 0, testCommand: suite.testCommand !== null, deny: suite.deny !== null };

    for (const [key, set] of Object.entries(slimOnly)) {
      if (set && suite.backend !== 'slim') {
        ctx.addIssue({ code: 'custom', path: [key], message: 'applies only to a slim suite' });
      }
    }

    if (suite.substance.length > 0 && suite.backend === 'slim') {
      ctx.addIssue({ code: 'custom', path: ['substance'], message: 'applies only to a plugin-eval suite; a slim grader says substance: true itself' });
    }
  });

export function readSuite(dir: string): Suite {
  return {
    name: assertName('suite', basename(dir)),
    dir,
    ...readJson(`${dir}/suite.json`, suiteSchema),
  };
}

// _TDDUX_INTERNAL_EVAL_REPO lets a test point the harness at a temp repository; unset, it is this repository's root.
export function evalRepo(env: NodeJS.ProcessEnv): string {
  return resolve(env['_TDDUX_INTERNAL_EVAL_REPO'] ?? resolve(import.meta.dirname, '..', '..')).replaceAll('\\', '/');
}

// Every file under a repository folder, as sorted repository-relative paths; none when it is absent. A link is never
// followed, so the walk stays inside the folder.
export function treeFiles(repo: string, tree: string): string[] {
  if (!existsSync(`${repo}/${tree}`)) {
    return [];
  }

  return readdirSync(`${repo}/${tree}`, { withFileTypes: true })
    .flatMap((entry) => {
      const path = `${tree}/${entry.name}`;

      // A link's entry is neither a directory nor a file, so it is skipped.
      return entry.isDirectory() ? treeFiles(repo, path) : entry.isFile() ? [path] : [];
    })
    .sort();
}

export function evalsRoots(repo: string): string[] {
  return [`${repo}/evals/tddux`, `${repo}/evals/tddux-apply`];
}

// The folders holding a suite.json under each evals root that exists, roots in evalsRoots order, names sorted.
export function listSuites(repo: string): string[] {
  return evalsRoots(repo)
    .filter((root) => existsSync(root))
    .flatMap((root) => {
      // Stryker disable next-line MethodExpression: on Linux Node.js lists a folder through libuv's scandir, which sorts the names (folders made out of name order still came back sorted in CI), and NTFS lists them in name order, so the sort changes nothing a test can see
      const names = readdirSync(root).sort();

      return names.map((name) => `${root}/${name}`).filter((dir) => existsSync(`${dir}/suite.json`));
    });
}

export function findSuite(roots: readonly string[], name: string): Suite {
  const found = roots.map((root) => `${root}/${assertName('suite', name)}`).filter((dir) => existsSync(`${dir}/suite.json`));

  if (found.length !== 1) {
    throw new Error(`suite ${name}: expected one folder with a suite.json under ${roots.join(', ')}, found ${String(found.length)}`);
  }

  return readSuite(String(found[0]));
}

export interface CaseInfo {
  readonly name: string;
  readonly dir: string;
  readonly tags: readonly string[];
  readonly body: string;
}

export function listCases(suite: Suite): CaseInfo[] {
  return readdirSync(suite.dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(`${suite.dir}/${entry.name}/prompt.md`))
    .map((entry) => entry.name)
    .sort()
    .map((name) => {
      if (!name.startsWith(`${suite.name}-`)) {
        throw new Error(`case ${name} in suite ${suite.name} must start with ${suite.name}-`);
      }

      const dir = `${suite.dir}/${assertName('case', name)}`;
      const file = `${dir}/prompt.md`;
      let frontmatter: Frontmatter;

      try {
        frontmatter = readFrontmatter(readFileSync(file, 'utf8'));
      } catch (error) {
        throw new Error(`${file}: ${errorMessage(error)}`);
      }

      const { tags = [] } = frontmatter.data;

      if (!Array.isArray(tags)) {
        throw new Error(`${file}: tags must be a list`);
      }

      return { name, dir, tags, body: frontmatter.body };
    });
}
