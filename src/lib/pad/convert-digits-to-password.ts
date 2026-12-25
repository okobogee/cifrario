import { isSupportedCode } from './is-supported-code';
import { splitIntoGroups } from './split-into-groups';

export function convertDigitsToPassword(digits: string) {
  const codes = splitIntoGroups(digits).map(Number);
  if (!codes.every(isSupportedCode)) throw new Error('Wrong Key or corrupted input.');
  return String.fromCharCode(...codes);
}
