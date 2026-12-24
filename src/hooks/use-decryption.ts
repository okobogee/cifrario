import { useState } from "react"
import { decryptDigits } from "@/lib/pad/combine-digits"
import { convertDigitsToPassword } from "@/lib/pad/convert-digits-to-password"
import { validateDecryptInputs, type Inputs } from "@/lib/pad/validate-decrypt-inputs"

const emptyInputs: Inputs = { cipher: "", key: "", cipherChecksum: "", keyChecksum: "" }

export function useDecryption() {
  const [inputs, setInputs] = useState(emptyInputs)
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
      const message = validateDecryptInputs(values)
      if (message) throw new Error(message)
      setPassword(convertDigitsToPassword(decryptDigits(values.cipher, values.key)))
    } catch (failure) {
      setError((failure as Error).message)
    }
  }

  function clear() {
    setInputs(emptyInputs)
    setPassword("")
    setError("")
  }

  return { inputs, changeInput, password, error, decrypt, clear }
}
