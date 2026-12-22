import { isSupportedCode } from "./is-supported-code"

export function convertPasswordToDigits(password: string) {
  if (!password) throw new Error("Enter some plaintext.")
  const codes = [...password].map((character, index) => {
    const code = character.charCodeAt(0)
    if (!isSupportedCode(code))
      throw new Error(
        `The character ${character} at position ${index + 1} isn't supported. Use printable ASCII, tabs and line breaks only.`,
      )
    return String(code).padStart(3, "0")
  })
  return codes.join("")
}
