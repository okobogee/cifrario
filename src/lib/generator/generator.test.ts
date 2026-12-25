import { describe, expect, it } from 'vitest';
import { generatePassword } from './generate-password';
import { characterTypes, defaultGeneratorOptions, validateGeneratorOptions } from './generator-options';

const noTypes = {
  ...defaultGeneratorOptions,
  includeUppercase: false,
  includeLowercase: false,
  includeNumbers: false,
  includeSpecial: false,
};

describe('generatePassword', () => {
  it.each([5, 20, 128])('has length %i', (length) => {
    expect(generatePassword({ ...defaultGeneratorOptions, length })).toHaveLength(length);
  });

  it('meets the minimum numbers and special characters', () => {
    const options = { ...defaultGeneratorOptions, minimumNumbers: 9, minimumSpecial: 9 };
    const password = generatePassword(options);
    expect(password.match(/\d/g)!.length).toBeGreaterThanOrEqual(9);
    expect(password.match(/[!@#$%^&*]/g)!.length).toBeGreaterThanOrEqual(9);
  });

  it('includes every selected type at the shortest length', () => {
    const options = { ...defaultGeneratorOptions, length: 5 };
    for (let attempt = 0; attempt < 200; attempt++) {
      const password = generatePassword(options);
      for (const pattern of [/[A-Z]/, /[a-z]/, /\d/, /[!@#$%^&*]/]) {
        expect(password).toMatch(pattern);
      }
    }
  });

  it('leaves out ambiguous characters', () => {
    const options = { ...defaultGeneratorOptions, length: 128 };
    const password = Array.from({ length: 20 }, () => generatePassword(options)).join('');
    expect(password).not.toMatch(/[IOl01]/);
  });

  it.each(characterTypes)('uses only $label when it is the one type on', (type) => {
    const password = generatePassword({ ...noTypes, [type.option]: true });
    expect([...password].every((character) => type.characters.includes(character))).toBe(true);
  });
});

describe('validateGeneratorOptions', () => {
  it('accepts the defaults', () => {
    expect(validateGeneratorOptions(defaultGeneratorOptions)).toBe('');
  });

  it('needs a character type', () => {
    expect(validateGeneratorOptions(noTypes)).toMatch('at least one');
  });

  it('rejects minimums above the length', () => {
    const options = { ...defaultGeneratorOptions, length: 5, minimumNumbers: 3, minimumSpecial: 3 };
    expect(validateGeneratorOptions(options)).toMatch('more than the length');
  });
});
