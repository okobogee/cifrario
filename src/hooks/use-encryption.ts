import { useState } from 'react';
import { useUnloadWarning } from '@/hooks/use-unload-warning';
import { encryptDigits } from '@/lib/pad/combine-digits';
import { convertPlaintextToDigits } from '@/lib/pad/convert-plaintext-to-digits';
import { generateRandomDigits } from '@/lib/random/generate-random-digits';

export function useEncryption() {
  const [plaintext, setPlaintext] = useState('');
  const [worthKeeping, setWorthKeeping] = useState(false);
  const [result, setResult] = useState<{ plaintext: string; cipher: string; key: string }>();
  const [error, setError] = useState('');
  useUnloadWarning(!!plaintext || !!result);

  function replacePlaintext(value: string, keep: boolean) {
    setPlaintext(value);
    setWorthKeeping(keep);
    setError('');
  }

  function encrypt() {
    try {
      const digits = convertPlaintextToDigits(plaintext);
      const key = generateRandomDigits(digits.length);
      setResult({ plaintext, cipher: encryptDigits(digits, key), key });
      setError('');
    } catch (failure) {
      setError((failure as Error).message);
    }
  }

  function clear() {
    replacePlaintext('', false);
    setResult(undefined);
  }

  return {
    plaintext,
    result,
    error,
    encrypt,
    clear,
    outdated: !!result && result.plaintext !== plaintext,
    typedOrCopied: !!plaintext && worthKeeping,
    typePlaintext: (value: string) => replacePlaintext(value, true),
    useGeneratedPassword: (value: string) => replacePlaintext(value, false),
    markCopied: () => setWorthKeeping(true),
  };
}
