import { calculateChecksum } from './calculate-checksum';

export type Inputs = { cipher: string; key: string; cipherChecksum: string; keyChecksum: string };
export type FieldName = 'cipher' | 'key';
export type DecryptError = { message: string; fields: FieldName[] };

export const fieldNames: FieldName[] = ['cipher', 'key'];

export function validateDecryptInputs(inputs: Inputs): DecryptError | undefined {
  const { cipher, key, cipherChecksum, keyChecksum } = inputs;
  const fail = (message: string, fields = fieldNames) => ({ message, fields });

  const empty = fieldNames.filter((name) => !inputs[name]);
  if (empty.length) return fail('Fill in the Cipher and the Key.', empty);
  const notDigits = fieldNames.filter((name) => /\D/.test(inputs[name] + inputs[`${name}Checksum`]));
  if (notDigits.length) return fail('Use digits only. Spaces and dashes are fine.', notDigits);
  if (cipher.length !== key.length)
    return fail(`Cipher and Key must be the same length (${cipher.length} and ${key.length}).`);
  if (cipher.length % 3) return fail('The length must be a multiple of 3.');
  if (cipherChecksum && calculateChecksum(cipher) !== cipherChecksum)
    return fail("The Cipher doesn't match its checksum. Check both for typos.", ['cipher']);
  if (keyChecksum && calculateChecksum(key) !== keyChecksum)
    return fail("The Key doesn't match its checksum. Check both for typos.", ['key']);
}
