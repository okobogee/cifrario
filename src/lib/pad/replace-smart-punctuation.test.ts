import { expect, test } from 'vitest';
import { replaceSmartPunctuation } from './replace-smart-punctuation';

test('turns smart punctuation into ASCII', () => {
  expect(replaceSmartPunctuation('‘a’ ‚b “c” „d – e — f…')).toBe(`'a' 'b "c" "d - e - f...`);
});

test('leaves other characters alone', () => {
  expect(replaceSmartPunctuation('café 👍 \'plain\' - "text"')).toBe('café 👍 \'plain\' - "text"');
});
