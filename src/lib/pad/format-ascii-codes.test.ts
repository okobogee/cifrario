import { expect, test } from 'vitest';
import { formatAsciiCodes } from './format-ascii-codes';

test('shows each character as a 3-digit code and marks unsupported ones', () => {
  expect(formatAsciiCodes('Hi!\né')).toBe('072 105 033 010 ???');
});
