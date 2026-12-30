import assert from 'node:assert/strict';
import { test } from 'node:test';

import { guardFailedText, refusalText } from './read-ban.ts';

interface Registration {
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
    assert.equal(event, 'tool.call');

    return { catch: (onFailure: unknown) => taken.push({ hook: rest.at(-1), onFailure }) };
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
}

// Runs one hook the way the engine does: what it returns, or its catch handler's answer when it throws.
async function run(index: number, { event, answer = () => 'ran', listAgents = () => agents }: Session) {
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
  };

  try {
    return { returned: await call(registration?.hook, engine, event, next), calls };
  } catch {
    return { returned: await call(registration?.onFailure, engine, event, next), calls };
  }
}

const guard = 0;
const storeRead = { tool: 'Read', file_path: '.oracle/made-up/quokka.md' } as const;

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

// An event whose tool name fails on its first read, which makes the guard's decision throw.
function failingOnce(event: object): object {
  let reads = 0;

  return Object.defineProperty({ ...event }, 'tool', {
    get: () => {
      reads += 1;

      if (reads === 1) {
        throw new Error('broken');
      }

      return 'Read';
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

test('a call that ran and then failed keeps the answer the engine has for it', async () => {
  let answers = 0;
  const answer = () => {
    answers += 1;

    if (answers === 1) {
      throw new Error('broken beneath');
    }

    return 'the last answer';
  };
  const { returned } = await run(guard, { event: { ...storeRead, agentId: 'a1' }, answer });

  assert.equal(returned, 'the last answer');
});
