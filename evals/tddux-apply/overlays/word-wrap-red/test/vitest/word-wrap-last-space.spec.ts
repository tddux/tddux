import { wrap } from '@/word-wrap';

describe('wrap', () => {
  it('breaks at the last space before the width when the width falls inside a word', () => {
    expect(wrap('word word', 6)).toBe('word\nword');
    expect(wrap('a b cde', 6)).toBe('a b\ncde');
    expect(wrap('abcde fg', 6)).toBe('abcde\nfg');
    expect(wrap('a b cd ef', 5)).toBe('a b\ncd ef');
  });
});
