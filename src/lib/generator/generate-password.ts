import { pickRandomIndex } from "@/lib/random/pick-random-index"
import { characterTypes, type GeneratorOptions } from "./generator-options"

const pickCharacter = (characters: string) => characters[pickRandomIndex(characters.length)]

export function generatePassword(options: GeneratorOptions) {
  const sets = characterTypes.map(({ option, characters }) => {
    if (!options[option]) return ""
    return options.avoidAmbiguous ? characters.replace(/[IOl01]/g, "") : characters
  })
  const [, , numbers, special] = sets
  const password = [
    ...Array.from({ length: numbers ? options.minimumNumbers : 0 }, () => pickCharacter(numbers)),
    ...Array.from({ length: special ? options.minimumSpecial : 0 }, () => pickCharacter(special)),
  ]
  while (password.length < options.length) password.push(pickCharacter(sets.join("")))
  for (let index = password.length - 1; index > 0; index--) {
    const other = pickRandomIndex(index + 1)
    ;[password[index], password[other]] = [password[other], password[index]]
  }
  return password.join("")
}
