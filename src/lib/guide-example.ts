import { encryptDigits } from '@/lib/pad/combine-digits';
import { convertPasswordToDigits } from '@/lib/pad/convert-password-to-digits';

export const plaintext = 'Hi!';
export const plaintextDigits = convertPasswordToDigits(plaintext);
export const key = '105936482';
export const cipher = encryptDigits(plaintextDigits, key);
