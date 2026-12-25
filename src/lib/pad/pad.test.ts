import { expect, test } from 'vitest';
import { calculateChecksum } from './calculate-checksum';
import { decryptDigits, encryptDigits } from './combine-digits';
import { convertDigitsToPassword } from './convert-digits-to-password';
import { convertPasswordToDigits } from './convert-password-to-digits';

test('matches the known vectors and round trips', () => {
  expect(encryptDigits(convertPasswordToDigits('H'), '105')).toBe('977');
  expect(encryptDigits(convertPasswordToDigits('Hi'), '105936')).toBe('977279');
  expect(convertDigitsToPassword(decryptDigits('977279', '105936'))).toBe('Hi');
});

test('round trips every printable character, tabs and line breaks', () => {
  const text = `\t\n${String.fromCharCode(...Array.from({ length: 95 }, (_, index) => index + 32))}`;
  const digits = convertPasswordToDigits(text);
  const key = '7'.repeat(digits.length);
  expect(convertDigitsToPassword(decryptDigits(encryptDigits(digits, key), key))).toBe(text);
});

test('the checksum changes with a mistyped digit and wraps at 1000', () => {
  expect(calculateChecksum('977279')).toBe('256');
  expect(calculateChecksum('977278')).toBe('255');
});
