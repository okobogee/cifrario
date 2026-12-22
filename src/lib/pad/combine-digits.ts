function combineDigits(digits: string, key: string, direction: 1 | -1) {
  return [...digits]
    .map((digit, index) => (Number(digit) + direction * Number(key[index]) + 10) % 10)
    .join("")
}

export const encryptDigits = (digits: string, key: string) => combineDigits(digits, key, -1)
export const decryptDigits = (cipher: string, key: string) => combineDigits(cipher, key, 1)
