import { pickRandomIndex } from '@/lib/random/pick-random-index';
import { characterTypes, requiredCount, type GeneratorOptions } from './generator-options';

const pickCharacter = (characters: string) => characters[pickRandomIndex(characters.length)];

export function generatePassword(options: GeneratorOptions) {
  const sets = characterTypes.map(({ option, characters }) => {
    if (!options[option]) return '';
    return options.avoidAmbiguous ? characters.replace(/[IOl01]/g, '') : characters;
  });
  const password = characterTypes.flatMap(({ option }, index) =>
    Array.from({ length: requiredCount(options, option) }, () => pickCharacter(sets[index])),
  );
  while (password.length < options.length) password.push(pickCharacter(sets.join('')));
  for (let index = password.length - 1; index > 0; index--) {
    const other = pickRandomIndex(index + 1);
    [password[index], password[other]] = [password[other], password[index]];
  }
  return password.join('');
}
