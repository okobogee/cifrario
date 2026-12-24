import { calculateChecksum } from "./calculate-checksum"

export type Inputs = { cipher: string; key: string; cipherChecksum: string; keyChecksum: string }

export function validateDecryptInputs({ cipher, key, cipherChecksum, keyChecksum }: Inputs) {
  if (!cipher || !key) return "Fill in the Cipher and the Key."
  if (/\D/.test(cipher + key + cipherChecksum + keyChecksum))
    return "Use digits only. Spaces and dashes are fine."
  if (cipher.length !== key.length)
    return `Cipher and Key must be the same length (${cipher.length} and ${key.length}).`
  if (cipher.length % 3) return "The length must be a multiple of 3."
  if (cipherChecksum && calculateChecksum(cipher) !== cipherChecksum)
    return "The Cipher doesn't match its checksum. Check both for typos."
  return keyChecksum && calculateChecksum(key) !== keyChecksum
    ? "The Key doesn't match its checksum. Check both for typos."
    : ""
}
