import { useState } from 'react';
import { useUnloadWarning } from '@/hooks/use-unload-warning';
import { generateRandomDigits } from '@/lib/random/generate-random-digits';

export const defaultCharacters = 20;
const maximumCharacters = 256;

export function useKeyGeneration() {
  const [characters, setCharacters] = useState(String(defaultCharacters));
  const [key, setKey] = useState('');
  const [error, setError] = useState('');
  useUnloadWarning(!!key);

  function changeCharacters(value: string) {
    setCharacters(value);
    setError('');
  }

  function validate() {
    const count = Number(characters);
    const valid = Number.isInteger(count) && count >= 1 && count <= maximumCharacters;
    setError(valid ? '' : `Enter a number of characters from 1 to ${maximumCharacters}.`);
    return valid;
  }

  function generate() {
    setKey(generateRandomDigits(Number(characters) * 3));
  }

  function discard() {
    setKey('');
    setError('');
  }

  return { characters, changeCharacters, key, error, validate, generate, discard };
}
