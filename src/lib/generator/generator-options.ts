export const characterTypes = [
  { option: "includeUppercase", label: "A-Z", characters: "ABCDEFGHIJKLMNOPQRSTUVWXYZ" },
  { option: "includeLowercase", label: "a-z", characters: "abcdefghijklmnopqrstuvwxyz" },
  { option: "includeNumbers", label: "0-9", characters: "0123456789" },
  { option: "includeSpecial", label: "Special (!@#$%^&*)", characters: "!@#$%^&*" },
] as const

export const defaultGeneratorOptions = {
  length: 20,
  includeUppercase: true,
  includeLowercase: true,
  includeNumbers: true,
  includeSpecial: true,
  minimumNumbers: 1,
  minimumSpecial: 1,
  avoidAmbiguous: true,
}

export type GeneratorOptions = typeof defaultGeneratorOptions

export function validateGeneratorOptions(options: GeneratorOptions) {
  if (!characterTypes.some(({ option }) => options[option]))
    return "Turn on at least one character type."
  const minimumTotal =
    (options.includeNumbers ? options.minimumNumbers : 0) +
    (options.includeSpecial ? options.minimumSpecial : 0)
  return minimumTotal > options.length ? "The minimums add up to more than the length." : ""
}
