import { useState } from 'react';
import { useUnloadWarning } from '@/hooks/use-unload-warning';
import { decryptDigits } from '@/lib/pad/combine-digits';
import { describeChecksumCheck } from '@/lib/pad/describe-checksum-check';
import { convertDigitsToPlaintext } from '@/lib/pad/convert-digits-to-plaintext';
import { fieldNames, validateDecryptInputs, type DecryptError, type Inputs } from '@/lib/pad/validate-decrypt-inputs';

const emptyInputs: Inputs = { cipher: '', key: '', cipherChecksum: '', keyChecksum: '' };

export function useDecryption() {
  const [inputs, setInputs] = useState(emptyInputs);
  const [plaintext, setPlaintext] = useState('');
  const [error, setError] = useState<DecryptError>();
  useUnloadWarning(!!plaintext);
  // Inputs cannot change without clearing the text, so this always describes the current result.
  const checkNote = describeChecksumCheck(inputs.cipherChecksum.trim(), inputs.keyChecksum.trim());

  function changeInput(name: keyof Inputs, value: string) {
    setInputs({ ...inputs, [name]: value });
    setPlaintext('');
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
      setPlaintext(convertDigitsToPlaintext(decryptDigits(values.cipher, values.key)));
    } catch (failure) {
      setError({ message: (failure as Error).message, fields: fieldNames });
    }
  }

  function clear() {
    setInputs(emptyInputs);
    setPlaintext('');
    setError(undefined);
  }

  return { inputs, changeInput, plaintext, checkNote, error, decrypt, clear };
}
