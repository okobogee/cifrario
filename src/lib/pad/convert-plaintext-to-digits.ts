import { describeUnsupportedCharacter } from './describe-unsupported-character';
import { isSupportedCode } from './is-supported-code';

export function convertPlaintextToDigits(plaintext: string) {
  if (!plaintext) throw new Error('Enter some text.');
  const codes = [...plaintext].map((character, index) => {
    const code = character.charCodeAt(0);
    if (!isSupportedCode(code)) throw new Error(describeUnsupportedCharacter(character, index + 1));
    return String(code).padStart(3, '0');
  });
  return codes.join('');
}
