import { isSupportedCode } from './is-supported-code';
import { splitIntoGroups } from './split-into-groups';

export function convertDigitsToPlaintext(digits: string) {
  const codes = splitIntoGroups(digits).map(Number);
  if (!codes.every(isSupportedCode))
    throw new Error('These do not decrypt. Check the digits, and that the key belongs to this cipher.');
  return String.fromCharCode(...codes);
}
