import { useState } from 'react';
import { useUnloadWarning } from '@/hooks/use-unload-warning';
import { decryptDigits } from '@/lib/pad/combine-digits';
import { describeChecksumCheck } from '@/lib/pad/describe-checksum-check';
import { convertDigitsToPassword } from '@/lib/pad/convert-digits-to-password';
import { fieldNames, validateDecryptInputs, type DecryptError, type Inputs } from '@/lib/pad/validate-decrypt-inputs';

const emptyInputs: Inputs = { cipher: '', key: '', cipherChecksum: '', keyChecksum: '' };

export function useDecryption() {
  const [inputs, setInputs] = useState(emptyInputs);
  const [password, setPassword] = useState('');
  const [error, setError] = useState<DecryptError>();
  useUnloadWarning(!!password);
  // Inputs cannot change without clearing the Plaintext, so this always describes the current result.
  const checkNote = describeChecksumCheck(inputs.cipherChecksum.trim(), inputs.keyChecksum.trim());

  function changeInput(name: keyof Inputs, value: string) {
    setInputs({ ...inputs, [name]: value });
    setPassword('');
    setError(undefined);
  }

  function decrypt() {
    const clean = (value: string) => value.replace(/[\s-]/g, '');
    const values = {
      cipher: clean(inputs.cipher),
      key: clean(inputs.key),
      cipherChecksum: clean(inputs.cipherChecksum),
      keyChecksum: clean(inputs.keyChecksum),
    };
    const invalid = validateDecryptInputs(values);
    if (invalid) return setError(invalid);
    try {
      setPassword(convertDigitsToPassword(decryptDigits(values.cipher, values.key)));
    } catch (failure) {
      setError({ message: (failure as Error).message, fields: fieldNames });
    }
  }

  function clear() {
    setInputs(emptyInputs);
    setPassword('');
    setError(undefined);
  }

  return { inputs, changeInput, password, checkNote, error, decrypt, clear };
}
