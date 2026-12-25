import { describeUnsupportedCharacter } from './describe-unsupported-character';
import { isSupportedCode } from './is-supported-code';

export function convertPasswordToDigits(password: string) {
  if (!password) throw new Error('Enter some Plaintext.');
  const codes = [...password].map((character, index) => {
    const code = character.charCodeAt(0);
    if (!isSupportedCode(code)) throw new Error(describeUnsupportedCharacter(character, index + 1));
    return String(code).padStart(3, '0');
  });
  return codes.join('');
}
