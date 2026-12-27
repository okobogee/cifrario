import { expect, test } from 'vitest';
import { calculateChecksum } from './calculate-checksum';
import { decryptDigits, encryptDigits } from './combine-digits';
import { convertDigitsToPlaintext } from './convert-digits-to-plaintext';
import { convertPlaintextToDigits } from './convert-plaintext-to-digits';

test('matches the known vectors and round trips', () => {
  expect(encryptDigits(convertPlaintextToDigits('H'), '105')).toBe('977');
  expect(encryptDigits(convertPlaintextToDigits('Hi'), '105936')).toBe('977279');
  expect(convertDigitsToPlaintext(decryptDigits('977279', '105936'))).toBe('Hi');
});

test('round trips every printable character, tabs and line breaks', () => {
  const text = `\t\n${String.fromCharCode(...Array.from({ length: 95 }, (_, index) => index + 32))}`;
  const digits = convertPlaintextToDigits(text);
  const key = '7'.repeat(digits.length);
  expect(convertDigitsToPlaintext(decryptDigits(encryptDigits(digits, key), key))).toBe(text);
});

test('the checksum changes with a mistyped digit and wraps at 1000', () => {
  expect(calculateChecksum('977279')).toBe('256');
  expect(calculateChecksum('977278')).toBe('255');
});
