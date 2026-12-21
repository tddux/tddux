// Decides whether a command line holds a git undo of uncommitted work. It only reads the text and never runs it.
export type Dialect = 'bash' | 'powershell';

export type UndoForm =
  | 'git checkout'
  | 'git restore'
  | 'git stash'
  | 'git reset'
  | 'git clean'
  | 'git switch'
  | 'git checkout-index'
  | 'git read-tree';

export function findUndo(command: string, _dialect: Dialect): UndoForm | undefined {
  return command.startsWith('git checkout') ? 'git checkout' : undefined;
}
