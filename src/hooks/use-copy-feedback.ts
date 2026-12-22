import { useState } from "react"

export function useCopyFeedback() {
  const [copied, setCopied] = useState(false)

  async function copy(value: string) {
    await navigator.clipboard.writeText(value)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return { copied, copy }
}
