// What the guard is known to get wrong. The tests hold each row to the classifier, and the README's section on the
// guard has each phrase word for word, so the two change together.
import type { Dialect, UndoForm } from './undo-forms.ts';

export interface MissRow {
  readonly command: string;
  readonly dialect: Dialect;
  readonly phrase: string;
}

export interface FalseCatchRow extends MissRow {
  readonly form: UndoForm;
}

const otherInterpreter = 'a script for an interpreter other than a shell or Node.js';
const wrapper = 'a wrapper such as `xargs`, `timeout` or `nohup`';
const standardInput = 'a script fed to a shell on standard input';
const abort = 'the `--abort` of a merge, rebase, cherry-pick or `git am`';
const shortenedOption = 'a shortened option';
const bashFunction = 'a Bash function written on one line';
const mergedSwitch = '`git checkout` with `-m` or `--conflict` and a branch';
const argumentList = "a `node -e` script that passes git's arguments as a list";

// Undos the classifier does not find.
export const missRows: readonly MissRow[] = [
  { command: 'git checkout a.txt', dialect: 'bash', phrase: '`git checkout a.txt`' },
  { command: 'git checkout ./', dialect: 'bash', phrase: '`git checkout ./`' },
  { command: 'git checkout :/', dialect: 'bash', phrase: '`git checkout :/`' },
  { command: 'G=git; $G restore a.txt', dialect: 'bash', phrase: 'a variable that holds git' },
  { command: 'git config alias.undo "checkout --" && git undo a.txt', dialect: 'bash', phrase: 'a git alias' },
  { command: 'git -c alias.u=reset u --hard', dialect: 'bash', phrase: 'a git alias' },
  { command: 'undo() { git stash; }; undo', dialect: 'bash', phrase: bashFunction },
  { command: 'function undo { git stash; }; undo', dialect: 'bash', phrase: bashFunction },
  { command: 'undo() { git "$@"; }; undo stash', dialect: 'bash', phrase: bashFunction },
  { command: './undo.sh', dialect: 'bash', phrase: 'a script file that runs git' },
  { command: 'xargs git reset --hard', dialect: 'bash', phrase: wrapper },
  { command: 'timeout 5 git reset --hard', dialect: 'bash', phrase: wrapper },
  { command: 'nohup git stash', dialect: 'bash', phrase: wrapper },
  { command: 'find . -name a.txt -exec git checkout -- {} \\;', dialect: 'bash', phrase: '`find -exec`' },
  { command: 'trap "git stash" EXIT', dialect: 'bash', phrase: '`trap`' },
  { command: 'echo "git stash" | bash', dialect: 'bash', phrase: standardInput },
  { command: 'bash <<< "git stash"', dialect: 'bash', phrase: standardInput },
  { command: "bash <<'EOF'\ngit stash\nEOF", dialect: 'bash', phrase: standardInput },
  { command: '"git stash" | pwsh -Command -', dialect: 'powershell', phrase: standardInput },
  { command: 'cat <<EOF\n$(git stash)\nEOF', dialect: 'bash', phrase: 'a `$(...)` in a here-document' },
  { command: "git commit -m $'it\\'s'; git stash", dialect: 'bash', phrase: "a Bash `$'...'` string in front of the undo" },
  { command: 'pwsh -EncodedCommand Z2l0IHN0YXNo', dialect: 'powershell', phrase: 'an encoded PowerShell command' },
  {
    command: 'node -e "require(\'child_process\').execSync(\'gi\'+\'t restore a.txt\')"',
    dialect: 'bash',
    phrase: 'a command put together from pieces of text',
  },
  {
    command: 'node -e "require(\'child_process\').execFileSync(\'git\', [\'stash\'])"',
    dialect: 'bash',
    phrase: argumentList,
  },
  {
    command: 'node -e "require(\'child_process\').spawnSync(\'git\', [\'reset\', \'--hard\'])"',
    dialect: 'bash',
    phrase: argumentList,
  },
  { command: 'python -c "import os; os.system(\'git reset --hard\')"', dialect: 'bash', phrase: otherInterpreter },
  { command: 'ruby -e "system(\'git stash\')"', dialect: 'bash', phrase: otherInterpreter },
  { command: 'perl -e "system(\'git stash\')"', dialect: 'bash', phrase: otherInterpreter },
  { command: 'git show HEAD:a.txt > a.txt', dialect: 'bash', phrase: '`git show` sent to a file' },
  { command: 'git rm -f a.txt', dialect: 'bash', phrase: '`git rm -f`' },
  { command: 'git apply -R fix.patch', dialect: 'bash', phrase: '`git apply -R`' },
  { command: 'git rebase --abort', dialect: 'bash', phrase: abort },
  { command: 'git merge --abort', dialect: 'bash', phrase: abort },
  { command: 'git cherry-pick --abort', dialect: 'bash', phrase: abort },
  { command: 'git am --abort', dialect: 'bash', phrase: abort },
  { command: 'git stash drop', dialect: 'bash', phrase: '`git stash drop`' },
  { command: 'git stash clear', dialect: 'bash', phrase: '`git stash clear`' },
  { command: 'git submodule update --init --force', dialect: 'bash', phrase: '`git submodule update --force`' },
  { command: 'git submodule foreach "git reset --hard"', dialect: 'bash', phrase: '`git submodule foreach`' },
  { command: 'git worktree remove --force ../wt', dialect: 'bash', phrase: '`git worktree remove --force`' },
  { command: "<# it's #> git stash", dialect: 'powershell', phrase: 'an apostrophe in a PowerShell `<# #>` comment' },
  { command: 'git reset --har', dialect: 'bash', phrase: shortenedOption },
  { command: 'git checkout --for main', dialect: 'bash', phrase: shortenedOption },
  {
    command: 'git --attr-source HEAD reset --hard',
    dialect: 'bash',
    phrase: 'an option in front of the git command that the guard does not know',
  },
  { command: 'git clean -f -e "-n"', dialect: 'bash', phrase: 'a `git clean -e` pattern that looks like a dry run' },
  {
    command: 'cmd /c"git stash"',
    dialect: 'powershell',
    phrase: 'a `cmd` script with no blank between it and its flag',
  },
  { command: 'git reset &>/dev/null --hard', dialect: 'bash', phrase: 'a Bash command that goes on after `&>`' },
];

// Commands the classifier refuses although they discard nothing here, kept because telling them apart costs more than
// it saves.
export const falseCatchRows: readonly FalseCatchRow[] = [
  {
    command: 'node -e "console.log(\'git reset --hard\')"',
    dialect: 'bash',
    form: 'git reset',
    phrase: 'a `node -e` script that only holds the text of an undo',
  },
  {
    command: 'git checkout-index --prefix=out/ -a',
    dialect: 'bash',
    form: 'git checkout-index',
    phrase: '`git checkout-index -a` with a `--prefix`',
  },
  { command: 'git checkout -m main', dialect: 'bash', form: 'git checkout', phrase: mergedSwitch },
  { command: 'git checkout --conflict=merge main', dialect: 'bash', form: 'git checkout', phrase: mergedSwitch },
  {
    command: 'git -C ../other reset --hard',
    dialect: 'bash',
    form: 'git reset',
    phrase: 'an undo in another repository',
  },
  {
    command: 'bash run.sh -c "git stash"',
    dialect: 'bash',
    form: 'git stash',
    phrase: 'the text of an undo after a `-c` option of a script file',
  },
];
