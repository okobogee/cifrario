import { encryptDigits } from '@/lib/pad/combine-digits';
import { convertPlaintextToDigits } from '@/lib/pad/convert-plaintext-to-digits';

export const plaintext = 'Hi!';
export const plaintextDigits = convertPlaintextToDigits(plaintext);
export const key = '105936482';
export const cipher = encryptDigits(plaintextDigits, key);
