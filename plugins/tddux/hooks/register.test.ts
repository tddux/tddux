// Drives register.ts with a stand-in for the engine. The engine's types ship with Claude Code and are not here, so the
// module is loaded as unknown and each part it hands over is checked.
import assert from 'node:assert/strict';
import { test } from 'node:test';

interface Hook {
  // The tools its matcher names; without a matcher it runs for every one.
  readonly tools: readonly unknown[] | undefined;
  readonly run: Function;
  readonly onFailure: Function | undefined;
}

function asFunction(value: unknown): Function {
  if (typeof value !== 'function') {
    throw new TypeError('expected a function');
  }

  return value;
}

function toolsNamedBy(matcher: unknown): readonly unknown[] | undefined {
  if (matcher === undefined) {
    return undefined;
  }

  assert.ok(typeof matcher === 'object' && matcher !== null && 'tool' in matcher && Array.isArray(matcher.tool));

  return matcher.tool;
}

let loads = 0;

// A fresh copy of the module for each test, since it keeps the running step in memory.
async function loadGuard(logFolder?: string, duringWrite = async (_text: string): Promise<void> => {}) {
  loads += 1;

  const guard: unknown = await import(`./register.ts?load=${loads}`);

  assert.ok(typeof guard === 'object' && guard !== null && 'register' in guard);

  const hooks = new Map<string, Hook>();
  const on = (event: string, ...rest: readonly unknown[]) => {
    const run = asFunction(rest.at(-1));
    const tools = toolsNamedBy(rest.at(-2));

    hooks.set(event, { tools, run, onFailure: undefined });

    return {
      catch: (onFailure: unknown) => {
        hooks.set(event, { tools, run, onFailure: asFunction(onFailure) });
      },
    };
  };

  Reflect.apply(asFunction(guard.register), undefined, [on]);

  const records: unknown[] = [];
  const engine = {
    env: { get: async (): Promise<string | undefined> => logFolder },
    fs: {
      write: async (_path: string, text: string): Promise<void> => {
        await duringWrite(text);

        const record: unknown = JSON.parse(text);

        assert.ok(typeof record === 'object' && record !== null);
        records.push(Object.fromEntries(Object.entries(record).filter(([key]) => key !== 'ts' && key !== 'seq')));
      },
    },
  };

  // Raises an event as the engine does: when the hook throws, its catch gets a next that repeats a call already made.
  const raise = async (event: string, input: object, result: unknown = 'ran') => {
    const hook = hooks.get(event);
    const passedOn: unknown[] = [];
    const next = async (given: unknown) => {
      passedOn.push(given);

      return result;
    };

    assert.ok(hook, `no hook on ${event}`);

    if (hook.tools && !('tool' in input && hook.tools.includes(input.tool))) {
      return { answer: result, called: true };
    }

    const answerOf = async (): Promise<unknown> => {
      try {
        return await Reflect.apply(hook.run, undefined, [engine, input, next]);
      } catch (error) {
        const caught = Object.assign(async (given: unknown) => next(given), { error, called: passedOn.length > 0 });

        return Reflect.apply(asFunction(hook.onFailure), undefined, [engine, input, caught]);
      }
    };
    const answer = await answerOf();

    // Checked out here, since a throw inside next would run the hook's own catch.
    assert.ok(passedOn.every((given) => given === input), 'next got another input than the hook');

    return { answer, called: passedOn.length > 0 };
  };

  const callSkill = (result: unknown = { text: 'the skill' }) =>
    raise('tool.call', { tool: 'Skill', skill: 'tddux:tddux-green' }, result);
  const callBash = (command: string) => raise('tool.call', { tool: 'Bash', command });

  return { raise, callSkill, callBash, records };
}

function denial(answer: unknown): string {
  assert.ok(typeof answer === 'object' && answer !== null && 'deny' in answer && typeof answer.deny === 'string');

  return answer.deny;
}

// A call whose command cannot be read the first time, so the guard fails while checking it.
function unreadableOnce(command: string) {
  let reads = 0;

  return {
    tool: 'Bash',
    get command(): string {
      reads += 1;

      if (reads === 1) {
        throw new Error('unreadable');
      }

      return command;
    },
  };
}

test('an undo after a Skill call for a step is refused and does not run', async () => {
  const { callSkill, callBash } = await loadGuard();
  const loaded = { text: 'the skill' };

  assert.equal((await callSkill(loaded)).answer, loaded);

  const { answer, called } = await callBash('git stash');

  assert.match(denial(answer), /^tddux: git stash /);
  assert.equal(called, false);
});

test('an undo with no step running runs', async () => {
  const { callBash } = await loadGuard();

  assert.deepEqual(await callBash('git stash'), { answer: 'ran', called: true });
});

test('other git during a step runs', async () => {
  const { callSkill, callBash } = await loadGuard();

  await callSkill();

  assert.deepEqual(await callBash('git status'), { answer: 'ran', called: true });
});

test('a denied Skill call starts no step', async () => {
  const { callSkill, callBash } = await loadGuard();

  await callSkill({ deny: 'no' });

  assert.equal((await callBash('git stash')).answer, 'ran');
});

test('a typed step command puts the turn it starts under check', async () => {
  const { raise, callBash } = await loadGuard();

  assert.equal((await raise('command.run', { command: 'tddux:tddux-green' })).answer, 'ran');
  assert.equal((await raise('turn.start', {})).answer, 'ran');

  assert.match(denial((await callBash('git stash')).answer), /^tddux: git stash /);
});

['turn.complete', 'session.end'].forEach((event) => {
  test(`an undo after ${event} runs`, async () => {
    const { raise, callSkill, callBash } = await loadGuard();

    await callSkill();

    assert.equal((await raise(event, {})).answer, 'ran');
    assert.equal((await callBash('git stash')).answer, 'ran');
  });
});

test('an undo in PowerShell during a step is refused', async () => {
  const { raise, callSkill } = await loadGuard();

  await callSkill();

  assert.match(denial((await raise('tool.call', { tool: 'PowerShell', command: 'git stash' })).answer), /^tddux: /);
});

test("a subagent's turn end leaves the step of the main loop on", async () => {
  const { raise, callSkill, callBash } = await loadGuard();

  await callSkill();
  await raise('turn.complete', { agentId: 'a1' });

  assert.match(denial((await callBash('git stash')).answer), /^tddux: /);
});

test("a subagent's turn does not take the step of a typed command", async () => {
  const { raise, callBash } = await loadGuard();

  await raise('command.run', { command: 'tddux:tddux-green' });
  await raise('turn.start', { agentId: 'a1' });

  assert.equal((await callBash('git stash')).answer, 'ran');
});

test("a subagent's step checks its own commands and not the main loop's", async () => {
  const { raise, callBash } = await loadGuard();
  const undo = { tool: 'Bash', command: 'git stash', agentId: 'a1' };

  await raise('tool.call', { tool: 'Skill', skill: 'tddux:tddux-green', agentId: 'a1' });

  assert.match(denial((await raise('tool.call', undo)).answer), /^tddux: /);
  assert.equal((await callBash('git stash')).answer, 'ran');
});

test('a log that cannot be written changes nothing', async () => {
  const { callSkill, callBash } = await loadGuard('logs', async (): Promise<void> => {
    throw new Error('no such folder');
  });

  await callSkill();

  assert.equal((await callBash('git status')).answer, 'ran');
});

test('the log of an event other than a tool call holds the step state and no verdict', async () => {
  const { raise, records } = await loadGuard('logs');

  await raise('command.run', { command: 'tddux:tddux-green' });
  await raise('turn.start', {});

  assert.deepEqual(records, [
    { event: 'command.run', loop: 'main', armed: false, pending: true },
    { event: 'turn.start', loop: 'main', armed: true, pending: false },
  ]);
});

test('the log of a tool call holds its verdict', async () => {
  const { callSkill, callBash, records } = await loadGuard('logs');
  const step = { event: 'tool.call', loop: 'main', armed: true, pending: false };

  await callBash('git stash');
  await callSkill();
  await callBash('git status');
  await callBash('git stash');

  assert.deepEqual(records, [
    { ...step, armed: false, tool: 'Bash', verdict: 'unchecked' },
    { ...step, tool: 'Skill', verdict: 'unchecked' },
    { ...step, tool: 'Bash', verdict: 'passed' },
    { ...step, tool: 'Bash', verdict: 'refused', form: 'git stash' },
  ]);
});

test('a git command the guard fails on during a step is refused', async () => {
  const { raise, callSkill } = await loadGuard();

  await callSkill();

  const { answer, called } = await raise('tool.call', unreadableOnce('git status'));

  assert.match(denial(answer), /^tddux: .*guard failed/);
  assert.equal(called, false);
});

test('a step that ends while the failure is logged does not change what the guard decided', async () => {
  const guard = await loadGuard('logs', async (text): Promise<void> => {
    if (text.includes('"failed"')) {
      await guard.raise('session.end', {});
    }
  });

  await guard.callSkill();

  assert.match(denial((await guard.raise('tool.call', unreadableOnce('git status'))).answer), /guard failed/);
});

test('a command without git that the guard fails on during a step runs', async () => {
  const { raise, callSkill } = await loadGuard();

  await callSkill();

  assert.equal((await raise('tool.call', unreadableOnce('npm test'))).answer, 'ran');
});

test('a call that already ran keeps its result when the guard fails after it', async () => {
  const { raise } = await loadGuard();
  const input = {
    tool: 'Skill',
    get skill(): string {
      throw new Error('unreadable');
    },
  };

  assert.deepEqual(await raise('tool.call', input, { text: 'the skill' }), {
    answer: { text: 'the skill' },
    called: true,
  });
});
