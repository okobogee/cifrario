import { useState } from "react"
import { calculateChecksum } from "@/lib/pad/calculate-checksum"
import { decryptDigits } from "@/lib/pad/combine-digits"
import { convertDigitsToPassword } from "@/lib/pad/convert-digits-to-password"

type Inputs = { cipher: string; key: string; cipherChecksum: string; keyChecksum: string }

function validate({ cipher, key, cipherChecksum, keyChecksum }: Inputs) {
  if (!cipher || !key) return "Fill in the cipher and the key."
  if (/\D/.test(cipher + key + cipherChecksum + keyChecksum))
    return "Use digits only. Spaces and dashes are fine."
  if (cipher.length !== key.length)
    return `Cipher and key must be the same length (${cipher.length} and ${key.length}).`
  if (cipher.length % 3) return "The length must be a multiple of 3."
  if (cipherChecksum && calculateChecksum(cipher) !== cipherChecksum)
    return "The cipher doesn't match its checksum. Check both for typos."
  return keyChecksum && calculateChecksum(key) !== keyChecksum
    ? "The key doesn't match its checksum. Check both for typos."
    : ""
}

export function useDecryption() {
  const [inputs, setInputs] = useState<Inputs>({
    cipher: "",
    key: "",
    cipherChecksum: "",
    keyChecksum: "",
  })
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  function changeInput(name: keyof Inputs, value: string) {
    setInputs({ ...inputs, [name]: value })
    setPassword("")
    setError("")
  }

  function decrypt() {
    const clean = (value: string) => value.replace(/[\s-]/g, "")
    const values = {
      cipher: clean(inputs.cipher),
      key: clean(inputs.key),
      cipherChecksum: clean(inputs.cipherChecksum),
      keyChecksum: clean(inputs.keyChecksum),
    }
    try {
      const message = validate(values)
      if (message) throw new Error(message)
      setPassword(convertDigitsToPassword(decryptDigits(values.cipher, values.key)))
    } catch (failure) {
      setError((failure as Error).message)
    }
  }

  return { inputs, changeInput, password, error, decrypt }
}
