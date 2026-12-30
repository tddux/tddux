// Splits command text into the words of each command in it. It knows nothing about git: it only reads quotes,
// escapes, comments, redirections, separators and substitutions, and never runs anything.
export type Dialect = 'bash' | 'powershell';

const blanks = new Set([' ', '\t', '\r']);
const separators = new Set([';', '&', '|']);

// The rest of a line that holds nothing more, tried at one index at a time.
const lineEnd = /[ \t]*\r?\n/y;

type Quote = 'none' | 'single' | 'double';

type Closer = ')' | '`';

// The words and the half-read word of the command being read.
interface Reading {
  words: string[];
  word: string | undefined;
  quote: Quote;
  // Whether the open quote is that of a PowerShell here-string, whose text may hold quotes of its own. Set as a quote
  // opens.
  hereString?: boolean;
  // Whether this is Bash arithmetic, where << shifts a number and starts no heredoc.
  arithmetic?: boolean;
  redirection: boolean;
  targetFollows: boolean;
}

function startReading(): Reading {
  return { words: [], word: undefined, quote: 'none', redirection: false, targetFollows: false };
}

// A heredoc seen on a line: its body is the lines after it, up to the one that holds only the delimiter.
interface Heredoc {
  readonly delimiter: string;
  readonly stripsTabs: boolean;
}

// What stands around a substitution or a subshell, kept while the commands inside it are read.
interface Surroundings {
  readonly reading: Reading;
  readonly closer: Closer;
}

// Splits a command line into the words of each command in it, quotes removed, so a quoted argument stays one word.
// The commands inside $(...), backticks and a subshell are read too. One pass, so a long line costs its length.
export function shellSegments(command: string, dialect: Dialect): readonly (readonly string[])[] {
  // In PowerShell the backtick escapes and a backslash is an ordinary character.
  const escape = dialect === 'bash' ? '\\' : '`';
  const segments: string[][] = [];
  const around: Surroundings[] = [];
  // Heredocs whose body starts on the next line, and the line being read when a body is being skipped.
  const heredocs: Heredoc[] = [];
  // How many of them have had their body skipped to the delimiter.
  let skipped = 0;
  let reading = startReading();
  let escaped = false;
  let comment = false;
  let afterDollar: boolean | undefined;
  let bodyLine: string | undefined;
  // How many braces opened inside a word are still open.
  let refBraces = 0;
  // Set after a bare << while its delimiter is the next word: true when the tabs of the body lines are stripped.
  let delimiterFollows: boolean | undefined;

  const append = (text: string): void => {
    reading.word = `${reading.word ?? ''}${text}`;
  };

  // A redirection and its target are no arguments of the command, so neither becomes a word.
  const endWord = (): void => {
    const { word } = reading;

    if (word === undefined) {
      return;
    }

    if (reading.redirection) {
      const heredoc = dialect === 'bash' && !reading.arithmetic ? /^\d*<<(-?)(?!<)(.*)/.exec(word) : null;

      if (heredoc) {
        const [, dash, delimiter] = heredoc;

        if (delimiter) {
          heredocs.push({ delimiter, stripsTabs: dash === '-' });
        } else {
          delimiterFollows = dash === '-';
        }
      }

      // The - of <<- stands in front of a delimiter; that of >&- closes a stream and has no target.
      reading.targetFollows = /(?:[<>]|<<-)$/.test(word);
    } else if (reading.targetFollows) {
      if (delimiterFollows !== undefined) {
        heredocs.push({ delimiter: word, stripsTabs: delimiterFollows });
        delimiterFollows = undefined;
      }

      reading.targetFollows = false;
    } else {
      reading.words.push(word);
    }

    reading.word = undefined;
    reading.redirection = false;
  };

  const endSegment = (): void => {
    endWord();
    segments.push(reading.words);
    reading.words = [];
  };

  const open = (closer: Closer): void => {
    // A substitution stands for an argument, so the command around it keeps a word for it.
    reading.word ??= '';
    around.push({ reading, closer });
    reading = startReading();
  };

  const resume = (surroundings: Surroundings): void => {
    endSegment();
    reading = surroundings.reading;
  };

  // Closes the innermost substitution when this character ends it; a stray closer only ends the command.
  const close = (closer: Closer): void => {
    const surroundings = around.at(-1)?.closer === closer ? around.pop() : undefined;

    if (surroundings) {
      resume(surroundings);
    } else {
      endSegment();
    }
  };

  // At the end of a line, the bodies of the heredocs seen on it follow; their text is data, not commands.
  const endLine = (): void => {
    endSegment();
    bodyLine = heredocs.length > 0 ? '' : undefined;
  };

  // Reads one character of a heredoc body; the line that holds only the delimiter ends the body.
  const skipBody = (current: string, character: string): void => {
    const heredoc = heredocs[skipped];

    if (character !== '\n' || heredoc === undefined) {
      bodyLine = `${current}${character}`;

      return;
    }

    if ((heredoc.stripsTabs ? current.replace(/^\t+/, '') : current) === heredoc.delimiter) {
      skipped += 1;
    }

    if (skipped < heredocs.length) {
      bodyLine = '';
    } else {
      // An index, not shift(), so a line with many heredocs stays linear.
      heredocs.length = 0;
      skipped = 0;
      bodyLine = undefined;
    }
  };

  // PowerShell opens a here-string with @ and a quote that ends its line. An @ that ends a name, as in user@, does not.
  const opensHereString = (index: number): boolean => {
    lineEnd.lastIndex = index + 1;

    return (
      dialect === 'powershell' &&
      reading.word !== undefined &&
      /(?<![\w.-])@$/.test(reading.word) &&
      lineEnd.test(command)
    );
  };

  // A here-string ends at a quote that starts a line and has @ after it; any other quote ends at the next one.
  const closesQuote = (index: number): boolean =>
    !reading.hereString || (command[index - 1] === '\n' && command[index + 1] === '@');

  // By UTF-16 unit, so that an index here is an index into the command.
  command.split('').forEach((character, index) => {
    if (bodyLine !== undefined) {
      skipBody(bodyLine, character);

      return;
    }

    const opensSubstitution = afterDollar && character === '(';

    // Comments and single quotes are read before a substitution is, so a $ in one needs no check here.
    afterDollar = character === '$' && !escaped;

    if (comment) {
      if (character === '\n') {
        comment = false;
        endLine();
      }
    } else if (escaped) {
      escaped = false;

      // An escaped newline joins the two lines.
      if (character !== '\n') {
        // Inside Bash double quotes a backslash stays, unless it escapes one of these.
        const keepsBackslash = dialect === 'bash' && reading.quote === 'double' && !'$`"\\'.includes(character);

        append(keepsBackslash ? `\\${character}` : character);
      }
    } else if (reading.quote === 'single') {
      if (character === "'" && closesQuote(index)) {
        reading.quote = 'none';
      } else {
        append(character);
      }
    } else if (character === escape) {
      escaped = true;
    } else if (character === '"' && reading.quote === 'none') {
      reading.hereString = opensHereString(index);
      reading.quote = 'double';
    } else if (character === '"' && closesQuote(index)) {
      reading.quote = 'none';
    } else if (character === '`') {
      if (around.at(-1)?.closer === '`') {
        close('`');
      } else {
        open('`');
      }
    } else if (opensSubstitution) {
      open(')');
    } else if (reading.quote === 'double') {
      append(character);
    } else if (character === "'") {
      reading.hereString = opensHereString(index);
      reading.quote = 'single';
    } else if (character === '(') {
      // Two in a row open arithmetic, and a parenthesis inside it only groups.
      const arithmetic = reading.arithmetic || command[index - 1] === '(';

      open(')');
      reading.arithmetic = arithmetic;
    } else if (character === ')') {
      close(')');
    } else if (character === '#' && reading.word === undefined) {
      comment = true;
    } else if (blanks.has(character)) {
      endWord();
    } else if (character === '>' || character === '<') {
      // Only a file descriptor number in front belongs to the redirection, or in PowerShell one digit or * for every
      // stream, and a doubled sign stays one operator.
      const stream = dialect === 'powershell' ? /^[\d*]$/ : /^\d+$/;

      if (
        reading.word !== undefined &&
        !stream.test(reading.word) &&
        !(reading.redirection && reading.word.endsWith(character))
      ) {
        endWord();
      }

      reading.redirection = true;
      append(character);
    } else if (character === '&' && reading.redirection && reading.word?.endsWith('>')) {
      // The & of 2>&1 or >& ends no command, and the target may follow it after a blank.
    } else if (character === '{' && reading.word?.endsWith('@')) {
      // A reflog or upstream reference such as stash@{0} or @{u}.
      refBraces += 1;
      append(character);
    } else if (character === '}' && refBraces > 0) {
      refBraces -= 1;
      append(character);
    } else if (character === '\n') {
      endLine();
    } else if (separators.has(character) || (dialect === 'powershell' && '{}'.includes(character))) {
      endSegment();
    } else {
      append(character);
    }
  });

  // What stood around a substitution that never closed is still a command.
  around.forEach(resume);
  endSegment();

  return segments;
}
