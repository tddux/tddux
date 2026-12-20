// A tool call as the grader tests of grade.test.ts and grader-patterns.test.ts hand it to gradeRun.
import type { ToolCall } from './trace.ts';

export function call(name: string, input: unknown, id = `t-${name}-${JSON.stringify(input).length}`): ToolCall {
  return { id, name, input, isError: false, denied: false, exitCode: null };
}
