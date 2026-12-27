import { calculateChecksum } from './calculate-checksum';

export type Inputs = { cipher: string; key: string; cipherChecksum: string; keyChecksum: string };
export type FieldName = 'cipher' | 'key';
export type DecryptError = { message: string; fields: FieldName[] };

export const fieldNames: FieldName[] = ['cipher', 'key'];

export function validateDecryptInputs(inputs: Inputs): DecryptError | undefined {
  const { cipher, key, cipherChecksum, keyChecksum } = inputs;
  const fail = (message: string, fields = fieldNames) => ({ message, fields });

  const empty = fieldNames.filter((name) => !inputs[name]);
  if (empty.length) return fail('Fill in the key and the cipher.', empty);
  const notDigits = fieldNames.filter((name) => /\D/.test(inputs[name] + inputs[`${name}Checksum`]));
  if (notDigits.length) return fail('Use digits only. Spaces and dashes are accepted.', notDigits);
  if (cipher.length !== key.length) {
    const [shorter, longer] = cipher.length < key.length ? ['cipher', 'key'] : ['key', 'cipher'];
    const difference = Math.abs(cipher.length - key.length);
    return fail(
      `The ${shorter} has ${difference} fewer ${difference === 1 ? 'digit' : 'digits'} than the ${longer}. Check both.`,
    );
  }
  if (cipher.length % 3) return fail('Digits come in groups of 3. Check for a missing or extra digit.');
  if (cipherChecksum && calculateChecksum(cipher) !== cipherChecksum)
    return fail('The cipher does not match its checksum. Check both for typos.', ['cipher']);
  if (keyChecksum && calculateChecksum(key) !== keyChecksum)
    return fail('The key does not match its checksum. Check both for typos.', ['key']);
}
