import { useState } from 'react';
import { useUnloadWarning } from '@/hooks/use-unload-warning';
import { encryptDigits } from '@/lib/pad/combine-digits';
import { convertPasswordToDigits } from '@/lib/pad/convert-password-to-digits';
import { generateRandomDigits } from '@/lib/random/generate-random-digits';

export function useEncryption() {
  const [password, setPassword] = useState('');
  const [result, setResult] = useState<{ cipher: string; key: string }>();
  const [error, setError] = useState('');
  useUnloadWarning(!!result);

  function changePassword(value: string) {
    setPassword(value);
    setResult(undefined);
    setError('');
  }

  function encrypt() {
    try {
      const digits = convertPasswordToDigits(password);
      const key = generateRandomDigits(digits.length);
      setResult({ cipher: encryptDigits(digits, key), key });
      setError('');
    } catch (failure) {
      setError((failure as Error).message);
    }
  }

  const clear = () => changePassword('');

  return { password, changePassword, result, error, encrypt, clear };
}
