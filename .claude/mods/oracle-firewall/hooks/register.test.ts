import assert from 'node:assert/strict';
import { test } from 'node:test';

import { guardFailedText, refusalText } from './read-ban.ts';
import { droppedNotice, scrubFailedText, withheldText } from './scrub.ts';
import { withheldTypedText } from './typed-shell.ts';

interface Registration {
  readonly event: string;
  readonly matcher: unknown;
  readonly hook: unknown;
  readonly onFailure: unknown;
}

function call(value: unknown, ...args: readonly unknown[]): unknown {
  if (typeof value !== 'function') {
    throw new TypeError('not a function');
  }

  return Reflect.apply(value, undefined, args);
}

// Loaded by URL, so that the type-check of this file does not need the engine's types.
const hooksModule: unknown = await import(new URL('./register.ts', import.meta.url).href);

// The hooks in the order the module registers them, taken with a stand-in for the engine's `on`.
function registrations(): readonly Registration[] {
  const taken: Registration[] = [];

  if (typeof hooksModule !== 'object' || hooksModule === null || !('register' in hooksModule)) {
    throw new TypeError('register.ts exports no register');
  }

  call(hooksModule.register, (event: string, ...rest: readonly unknown[]) => {
    const [matcher] = rest.slice(0, -1);

    return { catch: (onFailure: unknown) => taken.push({ event, matcher, hook: rest.at(-1), onFailure }) };
  });

  return taken;
}

const agents = [
  { id: 'a1', type: 'oracle' },
  { id: 'a3', type: 'general-purpose' },
] as const;

interface Session {
  readonly event: unknown;
  readonly answer?: () => unknown;
  readonly listAgents?: () => unknown;
  readonly logFolder?: string;
  readonly write?: (path: string, text: string) => void;
}

// Runs one hook the way the engine does: what it returns, or its catch handler's answer when it throws.
async function run(
  index: number,
  { event, answer = () => 'ran', listAgents = () => agents, logFolder, write = () => {} }: Session,
) {
  const registration = registrations()[index];
  const calls = { listed: 0, next: 0 };
  const next = Object.defineProperty(
    async () => {
      calls.next += 1;

      return answer();
    },
    'called',
    { get: () => calls.next > 0 },
  );
  const engine = {
    agent: {
      list: async () => {
        calls.listed += 1;

        return listAgents();
      },
    },
    env: { get: async (name: string) => (name === 'ORACLE_FIREWALL_LOG_DIR' ? logFolder : undefined) },
    fs: { write: async (path: string, text: string) => write(path, text) },
  };

  try {
    return { returned: await call(registration?.hook, engine, event, next), calls };
  } catch {
    return { returned: await call(registration?.onFailure, engine, event, next), calls };
  }
}

const guard = 0;
const storeRead = { tool: 'Read', file_path: '.oracle/made-up/quokka.md' } as const;

test('the guard is asked about every call of every tool', () => {
  assert.equal(registrations()[guard]?.matcher, undefined);
});

test('the guard refuses the main loop a Read in the store and does not run it', async () => {
  const { returned, calls } = await run(guard, { event: storeRead });

  assert.deepEqual(returned, { deny: refusalText });
  assert.equal(calls.next, 0);
});

test("the guard passes the oracle agent's Read in the store on", async () => {
  const { returned } = await run(guard, { event: { ...storeRead, agentId: 'a1' } });

  assert.equal(returned, 'ran');
});

test('the guard refuses every agent when the agent list fails', async () => {
  const listAgents = () => {
    throw new Error('no list');
  };
  const { returned } = await run(guard, { event: { ...storeRead, agentId: 'a1' }, listAgents });

  assert.deepEqual(returned, { deny: refusalText });
});

test('a call that names no store passes without asking for the agent list', async () => {
  const { returned, calls } = await run(guard, { event: { tool: 'Read', file_path: 'a.ts', agentId: 'a3' } });

  assert.equal(returned, 'ran');
  assert.deepEqual(calls, { listed: 0, next: 1 });
});

// An event with a field that fails on its first read, which makes a hook's decision throw.
function failingOnce(event: object, field = 'tool', value = 'Read'): object {
  let reads = 0;

  return Object.defineProperty({ ...event }, field, {
    enumerable: true,
    get: () => {
      reads += 1;

      if (reads === 1) {
        throw new Error('broken');
      }

      return value;
    },
  });
}

test('a guard that fails refuses a call that names the store', async () => {
  const { returned, calls } = await run(guard, { event: failingOnce({ file_path: '.oracle/x' }) });

  assert.deepEqual(returned, { deny: guardFailedText });
  assert.equal(calls.next, 0);
});

test('a guard that fails passes a call that names no store on', async () => {
  const { returned } = await run(guard, { event: failingOnce({ file_path: 'a.ts' }) });

  assert.equal(returned, 'ran');
});

const scrub = 1;
const mentionGuard = 2;
const storeFile = '.oracle/made-up/quokka.md';
const storeMention = { mention: storeFile, path: `C:\\x\\${storeFile}` } as const;

test('a mention of a store file in a prompt of the main loop reads nothing and tells the model why', async () => {
  const { returned, calls } = await run(mentionGuard, { event: storeMention });

  assert.deepEqual(returned, { type: null, context: [refusalText] });
  assert.equal(calls.next, 0);
});

test('a mention of a store file in a brief to the oracle agent is read', async () => {
  const { returned } = await run(mentionGuard, { event: { ...storeMention, agentId: 'a1' } });

  assert.equal(returned, 'ran');
});

const partMentionRows = [
  { name: 'only its text', event: { mention: storeFile, path: 'C:\\x\\a.md' } },
  { name: 'only its path', event: { mention: 'a.md', path: `C:\\x\\${storeFile}` } },
] as const;

partMentionRows.forEach(({ name, event }) => {
  test(`a mention that names the store in ${name} is refused to a general-purpose agent`, async () => {
    const { returned } = await run(mentionGuard, { event: { ...event, agentId: 'a3' } });

    assert.deepEqual(returned, { type: null, context: [refusalText] });
  });
});

test('a mention that names no store is read without asking for the agent list', async () => {
  const { returned, calls } = await run(mentionGuard, { event: { mention: 'a.md', path: 'C:\\x\\a.md' } });

  assert.equal(returned, 'ran');
  assert.deepEqual(calls, { listed: 0, next: 1 });
});

test('the mention guard is asked about every mention', () => {
  const { event, matcher } = registrations()[mentionGuard] ?? {};

  assert.equal(event, 'prompt.mention');
  assert.equal(matcher, undefined);
});

test('a mention guard that fails passes a mention that names no store on', async () => {
  const { returned } = await run(mentionGuard, { event: failingOnce({ mention: 'a.md' }, 'path', 'C:\\x\\a.md') });

  assert.equal(returned, 'ran');
});

test('a mention guard that fails refuses a mention that names the store', async () => {
  const { returned, calls } = await run(mentionGuard, { event: failingOnce(storeMention, 'path', storeMention.path) });

  assert.deepEqual(returned, { type: null, context: [guardFailedText] });
  assert.equal(calls.next, 0);
});

const listingGuard = 3;
const storeListing = { type: 'directory', text: "ls 'C:\\x\\.oracle\\made-up'\nquokka.md" } as const;

test('the listing of a store folder that a prompt mentions is replaced by the refusal', async () => {
  const { returned, calls } = await run(listingGuard, { event: storeListing });

  assert.deepEqual(returned, { text: refusalText });
  assert.equal(calls.next, 0);
});

test('the listing of any other folder passes', async () => {
  const { returned } = await run(listingGuard, { event: { type: 'directory', text: "ls 'C:\\x\\src'\na.ts" } });

  assert.equal(returned, 'ran');
});

test('the listing guard is asked about folder listings only, since other attachments may mention the store', () => {
  const { event, matcher } = registrations()[listingGuard] ?? {};

  assert.equal(event, 'prompt.attachment');
  assert.deepEqual(matcher, { type: 'directory' });
});

test('a listing guard that fails replaces a listing that names the store', async () => {
  const { returned } = await run(listingGuard, { event: failingOnce(storeListing, 'text', storeListing.text) });

  assert.deepEqual(returned, { text: guardFailedText });
});

test('a listing guard that fails passes a listing that names no store on', async () => {
  const { returned } = await run(listingGuard, { event: failingOnce({ type: 'directory' }, 'text', 'ls src') });

  assert.equal(returned, 'ran');
});

const files = { durationMs: 1, truncated: false } as const;

test('the scrub is asked about searches and shells only', () => {
  assert.deepEqual(registrations()[scrub]?.matcher, { tool: ['Glob', 'Grep', 'Bash', 'PowerShell', 'Monitor'] });
});

const scrubRows = [
  {
    name: 'a Glob result loses its store paths',
    event: { tool: 'Glob', pattern: '**/*.md' },
    result: { ...files, filenames: ['a.md', storeFile], numFiles: 2 },
    expected: { result: { ...files, filenames: ['a.md'], numFiles: 1 }, context: [droppedNotice] },
  },
  {
    name: 'a Grep result loses its store lines',
    event: { tool: 'Grep', pattern: 'x' },
    result: { mode: 'content', filenames: [], numFiles: 0, content: `${storeFile}:1:x`, numLines: 1 },
    expected: { result: { mode: 'content', filenames: [], numFiles: 0, content: '', numLines: 0 }, context: [droppedNotice] },
  },
  {
    name: 'a Bash result with a store path is withheld',
    event: { tool: 'Bash', command: 'git status --ignored' },
    result: { stdout: storeFile, stderr: '', interrupted: false },
    expected: { deny: withheldText },
  },
  {
    name: 'a PowerShell result with a store path is withheld',
    event: { tool: 'PowerShell', command: 'dir -r' },
    result: { stdout: '', stderr: storeFile, interrupted: false },
    expected: { deny: withheldText },
  },
] as const;

scrubRows.forEach(({ name, event, result, expected }) => {
  test(name, async () => {
    const { returned, calls } = await run(scrub, { event, answer: () => ({ result, ref: 1 }) });

    assert.deepEqual(returned, expected);
    assert.equal(calls.next, 1);
  });
});

const untouchedRows = [
  {
    name: 'a Bash result with no store path',
    event: { tool: 'Bash', command: 'ls' },
    ran: { result: { stdout: 'a', stderr: '', interrupted: false } },
  },
  {
    name: 'the start of a Monitor',
    event: { tool: 'Monitor', command: 'tail -f a.log' },
    ran: { result: { taskId: 't', timeoutMs: 1 } },
  },
  {
    name: 'the result of a Glob that named the store itself',
    event: { tool: 'Glob', pattern: '.oracle/**', agentId: 'a1' },
    ran: { result: { ...files, filenames: [storeFile], numFiles: 1 } },
  },
] as const;

untouchedRows.forEach(({ name, event, ran }) => {
  test(`${name} comes back as the very object the engine gave`, async () => {
    const { returned } = await run(scrub, { event, answer: () => ran });

    assert.equal(returned, ran);
  });
});

test("the result of an oracle's Glob that finds store files comes back as the very object the engine gave", async () => {
  const ran = { result: { ...files, filenames: ['a.md', storeFile], numFiles: 2 } };
  const { returned } = await run(scrub, { event: { tool: 'Glob', pattern: '**', agentId: 'a1' }, answer: () => ran });

  assert.equal(returned, ran);
});

test("an oracle's Bash output that names the store is withheld, since the oracles read with Read and Glob", async () => {
  const answer = () => ({ result: { stdout: storeFile, stderr: '' } });
  const { returned } = await run(scrub, { event: { tool: 'Bash', command: 'ls', agentId: 'a1' }, answer });

  assert.deepEqual(returned, { deny: withheldText });
});

const lookupRows = [
  { name: 'a search with nothing to scrub', found: 'a.md', listed: 0 },
  { name: 'a scrubbed search, its log entry included,', found: storeFile, listed: 1 },
] as const;

lookupRows.forEach(({ name, found, listed }) => {
  test(`${name} costs ${listed} lookups of the caller`, async () => {
    const answer = () => ({ result: { ...files, filenames: [found], numFiles: 1 } });
    const { calls } = await run(scrub, { event: { tool: 'Glob', pattern: '*', agentId: 'a3' }, answer, logFolder: 'logs' });

    assert.equal(calls.listed, listed);
  });
});

test('a result the scrub cannot read is withheld', async () => {
  const { returned } = await run(scrub, { event: { tool: 'Glob', pattern: '*' }, answer: () => ({ result: {} }) });

  assert.deepEqual(returned, { deny: scrubFailedText });
});

test('a scrub that fails before the call ran passes the call on', async () => {
  const { returned, calls } = await run(scrub, { event: failingOnce({ pattern: '*' }) });

  assert.equal(returned, 'ran');
  assert.equal(calls.next, 1);
});

const storeGlob = { tool: 'Glob', pattern: '*' } as const;
const storeGlobRan = () => ({ result: { ...files, filenames: [storeFile], numFiles: 1 } });
const cleanGlobRan = () => ({ result: { ...files, filenames: ['a.md'], numFiles: 1 } });

const logRows = [
  {
    name: 'a refused call of the main loop',
    index: guard,
    session: { event: storeRead },
    record: { event: 'guard', tool: 'Read', loop: 'main', caller: 'main', verdict: 'refused', failed: false, namesStore: true },
  },
  {
    name: "an oracle's Read in the store",
    index: guard,
    session: { event: { ...storeRead, agentId: 'a1' } },
    record: { event: 'guard', tool: 'Read', loop: 'a1', caller: 'oracle', verdict: 'passed', failed: false, namesStore: true },
  },
  {
    name: 'a refused call of an agent the list does not name',
    index: guard,
    session: { event: { ...storeRead, agentId: 'a9' } },
    record: { event: 'guard', tool: 'Read', loop: 'a9', caller: 'unknown', verdict: 'refused', failed: false, namesStore: true },
  },
  {
    name: 'a call the guard failed on and refused',
    index: guard,
    session: { event: () => failingOnce({ file_path: storeFile }) },
    record: { event: 'guard', tool: 'Read', loop: 'main', caller: 'main', verdict: 'refused', failed: true, namesStore: true },
  },
  {
    name: 'a call the guard failed on and passed on',
    index: guard,
    session: { event: () => failingOnce({ file_path: 'a.ts' }) },
    record: { event: 'guard', tool: 'Read', loop: 'main', caller: 'main', verdict: 'passed', failed: true, namesStore: false },
  },
  {
    name: 'a scrubbed search',
    index: scrub,
    session: { event: { ...storeGlob, agentId: 'a3' }, answer: storeGlobRan },
    record: { event: 'scrub', tool: 'Glob', loop: 'a3', caller: 'general-purpose', verdict: 'scrubbed', failed: false, namesStore: false },
  },
  {
    name: 'a scrubbed search that another mod pointed at the store after the guard',
    index: scrub,
    session: { event: { ...storeGlob, path: '.oracle' }, answer: storeGlobRan },
    record: { event: 'scrub', tool: 'Glob', loop: 'main', caller: 'main', verdict: 'scrubbed', failed: false, namesStore: true },
  },
  {
    name: 'a withheld command output',
    index: scrub,
    session: { event: { tool: 'Bash', command: 'quokka' }, answer: () => ({ result: { stdout: storeFile, stderr: '' } }) },
    record: { event: 'scrub', tool: 'Bash', loop: 'main', caller: 'main', verdict: 'withheld', failed: false, namesStore: false },
  },
  {
    name: 'a result the scrub failed on',
    index: scrub,
    session: { event: storeGlob, answer: () => ({ result: {} }) },
    record: { event: 'scrub', tool: 'Glob', loop: 'main', caller: 'main', verdict: 'withheld', failed: true, namesStore: false },
  },
  {
    name: 'a call the scrub failed on before it ran',
    index: scrub,
    session: { event: () => failingOnce({ file_path: 'a.ts' }) },
    record: { event: 'scrub', tool: 'Read', loop: 'main', caller: 'main', verdict: 'passed', failed: true, namesStore: false },
  },
  {
    name: 'a refused mention',
    index: mentionGuard,
    session: { event: storeMention },
    record: { event: 'mention', tool: 'Read', loop: 'main', caller: 'main', verdict: 'refused', failed: false, namesStore: true },
  },
  {
    name: 'a mention its guard failed on',
    index: mentionGuard,
    session: { event: () => failingOnce(storeMention, 'path', storeMention.path) },
    record: { event: 'mention', tool: 'Read', loop: 'main', caller: 'main', verdict: 'refused', failed: true, namesStore: true },
  },
  {
    name: 'a replaced listing',
    index: listingGuard,
    session: { event: storeListing },
    record: { event: 'listing', tool: 'Glob', loop: 'main', caller: 'main', verdict: 'refused', failed: false, namesStore: true },
  },
  {
    name: 'a listing its guard failed on',
    index: listingGuard,
    session: { event: () => failingOnce(storeListing, 'text', storeListing.text) },
    record: { event: 'listing', tool: 'Glob', loop: 'main', caller: 'main', verdict: 'refused', failed: true, namesStore: true },
  },
] as const;

// Runs one hook with the log on and gives the files it wrote.
async function logged(index: number, { event, ...session }: Session) {
  const written: { readonly path: string; readonly text: string }[] = [];

  await run(index, {
    ...session,
    event: typeof event === 'function' ? call(event) : event,
    logFolder: 'logs',
    write: (path, text) => written.push({ path, text }),
  });

  return written;
}

logRows.forEach(({ name, index, session, record }) => {
  test(`the log says what was decided about ${name}, and nothing of the call's text`, async () => {
    const written = await logged(index, session);

    assert.equal(written.length, 1);

    const [{ path, text } = { path: '', text: '' }] = written;
    const { ts, seq, ...rest }: Record<string, unknown> = JSON.parse(text);

    assert.deepEqual(rest, record);
    assert.equal(path, `logs/${ts}-${String(seq).padStart(4, '0')}-${record.event}.json`);
    assert.doesNotMatch(text, /quokka|made-up|\.oracle/i);
  });
});

test('two decisions never share a log file, even within one millisecond', async () => {
  const written = [...(await logged(guard, { event: storeRead })), ...(await logged(guard, { event: storeRead }))];
  const numbers = written.map(({ path }) => path.split('-')[1]);

  assert.equal(new Set(numbers).size, 2);
});

const unloggedRows = [
  { name: 'a call that names no store', index: guard, session: { event: { tool: 'Read', file_path: 'a.ts' } } },
  { name: 'a search with nothing to scrub', index: scrub, session: { event: storeGlob, answer: cleanGlobRan } },
] as const;

unloggedRows.forEach(({ name, index, session }) => {
  test(`${name} writes no log`, async () => {
    assert.deepEqual(await logged(index, session), []);
  });
});

test('nothing is logged when the environment names no folder', async () => {
  const written: string[] = [];

  await run(guard, { event: storeRead, write: (path) => written.push(path) });

  assert.deepEqual(written, []);
});

test('a log that cannot be written changes no decision', async () => {
  const write = () => {
    throw new Error('disk full');
  };
  const { returned } = await run(guard, { event: storeRead, logFolder: 'logs', write });

  assert.deepEqual(returned, { deny: refusalText });
});

const shellRows = 4;

function row(text: string): object {
  return { door: 'command', uuid: 'u', message: { type: 'user', role: 'user', content: [{ type: 'text', text }] } };
}

// Hands rows to one registration, as a session does, and gives the text of each row as it was passed on.
async function keptTexts(events: readonly object[], write?: (text: string) => void): Promise<readonly unknown[]> {
  const registration = registrations()[shellRows];
  const env = { get: async () => (write === undefined ? undefined : 'logs') };
  const fs = { write: async (_path: string, text: string) => write?.(text) };
  const agent = { list: async () => agents };

  return events.reduce<Promise<readonly unknown[]>>(async (earlier, event) => {
    const kept = [...(await earlier)];
    const next = Object.assign(
      async (handed: { readonly message: { readonly content: readonly { readonly text: unknown }[] } }) => {
        next.called = true;
        kept.push(handed.message.content[0]?.text);
      },
      { called: false },
    );

    try {
      await call(registration?.hook, { agent, env, fs }, event, next);
    } catch {
      await call(registration?.onFailure, { agent, env, fs }, event, next);
    }

    return kept;
  }, Promise.resolve([]));
}

const plainInput = '<bash-input>cat notes.md</bash-input>';
const storeInput = `<bash-input>cat ${storeFile}</bash-input>`;
const plainOutput = '<bash-stdout>one line</bash-stdout><bash-stderr></bash-stderr>';
const storeOutput = `<bash-stdout>${storeFile}</bash-stdout><bash-stderr></bash-stderr>`;
const withheldOutput = `<bash-stdout>${withheldTypedText}</bash-stdout><bash-stderr></bash-stderr>`;

const typedRows = [
  { name: 'an output that names the store is withheld', rows: [plainInput, storeOutput], kept: [plainInput, withheldOutput] },
  {
    name: 'an output without the name is withheld when its command names the store',
    rows: [storeInput, plainOutput],
    kept: [storeInput, withheldOutput],
  },
  {
    name: 'an error output is withheld too',
    rows: [storeInput, '<bash-stderr>no such file</bash-stderr>'],
    kept: [storeInput, withheldOutput],
  },
  { name: 'any other output is kept', rows: [plainInput, plainOutput], kept: [plainInput, plainOutput] },
  {
    name: 'the output of the next command is kept again',
    rows: [storeInput, plainOutput, plainInput, plainOutput],
    kept: [storeInput, withheldOutput, plainInput, plainOutput],
  },
  {
    name: 'an error output in a row of its own is withheld after the output',
    rows: [storeInput, plainOutput, '<bash-stderr>one line</bash-stderr>'],
    kept: [storeInput, withheldOutput, withheldOutput],
  },
  {
    name: 'an output in the same row as its command is withheld',
    rows: [`${storeInput}\n${plainOutput}`],
    kept: [withheldOutput],
  },
  {
    name: 'a prompt between a command and its output changes nothing',
    rows: [storeInput, 'go on', plainOutput],
    kept: [storeInput, 'go on', withheldOutput],
  },
  {
    name: 'a prompt that names the store or quotes such an output is kept',
    rows: ['read .oracle', `why? ${storeOutput}`],
    kept: ['read .oracle', `why? ${storeOutput}`],
  },
] as const;

typedRows.forEach(({ name, rows, kept }) => {
  test(`of a command the person typed after an exclamation mark, ${name}`, async () => {
    assert.deepEqual(await keptTexts(rows.map(row)), kept);
  });
});

test('the rows of tool results and responses never reach the check of typed commands', () => {
  const { event, matcher } = registrations()[shellRows] ?? {};

  assert.equal(event, 'session.append');
  assert.deepEqual(matcher, { door: ['prompt', 'command', 'delivery', 'tool-message', 'attachment'] });
});

const failing = (text: string) => failingOnce(row(text), 'message', Reflect.get(row(text), 'message'));

test('a check of typed commands that fails withholds an output and keeps any other row', async () => {
  assert.deepEqual(await keptTexts([failing(plainOutput), failing('hello')]), [
    `<bash-stdout>${scrubFailedText}</bash-stdout><bash-stderr></bash-stderr>`,
    'hello',
  ]);
});

test('a command whose check fails counts as one that names the store', async () => {
  assert.deepEqual(await keptTexts([failing(storeInput), row(plainOutput)]), [storeInput, withheldOutput]);
});

test('the log says that a check of typed commands failed', async () => {
  const written: string[] = [];

  await keptTexts([failing(plainInput), failing(plainOutput)], (text) => written.push(text));

  assert.deepEqual(
    written.map((text) => {
      const { event, verdict, failed }: Record<string, unknown> = JSON.parse(text);

      return { event, verdict, failed };
    }),
    [
      { event: 'typed', verdict: 'passed', failed: true },
      { event: 'typed', verdict: 'withheld', failed: true },
    ],
  );
});

test('the log says that a typed command lost its output, and nothing of the text', async () => {
  const written: string[] = [];

  await keptTexts([storeInput, plainOutput, plainInput, plainOutput].map(row), (text) => written.push(text));

  assert.equal(written.length, 1);

  const { ts, seq, ...rest }: Record<string, unknown> = JSON.parse(written[0] ?? '');

  assert.deepEqual(rest, {
    event: 'typed',
    tool: 'Bash',
    loop: 'main',
    caller: 'main',
    verdict: 'withheld',
    failed: false,
    namesStore: true,
  });
});

const ranRows = [
  { name: 'a call', index: guard, event: { ...storeRead, agentId: 'a1' } },
  { name: 'a mention', index: mentionGuard, event: { ...storeMention, agentId: 'a1' } },
  { name: 'a listing', index: listingGuard, event: { ...storeListing, agentId: 'a1' } },
] as const;

ranRows.forEach(({ name, index, event }) => {
  test(`${name} that ran and then failed keeps the answer the engine has for it`, async () => {
    let answers = 0;
    const answer = () => {
      answers += 1;

      if (answers === 1) {
        throw new Error('broken beneath');
      }

      return 'the last answer';
    };
    const { returned } = await run(index, { event, answer });

    assert.equal(returned, 'the last answer');
  });
});
