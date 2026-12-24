import { describe, expect, it } from "vitest"
import { validateDecryptInputs } from "./validate-decrypt-inputs"

const valid = { cipher: "977279", key: "105936", cipherChecksum: "256", keyChecksum: "041" }

describe("validateDecryptInputs", () => {
  it("accepts matching checksums and empty ones", () => {
    expect(validateDecryptInputs(valid)).toBe("")
    expect(validateDecryptInputs({ ...valid, cipherChecksum: "", keyChecksum: "" })).toBe("")
  })

  it.each([
    [{ cipher: "" }, "Fill in"],
    [{ cipher: "97727a" }, "digits only"],
    [{ cipher: "977" }, "same length"],
    [{ cipher: "9772", key: "1059" }, "multiple of 3"],
    [{ cipherChecksum: "000" }, "cipher doesn't match"],
    [{ keyChecksum: "000" }, "key doesn't match"],
  ])("rejects %o", (change, message) => {
    expect(validateDecryptInputs({ ...valid, ...change })).toMatch(message)
  })
})
