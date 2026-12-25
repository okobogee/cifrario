import { useState } from 'react';
import { generatePassword } from '@/lib/generator/generate-password';
import { defaultGeneratorOptions, validateGeneratorOptions } from '@/lib/generator/generator-options';

export function usePasswordGenerator(onGenerate: (password: string) => void) {
  const [options, setOptions] = useState(defaultGeneratorOptions);
  const error = validateGeneratorOptions(options);
  const generate = () => onGenerate(generatePassword(options));
  return { options, setOptions, error, generate };
}
