import { describe, expect, it } from 'vitest';
import { validateDecryptInputs } from './validate-decrypt-inputs';

const valid = { cipher: '977279', key: '105936', cipherChecksum: '256', keyChecksum: '041' };

describe('validateDecryptInputs', () => {
  it('accepts matching checksums and empty ones', () => {
    expect(validateDecryptInputs(valid)).toBeUndefined();
    expect(validateDecryptInputs({ ...valid, cipherChecksum: '', keyChecksum: '' })).toBeUndefined();
  });

  it.each([
    [{ cipher: '' }, 'Fill in', ['cipher']],
    [{ cipher: '97727a' }, 'digits only', ['cipher']],
    [{ cipher: '977' }, 'cipher has 3 fewer digits', ['cipher', 'key']],
    [{ cipher: '9772', key: '1059' }, 'groups of 3', ['cipher', 'key']],
    [{ cipherChecksum: '000' }, 'cipher does not match', ['cipher']],
    [{ keyChecksum: '000' }, 'key does not match', ['key']],
  ])('rejects %o', (change, message, fields) => {
    const error = validateDecryptInputs({ ...valid, ...change });
    expect(error?.message).toMatch(message);
    expect(error?.fields).toEqual(fields);
  });
});
