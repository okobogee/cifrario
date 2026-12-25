import { useState } from 'react';
import { useUnloadWarning } from '@/hooks/use-unload-warning';
import { encryptDigits } from '@/lib/pad/combine-digits';
import { convertPasswordToDigits } from '@/lib/pad/convert-password-to-digits';
import { generateRandomDigits } from '@/lib/random/generate-random-digits';

export function useEncryption() {
  const [password, setPassword] = useState('');
  const [worthKeeping, setWorthKeeping] = useState(false);
  const [result, setResult] = useState<{ password: string; cipher: string; key: string }>();
  const [error, setError] = useState('');
  useUnloadWarning(!!password || !!result);

  function replacePassword(value: string, keep: boolean) {
    setPassword(value);
    setWorthKeeping(keep);
    setError('');
  }

  function encrypt() {
    try {
      const digits = convertPasswordToDigits(password);
      const key = generateRandomDigits(digits.length);
      setResult({ password, cipher: encryptDigits(digits, key), key });
      setError('');
    } catch (failure) {
      setError((failure as Error).message);
    }
  }

  function clear() {
    replacePassword('', false);
    setResult(undefined);
  }

  return {
    password,
    result,
    error,
    encrypt,
    clear,
    outdated: !!result && result.password !== password,
    typedOrCopied: !!password && worthKeeping,
    typePassword: (value: string) => replacePassword(value, true),
    useGeneratedPassword: (value: string) => replacePassword(value, false),
    markCopied: () => setWorthKeeping(true),
  };
}
